# EP05 · Share your context

Oratis · 2026-10-28 11:00 北京时间 · Feishu / 飞书直播

HTML 支持演示与连续阅读。本文件保留页面要点、完整讲解和来源。


## 01 · OPENING · Share your context

AGENTIC
THINKING EP05 Share your
context
让项目在换人、换设备、换 Agent 后继续前进
ORATIS
2026.10.28　11:00 · 北京时间
Feishu / 飞书直播


### 讲解

这一期用一个完整项目讲 Share your context：Cuddler 的 KOL 系统。主线从个人电脑上的外联脚本，走到团队共用的 console，再到员工自己的 Claude Code / Codex 通过接口参与协作。

我们沿着同一组文档往前看：design.md 保存问题、调研与决策，mockups 保存可体验方案，dev-plan.md 连接实施、评审、部署和真实运行记录，agent-guide.html 与 agent-interface.md 承接交接和协作。它是一条完整的项目文档链，不是另起一份 ADR，也不把不同项目的零碎例子拼在一起。

分享时间为 2026 年 10 月 28 日 11:00，北京时间。材料在 10 月 27 日按这一主线修订；项目事实来自注明的仓库快照与历史记录。


- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)

## 02 · 路线 · 一个项目，十个交接点

01—03 · 建立共识
01　同步对象与共享内容
02　人与人：What / Why / How
03　人与 Agent
Goal / Research / Review
04—06 · 贯穿开发
04　开发前的完整输入
05　开发中的人的注意力
06　开发后的回写与跨会话评审
07—10 · 扩展协作
07　Docs、索引与项目状态
08　跨设备、跨 Agent 与 Skills
09　Issue 与飞书 Bot
10　团队 Agent 接口：KOL
全程跟踪同一个项目：Cuddler KOL，从个人脚本到团队协作系统。


### 讲解

框架仍是十个要点，但每一步都落在同一个 KOL 项目里：谁需要共享什么；人如何拍板；Agent 如何调研；方案如何进入开发；人的注意力投在哪里；成果如何回写；不同设备、会话和团队如何接手。

项目的几个时间点会反复出现：9 月 28 日设计确认，9 月 29 日部署但尚未开启外发，10 月 8 日修订暂停语义和交接材料，10 月 13 日开启外发并读回第一封真实发送。这几个状态之间的距离，正好解释为什么 Context 要贯穿整个项目。


- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)

## 03 · 01 · 同步对象 · Context 的共享范围

同一个项目
会跨过五种边界
设备：办公室电脑、家中电脑、远程环境
Agent：Claude、Codex、Kimi、GLM 等
会话：今天的开发、明天的 Review
人：产品、开发、运营与验收者
团队 Agent：各自研究，协同交付
需要带走的项目 Context
目标 用户要完成什么
依据 数据、约束、已确认事实
决策 选了什么、为什么、哪些不做
状态 做到哪、验证到哪
下一步 谁负责、缺什么、怎么验


### 讲解

KOL 项目最初依赖一个人的笔记本、脚本和飞书授权。换一个人或一台电脑，不只是少了代码，还可能缺少活动口径、当前名单、审批结果、发信状态和下一步责任。

项目后来把长期知识留在仓库，把业务事实放进系统，把可复用流程写成 skill，把个人凭据放在受控环境中。不同载体承载不同信息，接手者不必拿到上一位参与者的全部聊天。

Claude、Codex、Kimi、GLM 等工具都需要理解这些项目事实。是否能自动发现 skill、调用工具或复用环境，还需按各自能力核对；共享文档本身不等于所有工具已经接通。


- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)
- [团队操作指南](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-guide.html)
- [kol-import Skill](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/.claude/skills/kol-import/SKILL.md)
- [暴露登记](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/skill-routes-manifest.json)

## 04 · 01 · 主线项目 · 从一台笔记本，到团队的 KOL 系统

CUDDLER / CONSOLE / KOL
名单 → 邮件 → 回复 → 商单 → 内容与增长结果
起点：工作已经开始，Context 没有流动
脚本与授权集中在一个人的电脑
团队看不到进度，回信要手动查
活动口径、审批和结果缺少共同入口
一条持续更新的项目文档链
09.28 设计 + 16 个界面 + 20 项决策
09.29 代码与服务上线，外发仍关闭
10.08 暂停规则修订 + 团队操作交接
10.13 外发开启，首封读回确认
主文档 design.md 定义为什么做；dev-plan.md 追踪实际做到哪。


### 讲解

这不是一个从空白开始的抽象项目。design.md §1.2 记录了 9 月 24 日到 28 日的 CPP 招募流程：研究结果、个性化文案、飞书草稿、发送与回信跟踪已存在，但运行在一个人的电脑上，团队难以共同推进。

系统把三个活动 Cuddler Launch、CPP 入驻、Studio Review 纳入 console/kol。每个 KOL 在一个 campaign 中形成一条 engagement，记录阶段、负责人、发件邮箱和归因信息。本次分享聚焦这条外联协作主线，不展开后来独立演进的付款模块。

主文档和开发记录保留了真实演进。9 月 29 日的“已部署”与 10 月 13 日的“第一封真实外发”是两个不同节点。理解它们需要继续读实施记录，不能仅看文档开头的历史状态标签。


- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)

## 05 · 02 · 人与人 · What / Why / How

What
要做什么
目标用户、范围、预期结果
同时写明本次不做什么
Why
为什么做
用户问题、数据与取舍
让反对意见有可讨论的依据
How
怎么做
用户流程、依赖、负责人
确认验收与发布顺序
会议把分歧说出来，文档把最终决定保存下来。


### 讲解

人与人先对齐 What、Why、How。KOL 项目要服务市场同事，但产品、开发、运营对“做一个 KOL 后台”的想象可能完全不同。

What 要说清从名单到结果的哪一段由系统承担；Why 要给出已有工作的瓶颈；How 则要说明调研、起草、审批、发送、回复与商单之间如何接上。尤其要让市场同事知道哪些动作会自动发生，哪些还等人。

会议和对话可以快速消除分歧，但会后必须把决定放进同一份设计。KOL 文档用 D 编号保留选择及备选，用 U 编号连接具体界面，后来修改规则也能定位原来的承诺。


- [背景、目标与分工](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L35)
- [D-01…D-20](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L915)

## 06 · 02 · KOL：问题与共识 · 要做的是团队外联闭环

What
统一完整工作流
三个 campaign 共用后台
每位 KOL 有负责人、阶段
和可追踪的合作时间线
Why
消除单人瓶颈
09.28 前的记录：
320 封草稿只发出 1 封
团队还看不到整体进度
How
保留明确分工
员工 Agent 调研导入
人审核首封与合作承诺
系统排期、收信、同步状态
D-01：在 Cuddler console 建；D-03：创作者首封 100% 人审。
数字为 design.md §1.2 的历史现场；不代表后续发送量或当前运营效果。


### 讲解

先把问题讲具体。9 月 28 日以前，文档记载 320 封飞书草稿只发出一封，瓶颈在人工逐封点发送；后来虽获准服务端定时发送，流程仍依赖一个人的笔记本与 token。系统化的理由不仅是更快发信，还包括团队可见、回复跟踪和结果回流。

D-01 比较了部署另一套 InfluenceX 与在现有 console 原生建设。最终选择后者，是为了共享 CPP、用户与归因数据，避免两套记录系统；借鉴已有能力与信息架构。D-03 则决定创作者首封全部人审，D-05 将涉及钱和承诺的阶段交由人确认。

这三项分别回答做什么、为什么做、如何分工。此处讨论的是创作者活动；后来 B2B 活动有单独决策和例外，不能将一个场景的批准规则泛化到所有活动。


- [背景、目标与分工](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L35)
- [D-01…D-20](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L915)

## 07 · 03 · 人与 AGENT · Goal / Research / Review

Goal
定义结果
希望用户做到什么
哪些结果意味着失败
Research
建立依据
读代码、查数据、看参考
区分事实、假设和未知
Review
判断效果
核对成果与意图
记录修改与拍板
人的投入：判断优先级、给出思考要点、审视体验
Agent 的产物：调研报告、设计选项、验证证据、文档更新


### 讲解

把人的 What / Why / How 交给 Agent，还要补上工作顺序：Goal 定义结果，Research 建立依据，Review 判断方案是否真的解决问题。

KOL 的 Goal 可以写成团队能接手外联，并且任一 KOL 在三次点击内看到完整时间线；这是设计里的目标口径，不能直接当作已测得的成绩。Research 要盘点已有邮箱、CPP、归因、飞书卡片和鉴权代码，找出能复用的部分与真实缺口。

Review 则看方案有没有把人的意思翻译对：首封由谁批准？活动暂停后哪些信还能发？已批准的正文如果被改过还能不能发？这些问题会决定实现，不能只交一份“研究完毕”的摘要。


- [复用盘点 §2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L67)
- [鉴权修订 §4.2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L178)

## 08 · 03 · KOL：调研驱动决策 · 先查已有能力，再决定怎么建

调研看到的事实 影响的决定 保存在哪里
已有 CPP、归因、飞书卡片能力 接入同一 console，复用能力 design §2 / D-01
个人 PAT 作用域会进入公共授权面 09.29 改为独立 KOL agent token design §4.2 / D-15
文案中的价格与活动事实会过期 事实表带有效期；过期停写停发 design §5.4 / D-20
Research 的交付，是有依据的选择，以及会改变方案的未知项。


### 讲解

design.md §2 逐项盘点现有代码：CPP 审核、注册归因、短链、飞书卡片、话题指令、日报和定时作业。每一项都写已有能力、代码位置及新系统如何使用；同时列出 engagement、邮箱接入、撰写与结果追踪等缺口。

一个特别具体的研究结果是鉴权修订。9 月 29 日校正记录指出，已有个人 PAT 作用域会出现在 OAuth 同意页和个人 token 设置里，因此不把 KOL 权限直接混进去，而是建立独立 KolAgentToken。设计 §4.2 和 D-15 都记录了这个实现选择。

另外，Studio 文案依赖有时效的价格事实。D-20 决定过期后停止撰写和发送，10 月 13 日的实施记录又指出具体事实到期会触发 facts_expired。调研不是只在开工前做一次，它会随着事实变化继续改变可执行范围。


- [复用盘点 §2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L67)
- [鉴权修订 §4.2](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L178)

## 09 · 04 · AI 开发前 · 一份完整的开发输入

目标
用户任务、范围、成功与失败标准
数据分析
现状、样本、时间窗、来源与未知
人的思考
问题判断、取舍、反例与待决事项
设计指令
流程、状态、端差异与体验参考
规范
架构、术语、权限、埋点、测试与发布
交付与 Review
计划、设计文档、流程与可体验原型
人审视具体方案，修改后拍板，再进入实现。


### 讲解

完整 Prompt 需要目标、数据、人的思考、设计指令与工程规范。KOL 项目中，目标是团队协同；现状证据是单机流程及现有能力盘点；人的重要判断是调研留在员工 Agent、创作者首封必须人审、涉及承诺的阶段由人决定。

设计指令应要求走完名单导入、起草、批准、排期、回复和结果查看，覆盖暂停、过期、重复和重试等状态。规范则约束 API 归属、鉴权、隐私、幂等与发布步骤。

产物需要能让人作决定：设计文档、用户流程、开发计划和可点击 mockup。随讲义的 Prompt 模板现已用 KOL 系统填写示例，是根据项目材料整理的教学输入，不声称是当初对话的逐字记录。


- [U 系列原确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/index.html)
- [开发与验收计划](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md)

## 10 · 04 · KOL：从输入到拍板 · 16 个界面，20 项决策，一份施工计划

调研与目标
现状、复用清单
G1–G7 验收口径
完整方案
设计与用户流程
U-01…U-16 确认稿
人的拍板
D-01…D-20
09.28 按推荐确认
开发计划
P0–P4 与 Web / CLI
验收、依赖和放量
可复查的设计成果
design.md → mockups/index.html → dev-plan.md → 设计 PR #4892
确认界面与方案之后，再实施；dev-plan 的验收清单仍需逐项取得证据。


### 讲解

KOL 的开发输入真正形成了四类产物。design.md 定义目标、范围、架构、状态机与决策；mockups/index.html 提供 16 个界面，其中包括 console 页面、飞书卡片与收件人看到的邮件；dev-plan.md 拆出 API、Web、CLI、迁移等工作；§7 另列每期验收口径。

9 月 28 日 owner 对 U-01 至 U-16、D-01 至 D-20 按推荐确认，共 36 项。设计 PR #4892 随后被开发记录引用；P0 #4907 汇总后续 PR 栈进入主分支。读者能沿文档走到具体实现，而不是只能看一个最终网页猜它为什么长这样。

注意，验收清单中“同一名单导两次不重复”“回复通知延迟”“日报连续七天”等是目标要求。没有对应记录就不能写成全部通过。人的方案拍板、工程检查通过、部署和真实运行，需要分别留证。


- [U 系列原确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/index.html)
- [开发与验收计划](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md)

## 11 · 04 · KOL：把业务语义做成体验 · “批准了”之后，到底会不会发？

10.08 的 H-1…H-6 确认稿
把「批准」与「可发送」分开。
暂停中的活动，批准后仍显示 Held
恢复 Active 后，才继续检查发送条件
操作反馈写清当前状态与下一步
按 H-2 / H-5 规则简化重绘；虚构草稿。
本页仅演示状态，不连接邮箱或生产系统。
KOL / OUTBOX Campaign · Paused
Creator invitation · v3
一封已完成内容审核的示例首封
Draft · 待批准
批准此版本 恢复活动为 Active
活动处于 Paused；批准后会留在队列。
Active 之后仍受事实有效期、冷却、时段、额度、邮箱模式与总开关约束。 重置演示


### 讲解

这是根据 10 月 8 日 held-mail.html 的 H-2 单封批准按钮和 H-5 详情状态整理的交互示意，使用虚构数据，并非生产界面的截图。它把同一项目的一次真实设计修订变成可体验的例子。

先点“批准此版本”：活动仍是 Paused，邮件应进入 Approved / Held，不能显示“已经发出”。再恢复 Active：这封信解除活动状态造成的等待，但还有事实有效期、冷却、发送窗口、额度、邮箱模式和总开关等检查，因此仍不能自动宣称发送成功。

人亲自走一遍这种流程，才能发现“按钮能点”背后的业务承诺。原确认稿还覆盖审批结果、批量确认、Outbox 计数与行状态、详情和 campaign 页，共六处。开发前或迭代中，mockup 都应将关键状态显性化。


- [U 系列原确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/index.html)
- [开发与验收计划](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md)
- [10.08 规则修订](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L74)
- [H-1…H-6 确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/held-mail.html)

## 12 · 05 · AI 开发中 · 人的注意力决定迭代方向

在模型与工具足以完成任务后，
项目常常卡在
人的判断和 Review 带宽。
AI 可以快速给出更多实现、跑更多检查、修更多缺陷。
人需要判断：问题选对了吗？这个体验值得交付吗？
这是本期的实践判断，不是“token 和模型能力不重要”的普遍定律。


### 讲解

当模型和工具已经足以执行任务，人的 Review 带宽往往成为项目的限制。KOL 项目可以不断增加页面、测试与自动化，但“暂停活动到底暂停哪些信”仍需要业务裁决。

人的高价值注意力应花在目标、规则、例外与体验反馈上。Agent 把现状、反例、改前改后和待决事项准备好，让人能在具体路径中作判断；人再把结论变成明确规则。

这不意味着 token 或模型能力不重要，也不意味着 AI 无法发现业务问题。这里的重点是：在已有技术能力下，决定下一轮做什么、何时真正交付，依然需要人承担判断。第一版应进入 Review，而不应自动成为最终成果。


- [10.08 规则修订](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L74)
- [H-1…H-6 确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/held-mail.html)

## 13 · 05 · KOL：一次真正改变方案的 Review · 界面说“暂停”，发送器却没有暂停

2026.10.08
原发送器只看邮箱是否暂停，没有按 campaign 状态扣住首封与跟进。
人明确业务规则
只有 Active 才继续排首封与跟进
暂停后保留批准结果，恢复后再排
回复 / 详情继续处理，保留沟通
Agent 将规则落实并回写
候选筛选和认领时都核对状态
H-1…H-6 显示 Held 与原因
修正 U-04 文案，记录到开发计划
重要边界：已交给飞书定时的信不因 campaign 暂停而撤回。评审记录 #5629，界面 PR #5649。


### 讲解

这是完整项目里最能说明注意力价值的一次修订。console 的 Pause 提示说新信会留在队列，但 dev-plan.md 10-08 记录发送器原先只看邮箱暂停，不看 campaign 状态。界面承诺和实际执行并没有对齐。

owner 随后明确：仅 active 活动发送首封和跟进；draft、paused、ended 中已批准的信留在队列，恢复 active 后仍过所有发送闸门。回复和详情继续发。已经交给飞书定时的信不撤回，原 U-04 里相反的提示也必须修改。

这条决定同时改变代码、接口、确认稿和操作文案。H-1 至 H-6 将被扣住的原因呈现给运营，UI 修订由 #5649 承接。自动检查和浏览器 E2E 可以验证“Paused 后显示 Held、不会被新认领”等明确规则；哪类邮件应继续、哪类应停止，必须先把意图讲清。本材料不把验收计划冒充已取得的 E2E 证据。


- [10.08 规则修订](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L74)
- [H-1…H-6 确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/held-mail.html)

## 14 · 05 · REVIEW 方法 · 把人的注意力放在这些差异上

KOL 项目中需要呈现的差异 人需要决定什么
暂停活动：首封、跟进、回复、已定时 哪些停止，哪些继续，界面如何解释？
草稿 v3 获批后又被改写成 v4 是否仍可发送？批准必须对应具体版本。
已批准、Held、已交信、读回 sent 每个状态向运营承诺了什么？
测试计划、已部署、首次真实外发 目前证据支持推进到哪一步？
可点击不等于符合意图；实现、体验、运行证据需要互相核对。


### 讲解

9 月 29 日的两轮评审已经改过批准锁版本：批准请求带 id 和 version，列表加载后被改写的草稿要逐条拒绝。发送器认领的也是获批版本。这个约束保护的是“人究竟批准了哪一份内容”。

10 月 8 日又把暂停语义拆成不同邮件类型和不同发送阶段。10 月 13 日则暴露了“已批准但总开关仍关闭”的状态落差。三个时点都属于同一条从批准到发出的链路。

因此，给人的 Review 材料不应只列实现清单。它要展示完整旅程、关键分支、已有证据和未知项；人对规则作裁决，Agent 再将裁决落实到实现与可检验结果。


- [10.08 规则修订](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L74)
- [H-1…H-6 确认稿](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/mockups/held-mail.html)
- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)

## 15 · 06 · AI 开发后 · 回写让下一个 Session 继续工作

实现 Session
记录改动与偏差
留下可复查证据
文档 / Handoff
保存当前状态
标明尚未完成
Review Session
读文档与 diff
独立核对结论
下一轮
把裁决回写
接着推进
同步的是经核对的项目状态；各 Session 的本地 memory 只保留入口和线索。


### 讲解

跨 Session 的协作需要共享项目状态。实现会话保存改动与证据，评审会话从设计和 diff 独立检查，结论再回到文档，下一轮从同一状态继续。

KOL 的 dev-plan.md 记录了两轮评审后的具体修正，随后追加 9 月 30 日、10 月 8 日、10 月 13 日的运行问题和决定。这些记录足以说明“改了什么、为什么改、实际发生了什么”。它们没有证明每次评审具体属于哪一个会话；本页的跨 Session 流程是据此整理的工作方法。

不要把 memory 同步理解为复制整个本机记忆目录。让不同会话读同一份项目文件、同一版本的证据，并复述当前目标和下一步，才能减少各自沿用旧结论的风险。


- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)

## 16 · 06 · KOL：回写真实状态 · 9 月 29 日“上线”，10 月 13 日才真发

10.13 追查：批准三天，为何没有发？
10.10 已批准 4 封首封
发送总开关自 09.29 起一直为 0
已存在的飞书草稿 ID 来自迁移记录
开启后，逐项记录结果
1 封 已手动联系 → 作废，避免重复
1 封 读回 sent → 更新 Contacted
2 封 不在当地时段 → 继续等待
接手者需要“实际生效到哪一步”，以及仍需核对什么。
dev-plan 10-13：首次真实外发 08:10Z（北京时间 16:10），08:12Z 轮次读回；不等于合作或增长达标。


### 讲解

这次追查直接体现了文档回写的必要性。dev-plan.md 的表格记录 9 月 29 日代码合并、API 与 Web 部署、八个作业建立，但外发开关保持关闭。市场同事 10 月 10 日批准四封首封，三天后仍没有进入系统创建的飞书草稿，原因是发送器的交信步骤从未被开启。

10 月 13 日获授权后开启外发并部署，记录将真实结果写得很细：四封中，一封已经手工联系而作废；一封按欧洲时段排期，08:10Z 发出、08:12Z 轮次读回 sent；两封日本地区的信仍在等待当地时间窗口。API 部署身份为 850bd50f9d，对应 run 38361119900。

新的 Session 应读取这些带日期的更正，而不是沿用“已上线”或“外发未开”任何一个孤立标签。工程的发送确认已经取得，但收件人视角的成品核对仍被列为待办，业务转化效果也需要后续观测。


- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)

## 17 · 07 · DOCS 体系 · 一个项目入口，串起每种材料

docs/INDEX.md → docs/marketing/kol-system/README.md
目标决策 design.md 问题、盘点、流程、D 编号与取舍
体验确认 mockups/index.html U-01…U-16，后续 Held 专项稿
实施状态 dev-plan.md PR、评审修正、部署与真实运行
团队交接 agent-guide.html 接手环境、每日流程、常见问题
协作接口 agent-interface.md + Skill 输入契约、调用步骤和能力边界
思考与工作入库；索引让下一位读到当前相关的材料。


### 讲解

KOL 文档目录本身就是这次分享的案例。README 给每份材料标明用途，design 保存问题和决策，mockups 保存体验，dev-plan 连接实施证据，guide 承接使用者，interface 与 skill 承接员工的 Agent。

这种组织方式让“所有工作落文档”变得具体：不是把每次聊天整包塞进仓库，而是把影响后续判断的事实、取舍、状态与结果写到对应位置，再建立引用。根入口和 docs/INDEX.md 帮助 Agent 发现项目入口。

索引还应保留状态、更新时间和取代关系。KOL 的某些页头仍保留早期状态，后文已有增补，提醒我们有索引还不够：使用时必须检查日期与更正，项目维护时则应及时更新当前摘要。


- [项目文档导航](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md#L15)
- [全仓索引](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/INDEX.md)
- [读取规则](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/AGENTS.md)

## 18 · 07 · KOL：文档贯穿项目状态 · 沿同一条记录，看项目如何向前走

每个阶段都有原始材料；点击查看当时的决定与证据。
调研 拍板 实现 修订 运行 效果
历史节点按项目记录呈现。首封发出证明执行链路走通，不证明整体业务效果。


### 讲解

这一页将同一个 KOL 项目的文档组织成状态轴。调研阶段是个人外联的现场与复用能力盘点；拍板阶段是 36 项界面和决策确认；实现阶段有 PR 栈与部署记录；修订阶段包括批准锁版本和暂停语义；运行阶段有首封真实发送的读回证据。

最终还要回到业务目标：团队是否真正能协同推进，收到回复后是否及时处理，合作和增长是否发生。这些结果需要定义数据窗口并持续观察。本次材料没有足够证据将所有 G1–G7 验收项或增长目标标为达成。

一个 handoff 应说清自己处在哪个节点，不用“完成”两个字压平所有状态。文档的价值正是让下一位能够复查这条路径，并找到继续推进的入口。


- [项目文档导航](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md#L15)
- [全仓索引](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/INDEX.md)
- [读取规则](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/AGENTS.md)
- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)

## 19 · 07 · CONTEXT 预算 · 即使有 1M Context，仍然需要索引

1M
更大的窗口
仍然是有限的工作空间
把 1M 当作大窗口的量级示意。模型、产品与配置的实际限制不同。
读得下 也需要控制读取成本与上下文占用
找得到 需要关键词、入口与引用
信得过 需要版本、状态与取代关系
接得住 需要任务摘要和下一步
入口 → 索引 → 相关文档 → 代码与证据，按任务逐层读取。


### 讲解

1M 是一百万 token 的量级示意，不是所有模型和产品的共同上限，也不是一百万字。即使有很大的上下文窗口，也仍需要选择哪些材料与当前任务相关。

例如处理 KOL 的暂停问题，最小读取路径可以是：根入口 → INDEX 中的 KOL 项目 → README → dev-plan 的 10-08 修订 → held-mail 确认稿 → 相关实现与证据。没有必要把所有营销、付款、产品和历史聊天一起放进上下文。

Cuddler 根指令明确要求先检索大索引的章节与关键词。索引帮助找文件，时间和取代关系帮助判断当前有效内容，handoff 则补上这一轮正在做什么。三者共同降低下一位的重建成本。


- [项目文档导航](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md#L15)
- [全仓索引](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/INDEX.md)
- [读取规则](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/AGENTS.md)

## 20 · 08 · 跨设备 · Git 同步项目，交接同步状态

共享对象 跨设备方式 接手时核对
项目事实与设计 仓库 Docs、索引、Issue 与 PR 分支、commit、未提交改动
进行中的任务 handoff.md 与证据链接 已做 / 未做 / 阻塞 / 下一步
可复用工作方法 版本化 Skills 与脚本 依赖、发现机制、权限与调用方式
本地 memory 与凭据 筛选后晋升项目知识；凭据单独配置 不要假设 Git 已带走这些内容
点号目录不等于被 Git 忽略；以实际 tracking 和 ignore 规则为准。


### 讲解

把 KOL 项目换到另一台设备，仓库可以带走设计、开发记录、接口契约、脚本与 skill，但不会自动带走个人邮箱授权、环境变量或本机私有会话记忆。

agent-guide.html 把接手前的准备写成明确步骤：登录 console、核对邮箱连接、配置本人 agent token、准备工作目录、执行只读检查、确定负责人。这些步骤说明交接不仅是 git pull，还包括角色、权限、环境和任务范围。

点号目录是否入库要看实际 tracking 和 ignore 规则，不能仅凭名字推断。.claude/skills 和 .agents/skills 在这里是版本化入口。将核心记忆提炼进 docs，将可复用步骤封装成 skill，凭据继续用每个人自己的配置；不要把一次性的凭据或完整私有 memory 当成共享资料。


- [团队操作指南](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-guide.html)
- [kol-import Skill](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/.claude/skills/kol-import/SKILL.md)
- [暴露登记](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/skill-routes-manifest.json)

## 21 · 08 · CUDDLER 案例 · 同一份 Skill，多个 Agent 入口

.claude/skills/kol-import/SKILL.md   ← 唯一实体
│
.agents/skills/kol-import           ← 符号链接
│
scripts/skill-routes-manifest.json  ← 登记 claude / codex
│
scripts/skill-routes-check.mjs      ← 检查入口与登记
稳定知识 放进文档， 重复工作 封装成 Skill。
对 Kimi、GLM 等环境，需验证其工具支持，或显式读取同一份说明。


### 讲解

KOL 文档链最后落到了一个可复用的执行入口：kol-import。它把读 campaign brief、查重、调研、生成结构化结果、dry-run 和导入等步骤收在同一份说明中，员工自己的 Agent 可以按相同契约工作。

Cuddler 的 skill 唯一实体位于 .claude/skills，Codex 经 .agents/skills 的符号链接发现同一份文件，允许暴露的平台登记在 manifest。改进导入规则后，不必同时维护两份会漂移的说明。

对于 Kimi、GLM 等其他环境，可以显式读取同一文档，但仍需核对命令执行、凭据注入、依赖和发现机制。本项目文档证明了 Claude / Codex 的入口，不能据此宣称所有 Agent 已原生兼容。


- [团队操作指南](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-guide.html)
- [kol-import Skill](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/.claude/skills/kol-import/SKILL.md)
- [暴露登记](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/skill-routes-manifest.json)

## 22 · 09 · 团队协同 · Docs、Issue 与飞书各自承担一件事

Docs
保留完整 Context
依据、决策、流程与验收标准
Issue
明确任务归属
负责人、依赖、状态与关联 PR
Feishu
提醒下一位行动
Bot 发送摘要和链接，收集回复
沟通中的新决定继续回写 Issue 或文档，下一轮不必翻遍群聊。


### 讲解

需要同事参与时，先把完整背景和决策放进项目文档，具体协作任务用 Issue 明确负责人、依赖和验收，再由仓内飞书沟通 skill 将摘要和链接交给对应的人。人的新决定继续回写项目记录，下一位 Agent 才能从仓库接上。

在 KOL 暂停修订中，真实记录已经串起评审 #5629、H-1…H-6 确认稿、界面 PR #5649 与 dev-plan 的 10-08 增补。材料没有把这个评审号虚构成另外一个 Issue，也没有声称某条通知已经发送。若将同样的流程用于新协作，Issue 可以作为待办的任务入口。

KOL 系统本身又有业务协作层：回信触发飞书卡片，提醒负责人处理，再把结果留回 console。开发协作的 Issue 与业务协作的 engagement 各自保留可追踪状态，Bot 负责把人带到需要行动的地方。


- [飞书协作设计 §7](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L366)
- [评审后的版本约束](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L56)

## 23 · 09 · KOL：把沟通接回状态 · 同事收到一条消息，就能继续工作

收到 KOL 回信 Bot 摘要与提醒 负责人处理 回写 console
摘要带 campaign、负责人和记录链接
草稿在话题中讨论，批准对应具体版本
状态、结果和后续动作留回系统
按设计整理的卡片示意 · 虚构内容
活动 ：Studio Review
进展 ：创作者询问评测档期与合作方式
需要 ：负责人读原文，核对可承诺的条件
入口 ：打开对应 Inbox / engagement 记录
design §7 / D-07、dev-plan 09.29 评审修正。群内摘要承接上下文，实际动作仍受身份和版本校验。


### 讲解

KOL 设计 §7.4 定义了回信卡片的上下文：活动、负责人、分类、摘要、建议与 console 深链；联系方式和来信原文留在有权限的后台。接手者通过记录链接看到同一条 engagement 的完整历史。

§7.5 定义话题中的回复草稿、确认发送、认领和阶段变更等动作。9 月 29 日评审又明确，确认只认话题里已经贴出的那一版草稿，不能拿旧确认批准后来改过的内容。这样聊天中的指令才有明确对象。

图中的卡片为教学示意，不是实际消息记录；本次也不发送消息。项目文档同时包含已实现能力、配置待办与运行增补，不能从接口存在推断所有群路由已启用。跨团队 Bot 通信可借鉴同样的任务标识、记录链接和结果回写方式，但本案例不证明已部署通用 Bot 对 Bot 协议。


- [飞书协作设计 §7](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L366)
- [评审后的版本约束](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L56)

## 24 · 10 · 团队 AGENT 接口 · KOL 把共享 Context 做成业务接口

员工的 Agent
读取调研要求
在自己的环境研究
受限 API / CLI
Brief 与查重
结构化导入
console/kol
统一业务状态
负责人、草稿与进度
团队继续推进
人处理审批
Agent 读取允许的状态
相同的输入契约、任务标识与结果状态，让不同 Agent 的工作汇合。


### 讲解

到这里，KOL 项目的最初痛点得到结构上的回应：不同同事不必共用一台笔记本。每个人的 Agent 先读取同一活动要求，在自己的环境研究，再把结构化结果交给同一个系统。

这条工作流始终贯穿设计 §1.4 的边界：KOL 发现和研究留在员工 Agent，系统负责 brief、查重、导入和进度。console 里的 engagement 成为统一业务对象，后续审批、发送、回复和合作沿它推进。

这种协作通过领域 API 即可实现，不要求共享完整对话或私人 memory。它也不是在声称 Cuddler 使用了 A2A 协议；接口把“可以共享哪些上下文、允许完成哪些工作”变成了清楚的契约。


- [接口契约](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-interface.md)
- [导入实现](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/app/api/admin/kol/import/route.ts)
- [只读投影](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/server/kol/agent-surface.ts)
- [CLI](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/kol/import.mjs)

## 25 · 10 · CUDDLER 实现 · Brief、查重、导入、进度

动作 现有接口 约定
读要求 GET /api/admin/kol/agent/campaigns/:slug/brief 目标、受众、范围、必填信息
先查重 GET /api/admin/kol/agent/known 账号规范化后的哈希
交结果 POST /api/admin/kol/import 默认 dry-run；runId 标记批次
看进展 GET /api/admin/kol/agent/engagements 受限进度投影，不返回联系方式 node scripts/kol/import.mjs brief --campaign <slug>
node scripts/kol/import.mjs import --campaign <slug> --file prospects.json


### 讲解

这四个动作组成了最小协同闭环：先读取要求，避免重复研究，按统一字段交付，再查询系统中的进展。CLI 的 import 默认是 dry-run，不是立即落库。

source 中包含 agent、operator、runId、researchedAt 和 method。它让系统知道结果来自哪一批工作，以及证据是否可能过时。同一个 campaign 和 runId 再次 apply，会返回第一次的导入结果；修改内容后需要新 runId，不能把重试当成更新。

已知账号的哈希用于匹配查重，不等于不可逆的隐私保护：公开候选账号仍可算出相同哈希。接口减少了不必要的数据暴露，具体访问控制仍由 token 和服务端权限负责。


- [接口契约](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-interface.md)
- [导入实现](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/app/api/admin/kol/import/route.ts)
- [只读投影](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/server/kol/agent-surface.ts)
- [CLI](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/kol/import.mjs)

## 26 · 10 · 能力边界 · 接口共享工作能力，权限约束执行

现有 Agent 能力
有作用域的接口
kol:read 读取允许的 brief 与状态
kol:import 导入研究结果
kol:inbox 单独授权的已处理标记
每次调用复核 token 与所属账号权限
明确的限制
导入不代表发送
Agent token 不能读取联系方式或来信正文
不能发信、修改 campaign 或铸造 token
凭据单独配置，不进入文档与 Prompt
服务端状态与审计记录承接后续工作


### 讲解

如果让两个 Agent 直接互相发自然语言消息，却没有任务 ID、允许的动作、失败处理和幂等规则，协作仍然很脆弱。KOL 的例子说明，把自然语言里的关键条件变成服务端契约，可以减少这种不确定性。

当前默认 scopes 是 kol:read 和 kol:import，kol:inbox 是额外能力。这些 scope 定义功能权限，不应自行推断成每个 token 都具备 campaign 级隔离。实际权限必须以服务端实现为准。

跨团队接口设计可以借鉴这些原则：只返回任务需要的信息、把写操作与读操作区分、默认预览、用稳定标识去重、保留结果和责任归属。是否还需要 MCP 或 A2A，应由协作规模和接口需求决定。


- [接口契约](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-interface.md)
- [导入实现](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/app/api/admin/kol/import/route.ts)
- [只读投影](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/apps/api/src/server/kol/agent-surface.ts)
- [CLI](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/kol/import.mjs)

## 27 · 带走使用 · KOL 的交接，落到一份可继续的 Handoff

项目：KOL 外联协作
入口：kol-system/README.md
决定：design 的 D 编号与增补
状态：dev-plan 的带日期记录
体验：U 系列 / Held H 系列
接手：agent-guide + agent-interface
实现：本次分支 / commit / PR
证据：部署、读回、未验证项
下一步：负责人 / 依赖 / 验收
先复述三件事
现在批准一封信，会发生什么？
我的材料是哪一天、哪个版本？
下一步需要谁作判断或补证据？
templates/ 附通用模板与 KOL 历史填写示例。
接手真实任务时仍需核对最新状态。


### 讲解

KOL 已有一份给团队接手的 agent-guide.html，覆盖环境准备、Agent 研究导入、console 操作、每日节奏与常见问题。它让操作知识脱离单个人的会话；dev-plan 又补上工程与运行状态。

一次具体开发任务仍需要更短的 handoff：本轮范围、分支、commit、未提交内容、已验证与未验证、下一步和负责人。长文档给长期知识，短 handoff 给当前任务位置。

附带模板用 10 月 13 日真实外发的历史记录填写示例，明确这不是今天的运行状态。交接者与接手者都要核对更新：旧页头、后续增补、实际代码与开关可能不在同一个时间点。


- [评审修正与状态表](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L11)
- [10.13 首次真实外发](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/dev-plan.md#L76)
- [团队操作指南](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/agent-guide.html)
- [kol-import Skill](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/.claude/skills/kol-import/SKILL.md)
- [暴露登记](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/scripts/skill-routes-manifest.json)

## 28 · GITHUB 参考 · 四个值得借鉴的开源实践

agentsmd/agents.md ↗
为 Agent 提供明确、可预测的项目说明入口。 对应 01 / 08：入口统一，工具能力另行核验
github/spec-kit ↗
先定义要做什么及原因，再落实为计划、任务和实现。 对应 04：规格驱动，每步审视产物
anthropics/skills ↗
用说明、脚本和资源组织可重复执行的任务能力。 对应 08：方法复用，跨工具需要适配
a2aproject/A2A ↗
用协议支持不同 Agent 应用发现能力并协作完成任务。 对应 10：共享任务接口，无需暴露内部 memory
核阅日期：2026-10-24。借鉴其做法，不表示 Cuddler 已采用这些项目或协议。


### 讲解

AGENTS.md 提供项目说明的固定入口。Spec Kit 将规格与后续计划、任务、实现联系起来。Anthropic 的 skills 仓库展示如何把说明、脚本和资源打包成可重复使用的任务能力。A2A 关注不同 Agent 应用之间的能力发现和任务协作，并允许它们保留各自内部状态。

这四项分别对应今天讨论的入口、开发流程、复用方法和协作接口。实际选择时，先解决项目眼前的交接问题，再按需要引入工具和协议。不要把安装一个框架当成完成了 context 对齐。


- [agentsmd/agents.md](https://github.com/agentsmd/agents.md)
- [github/spec-kit](https://github.com/github/spec-kit)
- [anthropics/skills](https://github.com/anthropics/skills)
- [a2aproject/A2A](https://github.com/a2aproject/A2A)

## 29 · 项目证据索引 · 十个要点，回到同一条 KOL 文档链

01 · 项目起点与完整文档链
KOL 项目入口 ↗ 主设计 §1 ↗
02 · What / Why / How 与拍板
背景、目标与分工 ↗ D-01…D-20 ↗
03 · 研究如何改变方案
复用盘点 §2 ↗ 鉴权修订 §4.2 ↗
04 · 从方案到可体验确认稿
U 系列原确认稿 ↗ 开发与验收计划 ↗
05 · 暂停语义与人的 Review
10.08 规则修订 ↗ H-1…H-6 确认稿 ↗
06 · 回写部署与运行状态
评审修正与状态表 ↗ 10.13 首次真实外发 ↗
07 · 索引连接项目生命周期
项目文档导航 ↗ 全仓索引 ↗ 读取规则 ↗
08 · 跨设备 / Agent 交接
团队操作指南 ↗ kol-import Skill ↗ 暴露登记 ↗
09 · 沟通接回统一状态
飞书协作设计 §7 ↗ 评审后的版本约束 ↗
10 · 员工 Agent 的业务接口
接口契约 ↗ 导入实现 ↗ 只读投影 ↗ CLI ↗
主线范围：KOL 外联协作系统（09.28 设计 → 10.13 首次真实外发）。
快照 a468f50bfc6c · 2026.10.24；10.27 修订讲义。链接需仓库权限，示意交互另行标明。


### 讲解

十个要点都能从同一项目回查：主文档的背景与决策、确认稿、开发与评审记录、交接指南、接口和 skill。根上下文、索引与技能登记只作为这条项目链的支撑入口。

材料使用固定 commit 链接保留可复核性。演示中的简化交互和 Prompt、handoff 填写例均为教学整理，不冒充原始对话或生产界面。实际接手项目时，再读最新文档与运行证据。

这个案例证明的是工作可以被完整追踪：为何做、怎样定、怎么改、实际运行到哪。它不意味着所有计划中的长期验收指标已经达成。



## 30 · 结束 · Share your context

让下一位参与者
知道为什么，
并且能够继续。
思考成为文档，工作留下状态，经验沉淀成 Skill。
人持续判断，Agent 持续执行与验证。
github.com/oratis/AgenticThinking


### 讲解

这一次我们始终跟着同一个项目：KOL 从单机脚本走到团队后台，方案被确认、被实现，又被真实使用中的问题改写，最终成为文档、交接指南、skill 和 API。

Share your context 的结果，是下一位参与者知道为什么，且能够继续。下次结束会话时，问自己：换台电脑、换个 Agent、换位同事，他能否找到这次工作的目标、决定、真实状态与下一步？

缺失的部分，就补进文档、索引、handoff 或业务接口。人的判断持续进入记录，Agent 的执行与验证持续更新证据，项目才有超出单个会话的连续性。


- [KOL 项目入口](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/README.md)
- [主设计 §1](https://github.com/LuddiAI/Cuddler/blob/a468f50bfc6c33c04d09af0fc6b337e85af07c2d/docs/marketing/kol-system/design.md#L23)

## 项目生命周期交互的完整内容

### 09.24–09.28 · 问题与能力盘点

个人电脑上已跑通调研、草稿和跟踪，但团队不可见。design §1–2 记录现场、现有能力与缺口。

产物：现状证据 + G1–G7 目标 + 复用清单

### 09.28 · 36 项界面与决策确认

U-01…U-16 与 D-01…D-20 按推荐拍板；design、mockups 和 dev-plan 连成施工依据。

产物：设计文档 + 可交互确认稿 + 分期开发计划

### 09.29 · 实现、合并与部署

P0 #4907 汇总 API、Web、CLI 与迁移 PR；API / Web 上线，8 个作业建立。外发开关仍关闭。

证据：PR 清单、commit、部署 run、健康检查与开关状态

### 09.29 → 10.08 · 评审后继续修订

先锁定批准版本，再修正 campaign 暂停语义。H-1…H-6 将 Held 原因展现在界面，开发记录保存规则与例外。

产物：评审修正 + H 系列确认稿 + PR #5649

### 10.13 · 首封真实外发并读回

开启外发并部署后：4 封中 1 封避免重复而作废，1 封读回 sent，2 封等当地时段。已发信的成品视角仍待人核对。

证据：850bd50f9d / run 38361119900 / 首封 16:10 北京时间

### 持续观察 · 回到最初的业务目标

能发送是执行证据。团队可见性、回复处理、合作和增长，还需按目标定义窗口与验收；本材料未证明所有 G1–G7 或增长指标达标。

下一步：补齐业务观测与未验证项，继续回写项目记录
