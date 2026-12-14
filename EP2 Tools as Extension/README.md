# EP02 · Tools as Extension

Oratis · 2026 年 5 月 21 日 14:00 · 飞书直播

[原海报](cover.jpg)标明本期用 Data Agent 讲数据分析。现存材料中未找到当日讲稿或演示文稿。以下**资料补编**依据同期项目记录和后续分享整理，案例数字均为模拟值。

- [阅读讲义](EP2-Tools-as-Extension.md) · [离线互动版](EP2-Tools-as-Extension.html)
- [SQLite 练习](orders.sql)演示同一笔订单为何会在日报里算三次。在本目录运行 `sqlite3 -header -column :memory: < orders.sql`，只用内存中的示例数据。

## 补编依据

| 本机材料 | 采用的内容 |
|---|---|
| [EP01 原稿](../EP1%20Human%20as%20Foundation/src/Agentic_Thinking_Human_as_Foundation.md)第五、六节 | 人决定给 Agent 配备哪些工具 |
| HakkoAI 的 Data Agent 项目，2026-05-19 的修复记录 `150b6d0b` | 用户事件与订单直接关联，导致金额重复计算 |
| 5 月 20 日业务日报，5 月 21 日下午的 `9cfb9589` 和 `af43279d` | 指标口径、日报生成、归档与飞书通知 |
| 5 月 22 日的 `1d507677` 和《Vibe Coding 让运营丝滑》北京场讲稿第 10–11 节 | 后续增加的 SQL 口径检查与持续集成 |
| [EP03 讲义](../EP3%20Model%20over%20Everything/EP3-Model-over-Everything.md) B1.3 | 用文件保存中间结果，让 Agent 按需读取 |

项目记录需内部权限。这里只保留可核对的版本号和方法。日报原件、业务明细与访问配置均未收录。
