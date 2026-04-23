export const FLOW_STEPS = [
  { path: '/record', label: '录题', short: '01' },
  { path: '/reason', label: '错因诊断', short: '02' },
  { path: '/breakdown', label: '解题拆解', short: '03' },
  { path: '/variants', label: '同类变式', short: '04' },
  { path: '/review', label: '学习复盘', short: '05' },
];

export const PAGE_META = {
  '/': {
    eyebrow: '中学数学错题复盘',
    title: '从录题到复盘，走完一轮真正的学习闭环',
    description: '先录题，再定位错因，接着拆解和变式练习，最后收束为一页复盘结果。',
  },
  '/record': {
    eyebrow: '第 1 步 / 录题',
    title: '录入这道题，开始本轮复盘',
    description: '支持文本录题和拍照录题，题目确认后继续进入错因判断。',
  },
  '/reason': {
    eyebrow: '第 2 步 / 错因诊断',
    title: '先判断为什么错，后面的训练才会更准',
    description: '先把问题定类，后面的拆解和变式才能更贴近真实学习场景。',
  },
  '/breakdown': {
    eyebrow: '第 3 步 / 解题拆解',
    title: '把原题的解法拆成清晰步骤',
    description: '按审题、列式和结果三步展开，像真实数学讲解一样呈现。',
  },
  '/variants': {
    eyebrow: '第 4 步 / 同类变式',
    title: '围绕原题，再练一轮同源变式',
    description: '保持原题主线，只换条件或结构，让训练更像真实生成结果。',
  },
  '/review': {
    eyebrow: '第 5 步 / 学习复盘',
    title: '把这一轮学习结果收束成页',
    description: '原题、错因、拆解和变式结果会被整理成一页清晰复盘。',
  },
};

export function hasQuestion(session) {
  return Boolean(session.prompt && session.prompt.trim());
}

export function hasReason(session) {
  return Boolean(session.reason);
}

export function hasBreakdown(session) {
  return Array.isArray(session.steps) && session.steps.some((step) => step.trim());
}

export function hasVariants(session) {
  return Array.isArray(session.variants) && session.variants.length > 0;
}

export function hasPractice(session) {
  return Object.values(session.variantResponses || {}).some(
    (response) => response.status && response.status !== 'unstarted'
  );
}

export function getResumePath(session) {
  if (!hasQuestion(session)) {
    return '/record';
  }

  if (!hasReason(session)) {
    return '/reason';
  }

  if (!hasBreakdown(session)) {
    return '/breakdown';
  }

  if (!hasVariants(session) || !hasPractice(session)) {
    return '/variants';
  }

  return '/review';
}

export function getBlockedRoute(path, session) {
  if (path === '/reason' && !hasQuestion(session)) {
    return '/record';
  }

  if (path === '/breakdown') {
    if (!hasQuestion(session)) {
      return '/record';
    }

    if (!hasReason(session)) {
      return '/reason';
    }
  }

  if (path === '/variants') {
    if (!hasQuestion(session)) {
      return '/record';
    }

    if (!hasReason(session)) {
      return '/reason';
    }

    if (!hasBreakdown(session)) {
      return '/breakdown';
    }
  }

  if (path === '/review') {
    if (!hasQuestion(session)) {
      return '/record';
    }

    if (!hasReason(session)) {
      return '/reason';
    }

    if (!hasBreakdown(session)) {
      return '/breakdown';
    }

    if (!hasVariants(session) || !hasPractice(session)) {
      return '/variants';
    }
  }

  return null;
}
