# EP05 · Share your context

Oratis · 2026 年 10 月 28 日（周三）11:00，北京时间 · 飞书直播

以 **Cuddler KOL 外联协作系统** 为唯一贯穿案例，沿设计、决策、确认稿、开发记录、真实运行和交接文档，讲清十个 Context 协同要点。2026-10-27 按完整项目主线修订。

## 使用

- 打开 [HTML 讲义](EP5-Share-your-context.html)：30 页，零外部运行依赖，可离线查看。
- 桌面默认演示模式：方向键 / 空格翻页，`N` 打开讲稿，`R` 连续阅读，`F` 全屏。
- 手机默认连续阅读。顶部目录可跳转；连续阅读会显示完整讲解与来源。
- 两个交互示意：KOL 暂停活动时的审批与 Held 状态、同一项目的生命周期记录。均为教学演示，不请求生产接口。
- [完整 Markdown 讲稿](EP5-Share-your-context.md) 便于修改、检索和交接。

## 文件

| 文件 | 用途 |
|---|---|
| [EP5-Share-your-context.html](EP5-Share-your-context.html) | 可翻页、连续阅读、打印的主讲义 |
| [EP5-Share-your-context.md](EP5-Share-your-context.md) | 页面要点、讲解与逐节引用 |
| [cover.jpg](cover.jpg) / [cover.png](cover.png) | 1440 × 2560 分享海报 |
| [sources.md](sources.md) | KOL 项目的十个证据入口与四个 GitHub 参考 |
| [templates/01-project-prompt.md](templates/01-project-prompt.md) | 开发前 Prompt |
| [templates/02-handoff.md](templates/02-handoff.md) | 跨设备 / 跨会话交接 |
| [templates/03-cross-session-review.md](templates/03-cross-session-review.md) | 跨会话评审 |
| [src/content.py](src/content.py) | 正文与讲稿源文件 |
| [src/poster/cover.template.html](src/poster/cover.template.html) | 可编辑海报排版 |

## 构建

Python 构建仅使用标准库：

```bash
python3 src/build.py
```

渲染使用 Playwright、Sharp 与本机 Chrome。支持通过环境变量指定依赖位置：

```bash
ARTIFACT_NODE_MODULES=/absolute/path/to/node_modules \
CHROME_PATH=/absolute/path/to/chrome \
node src/render-check.mjs
```

海报中心插图由 ImageGen 生成，标题与时间由 HTML 排版；全部内容已嵌入最终 HTML。海报延续 EP03 的黑底、荧光绿、标题与时间栏布局。

## 引用口径

Cuddler 案例来自 2026-10-24 本地仓库快照，内部链接需要仓库权限。旧案例的数字和状态保留原始日期，不当作今天的线上结论。公开参考已核阅 GitHub README，方法借鉴不等于 Cuddler 已采用对应框架。

## 主线与事实边界

- 主文档：`docs/marketing/kol-system/design.md`，包含问题、现状盘点、G1–G7 目标、D 系列决策。
- 实施追踪：`dev-plan.md`，连接设计 PR、开发 PR 栈、评审修订、部署和实际外发。
- 体验材料：`mockups/index.html` 的 U-01…U-16；`mockups/held-mail.html` 的 H-1…H-6。
- 团队交接：`agent-guide.html`、`agent-interface.md`、`kol-import` skill。
- 时间线：09.28 设计确认 → 09.29 部署但外发未开 → 10.08 暂停规则修订 → 10.13 开启外发并读回首封。

设计中的验收目标不等于已达成；首封真实发送也不等于增长达标。后续付款与 B2B 扩展未纳入主线。全部内部引用见 [来源](sources.md)。
