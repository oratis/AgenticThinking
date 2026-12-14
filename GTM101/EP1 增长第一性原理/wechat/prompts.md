# 插画提示词

i1–i5 由 Nano Banana 3（Vertex AI 模型 `gemini-nano-banana-3`）生成，分辨率 2K，再压缩到 1600px 宽放进 [images](images/)。需要重画某一张时，把对应提示词原样发给模型，末尾接上文末的风格说明即可；画幅比例写在标题后。

风格是工程师笔记本：奶油色方格纸上的精确线稿，只用一种橙色高亮（`#E8552A`，与演示稿一致），画面里不出现任何文字。

i6 迷宫不是 AI 生成的，由 `src/maze.mjs` 用代码画出：随机生成迷宫，再用深度优先搜索探路，保证橙色路径连通、死胡同真实。

## i1-lattice · 16:9

```text
A wide isometric technical sketch of a three-dimensional latticework: dozens of small spherical nodes joined by straight struts into an airy, interlocking space-frame that stretches across the page, like a molecular model. One node near the center is filled solid orange, and thin orange lines run outward from it along several struts into the rest of the lattice, as if value flows from that core through the whole structure. Faint construction lines and a few dimension arrows around the edges.
```

## i2-red-queen · 16:9

```text
An engineer's sketch of a long descending escalator in a minimal, empty station. The escalator steps move downward, shown by small motion arrows along the handrail. A person runs hard up the moving steps, mid-stride, and stays exactly level with a small reference tick mark on the wall beside them. Lower down, a second person who has stopped to rest is being carried down toward the bottom, looking back up in surprise. The running person is the single orange accent.
```

## i3-bottleneck · 16:9

```text
An isometric technical sketch of a water pipeline running from left to right through a series of connected pipe segments of different diameters, with flanges, bolts, valves and pressure gauges whose dials are blank. Water pours generously into a wide funnel at the left end and the wide pipes are full, but one short, narrow segment in the middle chokes the flow: water backs up and spills over just before it, and only a thin trickle reaches a bucket at the right end. That one narrow pipe segment is the single orange accent.
```

## i4-seeds · 16:9

```text
A technical sketch, seen from a high three-quarter angle, of a neat grid of one hundred small identical seedling pots arranged ten by ten on a long workbench. Most pots hold tiny ordinary sprouts of about the same small size. Exactly ten pots, scattered irregularly across the grid, have shot up into tall, flourishing plants that tower over all the others. The ten tall plants are the single orange accent.
```

## i5-ox · 4:3

```text
A witty engineer's sketch. An elaborate, precisely engineered aqueduct with small arches, a filter tank, measured channels and a little flow meter with a blank dial delivers clear water into a perfect stone trough. Beside the trough a large, stubborn water buffalo turns its head away and refuses to drink, while a small engineer in shirtsleeves holding a blank clipboard looks on and scratches his head. The engineered water channel is the single orange accent.
```

## 风格说明（接在每段提示词后）

```text
Style: a precise hand-drawn technical sketch from an engineer's notebook, in the spirit of an old almanac crossed with a hacker's lab notebook: crisp black fineliner line art with light hatching, isometric or orthographic construction lines, small dimension lines and arrows used as decoration, on warm off-white graph paper (#F3EEE2) with a faint pale grid. Witty, clever and uncluttered, with plenty of empty space. Exactly ONE accent color, orange highlighter (#E8552A), used only on the key element named above; everything else is black ink on the graph paper. No text, no letters, no numbers, no handwriting, no labels, no signature, no watermark, no frame.
```
