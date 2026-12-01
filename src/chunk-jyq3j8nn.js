// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { ii, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe, GS } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Doe } from "/$bunfs/root/chunk-43b9tehq.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { zn } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Ec, Lsi, lo, Wt, gjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { kTe } from "/$bunfs/root/chunk-0ctd58ej.js";
import { lA, qZ } from "/$bunfs/root/chunk-axfqtr52.js";
var U7 = String.raw`(?!\.{1,2}(?:/|$))[A-Za-z0-9_.][\w.-]*`,
  W0n = String.raw`[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*`,
  WFa = `(?:${U7}/)+${U7}/-/merge_requests`,
  GFa = String.raw`[a-z0-9-]+-review\.googlesource\.com`,
  pXo = new RegExp(String.raw`^https://${GFa}/c/(?:${U7}/)*${U7}/\+/\d{1,9}$`),
  gEd = new RegExp(`^https?://${W0n}(?::\\d{1,5})?/${WFa}/\\d+$`),
  cjt = 2048;
function jKe(e) {
  return /\/-\/merge_requests\/\d/.test(e);
}
var zFa = void 0;
function ujt({ file: e, args: r, cwd: n, env: i }, o) {
  return dt(e, r, {
    ...o,
    encoding: o.encoding ?? zFa,
    cwd: n,
    env: i,
    extendEnv: !1,
    gitReadsUnpinned: !0,
  });
}
var E = 21;
function TZ(e) {
  return e.owner.includes("/");
}
function mXo() {
  Ec().repositoryByCwd.clear(), Ec().repositoryDetectionByCwd.clear(), Ec().remoteHostByCwd.clear();
}
function sTt() {
  let e = ii();
  if (e === null) return;
  if (s.GIT_DIR || lo(e) !== null) QT(e);
}
async function hXo() {
  let e = await QT();
  if (!e) return null;
  if (!Gr(e.host)) return null;
  return `${e.owner}/${e.name}`;
}
function Zdt() {
  return Lsi.of(F().host);
}
function gXo(e) {
  Zdt().setGuards(e);
}
async function yXo(e, r, n = dt) {
  if (Zdt().blocked()) return null;
  let i = r ?? Wt(),
    o = (...g) => {
      let p = [...zn, ...g],
        h = { preserveOutputOnError: !1 };
      return typeof i === "string" ? n(i, p, { ...h, cwd: e }) : ujt(i(p), h);
    },
    u = await o("remote", "get-url", "origin");
  if (u.code === 0 && u.stdout.trim()) return { name: "origin", url: u.stdout.trim() };
  let c = await o("remote"),
    l =
      c.code === 0
        ? qe(
            c.stdout.trim(),
            `
`,
          ).trim()
        : void 0;
  if (!l) return null;
  let a = await o("remote", "get-url", l),
    f = a.code === 0 ? a.stdout.trim() : "";
  if (!f) return null;
  return { name: GS(l), url: f };
}
async function fjt(e, r) {
  return (await yXo(e, void 0, r))?.url ?? null;
}
async function Rsi(e) {
  return (await x(e)).url;
}
async function x(e, r = dt) {
  if (Zdt().blocked()) return { url: null, answered: !1 };
  let {
      stdout: n,
      code: i,
      exitCode: o,
    } = await r(Wt(), [...zn, "remote", "get-url", "--push", "origin"], {
      cwd: e,
      preserveOutputOnError: !1,
    }),
    u = i === 0 ? n.trim() || null : null;
  return { url: u, answered: u !== null || o === 2 };
}
async function QT(e, r) {
  let n = e ?? fe();
  if (Zdt().blocked()) return R(n, r);
  if (r?.skipCache) return R(n, r);
  let i = Ec().repositoryDetectionByCwd,
    o = i.get(n);
  if (o !== void 0) return o;
  let u = R(n, r);
  i.set(n, u);
  try {
    return await u;
  } finally {
    if (i.get(n) === u) i.delete(n);
  }
}
async function R(e, r) {
  let n = Ec().repositoryByCwd;
  if (!r?.skipCache && n.has(e)) {
    let o = n.get(e) ?? null;
    if (!o || !TZ(o)) return o;
  }
  let i = () => {
    let o = n.get(e);
    if (o && TZ(o)) n.delete(e);
  };
  try {
    let o = await fjt(e, r?.run);
    if ((t(`Git remote URL: ${gjt(o)}`), !o))
      return (t("No git remote URL found"), Ec().remoteHostByCwd.delete(e), i(), null);
    let u = null,
      l = ((g) => {
        let p = bE(g);
        if (p && TZ(p)) return ((u ??= p), null);
        return p;
      })(o),
      a = !1;
    if (!l) {
      let {
          stdout: g,
          code: p,
          exitCode: h,
        } = await (r?.run ?? dt)(Wt(), [...zn, "config", "--get", "remote.origin.url"], {
          cwd: e,
          preserveOutputOnError: !1,
        }),
        m = p === 0 ? g.trim() : null,
        C = m !== null || h === 1;
      if (m && m !== o) {
        if (((l = bE(m)), l && TZ(l))) (u ??= l), (l = null);
      }
      if (!l) {
        let G = await x(e, r?.run),
          y = G.url;
        if (y && y !== o && y !== m) {
          if (((l = bE(y)), l && TZ(l))) (u ??= l), (l = null);
        }
        a = C && G.answered;
      }
    }
    (l ??= u),
      t(`Parsed repository: ${l ? `${l.host}/${l.owner}/${l.name}` : null} from URL: ${gjt(o)}`);
    let f = l?.host ?? qZ(o);
    if (f) Ec().remoteHostByCwd.set(e, f);
    else Ec().remoteHostByCwd.delete(e);
    if (l) n.set(e, l);
    else if (a) n.delete(e);
    return l;
  } catch (o) {
    return (t(`Error detecting repository: ${o}`), i(), null);
  }
}
function KFa() {
  let e = Ec().repositoryByCwd.get(fe());
  if (!e || !Gr(e.host)) return null;
  return `${e.owner}/${e.name}`;
}
function Vrn() {
  return Ec().repositoryByCwd.get(fe())?.host ?? null;
}
function VFa(e) {
  if (jKe(e) || /^!\d+$/.test(e)) return !0;
  if (/^https?:\/\//i.test(e)) return !1;
  let r = Vrn();
  return r !== null && lA(r) === "gitlab";
}
function xsi(e) {
  let n = /\/-\/merge_requests\/(\d+)/.exec(e)?.[1] ?? e.replace(/^!(\d+)$/, "$1");
  return /^[A-Za-z0-9][A-Za-z0-9._\/-]*$/.test(n) ? n : "";
}
var _ = new RegExp(`^(https?://${W0n}(?::\\d{1,5})?/(?:${U7}/)+${U7})/-/merge_requests/\\d`);
function Psi(e) {
  return _.exec(e)?.[1] ?? null;
}
function _co() {
  return Ec().remoteHostByCwd.get(fe()) ?? null;
}
function _Xo() {
  let e = fe(),
    r = Ec().repositoryByCwd;
  if (!r.has(e)) return;
  let n = r.get(e);
  return !!n && Gr(n.host);
}
function bE(e) {
  let r = e.trim();
  if (Doe(r) || kTe(r)) return null;
  let n = r.match(/^git@([^:/@]+):([^/]+)\/([^/]+?)(?:\.git)?\/?$/);
  if (n?.[1] && n[2] && n[3]) {
    if (!w(n[1])) return null;
    if (!d(n[2]) || !d(n[3])) return null;
    return { host: n[1], owner: n[2], name: n[3] };
  }
  let i = r.match(
    /^(https?|ssh|git):\/\/(?:[^@/?#]*@)?([^/:?#@]+(?::\d+)?)\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/,
  );
  if (i?.[1] && i[2] && i[3] && i[4]) {
    let o = i[1],
      u = i[2],
      c = qe(u, ":");
    if (!w(c)) return null;
    let l = o === "https" || o === "http" ? u : c;
    if (!d(i[3]) || !d(i[4])) return null;
    return { host: l, owner: i[3], name: i[4] };
  }
  return b(r);
}
function b(e) {
  let r,
    n,
    i,
    o = e.match(/^git@([^:/@]+):(.+?)(?:\.git)?\/?$/);
  if (o?.[1] && o[2]) (n = o[1]), (i = o[2]);
  else {
    let a = e.match(
      /^(https?|ssh|git):\/\/(?:[^@/?#]*@)?([^/:?#@]+(?::\d+)?)\/(.+?)(?:\.git)?\/?$/,
    );
    if (!a?.[1] || !a[2] || !a[3]) return null;
    (r = a[1]), (n = a[2]), (i = a[3]);
  }
  let u = qe(n, ":");
  if (!w(u) || lA(u) !== "gitlab") return null;
  let c = i.split("/"),
    l = c.at(-1);
  if (c.length < 3 || l === void 0 || c.length > E + 1 || !c.every(d)) return null;
  return { host: r === "https" || r === "http" ? n : u, owner: c.slice(0, -1).join("/"), name: l };
}
function WKe(e) {
  let r = e
    .trim()
    .replace(/\/+$/, "")
    .replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, "")
    .match(/(?:[:/]|^)([^/:]+)\/([^/:]+?)(?:\.git)?$/);
  if (!r?.[1] || !r[2]) return null;
  if (!d(r[1]) || !d(r[2])) return null;
  return { owner: r[1], name: r[2] };
}
function ect(e) {
  let r = e.trim(),
    n = bE(r);
  if (n) {
    if (!Gr(n.host)) return null;
    return `${n.owner}/${n.name}`;
  }
  if (!r.includes("://") && !r.includes("@") && r.includes("/")) {
    let i = r.split("/");
    if (i.length === 2 && i[0] && i[1]) {
      let o = i[1].replace(/\.git$/, "");
      if (!d(i[0]) || !d(o)) return null;
      return `${i[0]}/${o}`;
    }
  }
  return (t(`Could not parse repository from: ${r}`), null);
}
var T = /^[A-Za-z0-9._-]+$/;
function d(e) {
  return T.test(e) && !e.startsWith("-") && e !== "." && e !== "..";
}
function w(e) {
  if (!/^[A-Za-z0-9.-]+$/.test(e) || e.startsWith("-") || !e.includes(".")) return !1;
  let r = e.split(".").pop();
  if (!r) return !1;
  return /^[a-zA-Z]+$/.test(r);
}
export {
  U7,
  W0n,
  WFa,
  GFa,
  pXo,
  gEd,
  cjt,
  jKe,
  zFa,
  ujt,
  TZ,
  mXo,
  sTt,
  hXo,
  Zdt,
  gXo,
  yXo,
  fjt,
  Rsi,
  QT,
  KFa,
  Vrn,
  VFa,
  xsi,
  Psi,
  _co,
  _Xo,
  bE,
  WKe,
  ect,
};
