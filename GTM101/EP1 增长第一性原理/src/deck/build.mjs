// Builds the editable deck, the offline preview and the speaker notes from one source.
//   node deck/build.mjs                    deck, preview and notes
//   node deck/build.mjs --qa <dir>         also one HTML page per slide, for visual checks
//   node deck/build.mjs --figures <dir>    also one light-theme HTML page per slide, for article figures
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PptxGenJS from 'pptxgenjs';
import { toSVG, toPptx, setTheme, FONT } from './lib.mjs';
import { part1 } from './part1.mjs';
import { part2 } from './part2.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const NAME = 'GTM101-EP1-增长第一性原理';
const arg = (flag) => { const i = process.argv.indexOf(flag); return i > 0 ? path.resolve(process.argv[i + 1]) : null; };
const qa = arg('--qa'), figures = arg('--figures');

const build = () => [...part1(), ...part2()];
const slides = build();
const titles = ['增长第一性原理', '今天讲四件事', '增长的第一性原理', '增长，是企业的生命线', '增长的上限，是最弱的一环', '增长如逆水行舟，不进则退',
  '市场是否开放，取决于宏观政策', '增长工作的三段式', '传播：痛点和卖点的对应', '传播的杠杆', '转化：先修好两条链路', '预算浪费在哪？先看计费点',
  '流失，越靠后越好', '交付，也是增长', '市场：红海与蓝海', '没有增长是真的免费的', '免费：七种手段', '付费：七种手段', '基建：收拢到增长中台', '市场是跑出来的，不是做出来的'];
if (titles.length !== slides.length) throw new Error(`titles (${titles.length}) and slides (${slides.length}) differ`);

const page = (svg, bg) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:${bg}}svg{display:block;width:100vw;height:100vh}</style>${svg}`;

// 1 · editable deck
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.title = '增长第一性原理 · GTM101 EP1';
pptx.author = 'Oratis';
pptx.theme = { headFontFace: FONT, bodyFontFace: FONT };
for (const slide of slides) toPptx(slide, pptx.addSlide());
await pptx.writeFile({ fileName: path.join(root, `${NAME}.pptx`) });

// 2 · speaker notes
const md = ['# GTM101 EP1 · 增长第一性原理', '', 'Oratis', '',
  `共 ${slides.length} 页（含封面）。以下文字同时保存在演示文件每一页的演讲者备注里。`, ''];
slides.forEach((s, i) => md.push(`## ${String(i).padStart(2, '0')} · ${titles[i]}`, '', s.notes, ''));
await fs.writeFile(path.join(root, `${NAME}.md`), md.join('\n'));

// 3 · offline preview
const svgs = slides.map((slide) => toSVG(slide));
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>增长第一性原理 · GTM101 EP1</title>
<style>
html,body{margin:0;background:#000;color:#a1a1aa;font:15px/1.6 'PingFang SC',system-ui,sans-serif}
.s{display:none;height:100vh;align-items:center;justify-content:center;flex-direction:column}
.s.on{display:flex}.s svg{max-width:100vw;max-height:100vh;aspect-ratio:16/9;width:100%}
.n{display:none;position:fixed;left:0;right:0;bottom:0;max-height:38vh;overflow:auto;background:#16161bee;color:#f5f5f7;padding:20px 28px;white-space:pre-wrap;box-sizing:border-box}
body.notes .s.on .n{display:block}
#hint{position:fixed;right:14px;top:10px;font-size:12px;opacity:.5}
body.read .s{display:flex;height:auto;margin-bottom:8px}body.read .n{display:block;position:static;max-height:none}
@media(max-width:800px){.s{display:flex;height:auto;margin-bottom:8px}.n{display:block;position:static;max-height:none}#hint{display:none}}
@media print{.s{display:flex;height:auto;page-break-after:always}.n,#hint{display:none!important}}
</style>
<div id="hint">← → 翻页 · N 备注 · R 连续阅读</div>
${svgs.map((svg, i) => `<section class="s${i ? '' : ' on'}">${svg}<div class="n">${esc(slides[i].notes)}</div></section>`).join('\n')}
<script>
const s=[...document.querySelectorAll('.s')];let i=Math.min(s.length-1,Math.max(0,(+location.hash.slice(1)||0)));
const go=n=>{s[i].classList.remove('on');i=Math.max(0,Math.min(s.length-1,n));s[i].classList.add('on');history.replaceState(0,'','#'+i)};go(i);
addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key))go(i+1);else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))go(i-1);
else if(e.key==='n'||e.key==='N')document.body.classList.toggle('notes');else if(e.key==='r'||e.key==='R')document.body.classList.toggle('read')});
addEventListener('click',e=>{if(!document.body.classList.contains('read'))go(i+(e.clientX>innerWidth/2?1:-1))});
</script></html>`;
await fs.writeFile(path.join(root, `${NAME}.html`), html);

if (qa) {
  await fs.mkdir(qa, { recursive: true });
  await Promise.all(svgs.map((svg, i) => fs.writeFile(path.join(qa, `slide-${String(i).padStart(2, '0')}.html`), page(svg, '#000'))));
  // one single-slide deck per page, so Quick Look can render every page of the real file format
  for (const [i, slide] of slides.entries()) {
    const one = new PptxGenJS();
    one.layout = 'LAYOUT_WIDE';
    toPptx(slide, one.addSlide());
    await one.writeFile({ fileName: path.join(qa, `page-${String(i).padStart(2, '0')}.pptx`) });
  }
}
if (figures) {
  // light theme; content figures drop the empty head band (1920 × 940), the cover gets 2.35:1 and 1:1 crops
  setTheme('light');
  const light = build();
  await fs.mkdir(figures, { recursive: true });
  const fig = (name, slide, vb) => fs.writeFile(path.join(figures, `${name}.html`), page(toSVG(slide, vb), '#F3EEE2'));
  await Promise.all(light.map((slide, i) => fig(`fig-${String(i).padStart(2, '0')}`, slide, [0, 110, 1920, 940])));
  await fig('cover-wide', light[0], [0, 132, 1920, 817]);
  await fig('cover-square', light[0], [1040, 180, 720, 720]);
  setTheme('dark');
}
console.log(`Built ${slides.length} slides → ${NAME}.pptx, .html, .md`);
