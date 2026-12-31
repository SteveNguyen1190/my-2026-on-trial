# My 2026 on trial

A personal archive of 2026, told as nine case files. Each one is a claim I ran into this year. You vote true or false, then the evidence is unsealed.

Built for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30).

## Run it

No build step and no dependencies. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## What's inside

| File | What it does |
|---|---|
| `cases.js` | The archive: nine claims, their evidence, two open cases and my commits per day |
| `app.js` | Voting, stamps, verdict sheet and the paper trail chart |
| `style.css` | The desk, the folders and the stamp |
| `audio/` | The recordings, plus a manifest. No recording, no button |

## Make it yours

Replace the entries in `cases.js`. A case needs a claim, a verdict, the evidence, and what you do differently now. Bars are optional and are drawn to scale within one case.

### The recordings

I made the audio in Google AI Studio with Gemini 3.8 Flash TTS, as one dialog of 18 speech blocks: the clerk (voice Fola, style "dry, formal court clerk") reads each claim, and the defendant (voice Rami, style "rueful, telling a friend") reads the evidence. I then cut the recording into one mp3 per case. The page only plays the finished files, so it needs no API key.

## Notes

- Votes are kept in the visitor's browser and sent nowhere.
- The numbers come from my own project log and from public counts made in December 2026.
- AI helped me build this.
