export interface Section {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Entry {
  slug: string;
  title: string;
  eyebrow: string;
  date: string;
  status: string;
  statusTone?: 'clay' | 'blue' | 'green';
  summary: string;
  practice: string;
  image?: string;
  imageFull?: boolean;
  video?: string;
  poster?: string;
  facts?: [string, string][];
  sections: Section[];
  review?: string[];
  checklist?: string;
  related: string[];
  group?: string;
  repo?: string;
}

export const talks: Entry[] = [
  {
    slug: '2026-12-26-cost-reduction-summit',
    title: '第四届研发降本峰会：AI Coding 与汽车零部件研发工作台',
    eyebrow: '公开演讲 · 深圳',
    date: '2026-12-26',
    status: '已公开',
    statusTone: 'green',
    summary: '2026 年 12 月 26 日，第四届研发降本峰会，深圳。同场两个讲题，现场演示从需求文档到 3D 建模、2D 出图、CAE 检查的完整链路。',
    practice: '先让工作台跑通一条从需求到工程交付物的闭环，再谈团队推广。',
    image: '/images/summit-stage.webp',
    facts: [
      ['日期', '2026 年 12 月 26 日'],
      ['地点', '深圳 · 第四届研发降本峰会'],
      ['讲题一', 'AI Coding 与汽车零部件研发工作台：从可验收的代码到可复跑的工程流程'],
      ['讲题二', 'AI 赋能电机与执行器研发：从客户需求到工程交付物的 Agent 实践'],
      ['身份表述', '主办方海报原文：某汽车零部件企业研发 AI 负责人'],
      ['现场证据', '本人现场拍摄 3 张；第三方图片直播外链'],
    ],
    sections: [
      {
        title: '现场讲了什么',
        paragraphs: [
          '第一条线是 AI Coding。把需求文档、历史工程与验收标准交给工作台，让代码从可运行走到可验收：每一步留下输入、输出与检查记录，换一台机器还能复跑。',
          '第二条线是研发交付物。围绕微电机与执行器，演示从客户需求澄清、原生特征重建、3D 模型、2D 工程图到 CAE 检查的链路，重点放在每一步的出处和人工确认点。',
        ],
      },
      {
        title: '现场照片与出处',
        paragraphs: [
          '下方三张照片由本人现场拍摄。第一张保留主办方大屏原文，其中身份表述为第三方海报措辞，仅作证据引用；第二张裁去前景听众；第三张为会下工作记录。',
          '主办方图片直播提供完整现场记录，站点只做外链，不下载带平台水印的照片，不嵌入带临时授权码的地址。',
        ],
      },
    ],
    review: [
      '打开第三方图片直播外链，核对活动名称「精彩直击 | 第四届研发降本峰会」与拍摄日期。',
      '对照大屏文字核对两个讲题与身份表述，注意该表述来自主办方海报，不是本站自述。',
      '播放下方演示视频，检查画面里是否出现客户名称或客户产品几何。',
    ],
    related: ['/works/summit-live-practice/', '/works/ai-modeling-training-desensitized/', '/articles/test-report-auto-archive/', '/evidence/'],
  },
  {
    slug: 'sjtu-ai-for-everyone',
    title: '上海交大课堂：《人人用 AI，人人会 AI》',
    eyebrow: '高校课堂 · 上海',
    date: '2026-09-05',
    status: '已交付',
    statusTone: 'green',
    summary: '面向非计算机专业学员的 AI 实操课堂，从认知重构、结构化提问到把重复流程变成可复用的个人工具。',
    practice: '用学员手头正在做的真实任务当教材，课堂结束时就留下可继续使用的流程。',
    facts: [
      ['课程名称', '人人用 AI，人人会 AI'],
      ['合作方', '上海交通大学'],
      ['课程定位', '面向非技术背景学员的实操课'],
      ['核心模块', '认知重构 / 结构化提问 / 流程固化 / 结果核验'],
      ['公开边界', '仅公开课程简介与公开大纲，不公开学员作业与内部资料'],
    ],
    sections: [
      {
        title: '课程结构',
        bullets: [
          '先把 AI 能做什么、不能做什么讲清楚，用可核验的任务替代概念讨论。',
          '练习把模糊需求写成带输入、约束与验收标准的提问。',
          '把跑通的一次性操作整理成模板或 Skill，下次直接调用。',
          '建立结果检查习惯，模型输出必须回到原始材料核对。',
        ],
      },
      {
        title: '为什么这样排',
        paragraphs: [
          '非技术学员最容易卡在「问不出好问题」和「不敢确认结果」两处。课程把这两处拆成课堂练习，用真实材料当场跑，而不是停留在工具功能介绍。',
        ],
      },
    ],
    related: ['/courses/enterprise-and-campus-training/', '/articles/department-knowledge-base/', '/works/engineer-ai-agent-template/'],
  },
  {
    slug: 'sjtu-speech-club-online-share',
    title: '上海交大演讲社线上研发分享',
    eyebrow: '线上分享',
    date: '2026-12-12',
    status: '已公开',
    statusTone: 'green',
    summary: '面向在校学生的线上研发分享，讲清汽车研发一线怎样把 AI 接入具体工程任务，以及从校园到岗位需要补哪些能力。',
    practice: '把岗位要求还原成具体任务，学生能对照任务判断自己缺什么。',
    facts: [
      ['日期', '2026 年 12 月 12 日'],
      ['形式', '线上分享'],
      ['主办', '上海交大演讲社'],
      ['证据', '邀请函、录制与逐字稿留存'],
      ['公开边界', '不嵌入含会议号或参会人信息的录制链接'],
    ],
    sections: [
      {
        title: '分享要点',
        bullets: [
          '研发现场的真实工作由文档、数据、模型与试验记录串成，AI 的入口在具体的重复环节。',
          '把一条流程做成可验收的资产，比收集一堆提示词更有用。',
          '岗位能力的差别集中在需求澄清、证据核对与责任边界，工具本身变化很快。',
        ],
      },
    ],
    related: ['/talks/sjtu-ai-for-everyone/', '/courses/enterprise-and-campus-training/', '/about/'],
  },
];

export const works: Entry[] = [
  {
    slug: 'summit-live-practice',
    title: '峰会现场实践',
    eyebrow: '落地案例 · 方法论复盘',
    date: '2026-12-26',
    status: '已公开复盘',
    statusTone: 'green',
    summary: '把第四届研发降本峰会的两场演讲拆成可复用的现场实践方法：先定输入与验收，再搭工作台，最后留下可复跑演示。',
    practice: '上台前先做一遍可复跑演示，现场只讲自己跑通过的那条链路。',
    image: '/images/summit-speaker.webp',
    facts: [
      ['场景', '公开技术演讲与现场演示'],
      ['交付物', '两个讲题、工作台演示链路、现场照片与第三方直播证据'],
      ['公开边界', '裁去其他嘉宾桌牌与可辨识听众'],
      ['时间', '2026-12-26'],
    ],
    sections: [
      {
        title: '准备链路',
        bullets: [
          '选题先从听众手里正在发生的成本与交付问题切入，不用抽象概念开场。',
          '演示材料按「需求输入、处理步骤、工程输出、检查点」四栏整理，每栏可当场查证。',
          '把 demo 拆成可独立重跑的片段，网络或环境异常时也能继续讲清楚方法。',
        ],
      },
      {
        title: '可迁移的判断',
        paragraphs: [
          '现场最有说服力的不是画面复杂度，而是每一步都能回答「这个输入从哪来、这个输出谁验收」。这条标准同样适用于企业内部汇报与项目评审。',
        ],
      },
    ],
    review: [
      '核对演讲日期、地点与两个讲题，对照演讲详情页的大屏照片。',
      '按上述四栏检查自己的演示材料，看是否每一栏都有可指认的原始输入。',
    ],
    checklist: '/checklists/summit-practice.txt',
    related: ['/talks/2026-12-26-cost-reduction-summit/', '/works/ai-modeling-training-desensitized/', '/articles/test-report-auto-archive/'],
  },
  {
    slug: 'ai-modeling-training-desensitized',
    title: '某汽车零部件企业研发 AI 建模培训（脱敏）',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-11-26',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '围绕研发建模场景完成需求澄清、培训、建模验证与交付复盘。公开页只保留流程方法，不出现企业名称、产品型号与几何画面。',
    practice: '需求澄清先于工具教学，把客户要验收的交付物写进培训目标。',
    video: '/videos/solidworks-compilation.mp4',
    poster: '/images/video-solidworks.jpg',
    facts: [
      ['行业身份', '某汽车零部件企业 · 研发 AI 负责人'],
      ['交付链路', '需求澄清 → 培训 → 建模验证 → 交付复盘'],
      ['公开演示', '通用安装板原生建模合辑，195 秒，无客户名称与产品几何'],
      ['公开边界', '不出现企业真名、产品型号、客户几何与会议录制链接'],
    ],
    sections: [
      {
        title: '需求澄清',
        paragraphs: [
          '开场先确认对方要的是「会用工具」还是「能把某类工程任务交付出去」。双方的共识落在可检查的交付物上：输入是什么、模型要产出什么、谁来确认结果可用。',
        ],
      },
      {
        title: '培训与建模验证',
        paragraphs: [
          '培训按真实任务分段推进，每段都由学员在自己的环境里跑一遍，避免只听演示。验证环节检查原生特征是否可编辑、参数改动后是否能重建，以及 2D 与 CAE 输出能否接上下游。',
        ],
      },
      {
        title: '交付复盘',
        paragraphs: [
          '收尾把跑通的步骤整理成操作清单，标出需要人工确认的节点。下方视频为通用安装板演示，用来说明流程方法，与客户产品无关。',
        ],
      },
    ],
    review: [
      '按「需求澄清 → 培训 → 建模验证 → 交付复盘」四步核对自己的项目是否每一步都有明确交付物。',
      '播放通用安装板演示，检查是否只涉及通用几何，没有客户名称或型号。',
      '下载脱敏验收清单，逐项对照建模验证环节的检查点。',
    ],
    checklist: '/checklists/ai-modeling-training.txt',
    related: ['/talks/2026-12-26-cost-reduction-summit/', '/works/auto-parts-ai-two-tier-training-desensitized/', '/articles/autosar-module-map/', '/projects/workbuddy-practice-guide/'],
  },
  {
    slug: 'auto-parts-ai-two-tier-training-desensitized',
    title: '某汽车零部件企业研发 AI 双层内训（脱敏）',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-08-14',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '为同一家汽车零部件企业设计工程师层与管理层并行的双层内训，交付方案、大纲、调研问卷与 RunBook。公开页只写课程结构与交付流程。',
    practice: '工程师练资料处理，管理者练技能落地，两层用同一套业务样本对齐。',
    facts: [
      ['行业身份', '某汽车零部件企业'],
      ['课程分层', '工程师层：资料处理与实操 / 管理层：技能落地与推进节奏'],
      ['交付物', '培训方案、课程大纲、调研问卷、RunBook'],
      ['公开边界', '不出现企业真名、可反查产品、客户称呼与内部文档原件'],
    ],
    sections: [
      {
        title: '为什么要分两层',
        paragraphs: [
          '工程师关心手头任务能不能少返工，管理层关心团队怎么扩散、怎么判断投入产出。两层如果讲同一份 PPT，结果通常是双方都觉得离自己太远。',
        ],
      },
      {
        title: '课程结构与交付流程',
        bullets: [
          '调研：用问卷收集真实任务、常用资料与卡点，确定课程样本。',
          '工程师层：围绕资料整理、检索与报告初稿，练可复查的操作流程。',
          '管理层：围绕场景选择、推进节奏与验收标准，练判断与资源安排。',
          'RunBook：把操作步骤、常见失败处理与人工复核点写成可交接文档。',
        ],
      },
    ],
    review: [
      '检查两层课程是否各自对应明确的业务动作，而不是按职位换一套名词。',
      '核对 RunBook 是否包含失败处理与人工复核点，这两项决定培训结束后能不能自己跑下去。',
    ],
    checklist: '/checklists/two-tier-training.txt',
    related: ['/courses/enterprise-and-campus-training/', '/works/ai-modeling-training-desensitized/', '/works/workbuddy-enterprise-coaching-desensitized/', '/articles/department-knowledge-base/'],
  },
  {
    slug: 'engineer-ai-agent-template',
    title: '汽车工程师 AI Agent 模板包交付',
    eyebrow: '落地案例 · 工具交付',
    date: '2026-10-18',
    status: '开源交付',
    statusTone: 'blue',
    summary: '把研发一线反复出现的文档处理、参数核对与报告整理流程封装成可复用模板包，配套使用说明与检查项。',
    practice: '模板包只收已被真实任务验证过的流程，不收一次性提示词。',
    facts: [
      ['交付物', 'AI Agent 模板包、使用场景说明、复核清单'],
      ['适用场景', '研发资料整理、参数对照、报告初稿'],
      ['公开边界', '不含具体客户与内部数据'],
    ],
    sections: [
      {
        title: '模板包怎么组织',
        bullets: [
          '每个模板写清输入材料、允许调用的工具、输出格式与人工确认点。',
          '按任务类型分组，避免堆成一个找不到入口的大列表。',
          '附失败样例，说明遇到缺字段、格式异常或来源冲突时怎样停下。',
        ],
      },
      {
        title: '复用方式',
        paragraphs: [
          '拿到模板包后先用一份脱敏样本跑通，再替换成自己的材料。每次改动保留版本记录，方便回退到上一次验证过的配置。',
        ],
      },
    ],
    review: [
      '选一个模板，用脱敏样本跑一遍，检查输出是否每个结论都能指回原始材料。',
      '故意去掉一个必填字段，确认流程会停下并报错，而不是继续编造内容。',
    ],
    checklist: '/checklists/agent-template.txt',
    related: ['/articles/department-knowledge-base/', '/projects/ai-trainer-skill/', '/courses/workbuddy-starter/'],
  },
  {
    slug: 'workbuddy-enterprise-coaching-desensitized',
    title: 'WorkBuddy 企业实战陪跑（脱敏）',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-09-30',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '按阶段陪跑企业团队把 AI 接进日常研发流程，交付阶段成果与复盘记录。公开页只保留陪跑节奏与可复用方法。',
    practice: '每阶段只推进一个能验收的小闭环，不铺开无法收口的大清单。',
    facts: [
      ['行业身份', '某汽车零部件企业研发团队'],
      ['陪跑节奏', '场景对齐 → 小闭环上线 → 团队扩散 → 复盘交接'],
      ['交付物', '阶段成果、操作清单、复盘记录'],
      ['公开边界', '不出现具体企业真名与内部资料'],
    ],
    sections: [
      {
        title: '四个阶段',
        bullets: [
          '场景对齐：从团队现有任务里挑出输入清晰、结果可核对的切入点。',
          '小闭环上线：先让一两个人跑通并留下操作记录，再谈扩散。',
          '团队扩散：把跑通的流程写成模板与检查项，减少个体差异。',
          '复盘交接：留下谁维护、怎么更新、失败找谁三件事。',
        ],
      },
    ],
    review: [
      '检查每个阶段是否都有可交付物，而不是只有会议纪要。',
      '核对交接材料是否回答了「谁维护、怎么更新、失败找谁」。',
    ],
    checklist: '/checklists/enterprise-coaching.txt',
    related: ['/works/auto-parts-ai-two-tier-training-desensitized/', '/courses/workbuddy-advanced-m2-m6/', '/articles/team-of-five-ai-workstation/'],
  },
  {
    slug: 'ai-scenario-efficiency-champion',
    title: '某企业 AI 业务场景提效挑战赛冠军辅导（脱敏）',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-12-27',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '一家企业在 AI 业务场景提效挑战赛获冠军。本页把图像证据、本人辅导陈述与本站已公开方法框架分列三层口径，不复述参赛作品、内部工具清单与效率数字。',
    practice: '先把业务场景定到能验收的程度，再谈工具；冠军由企业自己拿，辅导提供的是方法与检查点。',
    image: '/images/ai-challenge-champion.webp',
    imageFull: true,
    facts: [
      ['图像证据', '大屏原文「AI业务场景提效挑战赛」与「冠军」，颁奖现场照（脱敏）'],
      ['本人辅导', '由 Eric 辅导，围绕场景选择、流程固化、团队扩散与结果核验四层推进（本人陈述）'],
      ['企业产出', '该企业形成大量 AI 业务场景落地案例，涉及具体提效方法与工具（本人陈述，未附第三方材料）'],
      ['外部结果', '在 AI 业务场景提效挑战赛中获得冠军（大屏原文与本人陈述一致）'],
      ['收录日期', '2026-12-27。赛事日期、主办方与参赛作品名称未提供，以企业公开信息为准'],
      ['公开边界', '不出现企业真名、客户称呼、参赛作品细节、内部工具清单、效率百分比与人数'],
    ],
    sections: [
      {
        title: '先分清三层口径',
        paragraphs: [
          '这一页的材料强度并不一致，混在一起写就会把陈述包装成事实。现场大屏与颁奖照属于可核验的图像证据；「由我辅导」「大量落地案例」「具体提效方法与工具」属于本人陈述，本页不附第三方旁证；下面四层框架是本站已公开案例的方法归纳，不代表该企业的参赛材料或内部工具清单。',
          '冠军是一次外部评审的结果，比自我陈述硬，但它只证明这一次比赛的名次，不证明任何效率百分比，也不证明某套工具在别的企业同样成立。所以本页不写提效幅度、不画前后对比条，不把名次换算成可推广的收益。',
        ],
      },
      {
        title: '辅导的四层方法框架',
        paragraphs: [
          '以下四条来自本站已经公开的峰会现场实践、双层内训、Agent 模板包与企业实战陪跑四个案例，用来说明辅导思路，可逐条回到对应案例核对出处。',
        ],
        bullets: [
          '场景选择：从正在发生的重复任务切入，先写清输入是什么、输出交给谁验收，不按工具功能清单挑场景。',
          '流程固化：把跑通的一次性操作写成模板、Skill 与 RunBook，标出人工确认点与常见失败处理。',
          '团队扩散：工程师层练资料处理与实操，管理层练场景判断与推进节奏，两层拿同一套业务样本练习。',
          '结果核验：模型输出回到原始材料核对，留下可复跑演示与检查点，让每一步都能回答输入从哪来、输出谁验收。',
        ],
      },
      {
        title: '现场图做了哪些处理',
        bullets: [
          '原图人脸已由贴纸遮挡；另裁去画面左侧其他人员、共享屏幕提示条与显示器品牌字样。',
          '对大屏下方可能反查主办方的文字与系统水印做局部模糊，保留赛名与「冠军」原文作为证据。',
          '不嵌入会议录制链接，不写参赛人数、内部工具名称与任何效率数字。',
        ],
      },
      {
        title: '为什么值得单独记一笔',
        paragraphs: [
          '前五个案例记录的是方法与交付物，这一条多了一个由外部评审给出的结果。把它和前五个案例放在同一栏目下，读者能同时看到方法链路与结果凭证，也能看到两者之间仍然存在的距离：方法可迁移，名次不可迁移。',
        ],
      },
    ],
    review: [
      '对照现场图核对大屏赛名「AI业务场景提效挑战赛」与「冠军」字样，注意人脸由原图贴纸遮挡、可反查文字已局部模糊。',
      '把四层框架对照双层内训、Agent 模板包与企业实战陪跑三个案例，确认每条方法都有站内出处。',
      '下载脱敏验收清单，逐项检查画面与文字里没有企业名、参赛作品细节、内部工具清单与效率百分比。',
    ],
    checklist: '/checklists/ai-challenge-champion.txt',
    related: ['/works/auto-parts-ai-two-tier-training-desensitized/', '/works/engineer-ai-agent-template/', '/works/workbuddy-enterprise-coaching-desensitized/', '/evidence/'],
  },
];

export const courses: Entry[] = [
  {
    slug: 'workbuddy-starter',
    title: 'WorkBuddy 实用入门',
    eyebrow: '自研课程 · 入门',
    date: '2026-07-01',
    status: '持续更新',
    statusTone: 'blue',
    summary: '从安装配置到第一条自动化流程，按真实研发任务组织的基础教程，覆盖文件处理、报告整理与资料检索。',
    practice: '每讲只解决一个具体动作，学完就能拿手头材料试一遍。',
    facts: [
      ['规模', '60+ 篇教程'],
      ['主线', '基础配置 / 文档处理 / 自动化 / 结果核验'],
      ['适合', '想把手头重复工作交给 AI 的研发与工程人员'],
    ],
    sections: [
      {
        title: '课程主线',
        bullets: [
          '先把运行环境、权限与文件边界配清楚，避免资料乱放。',
          '用真实文档练习提取、对照与汇总，重点看输出能不能核对。',
          '把重复动作固化成定时任务或模板，形成第一条自动流水线。',
        ],
      },
    ],
    related: ['/courses/workbuddy-advanced-m2-m6/', '/articles/test-report-auto-archive/', '/projects/workbuddy-practice-guide/'],
  },
  {
    slug: 'workbuddy-advanced-m2-m6',
    title: '进阶 M2–M6 体系',
    eyebrow: '自研课程 · 进阶',
    date: '2026-08-31',
    status: '已发布',
    statusTone: 'green',
    summary: '从自动化流水线、Skill 与知识库、多模态、团队协作到规模化上线，五个模块逐级把个人流程变成团队资产。',
    practice: '每个模块收尾都用一个 7 天或 14 天落地计划验收，不留悬空概念。',
    facts: [
      ['M2', '自动化与工作流'],
      ['M3', '工程索引与任务切分'],
      ['M4', 'Skill 与部门知识库'],
      ['M5', '多模态与创作'],
      ['M6', '团队协作与规模化'],
    ],
    sections: [
      {
        title: '模块之间的递进',
        bullets: [
          'M2 把重复步骤串成流水线，加入失败恢复与交付清单。',
          'M3 处理大型工程与陌生代码库，先建索引再切分任务。',
          'M4 把跑通的流程固化为 Skill，并让部门知识可检索、可追溯。',
          'M5 把图像与创作纳入同一套检查标准。',
          'M6 解决权限、共享与 5 人团队的上线节奏。',
        ],
      },
    ],
    related: ['/works/workbuddy-enterprise-coaching-desensitized/', '/articles/team-of-five-ai-workstation/', '/articles/department-knowledge-base/', '/courses/workbuddy-starter/'],
  },
  {
    slug: 'enterprise-and-campus-training',
    title: '企业内训与高校课堂',
    eyebrow: '对外课堂',
    date: '2026-09-05',
    status: '已交付',
    statusTone: 'green',
    summary: '面向企业的分层内训与面向高校的实操课堂，按真实任务设计练习与验收方式，交付方案、大纲、问卷与 RunBook。',
    practice: '课前先收真实任务，课内用这些任务当教材，课后留下能继续跑的操作清单。',
    facts: [
      ['企业侧', '双层内训、实战陪跑、模板包交付'],
      ['高校侧', '上海交大《人人用 AI，人人会 AI》与线上分享'],
      ['公开边界', '涉及具体企业的内容一律脱敏，不公开学员作业与内部资料'],
    ],
    sections: [
      {
        title: '交付结构',
        bullets: [
          '课前调研：收集真实任务、资料类型与验收标准。',
          '课内实操：按岗位分层，用真实材料当场跑通。',
          '课后交接：RunBook 与复核清单，写清失败处理方式。',
        ],
      },
    ],
    related: ['/talks/sjtu-ai-for-everyone/', '/works/auto-parts-ai-two-tier-training-desensitized/', '/talks/sjtu-speech-club-online-share/'],
  },
];

export const books: Entry[] = [
  {
    slug: 'claude-code', title: 'Claude Code 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-06-01',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/claude-code-orange-book',
    summary: '围绕 Claude Code 的动手实践手册，整理上下文组织、工具调用与工程任务的落地方法。',
    practice: '用真实工程任务做例子，每章留下可复查的操作步骤。',
    facts: [['形式', '开源橙皮书系列'], ['主线', '实践手册']],
    sections: [{ title: '内容范围', bullets: ['安装与权限边界', '上下文与文件组织', '任务拆解与结果核验'] }],
    related: ['/books/claude-code-source-analysis/', '/projects/workbuddy-practice-guide/'],
  },
  {
    slug: 'claude-code-source-analysis', title: 'Claude Code 源码分析橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-06-15',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/claude-code-source-analysis-orange-book',
    summary: '从源码结构入手拆解 Agent 执行循环、工具调度与状态管理，解释工程实现背后的取舍。',
    practice: '先读调用链，再读提示词，避免把表面文案当成系统全貌。',
    facts: [['形式', '开源橙皮书系列'], ['主线', '源码分析']],
    sections: [{ title: '内容范围', bullets: ['执行循环与上下文管理', '工具权限与失败处理', '状态持久化与恢复'] }],
    related: ['/books/claude-code/', '/books/harness-engineering/'],
  },
  {
    slug: 'codex', title: 'Codex 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-07-01',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/codex-orange-book',
    summary: '把 Codex 放进真实研发流程，覆盖任务准备、执行约束、产物检查与复用。',
    practice: '先写清验收标准再启动任务，输出回到原始材料核对。',
    facts: [['形式', '开源橙皮书系列'], ['主线', '实践手册']],
    sections: [{ title: '内容范围', bullets: ['任务说明与输入准备', '执行过程中的人工确认点', '产物检查与版本留存'] }],
    related: ['/books/harness-engineering/', '/articles/autosar-module-map/'],
  },
  {
    slug: 'hermes-agent', title: 'Hermes Agent 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-07-15',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/hermes-agent-orange-book',
    summary: '拆解 Hermes Agent 的架构与任务组织方式，对照真实工程场景评估适用边界。',
    practice: '先判断任务是否需要长状态与多工具，再决定是否引入 Agent 框架。',
    facts: [['形式', '开源橙皮书系列'], ['主线', '架构拆解']],
    sections: [{ title: '内容范围', bullets: ['任务循环与状态', '工具接入与隔离', '工程场景适用条件'] }],
    related: ['/books/loop-engineering/', '/books/harness-engineering/'],
  },
  {
    slug: 'harness-engineering', title: 'Harness Engineering 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-08-01',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/harness-engineering-orange-book',
    summary: '把模型能力装进可运行的工程边界：上下文、工具权限、失败反馈、评测与人工接管。',
    practice: '先把权限与证据两条线画清，再增加自动化程度。',
    facts: [['形式', '开源橙皮书系列'], ['主线', '工程方法']],
    sections: [{ title: '内容范围', bullets: ['上下文与状态分层', '权限边界与凭据管理', '证据门禁与失败恢复'] }],
    related: ['/books/claude-code-source-analysis/', '/books/loop-engineering/', '/works/ai-modeling-training-desensitized/'],
  },
  {
    slug: 'loop-engineering', title: 'Loop Engineering 橙皮书', eyebrow: '橙皮书 · 其他探索', date: '2026-08-20',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/loop-engineering-orange-book',
    summary: '围绕任务循环与自我校正机制，整理从单次执行到可迭代闭环的工程思路。',
    practice: '循环要有明确的停止条件与人工接管入口。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['循环终止条件', '反馈信号的来源', '人工接管设计'] }],
    related: ['/books/harness-engineering/', '/books/hermes-agent/'],
  },
  {
    slug: 'obsidian-claude-code', title: 'Obsidian + Claude Code 橙皮书', eyebrow: '橙皮书 · 其他探索', date: '2026-09-01',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/obsidian-ai-orange-book',
    summary: '把本地笔记库与代码助手连起来，让资料和判断留在一个可检索、可追溯的地方。',
    practice: '笔记写事实与出处，判断写适用条件，两者分开存放。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['本地知识目录结构', '检索与引用方式', '同步与备份边界'] }],
    related: ['/articles/department-knowledge-base/', '/books/claude-code/'],
  },
  {
    slug: 'polymarket', title: 'Polymarket 橙皮书', eyebrow: '橙皮书 · 其他探索', date: '2026-09-20',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/polymarket-orange-book',
    summary: '一次信息机制与预测市场的阅读笔记，关注价格信号怎样汇总分散判断。',
    practice: '把不同来源的判断按证据强度分开记录，不把价格当事实。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['信息汇总机制', '信号与事实的区分', '适用条件与局限'] }],
    related: ['/books/loop-engineering/', '/about/'],
  },
];

export const projects: Entry[] = [
  {
    slug: 'workbuddy-practice-guide', title: '《WorkBuddy 实战指南》', eyebrow: '开源项目 · 文档', date: '2026-09-19',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/Erics-WorkBuddy-Practice',
    summary: '700 页实战手册与 165 张 SVG 图示，把入门到进阶的操作按任务整理成可直接查阅的工程文档。',
    practice: '按任务索引而不是按功能菜单索引，读者带着问题能直接翻到对应步骤。',
    facts: [['体量', '700 页 PDF + 165 张 SVG'], ['形式', 'GitHub 开源'], ['主线', '实操手册']],
    sections: [{ title: '为什么做成书', bullets: ['零散文章不利于按步骤执行', '图示统一表达输入、动作与验收点', '保留版本记录，方便对照更新'] }],
    related: ['/courses/workbuddy-starter/', '/courses/workbuddy-advanced-m2-m6/', '/books/claude-code/'],
  },
  {
    slug: 'workbuddy-study-game', title: '九重登仙路', eyebrow: '开源项目 · 学习工具', date: '2026-08-10',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/Erics-WorkBuddy-Study',
    summary: '把 AI 学习路径做成阶梯式任务与闯关机制，让每一步练习对应一个能交付的小成果。',
    practice: '学习进度用产物证明，不用打卡次数证明。',
    facts: [['形式', 'GitHub 开源'], ['类型', '学习路径工具']],
    sections: [{ title: '设计思路', bullets: ['每关有明确输入与产出', '关卡之间有依赖关系', '完成后留下可复用的文件'] }],
    related: ['/courses/workbuddy-starter/', '/projects/ai-trainer-skill/'],
  },
  {
    slug: 'autoacoustics-pro', title: 'AutoAcoustics-Pro', eyebrow: '开源项目 · 声学工具', date: '2026-07-30',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/AutoAcoustics-Pro',
    summary: '面向声学测试数据的整理与分析工具，把频谱、试验记录与异常标记放进同一套可追溯流程。',
    practice: '异常峰必须能指回原始频谱与试验条件，不做无出处的自动结论。',
    facts: [['形式', 'GitHub 开源'], ['方向', '声学数据分析']],
    sections: [{ title: '功能主线', bullets: ['频谱数据导入与统一字段', '异常峰标记与复核', '报告输出保留原始出处'] }],
    related: ['/articles/nvh-spectrum-peak-detection/', '/articles/mic-array-noise-source/'],
  },
  {
    slug: 'ai-trainer-skill', title: 'ai-trainer-skill', eyebrow: '开源项目 · Skill', date: '2026-08-25',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/ai-trainer-skill',
    summary: '把企业内训的调研、课程设计、练习编排与 RunBook 写成可复用的 Skill，减少重复备课。',
    practice: 'Skill 里写清输入材料与验收标准，输出仍需人工按现场条件调整。',
    facts: [['形式', 'GitHub 开源'], ['类型', '培训流程 Skill']],
    sections: [{ title: '包含内容', bullets: ['课前问卷模板', '分层课程大纲结构', 'RunBook 与复核清单'] }],
    related: ['/works/auto-parts-ai-two-tier-training-desensitized/', '/courses/enterprise-and-campus-training/'],
  },
  {
    slug: 'book-video-maker', title: 'book-video-maker', eyebrow: '开源项目 · 内容工具', date: '2026-07-25',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/book-video-maker',
    summary: '拆书成视频的自动化流水线，90 秒产出一条成片，从脚本、分镜到合成可逐段复用。',
    practice: '先定脚本结构与画面节奏，再让工具负责重复渲染。',
    facts: [['形式', 'GitHub 开源'], ['产出', '90 秒成片流水线']],
    sections: [{ title: '流水线结构', bullets: ['内容拆解与脚本', '分镜与素材生成', '合成与导出'] }],
    related: ['/articles/book-to-video-open-source/', '/projects/miora-cardforge-video/'],
  },
  {
    slug: 'miora-cardforge-video', title: 'Miora CardForge', eyebrow: '开源项目 · 创作工具', date: '2026-09-10',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/miora-cardforge-video',
    summary: '卡片与视频素材生成工具，把结构化内容批量转成统一版式的视觉资产。',
    practice: '先固定版式与字号规范，再批量生成，避免每张都要手工修。',
    facts: [['形式', 'GitHub 开源'], ['类型', '视觉素材工具']],
    sections: [{ title: '适用场景', bullets: ['系列内容统一版式', '批量配图产出', '模板复用与版本管理'] }],
    related: ['/projects/book-video-maker/', '/projects/ai-manga-drama-guide/'],
  },
  {
    slug: 'ai-manga-drama-guide', title: 'AI 漫剧一点通', eyebrow: '开源项目 · 教程', date: '2026-09-28',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/ai-manga-drama-guide',
    summary: '把 AI 漫剧从脚本到成片拆成可执行步骤，整理角色一致性、分镜与合成的检查方法。',
    practice: '角色设定先定型再批量出图，减少返工。',
    facts: [['形式', 'GitHub 开源'], ['类型', '流程教程']],
    sections: [{ title: '内容主线', bullets: ['剧本与分镜拆解', '角色与场景一致性', '合成与成片检查'] }],
    related: ['/projects/miora-cardforge-video/', '/articles/book-to-video-open-source/'],
  },
  {
    slug: 'xingchao-agent', title: '星潮航局', eyebrow: '开源项目 · 实验', date: '2026-10-05',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/xingchao-agent',
    summary: '一个围绕 Agent 协作与任务编排的独立实验项目，探索多角色分工下的状态与边界设计。',
    practice: '先把角色权限写死，再谈协作效率。',
    facts: [['形式', 'GitHub 开源'], ['类型', 'Agent 实验']],
    sections: [{ title: '实验重点', bullets: ['角色职责与权限边界', '任务交接与状态记录', '失败时的回退路径'] }],
    related: ['/books/harness-engineering/', '/books/loop-engineering/'],
  },
];

export const allEntries: Entry[] = [...talks, ...works, ...courses, ...books, ...projects];

export function entryUrl(entry: Entry): string {
  if (talks.includes(entry)) return '/talks/' + entry.slug + '/';
  if (works.includes(entry)) return '/works/' + entry.slug + '/';
  if (courses.includes(entry)) return '/courses/' + entry.slug + '/';
  if (books.includes(entry)) return '/books/' + entry.slug + '/';
  return '/projects/' + entry.slug + '/';
}

export const urlTitles = new Map<string, string>();
for (const e of allEntries) urlTitles.set(entryUrl(e), e.title);
urlTitles.set('/evidence/', '证据与来源核验');
urlTitles.set('/about/', '关于我');
urlTitles.set('/links/', '友链与资料');
