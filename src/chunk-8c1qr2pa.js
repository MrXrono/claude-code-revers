// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ZA, ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { o, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { mxi } from "/$bunfs/root/chunk-5pa7dvgf.js";
import { Nz } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var k = ["run", "download", "status", "doctor"],
  rzt = "SELF_HOSTED_AGENT_PROXY_KEY_FILE",
  mor = "SELF_HOSTED_AGENT_PROXY_API_URL",
  hor = "SELF_HOSTED_AGENT_PROXY_HEALTH_ADDR",
  Kas = "/etc/agent-proxy/agent-proxy-key",
  M = "https://api.anthropic.com";
class nft extends Error {}
var Y =
  /^(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})(-[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?$/;
function ldn(t) {
  return t !== void 0 && t.length <= 64 && Y.test(t) && Nz(t);
}
function D(t, e) {
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new nft(`${e} is not a URL`);
  }
  if (n.protocol !== "https:" && n.protocol !== "http:")
    throw new nft(`${e} must be an http or https URL`);
  if (
    n.username !== "" ||
    n.password !== "" ||
    (n.pathname !== "/" && n.pathname !== "") ||
    n.search !== "" ||
    n.hash !== ""
  )
    throw new nft(`${e} must be a scheme and a host, with no path`);
  return n.origin;
}
function O(t, e) {
  let n = t[e]?.trim();
  return n === "" ? void 0 : n;
}
function E(t, e, n) {
  let r = t[e + 1];
  if (r === void 0 || r.startsWith("-")) throw new nft(`${n} needs a value`);
  return r;
}
function G5a(t, e, n = Kas) {
  let r = [...t],
    s,
    i = r[0];
  if (i !== void 0 && !i.startsWith("-")) {
    let c = k.find((h) => h === i);
    if (c === void 0) throw new nft(`unknown subcommand ${i}`);
    (s = c), r.shift();
  }
  let a = !1,
    d = O(e, rzt),
    y,
    u = O(e, mor),
    p = mor;
  for (let c = 0; c < r.length; c++) {
    let h = L(r, c);
    switch (h) {
      case "-h":
      case "--help":
        a = !0;
        break;
      case "--key-file":
        (d = E(r, c, h)), (y = d), c++;
        break;
      case "--api-url":
        (u = E(r, c, h)), (p = h), c++;
        break;
      default:
        throw new nft(`unknown flag ${h}`);
    }
  }
  if (s === void 0 && !a && t.length > 0) throw new nft(`name a command: ${k.join(", ")}`);
  return {
    command: s,
    help: a,
    keyFile: d ?? n,
    ...(y === void 0 ? {} : { keyFileFlag: y }),
    apiUrl: u === void 0 ? void 0 : { value: u, name: p },
  };
}
function Vas(t) {
  return t.apiUrl === void 0 ? M : D(t.apiUrl.value, t.apiUrl.name);
}
import { createHash as U } from "crypto";
import { createReadStream as J, createWriteStream as Q } from "fs";
import { rm as tt } from "fs/promises";
import { Transform as et } from "stream";
import { pipeline as z } from "stream/promises";
import { randomUUID as G } from "crypto";
import { readFile as V } from "fs/promises";
import { isIP as A } from "net";
import { networkInterfaces as X } from "os";
var N = "/v1/code/agent-proxy/standalone",
  j = 2000,
  I = 300;
class Q_e extends Error {}
class Q$n extends Q_e {}
class m extends Q_e {}
class v extends Q$n {}
class g extends Q_e {}
class _mi extends Q_e {
  constructor() {
    super(
      "cannot open a tunnel through the proxy: HTTPS_PROXY or ALL_PROXY must be an http:// or https:// URL, and the CA and client-certificate files Claude Code is set to use must be readable",
    );
  }
}
class Z$n extends Q_e {
  host;
  constructor(t) {
    super(`cannot reach ${t}. Open egress to it`);
    this.host = t;
  }
}
async function z5a({ host: t, port: e }) {
  let n = await mxi(t, e, "/readyz", {
    method: "GET",
    headers: new Headers(),
    body: void 0,
    signal: AbortSignal.timeout(j),
  });
  return (await n.body?.cancel(), { status: n.status });
}
function R(t) {
  let e = t.replace(/[\x00-\x1f\x7f-\x9f]+/g, " ").trim();
  return e.length > I ? `${e.slice(0, I)}\u2026` : e;
}
function l(t, e) {
  let n = R(e);
  return n === "" ? t : `${t}: ${n}`;
}
function K(t) {
  try {
    return te(t);
  } catch {
    return;
  }
}
async function qas(t) {
  let e;
  try {
    e = await V(t, "utf8");
  } catch (r) {
    let s = b(r);
    throw new Q$n(
      s === "ENOENT"
        ? `no agent proxy key at ${t}. Issue one in claude.ai Admin settings \u2192 Cloud environments \u2192 your self-hosted environment \u2192 Configuration \u2192 Agent proxy keys, store it in that file (or point ${rzt} or --key-file at it), then run this again`
        : `cannot read the agent proxy key file ${t} (${s ?? "error"}). Run as a user that can read it`,
      { cause: r },
    );
  }
  let n = e.trim();
  if (n === "") throw new Q$n(`the agent proxy key file ${t} is empty`);
  if (!/^[\x20-\x7e]+$/.test(n))
    throw new Q$n(`the agent proxy key file ${t} holds bytes that cannot be a key`);
  return n;
}
var W = f(() => Fn({ token: o().min(1) }));
async function K5a({ apiOrigin: t, keyFile: e, key: n, api: r }) {
  let s = n ?? (await qas(e)),
    { status: i, body: a } = await r({
      origin: t,
      method: "POST",
      path: `${N}/token`,
      headers: {
        Authorization: `Bearer ${s}`,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: { proxy_id: G() },
    });
  if (i === 200) {
    let d = W().safeParse(K(a));
    if (!d.success) throw new Q_e("the API answered the key trade with no token");
    return d.data.token;
  }
  switch (i) {
    case 401:
      throw new v(
        l("the API refused the agent proxy key (expired or mistyped). Issue a new one", a),
      );
    case 403:
      throw new m(
        `${l("the API refused to trade the agent proxy key: the self-hosted agent proxy is not enabled for your organization, this machine is not at an address the environment allows, or the key was revoked or belongs to a deleted or different environment", a)}. If it is the key, issue a new one and replace the one in ${e}`,
      );
    case 429:
      throw new m(
        l(
          "the API rate-limited the key trade. The limit is shared with your running proxies, so try again in a few minutes",
          a,
        ),
      );
    default:
      throw new (i === 400 || i === 404 ? g : Q_e)(l(`the key trade failed with HTTP ${i}`, a));
  }
}
var q = new Set(["linux-x64", "linux-arm64"]);
function V5a({ apiOrigin: t, version: e, platform: n, file: r, cliVersion: s }) {
  if (!ldn(e)) throw new Q_e("the release names an unusable version");
  if (r === "agent-proxy-standalone" && !q.has(n))
    throw new Q_e("no agent proxy is published for this platform");
  let i = `${N}/release/beta/${e}`,
    a = new URL(r === "agent-proxy-standalone" ? `${i}/${n}/${r}` : `${i}/${r}`, t);
  if (ldn(s)) a.searchParams.set("cli_version", s);
  return a.toString();
}
function Smi(t) {
  let e = t === void 0 || t.trim() === "" ? ":8081" : t.trim(),
    n = e.lastIndexOf(":"),
    r = e.slice(0, n).replace(/^\[(.*)\]$/, "$1");
  return {
    host: r === "" || r === "0.0.0.0" ? "127.0.0.1" : r === "::" ? "::1" : r,
    port: Number(e.slice(n + 1)),
  };
}
function F(t) {
  let e = t.toLowerCase().replace(/%.*$/, "");
  if (A(e) === 4) return e;
  if (A(e) !== 6) return;
  let n = new URL(`http://[${e}]`).hostname.slice(1, -1),
    r = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(n);
  if (r === null) return n;
  let [, s = "", i = ""] = r,
    a = parseInt(s, 16),
    d = parseInt(i, 16);
  return [a >> 8, a & 255, d >> 8, d & 255].join(".");
}
function Z(t) {
  if (t.toLowerCase() === "localhost") return !0;
  let e = F(t);
  if (e === void 0) return !1;
  return (
    e === "::1" ||
    (A(e) === 4 && e.startsWith("127.")) ||
    Object.values(X())
      .flatMap((n) => n ?? [])
      .some((n) => F(n.address) === e)
  );
}
async function wmi(t, e) {
  if (!Number.isInteger(t.port) || t.port <= 0) return "not_running";
  if (!Z(t.host)) return "not_probed";
  try {
    let { status: n } = await e(t);
    return n === 200 ? "ready" : "not_ready";
  } catch {
    return "not_running";
  }
}
function bmi(t) {
  return t === "ready"
    ? "ready"
    : t === "not_ready"
      ? "running, not ready"
      : t === "not_probed"
        ? `not probed: the address in ${hor} is not localhost or an IP address of this machine`
        : "no answer from its health listener";
}
var nt = 60000,
  ot = 600000,
  gor = 30000;
class z6 extends Error {}
class w extends z6 {}
class B extends w {
  body;
  constructor(t, e) {
    super(l(t, e));
    this.body = e;
  }
}
class _ extends z6 {}
class P extends z6 {}
function q5a(t) {
  return t instanceof P;
}
class S extends z6 {}
function Y5a(t) {
  return t instanceof _ || t instanceof S || t instanceof g || t instanceof m;
}
var rt = new Set([
    "ENOSPC",
    "EDQUOT",
    "EROFS",
    "EACCES",
    "EPERM",
    "EIO",
    "ENOENT",
    "ENOTDIR",
    "EISDIR",
  ]),
  C = new Set([301, 302, 303, 307, 308]),
  st = 65536;
async function kmi(t) {
  let e = U("sha256");
  return (await z(J(t), e), e.digest("hex"));
}
function eUn(t) {
  if (!URL.canParse(t)) throw new z6("the release names a download link that is not a URL");
  return new URL(t).host;
}
function vmi(t) {
  let e = eUn(t);
  if (new URL(t).protocol !== "https:")
    throw new z6(`the release names a download link that is not https (${e})`);
  return zx(e) ? "first_party" : "external";
}
async function X5a(t, { signal: e }, n) {
  let r = eUn(t);
  try {
    let s = await ec.get(t, {
      responseType: "stream",
      signal: e,
      timeout: gor,
      validateStatus: () => !0,
      maxRedirects: 0,
      ...n,
    });
    return { status: s.status, data: s.data, location: Yas(s.headers.location) };
  } catch (s) {
    if (ZA(s) || e.aborted) throw new Z$n(r);
    throw new z6(`the download from ${r} failed`);
  }
}
function Yas(t) {
  return typeof t === "string" ? t : void 0;
}
function at(t) {
  t.abort();
}
async function it(t, e) {
  let n = [],
    r = 0;
  for await (let s of t) {
    let i = Buffer.isBuffer(s) ? s : Buffer.from(s);
    if ((n.push(i.subarray(0, e - r)), (r += i.length), r >= e)) break;
  }
  return (t.destroy(), Buffer.concat(n).toString("utf8"));
}
async function dt(t, e, n) {
  let r = await e(t.url, { signal: n, authorization: t.authorization });
  if (!C.has(r.status)) return { ...r, host: eUn(t.url), fromApi: !0 };
  r.data.destroy();
  let s = r.location;
  if (s === void 0 || !URL.canParse(s, t.url))
    throw new z6(`the download from ${eUn(t.url)} redirected nowhere`);
  let i = new URL(s, t.url);
  vmi(i.toString());
  let a = i.origin === new URL(t.url).origin,
    d = await e(i.toString(), { signal: n, authorization: a ? t.authorization : void 0 });
  if (C.has(d.status))
    throw (d.data.destroy(), new z6(`the download from ${i.host} redirected more than once`));
  return { ...d, host: i.host, fromApi: a };
}
async function J5a(t, e, n, r) {
  try {
    await H(t, e, n, r);
  } catch (s) {
    if (!(s instanceof w)) throw s;
    await H(t, e, n, r);
  }
}
async function H(t, e, n, r) {
  let s = eUn(t.url),
    i = new AbortController(),
    a = setTimeout(at, nt, i),
    d = AbortSignal.any([i.signal, AbortSignal.timeout(ot)]),
    y = !1;
  try {
    let u = await dt(t, r, d);
    if (((s = u.host), u.status !== 200)) throw await lt(t, u, s);
    y = !0;
    let p = U("sha256"),
      x = 0,
      c = new et({
        transform(h, ft, T) {
          if ((a.refresh(), (x += h.length), x > e.maxBytes)) {
            T(new S(`the download from ${s} is larger than ${e.maxBytes} bytes`));
            return;
          }
          p.update(h), T(null, h);
        },
      });
    if ((await z(u.data, c, Q(n, { mode: 384 }), { signal: d }), p.digest("hex") !== e.sha256))
      throw new _(`the download from ${s} does not match this Claude Code's hash for it`);
  } catch (u) {
    await tt(n, { force: !0 }).catch(() => {
      return;
    });
    let p = b(u);
    if (p !== void 0 && rt.has(p)) throw new z6(`cannot write ${n} (${p})`);
    throw ct(u, s, y, d);
  } finally {
    clearTimeout(a);
  }
}
function ct(t, e, n, r) {
  if (t instanceof z6 || t instanceof Q_e) return t;
  if (r.aborted || ZA(t) || n) return n ? new w(`the download from ${e} was cut off`) : new Z$n(e);
  return new z6(`the download from ${e} failed`);
}
async function lt(t, { status: e, data: n, fromApi: r }, s) {
  let i = await it(n, st).catch(() => ""),
    a = r ? i : "";
  switch (e) {
    case 400:
      return new g(l("the API refused the download request", a));
    case 401:
      return new Q_e(
        l(
          "the API refused the download: the traded token was revoked or expired. Run this again",
          a,
        ),
      );
    case 403:
      if (!r)
        return new g(
          `agent-proxy-standalone ${t.version} is not available for download from ${s} (HTTP 403; it may not be published yet or may no longer be available, and your network may also block that host). ${t.missingNextStep}`,
        );
      return new m(
        ut(
          "the API refused the download",
          a,
          "the API refused the download: your organization may not have the self-hosted agent proxy turned on, or this machine is not at an address the environment allows. Ask your Anthropic contact",
        ),
      );
    case 404:
      return new g(
        `agent-proxy-standalone ${t.version} is not available for download from ${s} (${l("HTTP 404", a)}; it may not be published yet or may no longer be available). ${t.missingNextStep}`,
      );
    case 410:
      return new P(`${R(a) || "this version is not supported"}. ${t.nextStep}`);
    case 429:
      return new m(l("the API rate-limited the download. Try again later", a));
    case 503:
      return new B(`the download from ${s} is unavailable. Try again later`, a);
    default:
      return new z6(l(`the download from ${s} failed with HTTP ${e}`, a));
  }
}
function ut(t, e, n) {
  let r = l(t, e);
  return r === t ? n : r;
}
export {
  rzt,
  mor,
  hor,
  Kas,
  nft,
  ldn,
  G5a,
  Vas,
  Q_e,
  Q$n,
  _mi,
  Z$n,
  z5a,
  qas,
  K5a,
  V5a,
  Smi,
  wmi,
  bmi,
  gor,
  z6,
  q5a,
  Y5a,
  kmi,
  eUn,
  vmi,
  X5a,
  Yas,
  J5a,
};
