# 插画提示词（待生成）

这 6 张插画还没有生成。模型沿用 EP06 公众号的 Nano Banana 3（Vertex AI 模型 `gemini-nano-banana-3`），分辨率 2K，生成后压缩到 1600px 宽放进 [images](images/)。把对应提示词原样发给模型即可，画幅比例写在标题后。

风格与 EP06 公众号一致：奶油色纸面上的铜版画，只用一种点睛色。EP06 用荧光绿呼应海报，这一期换成演示稿的橙色 `#E8552A`。每段提示词末尾都接同一段风格说明，见文末。

| 文件 | 建议位置 | 内容 |
|---|---|---|
| 00-cover-illustration | 可替换封面 | 黄昏的胡同口馄饨铺，汤锅的热气升成一条增长曲线 |
| 01-shop | 序幕，第三段之后 | 老周双手递出一碗馄饨，身后是包馄饨、刷碗、打算盘的一家人 |
| 02-ox | 第二幕「转化：路修好，牛自己喝」 | 修好了通往河边的路，牛就是不喝水 |
| 03-upstream | 第一幕「逆水行舟」，可替换 04-upstream 图表 | 逆流奋力划船，停下的船被水冲回去 |
| 04-seas | 第三幕「红海与蓝海」，放在图表之前 | 左边挤满渔船，一条船提前等在鱼群前面；右边一条船独占小海湾 |
| 05-run | 尾声，可放在图表之前 | 许多小路半途而废，只有一条通向日出 |

## 00-cover-illustration · 21:9

```text
A wide panoramic engraving of a narrow old Beijing hutong lane at dusk. On the corner sits a tiny wonton shop: a low grey-tiled roof, a wooden shutter front opened wide, a plain blank cloth banner hanging from a bamboo pole, a big cauldron of broth on a coal stove at the entrance. The steam rising from the cauldron curls upward and becomes one smooth, confident, upward-sweeping growth curve that climbs across the evening sky toward the upper right; that rising steam curve is the single vermilion accent. A few customers sit on low stools at small folding tables in the lane: a night-shift taxi driver, a student with a satchel, an old neighbor with a birdcage, each with a steaming bowl. The shopkeeper, a stout cheerful middle-aged man in an apron, ladles broth. Keep the upper right third of the sky calm and mostly empty.
```

## 01-shop · 3:2

```text
The counter of a tiny wonton shop in an old Beijing hutong, early morning. The stout cheerful shopkeeper in a white apron leans over the counter and hands a steaming bowl of wontons with both hands to a sleepy customer; the bowl and its curling steam are the single vermilion accent. Behind him his small team works: a woman wrapping wontons at speed, a boy washing a tall stack of bowls, an old man at an abacus beside the cash box. A small pile of coins lies ignored at the far edge of the counter. Warm, humane, gently humorous.
```

## 02-ox · 4:3

```text
A pastoral engraving. A farmer has built a neat, carefully paved stone path, lined with small lanterns, that leads all the way from a village to the edge of a clear river. At the riverbank he stands holding a rope, gesturing hopefully at the water, while his large stubborn ox plants its hooves, lifts its nose and refuses to drink. The neat paved path is the single vermilion accent. Gentle humor, a wide landscape with reeds and willows.
```

## 03-upstream · 16:9

```text
A dramatic river engraving. A narrow wooden boat with two rowers pulls hard upstream against a strong current; the water streams past in long cross-hatched lines flowing toward the left. Further downstream, on the left, a boat whose rowers have stopped to rest is drifting backward with the current, its crew looking surprised. Ahead upstream, on the right, several rival boats are also rowing hard. The single vermilion accent: the hull of the hard-rowing boat in the center and its small bright wake. Steep riverbanks, distant mountains, a strong sense of effort.
```

## 04-seas · 16:9

```text
A split seascape engraving divided by a thin vertical line. LEFT: a choppy sea packed with dozens of jostling fishing boats, nets tangled, fishermen shouting, all crowded around one spot the fish have already left; far ahead of the crowd, near the horizon where a large shoal of fish is just arriving under circling gulls, one small boat is already anchored and waiting. RIGHT: a calm hidden cove reached through a narrow passage between cliffs, where a single fisherman in a small boat pulls up a modest but full net; no one else is there. The single vermilion accent: the small early boat on the left and the lone boat on the right.
```

## 05-run · 16:9

```text
A wide landscape engraving at dawn. Across a vast open plain, many faint footpaths branch out from a single starting point in the foreground; most of them fade out after a short distance, ending in tall grass, a ditch or a dead tree. One path keeps going, winding over gentle hills toward the rising sun on the right horizon, and a lone small figure runs along it with determination. That one continuing path is the single vermilion accent. A sense of perseverance; the sky large and calm.
```

## 风格说明（接在每段提示词后）

```text
Style: a hand-engraved illustration in the manner of 19th-century serialized-novel plates: fine black ink cross-hatching and stippling on warm cream paper (#F3EEE2), rich tonal shading, humane and gently humorous character drawing. Exactly ONE accent color, warm vermilion orange (#E8552A), used sparingly only on the key element named above; everything else is black ink on cream. No text, no letters, no numbers, no Chinese characters, no signage writing, no signature, no watermark, no frame.
```
