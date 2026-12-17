# Gemini TTS + motion integration run request — 2026-12-17

This marker intentionally triggers the existing `.github/workflows/gemini-tts-motion-test.yml` push workflow on this test branch.

The workflow uses the repository's existing `build_audio.py` Gemini TTS implementation with the configured `GEMINI_API_KEY`, then runs the existing browser/QA checks, renders the Persian narration-led motion scene, muxes narration and music, and uploads the WAV, timing JSON, MP4, contact sheet, and QA report.

This file is a run marker only; it does not change the narration, TTS engine, renderer, or scene.
