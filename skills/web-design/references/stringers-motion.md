# Stringers 动效收藏

[打开动效收藏](../assets/studies/index.html#stringers) · [原站分类](https://stringers.io/skills/#cat=motion)

按 2026 年 12 月 21 日新加坡时间「动效与 3D」默认展示顺序收藏前 10 项。顺序固定，原站可能变化。选参考时先按动作和场景匹配，序号只标记当时的位置。

本地小图是独立绘制的动作示意，可离线播放和暂停。项目名链接到 Stringers 实测报告，场景名链接到在线演示，仓库链接到原作者。使用第三方代码或素材前单独核对依赖与许可。

| 序号 | 项目与实测 | 在线演示 | 原仓库 | 设计要点 |
|---|---|---|---|---|
| 01 | [Scroll World](https://stringers.io/skills/reports/scroll-world/) | [咖啡庄园](https://stringers.io/skills/reports/scroll-world/demos/coffee/index.html) | [oso95/scroll-world](https://github.com/oso95/scroll-world) | **滚动长镜头**　把滚动距离映射到镜头位置，倒滚时让场景与章节一起回退。可对照[《巡灯手记》](../assets/studies/cape.html)。 |
| 02 | [papercraft](https://stringers.io/skills/reports/papercraft/) | [黄昏港口](https://stringers.io/skills/reports/papercraft/demo/with/) | [xikhar/papercraft](https://github.com/xikhar/papercraft) | **纸艺立体书**　让每片纸绕折线立起，阴影跟着开合角度变化，先露主体再展开背景。 |
| 03 | [React Bits](https://stringers.io/skills/reports/react-bits/) | [摄影作品集](https://stringers.io/skills/reports/react-bits/play/studio.html) | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | **弧形展墙**　把作品放在同一条弧线上，滚动时让中间那张最清楚，保留前后作品的边缘。 |
| 04 | [Kage](https://stringers.io/skills/reports/kage/) | [夜登灯塔](https://stringers.io/skills/reports/kage/demo/with-kage/) | [MengTo/kage](https://github.com/MengTo/kage) | **夜景推镜**　用远处的光标记目的地。让近景更快掠过，给每段文字留一段镜头停稳的时间。 |
| 05 | [PixelFX](https://stringers.io/skills/reports/pixelfx/) | [月下训练场](https://stringers.io/skills/reports/pixelfx/demo/game-with/index.html) | [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | **像素粒子**　先用短闪标出命中帧，再让粒子沿受力方向散开。降低动态效果时保留命中提示。 |
| 06 | [Fancy](https://stringers.io/skills/reports/fancy/) | [贴纸工作台](https://stringers.io/skills/reports/fancy/demo/index.html#stickers) | [danielpetho/fancy](https://github.com/danielpetho/fancy) | **重力贴纸**　放手时沿拖动方向滑出去，碰撞后逐渐减速。停稳后停止计算。可对照[《游园》](../assets/studies/stickers.html)。 |
| 07 | [shadergradient](https://stringers.io/skills/reports/shadergradient/) | [情绪光球](https://stringers.io/skills/reports/shadergradient/demo/lab/orb.html) | [ruucm/shadergradient](https://github.com/ruucm/shadergradient) | **渐变材质球**　高光沿曲面移动，细颗粒贴着表面走。让标题远离最亮的区域。 |
| 08 | [uvcanvas](https://stringers.io/skills/reports/uvcanvas/) | [Velustro 首屏](https://stringers.io/skills/reports/uvcanvas/demo/hero.html?s=Velustro) | [latentcat/uvcanvas](https://github.com/latentcat/uvcanvas) | **流光背景**　给背景划出明暗区域，把动态色带留在边缘。用最亮的一帧检查正文对比度。 |
| 09 | [Clearwater](https://stringers.io/skills/reports/clearwater/) | [海岛度假村](https://stringers.io/skills/reports/clearwater/demo/lagoa-with/) | [Aureliengmz/clearwater](https://github.com/Aureliengmz/clearwater) | **浅水波纹**　涟漪从触点向外扩散，局部扰动随距离衰减。无交互时保留水底光纹。 |
| 10 | [Liquid Glass](https://stringers.io/skills/reports/liquid-glass/) | [音乐播放器](https://stringers.io/skills/reports/liquid-glass/demo/with/index.html) | [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) | **玻璃折射**　让玻璃边缘随滑块位置偏折背景纹理，当前音量和操作标签仍保持清晰。 |

## 相似效果怎么选

- **滚动叙事**　Scroll World 适合用连续镜头串起一段工序，Kage 适合用空间纵深带人接近一个目标。对照原站时留意视频素材与实时场景的区别。
- **作品与反馈**　要看清作品次序用 React Bits，要自由摆放对象用 Fancy。纸张开合看 papercraft，瞬时命中看 PixelFX。
- **材质和背景**　单个立体主体看 shadergradient，铺满画面的流光看 uvcanvas。触点扰动水面看 Clearwater，控件移动时的局部折射看 Liquid Glass。

更多离线交互见[动态设计案例](motion-studies.md)。
