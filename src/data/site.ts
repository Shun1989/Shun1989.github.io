import profile from './profile.json';

const focus = {
  zh: profile.zh.fields.slice(0, -1).join('、') + '和' + profile.zh.fields.at(-1),
  en: new Intl.ListFormat('en', { type: 'conjunction' }).format(profile.en.fields.map(field => field.toLowerCase())),
};
const experience = {
  zh: profile.years + ' 年以上汽车零部件研发经验',
  en: profile.years + '+ years in automotive component R&D',
};

const positions = {
  zh: [profile.zh.position, profile.zh.mentor].join(' · '),
  en: [profile.en.position, profile.en.mentor].join(' · '),
};

export const SITE = {
  profile, experience, focus, positions,
  name: 'Eric的数字花园',
  nameEn: "ERIC'S DIGITAL GARDEN",
  shortBrand: { zh: 'Eric的数字花园', en: "Eric’s Digital Garden" },
  brandSub: { zh: '郭玉铜 · 研发 AI 实践档案', en: 'GUO YUTONG · ENGINEERING AI' },
  subtitle: { zh: profile.zh.role, en: profile.en.role },
  person: '郭玉铜（Eric）',
  personShort: { zh: '郭玉铜', en: 'Guo Yutong (Eric)' },
  url: 'https://shun1989.github.io',
  description: {
    zh: '郭玉铜（Eric），' + profile.zh.position + '，' + profile.zh.mentor + '，' + profile.zh.community + '。' + profile.zh.role + '，拥有 ' + experience.zh + '，专注' + focus.zh + '。提供制造业 AI 落地咨询、管理层实战课、研发团队内训、业务专家一对一辅导和主题演讲。',
    en: 'Eric Guo · ' + positions.en + '. ' + profile.en.community + '. ' + profile.en.role + ' with ' + experience.en + '. Manufacturing AI consulting, executive workshops, R&D training, 1:1 coaching and talks.',
  },
  snapshotDate: '2026-12-27',
  snapshot: [
    { value: '14', label: '个原创仓库', labelEn: 'original repos' },
    { value: '8', label: '本开源橙皮书', labelEn: 'open Orange Books' },
    { value: '3', label: '座独立站', labelEn: 'independent sites' },
    { value: '47', label: '页快照口径', labelEn: 'page snapshot' },
  ],
  snapshotSource: { zh: 'GitHub API users/Shun1989 与本地资产盘点', en: 'GitHub API (users/Shun1989) and local inventory' },
  contacts: {
    wechatId: '562642125',
    businessEmail: 'eric8947@agent.qq.com',
    personalEmail: 'guoyutong1989@gmail.com',
    github: 'https://github.com/Shun1989',
    x: 'https://x.com/Eric_201505',
    gzh: 'Eric的数字花园',
  },
  friends: [
    {
      name: '鸿渐Space',
      url: 'https://www.sunzhizhi.cn/',
      desc: '分享 AI 学习与创作经验，涵盖实战教程、竞赛和多智能体研究。',
      descEn: 'AI tutorials, creative projects, competitions and research on multi-agent systems.',
    },
    {
      name: '鸿枫 hongmaple',
      url: 'https://scale-os.hongmaple.top',
      desc: 'SCALE OS 与 Memloom 作者，分享 AI 工程实践、记忆系统和开源作品。',
      descEn: 'Creator of SCALE OS and Memloom. Explore AI engineering, memory systems and open-source projects.',
    },
    {
      name: '小山学堂',
      url: 'https://xueai.miyang.cn/slides/home.html',
      desc: '从大模型基础学到 AI 产品设计，跟着课程做情境练习，随课提问。',
      descEn: 'Xiaoshan Academy offers Chinese-language lessons on AI fundamentals and product design, with guided practice and in-lesson Q&A.',
    },
  ],
  links: [
    { name: '随机转盘', nameEn: 'Spin Wheel', url: 'https://qiyanagent.org.cn', desc: '一个随手能做决定的网页小工具。', descEn: 'A lightweight decision wheel for everyday choices.' },
    { name: 'AI 工具导航', nameEn: 'AI Tools Directory', url: 'https://qiyanagent.cn', desc: '按用途整理的 AI 工具与资源索引。', descEn: 'A curated index of AI tools organized by task.' },
    { name: '汽研 Agent 社区', nameEn: 'AutoDevAI Community', url: 'https://autodevai.cn', desc: '面向汽车研发人员的 AI 应用交流站。', descEn: 'A community for engineers applying AI in automotive R&D.' },
  ],
  annualReport: { zh: '/annual-2026/', en: '/en/annual-2026/' },
  videos: [
    {
      title: 'SOLIDWORKS 实操 · 从需求到可编辑的安装板',
      titleEn: 'Model a mounting plate in SOLIDWORKS',
      src: '/videos/solidworks-compilation.mp4',
      poster: '/images/video-solidworks.jpg',
      desc: '195 秒。演示通用安装板的参数化建模与关联出图，再切换到独立试件演示有限元分析。',
      descEn: '195 seconds. Parametric modeling and drawings for a sample mounting plate, followed by a separate finite element example.',
    },
    {
      title: '汽车零部件研发工作台演示',
      titleEn: 'Automotive R&D workbench demo',
      src: '/videos/workbench-launch-720p.mp4',
      poster: '/images/video-workbench.jpg',
      desc: '56 秒，720p 含音轨。从需求输入一路走到 3D 建模、2D 出图与 CAE 检查的通用流程。',
      descEn: '56 seconds, 720p with audio. The generic chain from requirements to 3D, 2D drawings and CAE checks.',
    },
  ],
  nav: [
    { label: '咨询与培训', labelEn: 'Services', href: '/#services' },
    { label: '互动作品', labelEn: 'Demos', href: '/#films' },
    { label: '落地案例', labelEn: 'Cases', href: '/works/' },
    { label: '课程', labelEn: 'Courses', href: '/courses/' },
    { label: '2026 AI 总结', labelEn: '2026 AI report', href: '/annual-2026/' },
    { label: '演讲', labelEn: 'Talks', href: '/talks/' },
    { label: '实验室', labelEn: 'Lab', href: '/lab/' },
    { label: '关于我', labelEn: 'About', href: '/about/' },
    { label: '文章', labelEn: 'Articles', href: '/articles/' },
    { label: '手册', labelEn: 'Books', href: '/books/' },
    { label: '项目', labelEn: 'Projects', href: '/projects/' },
    { label: '资料下载', labelEn: 'Resources', href: '/links/' },
  ],
  evidenceUrl: 'https://live.photoplus.cn/live/pc/19093113/',
  freeResources: [
    {
      label: 'FREE / 001',
      title: 'Eric的AI实战',
      titleEn: "Eric's AI in Practice",
      desc: '公开免费分享的 AI 实战资料，网盘链接加提取码直接领取，不用加好友也不用留言。',
      descEn: 'A free, openly shared collection of practical AI material. Grab it from the link with the extraction code, no contact request needed.',
      url: 'https://pan.baidu.com/s/1F00dp7IafkVdTfr20_RYJA?pwd=82ga',
      code: '82ga',
      host: '百度网盘',
      hostEn: 'Baidu Netdisk',
    },
  ],
} as const;
