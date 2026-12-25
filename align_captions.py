#!/usr/bin/env python3
"""Align approved Persian phrase captions to scene-level narration with stable-ts.

Usage:
  python align_captions.py script.json build/voice.wav build/timings.json --model base

The aligner receives the exact approved phrase text (one line per cue) and returns
word-level timestamps. A cue is built from the first/last aligned word. If stable-ts
cannot preserve every phrase or produce word timestamps, the process fails closed;
there is no proportional-duration fallback.
"""
import argparse
import json
import math
import os
import sys


def _read_field(value, key, default=None):
    if isinstance(value, dict):
        return value.get(key, default)
    return getattr(value, key, default)


def align_captions(script_path, audio_path, timings_path, model=None, model_name="base"):
    with open(script_path, encoding="utf-8") as f:
        script = json.load(f)
    with open(timings_path, encoding="utf-8") as f:
        timings = json.load(f)

    phrases = []
    for scene_index, scene in enumerate(script["segments"]):
        scene_phrases = scene.get("phrases") or [scene["text"]]
        for phrase_index, phrase in enumerate(scene_phrases):
            phrases.append({
                "text": phrase.strip(),
                "scene_index": scene_index,
                "phrase_index": phrase_index,
            })
    if not phrases or any(not item["text"] for item in phrases):
        raise RuntimeError("The script has no complete non-empty caption phrases.")

    if model is None:
        try:
            import stable_whisper
        except ImportError as exc:
            raise RuntimeError("stable-ts is required for real Gemini phrase alignment; install with pip install stable-ts.") from exc
        model = stable_whisper.load_model(model_name, device="cpu")

    result = model.align(
        audio_path,
        "\n".join(item["text"] for item in phrases),
        language="fa",
        original_split=True,
        verbose=False,
        suppress_silence=True,
    )
    data = result.to_dict() if hasattr(result, "to_dict") else result
    segments = _read_field(data, "segments", [])
    if len(segments) != len(phrases):
        raise RuntimeError(
            f"stable-ts returned {len(segments)} aligned phrase segments for {len(phrases)} approved phrases; refusing inaccurate captions."
        )

    scene_timings = timings.get("sentences", [])
    if len(scene_timings) != len(script["segments"]):
        raise RuntimeError("Scene timing count does not match the narration script.")

    captions = []
    previous_start = -1.0
    for i, (phrase, segment) in enumerate(zip(phrases, segments)):
        words = _read_field(segment, "words", [])
        if not words:
            raise RuntimeError(f"stable-ts returned no word timestamps for phrase {i + 1}.")
        word_starts, word_ends = [], []
        for word in words:
            start = _read_field(word, "start")
            end = _read_field(word, "end")
            if start is None or end is None:
                raise RuntimeError(f"Missing word timestamps in phrase {i + 1}.")
            start, end = float(start), float(end)
            if not math.isfinite(start) or not math.isfinite(end) or end <= start:
                raise RuntimeError(f"Invalid word timestamp in phrase {i + 1}: {start}–{end}.")
            word_starts.append(start)
            word_ends.append(end)

        start, end = min(word_starts), max(word_ends)
        scene_index = phrase["scene_index"]
        scene = scene_timings[scene_index]
        if start < float(scene["start"]) - 0.15 or end > float(scene["end"]) + 0.15:
            raise RuntimeError(
                f"Phrase {i + 1} alignment ({start:.3f}–{end:.3f}) falls outside scene {scene_index + 1}."
            )
        if start < previous_start:
            raise RuntimeError(f"Phrase {i + 1} is out of chronological order.")
        previous_start = start

        captions.append({
            "start": round(start, 6),
            "end": round(end, 6),
            "text": phrase["text"],
            "scene_index": scene_index,
            "phrase_index": phrase["phrase_index"],
            "alignment": "stable-ts-word-timestamps",
        })

    timings["captions"] = captions
    timings["caption_timing"] = "stable-ts forced alignment; phrase boundaries derived from first and last aligned word"
    timings["alignment"] = {
        "engine": "stable-ts",
        "model": model_name,
        "language": "fa",
        "phrase_count": len(captions),
        "word_timestamps_required": True,
    }
    with open(timings_path, "w", encoding="utf-8") as f:
        json.dump(timings, f, ensure_ascii=False, indent=1)
    print(f"Aligned {len(captions)} Persian phrase captions with stable-ts ({model_name}).")
    return captions


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("script")
    parser.add_argument("audio")
    parser.add_argument("timings")
    parser.add_argument("--model", default=os.environ.get("FARACHI_ALIGNMENT_MODEL", "base"))
    args = parser.parse_args()
    try:
        align_captions(args.script, args.audio, args.timings, model_name=args.model)
    except Exception as exc:
        print(f"Caption alignment failed closed: {exc}", file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
