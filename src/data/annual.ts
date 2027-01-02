import type { Lang } from '../lib/url';

export type AnnualItem = {
  value: string;
  label: string;
  detail: string;
  href: string;
  tone: 'orange' | 'cyan' | 'green' | 'blue';
};

export type AnnualDetail = {
  title: string;
  lead: string;
  bullets: string[];
  href: string;
  linkLabel: string;
};

export const ANNUAL: Record<Lang, {
  eyebrow: string;
  title: string;
  lead: string;
  note: string;
  cta: string;
  items: AnnualItem[];
  details: AnnualDetail[];
  galleryAlt: [string, string];
}> = {
  zh: {
    eyebrow: '2026 AI 应用总结',
    title: '把 AI 用到个人、企业、课堂和社群',
    lead: '2026 年，我把 AI 从工具体验推进到真实任务、企业流程、现场培训和同行社群。每一条经历都指向同一个结果：让懂业务的人借助 AI 做出可以继续使用的成果。',
    note: '数据口径：2026 年个人 AI 应用总结（本人整理）。企业案例、个人辅导和课程凭证的公开边界，以站内脱敏说明与证据页为准。',
    cta: '查看完整年度总结',
    items: [
      { value: '十几位', label: '企业高管 1:1 辅导', detail: '覆盖汽车零部件、家电、小家电及其他制造行业，帮助学员掌握 AI Agent 并做出自己的作品。', href: '/practice/coaching/', tone: 'orange' },
      { value: '200亿+', label: '企业研发 AI 落地', detail: '辅导一家年销售额 200 亿以上的企业完成研发 AI 化落地，公开页只保留脱敏后的流程和成果。', href: '/practice/enterprise/', tone: 'cyan' },
      { value: '十几起', label: '高校与行业培训演讲', detail: '服务高校和行业机构，包括上海交通大学、北京航空航天大学和中汽研等场景。', href: '/talks/', tone: 'green' },
      { value: '3 个', label: 'AI 社群运营', detail: '运营三个不同方向的 AI 社群，主要身份是汽研 Agent 中文社区主理人。', href: '/links/', tone: 'blue' },
      { value: '2 个', label: 'AI 生态伙伴身份', detail: '腾讯 WorkBuddy 生态伙伴、飞书 AI 生态伙伴。', href: '/about/', tone: 'cyan' },
      { value: '29 + 3', label: '结业徽章与证书', detail: 'A 社与 OpenAI 合计 29 枚结业徽章和 3 张结业证书，明细以已收录凭证和后续核验资料为准。', href: '/evidence/', tone: 'orange' },
    ],
    details: [
      { title: '1 对 1 辅导', lead: '让拥有多年经验的业务专家真正掌握 AI Agent。', bullets: ['辅导十几位国内外企业高管，覆盖汽车零部件、家电、小家电及其他制造行业。', '从任务拆解、工具配置到作品交付，帮助学员把自己的方法做成可以继续迭代的工具。', '公开页面只展示脱敏后的过程和结果，不呈现聊天原文、客户名称或内部资料。'], href: '/practice/coaching/', linkLabel: '看资深业务专家辅导案例' },
      { title: '企业 AI 落地', lead: '把 AI 放进研发流程，而不是停在概念演示。', bullets: ['辅导一家年销售额 200 亿以上的企业完成研发 AI 化落地。', '重点围绕真实任务、流程节点、人工复核和可交接成果展开。', '公开页只保留可脱敏、可复核的流程证据，不公开企业名称和内部数据。'], href: '/practice/enterprise/', linkLabel: '看企业 AI 落地案例' },
      { title: '培训与演讲', lead: '让学员当场完成一件事，带着作品离开课堂。', bullets: ['面向高校和行业机构完成十几起培训与演讲。', '课程覆盖 Claude、OpenAI、AI Coding、CAD / CAE、PLM、技术服务和企业 AI 变革。', '今天新增的主推课程是《从产品研发到技术服务的 AI 落地实战》，授课时长 2 天。'], href: '/courses/', linkLabel: '查看课程与内训方向' },
      { title: '社群与生态', lead: '把一次培训变成持续发生的同行协作。', bullets: ['管理并运营三个不同方向的 AI 社群。', '主要身份是汽研 Agent 中文社区主理人。', '同时参与腾讯 WorkBuddy、飞书 AI 等生态伙伴协作。'], href: '/links/', linkLabel: '查看社群与公开资源' },
      { title: '学习与凭证', lead: '持续补齐 AI 能力边界，也保留可核验的学习记录。', bullets: ['A 社与 OpenAI 合计 29 枚结业徽章和 3 张结业证书，数字按年度总结口径记录。', '站内凭证页只展示已收录、可打开核验链接的凭证。', '课程凭证用于说明学习路径，不替代企业项目成果或商业资质。'], href: '/evidence/', linkLabel: '查看凭证与证据说明' },
    ],
    galleryAlt: ['半天 AI 开发电机实训现场', 'AI 时代企业降本和工程师能力进化主题分享现场'],
  },
  en: {
    eyebrow: '2026 AI application report',
    title: 'AI applied to people, companies, classrooms and communities',
    lead: 'In 2026, I moved AI from tool demos into real tasks, enterprise workflows, live training and peer communities. The common outcome is simple: domain experts use AI to produce work they can keep using.',
    note: 'Counting note: this is my 2026 personal AI application summary. Public boundaries for company work, coaching and credentials follow the anonymization notes and evidence pages on this site.',
    cta: 'Read the full annual report',
    items: [
      { value: '10+', label: 'executive 1:1 coaching', detail: 'Executives across automotive components, appliances and other manufacturing sectors learned to use AI agents and built their own work.', href: '/practice/coaching/', tone: 'orange' },
      { value: 'RMB 20B+', label: 'enterprise R&D rollout', detail: 'Coached an enterprise with more than RMB 20 billion in annual sales through an R&D AI rollout. Public details remain anonymized.', href: '/practice/enterprise/', tone: 'cyan' },
      { value: '10+', label: 'talks and workshops', detail: 'More than ten sessions for universities and industry organizations, including SJTU, Beihang and CATARC.', href: '/talks/', tone: 'green' },
      { value: '3', label: 'AI communities operated', detail: 'Three AI communities, with automotive R&D Agent Chinese Community as the main community role.', href: '/links/', tone: 'blue' },
      { value: '2', label: 'ecosystem partner roles', detail: 'Tencent WorkBuddy ecosystem partner and Feishu AI ecosystem partner.', href: '/about/', tone: 'cyan' },
      { value: '29 + 3', label: 'badges and certificates', detail: '29 completion badges and 3 completion certificates across A and OpenAI, with detailed verification kept on the evidence page.', href: '/evidence/', tone: 'orange' },
    ],
    details: [
      { title: '1:1 coaching', lead: 'Help experienced domain experts truly operate AI agents.', bullets: ['Coached more than ten executives across automotive components, appliances and other manufacturing sectors.', 'Moved from task framing and tool setup to an artifact the learner can continue to improve.', 'Only anonymized processes and outcomes are published. Raw chats, client names and internal files stay private.'], href: '/practice/coaching/', linkLabel: 'See the expert coaching case' },
      { title: 'Enterprise AI rollout', lead: 'Put AI into an R&D process instead of stopping at a concept demo.', bullets: ['Coached an enterprise with more than RMB 20 billion in annual sales through an R&D AI rollout.', 'Worked around real tasks, workflow nodes, human review and handover-ready outputs.', 'Public pages keep only anonymized, reviewable process evidence.'], href: '/practice/enterprise/', linkLabel: 'See the enterprise case' },
      { title: 'Training and talks', lead: 'Have learners complete one real action and leave with an artifact.', bullets: ['Delivered more than ten sessions for universities and industry organizations.', 'Topics cover Claude, OpenAI, AI Coding, CAD / CAE, PLM, technical service and enterprise AI change.', 'The new flagship course is AI in Product R&D and Technical Service, delivered over two days.'], href: '/courses/', linkLabel: 'Browse courses and workshops' },
      { title: 'Communities and ecosystem', lead: 'Turn a workshop into continuing peer collaboration.', bullets: ['Manage three AI communities in different directions.', 'Main community role: host of the Automotive R&D Agent Chinese Community.', 'Also work with the Tencent WorkBuddy and Feishu AI ecosystems.'], href: '/links/', linkLabel: 'See communities and public resources' },
      { title: 'Learning and credentials', lead: 'Keep expanding the AI capability map while retaining checkable learning records.', bullets: ['The annual summary records 29 completion badges and 3 completion certificates across A and OpenAI.', 'The evidence page only displays credentials with an available verification link.', 'Credentials describe a learning path. They are not a substitute for enterprise results or commercial qualifications.'], href: '/evidence/', linkLabel: 'See credentials and evidence notes' },
    ],
    galleryAlt: ['Half-day AI motor development workshop', 'AI-era enterprise cost reduction and engineering capability talk'],
  },
};
