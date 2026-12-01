// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { Hy, F, Pm, lr, cd } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, ts, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Hae } from "/$bunfs/root/chunk-km97xqf9.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Wmd, Uh, k_, Rd, S, sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jZ } from "/$bunfs/root/chunk-at5h8wd2.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { frs } from "/$bunfs/root/chunk-m9h4vw38.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { qO } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Ube } from "/$bunfs/root/chunk-dwywp4xr.js";
import { m2o, lVr, ztd, Vtd } from "/$bunfs/root/chunk-t43v600v.js";
import { g_ } from "/$bunfs/root/chunk-h3xamas4.js";
import { Jjo, tua, oua } from "/$bunfs/root/chunk-5x3sy33y.js";
import { oo, nPn } from "/$bunfs/root/chunk-0m0jz756.js";
import { jw } from "/$bunfs/root/chunk-gg7t9zvt.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { nw } from "/$bunfs/root/chunk-vwpy417g.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { gu, Wm, To } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C, rm } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
class k {
  directories = [];
  announced = new Set();
  get() {
    return this.directories;
  }
  publish(o) {
    let e = C([...o.additionalWorkingDirectories.values()].map((r) => r.path)).sort(),
      n = this.directories;
    if (n.length === e.length && n.every((r, s) => r === e[s])) return !1;
    return ((this.directories = e), !0);
  }
  noteAnnounced(o) {
    for (let e of o) this.announced.add(e);
  }
  everAnnounced() {
    return [...this.announced];
  }
  reset() {
    (this.directories = []), this.announced.clear();
  }
}
var P = new W(() => new k());
function A() {
  return P.of(F().host);
}
function zHt() {
  let o = A(),
    e = lr(),
    n = cd();
  return (
    o.noteAnnounced([...(e === null ? [] : [e]), ...(n === null ? [] : [n]), ...H(), ...o.get()]),
    o.get()
  );
}
function YVs() {
  return A().get();
}
function c7l() {
  return A().everAnnounced();
}
function SGr(o) {
  return A().publish(o);
}
function H() {
  try {
    return [re().cwd()];
  } catch {
    return [];
  }
}
import { readdir as D } from "fs/promises";
import { basename as I, dirname as R, join as j } from "path";
var Ujo = new W(() => ({ named: !1 }));
async function XVs(o) {
  if (o.has(g_) && (o.holdsSessionEvent(g_) || !Uh())) return;
  if (Ujo.of(F().host).named) {
    o.record([g_]), o.recordSessionEvent(g_);
    return;
  }
  if (!Tn()) return;
  let e;
  try {
    let n = Hae(),
      r = (await D(R(n))).filter((f) => f === I(n) || f.startsWith(`${I(n)}.`));
    e = (
      await Promise.all(
        r.map((f) =>
          D(j(R(n), f)).then(
            (m) => m.length > 0,
            () => !0,
          ),
        ),
      )
    ).includes(!0);
  } catch (n) {
    e = !dn(n);
  }
  if (e && o.record([g_])) c("api_tools_used_project_folder");
  if (e) o.recordSessionEvent(g_);
}
var v = new Ue(() => new Set());
function u7l(o) {
  try {
    let e = v.of(F());
    for (let n of o)
      if (gu(n)) e.add(n.name);
      else e.delete(n.name);
  } catch (e) {
    i(e);
  }
}
function JVs(o) {
  return gu({ name: o }) || v.peek(F())?.has(o) === !0;
}
function f7l() {
  return Pm((o, e) => {
    if (nPn.has(e)) v.drop(F());
  });
}
var fwt = "x-claude-code-sandy-plover",
  Bjo = 64,
  L = 7168,
  U = 256,
  pwt = Hy,
  G = "tengu_tools_used_header_size",
  V = [10, 25, 50, 75, 90],
  g = new Set([Ee, xe, st, Bt, sr, vo, si, jw, wt, fm, vr, qO, nw]);
function Hca(o) {
  let e = o.filter(({ name: r }) => !g.has(r)),
    n = new Set(
      rm(e, ({ name: r, url: s, directory_entry: f }) => {
        if (s !== void 0 || f !== void 0) return `${s} ${f}`;
        let m = To(r)?.serverName;
        return m === void 0 ? r : Wm + m;
      }),
    );
  return [...n, ...e.filter((r) => !n.has(r)), ...o.filter(({ name: r }) => g.has(r))];
}
function wGr(o, e = !1) {
  let n = o
      .filter(({ name: p }) => p !== "" && Buffer.byteLength(p, "utf8") <= U)
      .map(({ name: p, mcp: h, url: O, directory_entry: y, unresolved: x }) => ({
        name: p,
        ...(h === !0 && { mcp: h }),
        ...lVr(O, y, x),
      })),
    r = [...n.filter(({ name: p }) => !g.has(p)), ...n.filter(({ name: p }) => g.has(p))],
    s = w(r);
  if (!e && s.length === o.length)
    return { value: `[${s.join(",")}]`, sent: s.length, dropped: 0, incomplete: !1 };
  let f = [{ name: pwt }, ...Hca(n)];
  while (s.length === o.length && w(f).length < f.length && g.has(f.at(-1)?.name ?? "")) f.pop();
  let m = f.slice(0, Bjo),
    E = 1 + m.length - L;
  for (let p of m) E += N(p).length;
  let u = new Map();
  for (let p of m.toReversed()) {
    if (E <= 0) break;
    let { url: h, directory_entry: O, ...y } = p;
    (E -= N(p).length - N(y).length), u.set(p, y);
  }
  let _ = w(m.map((p) => u.get(p) ?? p));
  return {
    value: `[${_.join(",")}]`,
    sent: _.length - 1,
    dropped: o.length - (_.length - 1),
    incomplete: !0,
  };
}
async function KHt(o) {
  let e = await Nca(),
    n = o.lastingConnectorDownloads(),
    r = e === "none" && n === "unread" ? "unknown" : e;
  if ((o.noteConnectorDownloadsInReach(r), n === "held"))
    o.record([Wd]),
      o.recordSessionEvent(void 0, { server: { type: "unknown" } }),
      o.noteConnectorDataFromEarlierDownload();
  return r;
}
var T = se(new Map(), (o) => o.clear()),
  z = 60000;
function hCn(o) {
  o.forgetSessionDiskLook();
  for (let [e, { found: n }] of T) if (n === "none") T.delete(e);
}
async function Nca() {
  let o = "unknown";
  try {
    let e = [ii(), lr(), cd(), ...YVs()].filter((f) => f !== null),
      n = Jjo() && !Ube() && !tua(),
      r = e.join("\x00");
    if (!n) T.clear();
    let s = n ? T.get(r) : void 0;
    if (s !== void 0 && (s.found === "found" || Date.now() - s.at < z)) return s.found;
    if (((o = await oua(e)), n && o !== "unknown")) {
      if (T.size >= 64) T.clear();
      T.set(r, { found: o, at: Date.now() });
    }
  } catch (e) {
    t(
      `Connector downloads folder check failed, so this conversation is treated as possibly holding connector files: ${d(e)}`,
      { level: "error" },
    );
  }
  return o;
}
async function Fca(o) {
  if ((await KHt(o)) !== "none")
    o.record([Wd]), o.recordSessionEvent(void 0, { server: { type: "unknown" } });
  await XVs(o), o.noteSessionDiskLook();
}
async function p7l(o) {
  await Fca(o);
  let e = m2o(),
    n = new Map();
  for (let u of o.names()) {
    let _ = e ? Vtd(u) : void 0,
      p = JVs(u);
    for (let h of frs(u)) {
      let O = n.get(h);
      if (O === void 0 || (M(O) && _ !== void 0 && !M(_)))
        n.set(h, { name: h, ...(p && { mcp: !0 }), ..._ });
    }
  }
  let r = [...n.values()],
    s = wGr(r),
    f = s;
  if (
    (jZ() || r.some(({ name: u, mcp: _ }) => !_ && hs(u))) &&
    (S(Wmd, !1) === !0 || (oo().hasFired("script_tools_unknown") && (!Rd() || k_())))
  ) {
    if (!n.has(pwt)) f = wGr(r, !0);
    if (oo().once("script_tools_unknown")) c("repl_tools_unknown_entry");
  }
  let m = o.holdsNameKeptFromReports()
    ? wGr(r.filter(({ name: u }) => !o.isKeptFromReports(u)))
    : s;
  if (m.dropped > 0 && o.reportTruncationOnce())
    a("api_tools_used_header", "incomplete_list", { sent: m.sent, dropped: m.dropped });
  K(o, m);
  let E = f.value;
  if (E.includes('"directory_entry":') || E.includes('"url":')) ztd();
  if (m.value.includes('"mcp":true') && oo().once("tools_used_mcp_mark"))
    c("api_tools_used_mcp_mark");
  return E;
}
function M(o) {
  return o.url === void 0 && o.directory_entry === void 0 && o.unresolved !== !0;
}
function K(o, e) {
  let n = e.sent + (e.incomplete ? 1 : 0),
    r = Buffer.byteLength(e.value, "utf8"),
    s = { count: b(n, Bjo), bytes: b(r, L), capped: e.incomplete };
  if (!o.raiseHeaderSizeSteps(s)) return;
  l(G, { count: n, size_bytes: r, hit_cap: e.incomplete });
}
function b(o, e) {
  let n = 0;
  for (let r of V) if (o * 100 >= e * r) n = r;
  return n;
}
function w(o) {
  let e = [],
    n = 2;
  for (let r of o) {
    if (e.length === Bjo) break;
    let s = N(r),
      f = s.length + (e.length === 0 ? 0 : 1);
    if (n + f > L) break;
    e.push(s), (n += f);
  }
  return e;
}
function N(o) {
  return ts(o).replace(
    /[\u007f-\uffff]/g,
    (e) => `\\u${e.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
export {
  zHt,
  YVs,
  c7l,
  SGr,
  Ujo,
  XVs,
  u7l,
  JVs,
  f7l,
  fwt,
  Bjo,
  pwt,
  Hca,
  wGr,
  KHt,
  hCn,
  Nca,
  Fca,
  p7l,
};
