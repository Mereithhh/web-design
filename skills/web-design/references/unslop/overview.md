# 改造已有界面 · unslop

先看真实页面，找出最影响使用或最显得千篇一律的地方。结合产品内容提出修改。评审只给判断，已委托改动就按范围直接做。

## 根据手头材料开始

- 有源码时，在原项目里运行并截图，沿用已有组件和品牌。轻度 polish 只处理问题所在，保留原有功能、内容和无关布局。
- 只有链接时，查看公开页面和响应式布局。对照实际界面记录问题，不把登录状态、私有数据或第三方素材打包进副本。
- 只有截图时，评审可直接在图上指出问题。需要实现就按可见内容做静态稿，说明无法验证的交互。交付副本时说明线上页面未变。

## 改动与复查

用改前和改后的手机、桌面截图比较。读者能否更快找到重点？品牌还认得出来吗？操作状态、文案、焦点与触屏行为是否清楚？试走原来的关键操作，修复回归。

按问题选读[常见迹象](signs.md)、[样式参数](tokens.md)、[配图](visuals.md)、[示例](refs.md)或[图像效果](effects.md)。保留有实际用途的设计，即使它也出现在清单里。上游的方向卡、等待确认和九轮步骤仅供参考。

另行付费生图前说明提示词、模型和尺寸，取得授权。不要自行接入外部服务。

若需要录制改版过程，参考[上游 Story Video](https://github.com/heydamir/unslop/blob/a6f121eee5f29c2f74976b75456feae8b66afb3a/skills/unslop/SKILL.md#story-video)。本包未捆绑上游录制脚本。使用其流程时保留署名 `unslop by @heydamir`。

## 本地化改动

本目录改写了改版流程及验收方式，并为英文参考文件补充来源和许可说明。示例图改为固定版本的上游链接。原始流程见[上游文档](https://github.com/heydamir/unslop/blob/a6f121eee5f29c2f74976b75456feae8b66afb3a/skills/unslop/SKILL.md)。

## 来源与许可

- 上游：[heydamir/unslop](https://github.com/heydamir/unslop)，固定在 [`a6f121eee5f29c2f74976b75456feae8b66afb3a`](https://github.com/heydamir/unslop/tree/a6f121eee5f29c2f74976b75456feae8b66afb3a)（2026-11-06 取的 main HEAD）。
- 作者：Damir Sokolovsky（[@heydamir](https://x.com/heydamir)，[heydamir.design/unslop](https://heydamir.design/unslop)），X 上 Unslopping 系列的发起人。
- 许可：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（[上游 LICENSE](https://github.com/heydamir/unslop/blob/a6f121eee5f29c2f74976b75456feae8b66afb3a/LICENSE)）。本目录是改编，改动见上节；复制或再改编时保留这份署名、许可链接和改动说明。上游材料按原样提供，不附带任何担保（见许可第 5 节）。
