# Vialibrex/concord/tun 覆写脚本

本分支面向 [Concord](https://github.com/Vialibrex/concord) 内核（FlClash 自 v0.9.4-rs.1 起的 `-rs` 系列使用），沿用 `main` 的经典顶层 `tun` 形态。

**当前只准备分支结构**：`mihomo.yaml`、`script_override.js`、`script_override_lite.js` 已建为空文件占位，内容尚未填写，避免给出未经 Concord 校验、看起来却像能用的配置。

## 当前状态

占位分支：三个配置文件为空，除本说明与 `LICENSE` 外没有可用内容。内容会在逐项适配、校验通过后填入，并在提交说明里写清验证方式。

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

暂不提供订阅地址：配置文件为空。

## 维护

适配时至少要处理：

1. 规则集 provider 去掉 `path-in-bundle`，确认 `classical` 与 `.mrs` 格式在 Concord 下的行为；
2. TUN 由 FlClash 托管，确认 `tun` 段哪些字段需要保留、哪些属于「接受但无效果」；
3. `external-controller` 相关字段在被 App 内嵌时是否与 App 冲突；
4. 用 Concord 的配置校验（若提供）跑一遍，把所有 warning 记录下来；
5. 适配完成后把内容填进 `mihomo.yaml` 与两份覆写脚本，并在本文件写明对应 Concord 版本。

## 许可证与第三方图标

本项目采用 [GNU GPL v3](LICENSE)。图标等第三方素材的来源与许可限制见 [main 分支图标说明](https://github.com/XVSVTsama/XVSVT-Clash-Config/blob/main/assets/icons/README.md)。
