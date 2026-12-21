# 按读者任务选风格

先用真实的标题、最长一行和最容易误读的数据试排。以下是起点，已有品牌规范优先。

| 方向 | 何时使用 | 先做哪个决定 |
|---|---|---|
| [Bespoke](taste-bespoke.md) | 成品缺少辨识度 | 从真实的票根、记录或地图借用一种阅读方式。 |
| [Web-Craft](taste-web-craft.md) | 官网、作品集、活动页 | 选一件只属于这个项目的东西，把它放在第一眼能看到的位置。 |
| [Anthropic-Brand](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) | 用户明确指定这一品牌调性 | 先核对获准使用的品牌规范。可从暖白背景、炭黑字、无衬线标题配衬线正文试排。 |
| Editorial-Paper | 简历、展签、白皮书 | 按成品纸张比例排版，拿墨蓝 `#1b365d` 标出层级，暖纸底 `#f5f4ed` 上用近黑正文。 |
| Reader-Web | 随笔、技术文章 | 用一段连续正文确定行长，再安排旁注与章节间距。 |
| Investor-Sober | 路演与数据备忘录 | 一页一个判断，图下保留口径、日期、单位和来源。 |
| [Dark-Dashboard](taste-dark-dashboard.md) | 实时监控与异常定位 | 连续比较多张图，核对同一颜色是否仍表示同一实体。 |

## 一页纸与长文

印刷感可参考 [Kami](https://github.com/tw93/Kami)。以同一衬线字族的字号与字重组织版面。日期、页码和图注沿同一条线对齐，打印预览中检查背景色被忽略、孤行和跨页表格。短简历优先删低价值修饰，避免为塞字而降低整体字号。

长文先试[候山](../assets/studies/essay.html)的旁注和[字面](../assets/studies/type.html)的字体切换。宽屏把注释放在对应段落旁，手机移回段尾，保留读者当前位置。下面是一组可离线使用的起始值，按实际字面和语言微调。

```css
article {
  margin-inline: auto;
  max-width: 38em;
  padding: clamp(2rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem);
  color: #1a1a1a;
  background: #fafaf7;
  font: 18px/1.55 Charter, Georgia, "Songti SC", "Noto Serif SC", serif;
  overflow-wrap: anywhere;
}
article h1 { font-size: clamp(1.8em, 6vw, 2.45em); line-height: 1.25; }
article h2 { margin: 3em 0 .8em; line-height: 1.3; }
article p { margin: 0 0 1.5em; }
article a { text-underline-offset: .18em; }
```

## 商务材料

参考瑞士国际主义版式，用网格把判断、图表与脚注对齐。在 `#fafaf8` 上排无衬线正文，使用 `#002fa7` 标出要读的一条线或一列数。先决定读者要看排名、变化还是结构，再选横向条形、折线或分组明细。并排图表使用可比较的刻度，预测范围与已实现值分开标注。缩到手机宽度时把单位、基准和来源放回各自的图旁。
