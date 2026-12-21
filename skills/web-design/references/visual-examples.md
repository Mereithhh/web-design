# 网页视觉案例

[打开离线样本集](../assets/studies/index.html)可筛选、切换尺寸和操作。找灵感时根据眼前问题选相关行，看实际画面；需要实现细节才读对应 HTML。色彩、版式和交互可以分别借鉴。这里的品牌、数据和插图仅作演示，别当成客户素材。

换机器或增补样例后，从技能目录运行 `python3 scripts/studies.py` 核对目录、双端预览和案例引用。需要独立文件时加 `--html <输出路径.html>`，可在无网络的浏览器里打开。

要做会动的首屏、群像、材质或空间交互，直接去[动态案例](motion-studies.md)看操作、实现和取舍，或[离线试玩](../assets/studies/index.html#motion)。

需要同一个任务的不同解法时，看[X / Twitter 设计选集](x-picks.md)里的[活动入口](../assets/studies/index.html#festival)、[作品收藏](../assets/studies/index.html#archive)等对照。十个新增样本都可[离线打开](../assets/studies/index.html#picks)。

## 本地样本

| 可操作示例 | 视觉方向 | 本地截图 | 观察 |
|---|---|---|---|
| [水庭](../assets/studies/inn.html) | 旅宿摄影 | [桌面](../assets/studies/preview/inn.webp) · [手机](../assets/studies/preview/inn-phone.webp) | 用窗灯吸引视线，给标题留出暗部。 |
| [折页](../assets/studies/fold.html) | 平面构成 | [桌面](../assets/studies/preview/fold.webp) · [手机](../assets/studies/preview/fold-phone.webp) | 折纸图案呼应出版主题，票根用来确认场次。 |
| [沿河走](../assets/studies/ride.html) | 地图手册 | [桌面](../assets/studies/preview/ride.webp) · [手机](../assets/studies/preview/ride-phone.webp) | 地图讲方位，里程图讲顺序。共享同一个选中点。 |
| [泥间](../assets/studies/ceramic.html) | 器物静物 | [桌面](../assets/studies/preview/ceramic.webp) · [手机](../assets/studies/preview/ceramic-phone.webp) | 近景交代釉面和杯沿，规格留在图外，方便核对。 |
| [字面](../assets/studies/type.html) | 瑞士平面 | [桌面](../assets/studies/preview/type.webp) · [手机](../assets/studies/preview/type-phone.webp) | 用同一段中英混排的文字比较字形，其他变量先不动。 |
| [圆里有圆](../assets/studies/orbit.html) | 生成艺术 | [桌面](../assets/studies/preview/orbit.webp) · [手机](../assets/studies/preview/orbit-phone.webp) | 让参数直接改变图形，重置后能回到原来的曲线。 |
| [侧记](../assets/studies/notes.html) | 浅色工作台 | [桌面](../assets/studies/preview/notes.webp) · [手机](../assets/studies/preview/notes-phone.webp) | 用访谈原话支撑结论，让人能从摘要返回语境。 |
| [橙队](../assets/studies/citrus.html) | 复古套色 | [桌面](../assets/studies/preview/citrus.webp) · [手机](../assets/studies/preview/citrus-phone.webp) | 角色制造动势，口味和数量用简短文字解释。 |
| [候山](../assets/studies/essay.html) | 中文杂志 | [桌面](../assets/studies/preview/essay.webp) · [手机](../assets/studies/preview/essay-phone.webp) | 旁注依附原段。窄屏时移回段尾，让阅读顺序自然延续。 |
| [雨隙](../assets/studies/rain.html) | 气象信息 | [桌面](../assets/studies/preview/rain.webp) · [手机](../assets/studies/preview/rain-phone.webp) | 先给出能动身的时间，再用无雨区间解释建议。 |
| [层间](../assets/studies/archive.html) | 印刷档案 | [桌面](../assets/studies/preview/archive.webp) · [手机](../assets/studies/preview/archive-phone.webp) | 网格方便认图，列表方便逐列比较。 |
| [湿地](../assets/studies/fog.html) | 氛围声景 | [桌面](../assets/studies/preview/fog.webp) · [手机](../assets/studies/preview/fog-phone.webp) | 用画面传达声音的质地，让播放与暂停随时可见。 |
| [小满](../assets/studies/calendar.html) | 柔和彩色 | [桌面](../assets/studies/preview/calendar.webp) · [手机](../assets/studies/preview/calendar-phone.webp) | 一周和一月共享同一个日期。空白的一天也要有明确反馈。 |
| [栈桥](../assets/studies/latency.html) | 暗色监控 | [桌面](../assets/studies/preview/latency.webp) · [手机](../assets/studies/preview/latency-phone.webp) | 突出异常时段。窄屏保留定位问题的请求编号和耗时。 |
| [青穗](../assets/studies/ledger.html) | 私人账本 | [桌面](../assets/studies/preview/ledger.webp) · [手机](../assets/studies/preview/ledger-phone.webp) | 总额、分项和占比都可能透露金额，一起处理视觉遮挡。 |
| [听野](../assets/studies/dusk.html) | AI 复核与面积图 | [桌面](../assets/studies/preview/dusk.webp) · [手机](../assets/studies/preview/dusk-phone.webp) | 展开声纹助手的依据，确认分类再撤销。02:00 的鸟鸣和待辨各变 3 段，总数保持 102。 |

选择困难时查[设计原则](design-principles.md)。试用时换一次选择再恢复，看看原文、明细、合计或图表有没有落后一步。手机上按真实的阅读顺序看，尤其留意溢出和被遮住的入口。

## 可选的外部对照

下面只在用户点名、要查来源或本地样本缺少相关题材时使用。无需安装、登录或把资料发送给外部服务。遇到限制就用本地样本。外部代码仅供阅读。

### affectUI 与 BoardUI · 从任务状态到数据复核

设计 AI 工作台时优先看 [affectUI](https://www.affectui.com/)。它把后台进度、执行细节和需要人决定的事分开呈现。做数据看板时对照 [BoardUI 中文站](https://www.boardui.com/zh-hans)。[听野](../assets/studies/dusk.html) 是两者结合的离线改编，可直接试用，无需组件源码。

| 设计问题 | 原站示例 | 可迁移的做法 |
|---|---|---|
| 后台任务如何少占空间 | [Agent Island](https://www.affectui.com/components/agent-island) | 收起时只留当前步骤和用时。展开后把最近几步的结果靠右对齐，暂停时保留现场，原位切换为继续。 |
| 怎样让人追查工具结果 | [Tool Call Card](https://www.affectui.com/components/tool-call-card) | 完成后将整组调用收成一行次数和用时。先展开到每步的一句话摘要，再按需看参数与返回值。 |
| 什么时候需要停下来 | [Approval Card](https://www.affectui.com/components/approval-card) | 在决定旁写清动作、影响对象和范围。按钮用「归入鸟鸣」「保留待辨」这类能预知结果的词，收起面板仍能看到待复核状态。 |
| 怎样让短句有节奏 | [Text Reveal](https://www.affectui.com/motion/text-reveal) | 轻微上移，逐词从模糊到清晰。中文可按意群出现。任务结果、报错和减少动态效果时直接显示全文。 |
| 如何边读趋势边查数 | [BoardUI 面积图卡](https://www.boardui.com/zh-hans/components/area-chart-card) | 看总量用堆叠，看各条走势用重叠，看份额用百分比。游标、时段、总数和分项共用一次选择。触屏可拖动，也能按步切换。 |
| 上传过程放在哪里 | [BoardUI 文件上传](https://www.boardui.com/zh-hans/components/file-upload) | 在拖放区边缘显示进度，原位反馈完成或失败。说明和报错共用同一套文件限制。 |

上述做法来自公开预览和文档。Agent Island、Approval Card、面积图卡的源码标为 Pro。离线样例只模拟分类和撤销，不连接真实模型或外部系统。

### Open Design · 截图与 HTML 源码

| 场景 | 实例 | 值得借鉴的处理 |
|---|---|---|
| 预约与报名 | [Meridian 截图](https://raw.githubusercontent.com/nexu-io/open-design/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/docs/screenshots/skills/waitlist-page.png) · [源码](https://github.com/nexu-io/open-design/blob/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples/waitlist-page/example.html) | 醒目的标题和报名框共用中轴，透视线在表单下方汇聚，视线自然回到输入区。 |
| 长文与指南 | [Auny 截图](https://raw.githubusercontent.com/nexu-io/open-design/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/docs/screenshots/skills/digital-eguide.png) · [源码](https://github.com/nexu-io/open-design/blob/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples/digital-eguide/example.html) | 目录用点线连接标题和页码，正文把关键引文拉到页边。窄屏可让引文回到相关段落。 |
| 手机引导 | [Lull 截图](https://raw.githubusercontent.com/nexu-io/open-design/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/docs/screenshots/skills/mobile-onboarding.png) · [源码](https://github.com/nexu-io/open-design/blob/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples/mobile-onboarding/example.html) | 前两屏的继续按钮位置稳定。到了登录页，插画让出位置，容纳几种登录方式。 |
| 浅色数据面板 | [GitHub Dashboard 截图](https://raw.githubusercontent.com/nexu-io/open-design/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/docs/screenshots/skills/github-dashboard.png) · [源码](https://github.com/nexu-io/open-design/blob/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples/github-dashboard/example.html) | 先看总量和增减，再把趋势与贡献者并排，最后下钻到活动明细。 |
| 深色工具页 | [FlowAI 截图](https://raw.githubusercontent.com/nexu-io/open-design/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/docs/screenshots/skills/flowai-live-dashboard-template.png) · [源码](https://github.com/nexu-io/open-design/blob/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples/flowai-live-dashboard-template/assets/template.html) | 成员状态、角色分布和席位用量分别用列表、柱形、进度条回答不同问题。 |

更多 [Open Design 示例](https://github.com/nexu-io/open-design/tree/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/plugins/_official/examples)和[设计系统](https://github.com/nexu-io/open-design/tree/7f5c0c0d96313388847a0a3aa66a87b7fb6b020d/design-systems)。示例中出现的品牌、数据和表单行为不代表当前项目的事实或功能。

### taste-skill · 同一首屏在两种宽度下的取舍

| 实例 | 对照 | 值得借鉴的处理 |
|---|---|---|
| Haus August · 住宿 | [桌面](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/haus-august.webp) · [手机](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/haus-august-phone.webp) | 桌面用两张室内照片夹住预订入口。手机把照片换到文字上下，窗景和按钮都留得下。 |
| Late Rally · 活动 | [桌面](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/late-rally.webp) · [手机](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/late-rally-phone.webp) | 球桌斜线把插画和标题接在一起。手机把插画移到标题上方，日期紧跟标题，保留入场信息。 |
| Tracewell · 技术产品 | [桌面](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/tracewell.webp) · [手机](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/tracewell-phone.webp) | 先提出用户要排查的问题。手机把大幅图形移到下方，保留问题和打开追踪记录的按钮。 |
| Rimshot · 音乐工具 | [桌面](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/rimshot.webp) · [手机](https://raw.githubusercontent.com/Leonxlnx/taste-skill/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples/v2.6/launch/rimshot-phone.webp) | 字标、波形和播放键共用同一组暖色。手机上先让人找到播放键，再展示波形。 |

更多 [taste-skill 作品](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb/examples)。局部改版可以对照 [unslop 的示例图](unslop/refs.md)，保留原有品牌与操作。

### 实站与落地页

- [Stripe Press](https://stripe.press/) 把书名做成导航，读者选书时能同时看到封面和背景。做作品集时，可以让作品本身承担选择入口。
- [Linear](https://linear.app/) 在标题和行动按钮下露出工作界面，向下滚动就能看清任务上下文。适合有实际产品可展示的官网。
- [landing-page-design](https://github.com/skills-101/superpowers/blob/becc25649700d5457772a00e5143e28ccf9e5afa/guides/design/landing-page-design/SKILL.md) 适合排查转化问题。用户能否看懂点击后会发生什么？手机上填写必需信息是否顺手？按真实流程取舍章节，别照搬示例里的背书和数字。

### 什么值得做（Stringers）与实站

- [沿途](https://stringers.io/skills/reports/huashu-design/demos/yantu.html)用地图和路条解释同一趟骑行。[山间咖啡](https://stringers.io/skills/reports/huashu-design/demos/shanjian/index.html)把份数和产地偏好投到全年计划。
- [Lull](https://stringers.io/skills/reports/antialgorithm/demo/with/)先说什么时候能出发，没合适的时间就明确说明。[穴窑](https://stringers.io/skills/reports/auteur/demo/auteur/index.html)用剖面和烧制过程组织叙事。
- [周月切换](https://stringers.io/motion/play/calendar-week-month-morph.html)保留选中日。[网格与列表](https://stringers.io/motion/play/grid-to-list-layout-morph.html)保留作品次序。[数量与小计](https://stringers.io/motion/play/elastic-quantity-stepper.html)一起变化。
- [The Fold](https://thefold.news/leading/)允许读者自己增减行距。[Allo](https://allo.joshpuckett.me/)把字体放在可筛选的表格中。[Gears](https://ciechanow.ski/gears/)提供全篇暂停。
- 两个反例可用来检查状态遗漏。[Pocket](https://stringers.io/skills/reports/styleseed/demo/with-mobile/index.html)遮了总额仍露出分账户数值。[Fieldnote](https://stringers.io/skills/reports/styleseed/demo/with-landing/index.html)选中另一条引用时播放时间没有跟着移动。

需要找实站时只搜公开的行业、页面任务或视觉手法，避免带出内部项目名、截图和数据。看不到实际画面就说明限制。
