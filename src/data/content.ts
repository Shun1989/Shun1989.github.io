import { LAB_PAGES } from './lab';

export interface Section {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  after?: string[];
}

export interface Dialogue {
  title: string;
  note: string;
  lines: [string, string][];
}

export interface EntryText {
  title: string;
  eyebrow: string;
  status: string;
  summary: string;
  practice: string;
  facts?: [string, string][];
  sections: Section[];
  review?: string[];
  deliverable?: string;
  boundary?: string;
  dialogue?: Dialogue;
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
  deliverable?: string;
  boundary?: string;
  dialogue?: Dialogue;
  en?: EntryText;
}

export const talks: Entry[] = [
  {
    slug: '2026-12-26-cost-reduction-summit',
    title: '第四届研发降本峰会：AI Coding 与研发工作台',
    eyebrow: '公开演讲 · 深圳',
    date: '2026-12-26',
    status: '已公开',
    statusTone: 'green',
    summary: '2026 年 12 月 26 日，深圳。同场讲两个主题：AI Coding 与汽车零部件研发工作台、AI 在微电机与执行器研发中的用法。现场连续跑通从需求文档到 3D 建模、2D 出图和 CAE 检查的流程。',
    practice: '先把一条从需求到工程交付物的流程跑通，再谈团队推广。',
    image: '/images/summit-stage.webp',
    facts: [
      ['日期与地点', '2026 年 12 月 26 日 · 深圳'],
      ['讲题一', 'AI Coding 与汽车零部件研发工作台'],
      ['讲题二', 'AI 在微电机与执行器研发中的应用'],
      ['身份表述', '大屏身份为「某汽车零部件企业研发 AI 负责人」，主办方海报原文'],
      ['现场证据', '本人拍摄照片 3 张，另有主办方图片直播可外链核对'],
    ],
    sections: [
      {
        title: '讲了什么',
        paragraphs: [
          '第一条线是 AI Coding。把需求文档、已有工程文件和验收标准一起交给工作台，让代码不仅能跑，还能被检查：每一步留下输入、输出与验证记录，换台电脑也能重跑。',
          '第二条线是研发交付物。围绕微电机与执行器，演示从需求澄清、3D 原生特征建模、2D 工程图到 CAE 检查的链路。重点不在画面多炫，而在每一步都能指回输入、都能被工程师叫停确认。',
        ],
      },
      {
        title: '照片与证据说明',
        paragraphs: [
          '来源页收录了我在现场拍摄的三张照片。第一张保留大屏原文；第二张裁掉了前景听众，画面里的身份文字是主办方海报原文，仅作证据引用；第三张是会下的工作台记录，已裁去其他人员。',
        ],
      },
    ],
    review: [
      '打开主办方图片直播外链，核对活动名称、拍摄日期与现场照片。',
      '对照大屏文字核对两个讲题，注意身份表述来自主办方海报而非本站自述。',
      '观看链接中的工作台演示视频，确认画面只含通用几何。',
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
    summary: '面向非计算机专业学生的 AI 实操课。不讲概念史，直接从能力边界、结构化提问和把重复操作做成小工具三件事练起。',
    practice: '用学员手头真实在做的任务当教材，下课时带走一个能继续用的流程。',
    facts: [
      ['课程名称', '人人用 AI，人人会 AI'],
      ['地点', '上海交通大学'],
      ['适合人群', '非计算机背景的学员'],
      ['核心练习', '能力边界 / 结构化提问 / 流程固化 / 结果核验'],
      ['公开边界', '只公开课程简介与大纲，不公开学员作业'],
    ],
    sections: [
      {
        title: '课堂怎么安排',
        bullets: [
          '先分清 AI 擅长与不擅长的任务，用几个当场能验证的例子代替抽象讨论。',
          '练习把模糊需求写成带输入、约束和验收标准的提问。',
          '把重复三次以上的操作整理成模板或 Skill，下次直接调用。',
          '养成回查习惯：模型给的结论必须能指回原始材料。',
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
    summary: '与演讲社同学的线上交流，聊汽车研发一线怎样把 AI 接进具体工程任务，以及在校期间该补哪些能力。',
    practice: '把岗位要求拆成具体任务，学生才知道自己缺什么。',
    facts: [
      ['日期', '2026 年 12 月 12 日'],
      ['形式', '线上分享'],
      ['对象', '上海交大演讲社学生'],
      ['公开边界', '不嵌入含会议号或参会人信息的录制链接'],
    ],
    sections: [
      {
        title: '分享要点',
        bullets: [
          '研发日常由文档、参数、模型和试验记录串起来，AI 的入口在具体而重复的环节。',
          '把一条流程写成可交接的模板，比收藏一百条提示词更有用。',
          '岗位能力的差别在需求澄清、证据核对和责任边界，不在会不会背工具名。',
        ],
      },
    ],
    related: ['/talks/sjtu-ai-for-everyone/', '/courses/enterprise-and-campus-training/', '/about/'],
  },
];

export const works: Entry[] = [
  {
    slug: 'manufacturing-rd-ai-rollout-desensitized',
    title: '辅导一家制造企业落地研发 AI：从配置表到内部工具社区',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-12-28',
    status: '已落地',
    statusTone: 'green',
    summary: '我辅导一家制造企业的研发团队把 AI 用进日常工作。半年里，配置表和报价单已经能批量生成，几个研发部门一起建起了内部 AI 工具社区，工程师也开始给同事上课。本页只写已经做到的部分。',
    practice: '每项成果都写清楚做到了哪一步：已有项目在用、已经上线，还是已经交接。',
    deliverable: '已投用和上线的研发工具、研发 AI 分工方式、内部 AI 工具社区、系列培训与内部讲师机制',
    boundary: '不出现企业名称、细分行业、产品、地点、组织架构、人员、内部系统名称和具体日期，数字做了取整',
    facts: [
      ['企业背景', '一家制造企业的研发体系，多个研发部门参与'],
      ['辅导周期', '约半年'],
      ['项目使用', '配置表工具已用于 10 个以上项目'],
      ['内部社区', '多个研发部门共建，已上架 60 余款工具、技能和应用'],
      ['培训', '近 20 场公开课、圆桌会和专场，设计与仿真专场累计约 200 人次参加'],
      ['公开边界', '不出现企业名称、细分行业、产品、地点、组织架构、人员、内部系统名称和具体日期，数字做了取整'],
    ],
    sections: [
      {
        title: '从一次配置变更讲起',
        paragraphs: [
          '客户改了一项产品配置，报价怎么调？设计哪里要改？哪些试验要重做？这几个问题会同时牵动报价、设计和验证三个团队。辅导从这里切入，目标是缩短开发周期，减少设计返工，降低研发成本。',
          '半年下来，下面这些已经做到了。',
        ],
      },
      {
        title: '已经改变的工作',
        bullets: [
          '配置表：过去要在 PLM 里逐件填用量、查客户零件号。现在配置表自动生成，已用于 10 个以上项目，客户零件号与供货方式也能批量维护，结果由工程师复核。',
          '成本报价：整份工程物料清单（EBOM）自动拆成多张报价页，行序、用量和表头全部通过校验。',
          '三维建模：两个项目用 AI 辅助完成了二十余个零件的三维建模。',
          '仿真网格：一个细小结构很多的零件，网格通过了单元质量检查，却没有贴合零件表面。工程师对照数模重划后，部门确认了整套模型的网格质量。AI 可以先把网格划出来，对不对还要工程师判断。',
        ],
      },
      {
        title: '已投用和上线的工具',
        table: {
          head: ['状态', '工具', '已取得的结果'],
          rows: [
            ['投入使用', '配置表自动生成', '已用于 10 个以上项目，配套操作培训已开展'],
            ['投入使用', '客户零件号与供货方式维护', '批量维护零件号和供货方式，已用于多个项目'],
            ['投入使用', '成本 BOM 自动转换', '整份 EBOM 自动拆成报价页，校验全部通过'],
            ['已上线', '法规监控', '自动跟踪法规更新'],
            ['已上线', '内部 AI 工具社区', '找工具、提需求、学操作的统一入口'],
            ['已交接', '项目进度与风险填报客户端', '已移交使用部门'],
          ],
        },
      },
      {
        title: '分工方式：AI 出初稿，工程师签发',
        paragraphs: [
          'Agent 按用途分工，有的解析需求、生成文档，有的整理信息，有的做工程设计和仿真分析。标准和项目资料按权限调用。不管哪一类 Agent，交付物都由工程师复核签发。',
          '研发场景按流程逐个拆到能验收的任务。以仿真模型预检为例，拆成 4 项：查破面和装配穿透；核对材料与板厚；检查接触、约束和载荷工况；生成修模清单，交工程师复核。',
        ],
      },
      {
        title: '内部工具社区：找工具、提需求、学操作',
        bullets: [
          '工具库：作者提交说明和验证记录，业务专家复核、管理员审批后上架。已上架 60 余款，包括技能、工具、网站、Web 应用和插件。',
          '需求悬赏：工程师发需求，同事揭榜开发，需求方试用验收。已有悬赏完成交付。',
          '视频课堂：工程师录制操作视频，审核后发布，供同事回看。',
        ],
      },
      {
        title: '内部讲师：从分享现场里找',
        paragraphs: [
          '近 20 场课程从工具入门讲到业务实操、图纸识读、配置管理和自动化协作，设计与仿真专场累计约 200 人次参加。',
          '讲师从分享现场里找。先征集难题，再请有作品的同事上台展示，讲得好的就请来主讲公开课。已有工程师从圆桌会上的一次演示，走到了公开课的讲台。选题提前定，课件开课前审，课后在群里答疑、分享跟练视频。',
        ],
      },
      {
        title: '口径说明',
        bullets: [
          '项目数来自成员填报，两款配置工具的使用项目可能重叠。',
          '节省了多少人工没有实测，本页不写效率百分比。',
        ],
      },
    ],
    review: [
      '把团队的 AI 成果逐项标出状态：已有项目在用、已上线、已交接。',
      '把一个研发场景拆成能验收的任务，写清每项的输入、输出和复核人。',
      '工具上架前，要有作者的验证记录和业务专家的复核。',
    ],
    checklist: '/checklists/rd-ai-rollout.txt',
    related: ['/works/engineer-ai-agent-template/', '/lab/traceability/', '/articles/department-knowledge-base/', '/articles/8d-report-tracking-table/'],
  },
  {
    slug: 'domain-expert-ai-coaching-desensitized',
    title: '辅导一位制造业资深专家：一天一夜，把多年积累的工具做成产品',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-12-28',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '一位制造业的资深专家跟我集中学了一天一夜。他用 AI Agent 把自己多年积累的十余个专业工具做成了软件，还搭起了视频生产线和个人独立站。中途他差点把单机工具做成 Web 应用，这一步怎么发现、怎么纠正，是这次最值得复用的经验。',
    practice: '派活给 AI 之前，先问清交付形态：自己用、单机分发，还是给整个部门共用。',
    deliverable: '视频生产线、十余个专业工具的产品化、个人独立站，以及交付形态确认方法',
    boundary: '不出现专家的姓名、专业方向、所在企业、网站地址、工具名称和聊天记录原文',
    facts: [
      ['学员', '一位制造业资深专家（已脱敏）'],
      ['辅导时长', '一天一夜的集中辅导'],
      ['学会的三项能力', '搭建视频生产线，把自己的工具做成产品，自己搭建个人独立站'],
      ['方法底座', 'superpowers 插件加 Grill me 技能，驾驭 AI Agent'],
      ['成果', '十余个专业工具做成软件，当天改为本地客户端，个人独立站已上线'],
      ['公开边界', '不出现专家的姓名、专业方向、所在企业、网站地址、工具名称和聊天记录原文'],
    ],
    sections: [
      {
        title: '一天一夜教了什么',
        paragraphs: [
          '这位专家在自己的领域做了很多年，手里攒了一批专业计算工具，一直只是自己用。集中辅导一天一夜，我教了他三件事：搭视频生产线，把自己的工具做成产品，自己建个人独立站。',
          '三件事用的是同一套底座。Grill me 技能让 AI 在动手前反复追问需求和设计，直到双方理解一致。superpowers 插件提供头脑风暴、写计划、测试驱动和调试等工作流技能，让 Agent 按计划推进、按测试验收。',
        ],
      },
      {
        title: '他做出了什么',
        bullets: [
          '十余个专业工具全部交给 AI Agent 开发，他负责判断算得对不对。',
          '一个主 Agent 统一派活，多个开发任务并行推进。',
          '个人独立站已经上线，内容还在持续更新。',
        ],
      },
      {
        title: '差点走错的一步：单机工具做成了 Web 应用',
        paragraphs: ['这批工具一开始都按 Web 应用开发。当天他就发现不对：工具是自己用、单机分发的，应该做本地客户端。我给他的判断标准很简单，只有给公司或部门所有人共用，才需要做 Web 应用。两种形态的差别如下。'],
        table: {
          head: ['', '本地个人客户端', 'Web 应用'],
          rows: [
            ['给谁用', '自己，或单机版用户', '公司或部门的所有人'],
            ['数据', '主要存在本机，可以离线使用', '存在服务器，需要账号和权限'],
            ['授权', '一机一码，适合单机分发', '按账号或团队开通'],
            ['更新', '重新发布安装包', '服务器更新，所有人同步'],
            ['额外工作', '安装包和授权校验', '服务器、备份、权限管理和日常运维'],
          ],
        },
        after: [
          '改起来不费事，因为核心计算逻辑和金样（用来对照结果的标准样例）一直和界面分开保存，只需要换一层外壳。教训是，交付形态也是需求的一部分，派活给 AI 之前就要定下来。',
        ],
      },
      {
        title: '为什么一天一夜够用',
        paragraphs: [
          '这位专家本来就懂业务。工具该算什么、结果怎么判断对错，靠的是他多年的经验。缺的只是把经验写成软件的能力，AI Agent 正好补上这一块。这就是首页四象限里，从左下角走到右下角的一步。',
          '受时间限制，这次只讲了三项能力。如果有 2 到 3 天，我可以带制造业的同行系统掌握驾驭各类 AI Agent 的方法，用自己的知识和经验做出想做的东西。',
        ],
      },
      {
        title: '口径说明',
        bullets: [
          '成果来自学员的反馈。聊天记录由我保存，含个人信息，不公开。',
          '辅导时长和教学内容是我的描述。',
          '这些客户端后续的完成度和发布情况未核实。',
        ],
      },
    ],
    review: [
      '列出你想做的每个工具，写清给谁用、在哪里运行、数据存在哪里、怎么授权和更新。',
      '派活给 AI 之前，用 Grill me 一类的追问，把交付形态写进需求。',
      '把核心计算逻辑和金样单独保存，界面和安装方式另做一层。',
    ],
    checklist: '/checklists/expert-coaching.txt',
    related: ['/works/engineer-ai-agent-template/', '/courses/enterprise-and-campus-training/', '/projects/ai-trainer-skill/', '/lab/'],
  },
  {
    slug: 'summit-live-practice',
    title: '峰会现场演示的方法复盘',
    eyebrow: '落地案例 · 公开复盘',
    date: '2026-12-26',
    status: '已公开复盘',
    statusTone: 'green',
    summary: '把第四届研发降本峰会上的现场演示拆成可复用的准备方法：先定输入与验收，再搭工作台，最后保证每一步都能重跑。',
    practice: '上台前把整条链路跑通一遍，现场只讲自己跑通过的东西。',
    image: '/images/summit-speaker.webp',
    deliverable: '两个讲题、工作台演示链路、现场照片与第三方直播记录',
    boundary: '裁去其他嘉宾桌牌与可辨识听众',
    facts: [
      ['场景', '公开技术演讲与现场演示'],
      ['交付物', '两个讲题、工作台演示链路、现场照片与第三方直播记录'],
      ['公开边界', '裁去其他嘉宾桌牌与可辨识听众'],
      ['时间', '2026-12-26'],
    ],
    sections: [
      {
        title: '准备方法',
        bullets: [
          '选题从听众正在付出的成本与交付压力切入，不从概念讲起。',
          '演示材料按「输入、处理步骤、输出、检查点」四栏整理，每栏当场可查。',
          '把 demo 拆成能独立重跑的片段，网络或环境出问题时也能把方法讲完。',
        ],
      },
      {
        title: '能带走的一点判断',
        paragraphs: [
          '现场说服力不来自画面复杂度，而来自每一步都能回答「输入从哪来、结果谁确认」。这条标准放在企业内部汇报和项目评审里同样成立。',
        ],
      },
    ],
    review: [
      '核对日期、地点与两个讲题，对照大屏照片。',
      '用四栏格式检查你自己的演示材料，看每一栏能否指出原始输入。',
    ],
    checklist: '/checklists/summit-practice.txt',
    related: ['/talks/2026-12-26-cost-reduction-summit/', '/works/ai-modeling-training-desensitized/', '/articles/test-report-auto-archive/'],
  },
  {
    slug: 'ai-modeling-training-desensitized',
    title: '某汽车零部件企业研发 AI 建模培训',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-11-26',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '围绕研发建模场景做需求澄清、建模培训、验证与交付复盘。公开页只写流程与方法，不含企业名称、产品型号和几何画面。',
    practice: '先确认客户要验收什么交付物，再决定培训教哪部分工具功能。',
    video: '/videos/solidworks-compilation.mp4',
    poster: '/images/video-solidworks.jpg',
    deliverable: '需求澄清记录、培训大纲、建模验证清单与复盘说明',
    boundary: '不出现企业真名、产品型号、客户几何与会议录制链接',
    facts: [
      ['行业背景', '某汽车零部件企业研发部门'],
      ['流程', '需求澄清、培训、建模验证、交付复盘'],
      ['公开演示', '通用安装板原生建模合辑（195 秒，无客户几何）'],
      ['公开边界', '不出现企业真名、产品型号、客户几何与会议录制链接'],
    ],
    sections: [
      {
        title: '需求澄清',
        paragraphs: [
          '第一步分清对方想要「会用工具」还是「能交付某类工程任务」。共识落到具体交付物上：输入是什么，模型要产出什么，谁确认结果能用。',
        ],
      },
      {
        title: '培训与建模验证',
        paragraphs: [
          '培训按真实任务分段推进，每段学员都在自己的环境里重做一遍。验证看三点：原生特征是否可编辑、改参数后能否正常重建、2D 和 CAE 输出能不能接上下游。',
        ],
      },
      {
        title: '通用演示视频说明',
        paragraphs: [
          '视频前两段演示通用安装板的参数化建模与关联工程图，最后一段改用独立试件做有限元分析。画面中的计时器对应各段原始录屏，双语说明替代了终端日志。',
        ],
      },
    ],
    review: [
      '按四步检查自己的项目：每一步是否有明确交付物？',
      '播放通用安装板合辑，确认画面只有通用几何。',
      '下载脱敏清单，对照建模验证环节的检查点。',
    ],
    checklist: '/checklists/ai-modeling-training.txt',
    related: ['/talks/2026-12-26-cost-reduction-summit/', '/works/auto-parts-ai-two-tier-training-desensitized/', '/articles/autosar-module-map/', '/projects/workbuddy-practice-guide/'],
  },
  {
    slug: 'auto-parts-ai-two-tier-training-desensitized',
    title: '某汽车零部件企业双层 AI 内训',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-08-14',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '工程师层和管理层分开设计的内训。交付培训方案、课程大纲、调研问卷与 RunBook，公开页只写课程结构与流程。',
    practice: '工程师练资料处理，管理者练场景判断，两边用同一批业务样本。',
    deliverable: '培训方案、课程大纲、调研问卷、RunBook',
    boundary: '不出现企业真名、产品信息、内部称呼与文档原件',
    facts: [
      ['行业背景', '某汽车零部件企业'],
      ['分层', '工程师层练资料处理 / 管理层练推进节奏与验收'],
      ['交付物', '培训方案、课程大纲、调研问卷、RunBook'],
      ['公开边界', '不出现企业真名、可反查产品信息与内部文档原件'],
    ],
    sections: [
      {
        title: '为什么分两层',
        paragraphs: [
          '工程师在意手头任务能不能少返工，管理层在意团队怎么推广、投入值不值。如果两层听同一份 PPT，结果往往是谁都觉得离自己远。',
        ],
      },
      {
        title: '课程结构与交付',
        bullets: [
          '课前用问卷收真实任务、常用资料和卡点，直接拿来当教材。',
          '工程师层围绕资料整理、检索与报告初稿，练能复查的操作流程。',
          '管理层围绕场景挑选、推进节奏和验收标准，练判断与资源安排。',
          'RunBook 写清操作步骤、常见报错处理与人工复核点，课后交接给内部人员。',
        ],
      },
    ],
    review: [
      '检查两层课程各自对应的具体业务动作，而不是只换了名词。',
      '核对 RunBook 是否包含失败处理和人工复核点。',
    ],
    checklist: '/checklists/two-tier-training.txt',
    related: ['/works/workbuddy-enterprise-coaching-desensitized/', '/courses/enterprise-and-campus-training/', '/projects/ai-trainer-skill/'],
  },
  {
    slug: 'engineer-ai-agent-template',
    title: '汽车工程师 AI Agent 模板包交付',
    eyebrow: '落地案例 · 模板交付',
    date: '2026-10-18',
    status: '开源交付',
    statusTone: 'green',
    summary: '把研发一线反复出现的文档处理、参数核对和报告整理流程封装成模板包，配使用说明与检查项。',
    practice: '模板包只收在真实任务里验证过的流程，不收一次性提示词。',
    deliverable: 'AI Agent 模板包、场景说明、复核清单',
    boundary: '不含具体客户名称与内部数据',
    facts: [
      ['场景', '研发日常文档处理、参数核对、报告整理'],
      ['交付物', '模板包、场景说明、复核清单'],
      ['公开边界', '不含具体客户名称与内部数据'],
    ],
    sections: [
      {
        title: '取舍标准',
        bullets: [
          '至少在三类以上真实任务里跑通过，才收进模板包。',
          '每个模板写清输入格式、输出格式与人工检查点。',
          '附失败案例说明，告诉使用者什么时候该放弃自动输出、自己接手。',
        ],
      },
    ],
    review: [
      '挑一个你手头的重复任务，对照模板输入格式看能否直接套用。',
      '核对每个模板是否标明人工检查点。',
    ],
    checklist: '/checklists/agent-template.txt',
    related: ['/articles/8d-report-tracking-table/', '/articles/test-report-auto-archive/', '/projects/ai-trainer-skill/'],
  },
  {
    slug: 'workbuddy-enterprise-coaching-desensitized',
    title: '企业团队 AI 实战陪跑',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-09-30',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '按阶段陪跑研发团队把 AI 用进日常工作，每个阶段交付能指认的成果与复盘记录。公开页只保留陪跑节奏与方法。',
    practice: '一个阶段只推进一件能验收的事，不把摊子铺得收不回来。',
    deliverable: '阶段成果、操作清单、复盘记录',
    boundary: '不出现企业真名与内部资料',
    facts: [
      ['对象', '企业研发团队'],
      ['节奏', '场景确定、小范围上线、团队扩散、复盘交接'],
      ['交付物', '阶段成果、操作清单、复盘记录'],
      ['公开边界', '不出现企业真名与内部资料'],
    ],
    sections: [
      {
        title: '四个阶段',
        bullets: [
          '确定场景：从现有任务里挑出输入清晰、结果能核对的切入点。',
          '小范围上线：先让一两个人跑通，留下真实操作记录。',
          '团队扩散：把跑通的流程写成模板与检查项，减少个人差异。',
          '复盘交接：交代清楚谁维护、怎么更新、出问题找谁。',
        ],
      },
    ],
    review: [
      '核对每个阶段是否有可交付物，而不只是会议纪要。',
      '检查交接材料是否回答了「谁维护、怎么更新、找谁」。',
    ],
    checklist: '/checklists/enterprise-coaching.txt',
    related: ['/works/auto-parts-ai-two-tier-training-desensitized/', '/courses/workbuddy-advanced-m2-m6/', '/articles/team-of-five-ai-workstation/'],
  },
  {
    slug: 'ai-scenario-efficiency-champion',
    title: 'AI 业务场景提效挑战赛冠军辅导（脱敏）',
    eyebrow: '落地案例 · 脱敏',
    date: '2026-12-27',
    status: '脱敏案例',
    statusTone: 'clay',
    summary: '我辅导的一家企业在 AI 业务场景提效挑战赛中拿到冠军。本页分开写明哪些有照片作证、哪些是我的个人陈述、哪些是本站公开的方法框架。',
    practice: '先把业务场景定到能验收的程度，再挑工具；名次是企业的结果，辅导提供方法。',
    image: '/images/ai-challenge-champion.webp',
    imageFull: true,
    deliverable: '场景选择、流程固化、团队训练与结果核验四层辅导方法',
    boundary: '不出现企业真名、参赛作品细节、内部工具清单、效率百分比与人数',
    facts: [
      ['照片可核验', '大屏原文「AI业务场景提效挑战赛」与「冠军」，颁奖现场照（已脱敏）'],
      ['本人陈述', '该企业由 Eric 辅导；在内部形成大量 AI 应用案例，并使用具体提效方法与工具'],
      ['外部结果', '该企业获 AI 业务场景提效挑战赛冠军（大屏文字与本人陈述一致）'],
      ['未提供的信息', '赛事日期、主办方名称、参赛作品细节与工具清单未提供，以企业公开信息为准'],
      ['公开边界', '不出现企业真名、参赛作品细节、内部工具清单、效率百分比与人数'],
    ],
    sections: [
      {
        title: '三层口径，分开读',
        paragraphs: [
          '照片和大屏文字可以直接看；「我辅导的」「形成大量案例」是我的个人陈述，这里没有附第三方证明；下面的四层方法来自本站已公开的其他案例，用来解释我辅导时的思路，不是这家企业的参赛材料。',
          '比赛名次是一次外部评审的结果，但它只说明这一次的名次，换算不出效率百分比，也不能证明同一套方法搬到别处同样奏效。',
        ],
      },
      {
        title: '辅导时用的四层方法',
        bullets: [
          '选场景：从天天重复的任务入手，先定输入和验收人，不照着工具功能清单找用途。',
          '固化流程：把跑通的做法写成模板、Skill 和 RunBook，标出人工确认点与常见报错处理。',
          '分层训练：工程师练具体操作，管理者练场景选择与推进节奏，两边用同一批样本。',
          '核验结果：输出回到原始材料核对，保留能重跑的演示和检查记录。',
        ],
      },
      {
        title: '图片处理与边界',
        bullets: [
          '原图人脸已由贴纸遮挡；另裁掉左侧其他人员、共享屏幕提示条与显示器品牌字样。',
          '大屏下方可能反查主办方的文字和系统水印做了局部模糊，赛名与名次保留原文。',
        ],
      },
    ],
    review: [
      '对照现场图核对大屏赛名与「冠军」字样。',
      '把四层方法对照双层内训、模板包与陪跑三个案例核对出处。',
      '下载脱敏清单，核对文字里没有企业名、内部工具与效率数字。',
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
    summary: '从环境配置到第一条自动化流程，按研发人员最常遇到的文件处理、报告整理和资料检索任务来讲。',
    practice: '每讲只解决一个具体动作，学完就能拿自己的材料试一遍。',
    facts: [
      ['规模', '60+ 篇实操教程'],
      ['内容线', '环境配置、文档处理、自动化、结果检查'],
      ['适合谁', '想把重复工作交给 AI 的研发与工程人员'],
    ],
    sections: [
      {
        title: '课程安排',
        bullets: [
          '先配好运行环境、权限和文件存放边界，避免资料乱放。',
          '拿真实文档练提取、核对和汇总，重点看结果能不能查回原文。',
          '把重复动作做成定时任务或模板，跑通自己的第一条小流水线。',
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
    summary: '五个模块逐级往上：自动化流水线、Skill 与知识库、多模态、团队协作与规模化。个人流程一步步变成团队能共用的资产。',
    practice: '每个模块收尾都用一份 7 天或 14 天落地计划验收，不留悬空概念。',
    facts: [
      ['M2', '自动化与工作流'],
      ['M3', '工程索引与任务切分'],
      ['M4', 'Skill 与部门知识库'],
      ['M5', '多模态与内容创作'],
      ['M6', '团队协作与规模化'],
    ],
    sections: [
      {
        title: '模块怎么递进',
        bullets: [
          'M2 把重复步骤串成流水线，加入失败恢复和交付清单。',
          'M3 处理陌生代码库和大型工程，先建索引再拆任务。',
          'M4 把跑通的流程固化成 Skill，让部门资料可检索、可追溯。',
          'M5 把图像与内容创作纳入同一套检查标准。',
          'M6 解决权限、共享方式和多人团队的上线节奏。',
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
    summary: '面向企业的分层内训和面向高校的实操课堂。按真实任务设计练习，交付方案、大纲、调研问卷与 RunBook。',
    practice: '课前收真实任务，课内拿这些任务当教材，课后留下能继续跑的操作清单。',
    facts: [
      ['企业侧', '分层内训、实战陪跑、模板包交付'],
      ['高校侧', '上海交大《人人用 AI，人人会 AI》与线上分享'],
      ['公开边界', '企业客户一律脱敏，不公开学员作业'],
    ],
    sections: [
      {
        title: '交付结构',
        bullets: [
          '课前调研：收集真实任务、资料类型和验收标准。',
          '课内实操：按岗位分层，用脱敏后的真实材料当场跑通。',
          '课后交接：RunBook 与复核清单，写清出问题怎么处理。',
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
    summary: 'Claude Code 动手手册：上下文怎么组织、工具怎么调、工程任务怎么落地。',
    practice: '全部例子来自真实工程任务，每章留可复查的操作步骤。',
    facts: [['形式', '开源橙皮书系列'], ['类型', '实践手册']],
    sections: [{ title: '内容范围', bullets: ['安装与权限边界', '上下文与文件组织', '任务拆解与结果检查'] }],
    related: ['/books/claude-code-source-analysis/', '/projects/workbuddy-practice-guide/'],
  },
  {
    slug: 'claude-code-source-analysis', title: 'Claude Code 源码分析橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-06-15',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/claude-code-source-analysis-orange-book',
    summary: '从源码拆 Agent 的执行循环、工具调度和状态管理，解释它背后的工程取舍。',
    practice: '先看调用链，再看提示词，别把表面文案当成系统全貌。',
    facts: [['形式', '开源橙皮书系列'], ['类型', '源码分析']],
    sections: [{ title: '内容范围', bullets: ['执行循环与上下文管理', '工具权限与错误处理', '状态保存与恢复'] }],
    related: ['/books/claude-code/', '/books/harness-engineering/'],
  },
  {
    slug: 'codex', title: 'Codex 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-07-01',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/codex-orange-book',
    summary: '把 Codex 放进真实研发流程：任务准备、执行约束、产物检查与复用。',
    practice: '先写验收标准再开任务，输出回到原始材料核对。',
    facts: [['形式', '开源橙皮书系列'], ['类型', '实践手册']],
    sections: [{ title: '内容范围', bullets: ['任务说明与输入准备', '执行过程的人工确认点', '产物检查与版本留存'] }],
    related: ['/books/harness-engineering/', '/articles/autosar-module-map/'],
  },
  {
    slug: 'hermes-agent', title: 'Hermes Agent 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-07-15',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/hermes-agent-orange-book',
    summary: '拆 Hermes Agent 的架构和任务组织方式，对照真实工程场景判断它适合用在哪。',
    practice: '先判断任务要不要长状态和多工具，再决定上不上 Agent 框架。',
    facts: [['形式', '开源橙皮书系列'], ['类型', '架构拆解']],
    sections: [{ title: '内容范围', bullets: ['任务循环与状态', '工具接入与隔离', '工程场景的适用条件'] }],
    related: ['/books/loop-engineering/', '/books/harness-engineering/'],
  },
  {
    slug: 'harness-engineering', title: 'Harness Engineering 橙皮书', eyebrow: '橙皮书 · 主线', date: '2026-08-01',
    status: '已发布', statusTone: 'green', group: '主线', repo: 'https://github.com/Shun1989/harness-engineering-orange-book',
    summary: '给模型装上工程约束：上下文、工具权限、失败反馈、评测与人工接管。',
    practice: '先把权限和证据两条线画清楚，再往上加自动化。',
    facts: [['形式', '开源橙皮书系列'], ['类型', '工程方法']],
    sections: [{ title: '内容范围', bullets: ['上下文与状态分层', '权限边界与凭据管理', '证据检查与失败恢复'] }],
    related: ['/books/claude-code-source-analysis/', '/books/loop-engineering/', '/works/ai-modeling-training-desensitized/'],
  },
  {
    slug: 'loop-engineering', title: 'Loop Engineering 橙皮书', eyebrow: '橙皮书 · 探索', date: '2026-08-20',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/loop-engineering-orange-book',
    summary: '围绕任务循环和自我校正，整理从单次执行到反复迭代的工程做法。',
    practice: '循环必须有明确的停止条件和人工接管入口。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['循环终止条件', '反馈信号从哪来', '人工接管怎么设计'] }],
    related: ['/books/harness-engineering/', '/books/hermes-agent/'],
  },
  {
    slug: 'obsidian-claude-code', title: 'Obsidian + Claude Code 橙皮书', eyebrow: '橙皮书 · 探索', date: '2026-09-01',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/obsidian-ai-orange-book',
    summary: '把本地笔记库和代码助手连起来，让资料与个人判断放在可检索、可追溯的地方。',
    practice: '笔记写事实和出处，判断写适用条件，两者分开放。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['本地知识目录结构', '检索与引用方式', '同步与备份边界'] }],
    related: ['/articles/department-knowledge-base/', '/books/claude-code/'],
  },
  {
    slug: 'polymarket', title: 'Polymarket 橙皮书', eyebrow: '橙皮书 · 探索', date: '2026-09-20',
    status: '已发布', statusTone: 'blue', group: '其他探索', repo: 'https://github.com/Shun1989/polymarket-orange-book',
    summary: '关于信息机制和预测市场的阅读笔记：价格信号怎样把分散判断聚起来。',
    practice: '不同来源的判断按证据强度分开记，不把价格当事实。',
    facts: [['形式', '开源橙皮书系列'], ['分组', '其他探索']],
    sections: [{ title: '内容范围', bullets: ['信息汇总机制', '信号与事实的区别', '适用条件与局限'] }],
    related: ['/books/loop-engineering/', '/about/'],
  },
];

export const projects: Entry[] = [
  {
    slug: 'workbuddy-practice-guide', title: '《WorkBuddy 实战指南》', eyebrow: '开源项目 · 手册', date: '2026-09-19',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/Erics-WorkBuddy-Practice',
    summary: '700 页实战手册配 165 张 SVG 图示，把入门到进阶的操作按任务整理，能直接查到对应步骤。',
    practice: '按任务索引，不按菜单索引；带着问题来，翻几步就能做。',
    facts: [['体量', '700 页 PDF + 165 张 SVG'], ['形式', 'GitHub 开源'], ['类型', '实操手册']],
    sections: [{ title: '为什么做成手册', bullets: ['零散文章不方便按步骤执行', '统一图示标出输入、动作与验收点', '保留版本记录，方便对照更新'] }],
    related: ['/courses/workbuddy-starter/', '/courses/workbuddy-advanced-m2-m6/', '/books/claude-code/'],
  },
  {
    slug: 'workbuddy-study-game', title: '九重登仙路', eyebrow: '开源项目 · 学习工具', date: '2026-08-10',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/Erics-WorkBuddy-Study',
    summary: '把 AI 学习路径拆成阶梯式闯关任务，每一关都要交出一个小成果。',
    practice: '学习进度拿产物证明，不靠打卡次数。',
    facts: [['形式', 'GitHub 开源'], ['类型', '学习路径工具']],
    sections: [{ title: '设计思路', bullets: ['每关有明确输入和产出', '关卡之间有依赖顺序', '完成后留下能复用的文件'] }],
    related: ['/courses/workbuddy-starter/', '/projects/ai-trainer-skill/'],
  },
  {
    slug: 'autoacoustics-pro', title: 'AutoAcoustics-Pro', eyebrow: '开源项目 · 声学工具', date: '2026-07-30',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/AutoAcoustics-Pro',
    summary: '声学测试数据整理与分析工具，把频谱、试验条件和异常标记放进同一套记录里。',
    practice: '异常峰必须能指回原始频谱和试验条件，不自动下没出处的结论。',
    facts: [['形式', 'GitHub 开源'], ['方向', '声学数据分析']],
    sections: [{ title: '功能主线', bullets: ['频谱导入与统一字段', '异常峰标记与复核', '报告保留原始出处'] }],
    related: ['/articles/nvh-spectrum-peak-detection/', '/articles/mic-array-noise-source/'],
  },
  {
    slug: 'ai-trainer-skill', title: 'ai-trainer-skill', eyebrow: '开源项目 · Skill', date: '2026-08-25',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/ai-trainer-skill',
    summary: '把企业内训的问卷调研、课程设计、练习编排和 RunBook 写成可复用的 Skill，减少重复备课。',
    practice: 'Skill 里写清输入材料和验收标准，输出仍需按现场情况调整。',
    facts: [['形式', 'GitHub 开源'], ['类型', '培训流程 Skill']],
    sections: [{ title: '包含内容', bullets: ['课前问卷模板', '分层课程大纲结构', 'RunBook 与复核清单'] }],
    related: ['/works/auto-parts-ai-two-tier-training-desensitized/', '/courses/enterprise-and-campus-training/'],
  },
  {
    slug: 'book-video-maker', title: 'book-video-maker', eyebrow: '开源项目 · 内容工具', date: '2026-07-25',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/book-video-maker',
    summary: '把书拆成短视频的自动化流水线，脚本、分镜到合成都可逐段复用。',
    practice: '先定脚本结构和画面节奏，再让工具做重复渲染。',
    facts: [['形式', 'GitHub 开源'], ['产出', '拆书短视频流水线']],
    sections: [{ title: '流水线结构', bullets: ['内容拆解与脚本', '分镜与素材生成', '合成与导出'] }],
    related: ['/articles/book-to-video-open-source/', '/projects/miora-cardforge-video/'],
  },
  {
    slug: 'miora-cardforge-video', title: 'Miora CardForge', eyebrow: '开源项目 · 创作工具', date: '2026-09-10',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/miora-cardforge-video',
    summary: '卡片与视频素材生成工具，把结构化内容批量做成统一版式的视觉稿。',
    practice: '先固定版式和字号规则，再批量出图，省掉逐张手改。',
    facts: [['形式', 'GitHub 开源'], ['类型', '视觉素材工具']],
    sections: [{ title: '适用场景', bullets: ['系列内容统一版式', '批量配图产出', '模板复用与版本管理'] }],
    related: ['/projects/book-video-maker/', '/projects/ai-manga-drama-guide/'],
  },
  {
    slug: 'ai-manga-drama-guide', title: 'AI 漫剧一点通', eyebrow: '开源项目 · 教程', date: '2026-09-28',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/ai-manga-drama-guide',
    summary: '把 AI 漫剧从脚本到成片拆成可执行步骤，整理角色一致性、分镜和合成的检查方法。',
    practice: '角色设定先定稿再批量出图，减少返工。',
    facts: [['形式', 'GitHub 开源'], ['类型', '流程教程']],
    sections: [{ title: '内容主线', bullets: ['剧本与分镜拆解', '角色与场景一致性', '合成与成片检查'] }],
    related: ['/projects/miora-cardforge-video/', '/articles/book-to-video-open-source/'],
  },
  {
    slug: 'xingchao-agent', title: '星潮航局', eyebrow: '开源项目 · 实验', date: '2026-10-05',
    status: '开源', statusTone: 'green', repo: 'https://github.com/Shun1989/xingchao-agent',
    summary: '关于多角色 Agent 分工与任务交接的实验项目，重点看状态和权限边界怎么划。',
    practice: '先把各角色的权限写死，再讨论协作效率。',
    facts: [['形式', 'GitHub 开源'], ['类型', 'Agent 实验']],
    sections: [{ title: '实验重点', bullets: ['角色职责与权限边界', '任务交接与状态记录', '失败时的回退路径'] }],
    related: ['/books/harness-engineering/', '/books/loop-engineering/'],
  },
];

import { EN_TEXT } from './content-en';

export const allEntries: Entry[] = [...talks, ...works, ...courses, ...books, ...projects];

for (const e of allEntries) {
  const en = EN_TEXT[e.slug];
  if (!en) throw new Error("Missing English entry for " + e.slug);
  e.en = en;
}

export function entryUrl(entry: Entry): string {
  if (talks.includes(entry)) return '/talks/' + entry.slug + '/';
  if (works.includes(entry)) return '/works/' + entry.slug + '/';
  if (courses.includes(entry)) return '/courses/' + entry.slug + '/';
  if (books.includes(entry)) return '/books/' + entry.slug + '/';
  return '/projects/' + entry.slug + '/';
}

export function pickEntry(e: Entry, lang: 'zh' | 'en'): EntryText {
  return lang === 'en' && e.en ? e.en : { title: e.title, eyebrow: e.eyebrow, status: e.status, summary: e.summary, practice: e.practice, facts: e.facts, sections: e.sections, review: e.review, deliverable: e.deliverable, boundary: e.boundary, dialogue: e.dialogue };
}

export const urlTitles = new Map<string, string>();
const urlTitlesEn = new Map<string, string>();
for (const e of allEntries) { urlTitles.set(entryUrl(e), e.title); urlTitlesEn.set(entryUrl(e), e.en?.title || e.title); }
urlTitles.set('/evidence/', '证据与来源核验'); urlTitlesEn.set('/evidence/', 'Evidence & sources');
urlTitles.set('/about/', '关于我'); urlTitlesEn.set('/about/', 'About');
urlTitles.set('/links/', '友链与资料'); urlTitlesEn.set('/links/', 'Links & resources');
urlTitles.set('/', '首页'); urlTitlesEn.set('/', 'Home');
urlTitles.set('/lab/', '工程实验室'); urlTitlesEn.set('/lab/', 'Engineering lab');
for (const page of LAB_PAGES) { urlTitles.set(`/lab/${page.slug}/`, page.zh.title); urlTitlesEn.set(`/lab/${page.slug}/`, page.en.title); }

export function titleForUrl(u: string, lang: 'zh' | 'en'): string {
  return lang === 'en' ? (urlTitlesEn.get(u) || u) : (urlTitles.get(u) || u);
}
