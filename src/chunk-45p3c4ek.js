// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cda, wQn, YAn, P8l, lVs, O8l, yj, Mda, QAn } from "/$bunfs/root/chunk-rhtyg5nm.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { YL } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { xrn } from "/$bunfs/root/chunk-ess5gmzy.js";
import { ln } from "/$bunfs/root/chunk-sa5b6d3y.js";
import { Tan, BZ, R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { lookup as K } from "dns";
import { BlockList as A, isIP as T } from "net";
import { networkInterfaces as X } from "os";
var B = [
    "100.100.100.200",
    "168.63.129.16",
    "192.0.0.192",
    "fd00:ec2::/32",
    "fd20:ce::254",
    "fd00:c1::a9fe:a9fe",
    "fd00:42::42",
    "fd00:a9fe:a9fe::1",
    "fd00:100::100:200",
  ],
  I = [
    ["a loopback address", Cda],
    ["an unspecified address", ["0.0.0.0/8", "::"]],
    ["a link-local address", ["169.254.0.0/16", "fe80::/10"]],
    ["a multicast address", ["224.0.0.0/4", "ff00::/8"]],
    ["the broadcast address", ["255.255.255.255"]],
    ["a cloud metadata address", B],
  ],
  V = [
    "a deny-listed address",
    ...I.map(([e]) => e),
    "a listed address",
    "one of this host's addresses",
    "a non-loopback address",
    "an unparsable address",
  ];
function L() {
  let e;
  try {
    e = X();
  } catch {
    return [];
  }
  return Object.values(e)
    .flat()
    .flatMap((n) => (n ? [n.address] : []));
}
class b extends Error {
  constructor(e, n, d) {
    super(`Connection to ${e} blocked: ${n}`);
    (this.hostname = e),
      (this.reason = n),
      (this.addresses = d),
      (this.code = "ERR_SRT_RESOLVED_ADDRESS_DENIED"),
      (this.name = "ResolvedAddressDeniedError");
  }
}
function GAn(e) {
  return e instanceof b;
}
function w(e) {
  let n = { anyPort: new A(), byPort: new Map() };
  for (let d of e) {
    let { range: o, port: f } = typeof d === "string" ? { range: d, port: void 0 } : d,
      c = f === void 0 ? n.anyPort : n.byPort.get(f);
    if (!c) n.byPort.set(f, (c = new A()));
    if (!wQn(c, o)) throw Error(`Invalid IP address or CIDR range: ${JSON.stringify(o)}`);
  }
  return n;
}
function S(e, n, d) {
  let o = e.byPort.get(d);
  return YAn(e.anyPort, n) || (o !== void 0 && YAn(o, n));
}
function TWr(e = {}) {
  let n = w(Mda(e.deniedDomains ?? [])),
    d = w(Mda(e.allowedDomains ?? [])),
    o = [...I.map(([i, a]) => [i, w(a)]), ["a listed address", w(e.deniedResolvedAddresses ?? [])]],
    f = e.resolve ?? K,
    c = () => {
      let i = new A();
      for (let a of (e.localAddresses ?? L)()) wQn(i, a);
      return i;
    },
    u = (i, a, l, m) => {
      if (T(i)) return;
      if (!T(a)) return "an unparsable address";
      let E = P8l(a),
        O = (p) => S(p, a, l) || (E !== void 0 && S(p, E, l));
      if (O(n)) return "a deny-listed address";
      if (S(d, a, l)) return;
      if (O8l(i)) return lVs(a) ? void 0 : "a non-loopback address";
      let _ = o.find(([, p]) => O(p))?.[0];
      if (_) return _;
      if (YAn(m, a) || (E !== void 0 && YAn(m, E))) return "one of this host's addresses";
      return;
    };
  return {
    permits: (i, a, l) => u(i, a, l, c()) === void 0,
    lookupFor: (i) => (a, l, m) => {
      f(a, { ...l, all: !0 }, (E, O) => {
        if (E) {
          m(E, []);
          return;
        }
        let _ = c(),
          p = [],
          h = [],
          y = new Set();
        for (let R of O) {
          let N = u(a, R.address, i, _);
          if (N === void 0) p.push(R);
          else h.push(R.address), y.add(N);
        }
        let x = V.filter((R) => y.has(R));
        if (h.length) ln(`Denied address(es) for ${a}:${i}: ${h.join(", ")} (${x.join("; ")})`);
        let D = p[0];
        if (!D) {
          let R = h.length
            ? new b(a, `resolved to ${x.join(" / ")}`, h)
            : Object.assign(Error(`getaddrinfo ENOTFOUND ${a}`), { code: "ENOTFOUND" });
          m(R, []);
          return;
        }
        if (l.all) m(null, p);
        else m(null, D.address, D.family);
      });
    },
  };
}
var x9 = "glab-cli";
var bHe = "NOTES_MERGE_WORKTREE";
import { lookup as q } from "dns/promises";
var eVs = "this is the session's own proxy; connect to the destination host instead",
  v = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]", "[::]"],
  z = ["loopback", "unspecified", "this_network"],
  M = new Map([
    ["http:", "80"],
    ["https:", "443"],
  ]),
  k = "1080",
  J = 1000;
class G {
  forwarder;
  lookups = new Map();
  ownAddresses = [];
}
var Z = new W(() => new G());
function g() {
  return Z.of(F().host);
}
function fda(e) {
  g().forwarder = e;
}
function fjo() {
  let { forwarder: e } = g();
  return C([
    ...(e ? [`*:${e.port}`, ...U(e.upstream, "anywhere")] : []),
    ...j().flatMap((n) => U(n, "on this machine")),
  ]);
}
function UVd(e, n) {
  let d = Number(e.port || M.get(e.protocol)),
    o = (r, i = P(e)) => QAn(i, d, r),
    f = (r) => n?.deniedDomainReasons?.[r] === eVs,
    c = n?.deniedDomains ?? [];
  if (!c.some((r) => f(r) && o(r))) return;
  let u = c.filter((r) => o(r) || v.some((i) => o(r, yj(i) ?? i)));
  return C(u.filter(f)).length === u.length && n?.allowedDomains?.some((r) => o(r))
    ? "alone"
    : "with others";
}
async function pda() {
  let { forwarder: e, lookups: n } = g(),
    d = [...(e ? [e.upstream] : []), ...j()];
  await Promise.all(
    C(d.map(P))
      .filter((o) => !R_(o) && !n.has(o))
      .map(async (o) => {
        let c = (await rn(q(o, { all: !0 }), J, "proxy lookup timed out").catch(() => []))
            .map(({ address: r }) => Y(r))
            .map((r) => Tan(r) ?? r),
          u = c.length > 0 && !c.some(Q);
        n.set(o, u ? "remote" : c),
          t(`[sandbox] proxy ${o} counts as ${u ? "another" : "this"} machine`);
      }),
  );
}
function Q(e) {
  return H().includes(e) || z.includes(BZ(e));
}
function H() {
  let e = g();
  return ((e.ownAddresses = C([...e.ownAddresses, ...L().map(Y)])), e.ownAddresses);
}
function Y(e) {
  return e.replace(/%.*/, "");
}
function j() {
  let e = s.CLAUDE_CODE_REMOTE === !0 || s.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc",
    n = [...xrn, "all_proxy", "ALL_PROXY", "CLAUDE_CODE_HTTP_PROXY", "CLAUDE_CODE_HTTPS_PROXY"];
  return (e ? n : []).flatMap((d) => {
    let o = s[d] ?? "";
    return YL(o.includes("://") ? o : `http://${o}`) ?? [];
  });
}
function P(e) {
  return yj(e.hostname) ?? e.hostname;
}
function ee(e) {
  return e.includes(":") ? `[${e}]` : e;
}
function U(e, n) {
  let d = P(e),
    o = g().lookups.get(d) ?? [];
  if (n === "on this machine" && o === "remote") return [];
  let f = e.port || (M.get(e.protocol) ?? k),
    c = n === "on this machine" && !e.port ? [f, k] : [f],
    u = o === "remote" ? [] : [...o, ...H()];
  return [...v, ...[d, ...u].map(ee)].flatMap((r) => c.map((i) => `${r}:${i}`));
}
export { GAn, TWr, x9, bHe, eVs, fda, fjo, UVd, pda };
