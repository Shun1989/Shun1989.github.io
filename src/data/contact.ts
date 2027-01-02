import { SITE } from './site';

// Contact flow (v4.2): the visitor picks a reason, gets a ready-made opening message and sends it by WeChat or email.
export const INTENTS = ['coaching', 'community', 'consulting', 'training', 'speaking', 'need', 'link'] as const;
export type Intent = typeof INTENTS[number];
export const isIntent = (value: string | undefined): value is Intent => INTENTS.includes(value as Intent);

export const CONTACT = {
  zh: {
    title: '联系郭玉铜',
    lead: '选好来意，复制开场白加微信发我，或直接发邮件。写清你想解决的一件事就够了。',
    from: '你正在看：',
    intentLabel: '你想聊什么',
    intents: {
      coaching: '1 对 1 辅导',
      community: '加入社群与资料',
      consulting: '企业 AI 试点',
      training: '企业内训与实战课',
      speaking: '邀请演讲',
      need: '其他交流',
      link: '交换友链',
    },
    openerLabel: '开场白，可以直接改',
    copyOpener: '复制开场白',
    email: '用这段话发邮件',
    wechatTitle: '加微信沟通最快',
    steps: ['好友验证写', '通过后，把开场白粘贴发给我'],
    copyNote: '复制验证语',
    copyId: '复制微信号',
    personal: '个人微信',
    gzh: '公众号',
    privacy: '初次联系请勿发送客户原始资料、产品几何、账号密码或密钥。',
    page: '我在你的网站上看到《{title}》，',
    site: '',
    note: '{intent}｜来自你的网站',
    subjectSite: '来自网站',
    templates: {
      coaching: 'Eric 你好，{ctx}我在行业里有自己的核心业务方法，想预约 1 对 1 辅导，把它做成自己和团队都能复用的 AI 工具。第一步建议怎么开始？',
      community: 'Eric 你好，{ctx}看到你是汽研 Agent 中文社区主理人，想加入你的 AI 实战社群，顺便交流一下日常业务里的 AI 应用。',
      consulting: 'Eric 你好，{ctx}我们想先挑一个重复、可验收的研发或业务环节做小范围 AI 试点。需要准备什么脱敏样例，怎样约定验收标准？',
      training: 'Eric 你好，{ctx}想给团队安排一次实战内训（如 2 天企业实战课或管理层工作坊）。能否结合我们的岗位和任务推荐一份大纲？',
      speaking: 'Eric 你好，{ctx}我们在筹备一场面向制造业或研发人群的活动，想邀请你做带现场演示的主题分享，方便聊聊选题和档期吗？',
      need: 'Eric 你好，{ctx}我手头有一项反复耗时的工作，想看看 AI 能不能帮上忙。你建议从哪里切入？',
      link: 'Eric 你好，想和你交换友链。\n站点名称：\n网址：\n一句话介绍：',
    },
  },
  en: {
    title: 'Get in touch',
    lead: 'Choose a topic, copy the opening message for WeChat, or send it by email. One sentence about your task is enough.',
    from: 'You are reading: ',
    intentLabel: 'What would you like to discuss?',
    intents: {
      coaching: '1:1 coaching',
      community: 'Community & pack',
      consulting: 'Enterprise AI pilot',
      training: 'Workshops & training',
      speaking: 'Speaking',
      need: 'General inquiry',
      link: 'Link exchange',
    },
    openerLabel: 'Opening message (edit freely)',
    copyOpener: 'Copy message',
    email: 'Send as email',
    wechatTitle: 'WeChat is the fastest way to reach me',
    steps: ['In the friend request, write', 'Once accepted, paste the opening message'],
    copyNote: 'Copy request note',
    copyId: 'Copy WeChat ID',
    personal: 'Personal WeChat',
    gzh: 'Official Account',
    privacy: 'Please do not send client files, product geometry, passwords or keys.',
    page: 'I read “{title}” on your site. ',
    site: '',
    note: '{intent} · from your website',
    subjectSite: 'From your website',
    templates: {
      coaching: 'Hi Eric, {ctx}I want to turn a domain method I rely on into a reusable AI tool through 1:1 coaching. What should we look at first?',
      community: 'Hi Eric, {ctx}I would like to join your Automotive R&D Agent community and exchange practical AI workflows.',
      consulting: 'Hi Eric, {ctx}we want to run a small, verifiable AI pilot on one R&D or business task. What anonymized sample and pass rule should we prepare?',
      training: 'Hi Eric, {ctx}we are planning a hands-on workshop (such as the 2-day enterprise course or executive session). Could you suggest an outline for our team?',
      speaking: 'Hi Eric, {ctx}I would like to invite you to speak with a live R&D demo. Could we discuss the audience, topic and dates?',
      need: 'Hi Eric, {ctx}I have a recurring task and would like to check whether AI can help. Where would you start?',
      link: 'Hi Eric, I would like to exchange links.\nSite name:\nURL:\nOne-line description:',
    },
  },
} as const;

// Business requests go to the work address, link exchanges and community messages to the personal one when appropriate.
export const intentEmail = (intent: Intent) => (intent === 'link' || intent === 'community') ? SITE.contacts.personalEmail : SITE.contacts.businessEmail;
