export const sampleQuestions = [
  {
    id: 'quadratic-vertex',
    title: '二次函数顶点与区间',
    scene: '期中卷第 12 题',
    topic: '二次函数',
    tags: ['函数图像', '顶点', '区间判断'],
    source: '考试订正',
    difficulty: '中等',
    featured: true,
    hook: '适合演示“先判断错因，再安排区间判断变式训练”的完整流程。',
    walkthrough: '推荐作为客户首个案例：题型清楚、错因容易理解、变式题也最容易看出训练价值。',
    prompt:
      '已知二次函数 y = x^2 - 4x + 3，求它的顶点坐标，并判断当 x 取何值时，函数值 y < 0。',
  },
  {
    id: 'fraction-equation',
    title: '分式方程求解',
    scene: '周测基础题',
    topic: '分式方程',
    tags: ['去分母', '增根', '验根'],
    source: '作业更正',
    difficulty: '基础+',
    hook: '很适合展示“会列式，但容易漏掉验根”这类典型错题怎么被带着纠正。',
    walkthrough: '适合第二轮演示：更能突出“步骤稳定性”和“验根意识”的价值。',
    prompt: '解分式方程：2/(x-1) + 1 = 3/(x-1)，并说明结果是否需要验根。',
  },
  {
    id: 'line-intersection',
    title: '一次函数交点',
    scene: '课堂例题变形',
    topic: '一次函数',
    tags: ['联立方程', '坐标', '图像理解'],
    source: '课堂练习',
    difficulty: '基础',
    hook: '适合演示如何把图像关系转成方程，再通过变式题巩固坐标理解。',
    walkthrough: '适合给偏基础的客户看，更容易理解“交点题也能做同类训练”。',
    prompt: '已知一次函数 y = 2x + 3 与 y = -x + 6，求这两条直线的交点坐标。',
  },
];

export const reasonOptions = [
  {
    id: 'concept',
    label: '概念混淆',
    description: '方向大致对，但定义、性质和判定条件没有真正分清。',
    signal: '常见表现：一看到熟题型就往下做，没有先确认题目条件是否满足。',
    coaching: '如果判断为概念混淆，后面就要先把概念和题目重新对齐，再做同类训练。',
    trainingDirection: '先做结构稳定的基础替换题，再做条件变化题，确认概念边界真的站稳了。',
  },
  {
    id: 'calculation',
    label: '计算失误',
    description: '方法没错，但在符号、移项、化简或通分上掉了链子。',
    signal: '常见表现：看答案会觉得“我本来就会”，但过程里总有一步算偏。',
    coaching: '如果判断为计算失误，训练重点就不是换新题型，而是让正确方法稳定下来。',
    trainingDirection: '先用短链路同类题把步骤做稳，再逐步恢复速度。',
  },
  {
    id: 'reading',
    label: '审题偏差',
    description: '题目里的范围、条件或真正要求没有读准，导致后面越做越偏。',
    signal: '常见表现：会做前两步，但最后发现答的不是题目问的内容。',
    coaching: '如果判断为审题偏差，后面要先训练“先读懂再下手”，而不是急着算。',
    trainingDirection: '先用问法接近的题训练审题，再逐步放入条件变化。',
  },
  {
    id: 'formula',
    label: '公式误用',
    description: '公式记得住，但适用场景没判断准，或者代入时位置错了。',
    signal: '常见表现：一看到关键词就套公式，但没有先判断“这里能不能用”。',
    coaching: '如果判断为公式误用，重点就不是多背一遍公式，而是把使用场景和理由讲清楚。',
    trainingDirection: '先做同一公式的标准场景题，再做容易混淆的相近问法。',
  },
  {
    id: 'logic',
    label: '逻辑断链',
    description: '前面能起步，但到关键转化那一步接不上，推理链条中间断了。',
    signal: '常见表现：能写出一半过程，但最关键的一步总是跳不过去。',
    coaching: '如果判断为逻辑断链，后面训练要重点补“从哪一步过渡到哪一步”。',
    trainingDirection: '先拆补中间桥梁，再做同结构变式，确认推理链能完整走完。',
  },
];

export function getReasonOption(reasonValue) {
  return (
    reasonOptions.find((option) => option.id === reasonValue || option.label === reasonValue) || null
  );
}

export function getReasonLabel(reasonValue) {
  return getReasonOption(reasonValue)?.label || reasonValue || '待选择';
}

export function getReasonId(reasonValue) {
  return getReasonOption(reasonValue)?.id || reasonValue || '';
}

const variantBank = {
  quadratic: [
    {
      title: '基础替换',
      shift: '同结构换系数',
      level: '基础巩固',
      prompt: '已知二次函数 y = x^2 - 6x + 8，求它的顶点坐标，并判断当 y < 0 时 x 的取值范围。',
      focus: '原题还是“求顶点 + 判区间”，只是把函数系数换了一组。',
      trainingPoint: '看你能不能不依赖原题答案，把同一套步骤再走对一遍。',
      coachHint: '先化成顶点式，再根据零点判断 y < 0 的范围。',
    },
    {
      title: '条件变化',
      shift: '改开口与条件',
      level: '同型变式',
      prompt: '已知二次函数 y = -x^2 + 4x - 3，求它的顶点坐标，并判断当 y > 0 时 x 的取值范围。',
      focus: '还是围绕顶点和区间判断，但抛物线开口方向与不等式条件都变了。',
      trainingPoint: '看你能不能从原题的方法里主动调整判断方向，而不是机械照搬。',
      coachHint: '先判断开口向下，再决定正值区间落在两根之间还是两侧。',
    },
    {
      title: '结构变化',
      shift: '补入交点信息',
      level: '提高练习',
      prompt: '已知抛物线 y = x^2 - 4x + 3 与 x 轴交于 A、B 两点，求 A、B 的坐标，并判断函数值 y < 0 的区间。',
      focus: '函数关系仍来自原题，只是把“顶点信息”换成了“交点信息”的入口。',
      trainingPoint: '看你能不能用同一条思路，把零点和区间关系一起连起来。',
      coachHint: '先求出与 x 轴的交点，再回头判断负值区间。',
    },
  ],
  fraction: [
    {
      title: '基础替换',
      shift: '同结构换分母',
      level: '基础巩固',
      prompt: '解分式方程：2/(x-2) + 1 = 3/(x-2)，并说明结果是否需要验根。',
      focus: '原题的等式结构不变，只把分母里的 x - 1 换成了 x - 2。',
      trainingPoint: '看你能不能继续保持“先限制、再去分母、最后验根”的顺序。',
      coachHint: '先写 x ≠ 2，再去分母求解。',
    },
    {
      title: '条件变化',
      shift: '改常数条件',
      level: '同型变式',
      prompt: '解分式方程：2/(x-1) + 2 = 3/(x-1)，并说明结果是否需要验根。',
      focus: '分母和原题一致，只把常数条件从 +1 调整成了 +2。',
      trainingPoint: '看你能不能在条件微调后，仍然把关键步骤做稳。',
      coachHint: '别急着心算，还是按原题顺序先限制、再化简。',
    },
    {
      title: '结构变化',
      shift: '左式改成整分式',
      level: '提高练习',
      prompt: '解分式方程：(x+1)/(x-1) = 1 + 3/(x-1)，并说明为什么要先排除 x = 1。',
      focus: '分母还是沿用原题，但左边变成了整分式，结构更接近真实考试题。',
      trainingPoint: '看你是否不仅会算，还能说清为什么要先排除无意义值。',
      coachHint: '先写 x ≠ 1，再去分母化简。',
    },
  ],
  linear: [
    {
      title: '基础替换',
      shift: '同结构换系数',
      level: '基础巩固',
      prompt: '已知一次函数 y = 3x - 2 与 y = -x + 6，求这两条直线的交点坐标。',
      focus: '原题仍然是“令两个解析式相等”，只是斜率和截距换了一组。',
      trainingPoint: '看你能不能把求交点这一步稳定迁移到新题里。',
      coachHint: '先把“交点”翻译成两个函数值相等。',
    },
    {
      title: '条件变化',
      shift: '已知交点反推',
      level: '同型变式',
      prompt: '已知直线 y = 2x + b 与直线 y = -x + 6 交于点 (1, m)，求 b 和 m。',
      focus: '原题的两条直线关系保留着，只是把未知量从坐标换成了参数。',
      trainingPoint: '看你能不能从“求交点”顺着过渡到“用交点反推参数”。',
      coachHint: '先把点代回解析式，再分别求 m 和 b。',
    },
    {
      title: '结构变化',
      shift: '补一个象限判断',
      level: '提高练习',
      prompt: '已知一次函数 y = 2x + 3 与 y = -x + 6 的交点为点 P，求点 P 的坐标，并判断点 P 是否在第一象限。',
      focus: '原题的两条直线完全保留，只是在求出交点后多了一步图像判断。',
      trainingPoint: '看你能不能在求出坐标后，继续回到点的图像意义做判断。',
      coachHint: '交点算出后别停，继续判断横纵坐标的正负。',
    },
  ],
  generic: [
    {
      title: '基础替换',
      shift: '数字替换',
      level: '基础巩固',
      prompt: '保持原题方法不变，只替换已知条件，重新完整做一遍。',
      focus: '验证是不是只会背答案，而不是掌握方法。',
      trainingPoint: '训练你把原题的方法迁移到一题结构相同的新题里。',
      coachHint: '先回忆原题最关键的一步，再看新题是否能同样落下去。',
    },
    {
      title: '条件变化',
      shift: '问题改问法',
      level: '同型变式',
      prompt: '把原题的最后一问换一种问法，再尝试作答。',
      focus: '逼自己从“会做一道”转向“会处理同类结构”。',
      trainingPoint: '训练你不是只会做原问法，而是能识别同类问题骨架。',
      coachHint: '别急着找套路，先看这个问法和原题到底变了哪里。',
    },
    {
      title: '结构变化',
      shift: '补一个关联条件',
      level: '提高练习',
      prompt: '在原题结构上增加一个关联条件，观察你是否还能稳住关键步骤。',
      focus: '在同一条主线上多放一个条件，看看你能不能继续抓住关键步骤。',
      trainingPoint: '训练你在条件变复杂后，仍然能稳住原题的方法。',
      coachHint: '先把新增条件放进已知，再决定原来的方法是否需要调整。',
    },
  ],
};

const questionTypeLabelMap = {
  quadratic: '二次函数结构题',
  fraction: '分式方程结构题',
  linear: '一次函数交点题',
  generic: '同类结构题',
};

const questionStructureMap = {
  quadratic: {
    structureSummary: '保留“求顶点 + 判区间”的原题主线',
    stemType: '求顶点并判断区间',
    sourceRelations: [
      '把原题函数从 x^2 - 4x + 3 换成了 x^2 - 6x + 8，解题顺序不变。',
      '保留“顶点 + 区间判断”，把开口方向和不等式条件一起调整。',
      '沿用原题函数关系，再补进与 x 轴交点的信息。',
    ],
  },
  fraction: {
    structureSummary: '保留“先限制、再去分母、最后验根”的原题顺序',
    stemType: '解分式方程并判断验根',
    sourceRelations: [
      '把原题里的 x - 1 改成 x - 2，其余解题步骤保持一致。',
      '保留原题分母结构，只把常数条件从 +1 调整成了 +2。',
      '沿用原题的分母结构，把左边改成整分式并补上解释要求。',
    ],
  },
  linear: {
    structureSummary: '保留“令两个解析式相等求交点”的原题主线',
    stemType: '求交点并回到图像意义',
    sourceRelations: [
      '保留原题的交点求法，只更换直线系数。',
      '保留原题中的两条直线关系，把未知量改成参数。',
      '沿用原题的两条直线，求出交点后再补一个象限判断。',
    ],
  },
  generic: {
    structureSummary: '围绕原题的解题主线做同源变化',
    stemType: '同结构迁移练习',
    sourceRelations: [
      '保留原题方法顺序，只替换已知条件。',
      '保留主结构，把最后一问换一种问法。',
      '在原题骨架上补一个关联条件，观察步骤是否还能站稳。',
    ],
  },
};

const breakdownBySampleId = {
  'quadratic-vertex': {
    steps: [
      {
        label: 'Step 1',
        title: '审题 / 已知条件',
        summary: '已知二次函数解析式，要先求顶点，再判断 y < 0 时的 x 取值范围。',
        lines: [
          '已知：y = x^2 - 4x + 3。',
          '所求：顶点坐标，以及函数值小于 0 的区间。',
        ],
      },
      {
        label: 'Step 2',
        title: '列式 / 变形',
        summary: '先把函数化成顶点式，再令 y = 0 求出与 x 轴的交点。',
        lines: [
          'y = x^2 - 4x + 3 = (x - 2)^2 - 1',
          '令 y = 0，得 x^2 - 4x + 3 = 0',
          '分解因式得 (x - 1)(x - 3) = 0',
        ],
      },
      {
        label: 'Step 3',
        title: '计算结果',
        summary: '由顶点式读出顶点，再结合两根和开口方向判断区间。',
        lines: [
          '顶点坐标是 (2, -1)。',
          '方程的两根是 x = 1 和 x = 3。',
          '因此当 1 < x < 3 时，y < 0。',
        ],
      },
    ],
    mistakeSpot: '判断 y < 0 时，不要写成两根外侧；开口向上时负值区间在两根之间。',
    outcome: '顶点是 (2, -1)，当 1 < x < 3 时，函数值 y < 0。',
  },
  'fraction-equation': {
    steps: [
      {
        label: 'Step 1',
        title: '审题 / 已知条件',
        summary: '原题是分式方程，分母为 x - 1，所以必须先写出取值限制。',
        lines: [
          '已知：2/(x-1) + 1 = 3/(x-1)。',
          '分母不能为 0，所以先写 x ≠ 1。',
        ],
      },
      {
        label: 'Step 2',
        title: '列式 / 变形',
        summary: '两边同乘 x - 1 去分母，再按一元一次方程化简。',
        lines: [
          '两边同乘 x - 1，得 2 + (x - 1) = 3',
          '化简得 x + 1 = 3',
        ],
      },
      {
        label: 'Step 3',
        title: '计算结果',
        summary: '先求出 x，再代回限制条件判断是否需要验根。',
        lines: [
          '解得 x = 2。',
          '因为 2 ≠ 1，所以 x = 2 合法，验根后成立。',
          '原方程的解是 x = 2。',
        ],
      },
    ],
    mistakeSpot: '最常见的问题是忘记先写 x ≠ 1，或者求出结果后不验根。',
    outcome: '原方程的解是 x = 2，且需要验根；验根后解成立。',
  },
  'line-intersection': {
    steps: [
      {
        label: 'Step 1',
        title: '审题 / 已知条件',
        summary: '已知两条直线的解析式，要求交点坐标，关键是让两个 y 值相等。',
        lines: [
          '已知：y = 2x + 3 和 y = -x + 6。',
          '所求：两条直线的交点坐标。',
        ],
      },
      {
        label: 'Step 2',
        title: '列式 / 变形',
        summary: '把两个解析式相等，先解出横坐标 x。',
        lines: [
          '令 2x + 3 = -x + 6',
          '移项得 3x = 3',
        ],
      },
      {
        label: 'Step 3',
        title: '计算结果',
        summary: '先求出 x，再代回解析式求 y，最后写成交点坐标。',
        lines: [
          '解得 x = 1。',
          '把 x = 1 代入 y = 2x + 3，得 y = 5。',
          '所以两条直线的交点是 (1, 5)。',
        ],
      },
    ],
    mistakeSpot: '容易只求出 x 就停下，忘记再代回去求 y。',
    outcome: '两条直线的交点坐标是 (1, 5)。',
  },
};

const breakdownByType = {
  quadratic: breakdownBySampleId['quadratic-vertex'],
  fraction: breakdownBySampleId['fraction-equation'],
  linear: breakdownBySampleId['line-intersection'],
  generic: {
    steps: [
      {
        label: 'Step 1',
        title: '审题 / 已知条件',
        summary: '先把已知条件、所求结果和限制条件分清楚。',
        lines: ['先把题目中的已知、所求和限制条件分出来，再决定从哪一步起手。'],
      },
      {
        label: 'Step 2',
        title: '列式 / 变形',
        summary: '把题目转成熟悉的数学表达，再按原题主线推进。',
        lines: ['先列式，再化简，再求结果，保持和原题同样的解题顺序。'],
      },
      {
        label: 'Step 3',
        title: '计算结果',
        summary: '算出结果后回头核对条件，避免过程对了、结论错了。',
        lines: ['把结果带回原题条件里检查，再写出最终答案。'],
      },
    ],
    mistakeSpot: '容易直接算到最后，却没有回头核对题目条件。',
    outcome: '先按同类结构走完整个过程，再回头检查结果是否成立。',
  },
};

export function detectQuestionType(prompt) {
  if (/二次函数|抛物线|顶点/.test(prompt)) {
    return 'quadratic';
  }

  if (/分式方程|验根|增根/.test(prompt)) {
    return 'fraction';
  }

  if (/一次函数|直线|交点/.test(prompt)) {
    return 'linear';
  }

  return 'generic';
}

export function getQuestionTypeLabel(type) {
  return questionTypeLabelMap[type] || questionTypeLabelMap.generic;
}

export function getQuestionStructureSummary(prompt) {
  const questionType = detectQuestionType(prompt || '');
  return questionStructureMap[questionType]?.structureSummary || questionStructureMap.generic.structureSummary;
}

export function getQuestionBreakdown({ prompt, sampleId }) {
  const questionType = detectQuestionType(prompt || '');
  const matched =
    breakdownBySampleId[sampleId] ||
    breakdownByType[questionType] ||
    breakdownByType.generic;

  return {
    ...matched,
    questionType,
  };
}

export function generateVariants(prompt) {
  const questionType = detectQuestionType(prompt || '');
  const variants = variantBank[questionType] || variantBank.generic;
  const structureMeta = questionStructureMap[questionType] || questionStructureMap.generic;

  return variants.map((variant, index) => ({
    id: `${questionType}-${index + 1}`,
    ...variant,
    changeType: variant.title,
    sourceRelation: structureMeta.sourceRelations[index] || structureMeta.structureSummary,
    structureSummary: structureMeta.structureSummary,
  }));
}

export function analyzeMistakeReason({ reason, steps, prompt }) {
  const normalizedReason = getReasonId(reason);
  const stepCount = (steps || []).filter((step) => step.trim()).length;
  const topicHint = detectQuestionType(prompt);

  const reasonMap = {
    concept: {
      title: '先把概念放回题里',
      summary: '这类错题多数不是不会算，而是概念和题目条件没有真正对齐。',
      mentorMessage:
        '如果判断为“概念混淆”，接下来不要急着追求做快，而是先把关键定义和判定条件说清楚。',
      focus: '下一轮训练重点：先确认概念边界，再开始下手做题。',
      trainingDirection: '后面的变式会先保留结构，再逐步改条件，帮助你分清“什么时候能用、什么时候不能用”。',
      coachChecklist: [
        '先圈出题目里的限制条件和关键字。',
        '用自己的话复述这个知识点真正要判断什么。',
        '回到原题，找出你第一次偏离正确方向的那一步。',
      ],
    },
    calculation: {
      title: '方法是对的，过程要更稳',
      summary: '说明你大方向没有偏，但过程稳定性不够，容易在细节上掉分。',
      mentorMessage:
        '如果判断为“计算失误”，后面的训练重点不是换更难的题，而是把正确步骤做稳定。',
      focus: '下一轮训练重点：每一步做完先检查符号、通分和移项。',
      trainingDirection: '后面的变式会保持题型相近，让你把步骤顺序和细节检查习惯固定下来。',
      coachChecklist: [
        '把最容易出错的那一步单独写清楚。',
        '每算完一步，停一下看符号有没有变。',
        '不要只看结果对不对，要看过程是否稳得住。',
      ],
    },
    reading: {
      title: '先把题意读准，再开始做',
      summary: '问题不在于不会做，而在于题目条件、范围或要求没有先看清。',
      mentorMessage:
        '如果判断为“审题偏差”，后面的训练就要先练“看清题再下手”，否则换题还是会重复犯错。',
      focus: '下一轮训练重点：先拆“已知什么、求什么、限制什么”。',
      trainingDirection: '后面的变式会保留相近问法，帮助你把审题动作前置成习惯。',
      coachChecklist: [
        '先把题目要求单独写成一句话。',
        '把题目中的范围条件和比较关系圈出来。',
        '做之前先确认自己答的是不是题目真正问的内容。',
      ],
    },
    formula: {
      title: '公式会背，更要会判断场景',
      summary: '不是公式本身记不住，而是公式和题目场景没有绑定起来。',
      mentorMessage:
        '如果判断为“公式误用”，后面就不能只背公式，而是要知道“为什么这里能用”。',
      focus: '下一轮训练重点：每次写公式前，先判断它为什么适用。',
      trainingDirection: '后面的变式会先放标准场景，再放容易混淆的近似场景，帮你把使用边界看清。',
      coachChecklist: [
        '先写出公式适用的前提条件。',
        '回看原题，确认你有没有先判断再套公式。',
        '用一句话解释这道题为什么能用这个公式。',
      ],
    },
    logic: {
      title: '把中间那座桥补起来',
      summary: '你并不是完全不会，而是关键转化的中间桥梁还没有搭稳。',
      mentorMessage:
        '如果判断为“逻辑断链”，后面的训练重点就是把“从哪一步过渡到哪一步”拆开补全。',
      focus: '下一轮训练重点：不要跳步，把最容易断掉的那一步单独说清楚。',
      trainingDirection: '后面的变式会保留同一类关键转化，让你反复练通那一步。',
      coachChecklist: [
        '把你停住的那一步单独写出来。',
        '把前后两步之间缺的理由补一句。',
        '不要直接写答案，先让推理链完整走通。',
      ],
    },
  };

  const current = reasonMap[normalizedReason] || {
    title: '先把问题定类',
    summary: '先明确错在什么地方，后面的训练方向才不会发散。',
    mentorMessage: '先把卡住的位置说清楚，再决定后面应该练什么。',
    focus: '下一轮训练重点：把卡住的地方显性化。',
    trainingDirection: '先做一轮基础同类题，确认问题到底出在概念、步骤还是题意理解上。',
    coachChecklist: [
      '先写出你第一步打算做什么。',
      '再写出你真正卡住的地方。',
      '最后写一句如果重做会怎么改。',
    ],
  };

  const topicNoteMap = {
    quadratic: '这类题往往要把图像、顶点和区间判断连在一起看。',
    fraction: '这类题要同时盯住定义域、去分母和验根，漏任何一步都容易返工。',
    linear: '这类题的关键是把图像关系转成方程，再回到坐标意义。',
    generic: '这道题先按原题结构拆开，再用同类题把方法走稳。',
  };

  return {
    title: current.title,
    summary: current.summary,
    mentorMessage: current.mentorMessage,
    focus: current.focus,
    trainingDirection: current.trainingDirection,
    coachChecklist: current.coachChecklist,
    hints: [
      `当前已记录 ${stepCount} 步，建议至少把“起手思路、断点、改法”三段写出来。`,
      topicNoteMap[topicHint],
      '先把错因和关键步骤说清，复盘页里的结论会更完整。',
    ],
  };
}

export async function recognizeQuestionFromImage({ sampleId } = {}) {
  const fallbackQuestion =
    sampleQuestions.find((question) => question.id === sampleId) ||
    sampleQuestions.find((question) => question.featured) ||
    sampleQuestions[0];
  const questionType = detectQuestionType(fallbackQuestion.prompt);
  const structureMeta = questionStructureMap[questionType] || questionStructureMap.generic;

  return {
    supported: true,
    mode: 'mock',
    message: '已识别题目（Demo模拟）',
    sampleId: fallbackQuestion.id,
    prompt: fallbackQuestion.prompt,
    source: '拍照录题',
    type: questionType,
    typeLabel: getQuestionTypeLabel(questionType),
    knowledgePoint: fallbackQuestion.topic,
    structureTags: fallbackQuestion.tags.slice(0, 3),
    stemType: structureMeta.stemType,
    structureSummary: structureMeta.structureSummary,
  };
}
