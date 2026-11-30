# MetaCubeX/mihomo/listener(Tproxy) 覆写脚本

本配置通过 `listeners` 中名为 `tproxy-in` 的 `tproxy` listener 提供透明代理入站，监听 `0.0.0.0:9898` 并启用 UDP。`tun` 仅保留 `enable: false`；`IPv6优先` 控制核心侧 IPv6 配置。

## TPROXY 入站配置

| 配置项 | 当前配置 |
|---|---|
| Listener | `name: tproxy-in`、`type: tproxy` |
| 监听地址与端口 | `listen: 0.0.0.0`、`port: 9898`、`udp: true` |
| TUN | `enable: false`，不配置其他 TUN 字段 |
| `IPv6优先` | 控制核心侧 `ipv6`、`dns.ipv6` 与 `fake-ip-range6` |

## 端口入站 JS 开关

`禁用端口入站` 默认关闭，此时保留模板中的 HTTP、SOCKS、Mixed 端口与认证配置。开启后删除顶层 `port`、`socks-port`、`mixed-port`、`authentication`、`skip-auth-prefixes`；Mihomo 会把缺失端口按 `0` 处理并跳过对应监听器。`tproxy-in` listener 不受影响。

本分支不声明 Bettbox 开关面板，也不生成 `serviceConfigs` 或开关图标；所有开关统一在脚本顶部的 `SWITCHES` 表中编辑。策略组自身的 `icon` 字段仍保留，仅用于策略组显示。

## 已知约束

- 把流量送到 `tproxy-in` 的 TPROXY / REDIRECT 规则由客户端或系统侧建立；规则缺失时 listener 收不到流量。
- `tun` 未启用；`TUN MTU改为9000`、`开启端点独立NAT` 两个开关仍会写入 `tun` 字段，但不会产生作用。
- `exclude-uid`、`interface-name` 属于客户端侧数据（应用名单、实际出口网卡），由客户端或生命周期脚本维护，脚本不推导。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)，许可文本见本分支 `LICENSE`。图标 URL 指向仓库 `main` 分支 `assets/icons/`；来源与已知许可/使用限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。该说明仍标出部分单项许可待确认；项目许可证不替代第三方素材自身的许可或商标限制。

## 用法

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/MetaCubeX%2Fmihomo%2Flistener%28Tproxy%29/script_override.js
```

把该地址作为订阅的覆写脚本加载，网络模式选 tproxy；开关直接在脚本内的 `SWITCHES` 表中编辑。

## 维护

修改 `tproxy-in` listener 配置时，检查 `mihomo.yaml` 与 `script_override.js` 中的名称、类型、监听地址、端口和 UDP 设置保持一致。
