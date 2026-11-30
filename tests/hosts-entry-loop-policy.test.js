const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const SCRIPTS = ["script_override.js", "script_override_lite.js"];

function loadMain(relativePath) {
  const source = fs.readFileSync(path.join(ROOT, relativePath), "utf8");
  const context = vm.createContext({ console });
  vm.runInContext(
    source + "\n;globalThis.__hostsEntryTestMain = main;",
    context,
    { filename: relativePath }
  );
  return context.__hostsEntryTestMain;
}

function makeProxy(server, name = "TEST") {
  return {
    name,
    type: "ss",
    server,
    port: 443,
    cipher: "aes-128-gcm",
    password: "test-only",
    udp: true
  };
}

function makeConfig({
  listen = "127.0.0.1:7874",
  useHosts = true,
  proxyServerNameserver = ["https://223.5.5.5/dns-query"],
  proxyServerNameserverPolicy = {
    "fake.example": "udp://127.0.0.1:7874"
  },
  hosts = { "fake.example": "real.example" },
  proxyServer = "fake.example",
  proxies = [makeProxy(proxyServer)]
} = {}) {
  return {
    dns: {
      enable: true,
      "use-hosts": useHosts,
      listen,
      nameserver: ["https://223.5.5.5/dns-query"],
      "proxy-server-nameserver": proxyServerNameserver,
      "proxy-server-nameserver-policy": proxyServerNameserverPolicy
    },
    hosts,
    proxies
  };
}

for (const script of SCRIPTS) {
  const main = loadMain(script);

  test(`${script}: hosts entry loop policy is removed after domain mapping`, () => {
    const result = main(makeConfig(), "config.yaml");

    assert.equal(result.proxies[0].server, "real.example");
    assert.equal(
      Object.hasOwn(result.dns, "proxy-server-nameserver-policy"),
      false
    );
  });

  test(`${script}: wildcard listener supports hosts entry loop normalization`, () => {
    const result = main(
      makeConfig({ listen: "0.0.0.0:7874" }),
      "config.yaml"
    );

    assert.equal(result.proxies[0].server, "real.example");
    assert.equal(
      Object.hasOwn(result.dns, "proxy-server-nameserver-policy"),
      false
    );
  });

  test(`${script}: hosts entry loop policy is removed for IP target`, () => {
    const result = main(
      makeConfig({
        hosts: { "fake.example": "203.0.113.10" }
      }),
      "config.yaml"
    );

    assert.equal(result.proxies[0].server, "203.0.113.10");
    assert.equal(
      Object.hasOwn(result.dns, "proxy-server-nameserver-policy"),
      false
    );
  });

  test(`${script}: policy without a matching hosts entry is retained`, () => {
    const result = main(
      makeConfig({
        hosts: { "unrelated.example": "other.example" }
      }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.equal(result.proxies[0].server, "fake.example");
    assert.equal(policy["fake.example"], "udp://127.0.0.1:7874");
  });

  test(`${script}: unrelated private proxy policy is retained`, () => {
    const result = main(
      makeConfig({
        proxyServerNameserverPolicy: {
          "fake.example": "udp://127.0.0.1:7874",
          "other.example": "https://private-dns.example/dns-query"
        },
        proxies: [
          makeProxy("fake.example", "MAPPED"),
          makeProxy("other.example", "PRIVATE")
        ]
      }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.equal(result.proxies[0].server, "real.example");
    assert.equal(policy["other.example"], "https://private-dns.example/dns-query");
    assert.equal(Object.hasOwn(policy, "fake.example"), false);
    assert.equal(Object.hasOwn(policy, "real.example"), false);
  });

  test(`${script}: mixed loop and private resolver is not normalized`, () => {
    const result = main(
      makeConfig({
        proxyServerNameserverPolicy: {
          "fake.example": [
            "udp://127.0.0.1:7874",
            "https://private-dns.example/dns-query"
          ]
        }
      }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.ok(policy);
    assert.deepEqual(policy["real.example"], [
      "udp://127.0.0.1:7874",
      "https://private-dns.example/dns-query"
    ]);
  });

  test(`${script}: mismatched policy port is retained`, () => {
    const result = main(
      makeConfig({
        proxyServerNameserverPolicy: {
          "fake.example": "udp://127.0.0.1:7875"
        }
      }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.equal(result.proxies[0].server, "fake.example");
    assert.equal(policy["fake.example"], "udp://127.0.0.1:7875");
  });

  test(`${script}: use-hosts false keeps policy and node domain`, () => {
    const result = main(
      makeConfig({ useHosts: false }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.equal(result.proxies[0].server, "fake.example");
    assert.equal(policy["fake.example"], "udp://127.0.0.1:7874");
  });

  test(`${script}: cyclic hosts mapping is not normalized`, () => {
    const result = main(
      makeConfig({
        hosts: {
          "fake.example": "real.example",
          "real.example": "fake.example"
        }
      }),
      "config.yaml"
    );

    const policy = result.dns["proxy-server-nameserver-policy"];
    assert.equal(result.proxies[0].server, "fake.example");
    assert.equal(policy["fake.example"], "udp://127.0.0.1:7874");
  });

  test(`${script}: empty output policy omits the field entirely`, () => {
    const result = main(
      makeConfig({
        proxyServerNameserverPolicy: {}
      }),
      "config.yaml"
    );

    assert.equal(
      Object.hasOwn(result.dns, "proxy-server-nameserver-policy"),
      false
    );
  });
}
