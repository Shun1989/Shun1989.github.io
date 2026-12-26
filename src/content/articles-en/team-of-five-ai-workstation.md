---
title: "Roll Out a Shared AI Workstation for a 5-Person Team in 14 Days"
date: "2026-08-31"
category: "Teams"
summary: "A 14-day checklist to move a 5-person R&D group from individual AI use to shared workspaces, tiered permissions, isolated knowledge bases and common Skills."
words: 2300
minutes: 13
---

You have WorkBuddy working smoothly on your own machine, but five teammates are running their own setups: files dumped on desktop roots, full-access permission enabled, and the same prompt rewritten three different ways. This 14-day plan (30 to 90 minutes a day) takes a 5-person group to one shared, permissioned AI workstation with clear costs.

## What problem this solves

By day 14 you have unified workspaces, default permissions, a three-tier knowledge base, shared Skills and a visible monthly cost sheet. New hires can start on day one.

## Who this is for

- R&D leads with teams of 3 to 8 people turning individual AI use into team capacity
- Quality engineers sharing test reports and spectra with colleagues
- Project managers guarding confidentiality boundaries
- Anyone frustrated by duplicated prompts, scattered files and untrackable bills

## Materials

- One computer per member with WorkBuddy desktop (or a shared machine with separate accounts; what matters is separate workspaces).
- A five-person role table: name (aliases fine), module responsibility, common file types.
- Existing department material: test report PDFs, templates, customer standards, historical archives.
- No code required. Permission settings sit in the "默认权限" (Default permissions) dropdown below the task input box.

Official UI baseline: permission modes are controlled by the "默认权限" dropdown below "新建任务" (New task). Keep default permissions for daily work. A workspace is simply the local folder the task can read and write. The structure below pins three foundations before running tasks: separate spaces per person, default permissions, and tiered knowledge bases.

## 14-day plan

**Day 1 · Role table and separate workspaces**
Create a folder per person named `Name_Module`, holding only copies of files they own.
Deliverable: role table plus 5 empty workspaces. Time: 30 min.

**Day 2 · Default permissions everywhere**
Switch all five members to default permission mode and turn off full access. Explain the confirmation dialog: before deletion, path changes or scripts, read the action, affected scope and reason.
Deliverable: a one-paragraph permission rule pinned to the team chat. Time: 30 min.

**Day 3 · Knowledge base skeleton**
Group shared department files into three folders: public / internal / client confidential.
Deliverable: three-level directory tree. Time: 60 min.

**Day 4 · Load public-level material**
Upload public-level files (templates, format standards) and test retrieval. Do not touch client confidential yet.
Deliverable: working public library. Time: 60 min.

**Day 5 · First shared Skill**
Turn the highest-frequency task (e.g. extracting limits and measured values from test reports) into a Skill in the shared Skill library.
Deliverable: 1 shared Skill. Time: 90 min.

**Day 6 · Second shared Skill**
Add a second one (e.g. flagging anomalous peaks on spectra). Two is enough to start.
Deliverable: 2nd shared Skill. Time: 90 min.

**Day 7 · First failure review**
Discuss and write down team red lines (see below).
Deliverable: team red-line list. Time: 60 min.

**Day 8 · Tiering drill**
Simulate a check on "can client confidential material enter an external draft" and verify blocking rules.
Deliverable: tier check record. Time: 40 min.

**Day 9 · Scheduled automations**
Set low-frequency scheduled tasks for recurring jobs (weekly report summary, daily project status) and trial for two days.
Deliverable: 2 scheduled tasks. Time: 60 min.

**Day 10 · Model tiering**
Review usage in billing pages. Route long-document drafting to heavier models and simple Q&A to lighter ones.
Deliverable: model tiering rule. Time: 40 min.

**Day 11 · Cost sheet**
Build a five-person monthly cost table from billing data and flag outliers.
Deliverable: monthly cost table. Time: 40 min.

**Day 12 · One-page onboarding doc**
Compress Days 1–11 into a one-page manual a new hire can follow on day one.
Deliverable: one-page onboarding manual. Time: 60 min.

**Day 13 · Biweekly review**
Set a biweekly review: most-called Skills, weak search hits, cost overrun.
Deliverable: review template. Time: 40 min.

**Day 14 · Final acceptance**
Walk the checklist below. Confirm each member runs shared Skills in their own space, finds public material, and cannot touch client confidential material.
Deliverable: team workstation acceptance sheet. Time: 60 min.

## Prompts

Shared report Skill (structured):

```text
Role: Automotive parts test report analysis assistant.
Input: One test report PDF (public-level material).
Output: A three-column table of limit / measured value / conclusion, with out-of-limit rows highlighted.
Constraints: Read only inside this task's workspace. Do not touch desktop or downloads outside the workspace. If client-confidential files are encountered, list them and wait for my confirmation.
```

## First failure

On my first 5-person rollout I set everyone to full-access permission to avoid confirmation popups. One colleague ran a batch rename script with a wrong path and renamed 30 archived reports in the shared folder. Rolling back took half a day.

Fix: everyone returns to default permission in a separate workspace. Deletions, path changes and scripts require listing the target files first and waiting for confirmation. Full access is opened briefly only inside isolated temporary folders and closed immediately after.

## Hard constraints in shared Skills

```text
Read and write only inside this task's workspace. Never access desktop, downloads or repository root folders.
Before batch deletion, renaming or overwriting, output the target file list and wait for my confirmation.
```

## Acceptance checklist (Day 14)

| Item | Passing state |
|---|---|
| Workspaces | Five separate spaces, mutually isolated |
| Permissions | Default everywhere; full access only briefly in temp folders |
| Knowledge base | Three levels: public / internal / client confidential |
| Shared Skills | Two callable: report extraction, spectrum peak flagging |
| Cost | Monthly table visible with model tiering |
| Review | Biweekly template in place |

Sample team red lines (Day 7):

- Client confidential material never enters external drafts.
- Never run batch scripts with full-access permission.
- Shared libraries accept public and internal levels only.

## Quick self-check

- All five can run shared Skills in their own spaces without cross-directory access.
- Three-tier isolation holds: confidential material cannot be pulled into external drafts.
- Monthly cost table exposes per-person anomalies.
- Full access is temporary and closed right after use.

## FAQ

**Can five people share one computer?**
Yes, with separate accounts and separate workspaces. Never share one folder.

**How is client-confidential material handled?**
Kept in the confidential tier, never in shared libraries, and screened against red lines before any external draft.

**How do you control cost?**
Match model weight to task weight and review a monthly table for outliers.

## Today's 5-minute step

Do Day 1 only: list five roles and create five empty folders named `Name_Module`. Five minutes.

## Lesson from a close call on my team

On an earlier 5-person team handling test reports and NVH spectra, our problem was not tool capability but unseparated data. One member kept raw client spectra and working drafts in the same folder; under default permissions the AI nearly overwrote a colleague's older version and only got caught before saving. After that I fixed two rules: separate workspace per person plus default permissions, and all shared material inside tiered libraries.

When bringing a team onto AI, do not start by pushing everyone to run tasks. Draw space and permission boundaries first. The stronger the tool, the larger the blast radius when boundaries are loose.

## The subtle leak I hit myself

Once, for speed, I uploaded an unpublished client durability curve into the shared library without tagging it client-confidential. A new engineer's prompt pulled that curve into a report draft for the customer. A colleague and I caught it before sending; we deleted the asset that day and rebuilt the tiering steps.

That is why Days 3 and 7 exist: shared libraries get public and internal tiers only, confidential files are locked separately, and external drafts pass a red-line check. Scaling a team on AI fails mostly on "should this be shared, and with whom", not on "does the tool work".

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
