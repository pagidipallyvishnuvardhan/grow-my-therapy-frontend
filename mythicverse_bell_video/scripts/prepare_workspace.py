"""
Prepare the MYTHICVERSE Temple Bell video workspace:
1. Create all required folders (12 scenes, video_clips, voiceovers, subtitles, music, sfx, output, assets).
2. Extract Grandma, Aarav, and Meera character reference portraits from the uploaded character sheet.
3. Generate per-scene spec sheets (scene_spec.md) with prompts & exact Telugu dialogue.
4. Generate styled 1080x1920 ASS & SRT Telugu subtitles inside the vertical safe area.
"""

import json
import shutil
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "scenes_manifest.json"
UPLOADED_SHEET = Path(
    r"C:/Users/pagid/.gemini/antigravity/brain/9f93b1be-3d43-47c2-86f7-0ff483e7a683/.user_uploaded/media_1797566434361_d3f64947.jpg"
)


def sec_to_ass_time(seconds: float) -> str:
    cs_total = max(0, int(round(seconds * 100)))
    h = cs_total // 360000
    m = (cs_total % 360000) // 6000
    s = (cs_total % 6000) // 100
    cs = cs_total % 100
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def sec_to_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    h = ms_total // 3600000
    m = (ms_total % 3600000) // 60000
    s = (ms_total % 60000) // 1000
    ms = ms_total % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def wrap_telugu_line(text: str, max_chars: int = 34) -> str:
    """Wrap Telugu text cleanly across 1-3 lines without breaking words."""
    words = text.split()
    lines = []
    current = []
    length = 0
    for w in words:
        add_len = len(w) + (1 if current else 0)
        if current and length + add_len > max_chars:
            lines.append(" ".join(current))
            current = [w]
            length = len(w)
        else:
            current.append(w)
            length += add_len
    if current:
        lines.append(" ".join(current))
    return r"\N".join(lines)


def split_long_dialogue_chunks(text: str, start_sec: float, end_sec: float, max_chars: int = 72):
    """Split multi-sentence or long dialogue lines into readable subtitle chunks proportional to character length."""
    if len(text) <= max_chars:
        return [(start_sec, end_sec, text)]

    # Split at sentence boundaries or '...' without breaking ellipses
    raw_parts = []
    buf = ""
    i = 0
    while i < len(text):
        if text[i:i + 3] == "...":
            buf += "..."
            i += 3
            if buf.strip():
                raw_parts.append(buf.strip())
                buf = ""
            continue
        ch = text[i]
        buf += ch
        i += 1
        if ch in ("?", "!", ".") and text[i:i + 1] != ".":
            if buf.strip():
                raw_parts.append(buf.strip())
                buf = ""
    if buf.strip():
        raw_parts.append(buf.strip())

    # Merge tiny leading interjections (e.g. "అమ్మమ్మా!") with the next chunk if short enough
    merged = []
    for p in raw_parts:
        if merged and len(merged[-1]) < 14 and len(merged[-1]) + 1 + len(p) <= max_chars:
            merged[-1] = f"{merged[-1]} {p}"
        else:
            merged.append(p)

    # Split any still-long part at commas or mid-word boundary
    parts = []
    for p in merged:
        if len(p) <= max_chars:
            parts.append(p)
        elif "," in p:
            sub = [s.strip() for s in p.split(",") if s.strip()]
            for j, s in enumerate(sub):
                parts.append(s + ("," if j < len(sub) - 1 else ""))
        else:
            words = p.split()
            mid = len(words) // 2
            parts.append(" ".join(words[:mid]))
            parts.append(" ".join(words[mid:]))

    total_chars = sum(max(1, len(p)) for p in parts)
    total_dur = max(0.5, end_sec - start_sec)
    cursor = start_sec
    chunks = []
    for idx, p in enumerate(parts):
        if idx == len(parts) - 1:
            c_end = end_sec
        else:
            dur = total_dur * (max(1, len(p)) / total_chars)
            c_end = round(cursor + dur, 2)
        chunks.append((cursor, c_end, p))
        cursor = c_end
    return chunks


def extract_character_portraits(char_dir: Path) -> None:
    if not UPLOADED_SHEET.exists():
        print(f"WARNING: Uploaded character sheet not found at {UPLOADED_SHEET}")
        return

    shutil.copy2(UPLOADED_SHEET, char_dir / "character_sheet_original.jpg")
    im = Image.open(UPLOADED_SHEET).convert("RGB")
    w, h = im.size
    px = im.load()

    # The 3 character thumbnails sit on the left side (roughly x in 15..170) inside a dark background (~12,12,15).
    # Find vertical bands of bright non-background pixels in x=[30..140].
    row_has_card = []
    for y in range(h):
        bright = 0
        for x in range(30, min(145, w)):
            r, g, b = px[x, y]
            if r + g + b > 90:
                bright += 1
        row_has_card.append(bright > 40)

    bands = []
    in_band = False
    y0 = 0
    for y, active in enumerate(row_has_card):
        if active and not in_band:
            in_band = True
            y0 = y
        elif not active and in_band:
            if y - y0 > 80:
                bands.append((y0, y))
            in_band = False
    if in_band and h - y0 > 80:
        bands.append((y0, h))

    names = ["grandma_ref.png", "aarav_ref.png", "meera_ref.png"]
    if len(bands) < 3:
        print(f"WARNING: Detected {len(bands)} portrait bands instead of 3: {bands}")
        return

    for idx, (by0, by1) in enumerate(bands[:3]):
        # Find exact x bounds of the portrait card (avoiding the text column to the right)
        col_bright = []
        for x in range(5, min(170, w)):
            cnt = sum(1 for y in range(by0 + 15, by1 - 15) if sum(px[x, y]) > 85)
            col_bright.append((x, cnt > (by1 - by0) * 0.35))
        active_xs = [x for x, ok in col_bright if ok]
        x_min = min(active_xs) if active_xs else 23
        x_max = max(active_xs) if active_xs else 150
        # Trim 2px inward to avoid rounded-corner anti-aliasing halo
        crop_box = (max(0, x_min + 2), max(0, by0 + 2), min(w, x_max - 1), min(h, by1 - 2))
        cropped = im.crop(crop_box)
        out_path = char_dir / names[idx]
        cropped.save(out_path)
        print(f"Saved {out_path.name}: size={cropped.size}, box={crop_box}")


def build_subtitles(manifest: dict, sub_dir: Path) -> None:
    ass_header = """[Script Info]
Title: MYTHICVERSE - గుడిలోకి వెళ్లగానే గంట ఎందుకు కొడతారు?
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: TeluguDialogue,Nirmala UI,56,&H00FFFFFF,&H000000FF,&H00101010,&H90000000,-1,0,0,0,100,100,0,0,1,3.5,2.5,2,70,70,320,1
Style: OnScreenTitle,Nirmala UI,54,&H006CE0FF,&H000000FF,&H000A0A0A,&HA0000000,-1,0,0,0,100,100,1,0,1,3.5,2.5,8,80,80,180,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ass_lines = [ass_header]
    srt_entries = []
    srt_idx = 1

    for scene in manifest["scenes"]:
        s_start = scene["start_sec"]
        s_end = scene["end_sec"]

        title_txt = scene.get("on_screen_text", "").strip()
        if title_txt:
            ass_title = title_txt.replace("\n", r"\N")
            ass_lines.append(
                f"Dialogue: 1,{sec_to_ass_time(s_start + 0.2)},{sec_to_ass_time(s_end - 0.2)},"
                f"OnScreenTitle,,0,0,0,,{ass_title}\n"
            )

        for line in scene["dialogue"]:
            l_start = s_start + line["start_offset_sec"]
            l_end = s_start + line["end_offset_sec"]
            chunks = split_long_dialogue_chunks(line["text"], l_start, l_end)
            for c_start, c_end, c_text in chunks:
                wrapped = wrap_telugu_line(c_text, max_chars=34)
                speaker = line["speaker"].capitalize()
                ass_lines.append(
                    f"Dialogue: 0,{sec_to_ass_time(c_start)},{sec_to_ass_time(c_end)},"
                    f"TeluguDialogue,{speaker},0,0,0,,{wrapped}\n"
                )
                srt_entries.append(
                    f"{srt_idx}\n"
                    f"{sec_to_srt_time(c_start)} --> {sec_to_srt_time(c_end)}\n"
                    f"{wrapped.replace(chr(92) + 'N', chr(10))}\n\n"
                )
                srt_idx += 1

    (sub_dir / "telugu_subtitles.ass").write_text("".join(ass_lines), encoding="utf-8-sig")
    (sub_dir / "telugu_subtitles.srt").write_text("".join(srt_entries), encoding="utf-8-sig")
    print(f"Generated Telugu ASS and SRT subtitles ({srt_idx - 1} subtitle cues).")


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    dirs = [
        ROOT / "assets" / "characters",
        ROOT / "assets" / "branding",
        ROOT / "scenes",
        ROOT / "video_clips",
        ROOT / "voiceovers",
        ROOT / "subtitles",
        ROOT / "music",
        ROOT / "sfx",
        ROOT / "output",
        ROOT / "scripts",
    ]
    for d in dirs:
        d.mkdir(parents=True, exist_ok=True)

    extract_character_portraits(ROOT / "assets" / "characters")

    for scene in manifest["scenes"]:
        s_dir = ROOT / "scenes" / scene["slug"]
        s_dir.mkdir(parents=True, exist_ok=True)

        dialogue_md = "\n".join(
            f"- **{d['speaker'].upper()}** (`{d['audio_file']}`, `{d['start_offset_sec']}s–{d['end_offset_sec']}s`): {d['text']}"
            for d in scene["dialogue"]
        )
        spec = f"""# Scene {scene['id']:02d}: {scene['title']}
- **Timeline:** `{scene['start']} – {scene['end']}` (`{scene['duration_sec']}s`)
- **Video Clip Expected:** `video_clips/scene_{scene['id']:02d}.mp4` *(or `scenes/{scene['slug']}/clip.mp4`)*
- **Target Format:** `1080x1920` (9:16 vertical), `24 fps`, cinematic 3D Indian animation
- **Setting:** {scene['setting']}

## Visual Direction (Prompt Guide)
{scene['visual']}

## On-Screen Text
{scene['on_screen_text'] or '(None)'}

## Exact Telugu Dialogue
{dialogue_md}
"""
        (s_dir / "scene_spec.md").write_text(spec, encoding="utf-8")

    build_subtitles(manifest, ROOT / "subtitles")
    print("Workspace folder structure and scene specs prepared successfully.")


if __name__ == "__main__":
    main()
