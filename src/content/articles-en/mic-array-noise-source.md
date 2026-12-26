---
title: "Pinpoint Noise Sources with a Microphone Array in 5 Steps"
date: "2026-07-23"
category: "Acoustics"
summary: "Use WorkBuddy to compare beamforming sound-pressure CSV data against local neighbor baselines so normal airflow gradients stop hiding real air leaks."
words: 2000
minutes: 12
---

Wind noise or a squeak around a door, tailgate or sunroof can defeat three days of single-microphone point checks. A microphone array draws a sound-pressure heatmap, but red on the map does not automatically mean a leak: airflow itself has a pressure gradient. Here is how to use WorkBuddy to read array CSVs against local neighbors and turn a heatmap into a corrective-action list.

## Three-step overview

Drop array data (sound-pressure CSV plus a spectrum screenshot or site photo) into WorkBuddy, compare anomalies per band against neighbors, and get a prioritized list with coordinates and dB offsets. Two input files do the job: sound-pressure levels per measurement point in CSV, and a photo of the scanned area. WorkBuddy reads, compares, ranks and drafts the list.

## Who this is for

- NVH test engineers using handheld arrays or acoustic cameras who need location reports for design fixes
- Quality engineers handling wind-noise complaints who must separate seal issues from structural resonance
- Project managers who need a review-ready action list from heatmaps

## Materials

1. Array scan CSV with at least five columns: point ID, X (mm), Y (mm), Z (mm), A-weighted sound pressure level dB(A). Sample below if you lack hardware data.
2. A front photo of the scanned area with main features marked (seal strip, latch, hinges, glass run channel).
3. Ambient background noise dB(A) to judge true outliers.
4. A WorkBuddy workspace (e.g. `NVH-source-locating`) containing the CSV and photo.

Sample CSV `door_seal_scan.csv`:

```csv
Point,X_mm,Y_mm,Z_mm,dBA,Note
P01,0,200,850,58.2,Upper seal
P02,50,200,850,61.5,Upper seal
P03,100,200,850,63.8,Upper seal (high)
P04,0,400,850,54.1,Middle seal
P05,50,400,850,55.3,Middle seal
P06,100,400,850,56.0,Middle seal
P07,0,600,850,52.7,Lower seal
P08,50,600,850,53.1,Lower seal
P09,100,600,850,60.2,Lower seal (elevated)
P10,0,200,500,57.8,Latch area
P11,50,200,500,55.0,Latch area
P12,0,400,300,49.5,Hinge
P13,50,400,300,48.7,Hinge
```

## Button-level steps

**Step 1**: Open WorkBuddy, click "工作空间" (Workspace) on the left and create a project space for this scan.

**Step 2**: Drag `door_seal_scan.csv` into the workspace. Columns are recognized automatically.

**Step 3**: Paste the prompt below into the chat and press Enter.

**Step 4**: Review the ranked anomaly table and the regional baseline comparison.

**Step 5**: Cross-check anomaly coordinates against the site photo and send the corrective list to design engineers.

## Full prompt

```text
You are an acoustic analysis assistant for an NVH test engineer. The attached CSV holds microphone-array scan data around a door seal: point ID, 3D coordinates (mm), A-weighted level dB(A) and zone note.

Analyze as follows:
1. Compute the mean and median dBA across all points.
2. Flag anomalies: points above mean + 5 dB are "Watch list"; above mean + 3 dB and below + 5 dB are "Re-check".
3. Summarize by zone (upper / middle / lower seal, latch area, hinge): dBA range and outlier count.
4. Output a priority ranking table (most to least severe) with: rank, point ID, dBA, dB above mean, zone, coordinates and suggested fix direction.
5. Generate a corrective-action table: index | location description | current dBA | target dBA | recommended fix | verification method. Target dBA is set below that zone's mean.
```

## First failure

My first run flagged too broadly. P03 at 63.8 dBA really was a local seal leak, but the gradient from P01 (58.2) down to P07 (52.7) was simply normal airflow: the upper seal sits closer to the wind source and naturally runs higher in dBA than the lower seal.

Cause: the prompt used global mean plus 3 dB, which cannot tell a built-in airflow gradient from a local leak point.

## Fixed prompt: local neighbor baseline

```text
Change anomaly detection to same-zone neighbor comparison:
- For each point, take the median dBA of its nearest 2-3 points inside the same zone as the local baseline.
- More than 5 dB above that local baseline: mark "Suspected leak".
- 3 to 5 dB above baseline: mark "Re-check".
- Output the neighbor comparison table alongside so an engineer can judge gradient versus local spike.

Separate two root-cause directions in recommendations:
- Seal issue: a step change along the seal path; check compression, lip fold-over or bulb damage.
- Structural resonance: dBA concentrated at low frequency (< 500 Hz) and aligned with large sheet-metal panels in the photo; consider damping or rib stiffening.
```

## Sample result

Zone baseline comparison:

| Zone | Baseline dBA | Points | Outliers | Max outlier |
|---|---|---|---|---|
| Upper seal | 59.0 | 3 | 1 | 63.8 (P03) |
| Middle seal | 55.1 | 3 | 0 | None |
| Lower seal | 52.3 | 3 | 1 | 60.2 (P09) |
| Latch area | 56.4 | 2 | 0 | None |
| Hinge | 49.1 | 2 | 0 | None |

Priority ranking:

| Rank | Point | dBA | Above baseline | Zone | (X, Y) | Direction |
|---|---|---|---|---|---|---|
| 1 | P03 | 63.8 | +4.8 dB | Upper seal | (100, 200) | Bulb possibly not seated; inspect seal compression |
| 2 | P09 | 60.2 | +7.9 dB | Lower seal | (100, 600) | Lower seal misfit; check clip seating |

Corrective-action table:

| No. | Location | Current | Target | Action | Verification |
|---|---|---|---|---|---|
| 1 | Upper front seal, 100 mm from A-pillar | 63.8 | <= 58 | Remove seal and check bulb fold-over; reinstall and measure compression (5-7 mm target) | Re-scan at identical array position; confirm below 58 dBA |
| 2 | Lower front seal, 100 mm from sill | 60.2 | <= 54 | Check all clips seated; replace deformed clips | Re-scan plus 80 km/h road test |

## Reusable template

Next time for a different panel, do three things: swap the CSV, rename the zones in the prompt, and set target dBA to your spec limit.

```text
You are an acoustic analysis assistant for an NVH engineer. The CSV is array scan data for [zone].
1. Compute global mean and median dBA.
2. Group by zones ([zone A], [zone B], [zone C]).
3. Local baseline: median of the 2-3 nearest neighbors in the same zone.
4. > 5 dB above local baseline = "Suspected leak"; 3-5 dB = "Re-check".
5. Output priority ranking + corrective list (location | current dBA | target dBA | fix | verification). Target dBA = zone baseline.
```

## Practice

Run the sample CSV above in WorkBuddy, or swap in your own scan file. Without data, ask WorkBuddy to generate a practice set: "Generate a 20-point array scan CSV for a door panel, 45–68 dBA, with three deliberately anomalous points."

## Lesson learned

When I first started using a B&K handheld array, I worshipped the heatmap. A red patch on screen meant I pulled the seal and fitted a new one, then came back from the track to find it still red. Eventually I understood: "heat" on an array is relative. Panel dBA naturally has gradients: upper window frames run 5–8 dB hotter than lower ones because of airflow, not leakage. A true leak is a step change on the gradient curve, not the highest absolute number.

Short version: the array draws the heatmap; WorkBuddy finds the points that jump off the gradient. You need both for a complete diagnosis.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
