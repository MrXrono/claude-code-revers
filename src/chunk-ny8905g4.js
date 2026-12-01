// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr, vT, U6, i8, zln, Noe, E4a, T4a, cee, $Te, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { jer, oGt, J } from "/$bunfs/root/chunk-fec5znh0.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { fl, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Lc, Rs, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { $v, En, HS, ge, Kdt, Vdt, Cz, yb, JL, T$e, hsi } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Hv, nI } from "/$bunfs/root/chunk-we8hdwty.js";
import { rFe, Vu, WN } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { JG, acd } from "/$bunfs/root/chunk-gtkb116k.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { $oo, lkt } from "/$bunfs/root/chunk-s65x7fs6.js";
import { m9 } from "/$bunfs/root/chunk-w7egdcfq.js";
import { iHt } from "/$bunfs/root/chunk-xn77e1xf.js";
import { yHt } from "/$bunfs/root/chunk-se706vzb.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { sep as V } from "path";
function YBo(o, e) {
  if (o.type !== e.type) return !1;
  let r = (n, l) => (n.if ?? "") === (l.if ?? "");
  switch (o.type) {
    case "command": {
      let n = m9();
      return (
        e.type === "command" &&
        o.command === e.command &&
        y(o.args ?? null) === y(e.args ?? null) &&
        (o.shell ?? n) === (e.shell ?? n) &&
        r(o, e)
      );
    }
    case "prompt":
      return e.type === "prompt" && o.prompt === e.prompt && r(o, e) && lkt(o) === lkt(e);
    case "agent":
      return e.type === "agent" && o.prompt === e.prompt && r(o, e);
    case "http":
      return e.type === "http" && o.url === e.url && r(o, e);
    case "mcp_tool":
      return (
        e.type === "mcp_tool" &&
        o.server === e.server &&
        o.tool === e.tool &&
        y(o.input ?? {}) === y(e.input ?? {}) &&
        (o.onFailure === "block") === (e.onFailure === "block") &&
        r(o, e)
      );
    case "script":
      return (
        e.type === "script" &&
        (o.script ?? null) === (e.script ?? null) &&
        (o.file ?? null) === (e.file ?? null) &&
        r(o, e)
      );
    case "function":
      return !1;
  }
}
function T(o) {
  return o.map((e) => ({
    matcher: e.matcher,
    skillRoot: e.skillRoot,
    ...(e.declaredBy !== void 0 && { declaredBy: e.declaredBy }),
    ...(e.personal === !0 && { personal: !0 }),
    ...(e.checkout === !0 && { checkout: !0 }),
    hooks: e.hooks.map((r) => r.hook).filter((r) => r.type !== "function"),
  }));
}
function B(o) {
  return o
    .map((e) => ({
      matcher: e.matcher,
      hooks: e.hooks.map((r) => r.hook).filter((r) => r.type === "function"),
    }))
    .filter((e) => e.hooks.length > 0);
}
class M {
  sessions = new Map();
  draws = new Map();
  skillDraws(o) {
    let e = this.draws.get(o) ?? new Map();
    return (this.draws.set(o, e), e);
  }
  add(o, e, r, n, l) {
    this.addEntry(
      o,
      e,
      r,
      n,
      l?.onHookSuccess,
      l?.skillRoot,
      l?.declaredBy,
      l?.personal === !0,
      l?.checkout === !0,
    );
  }
  addFunctionHook(o, e, r, n, l, c) {
    let u = c?.id || `function-hook-${Date.now()}-${Math.random()}`,
      a = { type: "function", id: u, timeout: c?.timeout || 5000, callback: n, errorMessage: l };
    return (this.addEntry(o, e, r, a, void 0, void 0, void 0, !1, !1), u);
  }
  addEntry(o, e, r, n, l, c, u, a, f) {
    let p = this.sessions.get(o) ?? { hooks: {} },
      h = p.hooks[e] || [],
      R = h.findIndex(
        (g) =>
          g.matcher === r &&
          g.skillRoot === c &&
          g.declaredBy === u &&
          (g.personal === !0) === a &&
          (g.checkout === !0) === f,
      ),
      H;
    if (R >= 0) {
      H = [...h];
      let g = H[R],
        P = g.hooks.findIndex((v) =>
          n.type === "function"
            ? Boolean(n.id) && v.hook.type === "function" && v.hook.id === n.id
            : YBo(v.hook, n),
        ),
        x = g.hooks[P],
        A =
          n.type === "mcp_tool"
            ? g.hooks.findLastIndex((v) =>
                YBo(v.hook, { ...n, onFailure: n.onFailure === "block" ? void 0 : "block" }),
              )
            : -1,
        F = g.hooks[A],
        K =
          x === void 0
            ? [...g.hooks, { hook: n, onHookSuccess: l }]
            : F === void 0 || A < P
              ? g.hooks.with(P, { ...x, hook: n })
              : g.hooks.with(P, F).with(A, { ...x, hook: n });
      H[R] = { ...g, hooks: K };
    } else
      H = [
        ...h,
        {
          matcher: r,
          skillRoot: c,
          ...(u !== void 0 && { declaredBy: u }),
          ...(a && { personal: !0 }),
          ...(f && { checkout: !0 }),
          hooks: [{ hook: n, onHookSuccess: l }],
        },
      ];
    this.sessions.set(o, { hooks: { ...p.hooks, [e]: H } }),
      U(this.sessions),
      $Te(),
      t(`Added session hook for event ${e} in session ${o}`);
  }
  remove(o, e, r, n) {
    let l = this.sessions.get(o);
    if (l) {
      let u = (l.hooks[e] || [])
          .map((f) => {
            if (n !== void 0 && (f.skillRoot !== n.skillRoot || f.declaredBy !== n.declaredBy))
              return f;
            let p = f.hooks.filter((h) => !YBo(h.hook, r));
            return p.length > 0 ? { ...f, hooks: p } : null;
          })
          .filter((f) => f !== null),
        a = u.length > 0 ? { ...l.hooks, [e]: u } : { ...l.hooks };
      if (u.length === 0) delete a[e];
      this.sessions.set(o, { ...l, hooks: a }), $Te();
    }
    t(`Removed session hook for event ${e} in session ${o}`);
  }
  clear(o) {
    this.sessions.delete(o),
      this.draws.delete(o),
      $Te(),
      t(`Cleared all session hooks for session ${o}`);
  }
  get(o, e) {
    let r = new Map(),
      n = this.sessions.get(o);
    if (!n) return r;
    for (let l of e ? [e] : Lc) {
      let c = n.hooks[l];
      if (c) r.set(l, T(c));
    }
    return r;
  }
  getFunctionHooks(o, e) {
    let r = new Map(),
      n = this.sessions.get(o);
    if (!n) return r;
    for (let l of e ? [e] : Lc) {
      let c = n.hooks[l];
      if (c) {
        let u = B(c);
        if (u.length > 0) r.set(l, u);
      }
    }
    return r;
  }
  getEntry(o, e, r, n, l) {
    let c = this.sessions.get(o)?.hooks[e];
    if (!c) return;
    for (let u of c)
      if (
        (u.matcher === r || r === "") &&
        u.skillRoot === l.skillRoot &&
        u.declaredBy === l.declaredBy
      ) {
        let a = u.hooks.find((f) => YBo(f.hook, n));
        if (a) return a;
      }
    return;
  }
  has(o, e) {
    return this.sessions.get(o)?.hooks[e] !== void 0;
  }
}
var G = new W(() => new Set());
function w() {
  return nr(G);
}
function U(o) {
  jer(w(), o);
}
function s1r() {
  let o = [];
  for (let e of oGt(w()))
    for (let r of e.values())
      for (let n of Lc)
        for (let l of r.hooks[n] ?? [])
          for (let { hook: c } of l.hooks)
            if (c.type !== "function") o.push({ event: n, hook: c, skillRoot: l.skillRoot });
  return o;
}
function O(o) {
  if (o.size === 0) return 0;
  let e = 0;
  for (let r of oGt(w()))
    for (let [n, l] of r) {
      let c = {},
        u = e;
      for (let a of Lc) {
        let f = [];
        for (let p of l.hooks[a] ?? [])
          if (p.skillRoot !== void 0 && o.has(p.skillRoot)) e += p.hooks.length;
          else f.push(p);
        if (f.length > 0) c[a] = f;
      }
      if (e > u) r.set(n, { ...l, hooks: c });
    }
  if (e > 0) $Te();
  return e;
}
function oHe() {
  return new M();
}
var j = {
  sync_off: (o) => `${o} sync is off (a setting or the organization's policy).`,
  account_change: () => "A sign-out, or a sign-in not verified as the same account.",
  skill_gone: () => "Those skills are gone from this account's list or from the disk.",
};
function i1r(o) {
  let e = o + V,
    r = new Set();
  for (let { skillRoot: n } of s1r()) if (n?.startsWith(e)) r.add(n);
  return r;
}
function XBo(o, e, r) {
  let n = O(e);
  if (n === 0) return;
  t(`Hooks of ${o.hooksOf} removed: ${n}. ${j[r](o.sync)}`),
    J("info", o.event, { count: n, reason: r });
}
function D(o) {
  return !hsi(o.settingKey, { withoutLocalFile: o.isLocalFileAnOptOutHome?.() === !1 });
}
function Wzs(o) {
  let e = (n, l) => {
      let c = $v(n, l);
      return c.settings === null && T$e(c.errors).length > 0;
    },
    r = ["userSettings", "localSettings", "flagSettings"].some((n) => {
      let l = En(n);
      if (l === void 0) return !1;
      switch (n) {
        case "flagSettings":
          return e(l, vT() ?? U6());
        case "localSettings": {
          if (o.isLocalFileAnOptOutHome?.() === !1) return !1;
          let c = HS();
          return e(l) || (c !== void 0 && c !== l && e(c));
        }
        case "userSettings":
          return e(l);
      }
    });
  return (
    Y(o) ||
    (JL().length > 0 && yb() !== "helper") ||
    r ||
    Kdt(o.settingKey) ||
    (i8() && Vdt()) ||
    nI(o.policyKey) === "unregistered"
  );
}
function Gzs(o) {
  if (D(o)) return !1;
  if (!o.isTierInPlay()) return !1;
  if (ve() !== "firstParty") return !1;
  if (s.ANTHROPIC_UNIX_SOCKET) return !1;
  if (jn()) return !1;
  if (fl().source !== "claude.ai") return !1;
  if (gt()) return !1;
  if (!Hv(o.policyKey)) return !1;
  return _(o);
}
function I7t() {
  return fl().source === "claude.ai" && !jn();
}
function _(o) {
  return S(o.flagName, !1) === !0;
}
function zzs(o) {
  return !yHt() && a1r(o);
}
function a1r(o) {
  let e = nI(o.policyKey);
  return e === "cache_miss" || e === "route_missing";
}
function Y(o) {
  let e = nI(o.policyKey);
  return D(o) || e === "org_denied" || e === "latched";
}
function Kzs(o) {
  let e = [...Cz(), ge("userSettings")],
    r = nI(o.policyKey);
  return e.some((n) => n?.[o.settingKey] === !1) || r === "org_denied" || r === "latched";
}
import { join as z, resolve as q, sep as m } from "path";
var L = {
    sync: "Plugins",
    hooksOf: "synced plugins' skills",
    event: "plugins_sync_skill_hooks_removed",
  },
  N = new W(() => new Set());
function I() {
  try {
    let o = La();
    return o === null ? void 0 : q(z(o, WN));
  } catch (o) {
    t(`The synced plugins' folder could not be made absolute (${b(o) ?? d(o)})`, {
      level: "error",
    });
    return;
  }
}
function $6l() {
  let o = I();
  if (o !== void 0) nr(N).add(o);
}
function C() {
  let o = new Set(nr(N)),
    e = I();
  if (e !== void 0) o.add(e);
  return o;
}
function rHe(o) {
  return o !== void 0 && Rr(o) === Rs;
}
function via(o, e) {
  if (!rHe(o) || e === void 0) return [];
  return [...C()].filter((r) => e.startsWith(r + m));
}
async function Eia() {
  try {
    return (await JG()) ?? acd();
  } catch (o) {
    return (i(o), null);
  }
}
function JBo(o, e) {
  let [r = ""] = e.slice(o.length + 1).split(m);
  return Vu(rFe(r));
}
function U6l(o, e, r) {
  try {
    let n = zln(),
      l = e.map((u) => u + m + o).find((u) => r.startsWith(u + m));
    if (n === null || n.bucket !== o || l === void 0) return;
    let c = JBo(l, r);
    return Array.from(n.dirsById.values()).some((u) => u.has(c)) ? void 0 : "not_listed";
  } catch (n) {
    return (J("warn", "plugins_sync_last_list_unreadable"), i(n), "list_unreadable");
  }
}
function B6l(o, e, r) {
  if (o === null) return "no_account";
  return e.some((n) => r.startsWith(n + m + o + m)) ? void 0 : "other_account";
}
var E = {
  sync_off:
    "plugins sync is turned off in the person's own settings, in an admin's, or by the organization's policy",
  other_account: "its plugin was synced for another account",
  no_account: "no account could be resolved for its synced plugin",
  not_listed: "the account's latest complete list of plugins does not hold its plugin's folder",
  list_unreadable: "this session's record of the account's plugins could not be read",
  no_folder: "its plugin's folder could not be found under the synced plugins' folder",
};
function wTn(o) {
  return E[o];
}
function j6l(o, e, r) {
  let n = [
    ...(r.hooks ? ["its hooks"] : []),
    ...(r.grant ? ["the tools its allowed-tools grants"] : []),
  ].join(" and without ");
  t(`Plugin skill '${o}' runs without ${n}: ${E[e]}.`, { level: "warn" }),
    J("info", "plugins_sync_skill_hooks_refused", { reason: e });
}
function W6l(o, e) {
  t(`Plugin command '${o}' was not run: ${E[e]}.`, { level: "warn" }),
    J("info", "plugins_sync_command_refused", { reason: e });
}
function Vzs(o) {
  let e = new Set();
  for (let r of C()) for (let n of i1r(r)) e.add(n);
  XBo(L, e, o);
}
function G6l({ bucket: o, delistedDirs: e, listedDirs: r }) {
  try {
    let n = new Set();
    for (let l of C()) {
      let c = l + m + o;
      for (let u of i1r(c)) {
        let a = JBo(c, u);
        if (e.has(a) && !r.has(a)) n.add(u);
      }
    }
    return (XBo(L, n, "skill_gone"), !0);
  } catch (n) {
    return (J("warn", "plugins_sync_skill_hooks_removal_failed"), i(n), !1);
  }
}
var k = {
  settingKey: "syncClaudeAiPlugins",
  policyKey: "allow_account_plugins_sync",
  flagName: "tengu_claudeai_plugins_sync_enabled",
  isTierInPlay: () => jde(),
  isLocalFileAnOptOutHome: () => !$oo(),
};
function l1r() {
  Cte();
  let o = X() && !cee();
  return (E4a(o), o);
}
function Cte() {
  let o = Wzs(k);
  if ((T4a(o), o && Yzs())) Vzs("sync_off");
}
function GJ() {
  return (Cte(), cee());
}
function wJn() {
  return Yzs();
}
function z6l() {
  return !wJn() && (GJ() || a1r(k));
}
function bTn() {
  return Noe().length > 0 || QBo();
}
function QBo() {
  return d1r() || qzs();
}
function qzs() {
  return !d1r() && _(k) && I7t();
}
function Tia() {
  return d1r() || I7t();
}
function bJn() {
  return _(k) && I7t() && jde() && !GJ();
}
function K6l() {
  return _(k);
}
function d1r() {
  return iHt() || s.CLAUDE_CODE_SYNC_SESSION_REFS;
}
function kTn() {
  return zzs(k);
}
function jde() {
  return !or("plugins") && Yt("userSettings");
}
function X() {
  return Gzs(k);
}
function Yzs() {
  return Kzs(k);
}
export {
  YBo,
  s1r,
  oHe,
  i1r,
  XBo,
  Wzs,
  Gzs,
  I7t,
  zzs,
  a1r,
  Kzs,
  $6l,
  rHe,
  via,
  Eia,
  JBo,
  U6l,
  B6l,
  wTn,
  j6l,
  W6l,
  Vzs,
  G6l,
  l1r,
  Cte,
  GJ,
  wJn,
  z6l,
  bTn,
  QBo,
  qzs,
  Tia,
  bJn,
  K6l,
  d1r,
  kTn,
  jde,
  Yzs,
};
