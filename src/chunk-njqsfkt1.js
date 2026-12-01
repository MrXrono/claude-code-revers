// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { G4, FL, jFe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Afe, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { PV } from "/$bunfs/root/chunk-53yfcdkr.js";
import { ZL, sct } from "/$bunfs/root/chunk-fpen4vnx.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { ir, Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { RZr, xZr, ZEt, Fue, V7o, PZr, MNa, DNa, LNa } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ZNe } from "/$bunfs/root/chunk-88t0xg7c.js";
import { Gg } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { zea, Yjs, IFr, xGl, Wot } from "/$bunfs/root/chunk-nmxv13n0.js";
import { vde } from "/$bunfs/root/chunk-crzp7vyg.js";
import { fd } from "/$bunfs/root/chunk-jgkena3t.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as L } from "os";
var x = "tengu_synchronous_bunny";
function O() {
  return X(x, { safe: !0 });
}
var D = "served-settings-changed",
  B = "served-settings-changed-between",
  z = "served-settings-taken-as-found",
  W = "served-settings-record-unavailable",
  G = "served-settings-file-unreadable",
  j = 5000;
function K() {
  try {
    jFe();
    let a = Afe("git", s.PATH ?? "");
    if (a === null || PV("git") === null) return !1;
    let o = sct(a, ["--version"], {
      reject: !1,
      timeout: j,
      cwd: L(),
      env: ZL(),
      extendEnv: !1,
      stdin: "ignore",
    });
    if (o.exitCode !== 0 || !String(o.stdout).startsWith("git version")) return !1;
    return !FL({ onIndeterminate: "untracked" });
  } catch (a) {
    return (i(H(a)), !1);
  }
}
var M = { project: "projectSettings", local: "localSettings", legacy: "localSettings" };
function F(a) {
  try {
    Bo(), ZNe({ userLayer: "retain" });
  } catch (o) {
    i(H(o));
  }
  try {
    G4().reset();
  } catch (o) {
    i(H(o));
  }
  try {
    Gg.cache.clear();
  } catch (o) {
    i(H(o));
  }
  for (let o of a)
    try {
      vi.notifyChange(o);
    } catch (d) {
      i(H(d));
    }
}
var P = 2000,
  C = new WeakSet();
function V(a, o, d) {
  let l = d,
    g = o,
    t = performance.now(),
    f = () => {
      queueMicrotask(() => F(["projectSettings", "localSettings"]));
      return;
    };
  return () => {
    let h = MNa() !== g;
    if (!h && performance.now() - t < P) return l;
    t = performance.now();
    try {
      let S = ZEt(),
        u = IFr(a, S, Fue, "look", RZr);
      if (u.heldBack.filter((_) => !u.firstSeen.some((T) => T.slot === _)).length === 0) return f();
      (g = S.key), (l = PZr(u.seeds));
    } catch (S) {
      if ((i(H(S)), h)) return f();
    }
    return l;
  };
}
function Y(a) {
  return a;
}
function dcr(a, o = Wot()) {
  if (!O()) return;
  let d = Y(o),
    l = (e) => {
      try {
        c("remote_served_settings_freeze", e);
      } catch (r) {
        i(H(r));
      }
    },
    g = (e, r) => {
      try {
        a?.(e, r);
      } catch (n) {
        i(H(n));
      }
    },
    t,
    f,
    h,
    S = !1,
    u,
    y = !0;
  try {
    y = xGl();
  } catch (e) {
    i(H(e));
  }
  try {
    let e = ZEt();
    (u = e.key),
      (t = IFr(
        d,
        e,
        Fue,
        "engage",
        xZr,
        Dl(() => Xg(K)),
      ));
    let r = t.matching;
    (h = PZr(t.sandboxTurnedOn ? IFr(d, e, Fue, "look", RZr).seeds : t.seeds)),
      (f = V7o({
        files: t.seeds,
        onOwnWrite: (n, E) => {
          if (!r.has(n)) return;
          try {
            d.recordFile(n, vde(E), "own_write"), (S = !0);
          } catch (k) {
            throw (r.delete(n), m("remote_served_settings_freeze", "own_write_not_recorded"), k);
          }
        },
      }));
  } catch (e) {
    let r = e instanceof Yjs;
    if ((m("remote_served_settings_freeze", r ? "engage_file_unreadable" : "engage_failed"), r))
      g(G, fd["served_settings.file_unreadable"]);
    else g(W, fd["served_settings.record_unavailable"]);
    throw e;
  }
  if ((l({ op: w("engaged") }), t.firstSeen.length > 0)) {
    let e = t.firstSeen.some((r) => r.widening);
    if (
      (l({
        op: w("baseline"),
        files_present: U(t.firstSeen, (r) => r.present),
        prior_serving: y,
        widening_keys: e,
      }),
      y && e)
    )
      g(z, fd["served_settings.taken_as_found"]);
  }
  if (t.heldBack.length > 0)
    l({
      op: w("held_back"),
      files: t.heldBack.length,
      unreadable: t.unreadable,
      hook_waiting: t.hookWaiting,
    }),
      g(B, fd["served_settings.held_back"]);
  let _ = ir(),
    T = C.has(_) || X(zea, { safe: !0 });
  if (f.began && (t.heldBack.length > 0 || T))
    F(T ? ["projectSettings", "localSettings"] : new Set(t.heldBack.map((e) => M[e])));
  C.add(_);
  let b = (e) => {
      l({ op: w("held_change"), when: p(e) }), g(D, fd["served_settings.changed_while_attached"]);
    },
    v = !1,
    R = (e) => {
      if (v) return;
      try {
        if (LNa() === "changed") (v = !0), b(e);
      } catch (r) {
        i(H(r)), (v = !0), b(e);
      }
    },
    N = ir().onInvalidate(() => R("during_attach")),
    A = !1,
    I =
      t.sandboxTurnedOn ||
      (!f.began && _.repoTierFreeze.tier("localSettings")?.settings?.sandbox?.enabled === !0);
  return {
    hookWaiting: t.hookWaiting,
    sandboxTurnedOn: I,
    end: () => {
      if (A) return;
      (A = !0), N(), R("at_end");
      let e;
      try {
        let n = ZEt(),
          E = IFr(d, n, Fue, "look", RZr);
        e = E.heldBack.length > 0 ? PZr(E.seeds) : void 0;
        try {
          d.noteServed(n.key, [...E.matching]);
        } catch (k) {
          i(H(k));
        }
      } catch (n) {
        i(H(n)), (e = h);
      }
      let r;
      try {
        r = f.release().last;
      } catch (n) {
        i(H(n)), (r = !0);
      }
      if (!r) return;
      try {
        if (e !== void 0) DNa(e, V(d, u, e));
        else if (v || S || t.heldBack.length > 0) F(["projectSettings", "localSettings"]);
      } catch (n) {
        i(H(n));
      }
    },
  };
}
export { dcr };
