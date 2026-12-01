// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn, nc, CM, Kv, Ynr, Das, Hc, Oa, wR, C1 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { F, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, ZY, pln, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { ce, I } from "/$bunfs/root/chunk-43ad939j.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ec } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Zs, Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { $I } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { win32 as y } from "path";
function RAn(e) {
  let n = /^[\\/]{2}/.test(e);
  return (n ? "\\\\" : "") + (n ? e.replace(/^[\\/]{2,}/, "") : e).replace(/[\\/]+/g, "\\");
}
function p(e, n, r) {
  return (
    t(`bg-containment: refusing ${n} spelling for containment: ${e}`, { level: "warn" }),
    r === void 0
      ? { lexical: e, canonical: null, skipped: !1 }
      : { lexical: e, canonical: null, skipped: !1, surfaced: r }
  );
}
function R(e) {
  if (!CM(e)) return e;
  let n = /^[\\/]{2}\?[\\/]([A-Za-z]:[\\/].*)$/.exec(e);
  if (n?.[1] !== void 0) return n[1];
  let r = /^[\\/]{2}\?[\\/]UNC[\\/](.+)$/i.exec(e);
  if (r?.[1] !== void 0) return "\\\\" + r[1];
  return null;
}
var tKs = /[. ](?=[\\/]|$)/;
function h(e, n = "linux") {
  if (nc(e)) return p(cn(e), "dot-segment");
  let r = cn(e);
  if (n === "win32") {
    if (((r = r.replace(/^([\\/])[\\/]{2,}/, (g, d) => d + d)), CM(r) || C1(r)))
      return p(r, "device-namespace");
    if (((r = Das(r)), tKs.test(r))) return p(r, "trailing-dot-or-space");
    if (Oa(r)) return { lexical: RAn(r), canonical: null, skipped: !0 };
    r = RAn(r);
  } else {
    if (((r = r.replace(/\/{2,}/g, "/")), n === "darwin")) r = wR(r);
    if (Hc(r)) return { lexical: Ynr(r, n), canonical: null, skipped: !0 };
  }
  let l = ZY(re(), r, { surfaceDotDotTargets: !0 });
  if (l === void 0) return { lexical: r, canonical: r, skipped: !1 };
  let o = n === "win32" ? R(l) : l;
  if (o === null) return p(r, "resolves-to-device-namespace");
  let i =
    n === "win32" ? o : n === "darwin" ? wR(o.replace(/^\/{2,}/, "/")) : o.replace(/^\/{2,}/, "/");
  if (Oa(i) || Hc(i) || Kv(i))
    return p(r, "resolves-to-network", Ynr(cn(n === "win32" ? RAn(i) : i), n));
  if (nc(i)) return p(r, "resolves-to-dot-segment");
  if (n === "win32" && tKs.test(i)) return p(r, "resolves-to-trailing-dot-or-space");
  let u = n === "win32" ? RAn(i) : i.replace(/\/{2,}/g, "/");
  return { lexical: r, canonical: cn(u), skipped: !1 };
}
function Qh(e, n = "linux") {
  let l,
    o = e;
  try {
    for (let i = 0; i < 8; i++) {
      let u = h(o, n);
      if (((l ??= u), u.skipped)) return i === 0 ? u : p(l.lexical, "resolves-to-network");
      if (u.canonical === null) return i === 0 ? u : { ...u, lexical: l.lexical };
      if (u.canonical === o) {
        try {
          if (re().lstatSync(o).isSymbolicLink())
            return p(l.lexical, "resolution-not-convergent", o !== e ? o : void 0);
        } catch (g) {
          if (!q(g)) throw g;
          if (n === "win32")
            try {
              re().realpathSync(y.dirname(o));
            } catch (d) {
              if (!q(d)) return p(l.lexical, "resolution-not-convergent", o !== e ? o : void 0);
            }
        }
        return { lexical: l.lexical, canonical: o, skipped: !1 };
      }
      o = u.canonical;
    }
  } catch {
    return p(l?.lexical ?? cn(e), "resolution-error", o !== e ? o : void 0);
  }
  return p(l.lexical, "resolution-not-convergent", o !== e ? o : void 0);
}
function gj(e, n) {
  if (c3(e)) return !0;
  if (c3(n)) {
    if (e.skipped) return !0;
    if (x(e.lexical, n.lexical) || (e.canonical !== null && x(e.canonical, n.lexical))) return !0;
    if (
      n.surfaced !== void 0 &&
      (x(e.lexical, n.surfaced) || (e.canonical !== null && x(e.canonical, n.surfaced)))
    )
      return !0;
    return !1;
  }
  if (e.skipped && !n.skipped)
    return (
      t(`bg-containment: denying network-shaped target against a local root: ${e.lexical}`, {
        level: "warn",
      }),
      !0
    );
  if (e.skipped || n.skipped) return x(e.lexical, n.lexical);
  return x(e.lexical, n.lexical) || x(e.canonical, n.canonical) || A(e.canonical, n.canonical);
}
function x(e, n) {
  return $I(e, n, !0);
}
var P = 64;
class C {
  expansionByRootCanonical = new Map();
  expand(e) {
    let n = this.expansionByRootCanonical.get(e);
    if (n === void 0) {
      if (((n = pln(e)), this.expansionByRootCanonical.size >= P))
        this.expansionByRootCanonical.clear();
      this.expansionByRootCanonical.set(e, n);
    }
    return n;
  }
  clear() {
    this.expansionByRootCanonical.clear();
  }
}
var O = new W(() => new C());
function v() {
  return O.of(F().host);
}
function A(e, n) {
  if (E() !== "windows") return !1;
  let r = pln(e),
    l = v().expand(n);
  if (r === e && l === n) return !1;
  return N(cn(RAn(r)), cn(RAn(l)));
}
function N(e, n) {
  return $I(e, n, !0);
}
function Tbe(e, n) {
  if (c3(e) || c3(n)) return !1;
  if (e.skipped !== n.skipped) return !1;
  if (e.skipped) return b(e.lexical, n.lexical);
  return b(e.canonical, n.canonical);
}
function b(e, n) {
  return $I(e, n, !1);
}
function c3(e) {
  return e.canonical === null && !e.skipped;
}
import { homedir as T } from "os";
import { isAbsolute as H } from "path";
var U = f(() => I(ce()).min(1));
function uXt(e, n) {
  return (E() === "linux" ? Tbe : gj)(
    { lexical: n, canonical: n, skipped: !1 },
    { lexical: e, canonical: e, skipped: !1 },
  );
}
function w(e) {
  if (typeof e !== "string" || !H(e)) return { code: "not_absolute", value: e };
  let { canonical: n, skipped: r } = Qh(e);
  return n === null ? { code: r ? "network_path" : "unresolvable_path", value: e } : { at: n };
}
function z(e, n, r) {
  let l = U().safeParse(tt(n, !1));
  if (!l.success) return { problems: [{ code: "bad_fence", value: n }] };
  let o = w(e);
  if ("code" in o) return { problems: [o] };
  let i = w(r);
  if ("code" in i) return { problems: [i] };
  if (!uXt(o.at, i.at)) return { problems: [{ code: "session_outside_worktree", value: r }] };
  let u = Qh(T()),
    g = u.canonical ?? u.lexical,
    d = [],
    _ = [];
  for (let S of l.data) {
    let k = w(S);
    if ("code" in k) _.push(k);
    else if (uXt(k.at, g) && !uXt(g, k.at)) _.push({ code: "fence_too_wide", value: S });
    else d.push(k.at);
  }
  return { answer: d.length > 0 ? { tree: o.at, fence: d } : void 0, problems: _ };
}
function D() {
  let e = s.CLAUDE_CODE_HOST_WORKTREE,
    n = s.CLAUDE_CODE_HOST_WORKTREE_FENCE;
  return e === void 0 && n === void 0 ? void 0 : { declared: e, declaredFence: n };
}
function NYl() {
  let e = D();
  if (e === void 0) return;
  let { declared: n, declaredFence: r } = e,
    l = Zs()?.preEnterOriginalCwd ?? ke(),
    { answer: o, problems: i } = z(n, r, l),
    u = `CLAUDE_CODE_HOST_WORKTREE=${n ?? "(not set)"} CLAUDE_CODE_HOST_WORKTREE_FENCE=${r ?? "(not set)"}, session folder ${l}: ${o === void 0 ? "ignored, so they block no file write" : `file tools may not write in ${o.fence.join(", ")}, except inside ${o.tree}`}${i.map((d) => `; ${d.code}${typeof d.value === "string" ? ` ${JSON.stringify(d.value)}` : ""}`).join("")}`,
    g = Ec();
  if (g.hostWorktreeReport !== u)
    if (
      ((g.hostWorktreeReport = u),
      t(u, { level: i.length > 0 ? "warn" : "debug" }),
      i[0] === void 0)
    )
      c("worktree_host_declared");
    else if (o === void 0) m("worktree_host_declared", i[0].code);
    else a("worktree_host_declared", i[0].code);
  return o;
}
function Abe(e) {
  if (e.agentWorktree) return e.agentWorktree;
  if (!vHt()) {
    let n = e.session.project?.isolationRoot;
    if (n && !Wrt()) return n;
  }
  return Zs()?.worktreePath || void 0;
}
function vHt() {
  return s.CLAUDE_CODE_SESSION_KIND === "bg" || Lv() !== null;
}
function Wrt() {
  return D() !== void 0;
}
export { RAn, tKs, Qh, gj, Tbe, c3, uXt, NYl, Abe, vHt, Wrt };
