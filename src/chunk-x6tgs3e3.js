// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ff } from "/$bunfs/root/chunk-2k2hej3w.js";
import { $oe, YJe, up, fA } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ZZ } from "/$bunfs/root/chunk-mf6byc4a.js";
import { P_, kg, Hi, e8, Xi, M6, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { eer, zY } from "/$bunfs/root/chunk-dbp7h2th.js";
import { B8e, $Zt, VPn, UZt, qPn, xze, zbt, t6r } from "/$bunfs/root/chunk-ckpg1crf.js";
import {
  jI,
  GPn,
  ck,
  vB,
  xi,
  F8e,
  Db,
  w4,
  loo,
  r$t,
  $8e,
  Sne,
  U8e,
  Mke,
  iqo,
} from "/$bunfs/root/chunk-ant09e1p.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { hK } from "/$bunfs/root/chunk-p2nm2wdf.js";
import { tje, pa, V6n, pG, Pgt, Y5n } from "/$bunfs/root/chunk-80fdvzwc.js";
import {
  wge,
  Eze,
  lk,
  CNe,
  Pno,
  zFt,
  k4r,
  os,
  Ubt,
  Uit,
  kba,
  I4r,
  Mce,
} from "/$bunfs/root/chunk-y5yhn7bn.js";
import { QHo } from "/$bunfs/root/chunk-crzp7vyg.js";
import { Qhn } from "/$bunfs/root/chunk-9wsg5vvz.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var _n = "tengu_violin_lining";
function ypt() {
  return X(_n, { safe: !0 });
}
async function kwo(e) {
  return GPn(() =>
    xze(() =>
      $Zt(e, async () => {
        if (!ypt()) return Db(e);
        let n = await vB(e);
        if (n === ck && e.trim() !== "")
          return { kind: "too-complex", reason: "the parser gave up on the command" };
        return n === null ? { kind: "simple", commands: [], bareAssignmentNames: [] } : w4(e, n);
      }),
    ),
  );
}
async function vwo(e) {
  let n = await vB(e);
  return (
    n !== null &&
    n !== ck &&
    (zbt(n) !== void 0 || loo(e, n) || (t6r(e) !== void 0 && w4(e, n).kind !== "simple"))
  );
}
import { homedir as je } from "os";
import {
  basename as w,
  dirname as P,
  isAbsolute as ne,
  join as se,
  normalize as Qe,
  resolve as M,
  sep as W,
} from "path";
var en = 16,
  oe = 64,
  Sn = "tengu_nifty_pine";
function ie(e) {
  return iqo(e) || e === "PWD" || e === "OLDPWD" || (En.test(e) && D());
}
function Ce(e, n) {
  if (!Le.test(e)) return ie(e);
  if (!D()) return !1;
  return n === void 0 || !(e.toUpperCase() === "LANGUAGE" ? bn.test(n) : yn.test(n));
}
var An = "tengu_pure_tide";
function D() {
  return X(An, { safe: !0 });
}
var Le = /^(?:LANG|LANGUAGE|LC_[A-Z]+)$/i,
  En =
    /^(?:LOCPATH|MUSL_LOCPATH|GCONV_PATH|LOCALE_ARCHIVE(?:_\d+_\d+)?|GUIX_LOCPATH|PATH_LOCALE|NLSPATH|TEXTDOMAIN(?:DIR)?)$/,
  yn =
    /^(?:(?:C|POSIX)(?:\.(?:UTF-?8|utf-?8))?|UTF-?8|utf-?8|[a-z]{2,3}(?:_[A-Z]{2})?\.(?:UTF-?8|utf-?8)(?:@[a-z]+)?)$/,
  bn = /^[A-Za-z]{2,3}(?:_[A-Za-z]{2})?(?::[A-Za-z]{2,3}(?:_[A-Za-z]{2})?)*$/,
  Cn = /(?:^|[^A-Za-z0-9_$])(?:LANG|LANGUAGE|LC_[A-Z]+)\+?=(?:[^\s;&|<>()\\]|\\[\s\S])*?[$`]/i;
function Ln(e) {
  return D() && Cn.test(e.replace(/['"]/g, ""));
}
function Rn(e, n) {
  return (
    e.envVars.some((t) => Le.test(t.name)) || n.some((t) => Le.test(t.split(/\+?=/, 1)[0] ?? ""))
  );
}
function vn(e) {
  let n = /^([A-Za-z_][A-Za-z0-9_]*)(\+?)=(.*)$/s.exec(e);
  return n === null ? Ce("") : Ce(L(n, 1), n[2] === "+" ? void 0 : n[3]);
}
var nn = new Set(["export", "declare", "typeset", "readonly", "local", "unset"]),
  Nn = new Set([...$8e, ...r$t, ...Sne, ...U8e, ...Mke, "xargs", "parallel"]),
  Ie = [CNe, wge, Eze],
  wn = "tengu_toasty_hammock",
  On = "bot_protected_tengu_mellow_aho",
  tn = "bot_protected_tengu_dapper_hopper",
  Pn = "bot_protected_tengu_briny_trellis",
  Tn = "bot_protected_tengu_fuzzy_coral",
  In = "bot_protected_tengu_eager_summit",
  kn = 256,
  Wn = 256;
function Ke(e) {
  return e === "[" || e === "[[" || /^[A-Za-z0-9_.+:~/-]+$/.test(e);
}
async function Ewo(e, n, t, r) {
  let l = t.behavior === "ask" && pa(t.decisionReason, zY) !== void 0;
  if (e.name === Ee) {
    if (typeof n.command !== "string") return "uncertain";
    let f = await ue(n.command, r, l);
    return f === "none" && t.behavior === "ask" && pa(t.decisionReason, eer) !== void 0
      ? "uncertain"
      : f;
  }
  if (e.name !== kt) return "none";
  if (l) return "settings";
  return t.behavior === "ask" && Re(t) ? "uncertain" : "none";
}
async function $jn(e, n, t, r = !1) {
  if ((e.name !== Ee && e.name !== kt) || !bpe(n, "file") || !(await Mms(e, n, t))) return !1;
  let l = n.command;
  return !(r && e.name === Ee && typeof l === "string" && (await bvi(l)));
}
async function Mms(e, n, t) {
  try {
    let r = n.command;
    return e.name === kt && typeof r === "string" ? !Qhn(r, await tje(r)) : !e.isReadOnly(n, t);
  } catch (r) {
    return (
      i(
        Error("a served shell line's read-only check threw; the line counts as not read-only", {
          cause: r,
        }),
      ),
      !0
    );
  }
}
function Dms() {
  return {
    paths: [...zFt(), ...lk().flatMap((e) => Ie.map((n) => se(e, n)))],
    globalConfigNames: ZZ.map((e) => `.claude${e}.json`),
  };
}
var Se = {
    simctl: ["launch", "terminate", "uninstall", "get_app_container", "appinfo", "privacy"],
    open: ["-b"],
    defaults: ["read", "read-type", "write", "delete"],
  },
  sn = String.raw`(?:[a-z][a-z0-9_-]*\.){2,}claude`,
  xn = new RegExp(`^${sn}$`, "i"),
  Fn = /[|`\\(]|\$[{_]|\$BASH|<<|\bfunction\b/;
async function bvi(e) {
  if (Fn.test(e)) return !1;
  try {
    let n = await kwo(e);
    if (n.kind !== "simple" || n.bareAssignmentNames.some(ie) || B8e(e)) return !1;
    let t = [],
      r = e.replace(
        new RegExp(String.raw`(^|\s)(${sn})(?=$|[\s;&])`, "gi"),
        (a, c, o) => (t.push(o), `${c}APPID`),
      ),
      l = [],
      f = 0;
    for (let { argv: a, envVars: c, redirects: o } of n.commands) {
      if (
        c.some((p) => ie(p.name)) ||
        o.some(
          ({ op: p, target: b }) => b !== "/dev/null" && !(p === ">&" && (b === "1" || b === "2")),
        )
      )
        return !1;
      let m = a[0],
        d =
          m === "simctl"
            ? 0
            : (m === "xcrun" || m === "/usr/bin/xcrun") && a[1] === "simctl"
              ? 1
              : void 0,
        S = d === void 0 ? void 0 : a[d + 1],
        y = d !== void 0 && S !== void 0 && Se.simctl.includes(S) ? d + 1 : void 0,
        R =
          (m === "defaults" || m === "/usr/bin/defaults") &&
          a[1] !== void 0 &&
          Se.defaults.includes(a[1]),
        A = m === "open" || m === "/usr/bin/open";
      if (d === void 0 && !R && !A && m !== void 0 && m !== "sleep") return !1;
      for (let [p, b] of a.entries()) {
        if (!xn.test(b)) continue;
        l.push(b);
        let _ = a[p - 1];
        if ((y !== void 0 && p > y) || (R && p === 2) || (A && _ !== void 0 && Se.open.includes(_)))
          f += 1;
      }
    }
    return (
      t.length > 0 &&
      f === l.length &&
      t.toSorted().join(" ") === l.toSorted().join(" ") &&
      !bpe({ command: r }, "file")
    );
  } catch (n) {
    return (
      i(
        Error(
          "reading a served shell line's app identifiers threw; the line counts as naming settings",
          { cause: n },
        ),
      ),
      !1
    );
  }
}
function bpe(e, n) {
  let t = e.command;
  if (typeof t !== "string") return !0;
  let { files: r, dirs: l } = Uit(),
    f = n !== "file_or_folder",
    a = n === "own_file",
    c = l.flatMap((p) => [p, Ms(p)]),
    o = Dms(),
    m = f ? o.paths : [],
    d = [
      ...(a ? [] : [...kba(), "managed-settings"]),
      ...(f ? o.globalConfigNames : [...Ubt, ...c]),
      ...[...(a ? [] : r), ...m].flatMap((p) => [p, Ms(p)]),
    ],
    S = I4r(),
    y = f ? [...(a ? [] : Ubt), ...Ie] : r.map((p) => w(p)).filter((p) => p.includes(".")),
    R = ["", "/"],
    A = G(t);
  return R.some((p) => {
    let b = A.replaceAll("\\", p);
    if (d.some((h) => b.includes(V(h, p)))) return !0;
    let _ = S.some((h) => new RegExp(`${Wo(V(h, p))}(?![a-z0-9_])`).test(b)),
      u = y.some((h) => new RegExp(`(?<![a-z0-9_])${Wo(V(h, p))}(?![a-z0-9_])`).test(b));
    if (!f) return _ || u;
    return (
      (u && (_ || c.some((h) => b.includes(V(h, p))))) ||
      (a ? [] : [...S, ...c]).some((h) =>
        new RegExp(
          `${Wo(V(h, p))}(?![a-z0-9_-])(?=((?:/+(?:\\.(?![a-z0-9_.-]))?)*))\\1(?!\\.?[a-z0-9_-])`,
        ).test(b),
      )
    );
  });
}
function V(e, n) {
  return G(e).replaceAll("\\", n);
}
function G(e) {
  return os(Ff(e)).replace(/['"`]/g, "");
}
function Re(e) {
  let n = e.decisionReason;
  if (n?.type === "subcommandResults") {
    for (let t of n.reasons.values()) if (t.behavior === "ask" && Re(t)) return !0;
    return !1;
  }
  if (n === void 0) return e.blockedPath === void 0;
  if (n.type === "sandboxOverride") return n.replaces !== void 0 && Re(n.replaces);
  if (n.type === "safetyCheck" && !zY(n)) return eer(n) || e.blockedPath === void 0;
  return n.type === "other";
}
async function ue(e, n, t = !1, r = X(tn, { safe: !0 }), l = !1) {
  let f = qPn(),
    { result: a, fired: c } = await VPn(f, () => kwo(e));
  if (a.kind !== "simple")
    return c && !f && (await UZt(() => ue(e, n, t, r, l))) === "settings"
      ? "settings"
      : "uncertain";
  let o =
      a.bareAssignmentNames.some(ie) ||
      a.laterLoopPassesDiffer === !0 ||
      Y5n(a.commands) ||
      B8e(e) ||
      (await vwo(e)),
    m = dn(n, l),
    d = m.directories;
  o ||= m.unknown;
  let S = d.length > 1,
    y = !1,
    R = !0,
    A = !1,
    p = !1,
    b = 0,
    _ = 0,
    u = 1 / 0,
    h = !1,
    F = [...Ubt, ...Pno, ...Ne()].map(N),
    B = [...Uit().dirs, P(QHo())],
    O = fA(e) !== -1 && (bpe({ command: e }, "file_or_folder") || /claude~\d/.test(V(e, ""))),
    T = !1,
    q = !0,
    fn = X(Pn, { safe: !0 }),
    xe = [],
    ae = 0,
    mn = a.hasLoop !== !1 && X(wn, { safe: !0 }),
    pn = Ln(e),
    me = X(Tn, { safe: !0 }),
    Fe = !1,
    De = 0;
  for (let Y of a.commands) {
    let { simple: g, wrapperWords: Me, pathSpelled: pe, doubt: gn } = ke(Y);
    if (gn || Mn(g) || (pn && Rn(g, Me)) || A) o = !0;
    let Ge = d,
      k = fe(g, d, r),
      H = k !== void 0 && K(g),
      ge = H && !p ? await ue(e, n, t, !1, l) : "none";
    if (ge === "settings") return ge;
    if (((o ||= ge === "uncertain"), k !== void 0 && mn)) o = !0;
    if (k === "unknown") {
      if (((R = !1), !y && S && fe(g, [n], r) !== "unknown")) {
        (y = !0), (o = !0);
        let s = await ue(e, n, t, r, !0);
        if (s === "settings") return s;
      }
    } else if (k !== void 0) {
      if (((d = k), g.argv.slice(1).some(We))) R = !1;
    }
    if (k !== void 0 && !rn(g)) (R = !1), (A = !0);
    let I = V6n(g);
    if (I.writesUnseen) o = !0;
    let Ue = !I.known && k === void 0 && g.argv.length > 0;
    if (Ue) q = !1;
    p ||= H;
    let hn = Oe(g) ? Ge : d;
    if (H || I.written.length > 0) b += H && !Oe(g) ? 2 : 1;
    if ((p && b > 1) || (H && !q)) o = !0;
    let z = (s) => (ne(s) || s.startsWith("~") ? [n] : hn);
    if (fn) {
      let s = un(g, pe, z);
      xe.push(a.hasLoop !== !1 && s.places ? { ...s, collides: !0 } : s);
    }
    let { argv: he, argvUnquotedGlob: $e } = Y,
      J =
        $e?.length === he.length && Y.carveOutMayDesyncQuoteScan !== !0
          ? new Set([...he.filter((s, v) => $e[v] === !0).flatMap((s) => ce(s)), ...I.landings])
          : void 0,
      Q = Y.hasUnquotedGlob || F8e(Y),
      Be = (s, v) => {
        if (!me || o || g.argv[0] === "[[" || !(J?.has(s) ?? Q) || !/[*?[]/.test(s)) return !1;
        return (De++, De > Wn || qe(s, v));
      },
      He = (s, v) => Two(s, v) || Be(s, v);
    if (k !== void 0 && g.argv.slice(1).some((s) => d.some((v) => Be(s, v)))) Fe = !0;
    let ze = g.argv.indexOf("--");
    if (
      me &&
      g.argv[0] === "set" &&
      g.argv
        .slice(1, ze === -1 ? void 0 : ze)
        .some(
          (s) =>
            /dot|4|glob|brace|ccl/i.test(s.replaceAll("_", "")) ||
            xi(s) ||
            ((J?.has(s) ?? Q) && /[*?[]/.test(s)),
        )
    )
      o = !0;
    let ee = [
        ...Me,
        ...(I.known && !pe ? [] : g.argv.slice(1)),
        ...g.envVars.map((s) => s.value),
      ].flatMap((s) => ce(s)),
      _e = K(g) || Ue || pe;
    if (r && _e) _ += K(g) && U(g.argv, (s) => !s.startsWith("-")) > 3 ? 2 : 1;
    let le = g.redirects.map(({ target: s }) => s),
      Ve =
        r &&
        [...he, ...le].some((s) => fA(s) !== -1) &&
        (O ||
          I4r().some((s) => d.flatMap(we).some((v) => v.includes(W + s + W))) ||
          [...B, ...Ne().map(P)].some((s) => an(s, d)));
    if (
      ((h ||= k !== void 0 && !H && g.argv.some(Z)),
      r &&
        [
          ...I.written,
          ...I.landings,
          ...ee,
          ...[...g.argv, ...le]
            .flatMap((s) => ce(s))
            .filter(
              (s) =>
                $oe.test(N(s)) || (N(s).startsWith(".") && (Pno.includes(N(s)) || x(w(s), Pno))),
            ),
        ].some(
          (s) =>
            (Z(s) || ((h || p) && !ne(s))) &&
            (F.includes(N(s)) ||
              be(s, B, d, le.includes(s) || (J?.has(s) ?? Q)) ||
              ((le.includes(s) || (J?.has(s) ?? Q)) &&
                x(w(s), F) &&
                (w(s).startsWith(".") || (Ve && on(s)) || be(P(s), B, d, !0))) ||
              ($oe.test(N(s)) && (Z(s) || /^(?:claude|remote)~|\.jso$/.test(N(s))))),
        ))
    )
      u = Math.min(u, _e ? 2 : 1);
    if (
      ((o ||= _ >= u),
      (o ||=
        r &&
        _e &&
        ee.some((s) => Z(s) && fA(N(s)) === -1) &&
        ee.some(
          (s) =>
            F.includes(N(s)) ||
            be(s, B, d, J?.has(s) ?? Q) ||
            $oe.test(N(s)) ||
            ((Ve || w(s).startsWith(".")) && x(w(s), F)),
        ) &&
        ln(
          { ...g, argv: g.argv.filter((s) => Z(s) || ne(s) || s.startsWith("~") || fA(s) === -1) },
          Ge,
        ) !== void 0),
      !I.known && k === void 0 && g.argv.length > 0 && (Fe || d.some((s) => Two(".", s))))
    )
      o = !0;
    if (!R && ee.some((s) => s !== "" && !ne(s) && !s.startsWith("~") && He(s, M(n, ".claude"))))
      o = !0;
    for (let s of [...ee, ...I.landings]) if (s !== "" && z(s).some((v) => He(s, v))) o = !0;
    for (let s of I.written) {
      if ((ae++, ae > oe)) return "uncertain";
      if (xi(s) || (z(s) === d && !R)) o = !0;
      for (let v of z(s)) {
        let Ze = ve(s, v);
        if (Ze === "settings") return "settings";
        if (Ze === "uncertain" || (me && qe(s, v))) o = !0;
      }
    }
    for (let s of I.copySources) {
      if ((ae++, ae > oe)) return "uncertain";
      if (z(s).some((v) => ve(s, v) === "settings")) T = !0;
      if (z(s).some((v) => Un(s, v))) o = !0;
    }
  }
  if (o || cn(xe) || (t && !(T && q && !S))) return "uncertain";
  return "none";
}
var Ae = new Set(["HOME", "CDPATH", "PWD", "OLDPWD"]),
  Dn = /^-[^-]*[CD]|^--chd/;
async function Lms(e, n, t = X(tn, { safe: !0 }), r = !1) {
  let l = await kwo(e);
  if (l.kind !== "simple" || l.hasLoop !== !1) return "unparsed";
  let f = !1,
    a = l.bareAssignmentNames.some((A) => Ae.has(A)),
    c = dn(n, r),
    o = c.directories,
    m = !1,
    d = c.unknown,
    S = [];
  for (let A of l.commands) {
    if (
      A.envVars.some((O) => Ae.has(O.name)) ||
      A.argv.some((O) => O.includes("=") && Ae.has(O.split(/\+?=/, 1)[0] ?? ""))
    )
      a = !0;
    let { simple: p, wrapperWords: b } = ke(A),
      _ = d,
      u = o,
      h = fe(p, o, t);
    if (
      ((f ||= h !== void 0 && K(p)),
      (m ||= h === "unknown" && c.directories.length > 1 && fe(p, [n], t) !== "unknown"),
      h === "unknown" || (h !== void 0 && (a || p.argv.slice(1).some(We))))
    )
      d = !0;
    if (h !== void 0 && !rn(p)) d = !0;
    if (h !== void 0 && h !== "unknown") o = h;
    let F = b.some((O) => Dn.test(O)),
      B = Oe(p) ? u : o;
    for (let O of [
      { list: A.argv, directories: F ? [] : B, mayBeElsewhere: _ || F },
      {
        list: [
          ...A.envVars.map((T) => T.value),
          ...A.redirects.filter((T) => T.op !== "<<" && T.op !== "<<<").map((T) => T.target),
        ],
        directories: o,
        mayBeElsewhere: _,
      },
    ])
      for (let T of O.list)
        for (let q of ce(T))
          S.push({ word: q, directories: O.directories, mayBeElsewhere: O.mayBeElsewhere });
  }
  let y = f ? await Lms(e, n, !1, r) : [],
    R = m ? await Lms(e, n, t, !0) : [];
  return typeof y === "string" ? y : [...y, ...(typeof R === "string" ? [] : R), ...S];
}
function ce(e) {
  return [
    e,
    ...(e.includes("=") ? [e.slice(e.indexOf("=") + 1)] : []),
    ...(/^-[^-]./.test(e) ? Array.from({ length: e.length - 2 }, (n, t) => e.slice(t + 2)) : []),
  ];
}
function ke(e) {
  let [n, ...t] = e.argv;
  if (n === void 0) return { simple: e, wrapperWords: [], pathSpelled: !1, doubt: !1 };
  let r = [jI(n), ...t],
    l = pG(Pgt(r)),
    f = r.length - l.length,
    a = f >= 0 && l.every((d, S) => d === r[f + S]),
    c = a ? r.slice(0, f) : r,
    o = a && f === 0 ? n : l[0],
    m = o === void 0 ? void 0 : jI(o);
  return {
    simple: a && f === 0 && n === r[0] ? e : { ...e, argv: l, text: Cr(l) },
    wrapperWords: c,
    pathSpelled: n !== r[0] || (o !== void 0 && o !== m) || c.some((d) => d !== jI(d)),
    doubt:
      !a ||
      !Ke(n) ||
      [...c, ...(o === void 0 ? [] : [o])].some(xi) ||
      c.some((d) => (d.startsWith("-") && d !== "-" && d !== "--") || vn(d)) ||
      (o !== void 0 && m !== void 0 && (!Ke(o) || m.startsWith("-") || Nn.has(m))),
  };
}
function Mn(e) {
  let [n, ...t] = e.argv;
  return (
    e.envVars.some((r) => Ce(r.name, r.isAppend ? void 0 : r.value)) ||
    (n !== void 0 && Xe.has(n) && e.envVars.length > 0 && D()) ||
    (n !== void 0 &&
      (nn.has(n) || (Xe.has(n) && D())) &&
      t.some((r) => {
        let l = r.split(/\+?=/, 1)[0] ?? "";
        return (
          xi(l) || ie(l) || (/[*?[]/.test(l) && D()) || (Gn.has(n) && /^[-+].*n/.test(r) && D())
        );
      }))
  );
}
var Xe = new Set([...nn, "integer", "float", "private"]),
  Gn = new Set(["declare", "typeset", "local"]);
function ve(e, n) {
  let t = hK(e, n, Bd(), "write");
  if (t.allowed) return "none";
  if (t.decisionReason?.type === "safetyCheck") {
    if (zY(t.decisionReason)) return "settings";
    return eer(t.decisionReason) ? "uncertain" : "none";
  }
  if (t.decisionReason?.type !== "other") return "none";
  return Two(e, n) ? "settings" : "uncertain";
}
function Un(e, n) {
  let t = hK(e, n, Bd(), "write");
  return !t.allowed && t.decisionReason?.type === "safetyCheck" && eer(t.decisionReason);
}
function Two(e, n) {
  let t = M(n, up(E() === "windows" ? e.replaceAll("\\", "/") : e)),
    r = Mce(t, [t]);
  return !r.safe && zY(r);
}
function qe(e, n) {
  if (e.length > kn) return /[*?[]/.test(e);
  if (fA(e) === -1) return !1;
  let t = e.split(/[\\/]/),
    r = t.at(-1) ?? "",
    l = I4r();
  if (
    xi(e) ||
    up(e).startsWith("~") ||
    /[[\]]/.test(e.replaceAll(/\[\[\.\.\.[\w-]+\]\]|\[[!^]?[\w.-]*\]/g, "")) ||
    t.some((o) =>
      x(
        o,
        o.startsWith(".") && (!o.includes("[") || /\[(?:[!^]|[^\]]*\.)/.test(o)) ? [...l, ".."] : l,
      ),
    ) ||
    (r.startsWith(".") && x(r, Dms().globalConfigNames)) ||
    (x(r, [...Ubt, ...Ie]) && Two(P(e), n))
  )
    return !0;
  let f = os(M(n, up(e))).split(/[\\/]/),
    a = f.slice(0, -1).findIndex((o) => /^\*\*+$/.test(o));
  return [...Ne(), ...Uit().dirs].some((o) => {
    let m = os(o).split(/[\\/]/);
    if (a === -1) return ye(f, m) && m.some((S, y) => f[y] !== S);
    let d = m.slice(a);
    return (
      ye(f.slice(0, a), m.slice(0, a)) &&
      d.some(
        (S, y) => !d.slice(0, y).some((R) => R.startsWith(".")) && ye(f.slice(a + 1), d.slice(y)),
      )
    );
  });
}
function ye(e, n) {
  return n.every((t, r) => e[r] === t || x(e[r] ?? "", [t]));
}
function x(e, n) {
  let t = os(e);
  if (fA(t) === -1) return !1;
  let r = t.replaceAll(/\[[!^]?[\w.-]*\]/g, "?"),
    l = It(t, "]") > 1 || r.includes("["),
    f = t.slice(0, fA(t)),
    a = r.lastIndexOf("*"),
    c = r.slice(a + 1),
    o = new RegExp(
      `^${Wo(a === -1 ? r : `${r.slice(0, r.indexOf("*"))}*${c}`)
        .replaceAll("\\*", ".*")
        .replaceAll("\\?", ".")}$`,
      "s",
    );
  return n.some((m) => {
    let d = os(m);
    return (
      (l ? d.startsWith(f) : o.test(d)) &&
      (t.startsWith(".") || (!l && /[^?]/.test(c)) || !d.startsWith("."))
    );
  });
}
function fe(e, n, t) {
  let [r, ...l] = e.argv;
  if (r === "popd") return "unknown";
  if (K(e)) return t ? ln(e, n) : void 0;
  if (r !== "cd" && r !== "chdir" && r !== "pushd") return;
  let f = [],
    a = !1;
  for (let d of l) {
    if (!a) {
      if (d === "--") {
        a = !0;
        continue;
      }
      if (d.startsWith("-") && d !== "-") continue;
      a = !0;
    }
    f.push(d);
  }
  let c = f[0];
  if (c === void 0) return r === "pushd" ? "unknown" : Te(n, [je()]);
  if (
    f.length > 1 ||
    c === "-" ||
    (r === "pushd" && /^[+-]\d+$/.test(c)) ||
    xi(c) ||
    ve(c, n[0] ?? je()) === "uncertain"
  )
    return "unknown";
  let o = up(c),
    m = ne(o) ? [o] : n.map((d) => M(d, o));
  return Te(n, [...m, ...m.flatMap(te)]);
}
function rn(e) {
  let [n, ...t] = e.argv;
  if (n !== "cd" && n !== "chdir" && n !== "pushd") return !0;
  if (!X(Sn, { safe: !0 })) return !0;
  let r = [],
    l = !1;
  for (let f of t) {
    if (!l) {
      if (f === "--") {
        l = !0;
        continue;
      }
      if (f.startsWith("-") && f !== "-") {
        if (!/^-[qsLP]+$/.test(f)) return !1;
        continue;
      }
      l = !0;
    }
    r.push(f);
  }
  return r.length < 2 && (r[0] === void 0 || !/^[+-]\d+$/.test(r[0]));
}
function We(e) {
  let n = !1;
  for (let t of e.split(/[\\/]/))
    if (t === "..") {
      if (n) return !0;
    } else if (t !== "" && t !== ".") n = !0;
  return !1;
}
function Ne() {
  let e = k4r(lk());
  return [...Uit().files, ...e.bodies, ...e.vouchers, QHo()];
}
function N(e) {
  return Aa(G(w(Qe(e)).slice(0, 255)));
}
function be(e, n, t, r) {
  let l = N(e);
  return n.some((f) => (N(f) === l || (r && on(e) && x(l, [w(f)]))) && an(P(f), t));
}
function on(e) {
  return /^\.\.?$/.test(w(P(Qe(e))));
}
function an(e, n) {
  let t = we(e);
  return n.flatMap(we).some((r) => t.some((l) => r.startsWith(l)));
}
function we(e) {
  return [e, ...te(e)].map((n) => G(se(n, W)));
}
function Z(e) {
  return e.split(/[\\/]/).includes("..");
}
function K(e) {
  return /^g?mv$/i.test(jI(e.argv[0] ?? ""));
}
function Oe(e) {
  return K(e) && e.argv.length === 3;
}
function ln(e, n) {
  let t = e.argv.slice(1),
    r = V6n({ ...e, argv: ["mv", ...t], redirects: [] }),
    l = t.some((m) => m.startsWith("-")),
    f = l ? r.written : t.slice(-1),
    a = (l ? [...r.written, ...r.landings] : t.slice(0, -1)).filter(
      (m) => w(m) !== "." && w(m) !== "..",
    );
  if (t.length > oe || a.length > 2 * oe || t.some(de)) return "unknown";
  let c = C([...n, ...n.flatMap(te)]),
    o = new Set();
  for (let m of c)
    for (let d of a) {
      let S = M(m, up(d));
      for (let y of [S, ...te(S)]) {
        let R = G(y + W);
        for (let A of c) {
          if (!G(A + W).startsWith(R)) continue;
          let p = A.split(W).slice(y.split(W).length);
          for (let b of f) {
            let _ = M(m, up(b));
            if ((o.add(se(_, ...p)), o.add(se(_, w(S), ...p)), o.size > en)) return "unknown";
          }
        }
      }
    }
  return o.size === 0 ? void 0 : Te(n, [...o, ...[...o].flatMap(te)]);
}
var Pe = { writes: [], names: [], folders: [], places: void 0, unplaced: !1, collides: !1 };
function de(e) {
  return xi(e) || fA(e) !== -1 || up(e).startsWith("~");
}
function Ye(e) {
  return /^\.\.?$/.test(w(e));
}
function j(e, n) {
  return n.map((t) => M(t, up(e)));
}
function un(e, n, t) {
  let [r = "", ...l] = e.argv,
    f = r && jI(N(r)),
    a = C([f, f.replace(/^g/, "")]).map((u) =>
      u === r ? e : { ...e, argv: [u, ...l], text: Cr([u, ...l]) },
    );
  for (let u of a.filter((h) => h !== e)) {
    let h = ke(u);
    if (h.doubt) return { ...Pe, places: [], unplaced: !0 };
    if (h.wrapperWords.length > 0) return un(h.simple, !0, t);
  }
  let c = a.map(V6n).find((u) => u.known) ?? V6n(e),
    o = /^g?cp$/.test(f),
    m = l.some((u) => fA(u) === 0),
    d =
      /^g?mv$/.test(f) ||
      (o &&
        (m ||
          l.some(
            (u) =>
              u.startsWith("-") &&
              !/^-[finpuv]+$|^--(?:force|no-clobber|preserve|update|verbose)$/.test(u),
          ))),
    S = e.redirects.map(({ target: u }) => u),
    y =
      !n && ["mkdir", "mv", "rm", "rmdir"].includes(r)
        ? c.written.filter((u) => !S.includes(u) && !/(?:^|[\\/])\.{0,2}$/.test(u))
        : [],
    R = c.landings.filter((u) => !m && fA(w(u)) !== -1 && !Ye(P(u))),
    A = [...c.written, ...c.landings.filter((u) => !R.includes(u))],
    p = l.some((u) => /^-[^-]*t|^--t/.test(u)),
    b = l.filter((u) => c.written.includes(u)),
    _ = c.copySources.length > 0 ? c.copySources : C(p ? b : b.slice(0, -1));
  return {
    writes: [
      ...A.filter((u) => !y.includes(u)).flatMap((u) => j(u, t(u))),
      ...A.filter(Z).flatMap(t),
    ],
    names: y.flatMap((u) => j(u, t(u))),
    folders: R.flatMap((u) => j(P(u), t(u))),
    places: d ? c.landings.flatMap((u) => j(Ye(P(u)) ? u : P(u), t(u))) : void 0,
    unplaced:
      c.writesUnseen || (d && l.some((u) => u.startsWith("--e"))) || A.some((u) => de(u) || We(u)),
    collides:
      d &&
      (_.some((u) => de(P(u))) ||
        (_.length > 1 && c.writesUnseen) ||
        C(_.map((u) => YJe(N(u)))).length < _.length ||
        (C(_.map((u) => P(u))).length > 1
          ? _.some(de) || Je(_, c.landings, t)
          : (U(l, (u) => _.includes(u)) > 1 ||
              l.some((u) => !u.startsWith("-") && !_.includes(u) && !c.written.includes(u))) &&
            X(On, { safe: !0 }) &&
            C([..._, ...c.landings].flatMap(t)).some((u) => Je(_, c.landings, () => [u])))),
  };
}
function Je(e, n, t) {
  let r = n.flatMap((l) => j(l, t(l)));
  return cn([
    { ...Pe, writes: r, places: r },
    { ...Pe, writes: e.flatMap((l) => j(l, t(l))) },
  ]);
}
function cn(e) {
  if (e.some((a) => a.collides)) return !0;
  let n = e.filter(({ writes: a, names: c, unplaced: o }) => o || a.length + c.length > 0);
  if (n.length < 2 || n.every(({ places: a }) => !a)) return !1;
  let t = C(
    n.flatMap(({ writes: a, names: c, folders: o, places: m = [] }) => [...a, ...c, ...o, ...m]),
  );
  if (n.some((a) => a.unplaced) || t.length > 2 * oe) return !0;
  let r = new Map();
  for (let a of t) {
    let c = e8(a),
      o = [...c.paths];
    if (
      kg(re(), a, { ...P_(), onHop: ({ composed: d }) => o.push(d) }) !== void 0 ||
      !c.vetted ||
      c.linkTextClimbs ||
      o.some((d) => /^\/(?:proc|dev\/fd)\//.test(d))
    )
      return !0;
    r.set(
      a,
      o.map((d) =>
        G(se(d, W))
          .split(W)
          .map((S) => YJe(Aa(S)))
          .join(W),
      ),
    );
  }
  let l = (a) => a.flatMap((c) => r.get(c) ?? []),
    f = n.map((a) => ({
      writes: l(a.writes),
      names: l(a.names),
      folders: l(a.folders),
      places: l(a.places ?? []),
    }));
  return f.some((a) =>
    f.some(
      (c) =>
        c !== a &&
        a.places.some(
          (o) =>
            c.writes.some((m) => m.startsWith(o)) ||
            c.names.some((m) => m !== o && m.startsWith(o)) ||
            c.folders.some((m) => o.startsWith(m)),
        ),
    ),
  );
}
function te(e) {
  try {
    return Xi(e).filter((n) => n !== e);
  } catch {
    return [];
  }
}
function dn(e, n) {
  if (n || !X(In, { safe: !0 })) return { directories: [e], unknown: !1 };
  try {
    let t = Hi(e);
    return { directories: C([e, ...M6(t)]), unknown: t.unresolved || t.endsUnexamined === !0 };
  } catch {
    return { directories: [e], unknown: !0 };
  }
}
function Te(e, n) {
  let t = C([...e, ...n]);
  return t.length > en ? "unknown" : t;
}
export { ypt, kwo, vwo, Ewo, $jn, Mms, Dms, bvi, bpe, Lms, Two };
