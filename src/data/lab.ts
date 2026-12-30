import { ACTUATOR, STRUT, crossingRpm, evaluateTrain } from '../lib/engineering';
import profile from './profile.json';
import type { Lang } from '../lib/url';

const train = evaluateTrain(ACTUATOR.released);
const n = (value: number, digits = 1) => value.toFixed(digits);

export const LAB_PAGES = [
  {
    slug: 'gear-train',
    zh: {
      area: '传动机构',
      title: '齿轮参数与图纸联动',
      lead: '改一个齿数，看传动比、扭矩、壳体孔距、软件标定和噪声频率怎样一起变化。',
      short: '改齿数、换模数，检查五级传动链和下游图纸、软件是否同步。',
    },
    en: {
      area: 'Power transmission',
      title: 'Gear parameters and drawing links',
      lead: 'Change one tooth count and watch the ratio, torque, housing bores, software calibration and noise frequencies change with it.',
      short: 'Edit teeth and modules, then check whether drawings and software still match the five-stage train.',
    },
  },
  {
    slug: 'nvh-spectrum',
    zh: {
      area: '电动传动声学',
      title: 'NVH 频谱异常峰复核',
      lead: '调整电机转速，分清哪些峰随转速移动、哪个峰原地不动，再看 AI 的初判错在哪里。',
      short: '用两档转速和坎贝尔图，分辨啮合阶次和结构共振。',
    },
    en: {
      area: 'Electric drivetrain acoustics',
      title: 'NVH spectrum peak review',
      lead: 'Change the motor speed, separate the peaks that move from the one that stays put, and see where the AI’s first guess went wrong.',
      short: 'Use two speeds and a Campbell diagram to separate gear-mesh orders from a structural resonance.',
    },
  },
  {
    slug: 'traceability',
    zh: {
      area: '智能执行器',
      title: '需求、参数与试验异常追溯',
      lead: '选一个试验问题，沿着需求、设计参数和图纸版本一路追到断点。',
      short: '从试验现象追到需求、计算书、BOM 和软件标定，找出真正的断点。',
    },
    en: {
      area: 'Smart actuators',
      title: 'Tracing test failures to requirements',
      lead: 'Pick a test failure and follow it through requirements, design parameters and drawing revisions until you find the broken link.',
      short: 'Follow a test result back through requirements, calculations, BOMs and software calibration.',
    },
  },
] as const;

export type LabSlug = typeof LAB_PAGES[number]['slug'];

export const HERO = {
  zh: {
    title: ['懂汽车零部件研发，', '也能把工程经验教给 AI。'],
    intro: '我有 ' + profile.years + ' 年以上汽车零部件研发经验。齿轮多一齿，哪些图纸、标定和试验要跟着变？我教 AI 逐项排查，也带团队找出它漏掉的细节。',
    views: { assembly: '整机', exploded: '爆炸图' },
    lab: '进入工程实验室',
    legend: '选择产品模型',
    paramsTitle: '模型参数',
    detailsTitle: '我会复核的 6 个细节',
    caption: '图像来自 SOLIDWORKS 装配模型。几何检查与计算结果不代表样件实测性能。工程实验室采用独立的教学参数。',
  },
  en: {
    title: ['I build automotive parts.', 'I teach AI how to help.'],
    intro: 'I draw on ' + profile.years + '+ years in automotive R&D to show AI how a gear change affects drawings, calibration and tests. I also teach teams how to catch what AI missed. Explore three assemblies I built with AI.',
    views: { assembly: 'Assembled', exploded: 'Exploded' },
    lab: 'Open the engineering lab',
    legend: 'Choose a product model',
    paramsTitle: 'Model data',
    detailsTitle: 'Six details I check',
    caption: 'Rendered from SOLIDWORKS assemblies. Geometry checks and calculations do not establish prototype performance. Lab exercises use separate teaching examples.',
  },
};

export const PRODUCTS = [
  {
    id: 'actuator',
    labs: ['gear-train', 'traceability'] as LabSlug[],
    zh: {
      tab: '五级执行器',
      title: '五级齿轮传动智能执行器',
      summary: '电机小齿轮带动四只双联齿轮，最后从花键输出。切到爆炸图，看清上盖、轴销和齿轮之间的关系。合上盖，齿轮还能自由转动吗？',
      views: { assembly: '五级执行器整机，含上盖、花键输出口和接插件', exploded: '五级执行器爆炸图，展示壳体、轴销、电机、双联齿轮、控制板与上盖' },
      review: '我让 AI 按齿数逐级复算，再把每根轴的位置和壳体上的支承孔一一对上。',
      params: [['外啮合', '5 级'], ['双联齿轮', '4 件'], ['标称速比', '336 ∶ 1'], ['按齿数复算', '336.14 ∶ 1']],
      details: [
        ['从小齿轮开始数', '第一级是 14 齿带动 39 齿。先认清主动轮和从动轮，避免把减速比算反。'],
        ['同轴的两片齿轮转速相同', '双联轮的大齿轮接收上一级动力，小齿轮驱动下一级。两片之间不能再乘一次速比。'],
        ['标称值和计算值分开用', '五级齿数比连乘得到约 336.14。计算输出角度时保留完整精度，最后再取整显示。'],
        ['别漏掉旋转方向', '沿同一观察方向，每次外啮合都会反转。经过五级，输出轮与输入轮反向。'],
        ['让孔位跟着齿轮走', '改动齿数后，我会复核相邻轴的中心距，再看下壳体、上盖和轴销能否对齐。'],
        ['合盖后再看一遍', '检查齿轮端面与上盖的间隙、输出花键周围的密封空间，以及控制板与轴销是否相碰。'],
      ],
    },
    en: {
      tab: 'Actuator',
      title: 'Five-stage smart actuator',
      summary: 'The motor pinion drives four compound gears and a splined output. The exploded view shows how the cover, pins and gears fit together. Will the gears turn freely with the cover fitted?',
      views: { assembly: 'the assembled five-stage actuator with its cover, splined output and connector', exploded: 'the exploded actuator with housing, pins, motor, compound gears, circuit board and cover' },
      review: 'I ask AI to recalculate each ratio from the tooth counts, then match every shaft to its housing bore.',
      params: [['External meshes', '5'], ['Compound gears', '4'], ['Nominal ratio', '336 ∶ 1'], ['Tooth-count ratio', '336.14 ∶ 1']],
      details: [
        ['Start at the pinion', 'A 14-tooth pinion drives a 39-tooth gear. Identifying the driver first keeps the ratio the right way round.'],
        ['Two gears, one speed', 'The large wheel receives torque and the smaller pinion drives the next stage. They share a shaft, so there is no extra ratio between them.'],
        ['Keep precision until the end', 'The five ratios multiply to about 336.14. I retain the full value for angle calculations and round only for display.'],
        ['Check the direction', 'Each external mesh reverses rotation. Viewed from the same side, the fifth wheel turns opposite the input.'],
        ['Move the bores with the gears', 'After a tooth change, I recheck shaft spacing and alignment with the base, cover and pins.'],
        ['Refit the cover', 'I check end clearance, seal space around the spline and any contact between pins and the circuit board.'],
      ],
    },
  },
  {
    id: 'strut',
    labs: ['nvh-spectrum'] as LabSlug[],
    zh: {
      tab: '尾门撑杆',
      title: '电动尾门撑杆',
      summary: '看起来只是一根黑色套管。展开装配图，里面有 219 个零件实例。要让撑杆伸出 132 mm，电机需要转 352 圈。',
      views: { assembly: '尾门撑杆整机，展示缩回状态和两端球头', exploded: '尾门撑杆爆炸图，展示电机、减速机构、丝杠、弹簧和套管' },
      review: '我让 AI 把行程换算成各级转数，再在缩回、中位、伸出三个位置复核装配。',
      params: [['有效行程', '132 mm'], ['丝杠导程', '6 mm'], ['两级行星减速', '4 × 4'], ['球心距', '355–487 mm']],
      details: [
        ['先核算丝杠转数', '丝杠每转推进 6 mm，走完 132 mm 需要 22 圈。'],
        ['再反推电机转数', '从丝杠往回算，中间级转 88 圈，电枢转 352 圈。实际开门时间还取决于供电和负载。'],
        ['中间位置也要检查', '在 0、66、132 mm 三个位置，两端球心距应分别为 355、421、487 mm。'],
        ['219 个实例，逐一检查', '三个位置的名义模型均未检出实体干涉。连续运动时的变形和公差仍要单独验证。'],
        ['弹簧只算一根', '同一根助力簧在三个位置有三种长度。生成采购清单时，要把它们识别为同一件。'],
        ['戴着手套也能分清两端', '车身端球窝设计一个浅点，尾门端两个。装配人员能否盲摸辨向，还要用实物试。'],
      ],
    },
    en: {
      tab: 'Strut',
      title: 'Power tailgate strut',
      summary: 'The black tube hides 219 component instances. Open the exploded view to see how 352 motor turns become 132 mm of travel.',
      views: { assembly: 'the retracted strut and its two end joints', exploded: 'the exploded strut with motor, planetary drive, lead screw, spring and tubes' },
      review: 'AI converts travel into revolutions. I check the assembly at full retraction, mid-stroke and full extension.',
      params: [['Stroke', '132 mm'], ['Screw lead', '6 mm'], ['Planetary stages', '4 × 4'], ['Joint spacing', '355–487 mm']],
      details: [
        ['Start at the screw', 'At 6 mm per turn, 132 mm of travel takes 22 turns.'],
        ['Work back to the motor', 'The intermediate stage turns 88 times and the armature 352 times. Opening time still depends on supply voltage and load.'],
        ['Check mid-stroke too', 'At 0, 66 and 132 mm of travel the ball centers should be 355, 421 and 487 mm apart.'],
        ['Check 219 instances', 'The nominal solids showed no interference at those three positions. Motion, deflection and tolerances need separate checks.'],
        ['Count the spring once', 'Three spring lengths represent the same part in three positions. The purchasing list should contain just one spring.'],
        ['Tell the ends apart by touch', 'One dimple marks the body socket and two mark the gate socket. A gloved assembly trial will show whether they are easy to feel.'],
      ],
    },
  },
  {
    id: 'motor',
    labs: ['nvh-spectrum'] as LabSlug[],
    zh: {
      tab: '永磁电机',
      title: '撑杆用直流永磁电机',
      summary: '绕组最靠近前盖的地方，计算净距只有 0.222 mm。铜线外还有一层漆，少算这层厚度，就会高估转动空间。',
      views: { assembly: '撑杆用直流永磁电机整机，展示输出轴、机壳和测速板', exploded: '直流永磁电机爆炸图，展示端盖、转轴、电枢绕组、磁瓦、机壳和测速板' },
      review: '我让 AI 按带漆线径计算一整圈的间隙，再沿着每根绕组核对起头和末头。',
      params: [['电枢绕组', '3 组 × 80 匝'], ['换向铜片', '3 片'], ['铁芯叠厚', '17.50 mm'], ['径向气隙', '0.450 mm']],
      details: [
        ['铜径和外径差了 0.03 mm', '算电阻用 0.22 mm 的铜芯直径，建模检查空间用 0.25 mm 的含漆外径。'],
        ['50 张冲片叠多高', '每张厚 0.35 mm，名义叠厚 17.50 mm。端部绕组还需要额外空间。'],
        ['把三组线接到正确的铜片', '按绕线方向，三组接线依次为 K1 → K3、K2 → K1、K3 → K2。接完逐片核对通断。'],
        ['电刷和磁瓦相差多少', '两块磁瓦的中心在 0° 和 180°，电刷轴线在 90° 和 270°。负载下的换向表现要靠样件验证。'],
        ['片间电阻怎么量', '20 °C 下单齿绕组理论值约 1.98 Ω，片间约 1.32 Ω。测整机端子还会包含电刷接触和接线电阻。'],
        ['把转子转满一圈', '按导线包络采样，前盖最近处剩 0.222 mm。首件还要检查浸漆堆积、装配偏差和导线位移。'],
      ],
    },
    en: {
      tab: 'Motor',
      title: 'Permanent-magnet DC strut motor',
      summary: 'The calculated winding clearance at the front cover is just 0.222 mm. Omitting the enamel would overestimate the room available to the spinning rotor.',
      views: { assembly: 'the assembled DC motor with shaft, housing and sensor board', exploded: 'the exploded motor with end plates, shaft, armature windings, magnets, housing and sensor board' },
      review: 'AI calculates clearance through a full revolution using the insulated wire diameter. I trace both ends of each coil.',
      params: [['Coils', '3 × 80 turns'], ['Segments', '3'], ['Stack length', '17.50 mm'], ['Radial air gap', '0.450 mm']],
      details: [
        ['A 0.03 mm difference', 'I use the 0.22 mm copper diameter for resistance and the 0.25 mm insulated diameter for fit.'],
        ['Stack 50 laminations', 'Each sheet is 0.35 mm thick. The nominal stack is 17.50 mm long, with extra space needed for the end turns.'],
        ['Trace the connections', 'The three coils run K1 → K3, K2 → K1 and K3 → K2. Check continuity across the segments after joining.'],
        ['Locate the brushes', 'The magnet centers sit at 0° and 180°, the brushes at 90° and 270°. Loaded commutation needs a prototype test.'],
        ['Measure between segments', 'At 20 °C the estimates are 1.98 Ω per coil and 1.32 Ω between segments. Terminal readings also include leads and brush contacts.'],
        ['Sweep a full revolution', 'The sampled wire envelope leaves 0.222 mm at the front cover. I would check varnish buildup, assembly variation and wire movement on the first part.'],
      ],
    },
  },
] as const;

export const TEAM = {
  zh: {
    title: '过去 7 个岗位协作，现在一个人带着 AI 走完',
    lead: 'AI 能起草计算、代码和文档。产品能不能交付，取决于每个复核点有没有人守住。',
    head: ['工作', '过去由谁负责', 'AI 先做', '工程师必须复核'],
    rows: [
      ['需求与系统', '系统工程师', '把客户需求拆成可测条目，列出 9 到 16 V、−40 到 85 °C 工况', '每条需求是否都有试验用例', 'traceability'],
      ['传动设计', '传动工程师', '计算五级齿比、中心距和齿根应力初值', '小齿数变位、壳体孔距、侧隙', 'gear-train'],
      ['电机匹配', '电机工程师', '由负载反推转速、扭矩和堵转电流', '9 V 低温起动余量、铁氧体退磁', ''],
      ['软件与电控', '软件工程师', '编写霍尔计数、防夹和终点识别代码', '齿比变更后的计数标定、纹波漏计', 'gear-train'],
      ['NVH', 'NVH 工程师', '标出频谱峰值，生成阶次表', '峰值是否随转速移动，是否撞上结构共振', 'nvh-spectrum'],
      ['试验验证', '试验与质量工程师', '起草 DVP、DFMEA 和 8D 报告', '试验件版本与图纸、BOM 是否一致', 'traceability'],
      ['图纸与变更', '设计工程师', '建模、出图，生成 BOM 和变更单', '模型、图纸、软件参数是否为同一版本', 'drawing'],
    ],
    try: '去练习',
  },
  en: {
    title: 'Seven roles used to share this work. Now one engineer covers it with AI',
    lead: 'AI can draft calculations, code and documents. Whether the product ships depends on someone holding every review point.',
    head: ['Work', 'Who used to own it', 'What AI drafts', 'What the engineer must check'],
    rows: [
      ['Requirements', 'Systems engineer', 'Splits customer needs into testable items covering 9 to 16 V and −40 to 85 °C', 'Every requirement has a test case', 'traceability'],
      ['Gear train', 'Transmission engineer', 'Ratios, center distances and first root-stress estimates for five stages', 'Profile shift on small pinions, housing bores, backlash', 'gear-train'],
      ['Motor sizing', 'Motor engineer', 'Speed, torque and stall current worked back from the load', 'Cold start margin at 9 V, ferrite demagnetization', ''],
      ['Software and controls', 'Software engineer', 'Hall counting, pinch protection and end-stop detection code', 'Count calibration after a ratio change, missed ripple counts', 'gear-train'],
      ['NVH', 'NVH engineer', 'Labels spectrum peaks and builds an order table', 'Whether peaks move with speed or hit a structural resonance', 'nvh-spectrum'],
      ['Validation', 'Test and quality engineer', 'Drafts the DVP, DFMEA and 8D reports', 'Test samples match the drawing and BOM revision', 'traceability'],
      ['Drawings and changes', 'Design engineer', 'Models, drawings, BOMs and change notices', 'Model, drawing and software parameters share one revision', 'drawing'],
    ],
    try: 'Try it',
  },
};

export const QUADRANT = {
  zh: {
    title: '我带业务专家走到第四象限',
    lead: 'AI 让写代码的门槛变低了。做出来的东西差别有多大，还要看你懂不懂业务。',
    alt: 'Vibe Coding 的四种结果：不懂业务且不会写代码是一间快塌的木屋，会写代码但不懂业务是一座堆得很高的复杂楼，懂业务但不会写代码是一间朴素的小屋，懂业务又会写代码是一栋结构合理的现代住宅。',
    caption: '图片来自小红书 @刘老师说编程，画的是 Vibe Coding 的四种结果。',
    cells: [
      ['左上', '不懂业务，也不会写代码', '拼出来的房子，看着能住，一碰就塌。可以演示，没法交付。'],
      ['右上', '会写代码，不懂业务', '功能越堆越高，结构越来越复杂，真正的问题却没有解决。'],
      ['左下', '懂业务，不会写代码', '房子朴素结实，需求抓得准，能做出来的工具很有限。'],
      ['右下 · 第四象限', '懂业务，也会用 AI 写代码', '结构合理、细节到位，能长期使用，也能继续扩建。'],
    ],
    statement: '研发工程师本来就站在“懂业务”这一行。我的工作，是带着每一位业务专家向右走一格。AI 写出能运行的工具，工程方法把它验收到能交付。',
    example: '看一个例子：一位制造业资深专家，一天一夜把十余个工具做成产品',
    target: '橙色框是第四象限，也是我带团队要去的地方。',
    steps: ['从手头一项真实任务开始，先写清验收标准。', 'AI 写代码，工程师逐项审核输出。', '留下清单和 RunBook，团队能自己维护。'],
    training: '企业内训',
    courses: '查看课程',
  },
  en: {
    title: 'I take domain experts to the fourth quadrant',
    lead: 'AI lowers the barrier to writing code. How good the result is still depends on whether you understand the domain.',
    alt: 'Four outcomes of vibe coding: with neither domain knowledge nor coding, a collapsing shack; coding without domain knowledge, a tall and tangled tower; domain knowledge without coding, a plain cottage; both together, a well-built modern house.',
    caption: 'Four outcomes of vibe coding. Image from Xiaohongshu @刘老师说编程.',
    cells: [
      ['Top left', 'No domain knowledge, no coding', 'A shack held together by guesswork. It survives a demo and collapses in use.'],
      ['Top right', 'Coding without domain knowledge', 'Features pile up and the structure grows tangled, while the real problem stays unsolved.'],
      ['Bottom left', 'Domain knowledge without coding', 'A plain, solid house. The needs are right, but the tools stay limited.'],
      ['Bottom right · Fourth quadrant', 'Domain knowledge plus AI coding', 'Sound structure and careful details, built to last and easy to extend.'],
    ],
    statement: 'Engineers already sit on the domain-knowledge row. My job is to move every domain expert one square to the right. AI writes tools that run, and engineering discipline accepts them for delivery.',
    example: 'See an example: a senior manufacturing expert turned more than ten tools into products in a day and a night',
    target: 'The orange frame marks the fourth quadrant, where I take teams.',
    steps: ['Start with one real task and write down how it will be accepted.', 'AI writes the code. Engineers review every output.', 'Leave checklists and a RunBook so the team can maintain the work.'],
    training: 'Team training',
    courses: 'See courses',
  },
};

export const TRACES = [
  {
    id: 'position',
    labs: ['gear-train'] as LabSlug[],
    zh: {
      name: 'T-07 终点角度少了 2.9°',
      symptom: '耐久 100 次后，命令输出轴转 90°，实测只有 87.1°。需求是 ±1°。',
      ai: '霍尔传感器漏计数，建议更换传感器或加滤波。',
      chain: [
        ['需求', 'REQ-04 位置精度 ±1°', true],
        ['试验件', 'S/N 023，齿轮图 Rev C，末级齿数 13/31', true],
        ['设计参数', 'Rev C 总传动比 333.0，输出每转 666.0 个计数', true],
        ['软件标定', 'SW-CAL-03 仍用 Rev B 的 644.5 计数/转', false],
        ['变更单', 'ECN-118 只通知了齿轮图和壳体图', false],
      ],
      verdict: '按 644.5 计数折算，命令 90° 实际只走 87.1°，与漏计无关。断点在变更单，改了齿轮，没有改软件标定。',
      action: '总传动比放进单一参数表，图纸和软件都从这里取值。变更单模板增加“软件标定”勾选项，补做位置精度试验。',
    },
    en: {
      name: 'T-07 End position short by 2.9°',
      symptom: 'After 100 durability cycles, a 90° command moves the output only 87.1°. The requirement is ±1°.',
      ai: 'The Hall sensor is missing pulses. Replace it or add filtering.',
      chain: [
        ['Requirement', 'REQ-04 position accuracy ±1°', true],
        ['Test sample', 'S/N 023, gear drawing Rev C, last stage 13/31', true],
        ['Design value', 'Rev C total ratio 333.0, 666.0 counts per output turn', true],
        ['Software calibration', 'SW-CAL-03 still uses the Rev B value of 644.5 counts per turn', false],
        ['Change notice', 'ECN-118 went only to the gear and housing drawings', false],
      ],
      verdict: 'At 644.5 counts per turn, a 90° command travels 87.1°. No pulses were lost. The gap is in the change notice. The gears changed and the calibration did not.',
      action: 'Keep the total ratio in one parameter table that drawings and software both read. Add a software-calibration checkbox to the change template and repeat the accuracy test.',
    },
  },
  {
    id: 'cold',
    labs: [] as LabSlug[],
    zh: {
      name: 'T-12 −40 °C、9 V 起动失败',
      symptom: '3 台样件中有 2 台在 1 s 内没有动作。需求是 −40 °C、9 V 下 1 s 内动作。',
      ai: '电机扭矩不足，建议换更大的电机。',
      chain: [
        ['需求', 'REQ-03 −40 °C、9 V，1 s 内动作', true],
        ['计算书', 'CALC-05 按润滑脂 G1 计算，起动需 1.1 N·m，可提供 1.6 N·m', true],
        ['试验件 BOM', 'Rev B，装的是润滑脂 G2', false],
        ['补测', 'G2 在 −40 °C 下拖动扭矩为 1.9 N·m，超过电机能力', true],
        ['计算前提', '计算书没有写明润滑脂牌号这个关键假设', false],
      ],
      verdict: '断点在样件版本，样件是按旧 BOM 装配的。换大电机会增加成本和重量，样件与设计不一致的问题仍然存在。',
      action: 'DVP 锁定样件的 BOM 版本，计算书列出关键假设。按 G1 重新装样件复测，同时保留电机余量判据。',
    },
    en: {
      name: 'T-12 Cold start fails at −40 °C and 9 V',
      symptom: 'Two of three samples do not move within 1 s. The requirement is movement within 1 s at −40 °C and 9 V.',
      ai: 'The motor is too weak. Use a bigger motor.',
      chain: [
        ['Requirement', 'REQ-03 move within 1 s at −40 °C and 9 V', true],
        ['Calculation', 'CALC-05 assumes grease G1, needing 1.1 N·m with 1.6 N·m available', true],
        ['Sample BOM', 'Rev B, built with grease G2', false],
        ['Extra test', 'G2 needs 1.9 N·m of drag torque at −40 °C, more than the motor gives', true],
        ['Assumption', 'The calculation never stated which grease it assumed', false],
      ],
      verdict: 'The samples were built to an old BOM. A bigger motor adds cost and weight, and the mismatch between samples and design remains.',
      action: 'Lock the sample BOM revision in the DVP and list key assumptions in the calculation. Rebuild with G1 and retest, keeping the motor margin criterion.',
    },
  },
  {
    id: 'whine',
    labs: ['nvh-spectrum', 'gear-train'] as LabSlug[],
    zh: {
      name: 'T-15 1.5 kHz 啸叫',
      symptom: '全行程都能听到 1.5 kHz 的啸叫，41 dB(A)。需求是 38 dB(A) 以内。',
      ai: '齿轮精度不够，建议提高一个精度等级。',
      chain: [
        ['需求', 'REQ-05 噪声 ≤ 38 dB(A)，距离 30 cm', true],
        ['频率换算', `9000 rpm × 10 齿 ÷ 60 = ${n(train.mesh[0] / 1000, 2)} kHz，正是第 1 级啮合`, true],
        ['模态试验', '壳体盖板一阶模态 1.48 kHz，与啮合频率只差 20 Hz', false],
        ['设计评审', '没有人把齿轮参数和模态结果放在一起看', false],
      ],
      verdict: '啮合频率落在盖板的共振带里。提高齿轮精度只能降低一点激励，共振还在。',
      action: '首级改为 11/46，啮合频率移到 1.65 kHz，传动比 4.18 基本不变。也可以给盖板加筋，把模态推到 1.8 kHz 以上。改齿数后，回到齿轮实验核对软件标定。',
    },
    en: {
      name: 'T-15 Whine at 1.5 kHz',
      symptom: 'A 1.5 kHz whine is audible over the whole stroke at 41 dB(A). The limit is 38 dB(A).',
      ai: 'The gears are not accurate enough. Raise the quality grade.',
      chain: [
        ['Requirement', 'REQ-05 noise ≤ 38 dB(A) at 30 cm', true],
        ['Frequency', `9000 rpm × 10 teeth ÷ 60 = ${n(train.mesh[0] / 1000, 2)} kHz, the stage 1 mesh`, true],
        ['Modal test', 'The cover’s first mode is 1.48 kHz, only 20 Hz from the mesh frequency', false],
        ['Design review', 'No one compared the gear data with the modal results', false],
      ],
      verdict: 'The mesh frequency sits inside the cover’s resonance band. Better gears reduce the excitation a little. The resonance stays.',
      action: 'Change stage 1 to 11/46. The mesh moves to 1.65 kHz while the stage ratio stays near 4.18. Or stiffen the cover to push its mode above 1.8 kHz. After changing teeth, recheck the software calibration in the gear lab.',
    },
  },
] as const;

export const NVH_LABELS = {
  zh: {
    rotation: '电机 1 阶', mesh2: '2 级行星啮合', mesh1: '1 级行星啮合', commutation: '换向 12 阶', resonance: '外管结构共振',
    aiResonance: 'AI：1 级行星啮合？', aiMesh: 'AI：未识别',
  },
  en: {
    rotation: 'Motor 1st order', mesh2: 'Stage 2 mesh', mesh1: 'Stage 1 mesh', commutation: 'Commutation 12th', resonance: 'Tube resonance',
    aiResonance: 'AI: stage 1 mesh?', aiMesh: 'AI: unknown',
  },
};

export const NVH_FACTS = { crossingRpm: Math.round(crossingRpm), reference: STRUT.motorRpm, slow: STRUT.slowRpm, resonance: STRUT.resonance };

export const labText = (lang: Lang) => LAB_PAGES.map(page => ({ slug: page.slug, ...page[lang] }));

export const DRAWING_ENTRY = {
  zh: { area: '设计变更', title: '模型与图纸同步检查', short: '安装板从 8 mm 加厚到 12 mm，看旧图纸会不会被漏发。' },
  en: { area: 'Design changes', title: 'Model and drawing sync check', short: 'Thicken a plate from 8 to 12 mm and see whether the old drawing slips through.' },
};

export const LAB_HOME = {
  zh: { title: '工程实验室', lead: '四个练习，都可以直接在页面上动手。每个练习都藏着一个 AI 容易放过的错误。', all: '全部练习', open: '开始练习' },
  en: { title: 'Engineering lab', lead: 'Four exercises you can try on the page. Each one hides a mistake that AI tends to let through.', all: 'All exercises', open: 'Start' },
};
