# MetaCubeX/mihomo/listener(TUN)

本配置将 TUN 从顶层 `tun` 配置迁移为 `listeners` 数组中的 `tun-in` listener，类型为 `tun`。覆写脚本内嵌相同的 listener 模板，并按 `type: tun` 定位它，处理 TUN 相关 JS 开关。

## TUN listener 配置

| 配置项 | 当前配置 |
|---|---|
| 标识与设备 | `name: tun-in`、`type: tun`、`device: XVSVT` |
| 地址 | IPv4 地址为 `198.18.0.1/30`；IPv6 地址为 `fdfe:dcba:9876::1/126`，由 `IPv6优先` 开关控制是否保留。 |
| 路由范围 | IPv4 接管 `0.0.0.0/1` 与 `128.0.0.0/1`；IPv6 接管 `2000::/3` 与 `fdfe:dcba:9876::/64`。IPv4 排除列表覆盖私网、链路本地、保留、组播与 CGNAT 等地址；fake-IP 段 `198.18.0.0/15` 保持在接管范围内。 |
| DNS | `dns-mode: hijack`，劫持 `any:53`、`udp://any:53` 与 `tcp://any:53`。 |
| 路由与协议栈 | `auto-detect-interface`、`auto-route`、`auto-redirect`、`strict-route` 均为 `true`；`stack` 为 `mips`。 |
| 默认参数 | `mtu: 1500`；`endpoint-independent-nat: false`。 |

## TUN 相关 JS 开关

开关默认均为关闭。`IPv6优先` 同时控制核心、DNS 与 listener 的 IPv6 配置；其余两个开关仅修改对应 listener 字段。

| JS 开关 | 开启时 | 关闭时 |
|---|---|---|
| `IPv6优先` | 将核心与 DNS 的 IPv6 设为开启；保留模板中的 listener `inet6-address` 和 IPv6 `route-address`。 | 将核心与 DNS 的 IPv6 设为关闭；删除 DNS 的 `fake-ip-range6`，并从 listener 移除 `inet6-address` 和 IPv6 `route-address`。 |
| `TUN MTU改为9000` | 将 TUN listener 的 `mtu` 设为 `9000`。 | 沿用模板值 `1500`。 |
| `开启端点独立NAT` | 将 TUN listener 的 `endpoint-independent-nat` 设为 `true`。 | 沿用模板值 `false`。 |

## 端口入站 JS 开关

`禁用端口入站` 默认关闭，此时保留模板中的 HTTP、SOCKS、Mixed 端口与认证配置。开启后从最终配置删除顶层 `port`、`socks-port`、`mixed-port`、`authentication`、`skip-auth-prefixes`；Mihomo 会把缺失端口按 `0` 处理并跳过对应监听器。TUN listener、`redir-port` 与 `tproxy-port` 不受影响。

本分支不声明 Bettbox 开关面板，也不生成 `serviceConfigs` 或开关图标；所有开关统一在脚本顶部的 `SWITCHES` 表中编辑。策略组自身的 `icon` 字段仍保留，仅用于策略组显示。

## 已知约束

- 脚本始终从内嵌模板生成 TUN listener；上述开关只修改字段，不负责新增、删除或启停 listener。
- `exclude-uid` 和 `interface-name` 属于客户端侧数据，不写入固定模板；如需使用，由客户端按实际应用名单和出口网卡注入。
- 脚本按 `listeners` 中的 `type: tun` 查找目标 listener。若移除该项或更改其类型，相关 TUN 开关将找不到目标字段。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)，许可文本见本分支 `LICENSE`。本分支中的图标 URL 指向仓库 `main` 分支 `assets/icons/`；来源与已知许可/使用限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。该说明仍标出部分单项许可待确认；项目许可证不替代第三方素材自身的许可或商标限制。

## 用法

将以下地址作为订阅的覆写脚本加载，再在脚本内编辑 `SWITCHES` 表：

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/MetaCubeX%2Fmihomo%2Flistener%28TUN%29/script_override.js
```

## 维护

`mihomo.yaml` 与 `script_override.js` 中的内嵌模板需要保持一致。修改 TUN listener 的类型或字段时，同时检查脚本中按 `type: tun` 查找 listener 的逻辑及三个相关开关的字段处理，并确认生成配置仍包含预期的 `listeners` 项。

Lite 脚本也内嵌 listener 模板；相关字段改动需要同步到 `script_override.js` 与 `script_override_lite.js`。
