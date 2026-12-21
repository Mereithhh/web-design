# 动态设计案例

[动效收藏 · Stringers 前 10 项](stringers-motion.md)包含原项目、实测与独立演示。想先看动作可[打开离线交互案例](../assets/studies/index.html#stringers)。

[离线试玩](../assets/studies/index.html#motion) · 按要表达的内容选一行，点样例名看独立实现。最后一列是外部灵感来源，首行为 MiroFish，其余来自什么值得做。样例均为原创，操作和技术可以与原站不同，不依赖外站、素材下载或登录。

| 样例和截图 | 值得借鉴的动作 | 来源 |
|---|---|---|
| [散场以后 · 分层群像](../assets/studies/crowd.html) [桌面](../assets/studies/preview/crowd.webp) / [手机](../assets/studies/preview/crowd-phone.webp) | 多人社区、观众或协作。用有区别的角色，按远近改变尺寸、清晰度与步速。点名时停住这个人，旁边照常走。 | [MiroFish](https://mirofish.ai/) |
| [色散 · 箔面形变](../assets/studies/foil.html) [桌面](../assets/studies/preview/foil.webp) / [手机](../assets/studies/preview/foil-phone.webp) | 强调纸张、服饰或工艺。拖动改变局部高度，用相邻点的坡度算高光。换材质时沿用同一张曲面。 | [Holocloth](https://stringers.io/skills/reports/holocloth/demo/holocloth/) |
| [巡灯手记 · 滚动长镜头](../assets/studies/cape.html) [桌面](../assets/studies/preview/cape.webp) / [手机](../assets/studies/preview/cape-phone.webp) | 需要讲清路径或工序。让滚动位置同时控制近景、远景和章节，反向滚动也要对得上。保留章节直达。 | [微缩咖啡庄园](https://stringers.io/skills/reports/scroll-world/demos/coffee/index.html) |
| [失而复合 · 玻璃碎裂](../assets/studies/crack.html) [桌面](../assets/studies/preview/crack.webp) / [手机](../assets/studies/preview/crack-phone.webp) | 展览或修复主题。以落点为中心划分多边形，在同一张海报上裁片，合拢时复原。正文和按钮留在裁片外。 | [玻璃展](https://stringers.io/skills/reports/canvas-ui/demo/shatter.html) |
| [游园 · 重力贴纸](../assets/studies/stickers.html) [桌面](../assets/studies/preview/stickers.webp) / [手机](../assets/studies/preview/stickers-phone.webp) | 适合海报、玩具、活动周边。放手时取最近一段速度，碰撞后损失能量，停稳后或到达时间上限就停止计算。 | [Fancy](https://stringers.io/skills/reports/fancy/demo/index.html#stickers) |
| [余波 · 液态字形](../assets/studies/tide.html) [桌面](../assets/studies/preview/tide.webp) / [手机](../assets/studies/preview/tide-phone.webp) | 用指针波纹改变字形。每帧从原始排版取样，水退后字迹清晰。文章和主操作留在正常页面中。 | [潮汐](https://stringers.io/skills/reports/canvas-ui/demo/liquid.html) |
| [镜内 · 器件拆解](../assets/studies/lens.html) [桌面](../assets/studies/preview/lens.webp) / [手机](../assets/studies/preview/lens-phone.webp) | 结构和功能有关系时才拆。沿轴排开，保留零件次序，拖光圈比较通光孔径。图解可用矢量图，需要自由转动时再建模。 | [相机拆解](https://stringers.io/skills/reports/open-3d-skills/demo/camera/) |
| [慢转 · 唱片架与声音](../assets/studies/vinyl.html) [桌面](../assets/studies/preview/vinyl.webp) / [手机](../assets/studies/preview/vinyl-phone.webp) | 让同一批封面移动，保留选择、播放位置和焦点。试听由用户发起，波形读实际采样，关闭时停音。 | [黑胶书架](https://stringers.io/motion/play/vinyl-3d-perspective-shelf.html) |

## 怎样借用 MiroFish 的群像

原站用黑白人物在首屏下沿穿行。后排更小、更虚，前排轮廓分明。标题留在稳定区域，一眼能同时读到个体和规模。先选能代表主题的个体，例如合唱节的声部、码头上的小船。只剩一种剪影时，可用朝向、间距和步速区分。

[散场以后](../assets/studies/crowd.html)把这套关系移到电影院。人物移出画面后从另一端再次入场，轻微错步，指针经过时局部让开。新增的点选和留言让人能停下来读一个人的观后感。窄屏先减少同屏人数，给文字、暂停和换人入口留位置。人物密度不代表真实在线人数。

## 试完再决定是否保留

- 慢拖、快甩、放手、逆向、重置，对象的选择和数据应该能一路跟上。对照静止画面，看看运动补充了什么信息。
- 手机没有悬停。为关键结果留点按或键盘操作，避免横向拖动占走整页滚动。系统要求减少动态时，可改成静态分层、直接跳章或瞬时切换。
- 大画面先控制像素量、离屏运算和循环寿命。这里用矢量分层代替大段视频，用局部取样或矢量裁片避开整页捕获的兼容性问题。原型中的材质和光学结构只作视觉示意。

数据产品的开屏、数字与状态反馈另见[数据动效](motion-playbook.md)。
