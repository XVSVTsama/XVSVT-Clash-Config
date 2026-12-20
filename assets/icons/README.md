# 图标资源与使用说明

这里集中记录 `mihomo.yaml`、`script-standard.js` 的代理组、实验分组和 Bettbox 功能开关实际使用的图标。图标来源、许可和使用范围以本页及链接的上游说明为准，主 README 仅保留致谢入口。

## 维护约定

- **优先 SVG，而不是 PNG**。优先选择同一上游、语义和视觉合适的原生矢量版本；不把 PNG 嵌入 SVG，也不为统一扩展名强行描摹或牺牲清晰度。
- `self-` 表示本仓库自绘或自用制作的素材；`upstream-<作者或项目>-` 标示第三方来源，不表示本仓库拥有相关品牌权利。
- 本目录只保留 YAML / JS 实际引用的图像，包括开关控制的可选功能和运行时生成的分组；不预存未使用的图标。`assets/avatar.png` 是主 README 正在使用的头像，不属于本目录图标。
- 新增或替换图标时，同步修改 YAML、JS 内嵌模板及其他运行时引用，并更新本页的文件清单、来源、改动与许可说明。删除失去全部配置引用的旧图片，保留适用的署名与许可文本。
- 配置统一引用本仓库默认分支（`MetaCubeX/mihomo/tun`）的 `https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/MetaCubeX%2Fmihomo%2Ftun/assets/icons/<文件名>`；图片资源只存放在默认分支，其他分支通过该地址引用。本地修改须发布后远程地址才会更新；客户端或 CDN 可能仍有缓存。

## 尺寸与视觉归一化

当前配置引用的 60 张图标（8 PNG、52 SVG）统一按以下原则处理：

- PNG 使用 **144×144 像素**透明画布；SVG 使用 **`viewBox="0 0 100 100"`**。按完整可见图形边界等比缩放并居中，不拉伸、不裁掉可见内容，也不以其他图案替换原稿。
- 图形最长可见边以画布的**约 80%**为目标，四周保留留白。占比是视觉目标而非逐像素硬阈值；抗锯齿、低透明度边缘和阴影会使实际非透明边界略有差异，处理时仍保留这些内容。
- 为平衡横向旗帜与细线图形的小尺寸辨识度，以下文件作轻微光学放大：`upstream-Qure-Style-SVG-Netherlands.svg`、`upstream-Qure-Style-SVG-Singapore.svg`、`upstream-Qure-Style-SVG-United_States.svg`、`upstream-simple-icons-meta.svg` 的目标约 **83%**；`upstream-clash-verge-rev-balance.svg` 的目标约 **84%**。其他文件按约 80% 处理。
- PNG 仅进行等比重采样和透明留白调整；SVG 保留原路径、填色、渐变、裁剪定义及内部引用，通过外层等比变换调整尺寸与位置。原有可辨识设计和配色保留，PNG 不描摹为 SVG，SVG 不栅格化。

尺寸归一化仅改变尺寸、位置与留白，**不改变来源、许可、署名要求、商业用途限制或品牌权利边界**；下列各来源的说明与限制仍适用。

## 使用范围与许可边界

这些图像在本项目中用于标识代理策略、服务及设置，不表示品牌方与本项目存在合作、赞助或背书关系。

仓库根目录的 [GPL-3.0 许可证](../../LICENSE) **不能自动替代第三方图标自身的许可，也不授予品牌商标权**。项目级许可证、单图许可和商标规范是不同层面的约束；未发现单图授权信息不等于没有限制。复用、修改、传播或商业使用前，应核对对应上游与权利人的条件；本页的署名不是额外授权。

## 本仓库制作的素材

| 文件 | 用途与来源 | 格式和使用条件 |
| --- | --- | --- |
| `self-Microsoft.svg` | 海外微软组；本仓库绘制的四色窗口图形 | 原生 SVG；本仓库原创表达部分遵循根 GPL-3.0，Microsoft 品牌图形、商标及其他第三方权利不因此获得授权。品牌使用应核对 [Microsoft 商标规范](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks)。 |
| `self-EHentai.svg` | E-Hentai 组；本仓库绘制的通用图库图形，不是 E-Hentai 标志 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不授予 E-Hentai 名称或其他第三方权利。 |
| `self-TCP.png` | 代理节点 DNS 使用 TCP 开关；本仓库制作的 TCP 盾形图标 | 保留现有 PNG；没有可复用的对应矢量原稿，不自动描摹。原创表达部分遵循根 GPL-3.0，不对可能涉及的第三方图形权利作额外授权。 |
| `self-filter-high.svg` | 剔除≥2x开关；本仓库原创的漏斗与向上箭头图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-filter-low.svg` | 剔除≤0.5x开关；本仓库原创的漏斗与向下箭头图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-filter-free.svg` | 剔除免费开关；本仓库原创的漏斗与零圆环图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-filter-type.svg` | 实验剔除指定类型开关；本仓库原创的漏斗与圆、三角、方三种图形（表不同类型） | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-udp.svg` | 试开启节点 UDP 开关；本仓库原创的数据包流图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-webrtc-block.svg` | WebRTC 阻断开关；本仓库原创的屏蔽网络盾牌图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-ipv6-prefer.svg` | IPv6 优先开关；本仓库原创的地球与向上箭头图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-dns-system.svg` | 国内DNS改用系统开关；本仓库原创的显示器与齿轮图形 | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-AI-Hark.svg` | AI-Hark 组；参考 [Hark 官方 App 图标](https://play.google.com/store/apps/details?id=com.hark.android) 重绘（深色圆角底 + 白色官方图形，图形路径取自 [hark.com](https://hark.com) 官网 logo） | 原生 SVG；原创重绘部分遵循根 GPL-3.0；Hark 品牌图形、名称与商标权归 Hark 权利人，不因本图标获得授权。 |
| `self-AI-Wabi.svg` | AI-Wabi 组；参考 [Wabi 官方 App 图标](https://play.google.com/store/apps/details?id=ai.wabi.android.app)（浅色底 + 五颗高光黑色圆球，圆点排布参考 [wabi.ai](https://wabi.ai) 官方标志）重绘 | 原生 SVG；原创重绘部分遵循根 GPL-3.0；Wabi 品牌图形、名称与商标权归 Wabi 权利人，不因本图标获得授权。 |
| `self-AI-Pickle.svg` | AI-Pickle 组；参考 [Pickle 官方 App 图标](https://play.google.com/store/apps/details?id=com.pickle.client) 重绘（白底 + 绿色角色与双眼） | 原生 SVG；原创重绘部分遵循根 GPL-3.0；Pickle 品牌图形、名称与商标权归 Pickle 权利人，不因本图标获得授权。 |
| `self-AI-Coding.svg` | AI-Coding 组；本仓库原创的紫色圆角底与代码括号图形（多应用聚合组，无单一官方 App 图标） | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |
| `self-AI-CN-Global.svg` | AI-CN Global 组；本仓库原创的红色圆角底、白色地球与星形图形（多应用聚合组，无单一官方 App 图标） | 原生 SVG；原创表达部分遵循根 GPL-3.0，不包含第三方品牌图形。 |

## aaANDkk / Qure_Style_SVG

来源固定为 [Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG/tree/8c483c202fc160aee1ab93eb7e0d68a0854834fd)。图标集包含多种来源，不能整体视为单一许可；具体来源见[上游第三方说明](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/THIRD_PARTY_NOTICES.md)。Qure 参考与重绘素材需保留 Koolson/Qure 署名，仅供学习交流，不用于商业盈利；品牌标志和商标仍归各自权利人所有。部分旗帜几何参考采用 MIT 许可的 [lipis/flag-icons](https://github.com/lipis/flag-icons)，相关来源记录见[上游说明](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/licenses/geometry-and-qure.txt)。

| 本地文件 | 图库原文件 | 用途 |
| --- | --- | --- |
| `upstream-Qure-Style-SVG-PikPak.svg` | [common/PikPak.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/PikPak.svg) | PikPak 组 |
| `upstream-Qure-Style-SVG-Speedtest.svg` | [common/Speedtest.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Speedtest.svg) | 海外测速组 |
| `upstream-Qure-Style-SVG-AbemaTV.svg` | [common/AbemaTV.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/AbemaTV.svg) | Abema 组 |
| `upstream-Qure-Style-SVG-Bahamut.svg` | [common/Bahamut.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Bahamut.svg) | Bahamut 组 |
| `upstream-Qure-Style-SVG-bilibili.svg` | [common/bilibili.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/bilibili.svg) | BiliIntl 组 |
| `upstream-Qure-Style-SVG-Netherlands.svg` | [flag/Netherlands.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/flag/Netherlands.svg) | TGDC 阿姆斯特丹组 |
| `upstream-Qure-Style-SVG-United_States.svg` | [flag/United_States.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/flag/United_States.svg) | TGDC 迈阿密组 |
| `upstream-Qure-Style-SVG-Singapore.svg` | [flag/Singapore.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/flag/Singapore.svg) | TGDC 新加坡组 |
| `upstream-Qure-Style-SVG-Global.svg` | [common/Global.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Global.svg) | 国家/地区分组开关及地区父组 |
| `upstream-Qure-Style-SVG-Telegram.svg` | [common/Telegram.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Telegram.svg) | TGDC 实验分流开关 |
| `upstream-Qure-Style-SVG-Domestic.svg` | [common/Domestic.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Domestic.svg) | 国内入口解析组及开关 |
| `upstream-Qure-Style-SVG-FCM.svg` | [common/FCM.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/FCM.svg) | FCM 组及其直连开关 |
| `upstream-Qure-Style-SVG-SSL.svg` | [common/SSL.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/SSL.svg) | 强制证书验证开关 |
| `upstream-Qure-Style-SVG-Spark.svg` | [common/Spark.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Spark.svg) | 关闭 Reality 增强开关 |
| `upstream-Qure-Style-SVG-Quic.svg` | [common/Quic.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Quic.svg) | QUIC 阻断开关 |
| `upstream-Qure-Style-SVG-Tracking.svg` | [common/Tracking.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Tracking.svg) | 开启 Sniffer 开关（雷达扫描图形，表示嗅探） |
| `upstream-Qure-Style-SVG-Claude.svg` | [common/Claude.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Claude.svg) | AI-Claude 组 |
| `upstream-Qure-Style-SVG-Grok.svg` | [common/Grok.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Grok.svg) | AI-Grok 组 |
| `upstream-Qure-Style-SVG-Perplexity.svg` | [common/Perplexity.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Perplexity.svg) | AI-Perplexity 组 |
| `upstream-Qure-Style-SVG-Manus.svg` | [common/Manus.svg](https://github.com/aaANDkk/Qure_Style_SVG/blob/8c483c202fc160aee1ab93eb7e0d68a0854834fd/icon/svg/common/Manus.svg) | AI-Manus 组 |

部分旗帜图形采用 MIT 许可的 [lipis/flag-icons](https://github.com/lipis/flag-icons) 几何，许可证文本如下：

> The MIT License (MIT)
>
> Copyright (c) 2013 Panayiotis Lipiridis
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## AIsouler / MyClash

来源：[上游 SVG 目录](https://github.com/AIsouler/MyClash/tree/main/Icons/svg)。上游根目录采用 [MIT](https://github.com/AIsouler/MyClash/blob/main/LICENSE)，本仓库保留 [许可文本副本](licenses/AIsouler-MyClash-LICENSE.txt)。复用 MIT 许可覆盖的内容时，须保留其版权与许可声明；MIT 不意味着品牌方商标权也获得许可。

| 本地文件 | 上游文件 | 用途 |
| --- | --- | --- |
| `upstream-AIsouler-MyClash-Apple.svg` | [`Apple.svg`](https://github.com/AIsouler/MyClash/blob/main/Icons/svg/Apple.svg) | 海外苹果 |
| `upstream-AIsouler-MyClash-Steam.svg` | [`Steam.svg`](https://github.com/AIsouler/MyClash/blob/main/Icons/svg/Steam.svg) | Steam 平台 |
| `upstream-AIsouler-MyClash-WorldMap.svg` | [`WorldMap.svg`](https://github.com/AIsouler/MyClash/blob/main/Icons/svg/WorldMap.svg) | IP属性检查组 |
| `upstream-AIsouler-MyClash-China.svg` | [`China.svg`](https://github.com/AIsouler/MyClash/blob/main/Icons/svg/China.svg) | 代理节点 DNS 使用国内开关 |
| `upstream-AIsouler-MyClash-OpenAI.svg` | [`OpenAI.svg`](https://github.com/AIsouler/MyClash/blob/main/Icons/svg/OpenAI.svg) | AI-OpenAI 组 |

## Clash Verge 官方文档

来源：[Clash Verge 文档](https://www.clashverge.dev/) 的 [图标资源目录](https://github.com/clash-verge-rev/clash-verge-rev.github.io/tree/main/docs/assets/icons)。官方文档仓库根目录采用 [GPL-3.0](https://github.com/clash-verge-rev/clash-verge-rev.github.io/blob/main/LICENSE)，本仓库保留 [许可文本副本](licenses/clash-verge-rev-LICENSE.txt)。分发其 GPL 许可覆盖的素材时，应遵守 GPL 的许可保留及对应源码等适用条件；文档项目许可不额外授予 Twitter / X 等品牌的商标权。

| 本地文件 | 原始资源 | 用途 |
| --- | --- | --- |
| `upstream-clash-verge-rev-balance.svg` | [`balance.svg`](https://www.clashverge.dev/assets/icons/balance.svg) | 负载均衡 |
| `upstream-clash-verge-rev-twitter.svg` | [`twitter.svg`](https://www.clashverge.dev/assets/icons/twitter.svg) | Twitter |

## Simple Icons

来源固定为 [`90bd1f3e7b77851fd0c56474f6fa43b816babdab`](https://github.com/simple-icons/simple-icons/tree/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons)。各文件保留该版本 SVG 在原 `24×24` 坐标系中的几何路径，并按同版本 [品牌色元数据](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/data/simple-icons.json) 增加显式 `fill`，避免依赖客户端 CSS；本次归一化仅增加外层等比缩放与平移，将画布统一为 `viewBox="0 0 100 100"`，不改写原路径或品牌色。

| 本地文件 | 上游文件 | 用途 / 显式颜色 |
| --- | --- | --- |
| `upstream-simple-icons-bitcoin.svg` | [`bitcoin.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/bitcoin.svg) | 金融支付；橙色 BTC / ₿ 图形，`#F7931A` |
| `upstream-simple-icons-google.svg` | [`google.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/google.svg) | Google，`#4285F4` |
| `upstream-simple-icons-meta.svg` | [`meta.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/meta.svg) | Meta，`#0467DF` |
| `upstream-simple-icons-emby.svg` | [`emby.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/emby.svg) | Emby，`#52B54B`；保留固定版本原始路径与品牌色，仅将 `24×24` 画布等比居中归一化至 `100×100` |
| `upstream-simple-icons-spotify.svg` | [`spotify.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/spotify.svg) | Spotify，`#1ED760` |
| `upstream-simple-icons-discord.svg` | [`discord.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/discord.svg) | Discord，`#5865F2` |
| `upstream-simple-icons-reddit.svg` | [`reddit.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/reddit.svg) | Reddit，`#FF4500` |
| `upstream-simple-icons-netflix.svg` | [`netflix.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/netflix.svg) | Netflix，`#E50914` |
| `upstream-simple-icons-patreon.svg` | [`patreon.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/patreon.svg) | Patreon，`#000000` |
| `upstream-simple-icons-line.svg` | [`line.svg`](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/icons/line.svg) | LINE，`#00C300` |

Simple Icons **项目**采用 [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/LICENSE.md)。但 [上游免责声明](https://github.com/simple-icons/simple-icons/blob/90bd1f3e7b77851fd0c56474f6fa43b816babdab/DISCLAIMER.md) 明确说明：项目 CC0 不代表所有图标都是 CC0；CC0 不授予商标权；缺少许可或规范字段不代表没有限制。上述十个条目在该版本元数据中均未见单图 `license` 字段，不能据此宣称它们均可不受限制地商用。

复用前请查看各条目的 `source`、`guidelines` 和品牌方的最新规范，例如 [Bitcoin](https://bitcoin.org)、[Google](https://about.google/brand-resource-center/brand-elements/)、[Meta](https://www.facebook.com/brand/resources/meta/company-brand)、[Spotify](https://developer.spotify.com/documentation/general/design-and-branding/#using-our-logo)、[Discord](https://discord.com/branding)、[Reddit](https://www.redditinc.com/brand)、[Netflix](https://brand.netflix.com/en/assets/logos/)、[Patreon](https://www.patreon.com/brand) 和 [LINE](https://www.line.me/en/logo)。LINE 官方指南要求其图标按原样使用；这里仅复用固定版本 Simple Icons 的几何图形及元数据品牌色，不把 Simple Icons 的项目许可视为商标授权。本目录仅链接其项目许可，不另放 Simple Icons 独立许可文件。

## DustinWin / ruleset_geodata

来源：[上游 icons Release](https://github.com/DustinWin/ruleset_geodata/releases/tag/icons)，资源下载地址为 `https://github.com/DustinWin/ruleset_geodata/releases/download/icons/<名称>.png`。

| 本地文件 | 上游发布文件 | 用途 |
| --- | --- | --- |
| `upstream-DustinWin-ruleset_geodata-proxy.png` | `proxy.png` | PROXY |
| `upstream-DustinWin-ruleset_geodata-select.png` | `select.png` | 手动选择 |
| `upstream-DustinWin-ruleset_geodata-auto.png` | `auto.png` | 自动选择、代理组interval改为5开关 |
| `upstream-DustinWin-ruleset_geodata-telegram.png` | `telegram.png` | Telegram |
| `upstream-DustinWin-ruleset_geodata-games-cn.png` | `games-cn.png` | Games-Global |
| `upstream-DustinWin-ruleset_geodata-ai.png` | `ai.png` | AI 大模型 |
| `upstream-DustinWin-ruleset_geodata-tiktok.png` | `tiktok.png` | TikTok |

上游仓库根目录采用 [GPL-3.0](https://github.com/DustinWin/ruleset_geodata/blob/main/LICENSE)，本仓库保留 [许可文本副本](licenses/DustinWin-ruleset_geodata-LICENSE.txt)。但发布页未明确这七张 PNG 的逐图许可和完整原始权利来源，不能仅凭根许可证认定所有品牌图形均获 GPL 授权。对 GPL 实际覆盖的内容应遵守其条件；单图复用、商业用途及品牌权利仍应向上游或原权利人核实。

以上保留 PNG：没有确认到同上游、保持现有视觉的对应原生 SVG，不用名称近似但图形不同的素材强行替代。
