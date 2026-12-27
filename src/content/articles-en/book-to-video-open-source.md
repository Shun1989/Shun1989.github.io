---
title: "From a Book Excerpt to a Narrated Video with Open-Source Tools"
date: "2026-07-25"
category: "Open source"
summary: "An open-source WorkBuddy Skill that turns a book excerpt script into illustrated narration with subtitles, with five pitfalls and fixes."
words: 1101
minutes: 6
---

**Who it is for**: people running book channels, turning book notes into short videos, or studying AI automation pipelines.

**What you need**: a computer with Python, a Doubao (ARK) API key (free quota is enough to test), and FFmpeg (free and open source).

## Why I built it

I came across a tutorial titled "I built a book-video Skill with WorkBuddy and made 2,000 RMB in half a day." The author, a solo AI business blogger, wrote a ~300-line Python script that took a book title and produced a 9:16 vertical video: AI images, voiceover, bilingual subtitles and Ken Burns motion in five steps.

The tutorial itself was well written. My reaction was competitive curiosity: could I build a cleaner version with newer tools on my own machine? I had Doubao 5.0 image API access, FFmpeg 8.1 and `edge-tts` installed.

## What the original script did

Five steps:

1. Write the copy (or generate a quote JSON with an LLM).
2. Call the image API once per sentence.
3. Synthesize narration per sentence with `edge-tts`.
4. Render each clip in FFmpeg: background image + audio + subtitles + Ken Burns motion.
5. Concatenate clips with FFmpeg.

Every piece is mature on its own: JSON in Python, HTTP requests for image generation, a public TTS interface, and FFmpeg flags. The value comes from chaining them into one hands-off pipeline where text goes in and a finished video comes out. That observation was the author's point too, and it is true.

## My version: five pitfalls and five fixes

### Pitfall 1: API key scopes

The original used `doubao-seedream-4-0-250828`. I used the newer `doubao-seedream-5-0-260128`. On the first run, the script failed with 404 at the copy-generation step.

The cause: ARK's `chat/completions` endpoint expects an inference endpoint ID, not a bare model name, and my API key only had image generation scope enabled, not text chat.

**Fix**: I embedded a built-in script library instead of relying on a text model at runtime. Three books (The Courage to Be Disliked, Rich Dad Poor Dad, Atomic Habits) ship with ten curated lines each, containing Chinese text, English translation and an image prompt. Unknown books fall back to a generic template. Dropping runtime LLM text calls made generation faster and the wording more controllable.

### Pitfall 2: Image size minimum

The original passed `1080x1920` to the image API, which Doubao 5.0 rejected with `image size must be at least 3686400 pixels`. 2048×2048 equals 4,194,304 pixels; 1080×1920 is only 2,073,600.

**Fix**: Generate at `2048×2048` and crop to `1080×1920` in FFmpeg. Starting from a higher-resolution square source also produced sharper vertical frames after cropping.

### Pitfall 3: The colon in Windows font paths

FFmpeg's `drawtext` filter treats `fontfile=C:/Windows/Fonts/msyhbd.ttc` as an option separator because of the `C:` colon, producing `No option name near '/Windows/Fonts/...'`.

**Fix**: Escape `C:` to `C\:` in the filter string. Verify existence with the raw path; pass the escaped path to FFmpeg.

```python
# Font path (raw for existence check, escaped for FFmpeg drawtext)
CN_FONT_PATH = "C:/Windows/Fonts/msyhbd.ttc"
CN_FONT = "C\\:/Windows/Fonts/msyhbd.ttc"
```

### Pitfall 4: Parentheses in the Ken Burns expression

The original expression had three closing brackets where two were needed, and FFmpeg's `Invalid argument` pointed somewhere else entirely:

```text
crop=1080:1920:'if(lt(t,0),0,min((t*60),108)))':100
```

**Fix**: Simplify the expression and drop the redundant `if`:

```python
# Pan right
ken_burns = "scale=1188:2112,crop=1080:1920:'min(t*60,108)':100"
# Pan left
ken_burns = "scale=1188:2112,crop=1080:1920:'max(108-t*60,0)':100"
```

Alternating four directions gives a slow camera-drift feel.

### Pitfall 5: Apostrophes in English subtitles

An English line read `Stop living for others' expectations`. The straight apostrophe inside FFmpeg `drawtext` single-quoted text collided with the string delimiter and threw `Error parsing filterchain`.

**Fix**: Replace `'` with the Unicode right single quotation mark `’` (`\u2019`) before passing text to `drawtext`, plus escape backslashes, colons and percent signs.

```python
def escape_text(t):
    # FFmpeg drawtext cannot escape single quotes inside a single-quoted string
    # Replace with Unicode right single quote instead
    t = t.replace("'", "’")
    t = t.replace("\\", "\\\\").replace(":", "\\:").replace("%", "\\%")
    return t
```

## Measured output

I tested with ten curated lines from The Courage to Be Disliked:

- Resolution: 1080×1920 (9:16)
- Codec: H.264 + AAC
- Duration: 38.9 seconds (10 quote lines)
- File size: 4.9 MB
- Frame rate: 30 fps

Time breakdown:

| Stage | Time |
|---|---|
| Copy (from built-in library) | Instant |
| Images (10) | ~60 s |
| Speech (10 segments) | ~10 s |
| Rendering (10 clips) | ~20 s |
| Concatenation | ~5 s |
| **Total** | **~90 s** |

When the book is in the local library, the whole run is hands-off.

## Side by side with the tutorial

| Dimension | Tutorial version | My version |
|---|---|---|
| Image model | doubao-seedream-4-0 | doubao-seedream-5-0 (newer) |
| Copy | Hand-written or LLM call | Built-in 3-book library, instant |
| Packaging | Script plus setup instructions | Packaged as a WorkBuddy Skill, one command |
| Retries | None | 3 retries per step |
| Resume | None | Skip image or copy stages and reuse artifacts |
| Frame size | Direct 1080×1920 | 2048×2048 cropped to 1080×1920 |

Code quality was easy to improve. The part I could not beat with code is how he packaged a story and an audience: "2,000 RMB in half a day" came from selling a tutorial and community, not from selling MP4 files. That is an operations moat, not a software one.

## One command

Packaged as a WorkBuddy Skill:

```bash
python scripts/generate.py --book "被讨厌的勇气" --style cinematic --sentences 10
```

Five visual styles (cinematic / minimalist / watercolor / cyberpunk / vintage), four voices (male / female / deep male / broadcast), 8 to 20 lines adjustable.

## Open source

Full code on GitHub: https://github.com/Shun1989/book-video-maker

- `scripts/generate.py` (~450 lines)
- `SKILL.md`
- `README.md`
- `LICENSE` (MIT)

## A grounded note

The main lesson matches the original author's: mature pieces combined into one pipeline are worth more than their sum.

All five pitfalls are fixed in the code. Pitfall zero is yours: do not expect this tool to replace human creative judgment. AI images look like AI images, and TTS still sounds synthetic. This output meets the standard of a fast book-quotes channel: thirty seconds of a few sharp lines with decent visuals. For premium storytelling, treat it as a starting block, not the finish.

## Run it today

1. Clone: `git clone https://github.com/Shun1989/book-video-maker.git`
2. Install: `pip install edge-tts requests`
3. Set key: `export ARK_API_KEY="<your key>"`
4. Run: `python scripts/generate.py --book "被讨厌的勇气"`

Check the exported vertical video for narration, subtitle timing and missing frames.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
