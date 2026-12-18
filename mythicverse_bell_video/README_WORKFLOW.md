# MYTHICVERSE Production Workflow
**Project:** Why do Hindus ring bells when entering temples? (`గుడిలోకి వెళ్లగానే గంట ఎందుకు కొడతారు?`)  
**Target Output:** `output/MYTHICVERSE_Temple_Bell_Telugu_1080x1920_24fps.mp4` (`1080×1920`, `24 fps`, `H.264`, `02:50` / `170s`)

---

## 1. Folder Structure

- `assets/characters/` — Extracted character reference portraits (`grandma_ref.png`, `aarav_ref.png`, `meera_ref.png`, `character_sheet_original.jpg`)
- `assets/branding/` — Place `mythicverse_logo.png` here (for Scene 12)
- `scenes/scene_01_opening_hook/` … `scenes/scene_12_viewer_engagement/` — Per-scene `scene_spec.md` with exact timing, visual prompt direction, on-screen text, and Telugu dialogue
- `video_clips/` — Place your 12 rendered `9:16` 3D video clips here as `scene_01.mp4` … `scene_12.mp4` *(or inside each `scenes/scene_XX_.../clip.mp4`)*
- `voiceovers/` — Place the 21 Telugu dialogue audio files (`.wav` or `.mp3`) here
- `sfx/` — Place `temple_bell_main.wav` and `puja_handbell.wav` here
- `music/` — Place `devotional_bgm.mp3` (gentle instrumental flute/veena/tanpura) here
- `subtitles/` — Pre-generated `telugu_subtitles.ass` and `telugu_subtitles.srt` (safe-area aligned, `Nirmala UI` Telugu font)
- `output/` — Final rendered MP4 output folder
- `scripts/` — Local Python + FFmpeg scripts (`prepare_workspace.py`, `assemble_video.py`, `verify_video.py`)

---

## 2. Exact Assets You Need to Provide

### A. 12 Video Clips (`9:16` Vertical, 3D Cinematic Animation)
| File | Scene | Target Duration | Notes |
|---|---|---:|---|
| `video_clips/scene_01.mp4` | Opening Hook (temple bell slow-mo + interior) | `12s` | Close-up brass bell, warm oil lamps |
| `video_clips/scene_02.mp4` | Grandma Introduction (storytelling room) | `15s` | Grandma, Aarav, Meera on wooden sofa |
| `video_clips/scene_03.mp4` | Traditional Belief (devotees + priest handbell) | `20s` | Temple entry + puja handbell |
| `video_clips/scene_04.mp4` | Sanskrit Verse (priest ringing bell + glowing lamp) | `18s` | Leave upper/center clean for shloka text |
| `video_clips/scene_05.mp4` | Meera Asks About Science (storytelling room) | `13s` | Curious Meera & Grandma |
| `video_clips/scene_06.mp4` | How a Bell Produces Sound (3D bell vibration + waves) | `20s` | Scientific 3D metal vibration & sound rings |
| `video_clips/scene_07.mp4` | Resonance & Echo (bell close-up → stone hall) | `15s` | Acoustic waves reflecting off stone pillars |
| `video_clips/scene_08.mp4` | How Sound Directs Attention (devotee pauses & prays) | `17s` | Crowded temple → calm focus on sanctum |
| `video_clips/scene_09.mp4` | Aarav Asks Important Question (storytelling room) | `13s` | Aarav & Grandma conversation |
| `video_clips/scene_10.mp4` | Tradition vs Science (split-screen visual) | `15s` | Prayer bell + scientific wave focus |
| `video_clips/scene_11.mp4` | Grandma's Conclusion (storytelling room) | `8s` | Warm golden lighting, Grandma smiling |
| `video_clips/scene_12.mp4` | Viewer Engagement (MYTHICVERSE logo + bell) | `4s` | Temple bell behind MYTHICVERSE logo |

### B. 21 Telugu Voiceover Clips (Natural Andhra Accent, `.wav` or `.mp3`)
Put these in `voiceovers/`:
- **Narrator (Deep, mature Telugu male):**
  - `s01_01_narrator.wav` (`~9.5s`)
  - `s04_02_narrator.wav` (`~6.5s`, Sanskrit shloka)
  - `s06_01_narrator.wav` (`~8.5s`)
  - `s06_02_narrator.wav` (`~9.0s`)
  - `s07_01_narrator.wav` (`~8.5s`)
  - `s07_02_narrator.wav` (`~4.5s`)
  - `s12_01_narrator.wav` (`~3.4s`)
- **Grandma (Mature natural Andhra Telugu female):**
  - `s02_02_grandma.wav` (`~7.0s`)
  - `s03_01_grandma.wav` (`~9.0s`)
  - `s03_02_grandma.wav` (`~9.0s`)
  - `s04_01_grandma.wav` (`~4.0s`)
  - `s04_03_grandma.wav` (`~5.8s`)
  - `s05_02_grandma.wav` (`~4.2s`)
  - `s08_01_grandma.wav` (`~6.0s`)
  - `s08_02_grandma.wav` (`~9.0s`)
  - `s09_02_grandma.wav` (`~5.5s`)
  - `s10_01_grandma.wav` (`~10.0s`)
  - `s10_02_grandma.wav` (`~3.6s`)
  - `s11_01_grandma.wav` (`~7.2s`)
- **Aarav (9-year-old curious Telugu boy):**
  - `s02_01_aarav.wav` (`~6.5s`)
  - `s09_01_aarav.wav` (`~6.0s`)
- **Meera (7-year-old gentle curious Telugu girl):**
  - `s05_01_meera.wav` (`~7.5s`)

*(Exact Telugu text for every file is listed in `scenes_manifest.json` and each `scenes/scene_XX_.../scene_spec.md`.)*

### C. Sound Effects & Music (Optional but Strongly Recommended)
- `sfx/temple_bell_main.wav` — Authentic deep brass temple bell strike with natural reverb
- `sfx/puja_handbell.wav` — Small brass puja handbell ringing
- `music/devotional_bgm.mp3` — Gentle devotional instrumental music (automatically ducked under speech)

---

## 3. Assemble & Verify Commands

Check what assets are present / missing:
```powershell
python d:\app_clone\mythicverse_bell_video\scripts\assemble_video.py --check-only
```

Assemble the final `1080×1920`, 24 fps H.264 MP4:
```powershell
python d:\app_clone\mythicverse_bell_video\scripts\assemble_video.py
```

Verify the final rendered MP4:
```powershell
python d:\app_clone\mythicverse_bell_video\scripts\verify_video.py
```
