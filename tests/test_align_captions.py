#!/usr/bin/env python3
import json
import os
import tempfile
import unittest
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from align_captions import align_captions


class FakeResult:
    def __init__(self, segments):
        self.segments = segments

    def to_dict(self):
        return {"segments": self.segments}


class FakeModel:
    def __init__(self, segments):
        self.segments = segments
        self.received_text = None
        self.kwargs = None

    def align(self, audio, text, **kwargs):
        self.received_text = text
        self.kwargs = kwargs
        return FakeResult(self.segments)


class AlignCaptionsTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.script = os.path.join(self.tmp.name, "script.json")
        self.timings = os.path.join(self.tmp.name, "timings.json")
        with open(self.script, "w", encoding="utf-8") as f:
            json.dump({"segments": [
                {"text": "سلام دنیا، امروز اینجاییم.", "phrases": ["سلام دنیا،", "امروز اینجاییم."]},
                {"text": "این یک آزمایش است.", "phrases": ["این یک آزمایش است."]},
            ]}, f, ensure_ascii=False)
        with open(self.timings, "w", encoding="utf-8") as f:
            json.dump({"sentences": [
                {"start": 0.6, "end": 3.0},
                {"start": 3.45, "end": 5.2},
            ]}, f)

    def tearDown(self):
        self.tmp.cleanup()

    def test_phrase_timestamps_are_taken_from_aligned_words(self):
        segments = [
            {"words": [{"start": 0.72, "end": 1.1}, {"start": 1.12, "end": 1.55}]},
            {"words": [{"start": 1.62, "end": 2.0}, {"start": 2.02, "end": 2.45}]},
            {"words": [{"start": 3.6, "end": 4.0}, {"start": 4.05, "end": 4.8}]},
        ]
        model = FakeModel(segments)
        cues = align_captions(self.script, "voice.wav", self.timings, model=model)
        self.assertEqual(len(cues), 3)
        self.assertEqual([x["text"] for x in cues], ["سلام دنیا،", "امروز اینجاییم.", "این یک آزمایش است."])
        self.assertEqual([x["scene_index"] for x in cues], [0, 0, 1])
        self.assertAlmostEqual(cues[0]["start"], 0.72)
        self.assertAlmostEqual(cues[0]["end"], 1.55)
        self.assertEqual(model.kwargs["language"], "fa")
        self.assertTrue(model.kwargs["original_split"])
        with open(self.timings, encoding="utf-8") as f:
            saved = json.load(f)
        self.assertEqual(saved["alignment"]["engine"], "stable-ts")

    def test_missing_word_timestamps_fail_closed(self):
        model = FakeModel([{"start": 0.7, "end": 1.5}, {"words": []}, {"words": []}])
        with self.assertRaises(RuntimeError):
            align_captions(self.script, "voice.wav", self.timings, model=model)


if __name__ == "__main__":
    unittest.main()
