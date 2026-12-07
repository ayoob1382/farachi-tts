#!/usr/bin/env python3
"""Download supplied public Instagram reels and build frame contact sheets for style review."""
import argparse, json, re, subprocess, sys
from pathlib import Path

URL_RE = re.compile(r"^https?://(?:www\\.)?instagram\\.com/(?:reel|p|tv)/[A-Za-z0-9_-]+/?(?:\\?.*)?$")

def run(cmd):
    print("+", " ".join(map(str, cmd)), flush=True)
    return subprocess.run(cmd, check=False).returncode

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--urls-file", required=True)
    ap.add_argument("--out", default="instagram-reference-output")
    args = ap.parse_args()
    out = Path(args.out); videos = out / "videos"; frames = out / "frames"
    videos.mkdir(parents=True, exist_ok=True); frames.mkdir(parents=True, exist_ok=True)
    urls = [x.strip() for x in Path(args.urls_file).read_text(encoding="utf-8").splitlines() if x.strip() and not x.startswith("#")]
    results = []
    for i, url in enumerate(urls, 1):
        if not URL_RE.match(url):
            results.append({"index": i, "url": url, "status": "invalid-url"}); continue
        dest = videos / f"reel_{i:02d}.%(ext)s"
        rc = run(["yt-dlp", "--no-warnings", "--no-playlist", "--format", "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best", "--merge-output-format", "mp4", "--output", str(dest), url])
        files = list(videos.glob(f"reel_{i:02d}.*"))
        video = next((p for p in files if p.suffix.lower() == ".mp4"), files[0] if files else None)
        if rc or not video:
            results.append({"index": i, "url": url, "status": "download-failed", "exit_code": rc}); continue
        frame_dir = frames / f"reel_{i:02d}"; frame_dir.mkdir(exist_ok=True)
        # Extract 6 representative frames spread through each clip, using ffprobe duration.
        probe = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(video)],capture_output=True,text=True)
        try: duration = max(1.0, float(probe.stdout.strip()))
        except Exception: duration = 10.0
        for n in range(6):
            t = min(duration - 0.1, duration * (n + 0.5) / 6)
            run(["ffmpeg","-hide_banner","-loglevel","error","-ss",str(max(0,t)),"-i",str(video),"-frames:v","1","-q:v","3",str(frame_dir / f"frame_{n+1}.jpg")])
        results.append({"index": i, "url": url, "status": "downloaded", "file": str(video), "duration_sec": round(duration,2), "frames": str(frame_dir)})
    (out / "results.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(results, ensure_ascii=False, indent=2))
    if not any(x["status"] == "downloaded" for x in results):
        print("No reels downloaded. Instagram may require authentication/cookies or be rate-limiting this runner.", file=sys.stderr)
        return 2
    # Contact sheet for quick visual inspection (Pillow is installed in workflow).
    from PIL import Image, ImageOps, ImageDraw
    thumbs=[]
    for p in sorted(frames.glob("reel_*/frame_*.jpg")):
        im=Image.open(p).convert("RGB"); im.thumbnail((320,570))
        canvas=Image.new("RGB",(340,620),"white"); canvas.paste(im,((340-im.width)//2,10))
        ImageDraw.Draw(canvas).text((10,590),p.parent.name+" / "+p.stem,fill="black")
        thumbs.append(canvas)
    if thumbs:
        cols=3; rows=(len(thumbs)+cols-1)//cols
        sheet=Image.new("RGB",(cols*340,rows*620),(225,225,225))
        for j,im in enumerate(thumbs): sheet.paste(im,((j%cols)*340,(j//cols)*620))
        sheet.save(out/"contact_sheet.jpg",quality=90)
    return 0
if __name__ == "__main__": sys.exit(main())
