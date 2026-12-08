#!/usr/bin/env python3
"""Static integration checks: confirm the selected FARACHI skills are actually represented in the render fixture."""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
REGISTRY = ROOT / "skills/registry.json"
FIXTURE = ROOT / "tests/graphic-skills-validation"
required = {"storyboard-direction", "voice-motion-sync", "timing-easing", "video-rendering"}
reg = json.loads(REGISTRY.read_text(encoding="utf-8"))
active = {s["id"]: s for s in reg.get("skills", []) if s.get("status") == "active"}
missing = required - active.keys()
assert not missing, f"Registry missing active skills: {sorted(missing)}"
for sid in required:
    p = ROOT / active[sid]["path"]
    assert p.is_file() and p.stat().st_size > 100, f"Missing/empty skill guide: {p}"

semantic_map = json.loads((FIXTURE / "semantic-visual-map.json").read_text(encoding="utf-8"))
shotlist = json.loads((FIXTURE / "shotlist.json").read_text(encoding="utf-8"))
motion = json.loads((FIXTURE / "motion-plan.json").read_text(encoding="utf-8"))
script_data = json.loads((FIXTURE / "script.json").read_text(encoding="utf-8"))
storyboard = (FIXTURE / "storyboard.md").read_text(encoding="utf-8")
scene = (FIXTURE / "scene.html").read_text(encoding="utf-8")

scenes = shotlist.get("scenes", [])
assert len(scenes) >= 3, "Storyboard should contain multiple distinct beats"
assert all(s.get("scene_id") and s.get("visual_thesis") and s.get("focal_element") and s.get("motion_events") for s in scenes), "Every shot must have a visual thesis, focal element and purposeful motion"
assert all(len(s.get("narration_segments", [])) >= 1 for s in scenes), "Every shot must map to spoken narration"
assert len(motion.get("beats", [])) == len(scenes), "Motion plan beats must map 1:1 to storyboard scenes"
assert motion.get("timebase", "").startswith("absolute"), "Motion plan must use absolute audio timeline"
assert "not word-level" in motion.get("caption_granularity", ""), "Do not overclaim word-level alignment"
assert all(f"cue-{i:02d}" in shotlist["scenes"][i-1]["scene_id"] for i in range(1,9)), "Storyboard shotlist must label eight phrase cues"\nassert "Semantic review gate" in storyboard, "Storyboard must state semantic review gate"
assert "window.setTime" in scene and "window.ready=true" in scene.replace(" ", ""), "Renderer must expose deterministic setTime and ready contract"
assert "T.sentences" in scene and "start" in scene and "end" in scene, "Caption and scene timing must use generated audio cues"
assert "$('caption').textContent=active?active.text:''" in scene, "Only active phrase caption should be rendered, not whole script"
assert script_data, "Narration fixture is empty"
assert len(semantic_map.get("checks", [])) == len(script_data.get("segments", [])), "Every narration phrase must have a semantic visual QA entry"
assert all(c.get("must_show") and c.get("segment") == i for i, c in enumerate(semantic_map["checks"])), "Every phrase needs ordered, explicit visual evidence"
assert "Semantic match gate" in (ROOT / active["storyboard-direction"]["path"]).read_text(encoding="utf-8"), "Storyboard skill must require semantic match gate"
assert "Semantic synchronization gate" in (ROOT / active["voice-motion-sync"]["path"]).read_text(encoding="utf-8"), "Sync skill must separately validate semantic alignment"
print(json.dumps({
  "result":"PASS",
  "activeSkillDocsVerified":sorted(required),
  "storyboardSceneCount":len(scenes),
  "motionBeatCount":len(motion.get("beats",[])),
  "captionContract":"phrase-level TTS cue timing; not forced word alignment",
  "semanticAlignment":"each narration phrase has explicit must-show visual evidence",
  "timebase":"absolute generated audio timeline",
  "renderer":"existing deterministic window.setTime contract",
  "note":"Static integration contract only; browser/render QA is a separate workflow step."
},ensure_ascii=False,indent=2))
