import { films } from './films';
import type { EntryText } from './content';

export const EN_TEXT: Record<string, EntryText> = {
  // Talks
  '2026-12-26-cost-reduction-summit': {
    title: '4th Cost-Reduction Summit: AI Coding and the R&D Workbench',
    eyebrow: 'Public talk · Shenzhen',
    status: 'Published',
    summary: 'Shenzhen, December 26, 2026. Two back-to-back sessions: AI Coding with an automotive R&D workbench, and AI applied to micro-motor and actuator development. Ran one live chain from requirement documents to 3D modeling, 2D drawings and CAE checks.',
    practice: 'Get one requirement-to-deliverable chain working before talking about team-wide rollout.',
    facts: [
      ['Date & venue', 'December 26, 2026 · Shenzhen'],
      ['Topic 1', 'AI Coding and the automotive R&D workbench'],
      ['Topic 2', 'AI in micro-motor and actuator R&D'],
      ['Title on screen', 'Quoted verbatim from the organizer’s poster; see note'],
      ['Evidence', 'Three photos taken by me on site, plus the organizer’s photo stream'],
    ],
    sections: [
      { title: 'What I covered', paragraphs: [
        'First track: AI Coding. Requirement documents, existing project files and acceptance criteria go into the workbench together so code can be verified, not merely run. Every step leaves an input, an output and a check record that can be re-run on another machine.',
        'Second track: engineering deliverables for micro motors and actuators, from requirements clarification to native-feature 3D modeling, 2D drawings and CAE checks. The point is traceability at each step, not visual spectacle.',
      ]},
      { title: 'Notes on the photos', paragraphs: [
        'The event archive contains three of my photos. The first keeps the screen wording intact. The second has the audience in front cropped out; the job title on screen is the organizer’s poster wording, quoted only as evidence. The third shows my workbench after the session with other attendees cropped out.',
      ]},
    ],
    review: [
      'Open the organizer’s photo stream and verify the event name, date and photos.',
      'Check the two topics against the screen text and note that the job title comes from the poster.',
      'Watch the linked workbench demo and confirm only generic geometry appears.',
    ],
  },
  'sjtu-ai-for-everyone': {
    title: 'SJTU Class: "AI for Everyone, Hands-On"',
    eyebrow: 'University class · Shanghai',
    status: 'Delivered',
    summary: 'A hands-on AI class for non-CS students. No history of concepts: capability boundaries, structured prompting and turning repetitive tasks into small tools.',
    practice: 'Teach with tasks students are actually working on, and send them home with a workflow they can reuse.',
    facts: [
      ['Course title', '人人用 AI，人人会 AI (AI for Everyone, Hands-On)'],
      ['Venue', 'Shanghai Jiao Tong University'],
      ['Audience', 'Students without a CS background'],
      ['Core drills', 'Capability limits / structured prompting / templates / verification'],
      ['Boundary', 'Course outline only; student work is not published'],
    ],
    sections: [{ title: 'How the class runs', bullets: [
      'Separate what AI does well from where it fails, using examples checked live in the room.',
      'Practice rewriting vague requests into prompts with inputs, constraints and acceptance criteria.',
      'Turn anything done three times into a template or a Skill for reuse.',
      'Build the habit of tracing every model claim back to source material.',
    ]}],
  },
  'sjtu-speech-club-online-share': {
    title: 'An Online Talk on Automotive R&D for the SJTU Speech Club',
    eyebrow: 'Online talk',
    status: 'Published',
    summary: 'An online session with students on how AI enters day-to-day automotive engineering work, and what to learn before graduating.',
    practice: 'Break job requirements into concrete tasks so students can see their own gaps.',
    facts: [
      ['Date', 'December 12, 2026'],
      ['Format', 'Online session'],
      ['Audience', 'Members of the SJTU Speech Club'],
      ['Boundary', 'Meeting links with IDs or attendee lists are not embedded'],
    ],
    sections: [{ title: 'Main points', bullets: [
      'Engineering work runs on documents, parameters, models and test records; AI enters at specific repetitive steps.',
      'A documented, reusable template beats a folder of clever prompts.',
      'What separates engineers on the job is scoping requirements, checking evidence and owning boundaries, not memorizing tool names.',
    ]}],
  },

  // Works
  'manufacturing-rd-ai-rollout-desensitized': {
    "title": "From manual entry to batch configuration tables",
    "eyebrow": "Enterprise AI · Anonymized",
    "status": "In use",
    "summary": "I coached an R&D team on dividing configuration changes among AI, rule-based software and engineers. The team reports using its table generator on at least ten projects.",
    "practice": "Compare with an approved reference table. Have a colleague repeat the task with a fresh input and flag any step that still needs the original author.",
    "deliverable": "Batch tables, engineering review and peer training",
    "boundary": "Project counts come from the team. No assumptions about time or financial returns.",
    "facts": [
      [
        "Use",
        "Team-reported use on 10+ projects"
      ],
      [
        "Verification",
        "Engineers reviewed the corrected mesh"
      ],
      [
        "Training",
        "Dozens of shared tools and skills, plus peer teaching"
      ]
    ],
    "sections": [
      {
        "title": "Who verifies a change?",
        "paragraphs": [
          "Engineers used to look up each part number and enter quantities manually. I helped the team define inputs, rules and review items. AI assists with requirements, software builds tables and engineers verify each row.",
          "Use an approved reference to check part numbers, quantities and omissions. The reported count measures adoption."
        ]
      },
      {
        "title": "Why engineers rebuilt a mesh that passed",
        "paragraphs": [
          "An AI-assisted mesh passed element quality checks. Engineers compared it with the original part, found a local gap and rebuilt the mesh. The review covered mesh quality. Simulation results need their own validation."
        ]
      },
      {
        "title": "Can someone else do it?",
        "paragraphs": [
          "The team shared dozens of tools and skills. An engineer went from demonstrating a tool to teaching colleagues, with recordings for later practice. The team also delivered tools requested by peers.",
          "I recommend having a colleague repeat the task with fresh inputs and recording where they need help."
        ]
      }
    ],
    "review": [
      "Define the input, output, scope and reviewer.",
      "Check a known defect against both software rules and engineering constraints.",
      "Record differences and have a colleague repeat the test."
    ]
  },
  'domain-expert-ai-coaching-desensitized': {
    "title": "From specialist knowledge to software with AI",
    "eyebrow": "1:1 coaching · Anonymized",
    "status": "Learner feedback",
    "summary": "After coaching, a senior specialist reported turning over ten personal tools into web versions with AI, building a website and learning to produce demo videos.",
    "practice": "Start with reference cases. Have AI clarify rules and exceptions. Verify each result yourself.",
    "deliverable": "Web tools, a personal site, video skills and a development brief",
    "boundary": "Based on learner feedback. A desktop version became the development goal. No release or sales were verified.",
    "facts": [
      [
        "Starting point",
        "Personal calculation methods"
      ],
      [
        "Reported result",
        "Over ten web tools"
      ],
      [
        "Delivery decision",
        "A shift toward offline desktop use"
      ]
    ],
    "sections": [
      {
        "title": "Make judgment explicit",
        "paragraphs": [
          "We first clarified users, inputs and common errors. AI agents asked about missing rules and divided development into tasks. The specialist tested the results against familiar examples."
        ]
      },
      {
        "title": "Catch a plausible mistake",
        "paragraphs": [
          "Consider an independent teaching example. Units cost CNY 10, with a 10% discount starting at 100. If the code requires more than 100, orders of 99 and 101 pass but exactly 100 costs CNY 100 too much.",
          "Write down expected values below, at and above the threshold before development."
        ]
      },
      {
        "title": "Choose the delivery format",
        "paragraphs": [
          "The learner made web versions, then identified the need for offline use and redirected development toward desktop software. Saving business rules and reference cases separately lets you test again after changing the interface.",
          "This account is based on learner feedback. The pricing exercise uses separate teaching data."
        ]
      }
    ],
    "review": [
      "Decide who uses the tool, where data lives and how updates work.",
      "Record rules, limits and expected results.",
      "Have the specialist check each step."
    ]
  },
  'summit-live-practice': {
    title: 'How I Prepared a Live Summit Demo',
    eyebrow: 'Case · Public retrospective',
    status: 'Published review',
    summary: 'A breakdown of the preparation behind the 4th Cost-Reduction Summit demo: fixing inputs and acceptance first, building the workbench second, and keeping every segment re-runnable.',
    practice: 'Run the whole chain before stepping on stage; present only what you have already run through.',
    deliverable: 'Two talk decks, a live workbench chain, on-site photos and third-party stream evidence',
    boundary: 'Other speakers’ nameplates and identifiable audience members removed',
    facts: [
      ['Context', 'Public technical talk and live demo'],
      ['Deliverables', 'Two talks, workbench chain, photos and third-party stream link'],
      ['Boundary', 'Other speakers’ nameplates and identifiable attendees cropped out'],
      ['Date', '2026-12-26'],
    ],
    sections: [
      { title: 'Preparation method', bullets: [
        'Start from the cost and delivery pressure the audience feels, not from abstract concepts.',
        'Organize demo material into four columns: input, processing steps, output, checkpoint. Each column verifiable on screen.',
        'Split the demo into segments that can run independently, so a network or environment hiccup does not kill the method.',
      ]},
      { title: 'The transferable takeaway', paragraphs: [
        'What convinces a room is never visual complexity; it is the ability to answer "where did this input come from, and who signs off this output" at every step. That standard holds for internal project reviews just as well.',
      ]},
    ],
    review: ['Verify date, venue and topics against the screen photos.', 'Audit your own demo deck with the four-column layout and check each input source.'],
  },
  'ai-modeling-training-desensitized': {
    title: 'AI-Assisted CAD Training for an Automotive Supplier',
    eyebrow: 'Case · Anonymized',
    status: 'Anonymized',
    summary: 'Requirement scoping, modeling training, verification and wrap-up for an engineering team. Only process and method are published; company name, product models and geometry are not.',
    practice: 'Agree on the deliverable the client must sign off before choosing which tool features to teach.',
    deliverable: 'Scoping notes, training outline, modeling verification checklist and wrap-up notes',
    boundary: 'No company name, product model, client geometry or meeting recording links',
    facts: [
      ['Industry', 'R&D team at an automotive parts company'],
      ['Process', 'Scoping, training, modeling verification, wrap-up'],
      ['Public demo', 'Generic mounting plate native modeling compilation (195s, no client geometry)'],
      ['Boundary', 'No company name, product model, client geometry or meeting recordings'],
    ],
    sections: [
      { title: 'Scoping requirements', paragraphs: ['The first distinction is between "knowing the buttons" and "delivering an engineering artifact". Agreement lands on concrete outputs: what comes in, what model comes out, and who confirms it is usable.'] },
      { title: 'Training and verification', paragraphs: ['Training moves in real task segments, and participants repeat each segment in their own environment. Verification checks three things: native features editable, parameter changes rebuild cleanly, and 2D/CAE outputs connect downstream.'] },
      { title: 'About the generic video', paragraphs: ['The first two clips show a sample mounting plate and its drawing. The finite element example uses a separate test piece. The timer belongs to each source recording. Bilingual notes replace the terminal log.'] },
    ],
    review: ['Check whether each of the four stages in your own project has a named deliverable.', 'Play the compilation and confirm only generic geometry is shown.', 'Download the checklist and cross-check the modeling verification items.'],
  },
  'auto-parts-ai-two-tier-training-desensitized': {
    title: 'Two-Tier AI Training at an Auto Parts Company',
    eyebrow: 'Case · Anonymized',
    status: 'Anonymized',
    summary: 'Parallel tracks for engineers and managers. Delivered a training plan, syllabi, survey questionnaires and a RunBook; only structure and process are public here.',
    practice: 'Engineers practice document processing; managers practice scenario judgment. Both work on the same samples.',
    deliverable: 'Training plan, course syllabi, survey questionnaires and RunBook',
    boundary: 'No company name, reverse-lookup product info or internal documents',
    facts: [
      ['Industry', 'An automotive parts company'],
      ['Tracks', 'Engineers: document handling · Managers: pacing and acceptance'],
      ['Deliverables', 'Training plan, syllabi, questionnaires, RunBook'],
      ['Boundary', 'No company name, reverse-lookup product info or internal documents'],
    ],
    sections: [
      { title: 'Why two tracks', paragraphs: ['Engineers care about fewer rework loops on today’s task; managers care about team rollout and return on effort. One shared deck leaves both groups feeling it missed them.'] },
      { title: 'Structure and handover', bullets: [
        'Pre-class survey collects real tasks, file types and bottlenecks as raw material for the course.',
        'Engineer track drills extraction, search and report drafting with results that can be traced.',
        'Manager track drills scenario selection, rollout pacing and acceptance criteria.',
        'The RunBook documents steps, common failure fixes and human review points for internal handover.',
      ]},
    ],
    review: ['Check that each track maps to distinct business actions, not just different vocabulary.', 'Confirm the RunBook includes failure handling and human review points.'],
  },
  'engineer-ai-agent-template': {
    title: 'AI Agent Template Pack for R&D Engineers',
    eyebrow: 'Case · Template delivery',
    status: 'Open delivery',
    summary: 'Repeated document processing, parameter checking and report drafting workflows packaged as reusable templates with usage notes and checklists.',
    practice: 'Only workflows proven on real tasks go into a template pack, never one-off prompts.',
    deliverable: 'AI Agent template pack, scenario notes and review checklist',
    boundary: 'No specific client names or internal data',
    facts: [
      ['Scenarios', 'Daily document processing, parameter checks and report drafting'],
      ['Deliverables', 'Template pack, scenario notes, review checklist'],
      ['Boundary', 'No specific client names or internal data'],
    ],
    sections: [{ title: 'Selection criteria', bullets: [
      'A workflow enters only after running through at least three real tasks.',
      'Every template states its input format, output format and human check points.',
      'Failure examples are included so users know when to stop trusting the output and take over.',
    ]}],
    review: ['Pick a repetitive task of your own and test it against a template input spec.', 'Verify every template states where a human must check.'],
  },
  'workbuddy-enterprise-coaching-desensitized': {
    title: 'Hands-On AI Coaching for a Corporate Team',
    eyebrow: 'Case · Anonymized',
    status: 'Anonymized',
    summary: 'Staged coaching to bring AI into a development team’s daily work, delivering named outputs and review notes each stage. Only the pacing and method are public.',
    practice: 'Advance one verifiable thing per stage rather than opening fronts you cannot close.',
    deliverable: 'Stage deliverables, operating checklists and review notes',
    boundary: 'No company name or internal material',
    facts: [
      ['Audience', 'Corporate R&D team'],
      ['Pacing', 'Scenario selection, pilot launch, team rollout, handover'],
      ['Deliverables', 'Stage deliverables, checklists, review notes'],
      ['Boundary', 'No company name or internal material'],
    ],
    sections: [{ title: 'Four stages', bullets: [
      'Select a scenario: pick an entry point with clear inputs and checkable outputs from existing tasks.',
      'Pilot with a few people: run it with one or two members and keep genuine operation records.',
      'Spread across the team: turn what worked into templates and checklists to reduce personal variance.',
      'Review and hand over: state who maintains it, how it gets updated and whom to call when it breaks.',
    ]}],
    review: ['Check each stage produced a deliverable rather than just meeting minutes.', 'Confirm handover materials answer who maintains and who fixes.'],
  },
  'ai-scenario-efficiency-champion': {
    title: 'How I Coached a Team That Won an AI Challenge',
    eyebrow: 'Case · Anonymized',
    status: 'Anonymized',
    summary: 'A company I coached won its AI business-scenario efficiency challenge. This page separates photo evidence, my personal statement and the method framework already published on this site.',
    practice: 'Define business scenarios to the point of acceptance before picking tools. The trophy belongs to the company; coaching supplies method.',
    deliverable: 'Four-layer coaching method: scenario selection, workflow packaging, team training, verification',
    boundary: 'No company name, competition entry details, internal tool lists, efficiency percentages or headcounts',
    facts: [
      ['Photo evidence', 'Screen wording "AI业务场景提效挑战赛" and "冠军" (AI business-scenario efficiency challenge, Champion), award ceremony photo (anonymized)'],
      ['My statement', 'Coached by Eric; the company built numerous internal AI use cases using specific methods and tools'],
      ['External result', 'The company won the challenge (consistent with screen wording and my statement)'],
      ['Not provided', 'Event date, organizer name, entry details and tool lists were not provided; refer to the company’s public statements'],
      ['Boundary', 'No company name, entry details, internal tool lists, efficiency percentages or headcounts'],
    ],
    sections: [
      { title: 'Three tiers of evidence, kept separate', paragraphs: [
        'The screen wording and ceremony are directly visible in the photo. "I coached them" and "they built many cases" are my personal statements, with no third-party proof attached here. The four-layer framework below comes from cases already published on this site and explains my coaching approach; it is not the company’s competition material.',
        'A competition win is an external result, but it proves the placement of that one contest. It cannot be converted into an efficiency percentage, nor does it guarantee the same result elsewhere.',
      ]},
      { title: 'The four-layer method used in coaching', bullets: [
        'Scenario selection: start from repetitive daily tasks, fix inputs and an acceptor before listing tool features.',
        'Workflow packaging: write proven steps into templates, Skills and RunBooks with human checkpoints and failure fixes.',
        'Tiered training: engineers drill hands-on execution, managers drill scenario choice and pacing, on the same samples.',
        'Verification: check outputs back against source material and keep re-runnable demos and records.',
      ]},
      { title: 'How the photo was processed', bullets: [
        'Faces were already covered by stickers in the original. I also cropped out the person on the left, the screen-sharing banner and the monitor brand label.',
        'Text that could identify the host organization below the screen and the OS watermark were locally blurred. The contest name and the word "Champion" remain verbatim.',
      ]},
    ],
    review: ['Check the contest name and the Chinese character for "champion" on the screen.', 'Trace each of the four layers back to the training, template pack and coaching cases on this site.', 'Download the checklist and confirm no company names, internal tools or efficiency numbers appear.'],
  },

  // Courses
  'workbuddy-starter': {
    title: 'WorkBuddy Practical Starter',
    eyebrow: 'Course · Beginner',
    status: 'Updating',
    summary: 'From setup to your first automation workflow, taught through the document handling, reporting and retrieval tasks engineers face every week.',
    practice: 'Each lesson covers one concrete action you can try immediately on your own files.',
    facts: [
      ['Size', '60+ practical tutorials'],
      ['Thread', 'Setup, document handling, automation, result checks'],
      ['Who it fits', 'Engineers who want repetitive work off their plate'],
    ],
    sections: [{ title: 'Course plan', bullets: [
      'Set up the runtime environment, permissions and file boundaries first.',
      'Extract, cross-check and summarize real documents with traceable outputs.',
      'Turn repetitive steps into scheduled tasks or templates and run your first small pipeline.',
    ]}],
  },
  'workbuddy-advanced-m2-m6': {
    title: 'Advanced Track M2–M6',
    eyebrow: 'Course · Advanced',
    status: 'Published',
    summary: 'Five modules: automation pipelines, Skills and knowledge bases, multimodal work, team adoption and scale. Personal workflows grow into shared team assets.',
    practice: 'Every module ends with a 7- or 14-day rollout plan for acceptance, not abstract theory.',
    facts: [
      ['M2', 'Automation and workflows'],
      ['M3', 'Codebase indexing and task slicing'],
      ['M4', 'Skills and department knowledge bases'],
      ['M5', 'Multimodal and content creation'],
      ['M6', 'Team collaboration and scale'],
    ],
    sections: [{ title: 'How the modules build', bullets: [
      'M2 chains repeated steps into pipelines with failure recovery and delivery checklists.',
      'M3 handles unfamiliar codebases by indexing before slicing tasks.',
      'M4 turns proven workflows into Skills so department knowledge is searchable and traceable.',
      'M5 brings images and content creation under the same checking discipline.',
      'M6 covers permissions, sharing and rollout pacing for teams.',
    ]}],
  },
  'enterprise-and-campus-training': {
    title: 'Corporate Training and University Classes',
    eyebrow: 'External teaching',
    status: 'Delivered',
    summary: 'Tiered corporate training and hands-on university classes. Exercises built on real tasks, delivered with plan, syllabus, survey and RunBook.',
    practice: 'Collect real tasks before class, teach on them during class, leave reusable checklists after class.',
    facts: [
      ['For companies', 'Tiered training, hands-on coaching and template packs'],
      ['For universities', 'SJTU "AI for Everyone, Hands-On" and online sharing'],
      ['Boundary', 'Client details removed; student assignments never published'],
    ],
    sections: [{ title: 'Delivery structure', bullets: [
      'Pre-class survey: gather real tasks, file types and acceptance criteria.',
      'In-class practice: split by role and run anonymized real material live.',
      'Handover: RunBook and review checklists with documented failure handling.',
    ]}],
  },

  // Books
  'claude-code': {
    title: 'Claude Code Orange Book',
    eyebrow: 'Orange Book · Core', status: 'Published',
    summary: 'A hands-on manual for Claude Code: organizing context, calling tools and carrying engineering tasks through.',
    practice: 'Examples come from real engineering tasks, each chapter leaving reproducible steps.',
    facts: [['Format', 'Open Orange Book series'], ['Type', 'Practical manual']],
    sections: [{ title: 'Scope', bullets: ['Installation and permission boundaries', 'Context and file organization', 'Task decomposition and result checks'] }],
  },
  'claude-code-source-analysis': {
    title: 'Claude Code Source Code Analysis Orange Book',
    eyebrow: 'Orange Book · Core', status: 'Published',
    summary: 'Reading the agent loop, tool scheduling and state management from source, with the engineering trade-offs behind them.',
    practice: 'Read call chains before prompts; surface wording is not the whole system.',
    facts: [['Format', 'Open Orange Book series'], ['Type', 'Source analysis']],
    sections: [{ title: 'Scope', bullets: ['Agent loop and context management', 'Tool permissions and error handling', 'State persistence and recovery'] }],
  },
  'codex': {
    title: 'Codex Orange Book',
    eyebrow: 'Orange Book · Core', status: 'Published',
    summary: 'Putting Codex into real R&D workflows: task preparation, execution constraints, artifact checks and reuse.',
    practice: 'Write acceptance criteria before starting; check outputs against source material.',
    facts: [['Format', 'Open Orange Book series'], ['Type', 'Practical manual']],
    sections: [{ title: 'Scope', bullets: ['Task briefs and input preparation', 'Human confirmation points during execution', 'Artifact checks and version retention'] }],
  },
  'hermes-agent': {
    title: 'Hermes Agent Orange Book',
    eyebrow: 'Orange Book · Core', status: 'Published',
    summary: 'The architecture and task organization of Hermes Agent, evaluated against real engineering scenarios.',
    practice: 'Decide whether a task needs long state and multiple tools before reaching for an agent framework.',
    facts: [['Format', 'Open Orange Book series'], ['Type', 'Architecture breakdown']],
    sections: [{ title: 'Scope', bullets: ['Task loop and state', 'Tool integration and isolation', 'Conditions under which it fits engineering work'] }],
  },
  'harness-engineering': {
    title: 'Harness Engineering Orange Book',
    eyebrow: 'Orange Book · Core', status: 'Published',
    summary: 'Engineering constraints around a model: context, tool permissions, failure feedback, evaluation and human takeover.',
    practice: 'Draw permission and evidence boundaries before adding automation.',
    facts: [['Format', 'Open Orange Book series'], ['Type', 'Engineering method']],
    sections: [{ title: 'Scope', bullets: ['Context and state layering', 'Permission boundaries and credential management', 'Evidence gates and failure recovery'] }],
  },
  'loop-engineering': {
    title: 'Loop Engineering Orange Book',
    eyebrow: 'Orange Book · Exploration', status: 'Published',
    summary: 'Task loops and self-correction: going from one-shot runs to disciplined iteration.',
    practice: 'Every loop needs an explicit stopping condition and a human takeover path.',
    facts: [['Format', 'Open Orange Book series'], ['Group', 'Exploration']],
    sections: [{ title: 'Scope', bullets: ['Loop termination conditions', 'Sources of feedback signals', 'Human takeover design'] }],
  },
  'obsidian-claude-code': {
    title: 'Obsidian + Claude Code Orange Book',
    eyebrow: 'Orange Book · Exploration', status: 'Published',
    summary: 'Connecting a local note vault to a coding assistant so facts and judgments stay searchable and traceable.',
    practice: 'Notes record facts and sources; judgments record conditions of validity. Keep them separate.',
    facts: [['Format', 'Open Orange Book series'], ['Group', 'Exploration']],
    sections: [{ title: 'Scope', bullets: ['Local knowledge folder structure', 'Retrieval and citation patterns', 'Sync and backup boundaries'] }],
  },
  'polymarket': {
    title: 'Polymarket Orange Book',
    eyebrow: 'Orange Book · Exploration', status: 'Published',
    summary: 'Reading notes on information mechanisms and prediction markets: how prices aggregate scattered judgment.',
    practice: 'Record judgments by strength of evidence and never treat price as fact.',
    facts: [['Format', 'Open Orange Book series'], ['Group', 'Exploration']],
    sections: [{ title: 'Scope', bullets: ['Information aggregation mechanisms', 'Signal versus fact', 'Conditions and limits'] }],
  },

  // Projects
  'workbuddy-practice-guide': {
    title: 'WorkBuddy Field Manual',
    eyebrow: 'Open source · Manual', status: 'Open source',
    summary: 'A 700-page practical manual with 165 SVG diagrams, organized by task so readers can jump straight to the steps they need.',
    practice: 'Index by task rather than menu item so readers arrive with a problem and leave with steps.',
    facts: [['Size', '700-page PDF + 165 SVG diagrams'], ['Format', 'Open on GitHub'], ['Type', 'Practical manual']],
    sections: [{ title: 'Why a manual', bullets: ['Scattered posts are hard to follow step by step', 'Unified diagrams mark inputs, actions and acceptance points', 'Version history is kept for cross-checking updates'] }],
  },
  'workbuddy-study-game': {
    title: 'Nine Realms Path (learning game)',
    eyebrow: 'Open source · Learning tool', status: 'Open source',
    summary: 'A tiered quest-style path for learning AI, where every level requires a small deliverable.',
    practice: 'Progress is proven by artifacts, not check-in streaks.',
    facts: [['Format', 'Open on GitHub'], ['Type', 'Learning path tool']],
    sections: [{ title: 'Design', bullets: ['Explicit input and output per level', 'Dependencies between levels', 'Reusable files produced on completion'] }],
  },
  'jiyan-workbench': {
    title: 'Jiyan Workbench', eyebrow: 'Engineering tools · CAD automation', status: 'Video demo',
    summary: films[0].en.summary,
    practice: 'A plate is 60 mm long. The hole pitch is 55 mm and each hole is 5.5 mm across. Will the pattern fit?',
    facts: [['Input', '60 × 40 × 6 mm plate, 5.5 mm holes and 28 mm vertical pitch'], ['Output after review', 'Editable FreeCAD model (FCStd) with a 48 mm horizontal pitch'], ['Geometry check', 'One solid, four through holes. Model volume matches the calculation.']],
    sections: [
      { title: 'Ask for the missing dimensions', paragraphs: [
        'The first request specifies the plate and hole sizes. Many patterns satisfy those dimensions. The workbench asks for both pitches before it proposes a model.',
        'The 55 mm pitch runs between centers. Add a radius at each end and the pattern spans 60.5 mm. Center it on the plate and it overhangs by 0.25 mm per side. The workbench flags this before creating a solid.'] },
      { title: 'An engineer chooses the change', paragraphs: [
        'A revised pitch of 48 mm leaves 3.25 mm on each side. An engineer confirms the proposal before the tool builds a candidate. The holes fit, but load capacity, fatigue and manufacturing constraints still need separate checks.',
        'In a second example a pin grows by 2 mm. The linked drawing updates but the old PDF remains. The next reviewer needs the change reason, revision and open checks together.'] },
      { title: 'Where AI fits', paragraphs: [
        'I separate three jobs. AI can extract constraints and draft questions. Geometry rules check dimensions. An engineer chooses the design.',
        'The recorded plate workflow uses local rules without an external model call. The final sequence about AI comparing alternatives illustrates a design concept.'] },
    ],
  },
  'autoacoustics-pro': {
    title: 'AutoAcoustics Pro',
    eyebrow: 'Open source · Acoustics tool', status: 'Open source',
    summary: films[1].en.summary,
    practice: 'The two synthetic clips both measure −14 dBFS RMS. Listen for when they start to sound different.',
    facts: [['Input', 'WAV recordings and test conditions'], ['Human review', 'Listening scores and comments for each segment'], ['Output', 'An offline HTML report tied to the original recording']],
    sections: [
      { title: 'Listen to one phase at a time', paragraphs: [
        'A single average can mask a short whine or jolt. I separate startup, steady running and braking, measure each phase and ask the engineer to listen to the interval in question.',
        'The opening comparison uses synthetic clips. Clip B adds a simulated anomaly during steady running. Equal digital levels can still sound quite different.'] },
      { title: 'Keep the rating with the recording', paragraphs: [
        'The software handles segmentation and calculations. Engineers record listening scores and reasons. If a different file has the same name, a check on the audio and sample rate prevents reuse of the old scores.',
        'An unchanged recording can be relinked after a move or rename. A colleague can open the report offline and check the results.'] },
      { title: 'Try this with your own process', paragraphs: [
        'Start with an anonymized recording and an existing review. Agree on phase boundaries, scoring criteria and mismatches to block. AI can help organize notes and draft review questions. Check them against the original recording.',
        'The video demonstrates an engineering tool with human scoring. Sound pressure measurements require a suitable recording chain, calibration and controlled conditions.'] },
    ],
  },
  'ai-trainer-skill': {
    title: 'ai-trainer-skill',
    eyebrow: 'Open source · Skill', status: 'Open source',
    summary: 'A reusable Skill packaging pre-training surveys, curriculum design, exercise sequencing and RunBooks to cut repetitive prep work.',
    practice: 'Inputs and acceptance criteria live inside the Skill; output still needs adjusting to local conditions.',
    facts: [['Format', 'Open on GitHub'], ['Type', 'Training workflow Skill']],
    sections: [{ title: 'Contents', bullets: ['Pre-class survey templates', 'Tiered syllabus structures', 'RunBook and review checklists'] }],
  },
  'book-video-maker': {
    title: 'book-video-maker',
    eyebrow: 'Open source · Content tool', status: 'Open source',
    summary: 'An automated pipeline turning books into short videos, reusable stage by stage from script to render.',
    practice: 'Fix script structure and pacing first, then let tools do repetitive rendering.',
    facts: [['Format', 'Open on GitHub'], ['Output', 'Book-to-short-video pipeline']],
    sections: [{ title: 'Pipeline structure', bullets: ['Content breakdown and scripting', 'Storyboard and asset generation', 'Assembly and export'] }],
  },
  'miora-cardforge-video': {
    title: 'Miora CardForge',
    eyebrow: 'Open source · Creative tool', status: 'Open source',
    summary: 'A card and video asset generator turning structured content into consistently laid-out visuals in batches.',
    practice: 'Lock layout and type rules first, then batch-generate instead of editing each image by hand.',
    facts: [['Format', 'Open on GitHub'], ['Type', 'Visual asset tool']],
    sections: [{ title: 'Use cases', bullets: ['Consistent layouts for series content', 'Batch image generation', 'Template reuse and version control'] }],
  },
  'ai-manga-drama-guide': {
    title: 'AI Comic Drama Field Guide',
    eyebrow: 'Open source · Guide', status: 'Open source',
    summary: 'Step-by-step production workflow for AI comic dramas, covering character consistency, storyboards and compositing checks.',
    practice: 'Lock character designs before batch-generating frames to cut rework.',
    facts: [['Format', 'Open on GitHub'], ['Type', 'Workflow guide']],
    sections: [{ title: 'Main thread', bullets: ['Script and storyboard breakdown', 'Character and scene consistency', 'Assembly and final check'] }],
  },
  'xingchao-agent': {
    title: 'Xingchao Agent Lab',
    eyebrow: 'Open source · Experiment', status: 'Open source',
    summary: 'An experiment on multi-role agent division of labor and task handoff, focusing on state and permission boundaries.',
    practice: 'Fix role permissions before arguing about collaboration efficiency.',
    facts: [['Format', 'Open on GitHub'], ['Type', 'Agent experiment']],
    sections: [{ title: 'Experiment focus', bullets: ['Role responsibilities and permission boundaries', 'Task handoff and state logging', 'Fallback paths on failure'] }],
  },
};
