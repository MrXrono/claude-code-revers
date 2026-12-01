// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { JT } from "/$bunfs/root/chunk-aaeye8h9.js";
import { xer } from "/$bunfs/root/chunk-wc38jjpd.js";
import { mH, Sk, _Z, iO } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Sd, zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { D_t, S7n, L_t, nFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { Agent as v } from "https";
import { BlockList as d, isIP as m } from "net";
import { pipeline as y } from "stream";
import { createGunzip as u, createInflate as w } from "zlib";
class Cht extends Error {
  name = "AddressNotAllowed";
}
var x = 60000,
  S = new Map([
    ["gzip", () => u()],
    ["x-gzip", () => u()],
    ["deflate", () => w()],
  ]),
  R = { accept: !1, "user-agent": !1 };
async function TWi(e, t, n, { underServer: o, withCredential: a }) {
  if (zx(e)) throw new Cht("one of Anthropic's own hosts");
  let h = o ? L(e, t, a) : k(e);
  try {
    let {
        status: r,
        headers: i,
        data: p,
      } = await ec.get(e, {
        headers: { ...R, "accept-encoding": "identity", ...xk(t, (A, b) => b.toLowerCase()) },
        responseType: "stream",
        decompress: !1,
        maxRedirects: 0,
        validateStatus: () => !0,
        timeout: x,
        signal: n,
        ...h,
      }),
      c = String(i["content-encoding"]).trim().toLowerCase();
    if (c === "identity") return { status: r, headers: hn({ ...i }, "content-encoding"), body: p };
    let f = S.get(c)?.();
    if (f === void 0) return { status: r, headers: { ...i }, body: p };
    return {
      status: r,
      headers: hn({ ...i }, ["content-encoding", "content-length"]),
      body: y(p, f, () => {}),
    };
  } catch (r) {
    throw Sd(r) && r.code === "ERR_HTTP_HOOK_BLOCKED_ADDRESS"
      ? new Cht("the name does not resolve to a global address")
      : Error("no answer from the address of the file");
  }
}
function k(e) {
  let t = URL.canParse(e) ? new URL(e) : void 0;
  if (t?.protocol !== "https:" || t.username || t.password)
    throw new Cht("not an https address without a user");
  if (_Z(e) !== void 0 || ((s.ALL_PROXY || s.all_proxy) && !Sk(e)))
    throw new Cht("a forward proxy would look the name up");
  let n = L_t(t.hostname);
  if (m(n) !== 0 && !AWi(n)) throw new Cht("not a global address");
  return { proxy: !1, lookup: E, httpsAgent: g() };
}
function L(e, t, n) {
  let o;
  try {
    o = iO(e, t);
  } catch {
    throw new Cht("no tunnel can go through the proxy");
  }
  if (n) return { ...o, proxy: !1 };
  if (o.httpsAgent !== void 0 || _Z(e) !== void 0) {
    if (mH() !== void 0) throw new Cht("the tunnel would show a client certificate");
    return { ...o, proxy: !1 };
  }
  return { proxy: !1, httpsAgent: g() };
}
function g() {
  let e = JT();
  return new v({ ...(e && { ca: e }), keepAlive: !1 });
}
function E(e, t, n) {
  nFr(e, t, n, (o) => o.find((a) => !AWi(a)));
}
var l = Io(() => {
  let e = new d();
  e.addSubnet("127.0.0.0", 8, "ipv4"),
    e.addSubnet("192.0.0.0", 24, "ipv4"),
    e.addSubnet("192.0.2.0", 24, "ipv4"),
    e.addSubnet("198.18.0.0", 15, "ipv4"),
    e.addSubnet("198.51.100.0", 24, "ipv4"),
    e.addSubnet("203.0.113.0", 24, "ipv4"),
    e.addSubnet("224.0.0.0", 3, "ipv4");
  let t = new d();
  t.addSubnet("::", 3, "ipv6"),
    t.addSubnet("4000::", 2, "ipv6"),
    t.addSubnet("8000::", 1, "ipv6"),
    t.addSubnet("2001::", 23, "ipv6"),
    t.addSubnet("2001:db8::", 32, "ipv6"),
    t.addSubnet("3fff::", 20, "ipv6");
  let n = new d();
  return (n.addSubnet("64:ff9b::", 96, "ipv6"), { v4: e, v6: t, translated: n });
});
function AWi(e) {
  let t = m(e);
  if (t === 0 || e.includes("%") || D_t(e) || S7n(e) !== void 0) return !1;
  if (t === 4) return !l().v4.check(e, "ipv4");
  let { v6: n, translated: o } = l();
  return (o.check(e, "ipv6") || !n.check(e, "ipv6")) && (xer(e)?.addresses ?? []).every(AWi);
}
export { Cht, TWi, AWi };
