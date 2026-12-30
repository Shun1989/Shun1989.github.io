import { SITE } from './site';

// Contact flow (v2.5): the visitor picks a reason, gets a ready-made opening message and sends it by WeChat or email.
export const INTENTS = ['need', 'training', 'consulting', 'coaching', 'speaking', 'link'] as const;
export type Intent = typeof INTENTS[number];
export const isIntent = (value: string | undefined): value is Intent => INTENTS.includes(value as Intent);

export const CONTACT = {
  zh: {
    title: '联系郭玉铜',
    lead: '选好来意，复制开场白发微信，或直接用邮件联系。加一句你想解决的问题就够了。',
    from: '你正在看：',
    intentLabel: '你想聊什么',
    intents: { need: '交流需求', training: '企业内训', consulting: 'AI 落地咨询', coaching: '专家辅导', speaking: '邀请演讲', link: '交换友链' },
    openerLabel: '开场白，可以直接改',
    copyOpener: '复制开场白',
    email: '用这段话发邮件',
    wechatTitle: '加微信沟通最快',
    steps: ['好友验证写', '通过后，把开场白粘贴发给我'],
    copyNote: '复制验证语',
    copyId: '复制微信号',
    personal: '个人微信',
    gzh: '公众号',
    privacy: '请不要发送客户原始资料、产品几何、密码或密钥。',
    page: '我在你的网站上看到《{title}》，',
    site: '',
    note: '{intent}｜来自你的网站',
    subjectSite: '来自网站',
    templates: {
      need: 'Eric 你好，{ctx}我想看看 AI 能不能帮我解决一项重复工作。你建议从哪里开始？',
      training: 'Eric 你好，{ctx}想给团队安排实操培训。能否根据我们的岗位和任务，推荐一份课程大纲？',
      consulting: 'Eric 你好，{ctx}我们想先选一个研发环节做小范围验证。需要准备什么脱敏样例，怎样判断结果可用？',
      coaching: 'Eric 你好，{ctx}我有一套自己常用的工作方法，想请你辅导我把它做成同事也能用的工具。第一步该做什么？',
      speaking: 'Eric 你好，{ctx}想邀请你做一次主题分享，可以先聊聊听众、选题和档期吗？',
      link: 'Eric 你好，想和你交换友链。\n站点名称：\n网址：\n一句话介绍：',
    },
  },
  en: {
    title: 'Contact',
    lead: 'Choose a topic and send the message by WeChat or email. One sentence about your task is enough to start.',
    from: 'You are reading: ',
    intentLabel: 'What would you like to discuss?',
    intents: { need: 'A similar project', training: 'Team training', consulting: 'AI consulting', coaching: 'Expert coaching', speaking: 'Speaking', link: 'Link exchange' },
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
      need: 'Hi Eric, {ctx}I have a recurring task and would like to know whether AI could help. Where should we start?',
      training: 'Hi Eric, {ctx}I would like a workshop for my team. Could you suggest an outline based on our roles and tasks?',
      consulting: 'Hi Eric, {ctx}We would like to try AI on one R&D task. What anonymized sample should we prepare, and how would we evaluate the result?',
      coaching: 'Hi Eric, {ctx}I would like your help turning my method into a tool for colleagues. How could we get started?',
      speaking: 'Hi Eric, {ctx}I would like to invite you to speak. Could we discuss the audience, topic and dates?',
      link: 'Hi Eric, I would like to exchange links.\nSite name:\nURL:\nOne-line description:',
    },
  },
} as const;

// Business requests go to the work address, link exchanges to the personal one.
export const intentEmail = (intent: Intent) => intent === 'link' ? SITE.contacts.personalEmail : SITE.contacts.businessEmail;
