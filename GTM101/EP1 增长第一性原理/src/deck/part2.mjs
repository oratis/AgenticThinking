// Slides 10–19: conversion, delivery, markets, tactics, infrastructure and the close.
import { Slide, C, glow, chip, measure, bez } from './lib.mjs';
import { frame, seeded } from './part1.mjs';

/* 10 · Two pipelines */
function pipelines() {
  const s = frame(new Slide(
    '再看转化。转化的整体基础，是先把两条链路设计好。\n\n一条是转化链路：从曝光、点击、落地页、注册到付费，每一步怎么设计。另一条是数据统计链路：每一步都要有统计和回传，看得到曝光量、点击率、到达率、注册率、付费率。\n\n' +
    '你可以牵牛到河边，但不能强迫牛喝水。我们能做的，是把通往河边的路修好，并且看清楚每一步有多少人走了下去。',
  ), 1, [{ t: '转化：先修好' }, { t: '两条链路', color: C.hot }], 10);

  const xs = [430, 730, 1030, 1330, 1630], y1 = 430, y2 = 650;
  s.text('转化链路', 100, y1, { size: 32, bold: true });
  s.text('数据链路', 100, y2, { size: 32, bold: true, color: C.cool });
  s.line(xs[0], y2, xs.at(-1), y2, { stroke: C.cool, sw: 3, dash: 'dash' });
  ['曝光', '点击', '落地页', '注册', '付费'].forEach((t, i) => {
    const x = xs[i];
    if (i < xs.length - 1) s.line(x + 66, y1, xs[i + 1] - 70, y1, { stroke: C.mute, sw: 4, arrow: 'end' });
    s.line(x, y1 + 66, x, y2 - 18, { stroke: C.cool, sw: 2.5, dash: 'dot' });
    s.circle(x, y1, 62, i === 4 ? { fill: C.hot } : { fill: C.panel2, stroke: C.ink, sw: 2.5 });
    s.text(t, x, y1, { size: 28, bold: true, color: i === 4 ? C.bg : C.ink, align: 'c' });
    s.circle(x, y2, 12, { fill: C.cool });
    s.text(['曝光量', '点击率', '到达率', '注册率', '付费率'][i], x, y2 + 50, { size: 22, color: C.dim, align: 'c' });
  });
  s.text('你可以牵牛到河边，但不能强迫牛喝水', 960, 862, { size: 46, bold: true, align: 'c' });
  s.text('把路修好，把每一步看清', 960, 938, { size: 26, color: C.dim, align: 'c' });
  return s;
}

/* 11 · Where the billing point sits */
function billing() {
  const s = frame(new Slide(
    '广告业有一句老话：我知道 90% 的预算浪费了，但我不知道浪费在哪。（这句话通常被归在百货商店老板约翰·沃纳梅克名下，原话是“一半”。）\n\n' +
    '浪费在哪，关键看计费点在哪里：按曝光、按点击还是按转化付费。计费点之前的筛选，是不花钱的。\n\n' +
    '所以物料要从产品内的价值衍生出来。物料越精准，越能在计费点之前筛出目标人群，非目标人群根本不会点进来。',
  ), 1, [{ t: '预算浪费在哪？先看' }, { t: '计费点', color: C.hot }], 11);

  s.text('“我知道 90% 的预算浪费了，但不知道浪费在哪。”', 100, 282, { size: 30, color: C.dim, italic: true });
  const rnd = seeded(31);
  for (let i = 0; i < 38; i++) {
    const target = rnd() < 0.34;
    s.circle(140 + rnd() * 380, 420 + rnd() * 380, 10, { fill: target ? C.hot : C.mute });
  }
  // the sieve
  s.rect(590, 380, 40, 440, { stroke: C.ink, sw: 3, r: 6 });
  for (let y = 420; y < 820; y += 40) s.line(590, y, 630, y, { stroke: C.ink, sw: 3 });
  s.text('精准物料', 610, 340, { size: 30, bold: true, align: 'c' });
  s.text('来自产品内价值', 610, 866, { size: 22, color: C.dim, align: 'c' });
  [470, 560, 650, 740].forEach((y) => s.circle(562, y, 10, { fill: C.mute, fillAlpha: 0.45 }));
  for (let i = 0; i < 12; i++) s.circle(690 + rnd() * 280, 440 + rnd() * 340, 10, { fill: C.hot });
  // billing point
  s.line(1040, 372, 1040, 862, { stroke: C.hot, sw: 4 });
  chip(s, '计费点', 1040, 344, { size: 26, fill: C.hot, color: C.bg, bold: true });
  s.text('物料越精准', 1120, 530, { size: 64, bold: true });
  s.text([{ t: '越能筛出' }, { t: '目标人群', color: C.hot }], 1120, 630, { size: 64, bold: true });
  s.text('在计费点之前完成筛选', 1124, 730, { size: 28, color: C.dim });
  return s;
}

/* 12 · Late churn is better churn */
function lateChurn() {
  const s = frame(new Slide(
    '第二个观察：用户的流失，越靠后越有助于转化。\n\n因为越到后方，用户获取的关于产品的认知就越多。在曝光阶段流失的人，几乎没留下任何认知；在注册之后流失的人，已经了解产品，下一次再看到我们，转化会容易得多。\n\n' +
    '所以不要只看漏斗的总转化率，还要看流失发生在哪一段。',
  ), 1, [{ t: '流失，' }, { t: '越靠后越好', color: C.cool }], 12);

  const names = ['曝光', '点击', '落地页', '注册', '付费'], hs = [420, 310, 230, 170, 120], cy = 610;
  names.forEach((t, i) => {
    const x = 200 + i * 320;
    s.rect(x, cy - hs[i] / 2, 220, hs[i], { fill: i === 4 ? C.cool : C.panel2, r: 14 });
    s.text(t, x + 110, 858, { size: 28, color: C.dim, align: 'c' });
    s.rect(x, 904, 220, 26, { fill: C.cool, fillAlpha: [0.12, 0.3, 0.5, 0.72, 0.95][i], r: 13 });
  });
  s.text('用户对产品的认知', 200, 968, { size: 24, color: C.mute });
  s.text('越来越多 →', 1700, 968, { size: 24, color: C.cool, align: 'r' });
  s.line(310, cy - 216, 310, 322, { stroke: C.mute, sw: 3, arrow: 'end' });
  s.text([{ t: '前段流失', bold: true }, { t: '  认知≈0', color: C.mute }], 334, 332, { size: 28 });
  s.line(1270, cy - 91, 1270, 450, { stroke: C.cool, sw: 3, arrow: 'end' });
  s.text([{ t: '后段流失', bold: true, color: C.cool }, { t: '  已经了解产品', color: C.dim }], 1294, 460, { size: 28 });
  return s;
}

/* 13 · Delivery is growth too */
function delivery() {
  const s = frame(new Slide(
    '第三段是交付。\n\n交付不只是把产品交到用户手里。产品本身的设计，加上围绕产品的运营、服务、内容，全部是增长的一部分。\n\n' +
    '用户留下来、再次购买、推荐给别人，都发生在交付这一段。交付做不好，前面传播和转化花的钱就会漏掉。',
  ), 1, [{ t: '交付，也是' }, { t: '增长', color: C.hot }], 13);

  const cx = 660, cy = 630;
  s.circle(cx, cy, 330, { stroke: C.hot, sw: 4 });
  s.circle(cx, cy, 230, { stroke: C.mute, sw: 2 });
  s.circle(cx, cy, 120, { fill: C.panel2, stroke: C.ink, sw: 3 });
  s.text('产品\n设计', cx, cy, { size: 40, bold: true, align: 'c', lh: 1.1 });
  [['运营', -90], ['服务', 30], ['内容', 150]].forEach(([t, a]) => {
    const x = cx + 230 * Math.cos((a * Math.PI) / 180), y = cy + 230 * Math.sin((a * Math.PI) / 180);
    chip(s, t, x, y, { size: 30, fill: C.bg, stroke: C.ink, bold: true });
  });
  chip(s, '增长', cx, cy - 330, { size: 30, fill: C.hot, color: C.bg, bold: true });
  s.text('产品设计，加上围绕产品的运营、服务、内容', 1150, 500, { size: 32, color: C.dim });
  s.text('全部是增长\n的一部分', 1146, 680, { size: 84, bold: true, lh: 1.05 });
  return s;
}

/* 14 · Red ocean, blue ocean */
function oceans() {
  const s = frame(new Slide(
    '选市场。\n\n红海里，大家抢的是同一批用户，比的是谁更早。要提前定位新的市场变量和流量热点，在热点起来之前站好位置，等人群涌进来的时候，我们已经在那里了。\n\n' +
    '蓝海里，竞争少，但需求藏得深。要找到信息差和长尾需求：别人还不知道的，或者大公司看不上的那一截长尾。',
  ), 2, [{ t: '市场：' }, { t: '红海', color: C.hot }, { t: '与' }, { t: '蓝海', color: C.cool }], 14);

  // red ocean: get there before the hotspot peaks
  s.rect(100, 290, 840, 650, { fill: C.panel, r: 30 });
  s.text('红海', 150, 365, { size: 60, bold: true, color: C.hot });
  s.text('→ 提前定位', 300, 370, { size: 30, color: C.dim });
  const q1 = [[160, 820], [400, 810], [520, 480], [640, 470]], q2 = [[640, 470], [740, 462], [800, 560], [900, 600]];
  const rnd = seeded(41);
  for (let i = 0; i < 44; i++) {
    const x = 610 + rnd() * 290, y = 600 + rnd() * 240;
    s.circle(x, y, 8, { fill: C.mute, fillAlpha: 0.75 });
  }
  s.path([['M', ...q1[0]], ['C', ...q1[1], ...q1[2], ...q1[3]], ['C', ...q2[1], ...q2[2], ...q2[3]]], { stroke: C.ink, sw: 4 });
  const early = bez(...q1, 0.55);
  glow(s, ...early, 13, C.hot);
  s.text('提前', early[0] - 34, early[1] - 6, { size: 32, bold: true, color: C.hot, align: 'r' });
  s.text('热点', 640, 428, { size: 24, color: C.mute, align: 'c' });
  let x = 150;
  ['新市场变量', '流量热点'].forEach((t) => { const w = measure(t, 26) + 44; chip(s, t, x + w / 2, 892, { size: 26, fill: C.panel2, w }); x += w + 16; });

  // blue ocean: the long tail
  s.rect(980, 290, 840, 650, { fill: C.panel, r: 30 });
  s.text('蓝海', 1030, 365, { size: 60, bold: true, color: C.cool });
  s.text('→ 找到', 1180, 370, { size: 30, color: C.dim });
  const q = [[1040, 440], [1110, 740], [1260, 790], [1780, 815]], base = 840;
  const area = (t0, t1) => {
    const pts = [];
    for (let t = t0; t <= t1 + 1e-9; t += 0.02) pts.push(bez(...q, t));
    return [['M', pts[0][0], base], ...pts.map((p) => ['L', ...p]), ['L', pts.at(-1)[0], base], ['Z']];
  };
  s.path(area(0, 0.4), { fill: C.mute, fillAlpha: 0.2 });
  s.path(area(0.4, 1), { fill: C.cool, fillAlpha: 0.3 });
  s.path([['M', ...q[0]], ['C', ...q[1], ...q[2], ...q[3]]], { stroke: C.ink, sw: 4 });
  s.line(1030, base, 1790, base, { stroke: C.mute, sw: 2 });
  s.text('头部', 1110, 520, { size: 24, color: C.mute });
  s.text('长尾', 1600, 760, { size: 30, bold: true, color: C.cool, align: 'c' });
  x = 1030;
  ['信息差', '长尾需求'].forEach((t) => { const w = measure(t, 26) + 44; chip(s, t, x + w / 2, 892, { size: 26, fill: C.panel2, w }); x += w + 16; });
  return s;
}

/* 15 · No growth is free */
function notFree() {
  const s = frame(new Slide(
    '增长能用的手段，其实只有固定的这些，分成付费和免费两类。\n\n但没有增长是真的免费的。免费的手段花的是时间、人力和内容成本；价格补贴可以换来增长，但成本其实出在毛利上。\n\n' +
    '所以每一种手段，都要算清楚真实成本。',
  ), 2, [{ t: '没有增长是' }, { t: '真的免费', color: C.hot }, { t: '的' }], 15);

  s.text('增长的手段，只分两类', 100, 330, { size: 30, color: C.dim });
  chip(s, '付费', 190, 430, { size: 40, fill: C.panel2, w: 180, bold: true });
  chip(s, '免费', 400, 430, { size: 40, stroke: C.ink, w: 180, bold: true });
  s.text('例：价格补贴，换来增长', 100, 620, { size: 30, color: C.dim });
  s.text([{ t: '成本，出在' }, { t: '毛利', color: C.hot }], 96, 712, { size: 72, bold: true });

  // the iceberg
  s.rect(1000, 480, 820, 460, { fill: C.cool, fillAlpha: 0.07, r: 20 });
  s.line(1000, 480, 1820, 480, { stroke: C.cool, sw: 3 });
  s.path([['M', 1300, 480], ['L', 1350, 384], ['L', 1392, 404], ['L', 1432, 342], ['L', 1490, 480], ['Z']], { fill: C.ink });
  s.text('免费', 1395, 296, { size: 44, bold: true, align: 'c' });
  s.path([['M', 1230, 480], ['L', 1560, 480], ['L', 1700, 640], ['L', 1640, 860], ['L', 1420, 920], ['L', 1180, 860], ['L', 1090, 680], ['Z']], { fill: C.panel2, stroke: C.mute, sw: 2.5 });
  s.text('时间', 1290, 600, { size: 40, bold: true, color: C.dim, align: 'c' });
  s.text('人力', 1520, 610, { size: 40, bold: true, color: C.dim, align: 'c' });
  s.text('毛利', 1410, 780, { size: 60, bold: true, color: C.hot, align: 'c' });
  return s;
}

/** Seven tactics: one featured tile on the left, six small tiles on the right. */
function tactics(s, accent, featured, rest) {
  s.rect(100, 290, 660, 650, { fill: C.panel, r: 30 });
  s.text('A', 150, 350, { size: 28, bold: true, color: accent });
  s.text(featured.name, 146, 430, { size: 64, bold: true });
  featured.draw(s);
  rest.forEach(([name], i) => {
    const x = 800 + (i % 2) * 520, y = 290 + Math.floor(i / 2) * 220;
    s.rect(x, y, 500, 200, { fill: C.panel, r: 24 });
    s.text('BCDEFG'[i], x + 40, y + 48, { size: 26, bold: true, color: accent });
    s.text(name, x + 40, y + 130, { size: 34, bold: true, lh: 1.1 });
  });
}

/* 16 · Free tactics */
function freeTactics() {
  const s = frame(new Slide(
    '免费手段七种。\n\nA，SEO 和 GEO：创造高质量的内容和服务，并且对搜索引擎和 AI 友好，让它们能快速理解我们解决什么痛点、有什么卖点。GEO 是面向生成式引擎的优化，越来越多的用户通过 AI 的回答来找产品。\n\n' +
    'B，内容营销与社媒。C，产品内置裂变：分享、邀请、协作这些机制直接做在产品里。D，社区、开源与生态分发。E，渠道、应用商店与存量增长：用好已有的渠道和已有的用户。F，EDM，邮件营销。G，社区、社群和大使。',
  ), 2, [{ t: '免费', color: C.cool }, { t: '：七种手段' }], 16);
  tactics(s, C.cool, {
    name: 'SEO / GEO',
    draw: (s) => {
      s.rect(150, 560, 160, 120, { fill: C.panel2, r: 16 });
      s.text('内容\n服务', 230, 620, { size: 30, bold: true, align: 'c', lh: 1.1 });
      s.line(320, 600, 436, 548, { stroke: C.mute, sw: 3, arrow: 'end' });
      s.line(320, 640, 436, 692, { stroke: C.mute, sw: 3, arrow: 'end' });
      s.circle(500, 540, 56, { stroke: C.cool, sw: 3 });
      s.text('AI', 500, 540, { size: 30, bold: true, align: 'c' });
      s.circle(500, 700, 56, { stroke: C.cool, sw: 3 });
      s.text('搜索', 500, 700, { size: 28, bold: true, align: 'c' });
      s.line(566, 560, 610, 600, { stroke: C.mute, sw: 3, arrow: 'end' });
      s.line(566, 680, 610, 640, { stroke: C.mute, sw: 3, arrow: 'end' });
      s.text('痛点\n卖点', 626, 620, { size: 32, bold: true, color: C.cool, lh: 1.1 });
      s.text('高质量，对 AI 和搜索引擎友好', 150, 860, { size: 26, color: C.dim });
    },
  }, [['内容营销 · 社媒'], ['产品内置裂变'], ['社区 · 开源\n生态分发'], ['渠道 · 应用商店\n存量增长'], ['EDM'], ['社区 · 社群 · 大使']]);
  return s;
}

/* 17 · Paid tactics */
function paidTactics() {
  const s = frame(new Slide(
    '付费手段也是七种。\n\nA，广告：围绕痛点和卖点制作物料，完善数据和目标通路，辅助平台定向目标人群，设定 A/B test，再做预算测试，逐步放量。\n\n' +
    'B，KOL、KOC 合作。C，内容加热：给已经跑出来的内容追加预算。D，链接投放。E，生态 Affiliate：按效果分成的联盟分发。F，PR：付费媒体和生态位赞助。G，付费激励裂变：用奖励驱动用户邀请用户。',
  ), 2, [{ t: '付费', color: C.hot }, { t: '：七种手段' }], 17);
  tactics(s, C.hot, {
    name: '广告',
    draw: (s) => {
      const steps = ['物料：围绕痛点和卖点', '数据和目标通路', '定向目标人群', 'A/B test', '预算测试'];
      s.line(170, 530, 170, 850, { stroke: C.line, sw: 3 });
      steps.forEach((t, i) => {
        const y = 530 + i * 80;
        s.circle(170, y, 12, { fill: i === steps.length - 1 ? C.hot : C.ink });
        s.text(t, 206, y, { size: 30, color: i === steps.length - 1 ? C.hot : C.ink, bold: i === steps.length - 1 });
      });
    },
  }, [['KOL / KOC 合作'], ['内容加热'], ['链接投放'], ['生态 Affiliate'], ['PR · 付费媒体\n生态位赞助'], ['付费激励裂变']]);
  return s;
}

/* 18 · Shared infrastructure */
function infra() {
  const s = frame(new Slide(
    '基建。\n\n每个项目都单独建一套数据分析、投放账号、支付，是巨大的浪费。应该在增长中台上把基建收拢：数据分析、人群 ID 回传打通、市场调研、支付、财税、投放账号、物料创建、A/B test。\n\n' +
    '同时，各个项目之间要互相交流、互通有无：一个项目跑通的打法和素材，别的项目可以直接借鉴。',
  ), 3, [{ t: '基建：收拢到' }, { t: '增长中台', color: C.hot }], 18);

  [310, 810, 1310].forEach((x, i) => {
    s.rect(x, 300, 300, 180, { fill: C.panel2, r: 24 });
    s.text(`项目 ${'ABC'[i]}`, x + 150, 390, { size: 38, bold: true, align: 'c' });
    s.line(x + 150, 480, x + 150, 636, { stroke: C.mute, sw: 3 });
  });
  [[620, 800], [1120, 1300]].forEach(([a, b]) => s.line(a, 390, b, 390, { stroke: C.cool, sw: 3, arrow: 'both' }));
  s.text('互通有无', 960, 548, { size: 28, bold: true, color: C.cool, align: 'c' });

  s.rect(200, 640, 1520, 270, { fill: C.panel, stroke: C.hot, sw: 3, r: 30 });
  s.text('增长中台', 250, 700, { size: 40, bold: true, color: C.hot });
  [['数据分析', '人群 ID 回传', '市场调研', '投放账号'], ['物料创建', 'A/B test', '支付', '财税']].forEach((row, r) =>
    row.forEach((t, i) => chip(s, t, 430 + i * 360, 782 + r * 78, { size: 28, fill: C.panel2, w: 320, h: 60, r: 14 })));
  s.text('避免每个项目单独建设、浪费资源', 960, 968, { size: 26, color: C.dim, align: 'c' });
  return s;
}

/* 19 · Markets are run, not made */
function closing() {
  const s = frame(new Slide(
    '最后一句话：市场是跑出来的，不是做出来的。\n\n没有人能坐在办公室里把市场设计出来。很多尝试会停在半路，这很正常，但不要轻易放弃任何一种可能性。全力以赴，把那条路跑出来。',
  ), 3, null, 19);

  const O = [180, 960];
  [[520, 780], [700, 890], [900, 740], [1010, 840], [1110, 620], [1270, 740], [1370, 540], [1530, 660], [1650, 870]].forEach((E) => {
    const c1 = [O[0] + (E[0] - O[0]) * 0.4, O[1]], c2 = [E[0] - (E[0] - O[0]) * 0.3, E[1] + (O[1] - E[1]) * 0.2];
    s.path([['M', ...O], ['C', ...c1, ...c2, ...E]], { stroke: C.mute, sw: 2.5, alpha: 0.8 });
    s.circle(...E, 7, { fill: C.mute });
  });
  s.path([['M', ...O], ['C', 760, 960, 1360, 760, 1760, 300]], { stroke: C.hot, sw: 6 });
  glow(s, 1760, 300, 16, C.hot);
  s.circle(...O, 12, { fill: C.ink });

  s.text('市场是跑出来的', 96, 330, { size: 104, bold: true });
  s.text('不是做出来的', 96, 480, { size: 104, bold: true, color: C.dim });
  s.text('不要轻易放弃任何一种可能性，全力以赴', 104, 612, { size: 36 });
  return s;
}

export const part2 = () => [pipelines(), billing(), lateChurn(), delivery(), oceans(), notFree(), freeTactics(), paidTactics(), infra(), closing()];
