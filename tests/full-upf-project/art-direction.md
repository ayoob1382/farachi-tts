# UPF Full Project — Art Direction & Implementation
- Format: Persian scientific explainer, 9:16, 1080×1920, 30 fps.
- Narrative arc: false binary → observational association → controlled overeating trial → supported vs unresolved pathways → UK crossover → male trial → limitations → classification → balanced synthesis.
- Visual language: minimalist flat shapes + purposeful line art; warm paper background, ink outlines, teal/orange comparison arms, mustard uncertainty markers.
- Nine individually composed scenes; no stock-food slideshow, characters, generic loop, or invented chart axis.
- Nine visual scenes remain intact. Each scene's narration is split into complete, speakable phrase clips; fake CI caption start/end are measured from each phrase clip's actual trimmed PCM sample boundaries; real Gemini production uses local stable-ts forced alignment against one full narration clip per scene. No proportional word-time estimation is used. Scene animation and phrase captions share the same absolute audio timeline.
- Source and claim map: tests/fixtures/research-backed-story-script/upf-adversarial/.
- Test audio is synthetic and validates timeline/mux/QA only; it does not validate natural Persian TTS quality.
- Research caveat: observational associations do not prove causation; Hall 2019 demonstrates short-term ad-libitum intake differences; UK 2025 trial found greater weight loss on minimally processed diet; Preston 2025 is small/short and diets differed in nutrient composition. Do not claim infertility or an isolated pure-processing effect.
