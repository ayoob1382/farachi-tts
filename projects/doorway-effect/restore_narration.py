#!/usr/bin/env python3
"""Safely reuse a previously generated narration only when it matches the current script."""
import argparse
import json
import shutil
import wave
from pathlib import Path


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("script_json")
    parser.add_argument("candidate_dir")
    parser.add_argument("output_dir")
    args = parser.parse_args()

    candidate = Path(args.candidate_dir)
    voice = candidate / "voice.wav"
    timings = candidate / "timings.json"
    if not voice.is_file() or not timings.is_file():
        print(f"No reusable narration found in {candidate}")
        return 1

    spec = json.loads(Path(args.script_json).read_text(encoding="utf-8"))
    data = json.loads(timings.read_text(encoding="utf-8"))
    expected = [item.get("text", "").strip() for item in spec.get("segments", [])]
    actual = [item.get("text", "").strip() for item in data.get("sentences", [])]
    if not expected or expected != actual:
        print("Cached narration does not match the current script; regeneration required.")
        return 1

    duration = float(data.get("duration", 0))
    if not 65 <= duration <= 85:
        print(f"Cached narration duration is outside the 75-second short-form target: {duration:.3f}s")
        return 1

    with wave.open(str(voice), "rb") as audio:
        if audio.getnchannels() != 1 or audio.getsampwidth() != 2 or audio.getframerate() != 24000:
            print("Cached narration has an unexpected WAV format.")
            return 1
        audio_duration = audio.getnframes() / audio.getframerate()
    if abs(audio_duration - duration) > 0.15:
        print(f"Cached WAV/timing duration mismatch: {audio_duration:.3f}s vs {duration:.3f}s")
        return 1
    if voice.stat().st_size < 10000:
        print("Cached WAV is unexpectedly small.")
        return 1

    output = Path(args.output_dir)
    output.mkdir(parents=True, exist_ok=True)
    shutil.copy2(voice, output / "voice.wav")
    shutil.copy2(timings, output / "timings.json")
    print(f"Reused validated narration: {duration:.2f}s, {len(expected)} segments.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
