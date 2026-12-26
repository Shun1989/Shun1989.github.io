---
title: "Classify 50 DVP&R Issues in 10 Minutes for a Review Meeting"
date: "2026-09-05"
category: "Engineering"
summary: "Group a prototype issue list by system, severity and owner, handle missing S/O/D honestly, and compute an RPN-sorted table you can take into a review."
words: 2100
minutes: 12
---

After a prototype DVP&R run, quality hands you fifty rows of issues. Systems are half filled in, S/O/D have blanks, and "motor group", "motor section" and "e-drive section" are the same team. Your boss wants a risk-ranked review list in the afternoon. Here is how to get it from WorkBuddy in ten minutes without the four classic calculation mistakes.

## What problem this solves

Three things, done by hand in an afternoon: normalize teams and statuses, compute RPN correctly (and flag missing ratings instead of guessing), and group by system and owner into a risk-ranked table plus a per-team action list.

## Who this is for

- Quality and test engineers preparing risk-ranked review tables
- Project engineers assigning corrective actions by team and tracking open items
- Supplier quality teams grouping multi-vendor DVP&R issues by system
- R&D leads checking where the top risks cluster before a review

Not a fit if you need formal signed 8D closures. This covers sorting and classification of an existing list, not the closure process itself.

## Materials

- A DVP&R issue list in Excel (`.xlsx`) or CSV with at least issue ID, description and system columns. S/O/D, owner team and status help.
- Your internal S/O/D rating rubric (optional). Without it, leave missing scores as "To be rated".
- WorkBuddy desktop client able to read local files.
- Excel as output format.

Practice file `dvpr_sample.csv` (deliberately messy):

```csv
ID,Description,System,S,O,D,Owner,Status
P-01,Commutation spark radiation over limit,Electric drive,7,4,5,Motor group,Closed
P-02,Gearbox tooth breakage at 800h,Transmission,,6,3,Motor section,Open
P-03,Insufficient low-temp start torque,Electric drive,5,3,4,E-drive section,Closure planned
P-04,Intermittent bearing noise,Transmission,9,2,6,Motor group,Open
P-05,Connector water ingress,Body structure,6,5,4,Structure section,Pending closure verification
P-06,Software calibration timeout,Electronic control,4,3,5,Software group,Open
```

## Interface steps

1. Open WorkBuddy and type a task in the bottom input box.
2. Click "选择工作空间" (Select workspace) and pick an empty folder for this task.
3. Drag the Excel file into the input box, or click upload. Use `@` to reference your S/O/D rating rubric if you have one.
4. State goal, input, output format and constraints in the prompt.
5. Press Enter. The stream shows which rows are read, which values are flagged missing and how RPN is computed. Artifacts appear on the right.
6. Open the Excel under "产物" (Artifacts), verify, then download or upload to Tencent Docs or an ima knowledge base.

## Prompts

One-line version:

> Group these 50 DVP&R issue rows by system, severity and owner team. Handle missing S/O/D without guessing, compute RPN, sort by risk, and give me an overview table and a per-team detail table in Excel.

Structured version:

```text
Role: You are a DVP&R issue list analysis assistant for automotive R&D.
Task: From the N-row issue list I provide (Excel/CSV), handle missing values, compute RPN, classify by system and owner, and sort by risk into two tables.

Inputs:
- N issue rows with columns: ID / description / system / S / O / D / owner team / status
- Optional rating rubric: 1-10 criteria for S, O and D

Output requirements:
1. Row by row: infer system from description if blank; if any of S, O, D is missing mark it "To be rated", never invent numbers.
2. RPN = S x O x D, computed only when all three are numeric.
3. Normalize owner team names via an alias map (e.g. motor group / motor section / e-drive section -> E-drive Engineering). Append the mapping table at the end.
4. Status strictly from the field: only "Closed" and "Pending closure verification" count as closed; anything containing "planned", "open" or "pending" counts as open. No inference.
5. Table 1 "Overview": one row per issue, columns = ID / system / S / O / D / RPN / normalized owner / status / risk band (RPN >= 100 High, 40-99 Medium, < 40 Low).
6. Table 2 "By owner team": grouped by normalized team, columns = ID / description / RPN / status / suggested action ("Review first" for open items with RPN >= 100).
7. End with a "Top risks" list sorted by RPN descending for items with RPN >= 100.
8. Output Excel with two extra sheets: "Team alias map" and "Items to rate".

Constraint: Use only list fields and descriptions. Never invent symptoms. RPN must be multiplication, never addition or averaging.
```

## How my first run failed

First attempt: I dropped in the 50-row sheet and wrote only "group by system and team, calculate RPN". Four things went wrong:

- RPN came out as S+O+D addition (P-02 written as 6+3=9), wrecking the sort.
- Three names for the same team were treated as three separate teams, splitting ownership.
- "Closure planned" was judged closed, making P-03 vanish from the open list. It surfaced at the review when the customer asked.
- Blank S on P-02 was silently filled with 5. Tooth breakage causing end-of-life loss of function should be 9, so RPN was badly understated.

## Fixed prompt constraints

```text
1. RPN is strictly S x O x D. If any of S, O or D is missing, mark "To be rated" and do not compute RPN.
2. Build and apply the owner team alias map first (motor group / motor section / e-drive section -> E-drive Engineering). Append the map for my check.
3. Status strictly from field text: "Closed" and "Pending closure verification" are closed; anything containing planned/open/pending is open. No inference.
4. Missing S/O/D is marked "To be rated", never filled by you. If severity direction can be suggested from description, write "Suggested S: X" in a note for my confirmation.
```

## Sample output

Table 1 · Overview (excerpt from sample):

| ID | System | S | O | D | RPN | Owner | Status | Risk |
|---|---|---|---|---|---|---|---|---|
| P-04 | Transmission | 9 | 2 | 6 | 108 | E-drive Engineering | Open | High |
| P-01 | Electric drive | 7 | 4 | 5 | 140 | E-drive Engineering | Closed | High |
| P-02 | Transmission | To be rated | 6 | 3 | To be rated | E-drive Engineering | Open | To be rated |
| P-05 | Body structure | 6 | 5 | 4 | 120 | Structure Engineering | Pending verification | High |
| P-03 | Electric drive | 5 | 3 | 4 | 60 | E-drive Engineering | Open | Medium |

Table 2 · By team (E-drive Engineering):

| ID | Description | RPN | Status | Action |
|---|---|---|---|---|
| P-01 | Commutation spark over limit | 140 | Closed | Keep closure record |
| P-04 | Intermittent bearing noise | 108 | Open | Review first |
| P-02 | Gearbox tooth breakage at 800h | To be rated | Open | Rate S then review first |
| P-03 | Low-temp torque shortfall | 60 | Open | Track next week |

Top risks line: P-01 (140), P-05 (120), P-04 (108), three items with RPN ≥ 100 to lead the review.

## Reusable template

```text
You are a DVP&R issue list analysis assistant. From N rows, handle missing values, compute RPN, classify by system and owner, and sort into two tables.
Per row: infer system from description; missing S/O/D = "To be rated", never guessed. RPN = S x O x D multiplication only.
Build and append owner team alias map. Status from field text only: Closed / Pending closure verification = closed; planned/open/pending = open.
Table 1 Overview: ID/system/S/O/D/RPN/owner/status/risk (>=100 High, 40-99 Medium, <40 Low).
Table 2 By team: ID/description/RPN/status/action ("Review first" for open and RPN>=100).
End with Top risks (RPN>=100 descending) + alias map + items to rate. Output Excel.
```

## Lesson from an old gearbox test

On a micro-motor gearbox DVP&R, a plastic gear broke a tooth at the end of an 800-hour endurance test. We filed it under transmission with severity 6, reasoning "it still turns with one tooth missing." The customer's SQE corrected me in the review: severity follows end-of-life function loss, not today's symptom. A broken tooth means the actuator can jam and lose function at the end of its life, which rates 9 under the company rubric. RPN jumped from 6 x 3 to 9 x 3, landing in the top three, and forced an early 8D and a gear material and module change.

My rule since then: severity is always "what does the vehicle or customer lose when this function fails", never "how bad does it look today". That is why the template above refuses to guess missing scores.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
