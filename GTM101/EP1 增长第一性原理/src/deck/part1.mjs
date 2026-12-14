// Slides 00–09: the cover, the map, three principles, the three-stage model and reach.
import { Slide, C, MODE, polar, arcSegs, glow, chip, measure } from './lib.mjs';

const PARTS = ['原理', '链路', '打法', '基建'];

/** Running head, part tracker, title and page number shared by content slides. */
export function frame(s, part, title, page) {
  if (!MODE.figure) {
    s.text('GTM101 · EP01 · 增长第一性原理', 100, 76, { size: 20, color: C.mute, spacing: 2 });
    if (part != null) {
      PARTS.forEach((_, i) => s.rect(1580 + i * 62, 72, 52, 8, { fill: i === part ? C.hot : C.line, r: 4 }));
      s.text(`${String(part + 1).padStart(2, '0')} ${PARTS[part]}`, 1556, 76, { size: 20, color: C.mute, spacing: 2, align: 'r' });
    }
    if (page != null) s.text(String(page).padStart(2, '0'), 1820, 1036, { size: 20, color: C.mute, align: 'r' });
  }
  if (title) s.text(title, 100, 184, { size: 68, bold: true });
  return s;
}

/** Deterministic random numbers, so every build draws the same scatter. */
export function seeded(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}

/* 00 · Cover */
function cover() {
  const s = new Slide('开场。GTM101 第一期：增长第一性原理。\n\n这一期不讲技巧清单，先讲清楚增长从哪里来、和谁有关、怎么拆、用什么手段、靠什么支撑。');
  const cx = 1400, cy = 540, rnd = seeded(11);
  s.circle(cx, cy, 330, { stroke: C.line, sw: 2.5, dash: 'dash' });
  s.circle(cx, cy, 240, { stroke: C.mute, sw: 2.5 });
  s.circle(cx, cy, 150, { stroke: C.mute, sw: 2.5 });
  [[150, 5, C.ink], [240, 9, C.ink], [330, 14, C.mute]].forEach(([r, n, color], k) => {
    for (let i = 0; i < n; i++) {
      const [x, y] = polar(cx, cy, r, (i * 360) / n + rnd() * 18 + k * 13);
      s.circle(x, y, k === 2 ? 9 : 11, { fill: color });
    }
  });
  glow(s, cx, cy, 46, C.hot);
  s.text('价值', cx, cy, { size: 34, bold: true, color: C.bg, align: 'c' });
  s.text('GTM101 · EP01', 104, 250, { size: 24, color: C.mute, spacing: 3 });
  s.text('增长\n第一性原理', 96, 490, { size: 150, bold: true, lh: 0.95 });
  s.text('Growth from First Principles', 104, 770, { size: 44, color: C.dim });
  s.text('Oratis', 104, 960, { size: 28, color: C.mute });
  return s;
}

/* 01 · Map */
function map() {
  const s = frame(new Slide(
    '今天分四部分。\n\n第一部分是原理：增长的本质是什么，为什么每个人的工作都跟增长有关，为什么市场逼着我们必须增长。\n\n' +
    '第二部分是链路：传播、转化、交付三段，每一段的关键是什么。\n\n第三部分是打法：怎么选市场，有哪些手段。\n\n第四部分是基建：增长中台。最后用一句话收尾。',
  ), null, [{ t: '今天讲' }, { t: '四件事', color: C.hot }], 1);
  const cols = [
    ['原理', ['创造顾客，创造价值', '人人都在做增长', '开放市场，逆水行舟']],
    ['链路', ['传播 · 转化 · 交付', '痛点与卖点', '传播的杠杆', '计费点与流失']],
    ['打法', ['红海与蓝海', '付费与免费', '十四种手段']],
    ['基建', ['增长中台', '市场是跑出来的']],
  ];
  s.line(100, 400, 1820, 400, { stroke: C.line, sw: 2 });
  cols.forEach(([name, items], i) => {
    const x = 100 + i * 440;
    s.circle(x + 10, 400, 10, { fill: i === 0 ? C.hot : C.ink });
    s.text(String(i + 1).padStart(2, '0'), x, 470, { size: 28, color: C.mute });
    s.text(name, x - 4, 560, { size: 80, bold: true });
    items.forEach((t, j) => s.text(t, x, 680 + j * 64, { size: 30, color: C.dim }));
  });
  return s;
}

/* 02 · First principles */
function principle() {
  const s = frame(new Slide(
    '先讲两句话。\n\n第一句来自德鲁克：商业的本质是创造顾客，而不是利润。利润是企业创造了顾客之后得到的结果，是检验，不是目的。\n\n' +
    '第二句由此延伸：增长的本质是创造价值，而不是用户。用户数也是结果。只盯着用户数，就会去买量、刷数据；盯住价值，顾客和利润才会跟着来。\n\n' +
    '右边是因果顺序：价值 → 顾客 → 利润和用户。顺序不能反。',
  ), 0, [{ t: '增长的' }, { t: '第一性原理', color: C.hot }], 2);

  const row = (y, lead, yes, no) => {
    s.text(lead, 104, y - 102, { size: 30, color: C.dim });
    s.text(yes, 96, y, { size: 108, bold: true });
    const x1 = 96 + measure(yes, 108, true) + 50;
    s.text('而非', x1, y + 14, { size: 34, color: C.mute });
    const x2 = x1 + 112, w = measure(no, 108, true);
    s.text(no, x2, y, { size: 108, bold: true, color: C.mute });
    s.line(x2 - 14, y + 4, x2 + w + 6, y + 4, { stroke: C.hot, sw: 7 });
  };
  row(440, '商业的本质，是', '创造顾客', '利润');
  row(780, '增长的本质，是', '创造价值', '用户');

  // cause → effect
  const cx = 1475;
  s.rect(1130, 290, 690, 650, { fill: C.panel, r: 30 });
  s.text('因果顺序', 1180, 345, { size: 26, color: C.dim });
  s.circle(cx, 450, 66, { fill: C.hot });
  s.text('价值', cx, 450, { size: 34, bold: true, color: C.bg, align: 'c' });
  s.line(cx, 524, cx, 556, { stroke: C.mute, sw: 4, arrow: 'end' });
  s.circle(cx, 630, 66, { fill: C.panel2, stroke: C.ink, sw: 2.5 });
  s.text('顾客', cx, 630, { size: 34, bold: true, align: 'c' });
  s.line(cx, 704, cx, 768, { stroke: C.mute, sw: 4, arrow: 'end' });
  chip(s, '利润 · 用户', cx, 810, { size: 32, stroke: C.mute, dash: 'dash', color: C.dim });
  s.text('原因', 1340, 450, { size: 26, color: C.mute, align: 'r' });
  s.text('结果', 1340, 810, { size: 26, color: C.mute, align: 'r' });
  s.text('利润和用户，是结果，不是目标', cx, 892, { size: 28, bold: true, align: 'c' });
  return s;
}

/* 03 · Growth is the lifeline */
function lifeline() {
  const s = frame(new Slide(
    '增长为什么是企业的生命线？\n\n因为增长是企业对社会创造价值的溢出。企业在内部创造价值，价值多到装不下，就溢出到社会，表现为更多的顾客、更多的收入，这就是增长。\n\n' +
    '反过来，如果一家企业不对社会创造价值，它就没有存在的必要。增长停了，往往说明价值创造先停了。',
  ), 0, [{ t: '增长，是企业的' }, { t: '生命线', color: C.hot }], 3);

  // a vessel brimming over
  s.path([['M', 238, 420], ['C', 330, 384, 550, 384, 642, 420], ['L', 598, 872], ['L', 282, 872], ['Z']], { fill: C.hot, fillAlpha: 0.2 });
  s.path([['M', 230, 420], ['L', 280, 880], ['L', 600, 880], ['L', 650, 420]], { stroke: C.ink, sw: 5 });
  s.path([['M', 640, 414], ['C', 700, 420, 724, 470, 724, 560], ['L', 724, 882]], { stroke: C.hot, sw: 16 });
  s.ellipse(724, 896, 82, 13, { fill: C.hot, fillAlpha: 0.55 });
  s.text('企业创造的价值', 440, 660, { size: 30, bold: true, align: 'c' });
  s.text('溢出 = 增长', 784, 560, { size: 56, bold: true, color: C.hot });
  s.line(140, 912, 1010, 912, { stroke: C.mute, sw: 2 });
  s.text('社会', 1010, 952, { size: 28, color: C.dim, align: 'r' });

  // the contrapositive
  s.rect(1130, 290, 690, 650, { fill: C.panel, r: 30 });
  s.path([['M', 1395, 380], ['L', 1415, 550], ['L', 1535, 550], ['L', 1555, 380]], { stroke: C.mute, sw: 3, dash: 'dash' });
  s.text('如果不对社会创造价值', 1475, 650, { size: 30, color: C.dim, align: 'c' });
  s.text('企业就没有\n存在的必要', 1475, 800, { size: 60, bold: true, align: 'c', lh: 1.1 });
  return s;
}

/* 04 · The barrel */
function barrel() {
  const s = frame(new Slide(
    '所以，任何人的工作都跟增长相关。\n\n产品、研发、市场、销售、客服、运营、财务、供应链，每一块板都在决定这只桶能装多少水。增长符合木桶原理：上限由最弱的一环决定。广告投得再好，客服接不住，水就从这块短板流走了。\n\n' +
    '所以不要觉得增长只是市场部或者增长团队的事。',
  ), 0, [{ t: '增长的上限，是' }, { t: '最弱的一环', color: C.hot }], 4);

  const names = ['产品', '研发', '市场', '销售', '客服', '运营', '财务', '供应链'];
  const heights = [540, 500, 520, 480, 330, 470, 510, 490];
  const x0 = 200, w = 86, step = 96, base = 900, level = base - Math.min(...heights);
  names.forEach((_, i) => s.rect(x0 + i * step, base - heights[i], w, heights[i], { fill: C.panel2, r: 10 }));
  s.rect(x0, level, step * names.length - (step - w), base - level, { fill: C.cool, fillAlpha: 0.3 });
  names.forEach((name, i) => {
    const weak = heights[i] === Math.min(...heights);
    s.rect(x0 + i * step, base - heights[i], w, heights[i], { stroke: weak ? C.hot : C.mute, sw: weak ? 4 : 2, r: 10 });
    s.text(name, x0 + i * step + w / 2, 944, { size: 24, color: weak ? C.hot : C.dim, bold: weak, align: 'c' });
  });
  [640, 840].forEach((y) => s.line(x0 - 10, y, x0 + step * names.length - (step - w) + 10, y, { stroke: C.mute, sw: 4 }));
  s.line(x0, level, 1060, level, { stroke: C.hot, sw: 3, dash: 'dash' });

  s.text('所有人的工作', 1100, 360, { size: 34, color: C.dim });
  s.text('都在影响增长', 1096, 440, { size: 64, bold: true });
  s.text('水位 = 最短的那块板', 1100, level, { size: 34, bold: true, color: C.hot });
  return s;
}

/* 05 · Rowing upstream */
function upstream() {
  const s = frame(new Slide(
    '增长如逆水行舟，不进则退。\n\n站着不动，并不是保持原位，而是在后退。因为水在流：对手在进步，用户的需求和习惯在变，渠道和平台的规则也在变。\n\n' +
    '原因是：所有开放市场都是动态的，而且是充分竞争的。今天的优势，明天就会被追平。',
  ), 0, [{ t: '增长如' }, { t: '逆水行舟', color: C.hot }, { t: '，不进则退' }], 5);

  s.rect(100, 380, 1720, 460, { fill: C.panel, r: 40 });
  [430, 790].forEach((y) => [1700, 1450, 1200, 950, 700, 450].forEach((x) => s.line(x, y, x - 140, y, { stroke: C.mute, sw: 3, arrow: 'end' })));
  const boat = (dx, ghost) => {
    const st = ghost ? { stroke: C.mute, sw: 3, dash: 'dash' } : null;
    s.path([['M', 880 + dx, 600], ['L', 1080 + dx, 600], ['L', 1040 + dx, 650], ['L', 920 + dx, 650], ['Z']], st ?? { fill: C.hot });
    s.line(975 + dx, 600, 975 + dx, 470, st ?? { stroke: C.ink, sw: 4 });
    s.path([['M', 982 + dx, 480], ['L', 982 + dx, 590], ['L', 1062 + dx, 590], ['Z']], st ?? { fill: C.ink });
  };
  boat(-380, true);
  boat(0, false);
  s.line(1110, 625, 1360, 625, { stroke: C.hot, sw: 6, arrow: 'end' });
  s.text('进', 1400, 625, { size: 72, bold: true, color: C.hot });
  s.line(860, 625, 720, 625, { stroke: C.mute, sw: 4, dash: 'dash', arrow: 'end' });
  s.text('退', 470, 625, { size: 72, bold: true, color: C.mute, align: 'r' });
  s.text('水流：对手在进步，用户在变化', 100, 880, { size: 26, color: C.mute });
  s.text([{ t: '因为所有开放市场，都是 ', color: C.dim }, { t: '动态且充分竞争', bold: true }, { t: ' 的', color: C.dim }], 960, 966, { size: 40, align: 'c' });
  return s;
}

/* 06 · Open or not */
function openMarket() {
  const s = frame(new Slide(
    '那什么是开放市场？市场是否开放，取决于宏观政策。\n\n能源、军工这类在强政策管控下的行业，进入门槛由政策决定，竞争方式也不一样，可以视为非开放市场。教育在双减之后，学科类校外培训受到严格限制，也成了强管控的市场。\n\n' +
    '除此之外的绝大多数市场，都是开放的，都适用逆水行舟。',
  ), 0, [{ t: '市场是否开放，取决于' }, { t: '宏观政策', color: C.hot }], 6);

  s.rect(100, 290, 1000, 650, { fill: C.panel, r: 30 });
  s.text('开放市场', 150, 355, { size: 44, bold: true });
  s.text('动态 · 充分竞争', 150, 412, { size: 26, color: C.dim });
  const rnd = seeded(5);
  for (let i = 0; i < 42; i++) {
    const x = 190 + rnd() * 840, y = 490 + rnd() * 400, a = rnd() * 360, len = 28 + rnd() * 34;
    const [tx, ty] = polar(x, y, -len, a);
    s.line(tx, ty, x, y, { stroke: C.mute, sw: 2.5, alpha: 0.7 });
    s.circle(x, y, 9, { fill: i % 8 === 0 ? C.hot : C.ink });
  }

  s.text('强政策管控', 1250, 334, { size: 44, bold: true });
  s.rect(1250, 420, 520, 340, { stroke: C.ink, sw: 4, dash: 'dash', r: 8 });
  [[1360, 530], [1500, 500], [1640, 560], [1420, 660], [1580, 680]].forEach(([x, y]) => s.circle(x, y, 9, { fill: C.dim }));
  chip(s, '政策', 1510, 420, { size: 26, fill: C.hot, color: C.bg, bold: true });
  let x = 1250;
  ['能源', '军工', '双减后的教育'].forEach((t) => { const w = measure(t, 26) + 44; chip(s, t, x + w / 2, 836, { size: 26, fill: C.panel2, w }); x += w + 16; });
  s.text('可以视为非开放市场', 1250, 912, { size: 26, color: C.mute });
  return s;
}

/* 07 · Three stages */
function threeStages() {
  const s = frame(new Slide(
    '增长工作可以拆成三段：传播、转化、交付。\n\n传播对应产品外的内容，比如广告、社媒、KOL；转化对应产品内的内容和功能，比如落地页、新手引导、付费墙；交付对应产品和服务本身。\n\n' +
    '注意那条虚线：传播发生在产品之外，转化和交付发生在产品之内。做增长，必须同时跨过这条边界。',
  ), 1, [{ t: '增长工作的' }, { t: '三段式', color: C.hot }], 7);

  s.rect(700, 310, 1100, 500, { stroke: C.mute, sw: 2.5, dash: 'dash', r: 36 });
  s.rect(724, 292, 116, 36, { fill: C.bg });
  s.text('产品之内', 734, 310, { size: 24, color: C.mute });
  [['传播', '产品外内容', 160], ['转化', '产品内容 · 功能', 740], ['交付', '产品和服务', 1320]].forEach(([name, maps, x], i) => {
    s.rect(x, 370, 440, 280, { fill: i === 0 ? C.panel2 : C.panel, r: 30 });
    s.text(String(i + 1).padStart(2, '0'), x + 36, 410, { size: 24, color: C.mute });
    s.text(name, x + 220, 515, { size: 96, bold: true, align: 'c' });
    s.text(maps, x + 220, 726, { size: 32, color: C.dim, align: 'c' });
  });
  s.line(612, 510, 730, 510, { stroke: C.hot, sw: 5, arrow: 'end' });
  s.line(1192, 510, 1310, 510, { stroke: C.hot, sw: 5, arrow: 'end' });
  s.text('Reach  →  Convert  →  Deliver', 960, 910, { size: 30, color: C.mute, spacing: 2, align: 'c' });
  return s;
}

/* 08 · Pain points meet selling points */
function painSell() {
  const s = frame(new Slide(
    '先看传播。传播的核心，是痛点和卖点的对应。\n\n左边是用户侧：什么人群，有什么痛点。右边是产品侧：我们创造了什么价值，提炼成什么卖点。\n\n' +
    '两边对上，中间契合的这块，就能产出出色的品牌内容。只讲卖点不讲痛点，是自说自话；只讲痛点没有卖点，是贩卖焦虑。',
  ), 1, [{ t: '传播：' }, { t: '痛点', color: C.hot }, { t: '和' }, { t: '卖点', color: C.cool }, { t: '的对应' }], 8);

  const L = [760, 590], R = [1160, 590], r = 280;
  s.circle(...L, r, { fill: C.hot, fillAlpha: 0.08, stroke: C.hot, sw: 3 });
  s.circle(...R, r, { fill: C.cool, fillAlpha: 0.08, stroke: C.cool, sw: 3 });
  const half = (Math.acos(200 / r) * 180) / Math.PI;
  const lens = [...arcSegs(...R, r, 180 + half, 180 - half), ...arcSegs(...L, r, half, -half).slice(1), ['Z']];
  s.path(lens, { fill: C.ink, fillAlpha: 0.14 });
  s.text('人群', 610, 500, { size: 34, color: C.dim, align: 'c' });
  s.line(610, 534, 610, 580, { stroke: C.mute, sw: 3, arrow: 'end' });
  s.text('痛点', 610, 640, { size: 72, bold: true, color: C.hot, align: 'c' });
  s.text('价值', 1310, 500, { size: 34, color: C.dim, align: 'c' });
  s.line(1310, 534, 1310, 580, { stroke: C.mute, sw: 3, arrow: 'end' });
  s.text('卖点', 1310, 640, { size: 72, bold: true, color: C.cool, align: 'c' });
  s.text('契合', 960, 590, { size: 44, bold: true, align: 'c' });
  s.text('用户侧', 440, 590, { size: 26, color: C.mute, align: 'r' });
  s.text('产品侧', 1480, 590, { size: 26, color: C.mute });
  s.text([{ t: '契合 = ', color: C.dim }, { t: '出色的品牌内容', bold: true }], 960, 950, { size: 46, align: 'c' });
  return s;
}

/* 09 · Leverage */
function leverage() {
  const s = frame(new Slide(
    '传播的第二个关键是杠杆：用更少的精力和预算，撬动更多的人、内容和曝光。\n\n举个例子：在质量、品牌调性和目标人群都可控的范围内，投放 100 个 KOC。不用指望每一条都爆，只要其中 10% 的内容超出中位数预期，整体就赚了。\n\n' +
    '杠杆的前提是范围可控，否则撬动的只是噪音。',
  ), 1, [{ t: '传播的' }, { t: '杠杆', color: C.hot }], 9);

  // the lever
  const A = [170, 860], B = [990, 590], at = (x) => A[1] + ((x - A[0]) / (B[0] - A[0])) * (B[1] - A[1]);
  s.path([['M', 810, 652], ['L', 870, 770], ['L', 750, 770], ['Z']], { fill: C.mute });
  s.line(700, 772, 920, 772, { stroke: C.mute, sw: 2 });
  s.line(...A, ...B, { stroke: C.ink, sw: 10 });
  s.rect(180, at(215) - 78, 70, 70, { fill: C.hot, r: 8 });
  s.line(215, 680, 215, 754, { stroke: C.hot, sw: 4, arrow: 'end' });
  s.text('更少的精力和预算', 150, 930, { size: 26, color: C.dim });
  [['人', 840, at(840) - 66], ['内容', 958, at(958) - 66], ['曝光', 899, Math.min(at(840), at(958)) - 66 - 112]].forEach(([t, x, y]) => {
    s.circle(x, y, 58, { fill: C.panel2, stroke: C.ink, sw: 2.5 });
    s.text(t, x, y, { size: 30, bold: true, align: 'c' });
  });
  s.text('更多的人、内容、曝光', 899, 330, { size: 30, bold: true, align: 'c' });

  // 100 KOC, 10 outperform
  s.rect(1110, 290, 710, 650, { fill: C.panel, r: 30 });
  s.text('投放 100 个 KOC', 1160, 350, { size: 34, bold: true });
  s.text('在质量、品牌和人群范围内', 1160, 396, { size: 22, color: C.mute });
  const rnd = seeded(23), hits = new Set();
  while (hits.size < 10) hits.add(Math.floor(rnd() * 100));
  for (let i = 0; i < 100; i++) {
    const x = 1218 + (i % 10) * 46, y = 456 + Math.floor(i / 10) * 44;
    if (hits.has(i)) glow(s, x, y, 12, C.hot);
    else s.circle(x, y, 9, { fill: C.mute, fillAlpha: 0.7 });
  }
  s.text([{ t: '10%', color: C.hot, bold: true }, { t: ' 的内容超出中位数预期' }], 1160, 900, { size: 30 });
  return s;
}

export const part1 = () => [cover(), map(), principle(), lifeline(), barrel(), upstream(), openMarket(), threeStages(), painSell(), leverage()];
