# Vialibrex/concord/tun 覆写脚本

本分支面向 [Concord](https://github.com/Vialibrex/concord) 内核（FlClash 自 v0.9.4-rs.1 起的 `-rs` 系列使用），沿用 `main` 的经典顶层 `tun` 形态。`mihomo.yaml` 与两份覆写脚本当前与 `main` 完全一致，**尚未针对 Concord 做任何适配**：本分支目前只解决「同一套规则按内核分叉」的结构问题。

## 当前状态

骨架分支。没有在 Concord 上跑过配置校验，也没有实机验证；不要把本分支的脚本地址当作可用交付。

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

暂不提供订阅地址：脚本尚未按 Concord 校验，直接加载会让使用者误以为已经支持。

## 维护

适配时至少要处理：

1. 规则集 provider 去掉 `path-in-bundle`，确认 `classical` 与 `.mrs` 格式在 Concord 下的行为；
2. TUN 由 FlClash 托管，确认 `tun` 段哪些字段需要保留、哪些属于「接受但无效果」；
3. `external-controller` 相关字段在被 App 内嵌时是否与 App 冲突；
4. 用 Concord 的配置校验（若提供）跑一遍，把所有 warning 记录下来。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)。图标等第三方素材的来源与许可限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。
