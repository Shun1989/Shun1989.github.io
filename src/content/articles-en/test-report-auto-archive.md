---
title: "Build an Automatic Test Report Archive Pipeline in 14 Days"
date: "2026-08-06"
category: "Workflows"
summary: "A 14-day build for a daily automated test-report pipeline: pull email attachments, run local peak scripts, write indexed digests and survive connector failures."
words: 2500
minutes: 15
---

Test reports arrive through email attachments, local CSVs and shared docs every day, and someone has to build folders, copy peak values and maintain an index by hand. That takes two or three hours a day. Over 14 days (30 to 60 minutes daily) you can build a local WorkBuddy pipeline that collects today's reports at 8 a.m., extracts key values and writes an indexed digest. You only check exceptions over coffee.

Running once is easy. Running every morning without silent failures is the actual job.

## Who this is for

- Quality, test and project engineers collecting supplier test reports and test data daily
- Anyone who has used WorkBuddy automation at least once
- Team members responsible for turning scattered files into daily or weekly digests

Prerequisites: basic familiarity with scheduled tasks helps, but every step below is written to run on its own.

## Materials

1. WorkBuddy client logged in, with "自动化" (Automations) visible in the left sidebar.
2. A fixed local folder for archives and logs, e.g. `C:/Users/<yourname>/Documents/report-archive`. This folder must exist on this machine; automations only read and write inside the working directory you specify.
3. One sample source: an email with a CSV attachment, or a local CSV report. A five-row dummy durability table works too.
4. A QQ Mail or Tencent Docs account for connectors (needed on Day 3, not earlier).

## 14-day plan

Follow the official advice: run at low frequency first and raise frequency only after outputs match expectations.

**Day 1 (30 min) · First scheduled task**
Left sidebar "自动化" -> "添加" (Add) -> name "Test report digest" -> default workspace -> prompt: read today's CSV in the working folder and write an empty digest template -> schedule daily 08:00 -> save -> click "立即执行一次" (Run once now).
Deliverable: a runnable automation. Check: an empty template digest appears.

**Day 2 (20 min) · Real values**
Change the prompt to read the CSV and write peak current and maximum temperature into a Markdown digest. Run once.
Deliverable: digest with real numbers. Check: peak and temperature fields present.

**Day 3 (30 min) · Email connector**
Left sidebar "连接器" (Connectors) -> click "+" on QQ Mail -> scan QR to authorize (green dot means connected). Add to prompt: read emails whose subject contains "检测报告", save attachments into the working directory.
Deliverable: attachments arriving automatically. Check: green dot and files on disk.

**Day 4 (20 min) · Read a planning sheet**
Authorize Tencent Docs the same way and add a step: read the test plan table and compare it with today's results in a "plan vs actual" section.
Deliverable: comparison section populated.

**Day 5 (40 min) · Call a local script**
Write a small Python script `extract_peak.py` that computes peak values from CSVs. Prompt the task to run `extract_peak` and write `_peak.csv`.
Deliverable: script output `_peak.csv` with correct values.

**Day 6 (20 min) · Script instead of AI arithmetic**
Embed the script step in the daily task to replace model-estimated peaks.
Deliverable: digest peaks identical to script output.

**Day 7–8 (60 min) · Chain stages**
Write "read email -> save CSV -> script extraction -> digest -> write back" as one continuous prompt (full prompt below).
Deliverable: one end-to-end run with no breaks.

**Day 9 (30 min) · Phone push**
Enable push to the WorkBuddy mini-program in automation settings so results sync to your phone.
Deliverable: today's digest visible in the mini-program.

**Day 10 (30 min) · Failure fallback**
Add fallback rules to the prompt: log connector failures and continue, skip bad paths with a log line, fall back to raw CSV head rows if a script fails.
Deliverable: pipeline with guardrails. Check: deliberately break one path and confirm it still emits a template digest with an error note.

**Day 11 (20 min) · Observe quietly**
Keep running at 08:00 and log any silent failures.
Deliverable: anomaly log showing outputs for consecutive days.

**Day 12–13 (60 min) · Auto-organize by project**
Add to prompt: file reports into subfolders by project and date, and maintain an `index.md` index so older reports stay findable.
Deliverable: folder tree plus `index.md` linking last month's reports.

**Day 14 (40 min) · Review and scale**
Only after consecutive clean runs, add weekly summaries or higher frequency.
Deliverable: review notes and next-step plan.

## Full pipeline prompt

Paste directly into the automation prompt box. Pay attention to the failure rules at the bottom.

```text
You are an automotive parts project assistant. Run the following at 08:00 every day.

1. Via the QQ Mail connector, read emails with "检测报告" in the subject and save CSV attachments into the workspace folder "incoming".
2. Run local script extract_peak.py on CSVs in "incoming" to compute peak values and write _peak.csv.
3. Read the test plan sheet in Tencent Docs and compare with today's measured results.
4. Summarize key fields (sender, project, peak current, max temperature, timestamp) into a Markdown digest saved under the archive folder in per-project subfolders.
5. Update index.md listing all archived reports and paths, including previously archived ones.

Failure fallback (mandatory):
- If the connector fails, log the reason to error_log.txt, skip that step and still write a template digest.
- If a file path does not exist, log and skip it; never abort the whole run.
- If the script fails, fall back to the first 5 lines of the raw CSV in a "Pending review" section of the digest.
- Name all outputs with today's date; never overwrite old files.
- Put overall run status (success / partial / failed) and reasons at the top of the digest.

Output requirements:
- Markdown format starting with one line of run status.
- Never delete any old files.
```

## First failure: confusing workspace with cloud sync

The easiest trap on Day 1 is assuming "workspace" is cloud-synced with your account.

I built a task on an office desktop and expected it to run from my laptop under the same login. It triggered and failed with "file not found", because the working directory path did not exist on the laptop.

The official docs are explicit: automation configurations (name, prompt, schedule, working directory, status) are stored locally on the client. The working directory is a real folder on that specific computer and does not travel with your account.

## Fix: absolute local path

Use an absolute path on the local machine and verify it exists at task start:

```text
Working directory is fixed to C:/Users/<yourname>/Documents/report-archive.
Before starting, check the directory exists; create it if missing, then begin reading and writing.
```

If you run on several machines, create the same path on each one or point to a local folder that syncs across your devices. The core point: the automation's read/write scope is that local folder only.

## Sample archive layout

```text
report-archive/
├── incoming/
│   └── supplier_A_20260820.csv
├── Actuator-DemoA/
│   ├── daily_report_20260820.md
│   └── _peak_20260820.csv
├── index.md                <- hyperlinked index of all reports
└── error_log.txt           <- empty when connectors are healthy
```

Sample `index.md`:

```markdown
# Test report archive index
- 2026-08-20 | Actuator-DemoA | Peak current 3.42 A | Max temp 61 C | [Report](Actuator-DemoA/daily_report_20260820.md)
- 2026-08-19 | Actuator-DemoA | Peak current 3.38 A | Max temp 60 C | [Report](Actuator-DemoA/daily_report_20260819.md)
```

## Common problems

- **Did not run at 8:00?** Check automation run history. Failures with ERROR usually mean an expired connector token or a wrong path.
- **Emails not read?** A green connector dot is not forever: OAuth grants can expire (often after about 7 days). Re-scan the QR code.
- **New computer cannot see files?** Automation config is stored locally; the working directory must be a real path on that machine.

## 14-day progress checklist

Save as `pipeline_checklist.md`:

```markdown
- [ ] Day 1 Scheduled task produces template digest
- [ ] Day 2 Real peak and temperature values in digest
- [ ] Day 3 Mail connector green, attachments land on disk
- [ ] Day 4 Plan-vs-actual section populated
- [ ] Day 5 extract_peak.py produces _peak.csv
- [ ] Day 6 Peaks come from script, not model math
- [ ] Day 7-8 Full chain runs without breaks
- [ ] Day 9 Mini-program push received
- [ ] Day 10 Broken path still yields template digest
- [ ] Day 11 Consecutive days without silent failure
- [ ] Day 12-13 Project subfolders plus index.md
- [ ] Day 14 Stable runs reviewed before scaling
```

## Practice today

Do Day 1 and Day 2 now in fifteen minutes:

1. Open "自动化" -> "添加", create "My first digest" with prompt "Read test.csv in the working directory and write a template digest".
2. Put a five-row CSV you made up (`id, peak_current, temperature`) in that folder.
3. Click "立即执行一次" and confirm a digest file appears. No connector needed.

## Lesson from production validation

Years ago on production validation of an actuator program, I collected motor durability reports from eight suppliers every day, in CSV plus PDF. I built date folders by hand and copied peaks into an Excel index. Filing alone cost three hours a day, plus a day every month for roll-up.

Once I chained "fetch email -> save -> extract peaks -> update index" into one local pipeline, a hyperlinked digest arrived at 8 a.m. and I only checked exceptions. The only real outage happened when a supplier renamed a CSV column from the Chinese peak label to `Imax`; the script stopped matching and the whole run failed silently. Since then every pipeline I build carries Day 10's fallback rules from day one.

Low-decision, high-repetition, fixed-format jobs belong to automation. People should watch exceptions, not push folders around.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
