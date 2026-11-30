# Listen 覆盖与 hosts 入口回环 policy 分析

日期：2026-11-30

## 结论

对于订阅中只为 hosts 假域名入口提供本地 DNS 回环的
`proxy-server-nameserver-policy`，应在 DNS 来源收集之后、hosts 改写节点域名之前
按规则级识别并归一化，不能把整份配置的全局 DNS 都替换成本地回环。

当前示例中的特殊 policy 为：

```yaml
dns:
  use-hosts: true
  listen: 127.0.0.1:7874
  proxy-server-nameserver:
    - https://223.5.5.5/dns-query
  proxy-server-nameserver-policy:
    sg-aws-stable.private.nowhere-backend.xyz: udp://127.0.0.1:7874
    jp-aws-stable.private.nowhere-backend.xyz: udp://127.0.0.1:7874

hosts:
  sg-aws-stable.private.nowhere-backend.xyz: aws-sg-apccd.domestic.nowhere-backend.xyz
  jp-aws-stable.private.nowhere-backend.xyz: cdn-jp-hccc.domestic.nowhere-backend.xyz
```

这类 policy 是 hosts 入口回环的启动条件，不应作为真实的逐节点私有 DNS 策略迁移到
hosts 改写后的有效域名。完成 hosts 改写后，应由模板中的公共
`proxy-server-nameserver` 解析最终域名，并删除空的
`proxy-server-nameserver-policy` 字段。

## 处理边界

预处理应放在：

1. `collectDnsRules(config)` 已完成 DNS 来源、policy 和 hosts 收集之后；
2. hosts 改写 `proxy.server` 之前。

不能放在 hosts 改写之后，因为原始假域名已被替换，需要重新反推 policy 与 hosts
左侧域名的关系。也不能放在最终输出阶段，因为 policy 已被迁移到有效域名。

## 精确识别条件

只将同时满足以下条件的 policy 条目视为 hosts 入口回环：

- `dns.use-hosts === true`，且 `hosts` 非空。
- 存在 `dns.listen`。
- resolver 使用裸地址、`udp://` 或 `tcp://`。
- resolver host 是 `127.0.0.0/8` 或 `::1`。
- resolver 与 `listen` 端口相同，且 `listen` 地址精确等于 resolver，或由
  `0.0.0.0`、`[::]` 这类监听地址覆盖。
- policy key 是精确域名，不使用 `*`、`+.` 或规则集。
- 该 key 同时是一个顶层 `proxy.server`，并存在于 `hosts` 左侧。
- hosts 链能解析到不同的非空 IP 或域名，不能是空目标或循环。
- policy 的值必须全部由该本地监听回环覆盖；数组混有公共或私有 DoH 时不处理。

满足条件后只删除对应 policy 条目，不修改其他 policy，也不把
`udp://127.0.0.1:7874` 作为私有上游写入最终 policy。随后按现有 hosts 流程改写
节点域名，由模板中的公共 `proxy-server-nameserver` 解析最终域名。

## 等价性验证

当前示例中：

- 特殊 policy 输出会迁移成逗号键
  `aws-sg-apccd.domestic.nowhere-backend.xyz,cdn-jp-hccc.domestic.nowhere-backend.xyz`
  并保留 `udp://127.0.0.1:7874`。
- 把特殊 policy 等价替换为全局
  `proxy-server-nameserver: [udp://127.0.0.1:7874]` 后，节点域名改写结果相同，
  最终不会生成有效 policy。
- 当前全局回环路径仍会输出空的
  `proxy-server-nameserver-policy: {}`，因此实现时还应在 policy 为空时删除字段。

## Listen 覆盖现状

保存本分析时，本地 `main` 与 `origin/main` 的
`hasDnsListenLoop()` 使用：

```js
dnsServerEndpoint(nameserver) === listen
```

也就是只比较规范化后的 endpoint 字符串，没有实现通配监听地址覆盖 resolver 地址的
判断。实测 `listen: 0.0.0.0:7874` 配合
`proxy-server-nameserver: udp://127.0.0.1:7874` 时不会触发 hosts 改写。

因此需要抽出共用的 listen 覆盖判断，供全局回环和本次特殊 policy 检测复用。

重新 `git fetch origin --prune` 后核对了远端 `main`、完整脚本与 lite 脚本，以及
`MetaCubeX/mihomo/listener(TUN)`、`MetaCubeX/mihomo/listener(Tproxy)`、
`liuran001/mihomo/listener(eBPF)`、`not-any-listener` 分支。所有存在的脚本实现
仍然使用上面的精确 endpoint 比较，没有发现监听地址覆盖 resolver 地址的辅助函数。
`Vialibrex/concord/tun` 和 `shell-script-only-for-boxproxy` 分支没有可用的对应实现。

后续已在完整脚本和 lite 脚本中实现保守三态判断：

- `covered`：IP literal 精确匹配，或同端口 IPv4/IPv6 wildcard 覆盖对应家族的
  loopback 地址。
- `not-covered`：端口、协议或同家族非通配 IP 明确不匹配。
- `unknown`：hostname、带 zone 的地址、本地非回环 literal、跨家族 wildcard 和
  其他无法仅凭配置证明的情况。

`hasDnsListenLoop()` 只接受 `covered`。测试同时覆盖两套脚本；实测
`listen: 0.0.0.0:7874` 与 `proxy-server-nameserver:
[udp://127.0.0.1:7874]` 会触发 hosts 改写。

hosts 入口 policy 归一化也已接入 `collectDnsRules()` 之后、hosts 改写之前：

- 仅处理精确域名 policy，且该域名必须同时是顶层节点 `server` 和 hosts 左侧域名。
- policy 的全部 resolver 都必须由 `covered` 监听回环服务。
- hosts 链必须解析到不同的非空 IP 或域名，循环映射不处理。
- 只删除已确认的特殊 policy；其他私有 policy、混合 resolver 和错误端口保持不变。
- 没有剩余 policy 时删除整个 `proxy-server-nameserver-policy` 字段。

原始样例经两套脚本处理后，两个节点分别使用 hosts 右侧的目标域名，第三个节点使用
hosts 右侧 IP；输出不再包含 `proxy-server-nameserver-policy`，节点解析回到模板中的
公共 `proxy-server-nameserver`。

## 建议测试场景

- `127.0.0.1` 精确监听覆盖 `udp://127.0.0.1` 的 policy 回环。
- `0.0.0.0` 通配监听覆盖同端口 IPv4 回环 resolver。
- `[::]` 通配监听覆盖同端口 IPv6 回环 resolver。
- 全局回环与等价的 hosts 入口 policy 输出一致。
- 普通私有 DoH policy 不受影响。
- 错误端口、错误协议、hosts 循环、非节点域名和 `use-hosts: false` 时保留原 policy。
- 混合 policy 只处理可以完整确认的条目。
- 特殊 policy 消除后不输出空 `proxy-server-nameserver-policy` 字段。
