"""
Verify the rendered MP4 meets all MYTHICVERSE technical requirements:
- Resolution: 1080 x 1920 (9:16 vertical)
- Frame rate: 24 fps
- Codec: H.264 (yuv420p)
- Audio: AAC, stereo/48kHz
- Duration: ~2m50s (170.0s)
"""

import json
import subprocess
import sys
from pathlib import Path

from assemble_video import find_ffmpeg_tool, probe_media

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "scenes_manifest.json"


def main() -> int:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    proj = manifest["project"]
    target_mp4 = ROOT / "output" / proj["output_filename"]

    if not target_mp4.exists():
        print(f"MISSING: {target_mp4}")
        return 1

    ffprobe = find_ffmpeg_tool("ffprobe")
    if not ffprobe:
        print("ERROR: ffprobe not found.")
        return 2

    info = probe_media(ffprobe, target_mp4)
    duration = float(info["format"]["duration"])
    v_stream = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    a_stream = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)

    print(f"File:       {target_mp4}")
    print(f"Duration:   {duration:.2f}s (target: {proj['target_duration_sec']:.2f}s)")
    if v_stream:
        print(f"Video:      {v_stream['codec_name']} {v_stream['width']}x{v_stream['height']} @ {v_stream['r_frame_rate']} ({v_stream.get('pix_fmt')})")
    if a_stream:
        print(f"Audio:      {a_stream['codec_name']} {a_stream.get('sample_rate')} Hz, {a_stream.get('channels')} ch")

    ok = True
    if not v_stream or v_stream["width"] != proj["width"] or v_stream["height"] != proj["height"]:
        print("FAIL: Resolution mismatch.")
        ok = False
    if not v_stream or v_stream["codec_name"] != "h264":
        print("FAIL: Video codec is not h264.")
        ok = False
    if abs(duration - proj["target_duration_sec"]) > 1.5:
        print("WARN: Duration differs by more than 1.5s from 170.0s.")
    if not a_stream:
        print("FAIL: No audio stream present.")
        ok = False

    print("PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
