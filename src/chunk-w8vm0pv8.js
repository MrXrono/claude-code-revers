// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { S_, nAa, oAa, ltn } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { BJl } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { ove } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import {
  access as A,
  mkdir as N,
  readFile as F,
  stat as S,
  unlink as _,
  writeFile as j,
} from "fs/promises";
import { homedir as T } from "os";
import { join as l } from "path";
var a = "com.anthropic.claude-daemon",
  i = { useCwd: !1, useToolMemoryCgroup: !1 };
async function cxt() {
  let e = s.XDG_RUNTIME_DIR || `/run/user/${process.getuid()}`;
  try {
    return (await S(l(e, "systemd"))).isDirectory();
  } catch {
    return !1;
  }
}
function Rfs() {
  if (!rg()) return process.argv[1];
  return l(ove(), "claude");
}
function k(e) {
  return e.replace(/[\r\n]/g, " ").replaceAll("%", "%%");
}
function P(e) {
  return k(e).replaceAll("\\", "\\\\").replaceAll('"', '\\"');
}
function D(e) {
  return /^;?$|[\s'"\\]/.test(e) ? `"${P(e)}"` : P(e);
}
function w(e) {
  return D(e.replaceAll("$", () => "$$"));
}
function U_o(e) {
  let t = S_()[0] ?? Rfs();
  if (/["'\\\p{Cc}]/u.test(t))
    return `systemd cannot run a program from a path with a quote, apostrophe, backslash or control character: ${y(t)}. The daemon still runs on demand when a client connects.`;
  if (e.endsWith("\\"))
    return `systemd cannot log to a path ending in a backslash: ${y(e)}. Run \`claude daemon install --log-file\` with a path that doesn't end in one.`;
  return;
}
function g() {
  let e = s.XDG_CONFIG_HOME || l(T(), ".config");
  return l(e, "systemd", "user", `${a}.service`);
}
async function yQa() {
  return S(g()).then(
    () => !0,
    () => !1,
  );
}
async function B_o(e) {
  let { jsonPath: t, logPath: r } = e,
    n = await ltn();
  if (n)
    return {
      ok: !1,
      error: `${n} \u2014 refusing to install a service that would run unwrapped`,
      serviceId: a,
      servicePath: "",
    };
  let u = [...S_(), Rfs()],
    o = Xg(() => s.PATH) || "/usr/local/bin:/usr/bin:/bin",
    p = Object.entries({ PATH: o, ...BJl() });
  {
    let c = g(),
      f = `${a}.service`,
      h = U_o(r);
    if (h) return { ok: !1, error: h, serviceId: a, servicePath: "" };
    try {
      let v = s.XDG_CONFIG_HOME || l(T(), ".config");
      await N(l(v, "systemd", "user"), { recursive: !0 }),
        await j(
          c,
          `[Unit]
Description=Claude Daemon
After=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=10

[Service]
Type=simple
${p
  .map(([R, C]) => `Environment="${R}=${P(C)}"`)
  .join(`
`)}
ExecStart=${[D(u[0]), ...u.slice(1).map(w)].join(" ")} daemon --json-path ${w(t)} --log-file ${w(r)} --origin service
Restart=always
RestartSec=1
StandardOutput=append:${k(r)}
StandardError=append:${k(r)}

[Install]
WantedBy=default.target
`,
          "utf8",
        );
    } catch (v) {
      return { ok: !1, error: d(v), serviceId: a, servicePath: c };
    }
    await At("systemctl", ["--user", "daemon-reload"], i);
    let {
      code: E,
      stderr: m,
      error: I,
    } = await At("systemctl", ["--user", "enable", "--now", f], i);
    if (E !== 0)
      return { ok: !1, error: m || I || "systemctl enable failed", serviceId: a, servicePath: c };
    return (
      await At("systemctl", ["--user", "restart", f], i), { ok: !0, serviceId: a, servicePath: c }
    );
  }
  return {
    ok: !1,
    error: `service install not available on ${"linux"} \u2014 the daemon runs on demand instead`,
    serviceId: a,
    servicePath: "",
  };
}
async function I1n() {
  {
    let e = g(),
      t = `${a}.service`;
    await At("systemctl", ["--user", "disable", "--now", t], i);
    try {
      await _(e);
    } catch (r) {
      if (!q(r)) return { ok: !1, error: d(r) };
    }
    return (await At("systemctl", ["--user", "daemon-reload"], i), { ok: !0 });
  }
  return { ok: !1, error: "service uninstall not available on linux" };
}
async function _lr() {
  return x("start");
}
async function j_o() {
  return x("stop");
}
async function _Qa() {
  return x("restart");
}
async function x(e) {
  if (!1)
    switch (e) {
      case "start":
      case "stop":
      case "restart":
    }
  {
    let { code: t, stderr: r, error: n } = await At("systemctl", ["--user", e, `${a}.service`], i);
    if (t !== 0) return { ok: !1, error: r || n || `systemctl ${e} failed` };
    return { ok: !0 };
  }
  return {
    ok: !1,
    error: `service ${e} not available on ${"linux"} \u2014 the daemon runs on demand instead`,
  };
}
async function M() {
  let e = g();
  if (!e) return null;
  let t;
  try {
    let r = await S(e);
    if (!r.isFile() || r.size > 1048576) return null;
    t = await F(e, "utf8");
  } catch {
    return null;
  }
  return [...(t.match(/^ExecStart=(.*)$/m)?.[1]?.matchAll(/"((?:[^"\\]|\\.)*)"|(\S+)/g) ?? [])].map(
    (r) => r[1] ?? r[2],
  );
}
function b(e, t) {
  return e.replace(t === 0 ? /\\(.)|%%/g : /\\(.)|%%|\$\$/g, (r, n) => n ?? r[0]);
}
async function Slr() {
  let e = { execPathStale: !1, launcherPrefixDead: !1 },
    t = await M();
  if (!t) return e;
  let r = t.lastIndexOf("daemon"),
    n = r > 0 ? t[r - 1] : void 0;
  if (!n) return e;
  try {
    await A(b(n, r - 1));
  } catch {
    e.execPathStale = !0;
  }
  let u = t.slice(0, r - 1).map((o, p) => b(o, p));
  for (let o of oAa(u))
    if (!(await nAa(o))) {
      e.launcherPrefixDead = !0;
      break;
    }
  return e;
}
async function Dqe() {
  {
    let {
      code: e,
      stderr: t,
      error: r,
    } = await At("systemctl", ["--user", "status", `${a}.service`], i);
    if (r || t.includes("Failed to connect to bus")) return !1;
    return e === 0 || e === 3;
  }
  return !1;
}
export { cxt, Rfs, U_o, yQa, B_o, I1n, _lr, j_o, _Qa, Slr, Dqe };
