# FARACHI Semantic Storyboard — 8 phrase-specific visual cues

**Format:** 9:16 · 1080×1920 · Persian RTL · minimalist flat + line art  
**Timing master:** exact phrase-level TTS segment boundaries from `build/timings.json`.  
**Important:** this fixture validates phrase-level cues, not word-level forced alignment. Each cue must be reviewed independently; a green render/CI does not imply semantic approval.

| Cue | Spoken phrase | Required visible evidence |
|---|---|---|
| 1 | اول، داده‌ها پراکنده‌اند و هرکدام گوشه‌ای افتاده‌اند. | Ten separate coral dots spread across the frame. No funnel or final focus yet. |
| 2 | بعد، قیف آن‌ها را جمع می‌کند تا یک نکته اصلی باقی بماند. | Funnel enters; dots converge; one teal focus mark resolves last. |
| 3 | حالا سه دسته را کنار هم می‌گذاریم تا تفاوتشان دیده شود. | Three cards appear together, each with a distinct symbol. |
| 4 | با مقایسه کارت‌ها، شباهت و تفاوت هر دسته روشن می‌شود. | Common baseline plus visibly different symbols/features; the comparison itself must be apparent. |
| 5 | خط‌ها دو مسیر جدا را به نقطه‌های مشخص وصل می‌کنند. | Two different colored paths draw separately and terminate at visible nodes. |
| 6 | پس می‌بینیم هر جزء به کدام بخش و نقطه مربوط است. | Both paths remain traceable from origin to destination; destination nodes hold clearly. |
| 7 | در پایان، ستون‌ها مرحله‌به‌مرحله بالا می‌روند و روند را نشان می‌دهند. | Three bars grow from one baseline to distinct heights; a trend arrow draws. |
| 8 | و علامت تیک، نتیجه نهایی را مشخص می‌کند. | Only after the trend is established, the final check/result mark appears and holds. |

## Semantic review gate
- Inspect every cue midpoint with audio muted.
- Check start, midpoint, and end of each cue; do not approve based on a single contact sheet or scene-level label.
- Caption presence and visual motion are not proof of meaning.
- If an image only illustrates the broad topic or uses generic decoration, mark semantic FAIL.
- Automated DOM/pixel checks can verify cue structure and visible elements, but a human visual review is still required for actual meaning.
