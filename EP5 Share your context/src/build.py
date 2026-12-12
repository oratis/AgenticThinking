#!/usr/bin/env python3
"""Build EP05 as portable HTML. Python standard library only."""
from pathlib import Path
from html import escape
from html.parser import HTMLParser
import base64, json
from content import SLIDES, STATES

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
SHA = "a468f50bfc6c33c04d09af0fc6b337e85af07c2d"
BASE = f"https://github.com/LuddiAI/Cuddler/blob/{SHA}/"
SOURCES = {
"C01": ("01 · 项目起点与完整文档链", [("KOL 项目入口", "docs/marketing/kol-system/README.md"), ("主设计 §1", "docs/marketing/kol-system/design.md#L23")]),
"C02": ("02 · What / Why / How 与拍板", [("背景、目标与分工", "docs/marketing/kol-system/design.md#L35"), ("D-01…D-20", "docs/marketing/kol-system/design.md#L915")]),
"C03": ("03 · 研究如何改变方案", [("复用盘点 §2", "docs/marketing/kol-system/design.md#L67"), ("鉴权修订 §4.2", "docs/marketing/kol-system/design.md#L178")]),
"C04": ("04 · 从方案到可体验确认稿", [("U 系列原确认稿", "docs/marketing/kol-system/mockups/index.html"), ("开发与验收计划", "docs/marketing/kol-system/dev-plan.md")]),
"C05": ("05 · 暂停语义与人的 Review", [("10.08 规则修订", "docs/marketing/kol-system/dev-plan.md#L74"), ("H-1…H-6 确认稿", "docs/marketing/kol-system/mockups/held-mail.html")]),
"C06": ("06 · 回写部署与运行状态", [("评审修正与状态表", "docs/marketing/kol-system/dev-plan.md#L11"), ("10.13 首次真实外发", "docs/marketing/kol-system/dev-plan.md#L76")]),
"C07": ("07 · 索引连接项目生命周期", [("项目文档导航", "docs/marketing/kol-system/README.md#L15"), ("全仓索引", "docs/INDEX.md"), ("读取规则", "AGENTS.md")]),
"C08": ("08 · 跨设备 / Agent 交接", [("团队操作指南", "docs/marketing/kol-system/agent-guide.html"), ("kol-import Skill", ".claude/skills/kol-import/SKILL.md"), ("暴露登记", "scripts/skill-routes-manifest.json")]),
"C09": ("09 · 沟通接回统一状态", [("飞书协作设计 §7", "docs/marketing/kol-system/design.md#L366"), ("评审后的版本约束", "docs/marketing/kol-system/dev-plan.md#L56")]),
"C10": ("10 · 员工 Agent 的业务接口", [("接口契约", "docs/marketing/kol-system/agent-interface.md"), ("导入实现", "apps/api/src/app/api/admin/kol/import/route.ts"), ("只读投影", "apps/api/src/server/kol/agent-surface.ts"), ("CLI", "scripts/kol/import.mjs")]),
"G01": ("AGENTS.md 开放格式", [("agentsmd/agents.md", "https://github.com/agentsmd/agents.md")]),
"G02": ("规格驱动的工作流", [("github/spec-kit", "https://github.com/github/spec-kit")]),
"G03": ("可复用任务能力", [("anthropics/skills", "https://github.com/anthropics/skills")]),
"G04": ("Agent 应用之间的协作协议", [("a2aproject/A2A", "https://github.com/a2aproject/A2A")]),
}

def url(path):
    return path if path.startswith("https://") else BASE + path

def links(ids):
    return "　".join(f'<a href="{escape(url(path))}" target="_blank" rel="noopener noreferrer">{escape(label)} ↗</a>' for i in ids for label, path in SOURCES[i][1])

art_file = HERE / "poster" / "context-art.png"
art = "data:image/png;base64," + base64.b64encode(art_file.read_bytes()).decode()
case_index = "".join(f'<div><b>{escape(SOURCES[key][0])}</b><p>{links([key])}</p></div>' for key in SOURCES if key.startswith("C"))
sections = []
for i, s in enumerate(SLIDES, 1):
    body = s["body"].replace("@@ART@@", art).replace("@@CASE_INDEX@@", case_index)
    notes = "".join(f"<p>{escape(p)}</p>" for p in s["notes"].split("\n\n"))
    sources = links(s["refs"])
    if sources:
        notes += '<p class="note-sources">依据：' + sources + '</p>'
    header = "" if s["kind"] == "cover" else f'<div class="kicker">{escape(s["chapter"])}</div><h2>{escape(s["title"])}</h2>'
    sections.append(f'''<section class="slide {s['kind']}" id="s{i:02d}" aria-label="第 {i} 页：{escape(s['title'])}">
{header}<div class="slide-body">{body}</div>
<footer><span>AGENTIC THINKING　/　EP05</span><span>{i:02d} / {len(SLIDES):02d}</span></footer>
<aside class="notes"><h3>讲解与延伸</h3>{notes}</aside></section>''')

html = (HERE / "shell.html").read_text()
html = html.replace("@@CSS@@", (HERE / "style.css").read_text()).replace("@@SLIDES@@", "\n".join(sections))
html = html.replace("@@STATES@@", json.dumps(STATES, ensure_ascii=False)).replace("@@JS@@", (HERE / "app.js").read_text())
(ROOT / "EP5-Share-your-context.html").write_text(html)

class TextOnly(HTMLParser):
    def __init__(self):
        super().__init__(); self.parts=[]
    def handle_data(self, data):
        if data.strip(): self.parts.append(data.strip())
    def handle_starttag(self, tag, attrs):
        if tag in ("p", "div", "tr", "li", "h3", "br"): self.parts.append("\n")

md = ["# EP05 · Share your context\n", "Oratis · 2026-10-28 11:00 北京时间 · Feishu / 飞书直播\n", "HTML 支持演示与连续阅读。本文件保留页面要点、完整讲解和来源。\n"]
for i, s in enumerate(SLIDES, 1):
    p=TextOnly(); p.feed(s["body"].replace("@@CASE_INDEX@@",case_index))
    lines="\n".join(line.strip() for line in " ".join(p.parts).splitlines() if line.strip())
    md.extend([f"\n## {i:02d} · {s['chapter']} · {s['title']}\n", lines, "\n\n### 讲解\n", s["notes"], "\n"])
    for key in s["refs"]:
        for label, path in SOURCES[key][1]: md.append(f"- [{label}]({url(path)})")
md.extend(["\n## 项目生命周期交互的完整内容\n"])
for title, body, output in STATES.values(): md.extend([f"### {title}\n",body,"\n"+output+"\n"])
(ROOT / "EP5-Share-your-context.md").write_text("\n".join(md))

source_md=["# 来源与事实边界\n",f"初版整理：2026-10-24；单项目主线修订：2026-10-27。Cuddler 本地核阅快照：`{SHA}`。\n", "内部引用固定到该提交，需仓库访问权限。主线统一为 KOL 外联协作系统，依据 design.md、dev-plan.md、确认稿、交接指南与接口文档；未将它另称为一份 ADR。历史数据保留原始时间窗。页面中的示范交互、Prompt 和 handoff 模板为教学整理。\n"]
source_md.append("\n## 证据层级\n\n- 设计目标和验收清单表示预期，不能据此宣称已通过。\n- 9 月 29 日部署、10 月 8 日暂停语义修订、10 月 13 日首封发送读回均按 dev-plan 历史记录呈现；本次未查询生产系统。\n- 原页面保留的早期状态与后续增补可能不同；按具体日期、取代关系和相关实现核对。\n- 首封发出不证明整体合作或增长达标；后续付款与 B2B 扩展不纳入本次主线。\n- 飞书卡片与交互界面为教学示意，不声称发送过这条消息或重新执行了项目原定 E2E。\n")
for key,(title, entries) in SOURCES.items():
    source_md.append(f"\n## {key} · {title}\n")
    source_md.extend(f"- [{label}]({url(path)})" for label,path in entries)
source_md.append("\n公开 GitHub 项目于 2026-10-24 核阅 README；未把它们表述为 Cuddler 已采用的依赖。\n")
(ROOT / "sources.md").write_text("\n".join(source_md))

poster=(HERE / "poster" / "cover.template.html").read_text().replace("@@ART@@",art)
(HERE / "poster" / "cover.html").write_text(poster)
print(f"Built {len(SLIDES)} slides, notes, source index and poster HTML")
