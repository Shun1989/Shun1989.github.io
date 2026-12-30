export const films = [
  {
    slug: 'jiyan-workbench',
    duration: '04:01',
    zh: {
      name: '机研工作台',
      title: '孔距改了，安装板还装得下吗？',
      summary: '输入设计要求，工作台追问缺失的孔距，拦下越界方案。工程师确认后，生成可编辑的三维模型。',
      contact: '聊聊设计自动化',
      chapters: ['补齐尺寸', '找出越界的 0.5 mm', '生成候选模型', '核对图纸版本'],
    },
    en: {
      name: 'Jiyan Workbench',
      title: 'Will the new hole pattern fit?',
      summary: 'Start with a design request. The workbench asks for missing dimensions, flags a clash and builds an editable CAD model after an engineer confirms the revision.',
      contact: 'Discuss CAD automation',
      chapters: ['Missing dimensions', 'The extra 0.5 mm', 'Build a candidate', 'Check revisions'],
    },
    seconds: [56, 89, 117, 162],
  },
  {
    slug: 'autoacoustics-pro',
    duration: '02:50',
    zh: {
      name: 'AutoAcoustics Pro',
      title: '平均声级相近，为什么听起来差这么多？',
      summary: '分段看数据、记听感。即使新旧录音重名，工具也能拦下错配的评分。',
      contact: '聊聊声学测试',
      chapters: ['对比两段声音', '分段分析', '人工听感评分', '拦截录音错配'],
    },
    en: {
      name: 'AutoAcoustics Pro',
      title: 'Similar levels. Why do they sound so different?',
      summary: 'Compare startup, steady running and braking. Record human listening scores and see how the tool stops a new recording from inheriting old scores.',
      contact: 'Discuss acoustic testing',
      chapters: ['Listen to A and B', 'Split the cycle', 'Human scoring', 'Detect a mismatch'],
    },
    seconds: [3, 29, 57, 82],
  },
] as const;

export const filmMedia = (slug: string) => ({
  video: '/videos/' + slug + '.mp4',
  poster: '/images/' + slug + '.webp',
});
export const timecode = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
