# not-any-listener 覆写脚本

本配置不设置 TUN、端口入站或其他入站。脚本以 `mihomo.yaml` 为模板生成配置，订阅自带的 `tun` 及端口字段不会保留；实际入站由客户端或其他组件提供。`IPv6优先` 仅控制核心侧 IPv6 配置。

## 配置行为

| 配置项 | 当前行为 |
|---|---|
| TUN | 模板不定义 `tun`，订阅自带的 `tun` 不会保留 |
| 端口入站 | YAML 与 JS 模板均不定义 `port`、`socks-port`、`mixed-port`、`authentication`、`skip-auth-prefixes`；没有对应 JS 开关 |
| 入站 | 不设置任何 listener；入站由客户端或其他组件提供 |
| `IPv6优先` | 仅控制核心侧 `ipv6`、`dns.ipv6` 与 `fake-ip-range6` |

本分支不声明 Bettbox 开关面板，也不生成 `serviceConfigs` 或开关图标；所有开关统一在脚本顶部的 `SWITCHES` 表中编辑。策略组自身的 `icon` 字段仍保留，仅用于策略组显示。

## 已知约束

- 脚本以模板为主体生成配置，模板没有 `tun`，订阅自带的 `tun` 也不会被保留。
- 本配置不建立任何入站；TUN、TPROXY、eBPF 都要由客户端或其他组件提供，否则生成的配置没有入站。
- Mihomo 把缺失端口按 `0` 处理并跳过 HTTP、SOCKS、Mixed 监听器；模板不提供可重新开启这些端口的 JS 开关。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)，许可文本见本分支 `LICENSE`。图标 URL 指向仓库 `main` 分支 `assets/icons/`；来源与已知许可/使用限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。该说明仍标出部分单项许可待确认；项目许可证不替代第三方素材自身的许可或商标限制。

## 用法

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/not-any-listener/script_override.js
```

把该地址作为订阅的覆写脚本加载，入站交给客户端或其他组件；开关直接在脚本内的 `SWITCHES` 表中编辑。

## 维护

修改配置模板时，检查 `mihomo.yaml` 与两份 JS 中的模板保持一致；模板不定义 `tun` 及端口入站字段，订阅自带对应字段不会保留，入站需由客户端或其他组件提供。
