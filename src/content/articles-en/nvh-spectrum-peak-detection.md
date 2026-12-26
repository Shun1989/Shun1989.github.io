---
title: "Spot Anomalous Peaks in NVH Spectrum Screenshots with AI in 3 Minutes"
date: "2026-08-21"
category: "Acoustics"
summary: "Hand an NVH spectrum screenshot to AI to flag anomalous peaks, frequencies and dB levels, with the threshold rules that stop it from pointing at normal peaks."
words: 1800
minutes: 10
---

Spectrum screenshots, vibration curves and bench reports pile up faster than anyone can inspect them. Counting grid squares by eye on a printout takes half an hour and still misses peaks. This walkthrough shows how to let WorkBuddy read engineering images and, more importantly, how to crop them and write thresholds so it points at the right peak.

## What problem this solves

You have a spectrum plot and want a list of candidate anomalous peaks with frequencies and levels, plus a first hypothesis on excitation source. AI vision handles the first pass in a couple of minutes; you keep the engineering judgment.

## Who this is for

- NVH, vibration and acoustic test engineers flagging peaks for reports
- Quality and project engineers reading test screenshots or assembly photos quickly
- Anyone with a folder of plots and no time to inspect them one by one

## Materials

A computer with the WorkBuddy desktop client and one image to read (spectrum plot, vibration curve, bench photo or assembly photo). For frequency labels, keep the axes and units visible in the screenshot.

## Interface steps

1. Open WorkBuddy and click "新建任务" (New task). Choose a regular conversation task; image reading works in a standard chat without a design mode.
2. Drag the image into the input box, or click "+" beside the input box to upload it.
3. Type a specific question, for example: "Which peak in this spectrum has the highest amplitude? Give the frequency in Hz."
4. Press Enter. The model answers from the image with locations, values and anomalies.
5. To go further, follow up: "List the possible excitation sources for that peak frequency."
6. When satisfied, copy the structured list into your report.

## Prompts

One-line version:

```text
In this NVH spectrum screenshot, mark the 3 highest-amplitude peaks. Give each frequency (Hz) and approximate level (dB), judge which is most likely anomalous, and give one remediation direction.
```

Structured version (recommended):

```text
Role: You are an automotive NVH engineer.
Task: Analyze the vibration spectrum screenshot I uploaded.
Requirements:
1. Mark the 3 highest-amplitude peaks.
2. Give frequency (Hz) and relative level (dB) for each.
3. Identify which peak deviates most from background noise and is most likely anomalous.
4. Give one actionable remediation direction (electromagnetic excitation / mechanical imbalance / structural resonance: pick one).
Output: Conclusion first, then evidence. No preamble.
```

## First failure

My first upload was a full-page bench report screenshot containing six small subplots, with only "find what's abnormal" as instruction. The model carefully pointed to a peak in the middle plot. Checking afterwards, that peak was within tolerance, and the real outlier sat in the bottom-right subplot.

Cause: cluttered image plus vague criteria. The model did not know which subplot mattered or what counted as abnormal, so it picked the most visually prominent peak.

## Fixed prompt

Crop to a single plot and state the threshold explicitly:

```text
Look only at this order plot. Background noise is around 40 dB. Peaks rising more than 20 dB above background count as anomalous. Mark all anomalous peaks with their corresponding rpm.
```

## Sample output

A structured list: peak 1 at 1280 Hz (~72 dB), matching a motor electromagnetic order, 32 dB above background, most likely anomalous, with a suggestion to adjust drive parameters to suppress that electromagnetic force component; peak 2 at 315 Hz (~55 dB), near a structural mode, needs modal test confirmation; peak 3 at 60 Hz (~48 dB), within tolerance, observe only. Every conclusion carries numbers you can defend in a review.

## Reusable template

Fill in the brackets for any engineering image:

```text
Role: You are a [domain] engineer.
Task: Analyze the uploaded [image type] screenshot.
Requirements:
1. Mark the [N] most important features.
2. Give [unit 1] and [unit 2] for each.
3. Point out which is most likely anomalous and why.
4. Give one remediation direction ([option A] / [option B] / [option C]: pick one).
Output: Conclusion first, then evidence.
```

## 5-minute practice

Open a regular WorkBuddy chat, drop in any image on your desk (even a product photo) and ask with the template above: "Mark the 3 most prominent features in this image." Check whether the model actually read the picture rather than guessing.

## Experience from the floor

During motor NVH remediation on a concealed door-handle actuator (project code DemoA), a customer heard a high-pitched whine at low speed on the bench. We printed the order plot. In the past my colleagues and I would spend a morning counting grid squares on colored paper to find which speed produced a spike and which electromagnetic order it matched. Now I drop the screenshot into WorkBuddy with "order plot only; peaks over 20 dB above background are anomalous" and get a marked list in three minutes. The whine trace locked straight onto an electromagnetic order and disappeared after drive parameter tuning. Let AI draft the peak list; spend your time on diagnosis and fix.

## A mistake I made myself

The same six-panel bench screenshot once made it into my weekly report. The model confidently flagged a peak in the middle subplot and I pasted it in. The customer's engineer replied by email: "That peak is within tolerance. The out-of-spec one is bottom right." That is where the strict rules in this article came from: single-plot crops and explicit thresholds, every time.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
