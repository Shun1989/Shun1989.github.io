// One catalog drives both homepages, the static routes and related links.
export const practice = [
  {
    slug: 'enterprise', source: '/works/manufacturing-rd-ai-rollout-desensitized/',
    zh: ['企业 AI 落地成果', '客户改了配置，还要逐项填表吗？', '我辅导团队拆分配置变更流程。团队填报显示，自动制表工具已用于 10 个以上项目。', '查看三个落地成果', '完整案例', '脱敏案例'],
    en: ['Enterprise AI', 'Still retyping every configuration change?', 'I helped a manufacturing team split up configuration work. The team reports using its table generator on 10+ projects.', 'Explore three outcomes', 'Full case', 'Anonymized case'],
  },
  {
    slug: 'executive', source: '/courses/',
    zh: ['企业家与管理者 AI 实战', '用 AI 读三份周报，一页看清交付风险', '对比两种提问方式，查证发货承诺，再把人工复核时间算进试点收益。可下载课程单和验收表。', '试学管理层实战课', '全部课程', '模拟试学'],
    en: ['AI for business leaders', 'Three reports, one delivery risk', 'Compare two prompts, check a shipping promise and include review time in a pilot. Try the worksheet and course outline in Chinese.', 'Try the workshop', 'All courses', 'Simulation'],
  },
  {
    slug: '8d', source: '/articles/8d-report-tracking-table/',
    zh: ['AI 辅助 8D 报告复核', '报告写着“已关闭”，为什么还要追问？', '对照两份整改报告和 AI 初稿，区分根因不清与状态漏填。带走复核指令和跟踪表。', '亲手复核两份报告', '阅读实操文章', '教学练习'],
    en: ['AI-assisted 8D review', 'Marked “closed”. What is missing?', 'Compare two reports and AI drafts. Separate an unclear root cause from a missing status. Copy the review prompt or get the tracker.', 'Review two reports', 'Read the tutorial', 'Practice task'],
  },
  {
    slug: 'coaching', source: '/works/domain-expert-ai-coaching-desensitized/',
    zh: ['资深业务专家 AI 一对一辅导', '多年积累的经验，能做成自己的软件吗？', '学员反馈已把十余个自用工具做成网页版。试着找出一条计价规则里的错误，再写出你自己的工具需求单。', '验算规则，写需求单', '辅导记录', '学员反馈与练习'],
    en: ['1:1 AI coaching', 'Can you turn years of expertise into software?', 'A specialist reported making web versions of over ten tools. Try a separate pricing exercise and write a brief for your own tool.', 'Test a rule and draft a brief', 'Coaching notes', 'Feedback and exercise'],
  },
  {
    slug: 'jiyan', source: '/projects/jiyan-workbench/', frame: 'jiyan-cover-01m54s.jpg', duration: '01:06',
    zh: ['机研工作台', '一个 0.5 mm 的设计错误，能不能在建模前发现？', 'AI 可辅助梳理需求。片中的尺寸检查由本地规则完成，工程师确认孔距后再建模。', '看孔位检查片段', '完整影片与项目介绍', '原片节选'],
    en: ['Jiyan Workbench', 'Can you catch a 0.5 mm error before modeling?', 'AI can clarify requirements. In the film, local rules check the dimensions and an engineer confirms the spacing before modeling.', 'Watch the check', 'Full film and project', 'Original footage'],
  },
  {
    slug: 'acoustics', source: '/projects/autoacoustics-pro/', frame: 'frame-37.jpg', duration: '00:53',
    zh: ['AutoAcoustics Pro', '平均电平一样，哪段电机声更刺耳？', '试听两段合成样音。软件分段计算声级，工程师听音打分，AI 可辅助整理复核记录。', '先盲听，再看分段分析', '完整影片与项目介绍', '合成样音与原片'],
    en: ['AutoAcoustics Pro', 'Same average level. Which motor sounds harsher?', 'Compare two synthetic samples. Software measures levels by segment. Engineers rate the sound. AI can help organize their notes.', 'Listen and compare', 'Full film and project', 'Synthetic samples and footage'],
  },
] as const;
export type Practice = typeof practice[number];
export const practiceLink = (slug: string) => '/practice/' + slug + '/';
