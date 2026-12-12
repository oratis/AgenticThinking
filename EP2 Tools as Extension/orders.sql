-- SQLite 教学样本。事件已限定为当日新版事件，订单已限定为当日订单。
-- 将甲的使用次数从 3 改为 1 或 10，检查哪些结果跟着变化。
WITH RECURSIVE
  usage(user_id, times) AS (VALUES ('甲', 3), ('乙', 1), ('丙', 1)),
  events(user_id, event_no) AS (
    SELECT user_id, times FROM usage WHERE times > 0
    UNION ALL
    SELECT user_id, event_no - 1 FROM events WHERE event_no > 1
  ),
  orders(order_id, user_id, amount) AS (
    VALUES ('A01', '甲', 30), ('B01', '乙', 20),
           ('B02', '乙', 20), ('C01', '丙', 0)
  ),
  joined AS (
    SELECT o.* FROM orders AS o JOIN events AS e USING (user_id)
    WHERE o.amount > 0
  ),
  paid AS (
    SELECT o.* FROM orders AS o
    WHERE o.amount > 0
      AND EXISTS (SELECT 1 FROM events AS e WHERE e.user_id = o.user_id)
  )
SELECT (SELECT SUM(amount) FROM joined) AS direct_join,
       (SELECT SUM(DISTINCT amount) FROM joined) AS distinct_amount,
       COUNT(*) AS paid_orders,
       COUNT(DISTINCT user_id) AS payers,
       SUM(amount) AS revenue
FROM paid;
