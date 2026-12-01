// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Mut, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { Pas, Oas, R5a, Qut, up, fA } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ao, Hi, TCt, Xi, F_e, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bba } from "/$bunfs/root/chunk-ant09e1p.js";
import { $Fe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { zY, P6, ZIe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { XA, TDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import {
  Q0,
  os,
  M4r,
  Bit,
  Mce,
  Oke,
  cm,
  Ma,
  vl,
  MZt,
  y4,
  zit,
  E8s,
  soo,
  Bbt,
  Uba,
  QVo,
  T8s,
  Kit,
  yPe,
} from "/$bunfs/root/chunk-y5yhn7bn.js";
import { mZ } from "/$bunfs/root/chunk-mv90kh52.js";
import { _7o, S7o, c0n } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { homedir as k } from "os";
import { basename as V, dirname as b, isAbsolute as v, join as O, resolve as m } from "path";
var I = [
    "SHELL",
    "GIT_EDITOR",
    "CLAUDECODE",
    "AI_AGENT",
    "CLAUDE_CODE_SESSION_ID",
    "CLAUDE_CODE_CHILD_SESSION",
    "CLAUDE_CODE_CHILD_NOTES_DIR",
    "CLAUDE_CODE_SESSION_ATTENDED",
    "CLAUDE_CODE_STARTER_MAY_HOLD_CONNECTOR_FILE",
    "CLAUDE_PID",
    "TRACEPARENT",
    "CLAUDE_CODE_EXECPATH",
    "TMUX",
    "TMPDIR",
    "CLAUDE_CODE_TMPDIR",
    "TMPPREFIX",
    "BUN_OPTIONS",
    "TEMP",
    "TMP",
    "GIT_CONFIG_PARAMETERS",
    "CLAUDE_EFFORT",
    "CLAUDE_CODE_INVOKED_SKILLS",
    ...[],
  ],
  U = new Set([
    "SHELL",
    "GIT_EDITOR",
    "CLAUDECODE",
    "AI_AGENT",
    "CLAUDE_CODE_SESSION_ID",
    "CLAUDE_CODE_CHILD_SESSION",
    "CLAUDE_PID",
    "CLAUDE_CODE_EXECPATH",
  ]);
function qYl(e) {
  return !U.has(e) && (I.some((n) => n === e) || Fhe().isProbedInOneRunOnly(e));
}
class T {
  #e = !1;
  #t = !1;
  #r = new Set();
  #n = null;
  #i = new Set();
  #s;
  get snapshotAvailable() {
    return this.#e;
  }
  get snapshotSettled() {
    return this.#t;
  }
  get lastCheckedSessionEnvVarKeys() {
    return this.#r;
  }
  get probedEnvKeys() {
    return this.#n;
  }
  isProbedInOneRunOnly(e) {
    return this.#i.has(e);
  }
  get shellExports() {
    return this.#s;
  }
  spawnEnvKeys(e) {
    if (!this.#e || this.#n === null || e === void 0) return null;
    let n = new Set(Object.keys(Gs(this.#s)));
    for (let s of I) n.add(s);
    for (let s of e) n.add(s);
    for (let s of this.#n) n.add(s);
    return n;
  }
  markSnapshotAvailable(e) {
    (this.#e = e), (this.#t = !0);
  }
  replaceLastCheckedSessionEnvVarKeys(e) {
    this.#r = new Set(e);
  }
  replaceProbedEnvKeys(e, n = []) {
    (this.#n = e === null ? null : new Set(e)), (this.#i = new Set(n));
  }
  reportShellExports(e) {
    this.#s ??= Object.fromEntries(e);
  }
  forgetShellExports() {
    if (!this.#e) this.#s = void 0;
  }
  reset() {
    (this.#e = !1),
      (this.#t = !1),
      (this.#r = new Set()),
      (this.#n = null),
      (this.#i = new Set()),
      (this.#s = void 0);
  }
}
var K = new W(() => new T());
function Fhe() {
  return K.of(F().host);
}
function hKs(e) {
  Fhe().markSnapshotAvailable(e);
}
function YYl(e) {
  Fhe().replaceLastCheckedSessionEnvVarKeys(e);
}
function XYl() {
  return Fhe().lastCheckedSessionEnvVarKeys;
}
function gKs(e, n) {
  Fhe().replaceProbedEnvKeys(e, n);
}
function JYl(e) {
  Fhe().reportShellExports(e);
}
function QYl(e) {
  return Object.hasOwn(Fhe().shellExports ?? {}, e);
}
function TGe(e) {
  return new Set(e.sessionEnvVars?.keys());
}
function hXt(e) {
  return Fhe().spawnEnvKeys(e);
}
var P = 5,
  G = /[{}]/;
function qjr(e) {
  let n = e.length;
  if (n <= P) return e.map((t) => `'${t}'`).join(", ");
  return `${e
    .slice(0, P)
    .map((t) => `'${t}'`)
    .join(", ")}, and ${n - P} more`;
}
function zNd(e) {
  let n = fA(e);
  if (n === -1) return e;
  let s = e.substring(0, n),
    t = E() === "windows" ? Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\")) : s.lastIndexOf("/");
  if (t === -1) return ".";
  return s.substring(0, t) || "/";
}
function yKs(e) {
  return !sd() && e.servedCall !== !0 && !Me.isOnButNotRunning();
}
function qrt(e, n) {
  if (!Me.isSandboxingEnabled() || Me.storedDenyListsMayBeShort()) return !1;
  let { allowOnly: s, denyWithinAllow: t } = Me.getFsWriteConfig(),
    i = n ?? Xi(e),
    o = Cy(),
    u = s.flatMap((a) => x(o.resolvedSandboxConfigPaths, F_e, a)),
    l = t.flatMap((a) => x(o.resolvedSandboxDenyPaths, Xi, a));
  return i.every((a) => {
    for (let d of l) if (Ma(a, d)) return !1;
    return u.some((d) => Ma(a, d, { caseFold: !0, uncShapeParity: !0 }));
  });
}
function x(e, n, s) {
  let t = e.get(s);
  if (t !== void 0) return t;
  let i = n(s);
  return (e.set(s, i), i);
}
function Yjr(e) {
  return e?.type === "safetyCheck" || e?.type === "other" ? e.reason : void 0;
}
function Xjr(e) {
  return e?.type === "safetyCheck" && e.circuitBreaker !== void 0 && zY(e)
    ? e.circuitBreaker
    : void 0;
}
function _Ks(e, n, s) {
  let t = Yjr(e.decisionReason) ?? e.message,
    i = Xjr(e.decisionReason);
  return {
    type: "safetyCheck",
    reason: s === void 0 ? t : `${t.endsWith(".") ? t : `${t}.`} ${s.sentence}.`,
    ...(n
      ? {
          classifierApprovable: !1,
          circuitBreaker: "restrictedMode",
          also: ["internalHardDeny", ...(i !== void 0 ? [i] : [])],
        }
      : i !== void 0
        ? { classifierApprovable: !1, circuitBreaker: i, also: ["internalHardDeny"] }
        : { classifierApprovable: s?.personOnly !== !0, circuitBreaker: "internalHardDeny" }),
  };
}
function _He(e) {
  return (
    !e.allowed &&
    e.refusedByDefault === !0 &&
    e.decisionReason === void 0 &&
    e.isInWorkingDir === !1
  );
}
function Jjr(e, n) {
  let s = Me.isSandboxingEnabled();
  return {
    set: [
      e,
      ke(),
      fe(),
      xt(),
      { ...$Fe() },
      new Map(n.sessionEnvVars),
      s,
      Me.isOnButNotRunning(),
      s && Me.storedDenyListsMayBeShort(),
      s && Me.getFsWriteConfig(),
    ],
    shellFound: [Fhe().shellExports, hXt([])],
  };
}
function Pbe(e, n, s, t, i, o) {
  let u = t ?? Hi(e),
    l = i ? new Set([...u.spellings, ...i]) : u.spellings,
    a = X(e, n, s, u, l, o);
  if (o?.forShellTool || (!a.allowed && a.decisionReason !== void 0)) return a;
  let d = M4r(l);
  return d === void 0
    ? a
    : { allowed: !1, decisionReason: { type: "safetyCheck", reason: d, classifierApprovable: !1 } };
}
function X(e, n, s, t, i, o) {
  let u = s === "read" ? "read" : "edit",
    l = t.spellings;
  for (let r of i) {
    let c = vl(r, n, u, "deny");
    if (c !== null) return { allowed: !1, decisionReason: { type: "rule", rule: c } };
  }
  if (t.unresolved) {
    let r = TDn(e);
    if (s === "read" && !n.restricted)
      return n.blockReadsOutsideWorkingDirectories === !0
        ? {
            allowed: !1,
            decisionReason: {
              type: "safetyCheck",
              reason: r,
              classifierApprovable: !1,
              circuitBreaker: "outsideReadsBlocked",
            },
          }
        : { allowed: !1, decisionReason: { type: "other", reason: r } };
    return {
      allowed: !1,
      decisionReason: {
        type: "safetyCheck",
        reason: r,
        classifierApprovable: !1,
        ...(n.restricted && { circuitBreaker: "restrictedMode" }),
      },
    };
  }
  if (s === "read" && Oke(e, n, l, !0))
    return {
      allowed: !1,
      decisionReason: {
        type: "safetyCheck",
        reason: n.blockReadsOutsideWorkingDirectories ? P6 : ZIe,
        classifierApprovable: !1,
        circuitBreaker: "outsideReadsBlocked",
      },
    };
  let a;
  if (s !== "read") {
    let r = Kit(e, {}, l, T8s(n));
    if (r.behavior === "deny") a = r;
    if (r.behavior === "allow" && QVo(r, n))
      return { allowed: !0, decisionReason: r.decisionReason };
  }
  if (s !== "read") {
    let r = Mce(e, l, void 0, Bit(n), n.trustedNetworkDirectories);
    if (!r.safe) {
      let c = E8s(t.requested, t, n),
        h = Yjr(a?.decisionReason) ?? r.message,
        p = Xjr(a?.decisionReason),
        S = a !== void 0 && c !== null && !soo(t.requested, n),
        R = n.restricted ? "restrictedMode" : (r.circuitBreaker ?? p),
        g = [
          ...(r.circuitBreaker !== void 0 ? [r.circuitBreaker] : []),
          ...(r.also ?? []),
          ...(a !== void 0 ? ["internalHardDeny"] : []),
          ...(p !== void 0 ? [p] : []),
        ].filter((D, w, M) => D !== R && M.indexOf(D) === w);
      return {
        allowed: !1,
        decisionReason: {
          type: "safetyCheck",
          reason: c === null ? h : `${h.endsWith(".") ? h : `${h}.`} ${c.sentence}.`,
          ...(n.restricted
            ? { classifierApprovable: !1, circuitBreaker: "restrictedMode" }
            : {
                classifierApprovable:
                  r.classifierApprovable && !c?.personOnly && !S && p === void 0,
                ...(R !== void 0 && { circuitBreaker: R }),
              }),
          ...(g.length > 0 && { also: g }),
        },
      };
    }
  }
  if (a !== void 0) {
    let r = zit(t, n);
    return {
      allowed: !1,
      decisionReason: _Ks(
        a,
        n.restricted,
        r === null
          ? void 0
          : { sentence: Bbt(t.requested, r), personOnly: r.carriedOut || !soo(t.requested, n) },
      ),
    };
  }
  let d = cm(e, n, l);
  if (d) {
    if (s === "read" || n.mode === "acceptEdits") return { allowed: !0 };
  }
  if (s === "read") {
    let r = yPe(e, {}, l, {
      restricted: n.restricted,
      transcriptsJudged: !0,
      ownSessionOnly: o?.ownSessionOnly,
      forTheModelHere:
        !o?.toSend && !y4(n) && ![...i].some((c) => vl(c, n, "read", "ask") !== null),
    });
    if (r.behavior === "deny") return { allowed: !1, decisionReason: Uba(r.decisionReason) };
    if (r.behavior === "allow" && QVo(r, n))
      return { allowed: !0, decisionReason: r.decisionReason };
  }
  if (s !== "read" && !d && yKs(n) && qrt(e, l))
    return {
      allowed: !0,
      decisionReason: { type: "other", reason: "Path is in sandbox write allowlist" },
    };
  let f = MZt(l, n, u);
  if (f !== null) return { allowed: !0, decisionReason: { type: "rule", rule: f } };
  if (s !== "read") {
    let r = zit(t, n);
    if (r?.carriedOut)
      return {
        allowed: !1,
        isInWorkingDir: d,
        decisionReason: {
          type: "safetyCheck",
          reason: Bbt(t.requested, r),
          classifierApprovable: !1,
        },
      };
  }
  return { allowed: !1, isInWorkingDir: d, refusedByDefault: !0 };
}
function y(e, n, s, t, i) {
  return Pbe(
    e,
    n.blockFileToolReadsOutsideWorkingDirectories === !0
      ? { ...n, blockFileToolReadsOutsideWorkingDirectories: !1 }
      : n,
    s,
    t,
    i,
    { forShellTool: !0 },
  );
}
function B(e) {
  return [e.alwaysDenyRules, ...(Mut().length > 0 ? [e.alwaysAskRules] : [])].some((n) =>
    Object.values(n).some((s) => (s?.length ?? 0) > 0),
  );
}
function hxe(e, n, s) {
  return Pbe(e, n, "read", void 0, void 0, { ...s, toSend: !0 });
}
function q(e, n, s, t) {
  let i = re(),
    o = zNd(e),
    u = v(o) ? o : m(n, o),
    l = v(e) ? e : m(n, e);
  for (;;) {
    let { resolvedPath: a, isSymlink: d, isCanonical: f } = Ao(i, l),
      r = b(l);
    if (f || l === u || r === l)
      return {
        ...y(a, s, t, f ? TCt(a) : void 0, f && d && B(s) ? Xi(l) : void 0),
        resolvedPath: a,
      };
    l = r;
  }
}
var j = /^[A-Za-z]:\/?$/,
  z = /^[A-Za-z]:\/[^/]+$/,
  Y = /^[A-Za-z]:\//,
  N = /^\\\\([^\\]+)\\([a-z])\$(?=$|\\)/,
  J = /^\/\.(?:vol|file)(?:\/|$)/i,
  Z = /^(?:[A-Za-z]:[\\/]|[\\/]{2}|[\\/]\?\?[\\/])/,
  Q = /^[\\/]{2}(?:[?.][\\/]|;|[^\\/]+[\\/]admin\$(?=$|[\\/]))/i;
function RHt(e) {
  return ee(e).some((n) => {
    let s = _(n);
    if (Q.test(s) || ne(s)) return !0;
    let t = s.replace(/[\\/]+/g, "/");
    if (E() === "macos" && J.test(t)) return !0;
    return se(t);
  });
}
function ee(e) {
  let n = [
    e,
    e
      .split("/")
      .filter((s, t) => s !== "." || t === 0)
      .join("/") || (e.startsWith("/") ? "/" : ""),
  ];
  if (Z.test(e) || E() === "windows")
    for (let s of C([e, Oas(e)]))
      n.push(
        ...A(S7o(s)),
        ...A(
          S7o(
            s.replace(/[^\\/]+/g, (t) => {
              let i = mZ(t);
              return i === "." || i === ".." ? i : t;
            }),
          ),
        ),
      );
  return C(n);
}
function A(e) {
  let n = N.exec(e);
  return n !== null && H(L(n, 1)) === "own_host"
    ? [e, `${n[2]}:${e.slice(n[0].length) || "\\"}`]
    : [e];
}
function H(e) {
  return c0n(`\\\\${e}\\`);
}
function ne(e) {
  if (!/^[\\/]{2}/.test(e)) return !1;
  let n = N.exec(S7o(e)),
    s = n === null ? void 0 : H(L(n, 1));
  return s === "numeric_host" || s === "odd_host";
}
function se(e) {
  if (e === "*" || e.endsWith("/*")) return !0;
  let n = E() === "macos",
    s = (d) => (n ? d.replace(/^\/private\/(etc|var|tmp|home)(\/|$)/i, "/$1$2") : d),
    t = s(e),
    i = t === "/" ? t : t.replace(/\/$/, "");
  if (i === "/") return !0;
  if (j.test(i)) return !0;
  let o = s(_(k()).replace(/[\\/]+/g, "/")).replace(/\/$/, "");
  if (os(i) === os(o)) return !0;
  let u = te(k()),
    l = C([
      o,
      u,
      ...(/^[\\/]{2}/.test(k())
        ? A(S7o(Oas(k()))).map((d) => d.replace(/[\\/]+/g, "/").replace(/\/$/, ""))
        : []),
    ]);
  if (l.some((d) => d !== o && os(i) === os(d))) return !0;
  for (let d of l) {
    let f = Y.exec(d)?.[0];
    if (
      f !== void 0 &&
      os(i.slice(0, f.length)) === os(f) &&
      Pas(d.slice(f.length), i.slice(f.length)).some((r) => r.length === 0)
    )
      return !0;
  }
  if (b(i) === "/") return !0;
  if (z.test(i)) return !0;
  return !1;
}
function _(e) {
  return Qut(_7o(Oas(e).replace(R5a, "$1:")));
}
function te(e) {
  let { canonicalHomedirByHome: n } = Cy(),
    s = n.get(e);
  if (s !== void 0) return s;
  let t = _(Ao(re(), e).resolvedPath)
    .replace(/[\\/]+/g, "/")
    .replace(/\/$/, "");
  return (n.set(e, t), t);
}
function j1o(e) {
  let n = e.split(/\/+/);
  return E() === "windows" ? [...e.split(/[\\/]+/), ...n] : n;
}
function Yrt(e) {
  let n = e.split(E() === "windows" ? /[\\/]/ : "/"),
    s = !1;
  for (let t of n) {
    if (t === "" || t === ".") continue;
    if (t === "..") {
      if (s) return !0;
    } else s = !0;
  }
  return !1;
}
function W1o(e) {
  let n = e.split(/[\\/]+/);
  return n.some((s, t) => {
    if (s !== "..") return !1;
    let i = n.slice(0, t).join("/");
    return (
      fA(i) !== -1 ||
      (i.includes("[") &&
        n
          .slice(t + 1)
          .join("/")
          .includes("]"))
    );
  });
}
function ie(e) {
  return Object.values(e.alwaysDenyRules).some((n) =>
    n?.some((s) => s === xe || s.startsWith(`${xe}(`)),
  );
}
function oe(e, n, s, t) {
  if (E() === "windows") return;
  let i = ae(e, n, s, t);
  if (
    t === "read" &&
    i?.decisionReason?.type !== "rule" &&
    W1o(e) &&
    (s.blockReadsOutsideWorkingDirectories === !0 || ie(s))
  )
    return {
      allowed: !1,
      resolvedPath: e,
      decisionReason: {
        type: "safetyCheck",
        reason: `A glob before the '..' in '${e}' is expanded by the shell before the path is opened, so the target cannot be checked against the read block (permissions.blockReadsOutsideWorkingDirectories) or the Read deny rules. Spell the path without the glob.`,
        classifierApprovable: !1,
        circuitBreaker: "outsideReadsBlocked",
      },
    };
  return i;
}
function ae(e, n, s, t) {
  let i = re(),
    o = v(e) ? e : `${n}/${e}`,
    u = "/",
    l = [];
  for (let c of o.split("/")) {
    if (c === "" || c === ".") continue;
    if (c !== "..") {
      l.push(c);
      continue;
    }
    if (l.length > 0) {
      let h = Ao(i, m(u, ...l));
      if (!h.isCanonical) return;
      (u = h.resolvedPath), (l = []);
    }
    u = b(u);
  }
  let a = m(u, ...l);
  if (t !== "read") {
    let c = { ...Hi(a), requested: o },
      h = y(c.unresolved ? a : c.landing, s, t, c);
    if (h.allowed || (h.isInWorkingDir === !0 && h.decisionReason === void 0)) return;
    let p = zit(c, s);
    return { ...h, resolvedPath: p?.carriedOut ? p.landing : a };
  }
  let { resolvedPath: d, isCanonical: f } = Ao(i, a),
    r = y(d, s, t, f ? TCt(d) : void 0);
  if (r.allowed || (r.isInWorkingDir === !0 && r.decisionReason === void 0)) return;
  return { ...r, resolvedPath: d };
}
function hK(e, n, s, t, i = !1) {
  Bba(e.length);
  let o = up(e);
  if (Q0(o, !0))
    return {
      allowed: !1,
      resolvedPath: o,
      decisionReason: { type: "other", reason: "UNC network paths require manual approval" },
    };
  if (o.startsWith("~"))
    return {
      allowed: !1,
      resolvedPath: o,
      decisionReason: {
        type: "other",
        reason: "Tilde expansion variants (~user, ~+, ~-) in paths require manual approval",
      },
    };
  if (
    o.includes("$") ||
    (E() === "windows" && o.includes("%")) ||
    o.includes("`") ||
    o.startsWith("=")
  )
    return {
      allowed: !1,
      resolvedPath: o,
      decisionReason: {
        type: "other",
        reason: "Shell expansion syntax in paths requires manual approval",
      },
    };
  if (Yrt(o))
    return (
      oe(o, n, s, t) ?? {
        allowed: !1,
        resolvedPath: o,
        decisionReason: {
          type: "other",
          reason:
            "Path contains '..' traversal after a directory segment, which may follow a symlink outside the working directory",
        },
      }
    );
  if ((t === "write" || t === "create") && G.test(o))
    return {
      allowed: !1,
      resolvedPath: o,
      decisionReason: {
        type: "other",
        reason:
          "Brace characters in write target require manual approval \u2014 bash may brace-expand to paths outside the working directory",
      },
    };
  if (fA(o) !== -1) {
    if (t === "write" || t === "create")
      return {
        allowed: !1,
        resolvedPath: o,
        decisionReason: {
          type: "other",
          reason:
            "Glob patterns are not allowed in write operations. Please specify an exact file path.",
        },
      };
    return q(o, n, s, t);
  }
  let u = v(o) ? o : m(n, o);
  return SKs(u, s, t, i && E() !== "windows" && !/(?:^|\/)\.{0,2}$/.test(o));
}
function SKs(e, n, s, t = !1) {
  if (s !== "read") {
    let a = Hi(e),
      d = a.unresolved ? e : a.landing,
      f = y(d, n, s, a),
      r = f.decisionReason,
      c =
        t &&
        a.leafIsSymlink &&
        !n.restricted &&
        (f.allowed ||
          r === void 0 ||
          (r.type === "safetyCheck" && r.circuitBreaker === void 0 && r.also === void 0))
          ? Hi(b(e))
          : void 0;
    if (c?.unresolved === !1 && c.endsUnexamined !== !0) {
      let p = V(e),
        S = O(c.landing, p),
        R = y(S, n, s, {
          unresolved: !1,
          requested: O(c.requested, p),
          spellings: c.spellings.map((w) => O(w, p)),
          landing: S,
          leafIsSymlink: !0,
        }),
        g = R.decisionReason,
        D = XA(e);
      return {
        ...R,
        ...(!f.allowed &&
          (R.allowed || (r !== void 0 && g === void 0)) && {
            allowed: !1,
            decisionReason: {
              type: "safetyCheck",
              reason: `${D} is a symbolic link; rm removes the link, not what it points to`,
              classifierApprovable: !0,
            },
          }),
        ...(a.unresolved &&
          g?.type === "safetyCheck" &&
          g.classifierApprovable &&
          g.circuitBreaker === void 0 && {
            decisionReason: {
              ...g,
              reason: `${g.reason} It is a symbolic link that could not be followed.`,
            },
          }),
        resolvedPath: c.landing,
      };
    }
    let h = f.allowed ? null : zit(a, n);
    return { ...f, resolvedPath: h?.carriedOut ? h.landing : e };
  }
  let { resolvedPath: i, isSymlink: o, isCanonical: u } = Ao(re(), e);
  return { ...y(i, n, s, u ? TCt(i) : void 0, u && o && B(n) ? Xi(e) : void 0), resolvedPath: i };
}
export {
  qYl,
  Fhe,
  hKs,
  YYl,
  XYl,
  gKs,
  JYl,
  QYl,
  TGe,
  hXt,
  qjr,
  zNd,
  yKs,
  qrt,
  Yjr,
  Xjr,
  _Ks,
  _He,
  Jjr,
  Pbe,
  hxe,
  RHt,
  j1o,
  Yrt,
  W1o,
  hK,
  SKs,
};
