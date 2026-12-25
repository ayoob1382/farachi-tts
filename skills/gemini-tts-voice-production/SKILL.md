# Gemini TTS Voice Production

## Purpose
Generate consistent, natural Persian narration with the repository's tested Gemini TTS implementation. This skill owns voice-generation decisions and audio preparation only; it does not create video scenes, animate graphics, or mix the final soundtrack.

## Source of truth
- Workflow: .github/workflows/make-video.yml
- Generator: build_audio.py
- Persian/model test: gemini_tts_test.py
- Workflow test: .github/workflows/gemini-tts-test.yml

Read these files before changing the audio pipeline. Preserve the proven request format and endpoint unless a replacement has been tested end-to-end. The current generator uses the Gemini Interactions API endpoint https://generativelanguage.googleapis.com/v1beta/interactions, sends the x-goog-api-key header, and extracts audio blocks from the response. Do not silently replace it with a different SDK/API shape.

## Runtime contract
Required:
- GEMINI_API_KEY supplied as an environment variable or GitHub Actions secret. Never hard-code, print, commit, or expose it.
- Python and numpy.
- ffmpeg for decoding audio responses that arrive in a container format.

Optional:
- GEMINI_TTS_MODEL; default: gemini-3.8-flash-tts.
- GEMINI_URL; default: the tested Interactions API endpoint.
- GEMINI_MIN_INTERVAL_SECONDS; default: 21 seconds between requests.
- FARACHI_SKIP_VOICE_OUTLIER_REGEN=1 disables automatic regeneration of pitch outliers to conserve quota.

The GitHub workflow installs dependencies, injects secrets.GEMINI_API_KEY, invokes build_audio.py, and later passes its outputs to mix.py. A GitHub repository connection alone does not grant access to Actions secrets or Google credentials.

## Input format
Input is UTF-8 JSON with a segments array. Each scene segment contains text and may contain a `phrases` array. For fake CI, each phrase is synthesized separately so its exact PCM boundaries can validate the caption contract. For real Gemini production, use `--scene-tts`: one complete scene narration per request (nine requests for the current project), then run `align_captions.py` with stable-ts to align the approved phrase list locally. This avoids exceeding the Free Tier's 10-request daily cap and avoids proportional timing guesses. Without `phrases`, the segment `text` is synthesized as one clip. Optional fields:
- voice: Gemini prebuilt voice name. Defaults to Kore.
- tone: calm, curious, serious, excited, or warm.
- style: explicit natural-language delivery instruction; takes precedence over tone.
- tts_text: used by the comparison test script; keep it synchronized with the spoken text.

Top-level voice, tone, and style act as defaults. Segment-level voice/style overrides the top-level setting. Avoid mixing voices inside one narration unless the script explicitly calls for multiple speakers.

## Persian narration and segmentation
1. Preserve approved Persian wording exactly. Do not paraphrase, translate, or normalize colloquial phrasing during synthesis.
2. Split narration into complete, speakable sentence/phrase segments. Keep clauses together when splitting would damage natural prosody. Do not create one API request for every short fragment.
3. Keep punctuation meaningful: Persian comma and full stop, question marks, ellipses, and pauses should support natural delivery. Do not insert markup unless the selected API/model explicitly supports it.
4. Use one consistent voice across the whole video by default.
5. Assign tone by communicative intent: calm for explanation, curious for a reveal/question, serious for sensitive facts, excited sparingly, warm for a conclusion.
6. Prefer concise, conversational style directions. Never stack contradictory instructions.
7. Check pronunciation of Persian names, abbreviations, numerals, loanwords, and technical terms in a short preview before generating the full narration.

## Built-in delivery presets
- calm: calm, clear and friendly, like explaining something to a smart friend.
- curious: curious and lightly intrigued, natural conversational pace.
- serious: serious, steady and respectful.
- excited: warm and energetic, not shouting.
- warm: warm and conclusive, relaxed pace.

Use explicit style only when a segment needs a more precise direction than these presets.

## Generation behavior
The current build_audio.py implementation:
- Uses 24 kHz, 16-bit, mono PCM as the internal audio format.
- Sends one Gemini request per uncached clip; in the full-UPF production path, one clip is a whole scene, not each caption phrase.
- Caches segment audio under the output directory's seg_cache folder, keyed by model, voice, style, text, and fake/real mode.
- Enforces a default 21-second request interval.
- Stops immediately on HTTP 429 rather than repeatedly consuming quota; unchanged 400/401/403/404 errors are not retried.
- Retries other failures with bounded backoff.
- Decodes WAV/container audio to PCM with FFmpeg when required.
- Trims excess leading/trailing silence while preserving a short natural boundary.
- Normalizes active RMS toward -21 dBFS, with a gain ceiling and clipping protection.
- Checks pitch consistency within each voice group when there are at least three usable segments. Outliers may be regenerated up to three times. This can spend additional quota; set FARACHI_SKIP_VOICE_OUTLIER_REGEN=1 when quota conservation is more important than automatic correction.
- Builds a continuous voice.wav with a 0.6 s lead-in, 0.12 s gaps between phrases within a scene, 0.45 s gaps between scenes, and a 1.8 s tail by default.
- Writes scene start/end times from actual trimmed PCM sample counts. Real Gemini phrase captions are then aligned locally with stable-ts word timestamps; fake CI phrase captions use exact per-phrase PCM boundaries. Neither path divides scene duration proportionally by word count.

Do not change these defaults casually. Any change to sample rate, silence trimming, loudness, request interval, or retry policy must be validated with a real Gemini run and listening review.

## Required outputs
Run:
python build_audio.py path/to/script.json --out build

Expected outputs:
- voice.wav: continuous narration, mono 24 kHz PCM 16-bit.
- timings.json: total duration, title, scene-level `sentences`, and phrase-level `captions` with `scene_index` and `phrase_index`; real Gemini output includes stable-ts alignment metadata.

The timing file is the authoritative audio timing source for downstream subtitle and animation synchronization. Never estimate final timing from text length when actual audio timings are available.

## Quality assurance checklist
1. Confirm the run used real Gemini audio, not --fake.
2. Confirm model, voice, and style settings.
3. Confirm voice.wav exists, is non-empty, and is readable by FFmpeg/FFprobe.
4. Confirm WAV metadata is mono, 24 kHz, 16-bit PCM.
5. Confirm timings.json contains every input segment exactly once, in order, with positive durations and monotonic non-overlapping timestamps.
6. Confirm timing duration matches the WAV duration within the intentional lead/gap/tail design.
7. Listen to the complete narration. Check Persian pronunciation, clipping, unnatural pauses, voice identity drift, abrupt joins, and inconsistent loudness.
8. If pitch consistency reports an outlier, listen before deciding to regenerate. Pitch alone does not prove a bad take.
9. Preserve the WAV and timing JSON as artifacts so the video renderer uses exactly the same narration and timings.
10. Report separately whether audio was generated, metadata-checked, and actually listened to. Do not claim listening QA if only metadata was inspected.

## Failure handling
- Missing GEMINI_API_KEY: stop; do not silently substitute fake speech or another TTS provider.
- HTTP 429: stop and report quota/rate-limit response. Do not loop retries.
- HTTP 400/401/403/404: report model/auth/request error; do not retry unchanged.
- Missing audio block: preserve safe diagnostics without exposing credentials, then fail.
- FFmpeg missing or decode failure: install/fix FFmpeg; do not reinterpret arbitrary bytes as valid audio.
- Missing cache entry: generate only that segment; retain valid cached segments.
- If output sounds inconsistent, inspect segment text, tone/style, voice, and joins before changing the model or endpoint.

## Credential safety
Never commit API keys, .env files, access tokens, or generated credentials. Use GitHub Actions secrets or an environment variable injected by the runtime. Never print request headers or full secret-bearing environment dumps. Generated audio and cache files are build artifacts, not source code.
