import { SITE } from './site';

const repos = SITE.snapshot[0].value;
const books = SITE.snapshot[1].value;
const zhIntro = '郭玉铜（Eric），' + SITE.profile.zh.position + '，' + SITE.profile.zh.mentor + '，' + SITE.profile.zh.community + '。他是' + SITE.profile.zh.role + '，拥有 ' + SITE.experience.zh + '，专注' + SITE.focus.zh + '。';
const enIntro = 'Eric Guo is an enterprise R&D AI lead, an enterprise mentor for MEM graduate students at Shanghai Jiao Tong University, and the host of the Automotive R&D Agent Chinese Community. He has ' + SITE.experience.en + ' and specializes in ' + SITE.focus.en + '. ';

export const SPEAKER = {
  zh: {
    eyebrow: 'FOR ORGANIZERS · 主办方资料包',
    title: '邀请我演讲，主办方要的材料都在这里',
    lead: '讲师名片、头衔、两种长度的简介、照片和可讲主题，复制或下载就能用。确定意向后，邀约开场白也已经写好。',
    cardAlt: '郭玉铜的讲师名片，含照片、头衔、专业方向、可讲主题和微信二维码',
    saveCard: '保存讲师名片',
    savePhoto: '下载讲师照片',
    invite: '邀请演讲',
    copy: '复制',
    items: [
      ['头衔', SITE.positions.zh + ' · ' + SITE.profile.zh.community],
      ['短版简介', zhIntro + '他讲授执行器、电机、NVH 与 AI 智能体实操，帮助团队把设计经验转化为可验证的 AI 工作流程。'],
      ['长版简介', zhIntro
        + '他带队把微电机平台从立项做到量产，也讲授 Claude Cowork、AI 编程与智能体协作。'
        + '2026 年 12 月，他在深圳第四届研发降本峰会现场演示了从需求文档到 3D 建模、2D 出图和 CAE 检查的研发工作台。'
        + '他在上海交通大学讲授《人人用 AI，人人会 AI》实操课，为汽车零部件企业做研发 AI 内训和落地辅导，'
        + '并维护 ' + repos + ' 个原创开源仓库和 ' + books + ' 本开源橙皮书。'],
    ],
    topicsH: '可讲主题举例',
    topics: [
      ['汽车智能执行器与电机研发', '从传动比、行程到换向与间隙，可分两门专业课讲授。'],
      ['电动传动声学与 NVH', '用两档转速找出异常峰，演示如何排除误判。'],
      ['Claude Cowork 与 AI 智能体', '从一包资料做到能上台讲的演示文稿，也可讲工具选型、权限与成本。'],
      ['AI 编程与研发工作台', '串联需求、建模、工程图与试验复核，可带现场演示。'],
      ['人人用 AI，人人会 AI', '上海交通大学课堂主题，适合非技术背景的听众。'],
    ],
    formats: '形式可以是主题演讲、现场演示或企业内训，线上线下都可以。',
  },
  en: {
    eyebrow: 'FOR ORGANIZERS',
    title: 'Everything an event organizer needs to invite me',
    lead: 'A speaker card, title line, two bios, a photo and talk topics, ready to copy or download. When you are ready to invite me, the opening message is already written.',
    cardAlt: 'Speaker card for Eric Guo with photo, title, fields, talk topics and WeChat QR code',
    saveCard: 'Save speaker card',
    savePhoto: 'Download photo',
    invite: 'Invite me to speak',
    copy: 'Copy',
    items: [
      ['Title line', SITE.positions.en + ' · ' + SITE.profile.en.community],
      ['Short bio', enIntro + 'He teaches actuator design, motors, NVH and AI agents, helping teams turn engineering judgment into repeatable checks.'],
      ['Long bio', enIntro
        + 'He has led a micro-motor platform from concept to production and teaches Claude Cowork, AI coding and agent workflows. '
        + 'In December 2026, at the 4th R&D Cost-Reduction Summit in Shenzhen, he demonstrated a live R&D workbench '
        + 'that runs from a requirements document to 3D models, 2D drawings and CAE checks. '
        + 'He teaches the hands-on course “AI for Everyone” at Shanghai Jiao Tong University, '
        + 'provides R&D AI training and coaching for automotive suppliers, and maintains '
        + repos + ' original open-source repositories and ' + books + ' open Orange Books.'],
    ],
    topicsH: 'Sample topics',
    topics: [
      ['Smart actuators and motor development', 'Gear ratios, travel, commutation and clearances, also offered as separate courses.'],
      ['Electric drivetrain acoustics and NVH', 'Investigate a peak at two speeds and rule out a false diagnosis.'],
      ['Claude Cowork and AI agents', 'Turn a folder of files into a presentation, or explore tool selection, permissions and costs.'],
      ['AI coding and the R&D workbench', 'A live demo from requirements to CAD, drawings and test review.'],
      ['AI for Everyone', 'A Shanghai Jiao Tong University topic for non-technical audiences.'],
    ],
    formats: 'Keynote, live demo or team training, online or on site. Talks so far have been given in Chinese.',
  },
} as const;
