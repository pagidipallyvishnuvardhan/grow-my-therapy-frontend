"""
Offline smoke test for the local FFmpeg + libass + Nirmala UI Telugu rendering pipeline.
Generates a 2-second 1080x1920 24fps H.264 MP4 in .build/smoke_test.mp4 and verifies it.
"""

import subprocess
import sys
from pathlib import Path

from assemble_video import find_ffmpeg_tool, probe_media

ROOT = Path(__file__).resolve().parent.parent
BUILD_DIR = ROOT / ".build"


def main() -> int:
    ffmpeg = find_ffmpeg_tool("ffmpeg")
    ffprobe = find_ffmpeg_tool("ffprobe")
    if not ffmpeg or not ffprobe:
        print("FFmpeg/FFprobe not found yet.")
        return 1

    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    test_mp4 = BUILD_DIR / "smoke_test.mp4"

    cmd = [
        ffmpeg, "-y",
        "-f", "lavfi", "-t", "2.0", "-i", "color=c=#1c140d:s=1080x1920:r=24",
        "-f", "lavfi", "-t", "2.0", "-i", "sine=frequency=440:sample_rate=48000",
        "-vf", "ass=subtitles/telugu_subtitles.ass",
        "-t", "2.0",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "24",
        "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
        str(test_mp4),
    ]
    subprocess.run(cmd, cwd=str(ROOT), check=True)

    info = probe_media(ffprobe, test_mp4)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    a = next(s for s in info["streams"] if s["codec_type"] == "audio")
    print(f"Smoke test PASS: {v['codec_name']} {v['width']}x{v['height']} @ {v['r_frame_rate']}, audio={a['codec_name']} {a['sample_rate']}Hz")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
