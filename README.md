# liuran001/mihomo/listener(eBPF) 覆写脚本

本配置通过 `listeners` 中名为 `ebpf-in` 的 eBPF listener 提供入站，包含 `local` 与 `shared` 两个角色。`local` 使用 cgroup，`shared` 默认使用 `packet_rewrite`；预留段及国内 IP 放行由内核处理，命中的流量不进入用户态。

## eBPF 入站配置

| 配置项 | 当前配置 |
|---|---|
| Listener | `name: ebpf-in`、`type: ebpf`，网络为 TCP 与 UDP |
| 角色 | `local` 走 cgroup；`shared` 默认走 `packet_rewrite` |
| TUN | 仅保留 `enable: false`，不配置其他 TUN 字段 |
| 内网与预留段 | `bypass-private-address: true` 放行私网；`0.0.0.0/8`、`224.0.0.0/4`、`240.0.0.0/4`、`ff00::/8` 由内核内置规则强制放行 |
| 国内 IP | `listeners.bypass-rule-set` 引用 `echs_direct_ip`；命中目标由内核直接放行，不再经过规则段 |
| `使用AIsouler直连规则` | 开启后，国内规则集与内核放行集一起使用 `cn_ip` |
| fake-IP ICMP | `fakeip-icmp: reply`，由内核应答发往 fake-IP 的 ICMP Echo |
| DNS 劫持 | 两个角色的 `dns-mode` 均为 `respect_policy`，按 UID／来源策略决定是否劫持 |
| 共享下联 | `EBPF_SHARED_IFACE_SPEC` 记录下联网卡，并由 `applyEbpfListener()` 写入 `shared.interface`；无下联时用空转 dummy 占位 |
| `IPv6优先` | 控制核心侧 IPv6 字段和两个角色的 `ipv6` |
| `enable` / `exclude-uid` | 由客户端注入；脚本移除 `mode` 与角色上的 `enable`，避免与客户端注入字段冲突 |
| TUN 专属开关 | 脚本不包含 `TUN MTU改为9000` 与 `开启端点独立NAT` |

## 端口入站 JS 开关

`禁用端口入站` 默认关闭，此时保留模板中的 HTTP、SOCKS、Mixed 端口与认证配置。开启后删除顶层 `port`、`socks-port`、`mixed-port`、`authentication`、`skip-auth-prefixes`；Mihomo 会把缺失端口按 `0` 处理并跳过对应监听器。`ebpf-in` listener 不受影响。

本分支不声明 Bettbox 开关面板，也不生成 `serviceConfigs` 或开关图标；所有开关统一在脚本顶部的 `SWITCHES` 表中编辑。策略组自身的 `icon` 字段仍保留，仅用于策略组显示。

## 字段来源

`type: ebpf` 不是 mihomo 主线的能力，主线内核遇到该类型会报 `unsupport proxy type: ebpf`：

| 角色 | 仓库 |
|---|---|
| 字段 schema、实际适配的内核 | [liuran001/mihomo](https://github.com/liuran001/mihomo)：`docs/ebpf-inbound.md`，构建产物 `alpha-<sha>-ebpf` |
| 实现上游 | [TanakaLun/mihomo](https://github.com/TanakaLun/mihomo)：`ebpf-inbound` 分支，代码在 `listener/sing_ebpf` |
| 数据面库 | [CHIZI-0618/sing-ebpf](https://github.com/CHIZI-0618/sing-ebpf)：cgroup 与 TC 程序、map、能力探测与回滚 |

## 已知约束

- `mode` 与 `local.enable` / `shared.enable` 只能二选一，同时写会被内核拒绝。
- `shared.enable: true` 时 `shared.interface` 必须非空且不含 `lo`；`shared` 关闭时不能保留 `dns-mode`、`ipv6`、`bypass-private-address`、`interface`。
- `bypass-rule-set` 只认 `behavior: ipcidr` 的规则集；顶层列表对所有角色生效，角色级列表只追加该角色。shared 的放行列表在空与非空之间变化时需要重建 inbound；规则集内容更新不用重载。
- `fakeip-icmp: reply` 需要一个 TC 承载：`local.data-plane: tc`，或启用 shared。手机本机流量走 cgroup，看不到 ICMP，本机 ping fake-IP 仍然超时。
- `shared.data-plane: socket_assign` 需要内核支持 `bpf_sk_assign`（Linux 5.7+ 或厂商回移），否则用默认的 `packet_rewrite`。
- `enable` 与 `exclude-uid` 由客户端注入；纯 mihomo 环境要自己补，否则监听不会启用。
- 放行发生在规则之前：命中放行表的目标不再经过任何规则，`REJECT` 类规则（`HijackingPlus`、`SKK` 的 reject 规则集等）对它们无效，这些连接也不进连接列表与流量统计；走 fake-IP 的流程不受影响，fake-IP 段本身始终强制拦截。
- 换回主线内核时，`listeners` 里的 eBPF 项必须一起去掉，否则核心起不来。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)，许可文本见本分支 `LICENSE`。图标 URL 指向仓库 `main` 分支 `assets/icons/`；来源与已知许可/使用限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。该说明仍标出部分单项许可待确认；项目许可证不替代第三方素材自身的许可或商标限制。

## 用法

```text
https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/refs/heads/liuran001%2Fmihomo%2Flistener%28eBPF%29/script_override.js
```

把该地址作为订阅的覆写脚本加载，网络模式选 eBPF，内核使用 [字段来源](#字段来源) 中的 `-ebpf` 构建；开关直接在脚本内的 `SWITCHES` 表中编辑。

## 维护

修改 eBPF listener 字段时，检查 `mihomo.yaml` 与 `script_override.js` 中的配置保持一致，并确认 `local`、`shared` 的注入字段符合所用内核实现。
