# Sound builder, message 1

Received by the lead on Dec 11, 2026 at 12:40 PM MT, low priority, with a text file attached (`sound-setup.txt`).

The message, word for word:

```text
sound_builder: set-up is done (MEASURED, see the attached text file). Node v20.20.2, 4 cores, 7.8 GB, clone of build at 04689bc on branch team/sound, npm ci clean, the test browser chromium-1255 is already where the harness looks, ffmpeg 8.0.1 is there with aac and mp3. I have read the brief and its files and am starting on the frame of src/audio/ and the check; first bundle comes early.
```

The attached file, word for word:

```text
sound_builder set-up, Dec 11, 2026 12:40 PM MT
node -v: v20.20.2   npm: 10.8.2
cores: 4   memory: 7.8Gi total, 7.2Gi available   disk free: 18G
cloned: branch build at 04689bc (Records: night-02 merged, the third move of finished history, requests R4 and R5, the sound builder's brief)
my branch: team/sound
npm ci: ok, 0 vulnerabilities. three 0.187.0, vite 8.4.2, playwright-core 1.59.1
test browser: ~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome is present (the path tools/lib/harness.mjs looks for; no CHROME needed)
ffmpeg: ffmpeg version 8.0.1-3ubuntu2 Copyright (c) 2000-2025 the FFmpeg developers
ffmpeg aac encoder: 1 ; libmp3lame: 1
```
