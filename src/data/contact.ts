import { SITE } from './site';

// Contact flow (v2.5): the visitor picks a reason, gets a ready-made opening message and sends it by WeChat or email.
export const INTENTS = ['need', 'training', 'consulting', 'speaking', 'link'] as const;
export type Intent = typeof INTENTS[number];
export const isIntent = (value: string | undefined): value is Intent => INTENTS.includes(value as Intent);

export const CONTACT = {
  zh: {
    title: '联系郭玉铜',
    lead: '选一个来意，开场白已经写好。补全冒号后面的内容，复制后发微信，或者直接发邮件。',
    from: '你正在看：',
    intentLabel: '你想聊什么',
    intents: { need: '交流需求', training: '企业内训', consulting: '流程咨询', speaking: '邀请演讲', link: '交换友链' },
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
    site: '我在你的网站上看到你的研发 AI 实践，',
    note: '{intent}｜来自你的网站',
    subjectSite: '来自网站',
    templates: {
      need: 'Eric 你好，{ctx}想聊聊类似的需求。\n我们的团队和产品：\n想先解决的问题：\n希望交付的结果和时间：',
      training: 'Eric 你好，{ctx}想请你给我们团队做一次专题培训。\n听众与岗位：\n人数：\n希望课后能独立完成的任务：\n希望的时间和形式（线上或线下，城市）：',
      consulting: 'Eric 你好，{ctx}想请你看看我们的一个研发流程。\n现在卡在哪一步：\n这项工作谁在做、多久做一次：\n希望交付的结果：\n期望的时间：',
      speaking: 'Eric 你好，{ctx}想邀请你做一次分享。\n活动名称和主办方：\n时间、城市和形式（线上或线下）：\n听众是谁，大约多少人：\n希望的主题和时长：',
      link: 'Eric 你好，想和你交换友链。\n站点名称：\n网址：\n一句话介绍：',
    },
  },
  en: {
    title: 'Contact',
    lead: 'Pick a reason and the opening message is written for you. Fill in the blanks, then copy it into WeChat or send it by email.',
    from: 'You are reading: ',
    intentLabel: 'What would you like to discuss?',
    intents: { need: 'A similar project', training: 'Team training', consulting: 'Workflow review', speaking: 'Speaking', link: 'Link exchange' },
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
    site: 'I came across your work on AI in engineering. ',
    note: '{intent} · from your website',
    subjectSite: 'From your website',
    templates: {
      need: 'Hi Eric, {ctx}I would like to discuss something similar.\nOur team and product:\nThe problem to solve first:\nThe result we need, and by when:',
      training: 'Hi Eric, {ctx}we would like a workshop for our team.\nTeam and roles (for example motor design, structures, testing):\nNumber of people:\nWhat participants should be able to do afterwards:\nPreferred dates and format (online or on site, city):',
      consulting: 'Hi Eric, {ctx}could you look at one of our R&D workflows?\nWhere the work slows down:\nWho does this work, and how often:\nThe result we need:\nTimeline:',
      speaking: 'Hi Eric, {ctx}we would like to invite you to speak.\nEvent and organizer:\nDate, city and format (online or on site):\nAudience and expected size:\nPreferred topic and length:',
      link: 'Hi Eric, I would like to exchange links.\nSite name:\nURL:\nOne-line description:',
    },
  },
} as const;

// Business requests go to the work address, link exchanges to the personal one.
export const intentEmail = (intent: Intent) => intent === 'link' ? SITE.contacts.personalEmail : SITE.contacts.businessEmail;
