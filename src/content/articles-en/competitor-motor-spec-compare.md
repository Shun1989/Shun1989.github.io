---
title: "Turn Three Competitor Motor Spec Sheets into a Comparison Table in 15 Minutes"
date: "2026-09-01"
category: "Engineering"
summary: "Use WorkBuddy to pull motor parameters from three official competitor datasheets, normalize units to metric and cite page numbers so the table can go straight into a design review."
words: 1900
minutes: 10
---

The review is tomorrow morning and you have been asked for a parameter comparison between your motor and three competitors. Copying numbers out of PDF datasheets by hand is slow, and it is easy to miss the mechanical interface specs. This walkthrough shows how to have WorkBuddy extract and normalize values from official datasheets while citing where every number came from.

## What problem this solves

You want one table: parameter rows on the left, three competitors and your own product across the top, consistent metric units, and a source page or link next to every figure. Doing it by hand means opening three PDFs, converting units in your head and cross-checking columns until your eyes blur.

With WorkBuddy, you drop the three datasheet links or PDF files into a workspace, describe the extraction rules, and get an Excel table in the artifacts panel. Fifteen minutes, including a manual check.

## Who this is for

- Motor, micro-motor and actuator engineers writing benchmarking or selection reports
- Sourcing and supplier management teams normalizing technical specs across vendors
- Project and pre-development teams doing technical benchmarking before kickoff
- Quality engineers comparing competitor figures mentioned in customer complaints against their own

Not a fit if you want non-public data behind paid databases. This workflow only covers public datasheets and official product pages.

## Materials to prepare

- Three competitor datasheets: official PDF links or downloaded PDF files. Product web pages work too, though some parameters may be missing.
- Your own product parameter sheet (Excel or document) to serve as a fourth "ours" column.
- WorkBuddy desktop client with network access for fetching pages.
- Output format: Excel (`.xlsx`) by default, so you can paste it into review slides.

## Step-by-step in the interface

1. Open WorkBuddy and write a one-line task in the input box at the bottom (full prompts below).
2. Click "选择工作空间" (Select workspace) at the lower-left of the input box and choose an empty folder for this benchmark so outputs do not mix with other projects.
3. Add context: paste the three competitor links into the input box, or drag the PDF files in. Use `@` to reference your own parameter sheet if you saved one.
4. State four things in the prompt: goal, input, output format and constraints. The official docs emphasize this, and it directly decides whether the result is clean.
5. Press Enter. The conversation stream shows which pages are being read and which values are extracted. The right-hand panel shows artifacts, all files and preview.
6. When the run finishes, open the generated table in "产物" (Artifacts), check it, then download.

## Prompts

One-line version for a first try:

> Extract the three competitor motor spec sheets below into one comparison table, add our product as a fourth column, convert all units to metric, cite page number or URL for every figure, and output Excel.

Structured version (recommended, swap the bracketed fields):

```text
Role: You are an automotive parts competitive analysis assistant.
Task: Using the three competitor motor datasheets (links/files) and our own parameter sheet I provide, build a benchmarking table.

Inputs:
- Competitor A datasheet: [link or file]
- Competitor B datasheet: [link or file]
- Competitor C datasheet: [link or file]
- Our product parameters: [file or text below]

Output requirements:
1. Rows are parameters; columns are Competitor A / Competitor B / Competitor C / Ours.
2. Cover at least six groups: electrical (rated voltage, no-load speed, stall torque, rated power), mechanical interface (flange dimensions, shaft diameter, pinout), performance (peak efficiency point), noise (measured dB(A)), lifetime (hours), certifications (e.g. IATF 16949 / UL).
3. Convert all units to metric: torque in mN·m, speed in rpm, dimensions in mm.
4. Put the source in parentheses after each value (page number or URL). Exclude values from press releases, marketing copy or advertorials.
5. Output Excel (.xlsx) with bold headers and non-standard original units flagged in red.
6. Add a final row "Data gaps" listing parameters not publicly disclosed by all three that need physical testing.

Constraint: Use only official datasheets or product specification pages. Never guess or fill default values.
```

## How my first run failed

The first time, I pasted three product URLs and pressed Enter without constraining units or model status. The table looked tidy and had three real problems:

- One page belonged to a discontinued older model, mixed into a table about current production parts.
- Torque units differed: one in mN·m, one in N·cm, one in oz·in. They lined up in columns but could not be compared.
- One cell held a marketing claim from a competitor WeChat post ("next-generation efficiency up 30%"), treated as a measured figure.

## Fixed prompt constraints

Add these three lines and re-run:

```text
1. Only use current production models. If a page says "discontinued / EOL / old version", skip it and note that.
2. Convert every physical quantity to metric. Never keep imperial or mixed units; keep the original value in parentheses after the converted value.
3. Sources are limited to official manufacturer datasheets or published spec sheets. Exclude press releases, marketing posts and advertorials, and record excluded items in "Data gaps".
```

With those added, units and model status line up and sources are traceable.

## Sample output (excerpt)

| Parameter | Competitor A | Competitor B | Competitor C | Ours |
|---|---|---|---|---|
| Rated voltage | 12 V | 12 V | 24 V | 12 V |
| No-load speed | 4200 rpm | 3800 rpm | 5100 rpm | 4500 rpm |
| Stall torque | 85 mN·m | 72 mN·m (orig 7.3 N·cm) | 110 mN·m | 90 mN·m |
| Mounting flange | Ø28 mm | Ø28 mm | Ø35 mm | Ø28 mm |
| Noise at no-load | 38 dB(A) | Not published | 41 dB(A) | 36 dB(A) |
| Lifetime | 3000 h | 2500 h | Not published | 3500 h |

The final "Data gaps" row notes that Competitor B's noise and Competitor C's lifetime are not published and need bench testing or sample requests.

## Reusable template

Save this as your benchmarking prompt and only change inputs and parameter groups next time:

```text
You are an automotive parts benchmarking assistant. Based on N competitor [part type] datasheets and our parameter sheet, build a comparison table.
Rows = parameters; columns = Competitor 1...N + Ours. Cover six groups: [electrical / mechanical interface / performance / noise / lifetime / certifications].
Normalize all units to metric. Cite page number or URL for every value. Use only official datasheets; exclude marketing material. Output Excel and end with a Data gaps row.
```

## A 15-minute practice

Pick two competitor parts you know (any type: sensors, connectors, motors), find one public datasheet link each, and run the structured prompt to get a two-column table. The point is practicing the "normalize units" and "cite sources" rules, not speed.

## Lesson from an old project

In 2019 I benchmarked window-lift motors for a new-energy customer, hand-copying datasheets from three German and Japanese suppliers into a table. In the review, the structural engineer's first question was: "Why are flange dimensions and pinout missing?" I had copied only electrical parameters and skipped all mechanical interface specs. The proposal was sent back.

Since then my rule has been fixed: lock six parameter groups before comparing motors: electrical, mechanical interface, performance curve, noise, lifetime and certifications. Miss one and the benchmark is not finished. That rule is baked into the prompt above.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
