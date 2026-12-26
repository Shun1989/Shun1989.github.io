---
title: "Pull One Tracking Table from 10 Mixed 8D Reports in 10 Minutes"
date: "2026-09-23"
category: "Engineering"
summary: "Feed ten 8D reports in mixed formats to WorkBuddy to extract root cause, corrective action and verification status, with rules to catch empty root causes."
words: 2400
minutes: 14
---

Customer complaints pile up into 8D reports in mixed formats: Word and PDF together, fields labeled "Root Cause" in one file and "根本原因" in another, verification status written as closed, under customer confirmation, or left blank. This workflow turns them in one batch into a tracking table, a grouped root-cause table and a management summary that holds up to questioning.

## What problem this solves

Three outputs from ten reports at once:
1. A tracking table with root cause, corrective action and normalized verification status.
2. Root causes grouped by theme so recurring failure modes stand out.
3. A three-line summary for management with exact counts, including missing fields and empty root causes.

Manual reading, copying and grouping takes at least half a day.

## Who this is for

- Quality engineers archiving complaint 8Ds and reporting closure status
- Supplier quality engineers tracking multiple suppliers' 8D submissions
- Project and system engineers finding unclosed items
- R&D engineers looking for shared root causes to feed back into design or process changes

Not a fit when the source 8Ds are empty of substance ("strengthen management" as root cause). AI extracts what is written. This workflow organizes well-written 8Ds; it does not judge whether your root-cause analysis is correct.

## Materials

- Ten 8D files (Word or PDF), each containing at least problem description, root cause, corrective action and verification status, under whatever labels the template uses.
- Optional customer complaint ID mapping; without it, reports are numbered by file name.
- WorkBuddy client able to read local files.

Practice samples (deliberately inconsistent fields, one vague root cause, blanks):

```text
8D_01
Problem: Terminal crimp height 0.92 mm vs 0.95 mm lower spec; 3 defects at customer
Root cause: Press production started before thermal stabilization + manual stroke entry after die change
Corrective action: 20-min preheat at startup; stroke locked in machine program; standard block check every 2h
Verification: Closed, customer confirmed 2026-08-12

8D_02
Problem: Same terminal series, high contact resistance causing intermittent signal
Root cause: Crimping die spring fatigue, insufficient crimp force
Corrective action: Replace die springs + daily first-piece force check
Verification: Pending customer confirmation

8D_03
Problem: Connector insertion force 12% over upper limit
Root cause: Strengthen management, standardize operation
Corrective action: Operator training
Verification: Closed

8D_04
Problem: Wire harness pins bent causing assembly interference
Root cause: Loose pin insert in molding tool
Corrective action: Thread locker on insert + sampling check every 200 parts
Verification: Verification in progress

... (05-10 similar, mixing field labels and status wording, with some blanks)
```

Four traps are built into these samples on purpose: inconsistent field labels, vague root causes, blank statuses and inconsistent status words. That is what real complaint folders look like.

## Interface steps

1. Open WorkBuddy and write a task in the bottom input box.
2. Click "选择工作空间" (Select workspace) and choose an empty folder dedicated to these ten files.
3. Drag all ten 8D files into the input box at once. Use `@` to reference a complaint ID mapping sheet if you have one. State goal, input, output format and constraints.
4. Specify the three extraction rules (three fields, group root causes, normalize status into four tiers) and press Enter. The stream shows which file section is being read; tracking and group tables appear under "产物" (Artifacts) on the right.
5. Open the generated Excel or Markdown, check it, download, or share to Tencent Docs / ima for archiving.

## Prompts

One-line version:

> Extract these 10 8D reports into one tracking table, one row per report, with root cause, corrective action and verification status. Normalize differing field names, group root causes by theme, sort status into four tiers (closed / verifying / customer confirmation / missing), write a management summary, and output Excel.

Structured version (recommended):

```text
Role: You are an 8D batch-processing assistant for an automotive supplier quality engineer.
Task: From the 10 8D reports (Word/PDF) I provide, produce 3 artifacts: a tracking table, a grouped root-cause table and a management summary.

Inputs:
- 10 reports with varying field labels ("Root Cause", Chinese equivalents for root cause)
- Varying status terms ("Closed", "客户确认中", "关闭待验证", "验证中", blank, etc.)

Output requirements:
1. Tracking table columns: report ID / complaint target / problem description (<= 30 Chinese chars or concise English) / normalized root cause / corrective action (concise) / normalized status (four tiers) / normalization note.
2. Grouped root-cause table: group by theme (equipment parameter, tooling, incoming material, vague management), list report IDs plus original root-cause summary per group, mark "Recurring" when >= 2 reports share a cause.
3. Four mutually exclusive status tiers: "Closed" or "Closure" -> Closed; "Customer confirmation in progress" -> Customer confirmation (its own tier); "Verifying" or "Closure pending verification" -> Verifying; blank -> Missing. Keep original wording in the note column.
4. Vague root-cause filter: root causes such as "strengthen management", "standardize operation", "training" with no specific failure location are marked "Root cause to be supplied" and excluded from "Recurring" groups.
5. Management summary within 3 lines: how many of 10 have recurring causes (which type), how many closed, how many verifying or under customer confirmation, how many missing status, how many root causes to be supplied.
6. Output Excel with three sheets: tracking table, root-cause groups, summary.
```

## Four failures on the first run

First time I dropped ten files in with only "organize these 10 8Ds":

- Fields were not unified: English and Chinese labels became two separate columns, looking like two root causes per report.
- Vague root causes were not filtered: "Strengthen management, standardize operation" from 8D_03 was copied verbatim and grouped as a recurring "management" cause. I nearly reported a non-cause to management.
- Status words were not grouped: closed, closure and closure-pending-verification stayed separate, so I could not answer "is it closed or not?"
- Blank statuses were skipped: 8D_07's blank cell was silently dropped, making it look like all ten had statuses.

Together, those four errors make the summary wrong.

## Fixed prompt constraints

Append these four rules to the original prompt:

```text
1. Field unification: map every "Root Cause" or Chinese root-cause label into a single root cause column; keep original field label in a note column for my check.
2. Vague root cause filter: root causes with no specific location (only "strengthen management", "standardize operation", "training", "raise awareness") are marked "Root cause to be supplied", excluded from "Recurring" groups, and listed in a separate list.
3. Four-tier status normalization: closed/closure -> Closed; customer confirmation -> Customer confirmation; verifying/closure pending verification -> Verifying; blank -> Missing. Keep original wording in the note column.
4. Never skip blanks: any blank field is marked "Missing" and counted in the summary's missing count.
```

Re-run with these and fields unify, vague causes get intercepted, statuses land in four tiers and blanks are visible.

## Sample output (from practice samples)

Tracking table (excerpt):

| Report | Customer | Problem | Root cause | Action | Status | Note |
|---|---|---|---|---|---|---|
| 8D_01 | Customer A | Crimp height 0.92 mm below limit | No warm-up + manual stroke entry | 20 min preheat + locked program + 2h check | Closed | Orig. "已关闭" |
| 8D_03 | Customer A | Insertion force 12% high | Root cause to be supplied (orig. "strengthen management") | Operator training | Closed | Vague cause |
| 8D_07 | Customer B | Pin misalignment | Insert looseness in molding | Thread locker + 200-pc check | Missing (blank) | Status blank |

Grouped root causes:

| Cause type | Report IDs | Recurring? | Original summary |
|---|---|---|---|
| Equipment parameter | 8D_01, 8D_05 | Yes | Thermal stability / manual parameter entry error |
| Tooling | 8D_04, 8D_07 | Yes | Insert looseness / spring fatigue |
| Root cause to be supplied | 8D_03, 8D_09 | No | "Strengthen management" / "Standardize operation" |

Management summary (3 lines):

> Among 10 8D reports, equipment-parameter root causes repeat in 2 reports and tooling root causes repeat in 2. Recommend adding parameter locking and tool inspection intervals to the control plan. 6 closed, 1 verifying, 2 under customer confirmation, 1 missing status (8D_07 to supply). 2 root causes to be supplied (8D_03 and 8D_09), for supplier re-submission.

## Reusable template

Save as your batch 8D prompt and only change the report count next time:

```text
You are an 8D batch-processing assistant for supplier quality. From N 8D reports (Word/PDF), output a tracking table, a root-cause group table and a 3-line management summary.
Unify root-cause field labels into one column; keep original labels in notes.
Vague root causes ("strengthen management / standardize operation / training / raise awareness") are marked "Root cause to be supplied", never "Recurring", listed separately.
Four status tiers: Closed / Verifying / Customer confirmation / Missing; original wording kept in notes.
Blanks marked "Missing", never skipped, counted in the summary.
Group causes by theme (equipment parameter / tooling / material / management). Mark "Recurring" when >= 2 reports share a theme.
Summary in 3 lines: recurring counts and types, closed, verifying, missing, root causes to supply.
Output Excel with three sheets.
```

## Practice

Save the ten sample blocks as `8d_report_01.docx` through `8d_report_10.docx` and run the structured prompt. Focus on the four constraints: field unification, vague-cause interception, four-tier status, and never skipping blanks. Then circle the two recurring groups and compare with your own scan of the ten files.

## Lesson from the floor

On a customer complaint 8D batch for a 12 V micro-motor driver board, the customer sent eight reports at once in mixed Word and PDF formats. Using this extraction method and grouping root causes, I found "equipment parameter" causes in three reports. All three listed "parameter locking" as corrective action, and all three were still "in verification". Checking further, all three came from the same production line and the same crimping station. Parameter locking had been done once and never rolled out horizontally to the other two stations, where parameters were still entered by hand. When the customer asked why defects kept coming after locking parameters, there was no answer in the 8D text: none stated how many stations the fix had been rolled out to.

My rule since then: 8D batch processing must ask two questions, root-cause grouping and whether corrective action was horizontally deployed. One shows which cause repeats; the other shows whether the fix reached sibling lines.

## Industry context

A recall announcement from the State Administration for Market Regulation on September 18 is relevant here: BYD Qin and Tang series, 183,000 vehicles, for batch material anomalies in a brake pedal limit pad that could crack over time and detach, keeping brake lights lit without braking.

Batch material anomalies usually land in 8D reports as material, tooling or process root cause. Whether the corrective action is rolled out to other models in the same batch is exactly the second question your tracking table should force.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
