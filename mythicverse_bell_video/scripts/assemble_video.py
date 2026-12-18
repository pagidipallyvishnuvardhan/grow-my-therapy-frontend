"""
Assemble the MYTHICVERSE 9:16 Telugu animated video from supplied scene clips,
voiceovers, SFX, devotional BGM, and ASS Telugu subtitles.

Zero paid APIs, 100% local FFmpeg + Python.
Usage:
  python scripts/assemble_video.py --check-only
  python scripts/assemble_video.py
"""

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "scenes_manifest.json"
BUILD_DIR = ROOT / ".build"


def find_ffmpeg_tool(name: str) -> str | None:
    exe = shutil.which(name)
    if exe:
        return exe
    local_app = os.environ.get("LOCALAPPDATA", "")
    if local_app:
        winget_pkgs = Path(local_app) / "Microsoft" / "WinGet" / "Packages"
        if winget_pkgs.exists():
            for match in winget_pkgs.rglob(f"{name}.exe"):
                return str(match)
    choco_bin = Path(r"C:\ProgramData\chocolatey\bin") / f"{name}.exe"
    if choco_bin.exists():
        return str(choco_bin)
    return None


def probe_media(ffprobe: str, path: Path) -> dict:
    cmd = [
        ffprobe,
        "-v", "error",
        "-show_format",
        "-show_streams",
        "-of", "json",
        str(path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def get_duration(ffprobe: str, path: Path) -> float:
    info = probe_media(ffprobe, path)
    return float(info["format"]["duration"])


def resolve_scene_clip(scene: dict) -> Path | None:
    sid = scene["id"]
    candidates = [
        ROOT / "video_clips" / f"scene_{sid:02d}.mp4",
        ROOT / "video_clips" / f"scene_{sid:02d}.mov",
        ROOT / "scenes" / scene["slug"] / "clip.mp4",
        ROOT / "scenes" / scene["slug"] / "clip.mov",
    ]
    for c in candidates:
        if c.exists():
            return c
    scene_dir = ROOT / "scenes" / scene["slug"]
    if scene_dir.exists():
        for ext in ("*.mp4", "*.mov", "*.mkv", "*.webm"):
            found = sorted(scene_dir.glob(ext))
            if found:
                return found[0]
    return None


def resolve_audio_file(rel_path: str) -> Path | None:
    p = ROOT / rel_path
    if p.exists():
        return p
    for ext in (".wav", ".mp3", ".m4a", ".aac", ".ogg", ".flac"):
        alt = p.with_suffix(ext)
        if alt.exists():
            return alt
    return None


def check_assets(manifest: dict, ffprobe: str | None) -> tuple[bool, dict]:
    report = {
        "clips": [],
        "voiceovers": [],
        "sfx": [],
        "bgm": None,
        "subtitles": None,
        "missing_required": [],
        "missing_optional": [],
    }

    for scene in manifest["scenes"]:
        clip = resolve_scene_clip(scene)
        if clip:
            dur = get_duration(ffprobe, clip) if ffprobe else None
            report["clips"].append((scene["id"], str(clip.relative_to(ROOT)), dur))
        else:
            report["missing_required"].append(
                f"Scene {scene['id']:02d} clip -> video_clips/scene_{scene['id']:02d}.mp4 (or scenes/{scene['slug']}/clip.mp4)"
            )

        for line in scene["dialogue"]:
            vo = resolve_audio_file(line["audio_file"])
            if vo:
                dur = get_duration(ffprobe, vo) if ffprobe else None
                report["voiceovers"].append((line["audio_file"], dur))
            else:
                report["missing_required"].append(
                    f"Voiceover ({line['speaker']}) -> {line['audio_file']} (.wav/.mp3)"
                )

    for key, sfx_info in manifest["audio_assets"]["sfx"].items():
        sp = resolve_audio_file(sfx_info["file"])
        if sp:
            report["sfx"].append((key, str(sp.relative_to(ROOT))))
        else:
            report["missing_optional"].append(f"SFX ({key}) -> {sfx_info['file']} (.wav/.mp3)")

    bgm_file = manifest["audio_assets"]["bgm"]["file"]
    bgm = resolve_audio_file(bgm_file)
    if bgm:
        report["bgm"] = str(bgm.relative_to(ROOT))
    else:
        report["missing_optional"].append(f"Music -> {bgm_file} (.mp3/.wav)")

    ass_path = ROOT / "subtitles" / "telugu_subtitles.ass"
    if ass_path.exists():
        report["subtitles"] = str(ass_path.relative_to(ROOT))
    else:
        report["missing_required"].append("Subtitles -> subtitles/telugu_subtitles.ass")

    ready = len(report["missing_required"]) == 0
    return ready, report


def normalize_scene_clip(
    ffmpeg: str,
    ffprobe: str,
    src: Path,
    dst: Path,
    target_dur: float,
    width: int,
    height: int,
    fps: int,
) -> None:
    src_dur = get_duration(ffprobe, src)
    vf_parts = [
        f"scale={width}:{height}:force_original_aspect_ratio=increase",
        f"crop={width}:{height}",
        "setsar=1",
        f"fps={fps}",
    ]

    if src_dur < target_dur - 0.05:
        # Gently stretch or pad tail if source clip is shorter than target scene duration
        ratio = target_dur / max(0.1, src_dur)
        if ratio <= 1.35:
            vf_parts.insert(0, f"setpts={ratio:.6f}*PTS")
        else:
            pad_sec = target_dur - src_dur
            vf_parts.append(f"tpad=stop_mode=clone:stop_duration={pad_sec:.3f}")
    elif src_dur > target_dur + 0.05:
        # Gently speed up if slightly long, otherwise clean trim
        ratio = target_dur / src_dur
        if ratio >= 0.80:
            vf_parts.insert(0, f"setpts={ratio:.6f}*PTS")

    vf_parts.append(f"trim=duration={target_dur:.3f},setpts=PTS-STARTPTS")
    vf = ",".join(vf_parts)

    cmd = [
        ffmpeg, "-y",
        "-i", str(src),
        "-an",
        "-vf", vf,
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "16",
        "-pix_fmt", "yuv420p",
        "-r", str(fps),
        str(dst),
    ]
    subprocess.run(cmd, check=True)


def build_speech_stem(ffmpeg: str, ffprobe: str, manifest: dict, out_wav: Path) -> Path:
    total_dur = manifest["project"]["target_duration_sec"]
    inputs = ["-f", "lavfi", "-t", f"{total_dur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000"]
    filter_chains = []
    mix_labels = ["[0:a]"]
    idx = 1

    for scene in manifest["scenes"]:
        s_start = scene["start_sec"]
        cursor_sec = s_start
        for line in scene["dialogue"]:
            vo = resolve_audio_file(line["audio_file"])
            if not vo:
                continue
            vo_dur = get_duration(ffprobe, vo)
            desired_start = max(cursor_sec, s_start + line["start_offset_sec"])
            delay_ms = int(round(desired_start * 1000))
            inputs.extend(["-i", str(vo)])
            label = f"[vo{idx}]"
            filter_chains.append(
                f"[{idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay={delay_ms}|{delay_ms}{label}"
            )
            mix_labels.append(label)
            cursor_sec = desired_start + vo_dur + 0.25
            idx += 1

    amix = f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:normalize=0,apad=whole_dur={total_dur:.3f}[speech]"
    filter_chains.append(amix)

    cmd = [
        ffmpeg, "-y",
        *inputs,
        "-filter_complex", ";".join(filter_chains),
        "-map", "[speech]",
        "-t", f"{total_dur:.3f}",
        "-c:a", "pcm_s16le",
        str(out_wav),
    ]
    subprocess.run(cmd, check=True)
    return out_wav


def build_sfx_stem(ffmpeg: str, manifest: dict, out_wav: Path) -> Path:
    total_dur = manifest["project"]["target_duration_sec"]
    inputs = ["-f", "lavfi", "-t", f"{total_dur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000"]
    filter_chains = []
    mix_labels = ["[0:a]"]
    idx = 1

    sfx_map = manifest["audio_assets"]["sfx"]
    for scene in manifest["scenes"]:
        s_start = scene["start_sec"]
        for cue in scene.get("sfx_cues", []):
            sfx_key = cue["sfx"]
            if sfx_key not in sfx_map:
                continue
            sp = resolve_audio_file(sfx_map[sfx_key]["file"])
            if not sp:
                continue
            delay_ms = int(round((s_start + cue["offset_sec"]) * 1000))
            vol = cue.get("volume", 0.5)
            inputs.extend(["-i", str(sp)])
            label = f"[sfx{idx}]"
            filter_chains.append(
                f"[{idx}:a]aformat=sample_rates=48000:channel_layouts=stereo,"
                f"volume={vol:.3f},adelay={delay_ms}|{delay_ms}{label}"
            )
            mix_labels.append(label)
            idx += 1

    amix = f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:normalize=0,apad=whole_dur={total_dur:.3f}[sfxout]"
    filter_chains.append(amix)

    cmd = [
        ffmpeg, "-y",
        *inputs,
        "-filter_complex", ";".join(filter_chains),
        "-map", "[sfxout]",
        "-t", f"{total_dur:.3f}",
        "-c:a", "pcm_s16le",
        str(out_wav),
    ]
    subprocess.run(cmd, check=True)
    return out_wav


def mix_master_audio(
    ffmpeg: str,
    manifest: dict,
    speech_wav: Path,
    sfx_wav: Path,
    bgm_path: Path | None,
    master_wav: Path,
) -> None:
    total_dur = manifest["project"]["target_duration_sec"]
    if bgm_path:
        # Duck devotional BGM gently under speech using sidechaincompress
        filter_complex = (
            f"[0:a]asplit=2[sp_sc][sp_mix];"
            f"[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.14,"
            f"afade=t=in:st=0:d=1.5,afade=t=out:st={total_dur - 2.5:.2f}:d=2.5[bgm_base];"
            f"[bgm_base][sp_sc]sidechaincompress=threshold=0.02:ratio=6:attack=40:release=350[bgm_ducked];"
            f"[sp_mix][1:a][bgm_ducked]amix=inputs=3:duration=first:normalize=0,"
            f"loudnorm=I=-14:TP=-1.5:LRA=11[master]"
        )
        cmd = [
            ffmpeg, "-y",
            "-i", str(speech_wav),
            "-i", str(sfx_wav),
            "-stream_loop", "-1", "-t", f"{total_dur:.3f}", "-i", str(bgm_path),
            "-filter_complex", filter_complex,
            "-map", "[master]",
            "-t", f"{total_dur:.3f}",
            "-c:a", "pcm_s16le",
            str(master_wav),
        ]
    else:
        filter_complex = (
            "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,"
            "loudnorm=I=-14:TP=-1.5:LRA=11[master]"
        )
        cmd = [
            ffmpeg, "-y",
            "-i", str(speech_wav),
            "-i", str(sfx_wav),
            "-filter_complex", filter_complex,
            "-map", "[master]",
            "-t", f"{total_dur:.3f}",
            "-c:a", "pcm_s16le",
            str(master_wav),
        ]
    subprocess.run(cmd, check=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Assemble MYTHICVERSE 9:16 Telugu video.")
    parser.add_argument("--check-only", action="store_true", help="Verify tools and required assets without rendering.")
    args = parser.parse_args()

    ffmpeg = find_ffmpeg_tool("ffmpeg")
    ffprobe = find_ffmpeg_tool("ffprobe")
    print(f"FFmpeg:  {ffmpeg or 'NOT FOUND'}")
    print(f"FFprobe: {ffprobe or 'NOT FOUND'}")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    ready, report = check_assets(manifest, ffprobe)

    print(f"\nFound scene clips: {len(report['clips'])} / {len(manifest['scenes'])}")
    print(f"Found voiceovers:  {len(report['voiceovers'])}")
    print(f"Found SFX:         {len(report['sfx'])}")
    print(f"Found BGM:         {report['bgm'] or 'None (optional)'}")
    print(f"Found subtitles:   {report['subtitles'] or 'MISSING'}")

    if report["missing_required"]:
        print("\nMISSING REQUIRED ASSETS:")
        for item in report["missing_required"]:
            print(f"  - {item}")
    if report["missing_optional"]:
        print("\nMISSING OPTIONAL AUDIO ASSETS:")
        for item in report["missing_optional"]:
            print(f"  - {item}")

    if args.check_only:
        return 0 if (ready and ffmpeg and ffprobe) else 1

    if not ffmpeg or not ffprobe:
        print("\nERROR: FFmpeg / FFprobe not found.", file=sys.stderr)
        return 2

    if not ready:
        print("\nERROR: Cannot assemble final MP4 until all required scene clips and voiceovers are provided.", file=sys.stderr)
        return 1

    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    proj = manifest["project"]
    width, height, fps = proj["width"], proj["height"], proj["fps"]
    total_dur = proj["target_duration_sec"]

    # 1. Normalize all 12 clips
    norm_paths = []
    for scene in manifest["scenes"]:
        src = resolve_scene_clip(scene)
        dst = BUILD_DIR / f"norm_{scene['id']:02d}.mp4"
        print(f"Normalizing Scene {scene['id']:02d} ({scene['duration_sec']}s) -> {dst.name}")
        normalize_scene_clip(ffmpeg, ffprobe, src, dst, scene["duration_sec"], width, height, fps)
        norm_paths.append(dst)

    # 2. Concat video track
    concat_txt = BUILD_DIR / "concat.txt"
    concat_txt.write_text(
        "".join(f"file '{p.resolve().as_posix()}'\n" for p in norm_paths),
        encoding="utf-8",
    )
    video_only = BUILD_DIR / "video_only.mp4"
    subprocess.run(
        [ffmpeg, "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-c", "copy", str(video_only)],
        check=True,
    )

    # 3. Build speech, SFX, and master audio stems
    speech_wav = build_speech_stem(ffmpeg, ffprobe, manifest, BUILD_DIR / "speech.wav")
    sfx_wav = build_sfx_stem(ffmpeg, manifest, BUILD_DIR / "sfx.wav")
    bgm_path = resolve_audio_file(manifest["audio_assets"]["bgm"]["file"])
    master_wav = BUILD_DIR / "master_audio.wav"
    mix_master_audio(ffmpeg, manifest, speech_wav, sfx_wav, bgm_path, master_wav)

    # 4. Burn Telugu ASS subtitles and export final H.264 MP4
    out_dir = ROOT / "output"
    out_dir.mkdir(parents=True, exist_ok=True)
    final_mp4 = out_dir / proj["output_filename"]

    # Run inside ROOT so relative path subtitles/telugu_subtitles.ass avoids Windows colon escaping issues
    cmd = [
        ffmpeg, "-y",
        "-i", str(video_only),
        "-i", str(master_wav),
        "-vf", "ass=subtitles/telugu_subtitles.ass",
        "-t", f"{total_dur:.3f}",
        "-c:v", "libx264",
        "-profile:v", "high",
        "-level", "4.1",
        "-preset", "slow",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-r", str(fps),
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", str(proj["audio_sample_rate"]),
        "-movflags", "+faststart",
        str(final_mp4),
    ]
    subprocess.run(cmd, cwd=str(ROOT), check=True)
    print(f"\nSUCCESS: Final video rendered to {final_mp4}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
