---
title: "Move a Department Knowledge Base into WorkBuddy in 7 Days"
date: "2026-08-19"
category: "Workflows"
summary: "A 7-day checklist to classify and desensitize scattered department standards and reports, load them into isolated knowledge bases, and package retrieval into a shared Skill."
words: 2100
minutes: 12
---

Customer specifications, company standards and test reports usually live in shared drives, email attachments and personal laptops. New hires spend days digging, and when a senior engineer leaves, the knowledge walks out with them. This 7-day checklist (30 to 60 minutes a day) gets those documents into isolated knowledge bases in WorkBuddy with a team Skill on top.

## What problem this solves

By day 7 you have a project-isolated knowledge base containing current, desensitized documents and a reusable Skill that retrieves clauses with version numbers. Team members ask questions and get traceable answers instead of hunting through shared drives.

## Who this is for

- R&D leads whose standards sit on everyone's laptops and want AI access without losing permission control
- Quality engineers and SQEs holding customer specs and limit tables that must not leak into other projects
- Project engineers handling dozens of reports per project and losing files at handover
- Any engineer tired of "I know we have this document somewhere"

## Materials

- A computer with the WorkBuddy desktop client, with at least one knowledge base connected in the left sidebar "资料库" (Knowledge base: Lexiang / Tencent Docs / IMA).
- Twenty to fifty documents your department actually used in the last three years: customer specs, standards, test reports, 8Ds.
- A note to record classification and desensitization decisions.
- No coding and no database setup required.

In WorkBuddy the knowledge base is called "资料库". In the sidebar choose Lexiang knowledge base, click "立即前往授权" (Authorize now), sign in with WeChat scan or phone number, then click "继续" (Continue). My addition to the official flow: classify confidentiality and desensitize before you authorize and upload, not after.

## 7-day checklist

Each day has one concrete task, a deliverable and a time budget.

**Day 1 · Inventory assets**
List department files from shared drives, email and laptops, named by `project_part_type_date`. Do not upload yet.
Deliverable: an asset list showing location and project for each file. Time: 40 minutes.

**Day 2 · Classify and desensitize**
Sort documents into three buckets (green public / yellow internal / red confidential). List red-zone fields and write replacement placeholders.
Deliverable: a classified table with red-zone replacements. Time: 40 minutes.

**Day 3 · Create isolated spaces and upload**
In Lexiang knowledge bases, create one space per project. Upload only green and desensitized yellow files with "指定文件" (Specific files) selected, never "整个团队空间" (Entire team space). Put obsolete standards in a separate "作废归档" (Obsolete archive) space outside the working library.
Deliverable: one isolated knowledge base per project with 20+ active documents. Time: 60 minutes.

**Day 4 · Write retrieval rules**
Give the knowledge base three rules: answer only from authorized libraries, say plainly when it is not there, and cite version number plus effective date for any standard.
Deliverable: three RAG constraint rules (prompt below). Time: 30 minutes.

**Day 5 · First real query test**
Ask a newcomer who did not work on the project to query a customer clause and check whether the retrieval is accurate.
Deliverable: one logged Q&A with traceable source. Time: 20 minutes.

**Day 6 · Package as a Skill**
Turn "search the department knowledge base" into a Skill that teammates install and call in one step.
Deliverable: one reusable Skill. Time: 60 minutes.

**Day 7 · Train and review**
Run a 15-minute demo for the team, collect "can't find it" and permission feedback, and write Knowledge Base Usage Rules v1.
Deliverable: notes and Usage Rules v1. Time: 90 minutes.

## Prompts

RAG retrieval rules:

```text
You are the department knowledge base assistant. Follow three rules when retrieving:
1. Answer only from authorized knowledge bases. Never fabricate clauses from training memory.
2. If something is not in the library, say "Not in the library". Do not bluff.
3. Any cited standard must include version number and effective date; entries without them are unusable.
Do not mix spaces: never return material across isolated project spaces.
```

Skill packaging prompt:

```text
Turn my frequent action [query customer specs / search company standards / pull test reports] into a Skill.
When triggered by "查库", call only the authorized knowledge base and return answers following the three rules above, with version numbers.
```

## First failure

On Day 3, to save clicks, I checked "Entire team space" instead of "Specific files". The AI pulled an obsolete version of a company standard and quoted a tolerance off by 0.02 mm. I caught it before a report review, but it would have been an embarrassing error.

Fix: upload with "Specific files" only, and keep obsolete standards in a separate "Obsolete archive" library that is never attached to working tasks. That is now rule number one of my usage policy.

## Fixed prompt addition

```text
Cited standards must state version number and effective date; items without them are invalid. Results are isolated by space; cross-project material never mixes.
```

## Sample asset table

| Project | Document type | Zone | Action |
|---|---|---|---|
| Door-handle A | Customer controller spec | Yellow | Remove client name, move to internal library |
| Door-handle A | Durability test report | Yellow | Project-isolated working library |
| General | Company standard (current) | Yellow | Internal knowledge base |
| General | Old company standard | Red -> obsolete | Archive library, not searchable |
| General | Public GB/T standard | Green | Upload directly |

Sample newcomer Q&A on Day 5:

> Q: Which standard version governs the stall current limit on Door-handle A?
> A: Company standard Q/ABC-MR-2024, version 3.0, effective 2024-06-01, stall current limit 8 A. Source: knowledge base "Door-handle A workspace"; not found in other project libraries.

## Reusable checklist

```text
[ ] Day 1 Asset list complete with project attribution
[ ] Day 2 Three-zone classification done; red fields have replacements
[ ] Day 3 Project-isolated spaces; uploaded with "Specific files" only
[ ] Day 3 Obsolete standards in archive library, not working library
[ ] Day 4 Three RAG rules written
[ ] Day 5 Blind test by a newcomer passed with traceable version
[ ] Day 6 Query packaged into a Skill
[ ] Day 7 Usage Rules v1 sent to the team
```

## Checkpoints at Day 7

- Spaces are project-isolated: cross-project searches return nothing.
- Red-zone documents are excluded or desensitized.
- Any clause can be retrieved with a version number within five minutes.
- The Skill is installed on team accounts and new hires can call it unassisted.

## Common questions

**Only a handful of files, personal use. Do I need a knowledge base?**
Under twenty files for personal use, upload files directly to the chat. Knowledge bases are for teams that need sharing with access control.

**Scanned PDFs return nothing?**
Run OCR extraction to text first. Pure image PDFs retrieve poorly.

**Knowledge base versus Skill?**
The knowledge base holds the documents; the Skill holds how to call them. Day 6 packages the query so nobody re-pastes prompts.

## Today's 5-minute step

Do Day 1 only: list your department's scattered documents and mark project and location. That is the foundation.

## Lesson from audit week

In my previous company, running a concealed door-handle product line for five years left over 200 customer specs, test reports and 8Ds scattered across shared drives and email threads. During an audit by a vehicle OEM customer, we needed a three-year-old controller durability standard. I spent two days searching the shared drive without finding it and pieced it together only by calling a colleague who had transferred teams.

After we loaded current standards into an isolated knowledge base, a new hire could retrieve the right clause on day one, and audit document prep dropped from two days to half a day. Knowledge that lives only in people's heads leaves when they do; knowledge in a controlled library stays with the department.

## The pit I fell into: confidential drawings in a shared space

Once, moving department files in, I accidentally included a PDF containing an unreleased customer drawing when I selected "Entire team space". Information security flagged it in a routine check and asked for same-day deletion and a process fix.

That lesson turned my red/yellow/green table from a suggestion into a hard gate. Red-zone documents never enter a library until desensitized, and two extra minutes splitting spaces at authorization beats cleaning up a leak a hundred times over.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
