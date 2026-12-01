// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ke, Pr, s8, yy, zr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { kb, Ut, t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lo, Ti } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { QDn } from "/$bunfs/root/chunk-1qref4py.js";
import { ELe, L8, dL, N2, SYt, hWe, wJ, gFl, pLr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Cne, fIn } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { DHe } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import * as h from "path";
var Me = 1000,
  Ne = 500,
  Oe = 300,
  je = 2000,
  de = 30000,
  Z = 60000,
  fe = "<skill-watcher-idle-wake>",
  Te = 5000,
  We = 600000,
  Ge = 40000,
  De = 2000,
  he = !0;
async function Be(a) {
  let g = await hWe(Pr(), a),
    c = ke(),
    b = c !== Pr() && !QDn() ? await hWe(c, a) : [],
    S = new Map();
  for (let _ of [...g, ...b]) S.set(_.name, _.type === "prompt" ? (_.contentHash ?? "") : "");
  return S;
}
function He(a) {
  let g = a?.stabilityThreshold ?? Me,
    c = a?.pollInterval ?? Ne,
    b = a?.reloadDebounce ?? Oe,
    S = a?.chokidarInterval ?? je,
    _,
    A = a?.getFingerprint ?? (() => Be(_)),
    p = a?.now ?? Date.now,
    N = a?.lastInteractionTime ?? yy,
    O = a?.onInteraction ?? s8,
    T = ze(),
    u = Number.NEGATIVE_INFINITY;
  function I() {
    (u = p()), T.emit();
  }
  let V = L8.subscribe(I),
    v = null,
    pe = 0,
    j = !1,
    D = new Map(),
    F,
    ee = 0,
    we = new Set(),
    R = null,
    E = null,
    W = null,
    te = null,
    L = !1,
    Se = new Set(),
    y = [],
    M = 0,
    Y = new Set(),
    G = null,
    ne = !1,
    k = !1,
    B = null,
    z = null,
    oe;
  async function Re(e, o) {
    if (ne || k || K()) return;
    if (((ne = !0), (oe = e), (_ = o), !B))
      B = gFl(() => {
        dL(), T.emit();
      });
    let n = ++M,
      m = await me(o);
    if (k || n !== M) return;
    if (((y = m), (ee = p()), y.length === 0)) {
      se();
      return;
    }
    if (((G = await A().catch(() => null)), k || n !== M)) return;
    t(`Watching for changes in skill/command directories: ${y.join(", ")}...`), (v = x(S));
    let f = v,
      r = new Promise((P) => f.once("ready", () => P()));
    if ((await ue(r, De), k || n !== M)) return;
    if (he) se();
    z = Ut(Q);
  }
  function x(e) {
    (pe = p()), (j = !1), ie();
    let o = SYt("userSettings", "skills"),
      n = PL.watch(y, {
        persistent: !0,
        ignoreInitial: !0,
        depth: 2,
        awaitWriteFinish: { stabilityThreshold: g, pollInterval: c },
        ignored: (f, r) => {
          if (r && !r.isFile() && !r.isDirectory() && !r.isSymbolicLink()) return !0;
          if (/(?:^|[/\\])\.git(?:[/\\]|$)/.test(f)) return !0;
          if ((f.includes(fIn) || !h.isAbsolute(f)) && h.relative(o, f).split(h.sep)[0] === fIn)
            return !0;
          if (r?.isFile()) return !f.endsWith(".md");
          return !1;
        },
        ignorePermissionErrors: !0,
        usePolling: he,
        interval: e,
        atomic: !0,
      });
    n.on("add", X), n.on("change", X), n.on("unlink", X);
    let m = !1;
    return (
      n.on("unlinkDir", (f) => {
        let r = y.find((P) => h.resolve(P) === h.resolve(f));
        if (r !== void 0) (m = !0), (j = !1), D.set(r, !1), ie();
      }),
      n.once("ready", () => {
        let f = n.getWatched();
        if (((j = !m && y.every((r) => h.resolve(r) in f)), j)) {
          for (let r of D.keys()) ve(r);
          clearTimeout(F);
        }
      }),
      n.on("error", (f) => t(`[skills] watcher error: ${d(f)}`, { level: "warn" })),
      n
    );
  }
  function ie() {
    if ((clearTimeout(F), D.size === 0)) return;
    let e = L ? de : S,
      o = setTimeout(async () => {
        let n = new Set();
        for (let r of D.keys()) if (await ge(re(), void 0, r)) n.add(r);
        if (o !== F) return;
        let m = v?.getWatched() ?? {},
          f = !1;
        for (let [r, P] of D) {
          let ce = n.has(r);
          if (((f ||= ce && !(P && h.resolve(r) in m)), P && ce)) ve(r);
          else D.set(r, ce);
        }
        if (f) q(), (v = x(e));
        else ie();
      }, e);
    o.unref?.(), (F = o);
  }
  async function q() {
    try {
      await v?.close();
    } catch (e) {
      i(Ze(H(e), "skillChangeDetector: could not close a watcher; went on without closing it"));
    }
  }
  async function Ee() {
    try {
      if (QDn()) return;
      let e = s.CLAUDE_CODE_REMOTE ? h.join(SYt("userSettings", "skills"), Cne) : void 0,
        o = [];
      for (let n of await me(_)) {
        if (y.includes(n) || n === e) continue;
        let m = await re()
          .readdir(n)
          .catch(() => []);
        if (k) return;
        if (m.length === 0 || we.has(n)) continue;
        if ((we.add(n), !(await Ie(n)))) o.push(n);
      }
      if (k || QDn()) return;
      for (let n of o) if (!y.includes(n)) D.set(n, !0);
      await Ce(o);
    } catch (e) {
      i(Ze(H(e), "skillChangeDetector: look for new folders failed; went on without them"));
    }
  }
  function ve(e) {
    D.delete(e), X(e);
  }
  function se() {
    (te ??= O(() => {
      if (Math.abs(p() - ee) >= S) (ee = p()), Ee();
      if (L)
        W ??= setTimeout(() => {
          (W = null), ye();
        }, 0);
    })),
      le();
  }
  function ye() {
    try {
      Pe();
    } catch (e) {
      i(Ze(H(e), "skillChangeDetector: idle check failed; will check again later"));
    }
    le();
  }
  function le() {
    if (k || !v || L || E !== null) return;
    let e = Z - (p() - N()) + 1,
      o = e < Te ? Te : e <= Z ? e : Z + 1;
    (E = setTimeout(() => {
      (E = null), ye();
    }, o)),
      E.unref?.();
  }
  function Pe() {
    if (k || !v) return;
    let e = p() - N() > Z;
    if (e === L) return;
    L = e;
    let o = e ? de : S;
    t(`[skills] ${e ? "idle" : "active"} \u2014 switching poll interval to ${o}ms`);
    let n = !1;
    if (j && (e || p() - pe <= We))
      try {
        v.setPollInterval(o), (n = !0);
      } catch (m) {
        i(
          Ze(
            H(m),
            "skillChangeDetector: could not change the poll interval in place; built a new watcher instead",
          ),
        );
      }
    if (!n) t("[skills] building a new watcher for the switch"), q(), (v = x(o));
    if (!e) _e(fe), le();
  }
  async function Ae() {
    if (!ne || k) return;
    let e = await me(_);
    if (k) return;
    await Ce(e);
  }
  async function Ce(e) {
    let o = C([...y, ...e]);
    if (o.length === y.length) return;
    let n = ++M;
    (y = o),
      t(`[skills] now watching skill/command directories: ${y.join(", ")}`),
      q(),
      (v = x(L ? de : S));
    let m = v,
      f = new Promise((r) => m.once("ready", () => r()));
    if ((await ue(f, De), k || n !== M)) return;
    if (he) se();
    z ??= Ut(Q);
  }
  function Q() {
    if (((k = !0), z)) z(), (z = null);
    if (B) B(), (B = null);
    if (E) clearTimeout(E), (E = null);
    if (W) clearTimeout(W), (W = null);
    clearTimeout(F), (F = void 0), te?.(), (te = null);
    let e = q();
    if (((v = null), R)) clearTimeout(R), (R = null);
    return (Y.clear(), V(), T.clear(), e);
  }
  function X(e) {
    t(`Detected skill change: ${e}`),
      l("tengu_skill_file_changed", { source: w("chokidar") }),
      Fe(e),
      _e(e);
  }
  function Fe(e) {
    let o = e.split(/[/\\]/).some((f, r, P) => f === Cne && P[r - 1] === "skills"),
      n = p() - u <= Ge,
      m = `${o}:${n}`;
    if (Se.has(m)) return;
    Se.add(m),
      J("info", "skill_watch_saw_change", {
        in_synced_skills_folder: o,
        within_40s_of_announced_reload: n,
      });
  }
  function _e(e) {
    if ((Y.add(e), R)) clearTimeout(R);
    R = setTimeout(async () => {
      R = null;
      let o = [...Y];
      Y.clear();
      let n = o.length === 1 && o[0] === fe;
      if (!n) {
        let r = o.find((P) => P !== fe) ?? o[0];
        if (await Ie(r)) {
          t(`ConfigChange hook blocked skill reload (${o.length} paths)`);
          return;
        }
      }
      wJ();
      let m = await A().catch(() => null);
      if (m === null) {
        N2(), ELe(), be();
        return;
      }
      if (G !== null && m.size === G.size && [...G].every(([r, P]) => m.get(r) === P) && n) {
        ELe();
        return;
      }
      N2(),
        ELe(),
        await pLr().catch((r) =>
          t(`[skills] re-reading the moved directory's skills failed: ${d(r)}`, { level: "warn" }),
        ),
        (G = m),
        be();
    }, b);
  }
  function Ie(e) {
    if (!oe)
      return (
        i(Error("skillChangeDetector: ConfigChange hook gate not wired")), Promise.resolve(!0)
      );
    return oe("skills", e);
  }
  function be() {
    try {
      T.emit();
    } catch (e) {
      for (let o of e instanceof AggregateError ? e.errors : [e])
        i(Ze(H(o), "skillChangeDetector: subscriber threw during reload"));
    }
  }
  function Le() {
    if (k) return;
    V(), (V = L8.subscribe(I));
  }
  return {
    initialize: Re,
    dispose: Q,
    rehome: Ae,
    [Symbol.asyncDispose]: Q,
    subscribe: T.subscribe,
    rebridgeSkillsChanged: Le,
    _checkIdleTransitionForTest: Pe,
  };
}
var x1e = He();
async function me(a) {
  let g = re(),
    c = [],
    b = SYt("userSettings", "skills");
  if (b)
    try {
      await g.stat(b), c.push(b);
    } catch {}
  if (b) {
    let u = h.join(b, Cne);
    try {
      await g.stat(u), c.push(u);
    } catch {}
  }
  let S = SYt("userSettings", "commands");
  if (S)
    try {
      await g.stat(S), c.push(S);
    } catch {}
  let _ = SYt("projectSettings", "skills");
  if (_)
    try {
      let u = h.resolve(_);
      if (ae() && a !== void 0) {
        if (await U(a, u)) c.push(u);
      } else await g.stat(u), c.push(u);
    } catch {}
  let A = lo(ke()),
    p = Ti(ke());
  if (zr() === null && A && p && A !== p) {
    let u = h.join(A, ".claude", "skills"),
      I = h.join(p, ".claude", "skills");
    if (!c.includes(u) && !(await ge(g, a, u)) && (await ge(g, a, I))) c.push(I);
  }
  let N = SYt("projectSettings", "commands");
  if (N)
    try {
      let u = h.resolve(N);
      if (ae() && a !== void 0) {
        if (await U(a, u)) c.push(u);
      } else await g.stat(u), c.push(u);
    } catch {}
  let O = SYt("userSettings", "agents");
  if (O)
    try {
      await g.stat(O), c.push(O);
    } catch {}
  let T = SYt("projectSettings", "agents");
  if (T)
    try {
      let u = h.resolve(T);
      if (ae() && a !== void 0) {
        if (await U(a, u)) c.push(u);
      } else await g.stat(u), c.push(u);
    } catch {}
  for (let u of DHe()) {
    let I = h.join(u, ".claude", "skills");
    try {
      if (ae() && a !== void 0) {
        if (await U(a, h.resolve(I))) c.push(I);
      } else await g.stat(I), c.push(I);
    } catch {}
  }
  return C(c);
}
async function U(a, g) {
  let c = await a.hostFiles.stat(kb.workspace(g));
  return c.ok && c.value.kind !== "absent";
}
async function ge(a, g, c) {
  try {
    if (ae() && g !== void 0) return await U(g, c);
    return (await a.stat(c), !0);
  } catch {
    return !1;
  }
}
export { x1e };
