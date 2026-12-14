# FARACHI Core v4 — Imported Package Index

This folder tracks the uploaded `farachi_core_v4.zip` package for a later video-rendering trial.

## Archive contents

The ZIP contains a Python package under `farachi/farachi/`:

- `audio.py` — audio handling
- `render.py` — video rendering
- `qc.py` — quality checks
- `art.py` — visual/art helpers
- `spec.py` — video specification
- `text.py` — text handling
- `library.py` — asset/library utilities
- `story.py` — story construction
- `__init__.py`

Also included:

- `README.md`
- `examples/story.json`
- `examples/solar.json`
- `tests/test_story.py`
- `tests/test_farachi.py`
- `tests/__init__.py`

## Note

This index was added on the `feat/farachi-motion-skills` branch. The original ZIP's Python source files have not yet been copied into this repository; this file records their structure so the package can be integrated and tested without overwriting existing FARACHI code.