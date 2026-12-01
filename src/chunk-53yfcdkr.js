// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { VD, QGt, x5a, iRt, j6 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Gfe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { lstatSync as P, statSync as J } from "fs";
import {
  delimiter as L,
  dirname as Q,
  extname as Y,
  isAbsolute as x,
  join as ee,
  resolve as te,
} from "path";
function ne() {
  return !1;
}
class T {
  resolved = new Map();
  envKey = void 0;
  cwdKey = void 0;
  skippedFolders;
  foldersReadFailed;
  namesMaybeMissed = new Set();
  vettedFolders = new Map();
  constructor(e) {
    (this.skippedFolders = e?.skippedFolders ?? new Map()),
      (this.foldersReadFailed = e?.foldersReadFailed ?? new Map());
  }
  lookup(e) {
    return this.resolved.get(e);
  }
  remember(e, n) {
    this.resolved.set(e, n);
  }
  forget(e) {
    this.resolved.delete(e);
  }
}
var D = new W(() => new T()),
  w = [".com", ".exe", ".bat", ".cmd"],
  R = 5000;
function k(e) {
  return v(e, process.hrtime.bigint());
}
function v(e, n) {
  return Number(n - e) / 1e6;
}
var A = new Set(["EACCES", "EPERM", "ENOTDIR", "ELOOP", "ENAMETOOLONG", "EINVAL"]),
  V = 600000,
  se = 250;
function uMe(e, n = "linux") {
  return n === "win32" ? e.replaceAll('"', "") : e;
}
function EJe(e) {
  if (!x(e)) return !1;
  return !0;
}
function K(e) {
  let n = uMe(e, "win32").trim();
  if (!EJe(n) || VD(n)) return null;
  let t = te(n);
  return VD(t) ? null : t;
}
function pis(e) {
  return e.split(L).flatMap((n) => {
    let t = K(n);
    return t === null ? [] : [t];
  });
}
function re(e) {
  let n = !1;
  for (let t of e)
    if (t === '"') n = !n;
    else if (t === L && n) return !0;
  return !1;
}
function ie(e, n, t) {
  return { eisdirIsFolder: "onAnyDrive", allowLocalWsl: iRt(e), report: n, singleTry: t };
}
var oe = 512;
function de(e, n, t) {
  let r = n.get(e);
  if (r === void 0) return !1;
  for (let s of r) {
    if (t.has(s.path)) continue;
    let i;
    try {
      i = P(s.path, { bigint: !0, throwIfNoEntry: !1 });
    } catch {}
    if (!i?.isDirectory() || i.dev !== s.dev || i.ino !== s.ino) return (n.delete(e), !1);
    t.add(s.path);
  }
  return !0;
}
function ae(e, n) {
  let t = n.chain;
  return t !== void 0 &&
    !n.metLink &&
    t.length > 0 &&
    t.at(-1)?.path === e &&
    t.every((r) => r.ino !== 0n)
    ? t
    : void 0;
}
function B(e, n, t, r) {
  let s = process.hrtime.bigint(),
    i = n.get(e),
    o = v(t, s),
    c = (i?.spentMs ?? 0) + (o > se ? o : 0),
    l = r || (i !== void 0 && i.stands && v(i.lastAt, s) <= V);
  return (
    n.set(e, { lastAt: s, spentMs: c, stands: l }),
    c > R ? { verdict: "stalled", missing: !1, settled: !0 } : { verdict: "unreadable" }
  );
}
function U(e, n, t, r) {
  let s = process.hrtime.bigint(),
    i = () => k(s) > R;
  if (de(e, n, t)) return (r.delete(e), { verdict: "pass", plainDir: !0 });
  let o = r.get(e),
    c = o !== void 0 && o.stands && k(o.lastAt) <= V,
    l = {};
  if (j6(e, ie(e, l, c))) {
    let u = l.unclassifiable;
    if (u === void 0) return { verdict: "refused" };
    if (i()) return { verdict: "stalled", missing: !1, settled: A.has(u) };
    if (A.has(u)) return B(e, r, s, !c && (u === "EACCES" || u === "EPERM"));
    return { verdict: "unsure", code: u };
  }
  if (l.endedMissing === !0 && i()) return { verdict: "stalled", missing: !0, settled: !1 };
  let g = l.chain?.at(-1)?.path === e;
  if (g) r.delete(e);
  let a = ae(e, l);
  if (a !== void 0) {
    if (n.size >= oe) n.clear();
    n.set(e, a);
    for (let u of a) t.add(u.path);
  }
  return { verdict: "pass", plainDir: g };
}
function S5d(e) {
  let n = D.of(F().host),
    t = Gfe("PATH");
  return (
    n.namesMaybeMissed.has(e) ||
    t === void 0 ||
    pis(t).length === 0 ||
    re(t) ||
    t.split(L).some((r) => {
      let s = uMe(r, "win32").trim();
      return K(r) === null && (VD(s) || /^(?:[\\/]|[a-zA-Z]:)|(?:^|[\\/])\.\.(?:[\\/]|$)/.test(s));
    })
  );
}
function X(e, n, t, r) {
  let s = `${n ?? ""}\x00${t ?? ""}`;
  if (e.envKey !== s)
    (e.envKey = s),
      e.resolved.clear(),
      e.skippedFolders.clear(),
      e.foldersReadFailed.clear(),
      e.namesMaybeMissed.clear();
  if (e.cwdKey !== r) (e.cwdKey = r), e.resolved.clear(), e.namesMaybeMissed.clear();
}
function rfi(e, n = !1) {
  let t = D.of(F().host),
    r = Gfe("PATH"),
    s = Gfe("PATHEXT"),
    i;
  try {
    i = process.cwd();
  } catch {
    return (t.namesMaybeMissed.add(e), null);
  }
  X(t, r, s, i);
  let o = t.lookup(e);
  if (o !== void 0)
    if (o !== null) {
      let c = Q(o),
        l =
          t.skippedFolders.get(c) === "denied"
            ? { verdict: "refused" }
            : U(c, t.vettedFolders, new Set(), new Map());
      switch (l.verdict) {
        case "stalled":
          if ((t.skippedFolders.set(c, "unreachable"), l.missing)) return o;
          if (l.settled) t.forget(e);
          break;
        case "pass": {
          let p;
          try {
            p = P(o, { throwIfNoEntry: !1 });
          } catch (g) {
            let a = b(g),
              u = (a === "EACCES" || a === "EPERM") && !x5a(c);
            if (!dn(g) && !u) return o;
          }
          if (l.plainDir) {
            if ((t.foldersReadFailed.delete(c), t.skippedFolders.get(c) === "unreachable"))
              t.skippedFolders.delete(c);
          }
          if (p !== void 0 && (p.isFile() || p.isSymbolicLink()) && !QGt(o, i, p)) return o;
          t.forget(e);
          break;
        }
        case "refused":
        case "unreadable":
        case "unsure":
          t.forget(e);
          break;
        default:
      }
    } else {
      if (!n) return o;
      t.forget(e);
    }
  if (n) t.skippedFolders.clear(), t.foldersReadFailed.clear();
  return q(e, r, s, i, t, t.vettedFolders, le);
}
function B2a(e, n) {
  let t;
  try {
    t = process.cwd();
  } catch {
    return null;
  }
  let r = D.of(F().host),
    s = Gfe("PATH"),
    i = Gfe("PATHEXT"),
    o = n === s;
  if (o) X(r, s, i, t);
  return q(e, n, i, t, new T(o ? r : void 0), r.vettedFolders, ue);
}
var le = { searchCwdFirst: !0 },
  ue = { searchCwdFirst: !1 };
function q(e, n, t, r, s, i, o) {
  if ((s.namesMaybeMissed.delete(e), e === "" || /[*?"<>|:\\/]/.test(e)))
    return (s.remember(e, null), null);
  try {
    let c = [...(o.searchCwdFirst ? [r] : []), ...pis(n ?? "")],
      l = t?.split(";").map((d) => d.trim().toLowerCase()),
      p = l === void 0 ? w : C(l).filter((d) => w.includes(d)),
      g = [...(w.includes(Y(e).toLowerCase()) ? [e] : []), ...p.map((d) => e + d)],
      a = !1,
      u = p.length < w.length || n === void 0,
      f = !1,
      z = new Set();
    for (let d of c) {
      if (s.skippedFolders.has(d)) {
        if (s.skippedFolders.get(d) === "denied") u = !0;
        else a = f = !0;
        continue;
      }
      let h = U(d, i, z, s.foldersReadFailed);
      switch (h.verdict) {
        case "pass":
          break;
        case "stalled":
          s.skippedFolders.set(d, "unreachable"), (a = f = !0);
          continue;
        case "refused":
          s.skippedFolders.set(d, "denied"), (u = !0);
          continue;
        case "unreadable":
          u = !0;
          continue;
        case "unsure":
          a = f = !0;
          continue;
        default:
      }
      let O,
        E,
        _ = process.hrtime.bigint();
      if (!h.plainDir)
        try {
          O = J(d, { throwIfNoEntry: !1 });
        } catch (y) {
          E = b(y) ?? "UNKNOWN";
        }
      if (!h.plainDir && !O?.isDirectory()) {
        if (k(_) > R) s.skippedFolders.set(d, "unreachable"), (a = f = !0);
        else if (E !== void 0)
          if (A.has(E))
            if (B(d, s.foldersReadFailed, _, !1).verdict === "stalled")
              s.skippedFolders.set(d, "unreachable"), (a = f = !0);
            else u = !0;
          else a = f = !0;
        continue;
      }
      if (!h.plainDir) s.foldersReadFailed.delete(d);
      let I = d
          .toLowerCase()
          .split(/[\\/]+/)
          .filter(Boolean),
        j = I.at(-1) === "windowsapps" && I.at(-2) === "microsoft";
      for (let y of g) {
        let S = ee(d, y),
          m,
          M = !1,
          Z = process.hrtime.bigint();
        try {
          m = P(S, { throwIfNoEntry: !1 });
        } catch (G) {
          let N = b(G),
            H = (N === "EACCES" || N === "EPERM") && j;
          if (!H) a = f = !0;
          M = H;
        }
        if (!M && m === void 0) {
          if (k(Z) > R) {
            s.skippedFolders.set(d, "unreachable"), (a = f = !0);
            break;
          }
          continue;
        }
        if (!M && !(m?.isFile() || m?.isSymbolicLink())) continue;
        if (QGt(S, r, m ?? null)) {
          a = !0;
          continue;
        }
        if (!f) s.remember(e, S);
        return S;
      }
    }
    if (a || u) s.namesMaybeMissed.add(e);
    if (!a) s.remember(e, null);
    return null;
  } catch {
    return (s.namesMaybeMissed.add(e), null);
  }
}
function PV(e, n = !1) {
  if (!ne()) return e;
  if (e.includes("/") || e.includes("\\")) return e;
  return rfi(e, n);
}
export { uMe, EJe, pis, S5d, rfi, B2a, PV };
