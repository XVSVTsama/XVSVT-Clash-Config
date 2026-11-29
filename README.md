# Vialibrex/concord/tun 覆写脚本

本分支面向 [Concord](https://github.com/Vialibrex/concord) 内核（FlClash 自 v0.9.4-rs.1 起的 `-rs` 系列使用），沿用 `main` 的经典顶层 `tun` 形态。

> **占位分支，暂不可用**：`mihomo.yaml`、`script_override.js`、`script_override_lite.js` 目前都是 0 字节空文件，内容尚未适配。填入内容并通过校验前，不要把这里的地址放进客户端订阅。

## 当前状态

占位分支：三个配置文件为空，除本说明与 `LICENSE` 外没有可用内容。内容会在逐项适配、校验通过后填入，并在提交说明里写清验证方式与对应版本。

## 警告

- 配置文件为空，加载后不会产生任何有效配置。
- Concord 不支持规则集的 `path-in-bundle`，直接沿用 `main` 的规则集会失效或告警。
- `listeners`、`tunnels`、`ss-config` 等由宿主启动与停止；TUN 由 FlClash 托管，照抄 `main` 的顶层 `tun` 不代表内核会接管 TUN。
- `external-controller` 在被 App 内嵌时由 App 设置，配置里的值会被忽略并告警。
- 本分支的差异结论只来自 Concord 官方文档，没有实机验证。
- 管理 API 默认绑定所有网络接口，部署前请限制访问范围并更换强随机密钥。

## Concord 与 mihomo 的已知差异

以下取自 Concord 官方兼容性文档（[docs/compatibility.md](https://github.com/Vialibrex/concord/blob/main/docs/compatibility.md)）：

| 项目 | 差异 |
|---|---|
| 规则集 `path-in-bundle` | 不支持；`main` README 已有对应告警 |
| `listeners`、`tunnels`、`ss-config`、`vmess-config`、`tuic-server` | 由宿主启动与停止，不是加载配置就打开 |
| `tun.stack`、`gso-max-size`、`recvmsgx`、`sendmsgx`、`processors-per-channel` | 接受但没有效果 |
| `external-controller`、`secret` | 独立运行（`concord run`）时读配置；被 App 内嵌时由 App 设置，配置值被忽略并告警 |
| 拨号重试 | 不做重试，一次拨号失败即失败 |
| 未知键 | 顶层以及 `dns`、`tun`、`sniffer`、`ntp`、`geox-url`、`profile` 下的未知键会告警，而 mihomo 静默忽略 |

## 用法

暂不提供订阅地址：配置文件为空。填入内容后可按下式加载：

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/Vialibrex%2Fconcord%2Ftun/script_override.js
```

## 维护

适配时至少要处理：

1. 规则集 provider 去掉 `path-in-bundle`，确认 `classical` 与 `.mrs` 格式在 Concord 下的行为；
2. TUN 由 FlClash 托管，确认 `tun` 段哪些字段需要保留、哪些属于「接受但无效果」；
3. `external-controller` 相关字段在被 App 内嵌时是否与 App 冲突；
4. 用 Concord 的配置校验（若提供）跑一遍，把所有 warning 记录下来；
5. 适配完成后把内容填进 `mihomo.yaml` 与两份覆写脚本，并在本文件写明对应 Concord 版本。

## 致谢

本项目建立在开源内核、客户端、规则集与图标资源之上。以下列出本项目使用或参考的相关项目；引用或参考不代表这些项目与本仓库存在合作或背书关系。具体资源请以各上游项目的说明和许可为准。

### 内核与客户端

- [Mihomo](https://github.com/MetaCubeX/mihomo)
- [vernesong/mihomo](https://github.com/vernesong/mihomo)（eBPF 支持的上游分叉）
- [liuran001/mihomo](https://github.com/liuran001/mihomo)（`listener(eBPF)` 分支所用内核）
- [Bettbox](https://github.com/appshubcc/Bettbox)
- [FlClash](https://github.com/chen08209/FlClash)
- [ClashFest](https://github.com/Nemu-x/ClashFest)（Android / Android TV 客户端）
- [SlothClash](https://github.com/Nemu-x/SlothClash)（Windows · macOS · Linux 桌面客户端）
- [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)（桌面 GUI 客户端）
- [Concord](https://github.com/Vialibrex/concord)
- [Stash](https://stash.ws)

### 安卓 root 模块

- [BoxProxy / Box for Root](https://github.com/boxproxy/box)（安卓 root 透明代理模块，`shell-script-only-for-boxproxy` 分支的运行环境）
- [CHIZI-0618/box4magisk](https://github.com/CHIZI-0618/box4magisk)
- [CHIZI-0618/AndroidTProxyShell](https://github.com/CHIZI-0618/AndroidTProxyShell)
- [taamarin/box_for_magisk](https://github.com/taamarin/box_for_magisk)

后三者是 Box for Root 自述的启发与参考来源。

### 控制面板

- [MetaCubeX/metacubexd](https://github.com/MetaCubeX/metacubexd)（配置中 `external-ui-url` 默认使用的面板）
- [Zephyruso/zashboard](https://github.com/Zephyruso/zashboard)（现代化 Web 面板）
- [haishanh/yacd](https://github.com/haishanh/yacd)（Yet Another Clash Dashboard）
- [MetaCubeX/Yacd-meta](https://github.com/MetaCubeX/Yacd-meta)（Yacd 的 Meta 分支）

### 规则集作者与原项目

- [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat)
- [DustinWin/ruleset_geodata](https://github.com/DustinWin/ruleset_geodata)
- [echs-top/proxy](https://github.com/echs-top/proxy)
- [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules)
- [reddishJade/private_proxy](https://github.com/reddishJade/private_proxy)
- [Accademia/Additional_Rule_For_Clash](https://github.com/Accademia/Additional_Rule_For_Clash)
- [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules)
- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script)（作者已在 [#1747](https://github.com/blackmatrix7/ios_rule_script/issues/1747) 宣布迁移，原仓库将于 2026 年底彻底停止自动更新；最后自动提交停在 2026-10-28）
- [magical404/MagicRule](https://github.com/magical404/MagicRule)（`ios_rule_script` 的接续仓库，随缘更新）
- [static-file-global.353355.xyz](https://static-file-global.353355.xyz/rules/cn-additional-list.mrs)（`cn-additional` 国内补充规则集）

### 图标作者与原项目

- [Koolson/Qure](https://github.com/Koolson/Qure)
- [aaANDkk/Qure_Style_SVG](https://github.com/aaANDkk/Qure_Style_SVG)
- [DustinWin/ruleset_geodata](https://github.com/DustinWin/ruleset_geodata)
- [AIsouler/MyClash](https://github.com/AIsouler/MyClash)
- [Clash Verge](https://www.clashverge.dev/)
- [Simple Icons](https://github.com/simple-icons/simple-icons)

本分支是瘦分支，不含 `assets/` 目录；图标文件的来源、许可与使用约定统一见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。

### 脚本与配置参考

- [AIsouler/MyClash](https://github.com/AIsouler/MyClash)
- [echs-top/proxy](https://github.com/echs-top/proxy)
- [HenryChiao/MIHOMO_YAMLS](https://github.com/HenryChiao/MIHOMO_YAMLS)

以上参考均用于学习与对照，具体实现以本仓库代码为准。

## 开源协议

本项目采用 [GNU GPL v3](LICENSE)，许可全文见本分支 [LICENSE](LICENSE)。

- 图标等第三方素材不适用 GPL，其来源与许可限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。
- 上游内核、客户端与规则集各自遵循其许可；分发或修改本仓库内容时，请自行核对并遵守这些许可。
- 本仓库只包含配置模板与覆写脚本，不分发、不托管任何代理服务或节点。

## 免责声明

1. 本分支为占位结构，配置与脚本尚未适配，不保证可用。
2. 使用者应自行评估使用、修改或传播本仓库内容所涉及的风险，并遵守所在地区适用的法律法规。因使用本仓库内容产生的后果，由使用者自行承担。
