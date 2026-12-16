"""Cut the home hero reel from gamr.africa's intro and the Carven activation film.

Usage: python3 scripts/hero-reel.py <sources dir> public/assets/video
  <sources dir> holds gamr.africa/assets/gamr-intro-video-C5JuXf_y.mp4 and
  gamr.africa/assets/carven/carven_gaming_intro.mp4 (download both with curl).

Shot = (source, start, duration, crop box as fractions x0,y0,x1,y1 for 16:9, portrait focal x within that box).
Every shot sits inside one camera cut (found with ffmpeg scene detection) and avoids third-party sponsor branding.
"""
import os, subprocess, sys
SOURCES = sys.argv[1] if len(sys.argv) > 1 else "."
SRC = {"I": f"{SOURCES}/gamr-intro-video-C5JuXf_y.mp4", "C": f"{SOURCES}/carven_gaming_intro.mp4"}
FULL = (0, 0, 1, 1)
SHOTS = [
    ("C", 24.96, 0.97, FULL, 0.50),                 # hands on a DualSense
    ("C", 25.96, 0.96, FULL, 0.50),                 # pink-wig cosplayer mid-match
    ("C", 26.97, 1.93, (0, 0.2, 0.8, 1.0), 0.36),   # fighting game on the big screen (crop loses venue signage)
    ("I", 2.48, 0.78, FULL, 0.50),                  # crowd erupts
    ("C", 15.40, 1.28, FULL, 0.48),                 # cosplayer walks the neon stage
    ("C", 16.72, 0.62, FULL, 0.45),                 # gameplay on the screen wall
    ("I", 23.26, 1.60, FULL, 0.45),                 # hype in the red light
    ("C", 49.36, 1.74, FULL, 0.55),                 # racing rig
    ("C", 34.42, 0.70, (0.075, 0.15, 0.925, 1.0), 0.45),  # finishing blow
    ("I", 42.12, 2.60, FULL, 0.50),                 # the whole arena
]
GRADE = "eq=contrast=1.06:saturation=1.12,format=yuv420p"


def render(out, w, h, portrait, crf):
    inputs, chains = [], []
    for k, (src, t, d, (x0, y0, x1, y1), fx) in enumerate(SHOTS):
        inputs += ["-ss", f"{t:.3f}", "-t", f"{d:.3f}", "-i", SRC[src]]
        box = f"crop=iw*{x1 - x0:.3f}:ih*{y1 - y0:.3f}:iw*{x0:.3f}:ih*{y0:.3f}"
        if portrait:
            # 9:16 window from the 16:9 box, centred on the subject and clamped to the frame.
            win = f"crop=ih*9/16:ih:max(0\\,min(iw-ih*9/16\\,iw*{fx}-ih*9/32)):0"
            chain = f"{box},{win}"
        else:
            chain = box
        chains.append(f"[{k}:v]{chain},scale={w}:{h}:flags=lanczos,setsar=1,fps=30,settb=1/30[v{k}]")
    concat = "".join(f"[v{k}]" for k in range(len(SHOTS))) + f"concat=n={len(SHOTS)}:v=1:a=0,{GRADE}[out]"
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(chains + [concat]),
           "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-profile:v", "high",
           "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", out, "-frames:v", "1", "-q:v", "4",
                    out.replace(".mp4", "-poster.jpg")], check=True)


if __name__ == "__main__":
    dest = sys.argv[2]
    render(f"{dest}/gamr-hero-reel.mp4", 1920, 1080, False, 28)
    render(f"{dest}/gamr-hero-reel-mobile.mp4", 720, 1280, True, 29)
