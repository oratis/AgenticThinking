# 来源与事实边界

初版整理：2026-10-24；单项目主线修订：2026-10-27。Cuddler 本地核阅快照：`a468f50bfc6c33c04d09af0fc6b337e85af07c2d`。

内部引用固定到该提交，需仓库访问权限。主线统一为 KOL 外联协作系统，依据 design.md、dev-plan.md、确认稿、交接指南与接口文档；未将它另称为一份 ADR。历史数据保留原始时间窗。页面中的示范交互、Prompt 和 handoff 模板为教学整理。


## 证据层级

- 设计目标和验收清单表示预期，不能据此宣称已通过。
- 9 月 29 日部署、10 月 8 日暂停语义修订、10 月 13 日首封发送读回均按 dev-plan 历史记录呈现；本次未查询生产系统。
- 原页面保留的早期状态与后续增补可能不同；按具体日期、取代关系和相关实现核对。
- 首封发出不证明整体合作或增长达标；后续付款与 B2B 扩展不纳入本次主线。
- 飞书卡片与交互界面为教学示意，不声称发送过这条消息或重新执行了项目原定 E2E。


## C01 · 01 · 项目起点与完整文档链

- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)

## C02 · 02 · What / Why / How 与拍板

- [背景、目标与分工](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L35)
- [D-01…D-20](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L915)

## C03 · 03 · 研究如何改变方案

- [复用盘点 §2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L67)
- [鉴权修订 §4.2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L178)

## C04 · 04 · 从方案到可体验确认稿

- [U 系列原确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/index.html)
- [开发与验收计划](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md)

## C05 · 05 · 暂停语义与人的 Review

- [10.08 规则修订](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L74)
- [H-1…H-6 确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/held-mail.html)

## C06 · 06 · 回写部署与运行状态

- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)

## C07 · 07 · 索引连接项目生命周期

- [项目文档导航](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md#L15)
- [全仓索引](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/INDEX.md)
- [读取规则](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/AGENTS.md)

## C08 · 08 · 跨设备 / Agent 交接

- [团队操作指南](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-guide.html)
- [kol-import Skill](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/.claude/skills/kol-import/SKILL.md)
- [暴露登记](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/skill-routes-manifest.json)

## C09 · 09 · 沟通接回统一状态

- [飞书协作设计 §7](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L366)
- [评审后的版本约束](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L56)

## C10 · 10 · 员工 Agent 的业务接口

- [接口契约](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-interface.md)
- [导入实现](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/app/api/admin/kol/import/route.ts)
- [只读投影](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/server/kol/agent-surface.ts)
- [CLI](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/kol/import.mjs)

## G01 · AGENTS.md 开放格式

- [agentsmd/agents.md](https://github.com/agentsmd/agents.md)

## G02 · 规格驱动的工作流

- [github/spec-kit](https://github.com/github/spec-kit)

## G03 · 可复用任务能力

- [anthropics/skills](https://github.com/anthropics/skills)

## G04 · Agent 应用之间的协作协议

- [a2aproject/A2A](https://github.com/a2aproject/A2A)

公开 GitHub 项目于 2026-10-24 核阅 README；未把它们表述为 Cuddler 已采用的依赖。
