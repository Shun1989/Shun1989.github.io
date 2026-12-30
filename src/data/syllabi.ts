export const syllabi = [
  {
    id: 'engineering',
    zh: ['汽车零部件研发', '用整机、爆炸图和试验数据，把设计选择讲清楚。'],
    en: ['Automotive component R&D', 'Study design decisions through assemblies, exploded views and test data.'],
    topics: [
      {
        zh: ['汽车智能执行器的传动与控制', '结构、传动与控制工程师', '把五级执行器拆开，沿着输入齿轮、双联轮和输出花键复算速比。改一级齿数，再找出受影响的孔位、图纸与软件标定。', '一张传动计算与变更核对表'],
        en: ['Smart actuator design and control', 'Mechanical, transmission and controls engineers', 'Trace the five-stage reduction from pinion to spline. Change a tooth count and identify affected bores, drawings and software settings.', 'A gear calculation and change-review sheet'],
        link: '/lab/gear-train/',
      },
      {
        zh: ['电机研发与机电匹配', '电机、产品与试验工程师', '从尾门撑杆的行程反推电机转数，再拆解直流永磁电机。用铜芯直径算电阻，用含漆外径查间隙，比较两种输入造成的偏差。', '一份电机选型与绕组间隙复核清单'],
        en: ['Motor development and system matching', 'Motor, product and test engineers', 'Calculate motor turns from strut travel. Inspect a permanent-magnet DC motor and compare the wire diameters used for resistance and clearance.', 'A checklist for motor selection and winding clearance'],
        link: '/#models',
      },
      {
        zh: ['电动传动声学与 NVH 诊断', '声学、试验与质量团队', '同一个峰值，换一档转速再看。对照啮合频率和阶次，区分随转速移动的激励和固定频率附近的共振。', '一张异常峰复核表和下一轮试验方案'],
        en: ['Electric drivetrain acoustics and NVH', 'Acoustics, test and quality teams', 'Compare a peak at two speeds. Use mesh frequency and orders to separate speed-dependent excitation from a resonance near a fixed frequency.', 'A peak review sheet and a follow-up test plan'],
        link: '/lab/nvh-spectrum/',
      },
    ],
  },
  {
    id: 'applied-ai',
    zh: ['AI 专业实操', '从办公协作到智能体开发，按听众基础选课。'],
    en: ['Applied AI', 'From office work to building agents, tailored to the audience.'],
    topics: [
      {
        zh: ['Claude Cowork 实战入门', '经常做汇报的业务骨干、项目经理与讲师', '从一包资料做一份 8 页技术分享。先审大纲和样页，再逐页追溯数字与来源。把检查规则写成 Skill，换一组材料复用。', '两版演示文稿、来源核对表和修改记录'],
        en: ['Claude Cowork in practice', 'Business specialists, project managers and trainers', 'Build an eight-slide technical talk from source files. Review an outline and sample slide, trace claims to sources and reuse the checks in a Skill.', 'Two deck revisions, a source checklist and a change log'],
      },
      {
        zh: ['海外 AI Agent 入门与成本控制', '想试用 Claude Code、Codex 的个人与小团队', '用免费额度做一次小规模试用，检查授权、文件范围和用量记录。任选周报汇总或试验 CSV 清洗，验证结果与实际消耗。', '一份工具选择与用量记录，以及月报或数据看板'],
        en: ['Getting started with AI agents on a budget', 'Individuals and small teams exploring Claude Code and Codex', 'Plan a small trial within available free allowances. Check permissions, file access and usage, then consolidate reports or clean test CSVs.', 'A tool comparison, usage log and a report or dashboard'],
      },
      {
        zh: ['人机协作、Skill 与 MCP', '业务专家、自动化开发者与团队负责人', '拆解一项重复任务，明确哪些步骤交给智能体，哪些操作需要人批准。区分可复用的工作指令、工具连接和结果验收。', '一份任务说明、工具权限表和复用测试样例'],
        en: ['Human–agent teams, Skills and MCP', 'Domain experts, developers and team leads', 'Break down a recurring task. Decide what the agent may do, when a person must approve it and how to test both instructions and tool access.', 'A task brief, permissions matrix and reuse test'],
      },
    ],
  },
  {
    id: 'workshops',
    zh: ['AI × 研发工作坊', '选一个真实的研发难题，用脱敏材料跑完整个流程。'],
    en: ['AI for R&D workshops', 'Bring one engineering problem and work through it with anonymized inputs.'],
    topics: [
      {
        zh: ['AI 编程与汽车零部件研发工作台', '研发负责人、产品经理与工程师', '把一份需求转成模型参数，检查 3D 模型、2D 图纸与计算输入。再故意改错一个参数，看看流程能不能拦住错误。', '一套从需求到图纸的核验步骤'],
        en: ['AI coding for automotive R&D', 'R&D leads, product managers and engineers', 'Translate requirements into model parameters and check CAD, drawings and calculation inputs. Introduce a deliberate error to test the review process.', 'A requirements-to-drawing review procedure'],
        link: '/lab/#drawing-check',
      },
      {
        zh: ['用 AI 复核试验数据与异常报告', '测试、质量与研发管理团队', '让 AI 整理试验数据、提出异常假设，再按工况、图纸版本和需求逐一排查。人来决定下一次复测要验证什么。', '一份可追溯到原始记录的异常分析表'],
        en: ['Reviewing test data and failures with AI', 'Test, quality and R&D management teams', 'Have AI organize test records and suggest causes. Check operating conditions, drawing revisions and requirements before deciding what to retest.', 'A failure review linked to the original records'],
        link: '/lab/traceability/',
      },
    ],
  },
] as const;
