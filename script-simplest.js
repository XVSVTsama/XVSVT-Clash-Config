const SWITCHES = {
  '👉 手动选择': true,
  '♻️ 自动选择': false,
  '🔎 Google': true,
  '♾️ Meta': true,
  '🤖 AI大模型': true,
  '📲 Telegram': false,
  '✖️ Twitter': true,
  '💬 Discord': true,
  '👽 Reddit': true,
  '💬 LINE': true,
  '🎵 TikTok': true,
  '🎥 Netflix': true,
  '📺 Abema': true,
  '🐲 Bahamut': true,
  '🅱️ BiliIntl': true,
  '🎧 Spotify': true,
  '🎬 Emby': true,
  '🍎 海外苹果': true,
  '💠 海外微软': true,
  '🎮 Steam平台（非下载/CDN）': true,
  '🎮 Games-Global': true,
  '💳 金融支付': true,
  '💝 Patreon': true,
  '📚 EHentai': true,
  '☁️ PikPak': true,
  '🚀 海外测速': false,
  '🌐 IP属性检查': false,
  '试开启节点UDP': true,
  'IPv6优先': true,
  '禁用端口入站': true,
  '使用SKK广告拦截': false,
  '国家/地区分组': true,
  '降权或剔除≥2x': false,
  '降权或剔除≤0.5x': true,
  '降权或剔除免费': true,
  'QUIC阻断': false,
  '国内DNS改用系统': false,
  '自动选择改用Smart': true,
};

const ROUTING_RULES_REMOVAL_EXEMPT_GROUPS = new Set([
  '🌍 PROXY',
  '👉 手动选择',
  '♻️ 自动选择',
  'FCM',
]);

const NAMESERVER_POLICY_QUIC_EXEMPT_KEYS = new Set([
  'rule-set:douyin',
  'rule-set:geolocation-cn,cn-additional,apple-cn,microsoft-cn,games-cn',
  'rule-set:private',
  'rule-set:proxy@direct',
]);

const TEMPLATE = {
  "mode": "rule",
  "find-process-mode": "strict",
  "mixed-port": 7254,
  "port": 7249,
  "socks-port": 7346,
  "allow-lan": true,
  "bind-address": "*",
  "lan-allowed-ips": [
    "0.0.0.0/0",
    "::/0"
  ],
  "authentication": [
    "xvsvt:132e6671f6c386a7"
  ],
  "skip-auth-prefixes": [
    "127.0.0.1/8",
    "::1/128"
  ],
  "etag-support": true,
  "ipv6": true,
  "log-level": "info",
  
  "external-controller": "0.0.0.0:9090",
  "external-controller-cors": {
    "allow-origins": [
      "*"
    ],
    "allow-private-network": true
  },
  
  "secret": "318a2fbc9f4836b114c0ada7e6d5f36e",
  "external-ui": "dashboard",
  "external-ui-name": "metacubexd",
  "external-ui-url": "https://github.com/MetaCubeX/metacubexd/archive/refs/heads/gh-pages.zip",
  "unified-delay": true,
  "tcp-concurrent": true,
  "keep-alive-idle": 600,
  "keep-alive-interval": 15,
  "profile": {
    "store-selected": true,
    "store-fake-ip": true
  },
  "geox-url": {
    "asn": "https://gh-proxy.com/https://github.com/appshubcc/bett-rules/releases/download/latest/GeoLite2-ASN.mmdb"
  },
  "lgbm-url": "https://gh-proxy.com/https://github.com/vernesong/mihomo/releases/download/LightGBM-Model/Model.bin",
  "lgbm-auto-update": true,
  "tun": {
    "enable": false
  },
  "listeners": [
    {
      "name": "ebpf-in",
      "type": "ebpf",
      "network": [
        "tcp",
        "udp"
      ],
      "udp-timeout": 300,
      "bypass-rule-set": [
        "echs_direct_ip"
      ],
      "local": {
        "enable": true,
        "data-plane": "cgroup",
        "dns-mode": "respect_policy",
        "ipv6": true,
        "bypass-private-address": true
      }
    }
  ],
  "ntp": {
    "enable": true,
    "write-to-system": false,
    "server": "time.apple.com",
    "port": 123
  },
  "dns": {
    "enable": true,
    "cache-algorithm": "arc",
    "ipv6": true,
    "listen": "0.0.0.0:1053",
    "use-hosts": true,
    "use-system-hosts": false,
    "default-nameserver": [
      "tls://223.5.5.5",
      "114.114.114.114",
      "https://1.12.12.12/dns-query"
    ],
    "proxy-server-nameserver": [
      "https://hrbgyitz34.cloudflare-gateway.com/dns-query"
    ],
    "direct-nameserver": [
      "https://dns.alidns.com/dns-query",
      "https://doh.pub/dns-query",
      "https://doh.360.cn/dns-query"
    ],
    "direct-nameserver-follow-policy": true,
    "nameserver": [
      "https://cloudflare-dns.com/dns-query#🌍 PROXY",
      "https://dns.google/dns-query#🌍 PROXY",
      "https://unfiltered.adguard-dns.com/dns-query#🌍 PROXY"
    ],
    "nameserver-policy": {

      "rule-set:douyin": [
        "system",
        "180.184.1.1",
        "180.184.2.2"
      ],
      "rule-set:private": [
        "system"
      ],
      "rule-set:category-ip-geo-detect": ["https://cloudflare-dns.com/dns-query#🌐 IP属性检查", "https://dns.google/dns-query#🌐 IP属性检查", "https://unfiltered.adguard-dns.com/dns-query#🌐 IP属性检查"],
      "rule-set:geolocation-cn,cn-additional,apple-cn,microsoft-cn,games-cn": [
        "https://dns.alidns.com/dns-query",
        "https://doh.pub/dns-query",
        "https://doh.360.cn/dns-query"
      ],

      "rule-set:microsoft": ["https://cloudflare-dns.com/dns-query#💠 海外微软", "https://dns.google/dns-query#💠 海外微软", "https://unfiltered.adguard-dns.com/dns-query#💠 海外微软"],
      "rule-set:apple": ["https://cloudflare-dns.com/dns-query#🍎 海外苹果", "https://dns.google/dns-query#🍎 海外苹果", "https://unfiltered.adguard-dns.com/dns-query#🍎 海外苹果"],
      "rule-set:proxy@direct": [
        "https://dns.alidns.com/dns-query",
        "https://doh.pub/dns-query",
        "https://doh.360.cn/dns-query"
      ],
      "rule-set:telegram_domain": ["https://cloudflare-dns.com/dns-query#📲 Telegram", "https://dns.google/dns-query#📲 Telegram", "https://unfiltered.adguard-dns.com/dns-query#📲 Telegram"],
      "rule-set:google": ["https://cloudflare-dns.com/dns-query#🔎 Google", "https://dns.google/dns-query#🔎 Google", "https://unfiltered.adguard-dns.com/dns-query#🔎 Google"],
      "rule-set:google-cn": ["https://cloudflare-dns.com/dns-query#🔎 Google", "https://dns.google/dns-query#🔎 Google", "https://unfiltered.adguard-dns.com/dns-query#🔎 Google"],
      "rule-set:Gemini_Domain": ["https://cloudflare-dns.com/dns-query#🔎 Google", "https://dns.google/dns-query#🔎 Google", "https://unfiltered.adguard-dns.com/dns-query#🔎 Google"],
      "rule-set:meta": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "+.muse.ai": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "hatch-api.meta.ai": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "api.meta.ai": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "agent.meta.ai": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "+.metaaivm.com": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "auth.meta.com": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "meta.graph.meta.com": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "edge-metaclaw-http.c10r.facebook.com": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "shortwave.facebook.com": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "node.hatch.one": ["https://cloudflare-dns.com/dns-query#♾️ Meta", "https://dns.google/dns-query#♾️ Meta", "https://unfiltered.adguard-dns.com/dns-query#♾️ Meta"],
      "+.hark.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.wabi.ai": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.tabbyml.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.pickle.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "api.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "console.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "statsig.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "status.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "sentry.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "support.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "mcp-proxy.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "platform.claude.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "code.claude.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "downloads.claude.ai": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "bridge.claudeusercontent.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "cdn.growthbook.io": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "cdn.usefathom.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "registry.npmjs.org": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "storage.googleapis.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "formulae.brew.sh": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "http-intake.logs.us5.datadoghq.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "browser-intake-us5-datadoghq.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "servd-anthropic-website.b-cdn.net": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "claudemcpclient.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "claudemcpcontent.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.anthropic.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.claude.ai": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.claude.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.claudeusercontent.com": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.clau.de": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.modelcontextprotocol.io": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "anthropic.com.cdn.cloudflare.net": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "anthropic-com.ghost.io": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.sentry.io": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "+.statsigapi.net": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "rule-set:ai": ["https://cloudflare-dns.com/dns-query#🤖 AI大模型", "https://dns.google/dns-query#🤖 AI大模型", "https://unfiltered.adguard-dns.com/dns-query#🤖 AI大模型"],
      "rule-set:spotify": ["https://cloudflare-dns.com/dns-query#🎧 Spotify", "https://dns.google/dns-query#🎧 Spotify", "https://unfiltered.adguard-dns.com/dns-query#🎧 Spotify"],
      "rule-set:category-speedtest": ["https://cloudflare-dns.com/dns-query#🚀 海外测速", "https://dns.google/dns-query#🚀 海外测速", "https://unfiltered.adguard-dns.com/dns-query#🚀 海外测速"],
      "rule-set:discord": ["https://cloudflare-dns.com/dns-query#💬 Discord", "https://dns.google/dns-query#💬 Discord", "https://unfiltered.adguard-dns.com/dns-query#💬 Discord"],
      "rule-set:reddit": ["https://cloudflare-dns.com/dns-query#👽 Reddit", "https://dns.google/dns-query#👽 Reddit", "https://unfiltered.adguard-dns.com/dns-query#👽 Reddit"],
      "rule-set:netflix": ["https://cloudflare-dns.com/dns-query#🎥 Netflix", "https://dns.google/dns-query#🎥 Netflix", "https://unfiltered.adguard-dns.com/dns-query#🎥 Netflix"],
      "rule-set:abema": ["https://cloudflare-dns.com/dns-query#📺 Abema", "https://dns.google/dns-query#📺 Abema", "https://unfiltered.adguard-dns.com/dns-query#📺 Abema"],
      "rule-set:bahamut": ["https://cloudflare-dns.com/dns-query#🐲 Bahamut", "https://dns.google/dns-query#🐲 Bahamut", "https://unfiltered.adguard-dns.com/dns-query#🐲 Bahamut"],
      "rule-set:biliintl": ["https://cloudflare-dns.com/dns-query#🅱️ BiliIntl", "https://dns.google/dns-query#🅱️ BiliIntl", "https://unfiltered.adguard-dns.com/dns-query#🅱️ BiliIntl"],
      "rule-set:patreon": ["https://cloudflare-dns.com/dns-query#💝 Patreon", "https://dns.google/dns-query#💝 Patreon", "https://unfiltered.adguard-dns.com/dns-query#💝 Patreon"],
      "rule-set:ehentai": ["https://cloudflare-dns.com/dns-query#📚 EHentai", "https://dns.google/dns-query#📚 EHentai", "https://unfiltered.adguard-dns.com/dns-query#📚 EHentai"],
      "rule-set:pikpak": ["https://cloudflare-dns.com/dns-query#☁️ PikPak", "https://dns.google/dns-query#☁️ PikPak", "https://unfiltered.adguard-dns.com/dns-query#☁️ PikPak"],
      "rule-set:line": ["https://cloudflare-dns.com/dns-query#💬 LINE", "https://dns.google/dns-query#💬 LINE", "https://unfiltered.adguard-dns.com/dns-query#💬 LINE"],
      "d3r7nsslvs6aaf.cloudfront.net": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:category-cryptocurrency": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:paypal": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:stripe": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:visa": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:mastercard": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:wise": ["https://cloudflare-dns.com/dns-query#💳 金融支付", "https://dns.google/dns-query#💳 金融支付", "https://unfiltered.adguard-dns.com/dns-query#💳 金融支付"],
      "rule-set:twitter-x-domain": ["https://cloudflare-dns.com/dns-query#✖️ Twitter", "https://dns.google/dns-query#✖️ Twitter", "https://unfiltered.adguard-dns.com/dns-query#✖️ Twitter"],
      "rule-set:steam": ["https://cloudflare-dns.com/dns-query#🎮 Steam平台（非下载/CDN）", "https://dns.google/dns-query#🎮 Steam平台（非下载/CDN）", "https://unfiltered.adguard-dns.com/dns-query#🎮 Steam平台（非下载/CDN）"],
      "rule-set:games": ["https://cloudflare-dns.com/dns-query#🎮 Games-Global", "https://dns.google/dns-query#🎮 Games-Global", "https://unfiltered.adguard-dns.com/dns-query#🎮 Games-Global"],
      "rule-set:TikTok": ["https://cloudflare-dns.com/dns-query#🎵 TikTok", "https://dns.google/dns-query#🎵 TikTok", "https://unfiltered.adguard-dns.com/dns-query#🎵 TikTok"],
    },
      "prefer-h3": true,
    "respect-rules": false,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-range6": "fdfe:dcba:9876::1/64",
    "fake-ip-filter-mode": "blacklist",
    "fake-ip-filter": [
      "rule-set:fakeip-filter_domain",
      "rule-set:connectcheck",
      "rule-set:private",
      "rule-set:geolocation-cn",
      "rule-set:cn-additional",
      "rule-set:apple-cn",
      "rule-set:microsoft-cn",
      "rule-set:games-cn",
      "rule-set:googlefcm",
      "yacd.haishan.me",
      "+.alipayeshop.com",
      "rule-set:pixiv",
      "pixshaft.com",
      "gh-proxy.com"
    ],
  },
  "hosts": {
    "+.clash.dev": [
      "127.0.0.1"
    ],
    "services.googleapis.cn": [
      "services.googleapis.com"
    ],
    "+.mcdn.bilivideo.com": [
      "0.0.0.0"
    ],
    "+.mcdn.bilivideo.cn": [
      "0.0.0.0"
    ],
    "mtalk.google.com": [
      "142.250.107.188",
      "142.251.2.188",
      "142.250.141.188",
      "74.125.137.188",
      "142.251.169.188",
      "172.253.135.188"
    ],
    "dns.msftncsi.com": [
      "131.107.255.255",
      "fd3e:4f5a:5b81::1"
    ],
    "*.pangolin-sdk-toutiao": "0.0.0.0",
    "*.pangolin-sdk-toutiao.*": "0.0.0.0",
    "*.pstatp.com": "0.0.0.0",
    "*.pstatp.com.*": "0.0.0.0",
    "*.pglstatp-toutiao.com": "0.0.0.0",
    "*.pglstatp-toutiao.com.*": "0.0.0.0",
    "gurd.snssdk.com": "0.0.0.0",
    "gurd.snssdk.com.*": "0.0.0.0"
  },
  "proxies": [],
  "proxy-groups": [
    {
      "name": "🌍 PROXY",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-proxy.png",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ]
    },
    {
      "name": "👉 手动选择",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-select.png",
      "type": "select",
      "include-all": true
    },
    {
      "name": "♻️ 自动选择",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-auto.png",
      "type": "smart",
      "url": "https://g.cn/generate_204",
      "interval": 300,
      "tolerance": 10,
      "lazy": true,
      "max-failed-times": 1,
      "include-all": true,
      "prefer-asn": true,
      "uselightgbm": true,
      "collectdata": true,
      "sample-rate": 0.8,
      "prefer-ipv6": true,
      "prefer-udp": true
    },
    {
      "name": "🔎 Google",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-google.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "♾️ Meta",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-meta.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🤖 AI大模型",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-ai.png",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "📲 Telegram",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-telegram.png",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "✖️ Twitter",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-clash-verge-rev-twitter.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "💬 Discord",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-discord.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "👽 Reddit",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-reddit.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "💬 LINE",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-line.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎵 TikTok",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-tiktok.png",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎥 Netflix",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-netflix.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "📺 Abema",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-AbemaTV.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🐲 Bahamut",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-Bahamut.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🅱️ BiliIntl",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-bilibili.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎧 Spotify",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-spotify.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎬 Emby",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-emby.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🍎 海外苹果",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-AIsouler-MyClash-Apple.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "💠 海外微软",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/self-Microsoft.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎮 Steam平台（非下载/CDN）",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-AIsouler-MyClash-Steam.svg",
      "type": "select",
      "default-selected": "DIRECT",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🎮 Games-Global",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-DustinWin-ruleset_geodata-games-cn.png",
      "type": "select",
      "default-selected": "🎮 Steam平台（非下载/CDN）",
      "proxies": [
        "🎮 Steam平台（非下载/CDN）"
      ],
      "include-all": true
    },
    {
      "name": "💳 金融支付",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-bitcoin.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "💝 Patreon",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-simple-icons-patreon.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "📚 EHentai",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/self-EHentai.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "☁️ PikPak",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-PikPak.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🚀 海外测速",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-Speedtest.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "name": "🌐 IP属性检查",
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-AIsouler-MyClash-WorldMap.svg",
      "type": "select",
      "proxies": [
        "👉 手动选择",
        "♻️ 自动选择",
        "DIRECT"
      ],
      "include-all": true
    },
    {
      "hidden": true,
      "icon": "https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-FCM.svg",
      "name": "FCM",
      "proxies": [
        "👉 手动选择",
        "DIRECT"
      ],
      "type": "select"
    }
  ],
  "rule-providers": {
    "Gemini_Domain": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/Accademia/Additional_Rule_For_Clash/master/Gemini/Gemini_Domain.yaml",
      "path": "./ruleset/Gemini_Domain.yaml"
    },
    "HijackingPlus": {
      "type": "http",
      "interval": 86400,
      "behavior": "classical",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/Accademia/Additional_Rule_For_Clash/refs/heads/main/HijackingPlus/HijackingPlus_No_Resolve.yaml",
      "path": "./ruleset/HijackingPlus.yaml"
    },
    "TikTok": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/tiktok.mrs",
      "path": "./ruleset/tiktok.mrs",
      "path-in-bundle": "geo/geosite/tiktok.mrs"
    },
    "abema": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/abema.mrs",
      "path": "./ruleset/abema.mrs",
      "path-in-bundle": "geo/geosite/abema.mrs"
    },
    "ai": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/category-ai-!cn.mrs",
      "path": "./ruleset/ai.mrs",
      "path-in-bundle": "geo/geosite/category-ai-!cn.mrs"
    },
    "apple": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/apple.mrs",
      "path": "./ruleset/apple.mrs",
      "path-in-bundle": "geo/geosite/apple.mrs"
    },
    "apple_ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/apple.mrs",
      "path": "./ruleset/apple_ip.mrs",
      "path-in-bundle": "geo/geoip/apple.mrs"
    },
    "bahamut": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/bahamut.mrs",
      "path": "./ruleset/bahamut.mrs",
      "path-in-bundle": "geo/geosite/bahamut.mrs"
    },
    "biliintl": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/biliintl.mrs",
      "path": "./ruleset/biliintl.mrs",
      "path-in-bundle": "geo/geosite/biliintl.mrs"
    },
    "category-cryptocurrency": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/category-cryptocurrency.mrs",
      "path": "./ruleset/category-cryptocurrency.mrs",
      "path-in-bundle": "geo/geosite/category-cryptocurrency.mrs"
    },
    "discord": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/discord.mrs",
      "path": "./ruleset/discord.mrs",
      "path-in-bundle": "geo/geosite/discord.mrs"
    },
    "douyin": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/douyin.mrs",
      "path": "./ruleset/douyin.mrs",
      "path-in-bundle": "geo/geosite/douyin.mrs"
    },
    "geolocation-cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/geolocation-cn.mrs",
      "path": "./ruleset/geolocation-cn.mrs",
      "path-in-bundle": "geo/geosite/geolocation-cn.mrs"
    },
    "cn-additional": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://static-file-global.353355.xyz/rules/cn-additional-list.mrs",
      "path": "./ruleset/cn-additional.mrs",
      "path-in-bundle": "geo/geosite/cn.mrs"
    },
    "apple-cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/apple-cn.mrs",
      "path": "./ruleset/apple-cn.mrs",
      "path-in-bundle": "geo/geosite/apple@cn.mrs"
    },
    "microsoft-cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/microsoft-cn.mrs",
      "path": "./ruleset/microsoft-cn.mrs",
      "path-in-bundle": "geo/geosite/microsoft@cn.mrs"
    },
    "games-cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/games-cn.mrs",
      "path": "./ruleset/games-cn.mrs",
      "path-in-bundle": "geo/geosite/category-games-cn.mrs"
    },
    "echs_direct_ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/echs-top/proxy/main/mrs/ip/direct.mrs",
      "path": "./ruleset/echs_direct_ip.mrs",
      "path-in-bundle": "geo/geoip/cn.mrs"
    },
    "ehentai": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/ehentai.mrs",
      "path": "./ruleset/ehentai.mrs",
      "path-in-bundle": "geo/geosite/ehentai.mrs"
    },
    "fakeip-filter_domain": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/fakeip-filter.mrs",
      "path": "./ruleset/fakeip-filter_domain.mrs",
      "path-in-bundle": "geo/geosite/fakeip-filter.mrs"
    },
    "connectcheck": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://cdn.jsdmirror.com/gh/appshubcc/bett-rules@meta/geo/geosite/connectivity-check.mrs",
      "path": "./ruleset/connectcheck.mrs",
      "path-in-bundle": "geo/geosite/connectivity-check.mrs"
    },
    "games": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/games.mrs",
      "path": "./ruleset/games.mrs",
      "path-in-bundle": "geo/geosite/category-games-!cn.mrs"
    },
    "google": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/google.txt",
      "path": "./ruleset/google.yaml"
    },
    "google-cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/google-cn.mrs",
      "path": "./ruleset/google-cn.mrs",
      "path-in-bundle": "geo/geosite/google@cn.mrs"
    },
    "googlefcm": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/googlefcm.mrs",
      "path": "./ruleset/googlefcm.mrs",
      "path-in-bundle": "geo/geosite/googlefcm.mrs"
    },
    "line": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/line.mrs",
      "path": "./ruleset/line.mrs",
      "path-in-bundle": "geo/geosite/line.mrs"
    },
    "mastercard": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/mastercard.mrs",
      "path": "./ruleset/mastercard.mrs",
      "path-in-bundle": "geo/geosite/mastercard.mrs"
    },
    "meta": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/meta.mrs",
      "path": "./ruleset/meta.mrs",
      "path-in-bundle": "geo/geosite/meta.mrs"
    },
    "netflix": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "text",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/DustinWin/domain-list-custom/domains/netflix.list",
      "path": "./ruleset/netflix.list"
    },
    "microsoft_ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/microsoft.mrs",
      "path": "./ruleset/microsoft_ip.mrs",
      "path-in-bundle": "geo/geoip/microsoft.mrs"
    },
    "microsoft": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/microsoft.mrs",
      "path": "./ruleset/microsoft.mrs",
      "path-in-bundle": "geo/geosite/microsoft.mrs"
    },
    "paypal": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/paypal.mrs",
      "path": "./ruleset/paypal.mrs",
      "path-in-bundle": "geo/geosite/paypal.mrs"
    },
    "patreon": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/patreon.mrs",
      "path": "./ruleset/patreon.mrs",
      "path-in-bundle": "geo/geosite/patreon.mrs"
    },
    "pikpak": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/pikpak.mrs",
      "path": "./ruleset/pikpak.mrs",
      "path-in-bundle": "geo/geosite/pikpak.mrs"
    },
    "pixiv": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/pixiv.mrs",
      "path": "./ruleset/pixiv.mrs",
      "path-in-bundle": "geo/geosite/pixiv.mrs"
    },
    "private": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/private.mrs",
      "path": "./ruleset/private.mrs",
      "path-in-bundle": "geo/geosite/private.mrs"
    },
    "private_ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/private.mrs",
      "path": "./ruleset/private_ip.mrs",
      "path-in-bundle": "geo/geoip/private.mrs"
    },
    "proxy@direct": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/echs-top/proxy/main/mrs/domain/proxy@direct.mrs",
      "path": "./rules/proxy@direct.mrs"
    },
    "reddit": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/reddit.mrs",
      "path": "./ruleset/reddit.mrs",
      "path-in-bundle": "geo/geosite/reddit.mrs"
    },
    "spotify": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/spotify.mrs",
      "path": "./ruleset/spotify.mrs",
      "path-in-bundle": "geo/geosite/spotify.mrs"
    },
    "category-speedtest": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/category-speedtest.mrs",
      "path": "./ruleset/category-speedtest.mrs",
      "path-in-bundle": "geo/geosite/category-speedtest.mrs"
    },
    "category-ip-geo-detect": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/category-ip-geo-detect.mrs",
      "path": "./ruleset/category-ip-geo-detect.mrs",
      "path-in-bundle": "geo/geosite/category-ip-geo-detect.mrs"
    },
    "category-speedtest@cn": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/category-speedtest@cn.mrs",
      "path": "./ruleset/category-speedtest@cn.mrs",
      "path-in-bundle": "geo/geosite/category-speedtest@cn.mrs"
    },
    "steam_ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/steam.mrs",
      "path": "./ruleset/steam_ip.mrs",
      "path-in-bundle": "geo/geoip/steam.mrs"
    },
    "steam": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/steam.mrs",
      "path": "./ruleset/steam.mrs",
      "path-in-bundle": "geo/geosite/steam.mrs"
    },
    "stripe": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/stripe.mrs",
      "path": "./ruleset/stripe.mrs",
      "path-in-bundle": "geo/geosite/stripe.mrs"
    },
    "telegram_domain": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/telegram.mrs",
      "path": "./rules/telegram_domain.mrs",
      "path-in-bundle": "geo/geosite/telegram.mrs"
    },
    "telegramcidr": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/reddishJade/private_proxy/main/Mihomo/Provider/telegram%40ip.mrs",
      "path": "./ruleset/telegramcidr.mrs",
      "path-in-bundle": "geo/geoip/telegram.mrs"
    },
    "twitter-x-ipcidr": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/twitter.mrs",
      "path": "./ruleset/twitter/x-ipcidr.mrs",
      "path-in-bundle": "geo/geoip/twitter.mrs"
    },
    "twitter-x-domain": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/twitter.mrs",
      "path": "./ruleset/twitter/x-domain.mrs",
      "path-in-bundle": "geo/geosite/twitter.mrs"
    },
    "twitter-x-ip": {
      "type": "http",
      "interval": 86400,
      "behavior": "ipcidr",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geoip/twitter.mrs",
      "path": "./ruleset/twitter/x-ip.mrs",
      "path-in-bundle": "geo/geoip/twitter.mrs"
    },
    "visa": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/visa.mrs",
      "path": "./ruleset/visa.mrs",
      "path-in-bundle": "geo/geosite/visa.mrs"
    },
    "wise": {
      "type": "http",
      "interval": 86400,
      "behavior": "domain",
      "format": "mrs",
      "url": "https://gh-proxy.com/https://raw.githubusercontent.com/appshubcc/bett-rules/meta/geo/geosite/wise.mrs",
      "path": "./ruleset/wise.mrs",
      "path-in-bundle": "geo/geosite/wise.mrs"
    }
  },
  "sub-rules": {
    "fanqie": [
      "DOMAIN,p6-ad-sign.byteimg.com,REJECT",
      "DOMAIN,p9-ad-sign.byteimg.com,REJECT",
      "DOMAIN,i.snssdk.com,REJECT",
      "DOMAIN,i-lq.snssdk.com,REJECT",
      "DOMAIN,dig.bdurl.net,REJECT",
      "DOMAIN-KEYWORD,zijieapi,REJECT",
      "DOMAIN,activity-ag.awemeughun.com,REJECT",
      "DOMAIN,mcs.snssdk.com,REJECT",
      "DOMAIN,tnc3-alisc1.snssdk.com,REJECT",
      "DOMAIN,security-lq.snssdk.com,REJECT",
      "DOMAIN,tnc3-aliec2.snssdk.com,REJECT",
      "DOMAIN,is.snssdk.com,REJECT",
      "DOMAIN,v6-novelapp.ixigua.com,REJECT",
      "DOMAIN-WILDCARD,*novelapp.ixigua.com,REJECT",
      "DOMAIN,msync-im1-vip6-std.easemob.com,REJECT",
      "DOMAIN,apd-pcdnwxlogin.teg.tencent-cloud.net,REJECT",
      "DOMAIN,api.iegadp.qq.com,REJECT",
      "DOMAIN,sf3-ttcdn-tos.pstatp.com,REJECT",
      "DOMAIN-SUFFIX,pglstatp-toutiao.com,REJECT",
      "DOMAIN-SUFFIX,byteorge.com,REJECT",
      "DOMAIN-SUFFIX,bytegoofy.com,REJECT",
      "DOMAIN-SUFFIX,bytedance.com,REJECT",
      "IP-CIDR,49.71.37.101/32,REJECT,no-resolve",
      "IP-CIDR,117.71.105.23/32,REJECT,no-resolve",
      "IP-CIDR,218.94.207.205/32,REJECT,no-resolve",
      "IP-CIDR,117.92.229.188/32,REJECT,no-resolve",
      "IP-CIDR,101.36.166.16/32,REJECT,no-resolve",
      "IP-CIDR,180.96.2.114/32,REJECT,no-resolve",
      "DOMAIN-WILDCARD,*.pangolin-sdk-toutiao.com,REJECT",
      "DOMAIN-WILDCARD,*.pglstatp-toutiao.com,REJECT",
      "DOMAIN-WILDCARD,*.pstatp.com,REJECT",
      "DOMAIN,gurd.snssdk.com,REJECT",
      "DOMAIN-WILDCARD,*.byteimg.com,REJECT",
      "DOMAIN-WILDCARD,*.snssdk.com,REJECT",
      "DOMAIN-WILDCARD,*.pangolin-sdk-toutiao,REJECT",
      "DOMAIN-WILDCARD,*.pangolin-sdk-toutiao.*,REJECT",
      "DOMAIN-WILDCARD,*.pstatp.com.*,REJECT",
      "DOMAIN-WILDCARD,*.pglstatp-toutiao.com.*,REJECT",
      "DOMAIN-WILDCARD,gurd.snssdk.com.*,REJECT",
      "MATCH,DIRECT"
    ]
  },
  "rules": [
    "AND,((NETWORK,UDP)," +
      "(DST-PORT,3478-3479/5349-5350/19302-19309)," +
      "(NOT,((RULE-SET,geolocation-cn)))," +
      "(NOT,((RULE-SET,cn-additional)))," +
      "(NOT,((RULE-SET,apple-cn)))," +
      "(NOT,((RULE-SET,microsoft-cn)))," +
      "(NOT,((RULE-SET,games-cn)))," +
      "(NOT,((RULE-SET,games)))),REJECT",
    "RULE-SET,HijackingPlus,REJECT",
    "SUB-RULE,(PROCESS-NAME,com.dragon.read.oversea.gp),fanqie",
    "DOMAIN,gh-proxy.com,DIRECT",
    "DOMAIN-SUFFIX,alipayeshop.com,DIRECT",

    "RULE-SET,category-ip-geo-detect,🌐 IP属性检查",
    "RULE-SET,geolocation-cn,DIRECT",
    "RULE-SET,cn-additional,DIRECT",
    "RULE-SET,apple-cn,DIRECT",
    "RULE-SET,microsoft-cn,DIRECT",
    "RULE-SET,games-cn,DIRECT",
    "DOMAIN-SUFFIX,ac.cn,DIRECT",
    "DOMAIN-SUFFIX,xdf.cn,DIRECT",
    "DOMAIN,clash.razord.top,DIRECT",
    "DOMAIN,yacd.haishan.me,DIRECT",
    "PROCESS-NAME,svchost.exe,DIRECT",
    "RULE-SET,private,DIRECT",
    "RULE-SET,private_ip,DIRECT,no-resolve",
    "DOMAIN-WILDCARD,*.deepseek.com,DIRECT",
    "DOMAIN-WILDCARD,*.portal101.cn,DIRECT",
    "DOMAIN-SUFFIX,edgekey.net,DIRECT",
    "DOMAIN-KEYWORD,ikuuu,🌍 PROXY",
    "DOMAIN,lumina.lumina00001.com,DIRECT",
    "DOMAIN,gfwsb.yiku.xyz,DIRECT",
    "DOMAIN,bsub.douyincdns.com,DIRECT",
    "DOMAIN,sub.rinkitotokiku.online,DIRECT",

    "PROCESS-NAME,com.mountains.hills,🎬 Emby",
    "PROCESS-NAME,com.hamhub.app,🎬 Emby",
    "PROCESS-NAME,com.oumi.utility.media.hub,🎬 Emby",
    "PROCESS-NAME,com.feifeiduck.capyplayer,🎬 Emby",
    "PROCESS-NAME,com.attempt.afusekt,🎬 Emby",
    "PROCESS-NAME,com.hush.yamby,🎬 Emby",
    "PROCESS-NAME,com.railux.mobile,🎬 Emby",
    "PROCESS-NAME,com.yumilo.player,🎬 Emby",
    "PROCESS-NAME,HillsLite.exe,🎬 Emby",
    "PROCESS-NAME,HillsPlayer.exe,🎬 Emby",

    "RULE-SET,googlefcm,FCM",

    "RULE-SET,microsoft_ip,💠 海外微软,no-resolve",
    "RULE-SET,microsoft,💠 海外微软",
    "RULE-SET,apple_ip,🍎 海外苹果,no-resolve",
    "RULE-SET,apple,🍎 海外苹果",
    "RULE-SET,proxy@direct,🌍 PROXY",
    "PROCESS-NAME-REGEX,.*nagram.*,📲 Telegram",
    "PROCESS-NAME-REGEX,.*telegram.*,📲 Telegram",
    "RULE-SET,telegramcidr,📲 Telegram,no-resolve",
    "RULE-SET,telegram_domain,📲 Telegram",

    "RULE-SET,google,🔎 Google",
    "RULE-SET,google-cn,🔎 Google",
    "RULE-SET,Gemini_Domain,🔎 Google",
    "RULE-SET,meta,♾️ Meta",

    "DOMAIN-SUFFIX,muse.ai,♾️ Meta",
    "DOMAIN,hatch-api.meta.ai,♾️ Meta",
    "DOMAIN,api.meta.ai,♾️ Meta",
    "DOMAIN,agent.meta.ai,♾️ Meta",
    "DOMAIN-SUFFIX,metaaivm.com,♾️ Meta",
    "DOMAIN,auth.meta.com,♾️ Meta",
    "DOMAIN,meta.graph.meta.com,♾️ Meta",
    "DOMAIN,edge-metaclaw-http.c10r.facebook.com,♾️ Meta",
    "DOMAIN,shortwave.facebook.com,♾️ Meta",
    "DOMAIN,node.hatch.one,♾️ Meta",
    "PROCESS-NAME,com.facebook.aura,♾️ Meta",
    "DOMAIN-SUFFIX,hark.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,wabi.ai,🤖 AI大模型",
    "DOMAIN-SUFFIX,tabbyml.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,pickle.com,🤖 AI大模型",
    "DOMAIN,api.anthropic.com,🤖 AI大模型",
    "DOMAIN,console.anthropic.com,🤖 AI大模型",
    "DOMAIN,statsig.anthropic.com,🤖 AI大模型",
    "DOMAIN,status.anthropic.com,🤖 AI大模型",
    "DOMAIN,sentry.anthropic.com,🤖 AI大模型",
    "DOMAIN,support.anthropic.com,🤖 AI大模型",
    "DOMAIN,mcp-proxy.anthropic.com,🤖 AI大模型",
    "DOMAIN,platform.claude.com,🤖 AI大模型",
    "DOMAIN,code.claude.com,🤖 AI大模型",
    "DOMAIN,downloads.claude.ai,🤖 AI大模型",
    "DOMAIN,bridge.claudeusercontent.com,🤖 AI大模型",
    "DOMAIN,cdn.growthbook.io,🤖 AI大模型",
    "DOMAIN,cdn.usefathom.com,🤖 AI大模型",
    "DOMAIN,registry.npmjs.org,🤖 AI大模型",
    "DOMAIN,storage.googleapis.com,🤖 AI大模型",
    "DOMAIN,formulae.brew.sh,🤖 AI大模型",
    "DOMAIN,http-intake.logs.us5.datadoghq.com,🤖 AI大模型",
    "DOMAIN,browser-intake-us5-datadoghq.com,🤖 AI大模型",
    "DOMAIN,servd-anthropic-website.b-cdn.net,🤖 AI大模型",
    "DOMAIN,claudemcpclient.com,🤖 AI大模型",
    "DOMAIN,claudemcpcontent.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,anthropic.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,claude.ai,🤖 AI大模型",
    "DOMAIN-SUFFIX,claude.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,claudeusercontent.com,🤖 AI大模型",
    "DOMAIN-SUFFIX,clau.de,🤖 AI大模型",
    "DOMAIN-SUFFIX,modelcontextprotocol.io,🤖 AI大模型",
    "IP-CIDR,160.79.104.0/21,🤖 AI大模型,no-resolve",
    "IP-CIDR6,2607:6bc0::/48,🤖 AI大模型,no-resolve",
    "IP-CIDR,17.253.4.0/23,🤖 AI大模型,no-resolve",
    "DOMAIN,anthropic.com.cdn.cloudflare.net,🤖 AI大模型",
    "DOMAIN,anthropic-com.ghost.io,🤖 AI大模型",
    "DOMAIN-SUFFIX,sentry.io,🤖 AI大模型",
    "DOMAIN-SUFFIX,statsigapi.net,🤖 AI大模型",
    "DOMAIN-KEYWORD,datadog,🤖 AI大模型",
    "DOMAIN-KEYWORD,sift,🤖 AI大模型",
    "RULE-SET,ai,🤖 AI大模型",
    "PROCESS-NAME,com.hark.android,🤖 AI大模型",
    "PROCESS-NAME,ai.wabi.android.app,🤖 AI大模型",
    "PROCESS-NAME,com.pickle.client,🤖 AI大模型",
    "PROCESS-NAME-REGEX,(?i).*(manus|tech\\.butterfly\\.app).*,🤖 AI大模型",
    "PROCESS-NAME-REGEX,(?i).*claude.*,🤖 AI大模型",
    "PROCESS-NAME-REGEX,(?i).*anthropic.*,🤖 AI大模型",
    "RULE-SET,spotify,🎧 Spotify",
    "AND,((RULE-SET,category-speedtest),(NOT,((RULE-SET,category-speedtest@cn)))),🚀 海外测速",
    "RULE-SET,discord,💬 Discord",
    "RULE-SET,reddit,👽 Reddit",
    "RULE-SET,netflix,🎥 Netflix",
    "RULE-SET,abema,📺 Abema",
    "RULE-SET,bahamut,🐲 Bahamut",
    "RULE-SET,biliintl,🅱️ BiliIntl",
    "RULE-SET,patreon,💝 Patreon",
    "RULE-SET,ehentai,📚 EHentai",
    "RULE-SET,pikpak,☁️ PikPak",
    "RULE-SET,line,💬 LINE",

    "DOMAIN,d3r7nsslvs6aaf.cloudfront.net,💳 金融支付",
    "RULE-SET,category-cryptocurrency,💳 金融支付",
    "RULE-SET,paypal,💳 金融支付",
    "RULE-SET,stripe,💳 金融支付",
    "RULE-SET,visa,💳 金融支付",
    "RULE-SET,mastercard,💳 金融支付",
    "RULE-SET,wise,💳 金融支付",
    "PROCESS-NAME,com.bitget.exchange,💳 金融支付",
    "PROCESS-NAME,pro.huobi,💳 金融支付",
    "PROCESS-NAME,com.bitkeep.wallet,💳 金融支付",
    "PROCESS-NAME,com.bybit.app,💳 金融支付",
    "PROCESS-NAME,com.ton_keeper,💳 金融支付",
    "PROCESS-NAME,io.gramwallet.app,💳 金融支付",
    "PROCESS-NAME,com.coinbase.android,💳 金融支付",
    "PROCESS-NAME,com.okinc.okex.gp,💳 金融支付",
    "PROCESS-NAME,com.kraken.invest.app,💳 金融支付",
    "PROCESS-NAME,co.mona.android,💳 金融支付",
    "PROCESS-NAME,app.phantom,💳 金融支付",
    "PROCESS-NAME,com.paypal.android.p2pmobile,💳 金融支付",
    "PROCESS-NAME,com.binance.dev,💳 金融支付",
    "PROCESS-NAME,com.binance.us,💳 金融支付",
    "PROCESS-NAME,com.gateio.gateio,💳 金融支付",
    "PROCESS-NAME,com.kubi.kucoin,💳 金融支付",
    "PROCESS-NAME,com.mexcpro.client,💳 金融支付",
    "PROCESS-NAME,com.wallet.crypto.trustapp,💳 金融支付",
    "PROCESS-NAME,io.metamask,💳 金融支付",
    "PROCESS-NAME,im.token.app,💳 金融支付",
    "PROCESS-NAME,vip.mytokenpocket,💳 金融支付",
    "PROCESS-NAME,io.safepal.wallet,💳 金融支付",
    "PROCESS-NAME,exodusmovement.exodus,💳 金融支付",
    "PROCESS-NAME,org.toshi,💳 金融支付",
    "PROCESS-NAME-REGEX,.*twitter.*,✖️ Twitter",
    "RULE-SET,twitter-x-ip,✖️ Twitter,no-resolve",
    "RULE-SET,twitter-x-domain,✖️ Twitter",
    "RULE-SET,twitter-x-ipcidr,✖️ Twitter,no-resolve",
    "RULE-SET,steam_ip,🎮 Steam平台（非下载/CDN）,no-resolve",
    "RULE-SET,steam,🎮 Steam平台（非下载/CDN）",
    "PROCESS-NAME,bf6.exe,🎮 Games-Global",
    "RULE-SET,games,🎮 Games-Global",
    "RULE-SET,TikTok,🎵 TikTok",
    "RULE-SET,private_ip,DIRECT",
    "MATCH,🌍 PROXY",
    
    
    "NETWORK,UDP,REJECT"
  ]
};
const REMOVE_ROUTING_RULES_FOR_DISABLED_GROUPS = new Set(
  TEMPLATE['proxy-groups']
    .map((group) => group.name)
    .filter((name) => !ROUTING_RULES_REMOVAL_EXEMPT_GROUPS.has(name))
);
const QUIC_REMOVED_NAMESERVER_POLICY_KEYS = new Set(
  Object.keys(TEMPLATE.dns['nameserver-policy'] || {}).filter(
    (key) => !NAMESERVER_POLICY_QUIC_EXEMPT_KEYS.has(key)
  )
);

function findPriorityGroupInsertionIndex(proxyGroups) {
  const priorities = [
    new Set(['♻️ 自动选择']),
    new Set(['👉 手动选择']),
  ];
  const groups = Array.isArray(proxyGroups) ? proxyGroups : [];
  for (const names of priorities) {
    let lastIndex = -1;
    groups.forEach((group, index) => {
      if (group && names.has(group.name)) lastIndex = index;
    });
    if (lastIndex >= 0) return lastIndex + 1;
  }

  return 1;
}































const JS_INVISIBLE_CHARACTER_NORMALIZATION_REGEX =
  /[\u00AD\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF\u115F\u1160\u3164\uFFA0]/g;

function normalizeNameForJsMatching(name) {
  return typeof name === 'string'
    ? name.replace(JS_INVISIBLE_CHARACTER_NORMALIZATION_REGEX, '')
    : name;
}

const JS_MODULE_INFORMATION_NODE_EXCLUSION_REGEX =
  /群|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|地址|频道|电报|无法|说明|使用|提示|访问|支持|教程|关注|更新|作者|加入|超时|收藏|优惠|福利|邀请|好友|失联|选择|剩余|公益|发布|DIZTNA|通路|登录|禁止|定时|渠道|牢记|永久|余额|阁下|本站|刷新|导航|建议|重置|以下|⚠️|@|t\.me\/\+|\bexpire\b|\bhttps?:\/\/|\.com|\btraffic\b/iu;

function filterModuleCandidateProxies(originalProxies) {
  const proxies = Array.isArray(originalProxies) ? originalProxies : [];

  const entryNamePattern = new RegExp(ENTRY_RESOLUTION_EXCLUDE_FILTER);
  return proxies.filter((proxy) => {
    if (!proxy || typeof proxy !== 'object' || typeof proxy.name !== 'string') {
      return false;
    }
    const type = String(proxy.type || '').toLowerCase();
    if (type === 'direct' || type === 'reject' || type === 'rematch') {
      return false;
    }
    const name = normalizeNameForJsMatching(proxy.name);
    if (name.trim().length === 0) return false;
    if (
      JS_MODULE_INFORMATION_NODE_EXCLUSION_REGEX.test(name) ||
      name === '国内入口解析' ||
      entryNamePattern.test(name)
    ) return false;
    return true;
  });
}

const COUNTRY_REGION_DEFINITIONS = [
  { key: 'hk', name: '🇨🇳🇭🇰 香港', jsPattern: /🇭🇰|香港|Hong\s*Kong|HongKong|(^|[^A-Za-z0-9_Kſ])HK($|[^A-Za-z0-9_Kſ])|(^|[^A-Za-z0-9_Kſ])HKG($|[^A-Za-z0-9_Kſ])/iu },
  { key: 'tw', name: '🇨🇳🇹🇼 台湾', jsPattern: /🇹🇼|台湾|台灣|臺灣|台北|臺北|高雄|Taipei|Taiwan|\bTW\b|\bTWN\b/iu },
  { key: 'mo', name: '🇨🇳🇲🇴 澳门', jsPattern: /🇲🇴|澳门|澳門|Macau|Macao|\bMO\b|\bMAC\b/iu },
  { key: 'jp', name: '🇯🇵 日本', jsPattern: /🇯🇵|日本|东京|東京|大阪|京都|Tokyo|Osaka|Kyoto|Japan|\bJP\b|\bJPN\b/iu },
  { key: 'sg', name: '🇸🇬 新加坡', jsPattern: /🇸🇬|新加坡|狮城|獅城|Singapore|(^|[^A-Za-z0-9_Kſ])SG($|[^A-Za-z0-9_Kſ])|(^|[^A-Za-z0-9_Kſ])SGP($|[^A-Za-z0-9_Kſ])/iu },
  { key: 'kr', name: '🇰🇷 韩国', jsPattern: /🇰🇷|韩国|韓國|首尔|首爾|Seoul|Korea|\bKR\b|\bKOR\b/iu },
  { key: 'my', name: '🇲🇾 马来西亚', jsPattern: /🇲🇾|马来西亚|馬來西亞|吉隆坡|Kuala\s*Lumpur|Malaysia|\bMY\b|\bMYS\b/iu },
  { key: 'us', name: '🇺🇸 美国', jsPattern: /🇺🇸|美国|美國|洛杉矶|洛杉磯|纽约|紐約|西雅图|西雅圖|硅谷|矽谷|华盛顿|華盛頓|旧金山|舊金山|芝加哥|休斯顿|休士頓|迈阿密|邁阿密|波士顿|波士頓|拉斯维加斯|拉斯維加斯|圣何塞|聖荷西|Miami|(^|[^A-Za-z0-9_Kſ])MIA($|[^A-Za-z0-9_Kſ])|Los\s*Angeles|New\s*York|Seattle|Washington|San\s*Francisco|Chicago|Houston|Boston|Las\s*Vegas|San\s*Jose|United\s*States|(^|[^A-Za-z0-9_Kſ])USA($|[^A-Za-z0-9_Kſ])|(^|[^A-Za-z0-9_Kſ])US($|[^A-Za-z0-9_Kſ])/iu },
  { key: 'ca', name: '🇨🇦 加拿大', jsPattern: /🇨🇦|加拿大|多伦多|多倫多|温哥华|溫哥華|Toronto|Vancouver|Canada|\bCA\b|\bCAN\b/iu },
  { key: 'gb', name: '🇬🇧 英国', jsPattern: /🇬🇧|英国|英國|伦敦|倫敦|London|United\s*Kingdom|\bUK\b|\bGB\b|\bGBR\b/iu },
  { key: 'fr', name: '🇫🇷 法国', jsPattern: /🇫🇷|法国|法國|巴黎|Paris|France|\bFR\b|\bFRA\b/iu },
  { key: 'nl', name: '🇳🇱 荷兰', jsPattern: /🇳🇱|荷兰|荷蘭|阿姆斯特丹|Amsterdam|(^|[^A-Za-z0-9_Kſ])AMS($|[^A-Za-z0-9_Kſ])|Netherlands|(^|[^A-Za-z0-9_Kſ])NL($|[^A-Za-z0-9_Kſ])|(^|[^A-Za-z0-9_Kſ])NLD($|[^A-Za-z0-9_Kſ])/iu },
  { key: 'de', name: '🇩🇪 德国', jsPattern: /🇩🇪|德国|德國|法兰克福|法蘭克福|柏林|Frankfurt|Berlin|Germany|\bDE\b|\bDEU\b/iu },
  { key: 'au', name: '🇦🇺 澳大利亚', jsPattern: /🇦🇺|澳大利亚|澳大利亞|悉尼|墨尔本|墨爾本|Sydney|Melbourne|Perth|Australia|\bAU\b|\bAUS\b/iu },
];

function matchCountryRegionDefinitionsForJs(rawProxyName) {
  if (typeof rawProxyName !== 'string') return [];
  const matchableName = normalizeNameForJsMatching(rawProxyName);
  return COUNTRY_REGION_DEFINITIONS.filter((definition) => definition.jsPattern.test(matchableName));
}


function applyNodeFieldOverrides(proxies) {
  const nodeList = Array.isArray(proxies) ? proxies : [];

  for (const proxy of nodeList) {
    const reality = proxy?.["reality-opts"];

    if (!reality || typeof reality !== "object") {
      continue;
    }

    if (
      typeof reality["public-key"] !== "string" ||
      reality["public-key"].length === 0 ||
      typeof reality["short-id"] !== "string" ||
      reality["short-id"].length === 0
    ) {
      continue;
    }

    if (reality["support-x25519mlkem768"] === true) {
      continue;
    }

    reality["support-x25519mlkem768"] = true;
  }

  const enableNodeUdp = SWITCHES['试开启节点UDP'] === true;

  if (enableNodeUdp) {
    for (const proxy of nodeList) {
      if (!proxy || typeof proxy !== "object") {
        continue;
      }

      proxy.udp = true;
    }
  }

  const preferIPv6 = SWITCHES['IPv6优先'] === true;

  if (preferIPv6) {
    for (const proxy of nodeList) {
      if (!proxy || typeof proxy !== 'object') {
        continue;
      }

      if (proxy['ip-version'] === 'ipv6') {
        continue;
      }
      proxy['ip-version'] = proxy['ip-version'] === 'ipv6-prefer' ? 'ipv6' : 'ipv6-prefer';
    }
  }
}

function applyProviderOverrides(result) {
  const providers = result['proxy-providers'];
  if (!providers || typeof providers !== 'object' || Array.isArray(providers)) return;

  const enableNodeUdp = SWITCHES['试开启节点UDP'] === true;
  const preferIPv6 = SWITCHES['IPv6优先'] === true;
  if (!enableNodeUdp && !preferIPv6) return;

  Object.keys(providers).forEach((name) => {
    const provider = providers[name];
    if (!provider || typeof provider !== 'object' || Array.isArray(provider)) return;
    const override = provider.override && typeof provider.override === 'object' &&
      !Array.isArray(provider.override) ? provider.override : {};

    if (enableNodeUdp) {
      override.udp = true;
    }

    if (preferIPv6) {
      override['ip-version'] = 'ipv6-prefer';
    }
    provider.override = override;
  });
}

const SKK_ADBLOCK_ICON =
  'https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/self-adblock.svg';

const SKK_RULE_PROVIDERS = {
  skk_reject: {
    type: 'http',
    interval: 43200,
    behavior: 'domain',
    format: 'text',
    url: 'https://ruleset.skk.moe/Clash/domainset/reject.txt',
    path: './ruleset/skk_reject.txt',
  },
  skk_reject_non_ip: {
    type: 'http',
    interval: 43200,
    behavior: 'classical',
    format: 'text',
    url: 'https://ruleset.skk.moe/Clash/non_ip/reject.txt',
    path: './ruleset/skk_reject_non_ip.txt',
  },
  skk_reject_drop: {
    type: 'http',
    interval: 43200,
    behavior: 'classical',
    format: 'text',
    url: 'https://ruleset.skk.moe/Clash/non_ip/reject-drop.txt',
    path: './ruleset/skk_reject_drop.txt',
  },
  skk_reject_ip: {
    type: 'http',
    interval: 43200,
    behavior: 'classical',
    format: 'text',
    url: 'https://ruleset.skk.moe/Clash/ip/reject.txt',
    path: './ruleset/skk_reject_ip.txt',
  },
};

const SKK_PROXY_GROUP = {
  name: '🛑 广告拦截',
  type: 'select',
  proxies: ['REJECT', 'REJECT-DROP', 'PASS'],
  icon: SKK_ADBLOCK_ICON,
};

const SKK_RULES = [
  'RULE-SET,skk_reject_drop,REJECT-DROP',
  'RULE-SET,skk_reject,🛑 广告拦截',
  'RULE-SET,skk_reject_non_ip,🛑 广告拦截',
  'RULE-SET,skk_reject_ip,REJECT,no-resolve',
];

function applySkkAdBlock(result) {
  if (SWITCHES['使用SKK广告拦截'] !== true) {
    return;
  }

  const originalProviders = result['rule-providers'] || {};
  const providersWithSkk = deepClone(SKK_RULE_PROVIDERS);
  Object.keys(originalProviders).forEach((name) => {
    providersWithSkk[name] = originalProviders[name];
  });
  result['rule-providers'] = providersWithSkk;

  const proxyGroups = result['proxy-groups'] || [];
  const insertIndex = findPriorityGroupInsertionIndex(proxyGroups);
  proxyGroups.splice(insertIndex, 0, deepClone(SKK_PROXY_GROUP));
  result['proxy-groups'] = proxyGroups;

  if (!Array.isArray(result.rules)) {
    result.rules = [];
  }
  const hijackingIndex = result.rules.findIndex(
    (rule) => typeof rule === 'string' && rule.startsWith('RULE-SET,HijackingPlus,')
  );
  const insertRuleIndex = hijackingIndex >= 0 ? hijackingIndex + 1 : 0;
  result.rules.splice(insertRuleIndex, 0, ...SKK_RULES);
}

function getExplicitProxyMultipliers(name) {
  if (typeof name !== 'string') return [];
  const multipliers = [];
  const suffixMatches = name.matchAll(/(?:^|[^A-Za-z0-9_.])(\d+(?:\.\d+)?)\s*[x×](?![A-Za-z0-9_])/giu);
  for (const match of suffixMatches) multipliers.push(Number(match[1]));
  const prefixMatches = name.matchAll(/(?:^|[^A-Za-z0-9_.])[x×]\s*(\d{1,2}(?:\.\d+)?|\d+\.\d+)(?!\d)(?!\.\d)(?![A-Za-z_])/giu);
  for (const match of prefixMatches) multipliers.push(Number(match[1]));
  const chineseSuffixMatches = name.matchAll(/(?:^|[^A-Za-z0-9_.])(\d+(?:\.\d+)?)\s*(?:倍率|倍数|倍)(?![A-Za-z0-9_速])/giu);
  for (const match of chineseSuffixMatches) multipliers.push(Number(match[1]));
  const chinesePrefixMatches = name.matchAll(/(?:倍率|倍数)[：:=]?\s*(\d+(?:\.\d+)?)(%|％)?(?!\d)(?!\.\d)/gu);
  for (const match of chinesePrefixMatches) multipliers.push(match[2] ? Number(match[1]) / 100 : Number(match[1]));
  return multipliers;
}

function collectDialerProxyProtectedNames(proxies) {
  const protectedNames = new Set();
  if (!Array.isArray(proxies)) return protectedNames;
  proxies.forEach((proxy) => {
    if (!proxy || typeof proxy !== 'object') return;
    const target = typeof proxy['dialer-proxy'] === 'string' ? proxy['dialer-proxy'].trim() : '';
    if (!target) return;
    protectedNames.add(target);
    if (typeof proxy.name === 'string' && proxy.name) protectedNames.add(proxy.name);
  });
  return protectedNames;
}

function applyProxyMultiplierFilters(result, protectedNames) {
  const removedProxyNames = new Set();
  const filterHigh = SWITCHES['降权或剔除≥2x'] === true;
  const filterLow = SWITCHES['降权或剔除≤0.5x'] === true;
  if (!filterHigh && !filterLow) return removedProxyNames;
  if (!Array.isArray(result.proxies)) return removedProxyNames;

  result.proxies = result.proxies.filter((proxy) => {
    if (!proxy || typeof proxy !== 'object' || typeof proxy.name !== 'string') return true;
    if (protectedNames && protectedNames.has(proxy.name)) return true;
    const multipliers = getExplicitProxyMultipliers(proxy.name);
    const shouldRemove = multipliers.some(
      (multiplier) => (filterHigh && multiplier >= 2) || (filterLow && multiplier <= 0.5)
    );
    if (shouldRemove) removedProxyNames.add(proxy.name);
    return !shouldRemove;
  });

  if (removedProxyNames.size === 0) return removedProxyNames;
  const firstRemainingProxyName = result.proxies
    .map((proxy) => proxy && proxy.name)
    .find((name) => typeof name === 'string' && name.length > 0);
  if (!Array.isArray(result['proxy-groups'])) return removedProxyNames;

  result['proxy-groups'].forEach((group) => {
    if (!group || typeof group !== 'object') return;
    if (Array.isArray(group.proxies)) {
      group.proxies = group.proxies.filter((name) => !removedProxyNames.has(name));
    }
    if (removedProxyNames.has(group['default-selected'])) {
      if (firstRemainingProxyName) {
        group['default-selected'] = firstRemainingProxyName;
      } else {
        delete group['default-selected'];
      }
    }
  });

  return removedProxyNames;
}

const FREE_NODE_FILTER_REGEX = /免费|体验|试用|公益|白嫖|0元|\bfree\b/iu;

function applyFreeNodeFilter(result, protectedNames) {
  const removedProxyNames = new Set();
  if (SWITCHES['降权或剔除免费'] !== true) return removedProxyNames;
  if (!Array.isArray(result.proxies)) return removedProxyNames;

  result.proxies = result.proxies.filter((proxy) => {
    if (!proxy || typeof proxy !== 'object' || typeof proxy.name !== 'string') return true;
    if (protectedNames && protectedNames.has(proxy.name)) return true;
    const shouldRemove = FREE_NODE_FILTER_REGEX.test(normalizeNameForJsMatching(proxy.name));
    if (shouldRemove) removedProxyNames.add(proxy.name);
    return !shouldRemove;
  });

  if (removedProxyNames.size === 0) return removedProxyNames;
  const firstRemainingProxyName = result.proxies
    .map((proxy) => proxy && proxy.name)
    .find((name) => typeof name === 'string' && name.length > 0);
  if (!Array.isArray(result['proxy-groups'])) return removedProxyNames;

  result['proxy-groups'].forEach((group) => {
    if (!group || typeof group !== 'object') return;
    if (Array.isArray(group.proxies)) {
      group.proxies = group.proxies.filter((name) => !removedProxyNames.has(name));
    }
    if (removedProxyNames.has(group['default-selected'])) {
      if (firstRemainingProxyName) {
        group['default-selected'] = firstRemainingProxyName;
      } else {
        delete group['default-selected'];
      }
    }
  });

  return removedProxyNames;
}

const COUNTRY_REGION_PRIORITY_NAMES = new Set([
  '🇨🇳🇭🇰 香港',
  '🇨🇳🇹🇼 台湾',
  '🇨🇳🇲🇴 澳门',
  '🇺🇸 美国',
  '🇸🇬 新加坡',
  '🇯🇵 日本',
]);
const OTHER_COUNTRY_REGION_NAME = '🌐 其他国家/地区';
const COUNTRY_REGION_EXCLUDED_TARGET_GROUPS = new Set([
  '🌍 PROXY',
  '👉 手动选择',
  '♻️ 自动选择',
]);
const COUNTRY_REGION_INJECTION_ANCHOR_NAMES = new Set([
  'DIRECT',
]);
const COUNTRY_REGION_CHILD_GROUP_TYPES = [
  { suffix: '自动选择', type: 'url-test' },
  { suffix: '自动回退', type: 'fallback' },
];

function countryRegionChildGroupName(parentName, suffix) {
  return parentName + ' · ' + suffix;
}

const COUNTRY_REGION_PARENT_ICON =
  'https://gh-proxy.com/https://raw.githubusercontent.com/XVSVTsama/XVSVT-Clash-Config/main/assets/icons/upstream-Qure-Style-SVG-Global.svg';

function buildCountryRegionProxyGroups(originalProxies) {
  const candidates = filterModuleCandidateProxies(originalProxies);
  const templateAutoGroup = (TEMPLATE['proxy-groups'] || []).find(
    (group) => group && group.name === '♻️ 自动选择'
  ) || {};
  const urlTestSettings = {};
  ['url', 'interval', 'tolerance', 'lazy', 'max-failed-times'].forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(templateAutoGroup, key)) {
      urlTestSettings[key] = templateAutoGroup[key];
    }
  });

  const healthCheckSettings = {
    url: urlTestSettings.url || 'https://g.cn/generate_204',
    interval: urlTestSettings.interval || 300,
    lazy: urlTestSettings.lazy === undefined ? true : urlTestSettings.lazy,
  };
  if (urlTestSettings['max-failed-times'] !== undefined) {
    healthCheckSettings['max-failed-times'] = urlTestSettings['max-failed-times'];
  }
  const parentGroups = [];
  const childGroups = [];
  const regionMembershipByProxy = new Map();
  const otherRegionProxies = new Set();

  candidates.forEach((proxy) => {
    const matchedRegions = matchCountryRegionDefinitionsForJs(proxy.name);
    let selectedRegions = matchedRegions;

    if (matchedRegions.length === 0) {
      otherRegionProxies.add(proxy);
      selectedRegions = [];
    }

    if (
      selectedRegions.length === 2 &&
      selectedRegions.some((definition) => COUNTRY_REGION_PRIORITY_NAMES.has(definition.name)) &&
      selectedRegions.some((definition) => !COUNTRY_REGION_PRIORITY_NAMES.has(definition.name))
    ) {
      selectedRegions = selectedRegions.filter((definition) =>
        COUNTRY_REGION_PRIORITY_NAMES.has(definition.name)
      );
    }

    if (selectedRegions.length >= 3) {
      otherRegionProxies.add(proxy);
      selectedRegions = [];
    }

    regionMembershipByProxy.set(proxy, selectedRegions);
  });

  COUNTRY_REGION_DEFINITIONS.forEach((definition) => {
    if (COUNTRY_REGION_PRIORITY_NAMES.has(definition.name)) return;
    const regionProxies = candidates.filter((proxy) =>
      regionMembershipByProxy.get(proxy).includes(definition)
    );
    const distinctNodeNames = new Set(regionProxies.map((proxy) => proxy.name));
    if (distinctNodeNames.size !== 1) return;
    regionProxies.forEach((proxy) => {
      regionMembershipByProxy.set(
        proxy,
        regionMembershipByProxy.get(proxy).filter((region) => region !== definition)
      );
      otherRegionProxies.add(proxy);
    });
  });

  COUNTRY_REGION_DEFINITIONS.forEach((definition) => {
    const regionProxies = candidates.filter((proxy) =>
      regionMembershipByProxy.get(proxy).includes(definition)
    );
    if (regionProxies.length === 0) return;
    const nodeNames = Array.from(new Set(regionProxies.map((proxy) => proxy.name)));

    const hasTwoToThreeNodes = nodeNames.length >= 2 && nodeNames.length <= 3;
    const hasPrioritySingleton = nodeNames.length === 1 && COUNTRY_REGION_PRIORITY_NAMES.has(definition.name);
    const children = nodeNames.length > 3
      ? COUNTRY_REGION_CHILD_GROUP_TYPES.map((childDefinition) => {
        const child = {
          name: countryRegionChildGroupName(definition.name, childDefinition.suffix),
          type: childDefinition.type,
          proxies: nodeNames.slice(),
          hidden: true,
        };
        if (childDefinition.type === 'url-test') {
          Object.assign(child, urlTestSettings);
        } else if (childDefinition.type === 'fallback') {
          Object.assign(child, healthCheckSettings);
          if (childDefinition.type === 'fallback') {
            child.lazy = false;
          }
        }
        return child;
      })
      : [];
    parentGroups.push({
      name: definition.name,
      type: 'select',
      icon: COUNTRY_REGION_PARENT_ICON,
      proxies: children.length > 0
        ? children.map((child) => child.name).concat(['DIRECT', 'REJECT'], nodeNames)
        : hasTwoToThreeNodes || hasPrioritySingleton
          ? nodeNames.concat(['DIRECT', 'REJECT'])
          : ['DIRECT', 'REJECT', ...nodeNames],
    });
    childGroups.push(...children);
  });

  const otherProxies = candidates.filter((proxy) => otherRegionProxies.has(proxy));
  const otherNodeNames = Array.from(new Set(otherProxies.map((proxy) => proxy.name)));
  if (otherNodeNames.length > 0) {
    parentGroups.push({
      name: OTHER_COUNTRY_REGION_NAME,
      type: 'select',
      icon: COUNTRY_REGION_PARENT_ICON,
      'default-selected': otherNodeNames[0],
      proxies: ['DIRECT', 'REJECT', ...otherNodeNames],
    });
  }

  return { parentGroups, childGroups };
}

function appendCountryRegionParentsToTargets(proxyGroups, parentGroups, rules) {
  if (!Array.isArray(proxyGroups) || parentGroups.length === 0) return;

  const routedGroupNames = new Set();
  (Array.isArray(rules) ? rules : []).forEach((rule) => {
    const targetIndex = getRuleProxyTargetIndex(rule);
    if (targetIndex < 0) return;
    routedGroupNames.add(rule.split(',')[targetIndex].trim());
  });

  const existingGroupNames = new Set(
    proxyGroups.filter((group) => group && typeof group.name === 'string').map((group) => group.name)
  );
  const parentNames = parentGroups.map((group) => group.name);

  proxyGroups.forEach((group) => {

    if (
      !group ||
      group.type !== 'select' ||
      group.hidden === true ||
      (group['include-all'] !== true && group['include-all-proxies'] !== true) ||
      COUNTRY_REGION_EXCLUDED_TARGET_GROUPS.has(group.name) ||
      !routedGroupNames.has(group.name)
    ) return;
    if (!Array.isArray(group.proxies)) group.proxies = [];
    const additions = parentNames.filter((name) => !group.proxies.includes(name));
    if (additions.length === 0) return;
    let lastNestedGroupIndex = -1;
    group.proxies.forEach((name, index) => {
      if (existingGroupNames.has(name) || COUNTRY_REGION_INJECTION_ANCHOR_NAMES.has(name)) lastNestedGroupIndex = index;
    });
    if (lastNestedGroupIndex >= 0) {
      group.proxies.splice(lastNestedGroupIndex + 1, 0, ...additions);
    } else {
      group.proxies.push(...additions);
    }
  });
}

function applyCountryRegionGrouping(result, originalProxies) {
  if (SWITCHES['国家/地区分组'] !== true) return;
  const { parentGroups, childGroups } = buildCountryRegionProxyGroups(originalProxies);
  if (parentGroups.length === 0) return;
  const proxyGroups = Array.isArray(result['proxy-groups']) ? result['proxy-groups'] : [];
  appendCountryRegionParentsToTargets(proxyGroups, parentGroups, result.rules);

  const fcmIndex = proxyGroups.findIndex((group) => group && group.name === 'FCM');
  if (fcmIndex >= 0) {
    proxyGroups.splice(fcmIndex, 0, ...parentGroups);

    let insertAt = proxyGroups.findIndex((group) => group && group.name === 'FCM') + 1;
    while (insertAt < proxyGroups.length && proxyGroups[insertAt] && proxyGroups[insertAt].hidden === true) {
      insertAt += 1;
    }
    proxyGroups.splice(insertAt, 0, ...childGroups);
  } else {
    proxyGroups.push(...parentGroups, ...childGroups);
  }
  result['proxy-groups'] = proxyGroups;
}

const ENTRY_RESOLUTION_EXCLUDE_FILTER = '^(?:电信|联通|移动|云厂)节点-[0-9]{2,}$';


function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}
function getRuleProxyTargetIndex(rule) {
  if (typeof rule !== 'string' || /^\s*SUB-RULE\s*,/i.test(rule)) return -1;
  const fields = rule.split(',');
  const lastField = fields[fields.length - 1].trim();
  return lastField.toLowerCase() === 'no-resolve'
    ? fields.length - 2
    : fields.length - 1;
}
function ruleTargetsProxyGroup(rule, groupName) {
  const targetIndex = getRuleProxyTargetIndex(rule);
  const fields = typeof rule === 'string' ? rule.split(',') : [];
  return targetIndex >= 0 && fields[targetIndex].trim() === groupName;
}
function replaceRuleProxyGroup(rule, groupName, replacement) {
  const fields = typeof rule === 'string' ? rule.split(',') : [];
  const targetIndex = getRuleProxyTargetIndex(rule);
  if (targetIndex < 0 || fields[targetIndex].trim() !== groupName) return rule;
  fields[targetIndex] = replacement;
  return fields.join(',');
}
function removeDisabledDnsNameserverPolicies(dns, disabledGroupNames) {
  const policy = dns && dns['nameserver-policy'];
  if (!policy || typeof policy !== 'object' || Array.isArray(policy)) return;

  const managedDisabledGroups = new Set(
    Array.from(disabledGroupNames).filter((name) =>
      REMOVE_ROUTING_RULES_FOR_DISABLED_GROUPS.has(name)
    )
  );
  if (managedDisabledGroups.size === 0) return;
  Object.keys(policy).forEach((rule) => {
    const original = policy[rule];
    const nameservers = Array.isArray(original) ? original : [original];
    const retained = nameservers.filter((nameserver) => {
      if (typeof nameserver !== 'string') return true;
      const groupIndex = nameserver.lastIndexOf('#');
      if (groupIndex < 0) return true;
      return !managedDisabledGroups.has(nameserver.slice(groupIndex + 1).trim());
    });
    if (retained.length === 0) {
      delete policy[rule];
    } else {
      policy[rule] = Array.isArray(original) ? retained : retained[0];
    }
  });
}
function removeQuicNameserverPolicies(dns) {
  const policy = dns && dns['nameserver-policy'];
  if (!policy || typeof policy !== 'object' || Array.isArray(policy)) return;
  QUIC_REMOVED_NAMESERVER_POLICY_KEYS.forEach((key) => {
    delete policy[key];
  });
}
function collectRuleProviderReferences(value, references = new Set()) {
  if (typeof value === 'string') {
    for (const match of value.matchAll(/\bRULE-SET\s*,\s*([^,\s)]+)/gi)) {
      references.add(match[1]);
    }
    for (const match of value.matchAll(/\brule-set:([^\s"'`]+)/gi)) {
      match[1].replace(/[\])}.,;]+$/, '').split(',').forEach((name) => {
        if (name) references.add(name);
      });
    }
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectRuleProviderReferences(item, references));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      if (key === 'rule-providers') return;
      if (key === 'bypass-rule-set' && Array.isArray(item)) {
        item.forEach((name) => {
          if (typeof name === 'string' && name) references.add(name);
        });
        return;
      }
      collectRuleProviderReferences(key, references);
      collectRuleProviderReferences(item, references);
    });
  }
  return references;
}
function removeUnusedRuleProviders(result) {
  const providers = result && result['rule-providers'];
  if (!providers || typeof providers !== 'object' || Array.isArray(providers)) return;
  const referencedProviders = collectRuleProviderReferences(result);
  Object.keys(providers).forEach((name) => {
    if (!referencedProviders.has(name)) delete providers[name];
  });
}

const CN_ENCRYPTED_DNS = new Set([
  'tls://223.5.5.5',
  'https://1.12.12.12/dns-query',
  'https://dns.alidns.com/dns-query',
  'https://doh.pub/dns-query',
  'https://doh.360.cn/dns-query',
]);


function splitDnsEntry(entry) {
  let rest = entry;
  let prefix = '';
  if (/^tcp:\/\//i.test(rest)) {
    prefix = 'tcp://';
    rest = rest.slice(prefix.length);
  }
  const cut = rest.search(/[#?]/);
  return {
    prefix: prefix,
    address: cut === -1 ? rest : rest.slice(0, cut),
    tail: cut === -1 ? '' : rest.slice(cut),
  };
}

function rewriteCnEncryptedDns(servers) {
  if (!Array.isArray(servers)) return servers;
  const kept = [];
  let replaced = false;
  for (const server of servers) {
    if (typeof server !== 'string') {
      kept.push(server);
      continue;
    }
    const { address, tail } = splitDnsEntry(server);
    if (CN_ENCRYPTED_DNS.has(address)) {
      if (!replaced) {
        kept.push(tail ? 'system' + tail : 'system');
        replaced = true;
      }
      continue;
    }
    kept.push(server);
  }
  return kept.length > 0 ? kept : ['system'];
}

function applyDnsSwitch(result) {
  if (SWITCHES['国内DNS改用系统'] !== true) return;
  const dns = result && result.dns;
  if (!dns || typeof dns !== 'object') return;
  ['default-nameserver', 'direct-nameserver', 'proxy-server-nameserver'].forEach((key) => {
    if (Array.isArray(dns[key])) dns[key] = rewriteCnEncryptedDns(dns[key]);
  });
  const policy = dns['nameserver-policy'];
  if (policy && typeof policy === 'object') {
    Object.keys(policy).forEach((key) => {
      policy[key] = rewriteCnEncryptedDns(policy[key]);
    });
  }
}

function buildSmartPolicyPriority(result, protectedNames) {
  const criteria = [
    {
      enabled: SWITCHES['降权或剔除≥2x'] === true,
      test: (name) => getExplicitProxyMultipliers(name).some((multiplier) => multiplier >= 2),
    },
    {
      enabled: SWITCHES['降权或剔除≤0.5x'] === true,
      test: (name) => getExplicitProxyMultipliers(name).some((multiplier) => multiplier <= 0.5),
    },
    {
      enabled: SWITCHES['降权或剔除免费'] === true,
      test: (name) => FREE_NODE_FILTER_REGEX.test(normalizeNameForJsMatching(name)),
    },
  ];
  if (!criteria.some((criterion) => criterion.enabled)) return '';
  if (!Array.isArray(result.proxies)) return '';
  const downgradeNames = [];
  const upgradeNames = [];
  result.proxies.forEach((proxy) => {
    if (!proxy || typeof proxy !== 'object' || typeof proxy.name !== 'string') return;
    if (protectedNames && protectedNames.has(proxy.name)) return;
    if (proxy.name.includes(';')) return;
    let hitsEnabled = false;
    let hitsDisabled = false;
    criteria.forEach((criterion) => {
      if (!criterion.test(proxy.name)) return;
      if (criterion.enabled) {
        hitsEnabled = true;
      } else {
        hitsDisabled = true;
      }
    });
    if (hitsEnabled) {
      downgradeNames.push(proxy.name);
    } else if (hitsDisabled) {
      upgradeNames.push(proxy.name);
    }
  });
  const encodePattern = (names) => {
    const regex = '^(?:' + names.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')$';
    return regex.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
  };
  const parts = [];
  if (downgradeNames.length > 0) parts.push(encodePattern(downgradeNames) + ':0.5');
  if (upgradeNames.length > 0) parts.push(encodePattern(upgradeNames) + ':1.5');
  return parts.join(';');
}

function applySmartGroupConversion(result, policyPriority) {
  if (!result || typeof result !== 'object') return;
  const smartEnabled = SWITCHES['自动选择改用Smart'] === true;
  result['lgbm-auto-update'] = smartEnabled;
  if (!smartEnabled) delete result['geox-url'];
  if (!Array.isArray(result['proxy-groups'])) return;
  result['proxy-groups'].forEach((group) => {
    if (!group) return;
    if (smartEnabled) {
      if (group.type !== 'url-test' && group.type !== 'smart') return;
      group.type = 'smart';
      group['prefer-asn'] = true;
      group.uselightgbm = true;
      group.collectdata = true;
      group['sample-rate'] = 0.8;
      if (SWITCHES['IPv6优先'] === true) group['prefer-ipv6'] = true;
      else delete group['prefer-ipv6'];
      if (SWITCHES['试开启节点UDP'] === true) group['prefer-udp'] = true;
      else delete group['prefer-udp'];
      if (policyPriority) group['policy-priority'] = policyPriority;
      else delete group['policy-priority'];
    } else {
      if (group.type !== 'smart') return;
      group.type = 'url-test';
      delete group['prefer-asn'];
      delete group.uselightgbm;
      delete group.collectdata;
      delete group['sample-rate'];
      delete group['prefer-ipv6'];
      delete group['prefer-udp'];
      delete group['policy-priority'];
    }
  });
}

function main(config, profileName) {
  config = config || {};

  const originalProxies = (Array.isArray(config.proxies) ? config.proxies : []).slice();

  applyNodeFieldOverrides(originalProxies);

  const originalProxyProviders =
    config['proxy-providers'] && typeof config['proxy-providers'] === 'object'
      ? config['proxy-providers']
      : null;

  const result = deepClone(TEMPLATE);
  if (SWITCHES['禁用端口入站'] === true) {
    delete result.port;
    delete result['socks-port'];
    delete result['mixed-port'];
    delete result.authentication;
    delete result['skip-auth-prefixes'];
  }

  const keepIPv6 = SWITCHES['IPv6优先'] === true;
  result.ipv6 = keepIPv6;
  if (result.dns) {
    result.dns.ipv6 = keepIPv6;
    if (!keepIPv6) {
      delete result.dns['fake-ip-range6'];
    }
  }
  if (Array.isArray(result.listeners)) {
    result.listeners.forEach((listener) => {
      if (!listener || listener.type !== 'ebpf') return;
      ['local'].forEach((role) => {
        if (listener[role] && typeof listener[role] === 'object') {
          listener[role].ipv6 = keepIPv6;
        }
      });
    });
  }


  result.proxies = originalProxies.slice();
  if (originalProxyProviders) {

    result['proxy-providers'] = deepClone(originalProxyProviders);
    applyProviderOverrides(result);
  }

  const firstProxyName = originalProxies
    .map((proxy) => proxy && proxy.name)
    .find((name) => typeof name === 'string' && name.length > 0);
  if (firstProxyName) {
    const defaultSelectedGroups = new Set(['👉 手动选择', '📲 Telegram']);
    (result['proxy-groups'] || []).forEach((group) => {
      if (group && defaultSelectedGroups.has(group.name)) {
        group['default-selected'] = firstProxyName;
      }
    });
  }

  const disabledGroupNames = new Set();
  const activeGroupNames = new Set();

  (result['proxy-groups'] || []).forEach(group => {
    if (group && group.name) {

      const optionName = group.name;

      if (SWITCHES[optionName] === false) {
        disabledGroupNames.add(group.name);
      } else {
        activeGroupNames.add(group.name);
      }
    }
  });

  result['proxy-groups'] = (result['proxy-groups'] || []).filter(
    group => group && group.name && !disabledGroupNames.has(group.name)
  );

  const fallbackTarget = activeGroupNames.has('🌍 PROXY') ? '🌍 PROXY' : 'DIRECT';

  result['proxy-groups'].forEach(group => {
    if (disabledGroupNames.has(group['default-selected'])) {
      delete group['default-selected'];
    }
    if (Array.isArray(group.proxies)) {
      group.proxies = group.proxies.filter(p => !disabledGroupNames.has(p));

      if (group.proxies.length === 0) {
        group.proxies = [fallbackTarget];
      }
    }
  });

  result['proxy-groups'].forEach((group) => {
    if (!group || group.name !== 'FCM') return;
    group.proxies = ['DIRECT'];
  });

  if (Array.isArray(result.rules)) {
    const routeRemovalGroupNames = new Set(
      Array.from(disabledGroupNames).filter((name) => REMOVE_ROUTING_RULES_FOR_DISABLED_GROUPS.has(name))
    );
    result.rules = result.rules.filter((rule) =>
      !Array.from(routeRemovalGroupNames).some((name) => ruleTargetsProxyGroup(rule, name))
    );
    result.rules = result.rules.map(rule => {
      let updatedRule = rule;
      disabledGroupNames.forEach(disabledName => {
        updatedRule = replaceRuleProxyGroup(updatedRule, disabledName, fallbackTarget);
      });
      return updatedRule;
    });
  }

  removeDisabledDnsNameserverPolicies(result.dns, disabledGroupNames);

  const WEBRTC_DST_PORT = 'DST-PORT,3478-3479/5349-5350/19302-19309';
  const isWebRtcBlockingRule = (rule) =>
    typeof rule === 'string' &&
    rule.includes('NETWORK,UDP') &&
    rule.includes(WEBRTC_DST_PORT);
  if (SWITCHES['QUIC阻断'] === true && Array.isArray(result.rules)) {
    result.rules = result.rules.map((rule) =>
      isWebRtcBlockingRule(rule) ? rule.replace(WEBRTC_DST_PORT, `${WEBRTC_DST_PORT}/443`) : rule
    );
  }

  if (SWITCHES['QUIC阻断'] === true) {
    removeQuicNameserverPolicies(result.dns);
    if (result.dns) {
      result.dns['prefer-h3'] = false;
    }
  }


  const dialerProtectedProxyNames = collectDialerProxyProtectedNames(result.proxies);
  const removedProxyNames = new Set();
  let smartPolicyPriority = '';
  if (SWITCHES['自动选择改用Smart'] === true) {
    smartPolicyPriority = buildSmartPolicyPriority(result, dialerProtectedProxyNames);
  } else {
    applyProxyMultiplierFilters(result, dialerProtectedProxyNames)
      .forEach((name) => removedProxyNames.add(name));

    applyFreeNodeFilter(result, dialerProtectedProxyNames).forEach((name) => removedProxyNames.add(name));
  }

  applyCountryRegionGrouping(
    result,
    originalProxies.filter((proxy) => !(proxy && removedProxyNames.has(proxy.name)))
  );


  applySkkAdBlock(result);

  removeUnusedRuleProviders(result);


  
  applyDnsSwitch(result);

  applySmartGroupConversion(result, smartPolicyPriority);

  return result;
}
