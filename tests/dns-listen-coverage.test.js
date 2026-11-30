const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const SCRIPTS = ["script_override.js", "script_override_lite.js"];

function loadScript(relativePath) {
  const source = fs.readFileSync(path.join(ROOT, relativePath), "utf8");
  const context = vm.createContext({ console });
  vm.runInContext(
    source + `
;globalThis.__dnsListenTestApi = {
  getDnsListenCoverage:
    typeof getDnsListenCoverage === "function"
      ? getDnsListenCoverage
      : () => "missing",
  hasDnsListenLoop
};`,
    context,
    { filename: relativePath }
  );
  return context.__dnsListenTestApi;
}

for (const script of SCRIPTS) {
  const api = loadScript(script);

  test(`${script}: exact IPv4 endpoint is covered`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "127.0.0.1:7874",
        "udp://127.0.0.1:7874"
      ),
      "covered"
    );
  });

  test(`${script}: IPv4 wildcard covers IPv4 loopback`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "0.0.0.0:7874",
        "udp://127.0.0.1:7874"
      ),
      "covered"
    );
  });

  test(`${script}: IPv6 wildcard covers IPv6 loopback`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "[::]:7874",
        "udp://[::1]:7874"
      ),
      "covered"
    );
  });

  test(`${script}: same hostname is not treated as proven coverage`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "localhost:7874",
        "udp://localhost:7874"
      ),
      "unknown"
    );
  });

  test(`${script}: wildcard and non-loopback literal is unknown`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "0.0.0.0:7874",
        "udp://192.168.1.20:7874"
      ),
      "unknown"
    );
  });

  test(`${script}: cross-family wildcard is unknown`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "[::]:7874",
        "udp://127.0.0.1:7874"
      ),
      "unknown"
    );
  });

  test(`${script}: different ports are not covered`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "0.0.0.0:7874",
        "udp://127.0.0.1:7875"
      ),
      "not-covered"
    );
  });

  test(`${script}: non-listen DNS protocol is not covered`, () => {
    assert.equal(
      api.getDnsListenCoverage(
        "127.0.0.1:7874",
        "https://127.0.0.1:7874/dns-query"
      ),
      "not-covered"
    );
  });

  test(`${script}: hosts loop accepts IPv4 wildcard coverage`, () => {
    assert.equal(
      api.hasDnsListenLoop({
        listen: "0.0.0.0:7874",
        "proxy-server-nameserver": ["udp://127.0.0.1:7874"]
      }),
      true
    );
  });

  test(`${script}: hosts loop rejects unknown hostname coverage`, () => {
    assert.equal(
      api.hasDnsListenLoop({
        listen: "localhost:7874",
        "proxy-server-nameserver": ["udp://localhost:7874"]
      }),
      false
    );
  });
}
