---
title: "Map an Unfamiliar AUTOSAR Project in 3 Steps"
date: "2026-07-21"
category: "Engineering"
summary: "Do not feed thousands of AUTOSAR files into a model at once. Scan directories to draw a module map first, then read code one directory at a time."
words: 1700
minutes: 9
---

Can you load an entire AUTOSAR project into WorkBuddy and ask for a complete analysis? Short answer: not reliably today. Projects run to thousands of files with tens of thousands of lines of ARXML configuration and deep cross-file references. Dump the whole repository into a model and two things happen: the context window overflows, or the model starts inventing modules that do not exist.

What works reliably today is a two-step move: draw a module map first, then slice the project along that map for local analysis.

## Who this is for

- Automotive software engineers taking over an unfamiliar AUTOSAR or embedded C codebase
- Tech leads doing legacy code reviews, writing architecture docs or onboarding newcomers
- Anyone who wants WorkBuddy as a local code-reading assistant without stuffing the whole repo into context

Materials: WorkBuddy client, the project directory available locally (or in the workspace), and basic knowledge of the stack (C/C++ plus `.arxml` / `.dbc` configuration).

## Step 1: Build the module map without reading line by line

Drag the project folder into the WorkBuddy workspace, or state the root directory path in the prompt, then send:

```text
You are an automotive embedded software architecture analyst. The current workspace contains an AUTOSAR project's source tree.

Do NOT read code line by line. Do three things first:
1. Scan the directory structure and group modules by functional domain (e.g. MCAL / BSW / RTE / AppL / CDD / diagnostics / network management / calibration).
2. For each top-level folder, output: module name / estimated file count / main responsibility (inferred from folder and key file names) / public interface files.
3. Separately list .arxml and .dbc files and explain what each governs (e.g. DBC holds signal matrices; ARXML holds SWC descriptions and ECU extracts).

Output a "module map" table of at most 40 rows. Base it strictly on real directories and file names. Never invent files or modules.
```

This step only touches file listings and name-based inference. It uses almost no context and returns in seconds.

## First failure: asking "what does this project do?" on the whole repo

My first attempt was to drop the root folder in and ask: "What is this AUTOSAR project for, and how do modules depend on each other?"

Either the model hit context limits halfway through, or it summarized a plausible-sounding set of module responsibilities that did not exist in the codebase. Both are classic failure modes.

The root cause is simple: a model can only handle a bounded amount of code reliably in one pass. Force-feeding a whole repository means it samples a few files and guesses the rest.

## Step 2: Feed local slices along the map

Once you have the map, stop asking global questions. Pick the area you care about and ask about that directory only:

```text
Look only at ./Mcal/Can/. Please:
1. List the main public functions this CAN driver exposes (based on .h files).
2. Point out which file and function the initialization flow likely starts from.
3. Flag two places most likely to cause problems (e.g. interrupt handling, baud-rate config) and explain why.
Do not go beyond this directory. Say so explicitly when unsure.
```

The sentence "Do not go beyond this directory. Say so when unsure" matters. It keeps the model inside local evidence instead of drifting into invented claims about other modules.

## Sample map (illustrative only)

> The table below is a fictional MCAL example showing the shape of the output. Use your own file names.

| Domain | Module | Files (est.) | Main responsibility | Public interfaces |
|---|---|---|---|---|
| MCAL | Can | 14 | CAN controller driver, baud rate, frame TX/RX | Can.h / CanIf_Cbk.h |
| MCAL | Spi | 9 | SPI peripheral read/write, chip select | Spi.h |
| BSW | Com | 22 | Signal packing/unpacking, routing | Com.h |
| BSW | Dcm | 11 | UDS diagnostic service scheduling | Dcm.h |
| RTE | Rte | 31 | Inter-SWC communication glue (generated) | Rte_*.h |
| AppL | AppSwc | 40+ | Application control logic | None |
| Config | *.arxml | 6 | SWC descriptions, ECU extracts, system constraints | None |
| Config | *.dbc | 2 | CAN signal matrix | None |

From this table alone you know where to look: Com for communication, Dcm for diagnostics, and do not hand-edit generated RTE glue code.

## Reusable templates

Save these two prompts and swap the paths:

```text
[Module map]
You are an automotive embedded architecture analyst. Workspace = <project root>.
Scan and classify directories only; do not read line by line:
1. Group top-level folders by domain (MCAL / BSW / RTE / AppL / diagnostics / network / calibration).
2. For each module: name / file count / responsibility (from names) / public interface files.
3. List .arxml and .dbc separately with what they govern.
4. Output a table of at most 40 rows. Strictly based on real files; do not invent.
```

```text
[Local read]
Look only at <specific directory>. List public functions / initialization entry / two high-risk spots. Stay inside scope and state uncertainty explicitly.
```

## A 15-minute practice

Take any real codebase on your machine (it does not have to be AUTOSAR; PLC or Python projects work too). Run the module map prompt and see whether the grouping makes sense in ten seconds.

## Lesson from experience

The hard part of AUTOSAR is rarely C logic. It is cross-file references in configuration: an SWC port defined in ARXML file A, connected in file B and code-generated into file C. Asking a model for "full dependency analysis" today mostly yields hallucinations. The practical toolkit is local reading, index-based Q&A and module maps. Revisit global analysis once proper code indexing and retrieval are in place.

---

Author: Guo Yutong (Eric) · Adapted from the WeChat official account "Eric的数字花园"
