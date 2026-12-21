# Web Design

一份可以装进项目的网页设计技能。44 个独立网页、88 张桌面与手机预览，选好参考就能看源码、试操作。样本集可离线使用。

**[在线试玩](https://web-design.mereith.dev/)** · [动效收藏](https://web-design.mereith.dev/#stringers) · [安装说明](https://web-design.mereith.dev/#install) · [下载技能包](https://web-design.mereith.dev/web-design.zip) · [下载单文件样本集](https://web-design.mereith.dev/gallery.html)

[![水庭的旅宿摄影](skills/web-design/assets/studies/preview/inn.webp)](https://web-design.mereith.dev/inn)

## 安装

在项目目录中运行，按提示选择 Codex、Claude Code、Cursor 等工具。需要 Node.js 和 npx。`-p` 指定安装到当前项目。

```sh
npx skills add Mereithhh/web-design -p
```

也可从 [mereith.dev](https://web-design.mereith.dev/) 直接安装，两个入口提供同一份技能。

```sh
npx skills add https://web-design.mereith.dev -p
```

手动安装时，把 [ZIP](https://web-design.mereith.dev/web-design.zip) 解压进项目的 `.agents/skills/web-design/`，确认 `SKILL.md` 在该目录第一层。Claude Code 可放在 `.claude/skills/web-design/`。已存在同名目录时先备份或换一个项目。其他支持 Agent Skills 的工具可将整个 `web-design` 目录放进对应的技能目录。

打开新会话，试试下面任意一句。

> 用 web-design 做一个周末电影节选场页。先看「寄野」和「折页」，换场时同步更新票根上的片名、时间和地点。

> 用 web-design 评审这个看板，只列最影响判断的三个问题。重点看手机上的图例、异常点和数据明细。

## 可以翻什么

| 想解决的问题 | 从这里开始 |
| --- | --- |
| 同一个题材能有几种做法？ | [活动入口](https://web-design.mereith.dev/#festival)对照海报、票根和观众留言，共 [8 组对照](skills/web-design/references/x-picks.md)。 |
| 想找动效参考或现成项目？ | [动效收藏](https://web-design.mereith.dev/#stringers)按 Stringers「动效与 3D」收录 [10 个项目](skills/web-design/references/stringers-motion.md)，含原片、10 个独立交互案例、原站演示、实测和 GitHub 链接。 |
| 怎么做有用的动效？ | [18 个动态案例](https://web-design.mereith.dev/#motion)可以停住行人、拆开镜头、拖动箔面或翻看唱片。 |
| 选中一项之后，哪些信息要跟着变？ | [听野](https://web-design.mereith.dev/dusk)可以查看声纹线索、确认分类再撤销，核对分项与总数。 |
| 如何减少模板感？ | [9 条设计原则](skills/web-design/references/design-principles.md)、[风格指南](skills/web-design/references/styles.md)与[旧页面改版](skills/web-design/references/unslop/overview.md)。 |

## 离线与构建

直接在浏览器里打开 `skills/web-design/assets/studies/index.html`，或下载上面的单文件样本集。本地案例包含所需脚本和素材，打开即可使用。原片由 [Stringers](https://stringers.io/skills/#cat=motion) 在线提供，离线版点「原片」才会联网。部分场景需要 WebGL，无法启用时显示静态预览。部分摄影与角色插画由 AI 生成，样例品牌、数据和交易操作均为演示。

如需重新构建，从仓库根目录执行以下命令，使用 Git 和 Python 3.10+ 标准库。构建器只打包 Git 已跟踪的技能文件，重新生成 `.site/`，其中包含网页、离线 HTML、ZIP、SHA-256 校验值与安装索引。

```sh
python3 -B skills/web-design/scripts/test_studies.py
python3 -B tools/build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory .site
```

## 参考与署名

由 [Mereith](https://github.com/Mereithhh) 选编。各案例的参考出处和改编思路见[视觉案例](skills/web-design/references/visual-examples.md)、[动效来源](skills/web-design/references/motion-studies.md)与 [X 创作者原帖](skills/web-design/references/x-picks.md)。[动效收藏](skills/web-design/references/stringers-motion.md)列出了来源、作者、演示与独立案例。随附 [Three.js](skills/web-design/assets/studies/motion/three-LICENSE.txt) 与 [Matter.js](skills/web-design/assets/studies/motion/matter-js-LICENSE.txt)，均遵循 MIT 许可。

[unslop 参考资料](skills/web-design/references/unslop/overview.md)来自 Damir Sokolovsky（[@heydamir](https://x.com/heydamir)）的 [unslop](https://github.com/heydamir/unslop)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 标注来源与改动。技能入口、改版流程和案例选择已为此项目调整。
