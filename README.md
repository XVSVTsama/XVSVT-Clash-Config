# Vialibrex/concord/tun 覆写脚本

本分支面向 [Concord](https://github.com/Vialibrex/concord) 内核（FlClash 自 v0.9.4-rs.1 起的 `-rs` 系列使用），沿用 `main` 的经典顶层 `tun` 形态。配置与脚本以 `main` 为底本，只删除 Concord 不支持的字段，其余内容与 `main` 一致；功能与开关说明见 [main 分支 README](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/README.md)。

## 当前状态

已适配。`mihomo.yaml`、`script_override.js`、`script_override_lite.js` 均已填入并通过校验（校验方式与结果见「维护」）。

与 `main` 的差异只有删除字段：

- 规则集 provider 的 `path-in-bundle`（39 处），含 AIsouler 直连规则的 provider 工厂函数生成的那一处；
- 顶层 `external-ui`、`external-ui-name`、`external-ui-url` 与 `etag-support`；
- `tun` 的 `inet4-address`、`inet6-address`、`endpoint-independent-nat`、`auto-redirect`、`dns-mode`、`stack`。

## 警告

- `listeners`、`tunnels`、`ss-config` 等由宿主启动与停止；TUN 由 FlClash 托管，配置里的顶层 `tun` 只保留 Concord 会读的字段，TUN 接口地址由内核自定。
- `external-controller` 在被 App 内嵌时由 App 设置，配置里的值会被忽略并告警。
- 本分支的内核侧结论已用 Concord 自带检查器校验（见「维护」）；FlClash 客户端侧的 JS 覆写执行与 TUN 托管没有实机验证。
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

`script_override.js`

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/Vialibrex%2Fconcord%2Ftun/script_override.js
```

`script_override_lite.js`

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/Vialibrex%2Fconcord%2Ftun/script_override_lite.js
```

## 维护

适配记录（对应 Concord 源码提交 `2c4459b`）：

1. 规则集 provider 已去掉 `path-in-bundle`，改为从各自 `url` 加载；`classical` 与 `.mrs` 格式均经检查器确认可正常加载；
2. `tun` 只保留 Concord 会读的字段：`enable`、`device`、`mtu`、`auto-detect-interface`、`auto-route`、`strict-route`、`dns-hijack`、`route-address`、`route-exclude-address`；
3. `external-controller`、`secret`、`external-controller-cors` 保留：独立运行（`concord run`）时读配置，被 App 内嵌时由 App 接管；
4. 已用 `concord -t --android` 检查 `mihomo.yaml` 与两份脚本的生成结果（默认开关、全开关开启、lite 三种）：无 warning，仅一条 info 级 `rule_unreachable`——检查器的静态分析不建模 UDP 回退，MATCH 之后的 UDP 尾巴因此被报不可达；回退行为已在内核源码 `crates/tunnel/src/route.rs` 中确认存在（命中目标不支持 UDP 时跳过该规则继续向下匹配），属预期提示；
5. 从 `main` 同步内容时，重复上述删除并重跑第 4 项检查。

## 致谢

本项目建立在开源内核、客户端、规则集与图标资源之上。以下列出本项目使用或参考的相关项目；引用或参考不代表这些项目与本仓库存在合作或背书关系。具体资源请以各上游项目的说明和许可为准。括号内只标注项目自身的状态（停更、迁移等），不写用途、运行环境或项目介绍。

### 内核与客户端

- [Mihomo](https://github.com/MetaCubeX/mihomo)
- [vernesong/mihomo](https://github.com/vernesong/mihomo)
- [liuran001/mihomo](https://github.com/liuran001/mihomo)
- [Bettbox](https://github.com/appshubcc/Bettbox)
- [FlClash](https://github.com/chen08209/FlClash)
- [ClashFest](https://github.com/Nemu-x/ClashFest)
- [SlothClash](https://github.com/Nemu-x/SlothClash)
- [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev)
- [Concord](https://github.com/Vialibrex/concord)
- [Stash](https://stash.ws)

### 安卓 root 模块

- [BoxProxy / Box for Root](https://github.com/boxproxy/box)
- [CHIZI-0618/box4magisk](https://github.com/CHIZI-0618/box4magisk)
- [CHIZI-0618/AndroidTProxyShell](https://github.com/CHIZI-0618/AndroidTProxyShell)
- [taamarin/box_for_magisk](https://github.com/taamarin/box_for_magisk)

后三者是 Box for Root 自述的启发与参考来源。

### 控制面板

- [MetaCubeX/metacubexd](https://github.com/MetaCubeX/metacubexd)
- [Zephyruso/zashboard](https://github.com/Zephyruso/zashboard)
- [haishanh/yacd](https://github.com/haishanh/yacd)
- [MetaCubeX/Yacd-meta](https://github.com/MetaCubeX/Yacd-meta)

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
- [static-file-global.353355.xyz](https://static-file-global.353355.xyz/rules/cn-additional-list.mrs)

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

1. 本分支配置与脚本已按 Concord 适配，内核侧经其自带检查器校验；FlClash 客户端侧没有实机验证，不保证在所有环境可用。
2. 使用者应自行评估使用、修改或传播本仓库内容所涉及的风险，并遵守所在地区适用的法律法规。因使用本仓库内容产生的后果，由使用者自行承担。
