# FARACHI Video Rendering

Use the existing renderer; do not replace it to compensate for weak scene design. Inspect current `render.js`, job configuration, asset paths, and scene contract first.

Known scene contract: set `window.ready = true` only after required local assets and fonts load; expose deterministic `window.setTime(seconds)`; derive every animated property from absolute time; support arbitrary seek order without stale transforms or accumulated state; use local pinned assets during CI.

Match aspect ratio, resolution, frame rate, duration, and audio timing to job configuration. Check Persian font loading and RTL rendering. Run a short preview before full export.

Validate browser errors, missing assets, scene coverage, deterministic A→B→A seeking, transition boundaries, frame diversity, MP4 playability, audio/video duration, and metadata. Inspect representative frames and motion, not just process exit codes. Report planned, implemented, rendered, and visually inspected work separately.
