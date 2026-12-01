// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, Te } from "/$bunfs/root/chunk-43ad939j.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import {
  F,
  sv,
  Gp,
  jtr,
  ele,
  ztr,
  ye,
  vT,
  U6,
  _u,
  i8,
  UGt,
  Sas,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { $W } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { SS, mO, rA, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { epo, TE, wS } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Fa, xoe } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { iCt, ls, fGt, _I, Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { $D } from "/$bunfs/root/chunk-2an4mg8z.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Xo, vt, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Es, rs, Yt, Uu, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import {
  r6,
  Dvd,
  $v,
  En,
  sR,
  ge,
  Vdt,
  Cm,
  xt,
  hr,
  tC,
  kZ,
  Uv,
  JL,
  pr,
  Brn,
} from "/$bunfs/root/chunk-xs6bnakv.js";
import { Dc, iR, KZr, YZr, ve, Hd, jue } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Cye, PIa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  KN,
  $B,
  iQs,
  epd,
  Ztn,
  $Ut,
  BRa,
  br,
  Uio,
  ht,
  wMn,
  JO,
  sZs,
  hOe,
  VUt,
  lxa,
  Gc,
  z_,
  bt,
  zf,
  on,
  SOe,
  mS,
  az,
  wD,
  U4,
  Vio,
  qio,
  Svt,
  unn,
  bD,
  nue,
  IFe,
  DMn,
  kn,
  p7e,
  In,
  S,
  Ve,
  _e,
  qu,
  qw,
  VPa,
  Zt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Uo, kkd } from "/$bunfs/root/chunk-we8hdwty.js";
import { Xy } from "/$bunfs/root/chunk-v2370tgk.js";
import { IOn } from "/$bunfs/root/chunk-ry5jzk17.js";
import { C$t } from "/$bunfs/root/chunk-bz62xx7s.js";
import { Ofd } from "/$bunfs/root/chunk-qtb4xazy.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { Kt, iC, cc, Mer, yO } from "/$bunfs/root/chunk-h56r03bj.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { resolve as Ie } from "path";
var rt = new W(() => ({ settings: void 0 }));
function Jva() {
  return;
}
function Ize() {
  return;
}
var Me = new Ue(() => ({ layers: [] }));
function j() {
  return Me.peek(F())?.layers ?? [];
}
function SOn(e, n, r) {
  let a = T(T(e.autoCompactOffer, n), r);
  if (typeof a !== "object" || a === null || typeof a.eligibleLoggedAt !== "number") return;
  let { escCount: d, resolved: u } = a,
    g = typeof u === "object" && u !== null,
    { choice: p, tokens: y } = g ? u : {};
  return {
    eligibleLoggedAt: a.eligibleLoggedAt,
    isAnswered: g,
    ...(typeof d === "number" && Number.isInteger(d) && d > 0 && { escCount: d }),
    ...((p === "accept" || p === "keep") &&
      typeof y === "number" && { resolved: { choice: p, tokens: y } }),
  };
}
function c7s(e, n, r, a) {
  if (SOn(e, n, r) !== void 0) return e;
  let d = T(e.autoCompactOffer, n);
  return {
    ...e,
    autoCompactOffer: {
      ...e.autoCompactOffer,
      [n]: { ...d, [r]: { ...T(d, r), eligibleLoggedAt: a } },
    },
  };
}
function rdd(e, n, r) {
  let a = SOn(e, n, r);
  return Z(e, n, r, { escCount: (a?.escCount ?? 0) + 1 });
}
function sdd(e, n, r, a) {
  return Z(e, n, r, { resolved: a });
}
function Z(e, n, r, a) {
  let d = T(e.autoCompactOffer, n),
    u = T(d, r),
    g = SOn(e, n, r);
  if (g === void 0 || g.isAnswered || !u) return e;
  return { ...e, autoCompactOffer: { ...e.autoCompactOffer, [n]: { ...d, [r]: { ...u, ...a } } } };
}
function T(e, n) {
  return typeof e === "object" && e !== null && Object.hasOwn(e, n) ? e[n] : void 0;
}
function ee(e, n, r) {
  let a = SOn(e, n, r);
  return a !== void 0 && (a.isAnswered || (a.escCount ?? 0) > 0);
}
function AK() {
  return Boolean(
    s.CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API || s.CLAUDE_CODE_USER_DELEGATED_SESSION,
  );
}
var Ot = { enabled: !0, model: YZr.firstParty };
function idd(e, n) {
  return !1;
}
function o9e(e, n, r) {
  switch (e) {
    case "ask":
      return n.isAutoModeAvailable ? "auto" : "default";
    case "default": {
      if (n.isAutoModeAvailable) return "auto";
      let a = r ?? "default";
      if (a === "auto" || (a === "bypassPermissions" && !n.isBypassPermissionsModeAvailable))
        return "default";
      return a;
    }
    case "proactive":
      if (n.isBypassPermissionsModeAvailable) return "bypassPermissions";
      return n.isAutoModeAvailable ? "auto" : "acceptEdits";
  }
}
function CQ(e) {
  return e.disableAutoMode === "disable" || e.permissions?.disableAutoMode === "disable";
}
var xe = "tengu_steady_harbor";
function u7s() {
  return (r6() || !1) && X(xe, { safe: !0 });
}
function te() {
  return rs().filter((e) => CQ(ge(e) ?? {}));
}
function y$t() {
  let e = te();
  return u7s() ? e.filter((n) => !$W(n)) : e;
}
function R(e) {
  if (CQ(IOn())) return !0;
  if (!CQ(e) || !u7s()) return CQ(e);
  let n = te();
  return (
    n.length === 0 ||
    !n.every($W) ||
    (nue("disableAutoMode") && e.disableAutoMode === "disable") ||
    (nue("permissions") &&
      e.permissions?.disableAutoMode === "disable" &&
      !n.some((r) => ge(r)?.permissions?.disableAutoMode === "disable"))
  );
}
function O5r() {
  return R(hr() || {});
}
function r4o() {
  return (
    (CQ(ge("policySettings") || {}) && kZ().some(CQ)) ||
    CQ(ge("flagSettings") || {}) ||
    (s.CLAUDE_RUNNER_HOST_DISABLES_AUTO_MODE === !0 && CQ(ge("userSettings") || {}))
  );
}
function s4o() {
  return !Cye() && bD(ht());
}
function __() {
  return s4o() && !O5r();
}
function nH(e = ht()) {
  if (O5r()) return "settings";
  if (Cye()) return "circuit-breaker";
  if (!bD(e)) return "model";
  let n = PIa();
  if (n === "model" && !wMn(e)) return null;
  return n;
}
function Vke(e) {
  let n;
  switch (e) {
    case "settings":
      n = "auto mode disabled by settings";
      break;
    case "circuit-breaker":
      n = "auto mode is unavailable for your plan";
      break;
    case "fast-mode":
      n = "auto mode unavailable while fast mode is on \xB7 run /fast off";
      break;
    case "model":
      n = "auto mode unavailable for this model";
      break;
  }
  return n;
}
function Yoo() {
  let e = nH();
  return e !== null ? Vke(e) : "auto mode is unavailable right now";
}
var f7s = ["default", "acceptEdits"];
function I5r() {
  return S("tengu_nifty_lobster", !1);
}
function i4o() {
  if (ye() || !I5r() || Zt()) return;
  let e = qu().pickedPermissionMode;
  return f7s.find((n) => n === e);
}
function p7s(e) {
  return sie(e) ?? w$t(e);
}
function re() {
  let { value: e, source: n } = In("tengu_auto_mode_config", {});
  if (e?.enabled !== "disabled") return !1;
  return n === "override" || n === "payload";
}
function Xoo(e) {
  let { cli: n, env: r, settings: a, agentFrontmatter: d } = e,
    u = TE(n.permissionMode),
    g = TE(n.inheritPermissionMode),
    p = n.dangerouslySkipPermissions,
    y = d?.permissionMode,
    M = Boolean(p || u || y);
  if (Le(r.CLAUDE_CODE_SUBPROCESS_ENV_SCRUB)) {
    let E = p || (u && u !== "default") || (g && g !== "default") || (y && y !== "default"),
      w =
        "Permission mode forced to default \u2014 CLAUDE_CODE_SUBPROCESS_ENV_SCRUB is set " +
        "(allowed_non_write_users hardening). Declare allowedTools explicitly, or set CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=0 to opt out.";
    return {
      mode: "default",
      notification: E ? w : void 0,
      fromAutoFallback: !1,
      baselineMode: "default",
      decidedByProactivityLevel: !1,
      modeSuppliedOnInvocation: !0,
      levelPickHeldForPendingVerdict: !1,
      projectModePick: void 0,
      projectModePickHeldForPendingVerdict: !1,
    };
  }
  let _ = [a, IOn()].some((E) => E.permissions?.disableBypassPermissionsMode === "disable"),
    m = re(),
    h = !m && !R(a),
    c = [],
    L,
    b = g
      ? oe(
          g,
          m,
          "inherited auto mode dropped \u2014 auto mode killswitch active (override- or payload-served)",
        )
      : void 0,
    x = g ? (b?.mode ?? mO(g)) : void 0,
    D = !(x && SS("auto", x) === void 0);
  if (p)
    if (l4o("bypassPermissions")) (L = wOn), c.push("default");
    else c.push("bypassPermissions");
  if (u) {
    let E = oe(
      u,
      m,
      "auto mode killswitch active (override- or payload-served) \u2014 falling back to default",
    );
    if (E) {
      if (E.unconsented) L = wOn;
      c.push(E.mode);
    } else c.push("default");
  }
  if (y)
    if (x && SS(y, x) === void 0)
      t(
        `agent frontmatter permissionMode "${y}" ignored \u2014 it would widen the agent view's inherited mode (effective "${x}"), and the dispatched agent name is repo-controllable (settings \`agent\`)`,
        { level: "warn" },
      ),
        l("tengu_agent_frontmatter_mode_widening_carry_ignored", {});
    else if (y === "auto" && m)
      t(
        "agent frontmatter requested auto mode but circuit breaker active \u2014 falling back to default",
        { level: "warn" },
      ),
        c.push("default");
    else c.push(y);
  let P =
      M ||
      g ||
      (e.proactivityLevel ?? "default") !== "default" ||
      e.ignoreProjectModePick ||
      n.isNonInteractiveSession ||
      Le(r.CLAUDE_CODE_REMOTE) ||
      Le(r.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT)
        ? void 0
        : i4o(),
    O = P && !Qva(a) ? P : void 0,
    A = O === "acceptEdits" ? Zva(a) : void 0;
  if (A) {
    if (((O = "default"), A === "taint")) L = ne;
  }
  if (O) c.push(O);
  if (Ts()) {
    let E = !M5r()
      ? void 0
      : V()
          .map((w) => TE(ge(w)?.permissions?.defaultMode))
          .find((w) => w != null);
    if (E != null && Le(r.CLAUDE_CODE_REMOTE) && !I(E)) {
      if (
        (t(
          `settings defaultMode "${E}" is not supported in CLAUDE_CODE_REMOTE \u2014 only acceptEdits, plan, default, and auto are allowed`,
          { level: "warn" },
        ),
        c.length === 0)
      )
        l("tengu_ccr_unsupported_default_mode_ignored", { mode_hash: po(E) }), c.push("default");
    } else if (E === "bypassPermissions") {
      if (p || n.allowDangerouslySkipPermissions)
        if (l4o("bypassPermissions")) {
          if (c.length === 0)
            (L = wOn),
              process.stderr.write(`\u26A0 ${L}
`);
          c.push("default");
        } else c.push(E);
      else if (c.length === 0)
        (L =
          'Permission mode bypassPermissions from settings was ignored \u2014 enable the "Claude Code: Allow Dangerously Skip Permissions" setting in VS Code to consent to it'),
          t(
            'settings defaultMode "bypassPermissions" ignored for a VS Code-owned session without the allow-bypass setting',
            { level: "warn" },
          ),
          l("tengu_settings_bypass_unconsented_noninteractive_ignored", {}),
          process.stderr.write(`\u26A0 ${L}
`),
          c.push("default");
    } else if (E === "auto") {
      if (!m) c.push(E);
      else if (
        (t(
          'settings defaultMode "auto" ignored for the IDE session \u2014 auto-mode circuit breaker is active',
          { level: "warn" },
        ),
        D)
      )
        c.push("default");
    } else if (E != null) c.push(E);
  } else if (a.permissions?.defaultMode) {
    let E = TE(a.permissions.defaultMode);
    if (Le(r.CLAUDE_CODE_REMOTE) && !I(E))
      t(
        `settings defaultMode "${E}" is not supported in CLAUDE_CODE_REMOTE \u2014 only acceptEdits, plan, default, and auto are allowed`,
        { level: "warn" },
      ),
        l("tengu_ccr_unsupported_default_mode_ignored", { mode_hash: po(E) });
    else if (E === "bypassPermissions")
      if (!U("bypassPermissions")) {
        if (
          (t(
            'settings defaultMode "bypassPermissions" ignored \u2014 only policy/user/flag settings may grant bypass mode (projectSettings and localSettings are repo-controllable)',
            { level: "warn" },
          ),
          l("tengu_settings_bypass_mode_untrusted_source_ignored", {}),
          !g)
        )
          c.push("default");
      } else if (l4o("bypassPermissions")) {
        if (c.length === 0) L = wOn;
        c.push("default");
      } else c.push(E);
    else if (E !== "auto")
      if (x && !U(E) && SS(E, x) === void 0)
        t(
          `settings defaultMode "${E}" ignored \u2014 it would widen the agent view's inherited mode (effective "${x}"), and only policy/user/flag settings may do that (projectSettings and localSettings are repo-controllable)`,
          { level: "warn" },
        ),
          l("tengu_settings_mode_widening_carry_ignored", {});
      else c.push(E);
    else if (!U("auto"))
      t(
        'settings defaultMode "auto" ignored \u2014 only policy/user/flag settings may grant auto mode (projectSettings and localSettings are repo-controllable)',
        { level: "warn" },
      ),
        l("tengu_settings_auto_mode_untrusted_source_ignored", {});
    else if (m) {
      if (
        (t(
          "auto mode killswitch active (override- or payload-served) \u2014 falling back to default",
          { level: "warn" },
        ),
        D)
      )
        c.push("default");
    } else if (Le(r.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT) && R(a))
      t(
        'settings defaultMode "auto" ignored \u2014 disableAutoMode is set and this is an unattended Remote Control machine session',
        { level: "warn" },
      );
    else c.push("auto");
  }
  if (g) {
    let E = b;
    if (E) {
      if (E.unconsented && c.length === 0) L = wOn;
      c.push(E.mode);
    }
  }
  let C;
  for (let E of c) {
    if (Le(r.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO) && !SS(E, "auto")) {
      t(`${E} mode dropped: this session is held to auto`, { level: "warn" });
      continue;
    }
    if (E === "auto" && CQ(IOn())) {
      C = { mode: "default", notification: L };
      break;
    }
    if (E === "bypassPermissions" && _) {
      t("bypassPermissions mode is disabled by settings", { level: "warn" }),
        (L = "Bypass permissions mode was disabled by settings");
      continue;
    }
    C = { mode: E, notification: L };
    break;
  }
  let k = !1;
  if (!C)
    (k =
      h &&
      ((!Le(r.CLAUDE_CODE_REMOTE) &&
        M5r() &&
        (!n.isNonInteractiveSession || Ts() || S("tengu_moss_anchor", !1))) ||
        Le(r.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT))),
      (C = { mode: k ? "auto" : "default", notification: L });
  let N = C.mode,
    q = !1,
    Q = !1;
  if (e.proactivityLevel && e.proactivityLevel !== "default" && !M) {
    let E = o9e(
        e.proactivityLevel,
        { isAutoModeAvailable: h, isBypassPermissionsModeAvailable: !1 },
        N,
      ),
      w = mkt(e.proactivityLevel, E, N),
      Y = w === "pending" && Le(r.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT) ? void 0 : w;
    if (Y === "taint") C.notification ??= ne;
    (Q = Y === "pending"),
      (C = { mode: Y === void 0 ? E : "default", notification: C.notification }),
      (k = !1),
      (q = !0);
  }
  return {
    mode: C.mode,
    notification: C.notification,
    fromAutoFallback: k,
    baselineMode: N,
    decidedByProactivityLevel: q,
    modeSuppliedOnInvocation: M,
    levelPickHeldForPendingVerdict: Q,
    projectModePick: O,
    projectModePickHeldForPendingVerdict: A === "pending",
  };
}
var ne = "Accept edits isn't the default for your organization \xB7 Shift+Tab to switch";
function Qva(e) {
  let n = e.permissions?.defaultMode;
  return (
    (n != null && n !== "acceptEdits" && n !== "auto") ||
    V().some((r) => ge(r)?.permissions?.defaultMode != null)
  );
}
function Zva(e) {
  if (e.permissions?.defaultMode === "acceptEdits") return;
  return r9e() ?? (!Uu.every(Yt) || a4o() ? "settings_unread" : void 0);
}
function mkt(e, n, r) {
  return e === "proactive" && n === "acceptEdits" && n !== r ? r9e() : void 0;
}
function r9e() {
  let e = kkd();
  if (Uo("hipaa") || e === "unobtainable_seen_hipaa") return "taint";
  return e === "pending" ? "pending" : void 0;
}
function add(e) {
  let n =
    e.cli.fallbackModel ??
    (Array.isArray(e.settings.fallbackModel) ? e.settings.fallbackModel : void 0);
  if (n === void 0) return;
  return Ae(n, br);
}
function eEa(e) {
  return e
    .split(",")
    .map((n) => n.trim())
    .filter((n) => n !== "");
}
function Ae(e, n) {
  let r = typeof e === "string" ? eEa(e) : e,
    a = new Set(),
    d = [];
  for (let u of r) {
    let g = typeof u === "string" ? u.trim() : "";
    if (g === "") continue;
    let p = on(g === "default" ? Gc() : g);
    if (a.has(p)) continue;
    let y = n(p) ? p : JO(g);
    if (y === null || a.has(y) || !n(y)) continue;
    if ((a.add(y), d.push(y), d.length === we)) break;
  }
  return d.length > 0 ? d : void 0;
}
var we = 3;
function Oe(e) {
  switch (e) {
    case "userSettings":
      return "user_settings";
    case "projectSettings":
      return "project_settings";
    case "localSettings":
      return "local_settings";
    case "flagSettings":
      return "flag_settings";
    case "policySettings":
      return "policy_settings";
    case null:
      return "settings";
  }
}
function De(e) {
  switch (e) {
    case "env":
    case "user_settings":
    case "project_settings":
    case "local_settings":
    case "flag_settings":
    case "policy_settings":
    case "settings":
    case "served_saved_pick":
    case "agent_frontmatter":
    case "routine_frontmatter":
      return !0;
    default:
      return !1;
  }
}
function Pe(e, n, r) {
  if ($B()) {
    let m = BRa();
    if (
      m !== null &&
      !n &&
      UGt().includes("userSettings") &&
      new Date(m).getTime() > new Date(_e().lastSeenOrgDefaultUpdatedAt ?? 0).getTime()
    )
      Ve(
        (c) => (c.lastSeenOrgDefaultUpdatedAt === m ? c : { ...c, lastSeenOrgDefaultUpdatedAt: m }),
        r,
      );
    if (VUt() === null) return e;
    let h = e ? tC("model") : null;
    if (h === "policySettings" || h === "flagSettings") return e;
    return;
  }
  let a = $Ut();
  if (!a || sZs() === null) return e;
  let d = e ? tC("model") : null;
  if (d === "policySettings" || d === "flagSettings") return e;
  let u = UGt().includes("userSettings"),
    g = _e().lastSeenOrgDefaultUpdatedAt,
    p = new Date(a.updated_at).getTime() > new Date(g ?? 0).getTime(),
    y = p && !n && u,
    M = () =>
      Ve(
        (m) =>
          m.lastSeenOrgDefaultUpdatedAt === a.updated_at
            ? m
            : { ...m, lastSeenOrgDefaultUpdatedAt: a.updated_at },
        r,
      );
  if (a.override_user_selection) {
    if (y) M();
    return;
  }
  if (n) return e;
  let _ = u ? ge("userSettings")?.model : void 0;
  if (p && _) {
    if (
      (pr("userSettings", { model: void 0 }, void 0, r).then((m) => {
        if (!m.error) M();
      }),
      d === "userSettings")
    )
      return;
  } else if (y) M();
  return e;
}
function m7s(e, n) {
  let { cli: r, env: a, settings: d, agentFrontmatter: u } = e,
    g = r.model === "default" ? hOe() : void 0,
    p = g ?? (r.model === "default" ? Gc() : r.model),
    M =
      (p && r.launchModelRequest && Kt(r.launchModelRequest) === KN(p, p)
        ? r.launchModelRequest
        : void 0) ?? p,
    _ = null;
  if (g !== void 0) _ = "served_saved_pick";
  else if (p)
    _ = r.model === "default" || r.launchModelRequest === "default" ? "cli_default" : "cli";
  let m = u?.model,
    h;
  if (!p && m && m !== "inherit")
    (h = m),
      (p = on(m)),
      (M = m),
      (_ = u?.modelSource === "routine" ? "routine_frontmatter" : "agent_frontmatter");
  let c = !1,
    L,
    b = p;
  if (b === void 0) {
    if (a.ANTHROPIC_MODEL) (b = a.ANTHROPIC_MODEL), (_ = "env");
    else if (
      ((b = Pe(d.model || void 0, r.isNonInteractiveSession === !0, n) || void 0), b !== void 0)
    )
      _ = Oe(tC("model"));
    else if (((b = hOe()), b !== void 0)) _ = "served_saved_pick";
    M = b;
  }
  let x;
  if (b && !br(b)) {
    let A = h !== void 0 && !c ? h : b,
      C = c ? null : JO(A);
    if (C !== null) {
      if (((x = A), (b = C), p !== void 0)) p = C;
    } else {
      if (!(A.trim().toLowerCase() === "default" || lxa(A)) && !c) x = A;
      (b = void 0), (M = void 0), (_ = null), (p = void 0);
    }
  }
  let D;
  if (b && Uio(b, De(_) ? "persisted" : "explicit"))
    (D = b), (b = void 0), (M = void 0), (_ = null), (p = void 0);
  let P = b || null,
    O = on(P ?? Gc());
  return {
    effectiveModel: p,
    initialMainLoopModel: P,
    resolvedInitialModel: O,
    rawModelRequest: M || null,
    restrictedModel: x,
    unservedModelSpelling: D,
    settingLayer: _,
    modelWithoutStartupOverride: L,
  };
}
function ldd(e) {
  let n = e.cli.systemPrompt,
    r = e.cli.appendSystemPrompt,
    a = Dvd();
  if (a)
    r = r
      ? `${r}

${a}`
      : a;
  return { systemPrompt: n, appendSystemPrompt: r };
}
function M5r() {
  return S("tengu_harbor_willow", !0) || VPa()?.meadow_lantern === !0;
}
var ke = Es.filter((e) => !kf.has(e)).toReversed();
function I(e) {
  return epo.includes(e);
}
function V() {
  return ke.filter(Yt);
}
function U(e) {
  return aat(e) !== void 0;
}
function aat(e) {
  return V().find((n) => ge(n)?.permissions?.defaultMode === e);
}
function Joo(e) {
  return !R(e) && !re();
}
function Re(e) {
  return (
    V()
      .map((r) => TE(ge(r)?.permissions?.defaultMode))
      .find((r) => r != null) === "plan" && TE(e.permissions?.defaultMode) !== "plan"
  );
}
function h7s() {
  let e = Es.filter(Yt)
    .map((n) => ({
      source: n,
      mode: (
        n === "policySettings"
          ? JL().length > 0 ||
            Uv().some((r) => r.userWritable === !0 && r.path === "") ||
            (i8() && Vdt()) ||
            (rA() !== !1 && !Qw())
          : sR(n).some((r) => r.severity !== "warning")
      )
        ? "unreadable"
        : ge(n)?.permissions?.defaultMode,
    }))
    .findLast(({ source: n, mode: r }) => r !== void 0 && (r !== "auto" || !kf.has(n)));
  return e === void 0 || e.mode === "auto"
    ? void 0
    : e.mode === "unreadable"
      ? "settings_unreadable"
      : "stored_default";
}
function a4o() {
  return (
    h7s() === "settings_unreadable" ||
    Es.filter(Yt).some((e) => e !== "policySettings" && sR(e).some((n) => n.severity !== "warning"))
  );
}
function D5r({ settings: e, scrubbed: n, typedLevel: r, carriedMode: a }) {
  let d = r !== void 0 && r !== "default";
  return {
    autoSeedable: Joo(e) && !n,
    storedDefaultBar: h7s(),
    otherChoiceTyped: d || (a !== void 0 && a !== "auto"),
    carriedPlanHolds: a === "plan" && !d,
    trustedPlanDisplaced: Re(e),
  };
}
function Fe(e) {
  let n = TE(e.permissions?.defaultMode);
  if (n == null || !I(n)) return;
  if (n !== "auto") return n;
  return U("auto") && Joo(e) ? "auto" : void 0;
}
function L5r({
  gateOn: e,
  permissionModeTyped: n,
  dangerouslySkipPermissions: r,
  scrubbed: a,
  settings: d,
  effort: u,
}) {
  let g = !n && !r && !a,
    p = g ? Fe(d) : void 0;
  return {
    considered: e && g,
    settingsDefaultModePresent: d.permissions?.defaultMode != null,
    settingsDefault: p,
    permissionMode: e ? p : void 0,
    effort: e ? u : void 0,
  };
}
function tEa({ sentMode: e, repositorySettings: n }) {
  if (e === "auto") return;
  if (e !== void 0) return e;
  let r = G(n?.permissions?.defaultMode);
  return r !== void 0 && r !== "auto" && I(r) ? r : "default";
}
function ddd({ seed: e, settingsMode: n, sentMode: r, startsIn: a }) {
  if (
    !e.considered ||
    !e.settingsDefaultModePresent ||
    e.permissionMode !== void 0 ||
    n === void 0 ||
    (r !== void 0 && G(n) === r)
  )
    return null;
  let d =
    G(n) === "auto"
      ? "auto mode could not be requested from this machine (it is off here, or only the repository asked for it)"
      : "not a mode a cloud session can start in";
  return {
    text: `Settings kept on this machine: the default permission mode in your settings (${n}) \u2014 ${d}${a !== void 0 ? `; the session starts in ${a} mode` : ""}`,
    level: "info",
  };
}
function G(e) {
  return e === void 0 ? void 0 : wS(e);
}
var nEa =
    'bypass in a background worker needs consent recorded in your user settings \u2014 add "skipDangerousModePermissionPrompt": true to ~/.claude/settings.json (accepting the interactive disclaimer writes the same key, but that dialog is skipped while consent already exists in .claude/settings.local.json or via --settings, which does not count here). A launch with user settings off does not read that file: relaunch with them on',
  wOn = `Permission mode downgraded to default: ${nEa}`;
function l4o(e) {
  if (!Zt()) return !1;
  if (e === "bypassPermissions") return !Brn() && !_e().bypassPermissionsModeAccepted;
  return !1;
}
function oe(e, n, r) {
  let a = mO(e);
  if (l4o(a)) return { mode: "default", unconsented: !0 };
  if (a === "auto" && n) {
    t(r, { level: "warn" });
    return;
  }
  return { mode: a };
}
function i7(e, n) {
  return zf(on(e)) === zf(on(n));
}
function Qoo(e, n) {
  let r = ie(e),
    a = ie(n);
  return r.name === a.name && (r.date === void 0 || a.date === void 0 || r.date === a.date);
}
function ie(e) {
  let n = mS(e),
    r = n.toLowerCase(),
    a = cc(Mer(r)),
    d = bt(n, { identity: !0, overridesMap: {} });
  if (yO(a)) return { name: d, date: a.date };
  return { name: d === z_(n) ? r : d };
}
var Ne = "tengu_loggia_passage";
function B() {
  return S(Ne, !1);
}
function cdd({ sent: e, turnEffort: n, hookEffortValue: r }) {
  if (e === void 0) return { carry: null, withheld: "none_sent" };
  if (r !== void 0) return { carry: null, withheld: "hook" };
  if (n !== void 0) return { carry: null, withheld: "turn_layer" };
  return B() ? { carry: null, withheld: "killed" } : { carry: e };
}
function d4o(e) {
  return {
    refused_effort_level: me(e.carry),
    refused_effort_withheld: me(e.carry === null ? e.withheld : void 0),
  };
}
function oEa({
  refusedEffort: e,
  fallbackModel: n,
  heldBySession: r,
  loopOverride: a,
  loopEffort: d,
}) {
  if (r) return { latchEffort: e.carry ?? void 0, loopEffort: void 0 };
  let u = e.carry ?? g7s(a, d);
  return { latchEffort: void 0, loopEffort: u === void 0 ? void 0 : { model: n, level: u } };
}
function g7s(e, n) {
  return n !== void 0 && n.model === e ? n.level : void 0;
}
function se() {
  return ele()?.carriedEffort !== void 0;
}
function Zoo(e) {
  let n = ele(),
    r = Gp();
  if (n?.carriedEffort === void 0 || r == null || B()) return;
  try {
    return i7(r, n.fallbackModel) && i7(e, n.fallbackModel) ? n.carriedEffort : void 0;
  } catch (a) {
    i(H(a));
    return;
  }
}
var Pge = () => {
  return;
};
function H5r({ refusalFallbackEffort: e, heldEffortFor: n }, r) {
  if (e !== void 0) return B() ? null : e;
  return n?.(r) ?? null;
}
function udd({ carried: e, withIt: n, withoutIt: r, isSavedSetAside: a }) {
  if (n === r) return n === e ? "moot" : "no_effect";
  if (n !== e) return "clamped";
  return a ? "applied_over_saved" : "applied";
}
function N5r() {
  ztr("effort_change");
}
function fdd(e) {
  let n = ele();
  if (n !== void 0 && !i7(e, n.fallbackModel)) ztr("model_change");
}
function pdd() {
  let e = ele();
  if (e?.carriedEffort === void 0) return;
  let n = Gp();
  if (B()) ztr("kill_switch");
  else if (n == null || !i7(n, e.fallbackModel)) ztr("model_change");
}
function s9e() {
  return s.CLAUDE_CODE_MAX_EFFORT_REMINDER ?? S("tengu_proud_clover", !1);
}
function F5r() {
  return !1;
}
function $5r(e) {
  return !1;
}
function lT(e) {
  let n = U4(e);
  if (Sas(n)) return !1;
  let r = Svt(n, "effort");
  if (r !== void 0) return r;
  let a = Vio(e),
    d = KZr("effort", a, n, qio(e)?.supportsEffort);
  if (d !== void 0) return d;
  let u = iQs(n, a);
  if (u !== void 0) return u.length > 0;
  if (
    a.includes("claude-3-") ||
    a === "claude-opus-4-0" ||
    a === "claude-opus-4-1" ||
    a === "claude-sonnet-4-0" ||
    a === "claude-sonnet-4-5" ||
    a === "claude-haiku-4-5"
  )
    return !1;
  if (s.CLAUDE_CODE_ALWAYS_ENABLE_EFFORT) return !0;
  if (iR(a, "effort", n) || a === "claude-mythos-5") return !0;
  return jue(Hd(n));
}
function qNe(e) {
  if (Sas(e)) return !1;
  let n = Svt(e, "max_effort");
  if (n !== void 0) return n;
  let r = bt(e),
    a = de("max_effort", e, r);
  if (a !== void 0) return a;
  let d = iQs(e, r);
  if (d !== void 0) return d.includes("max");
  if (
    r.includes("claude-3-") ||
    r === "claude-opus-4-0" ||
    r === "claude-opus-4-1" ||
    r === "claude-opus-4-5" ||
    r === "claude-sonnet-4-0" ||
    r === "claude-sonnet-4-5" ||
    r === "claude-haiku-4-5"
  )
    return !1;
  if (iR(r, "max_effort", e) || r === "claude-mythos-5") return !0;
  return jue(Hd(e));
}
function hkt(e) {
  if (Sas(e)) return !1;
  let n = Svt(e, "xhigh_effort");
  if (n !== void 0) return n;
  let r = bt(e),
    a = de("xhigh_effort", e, r);
  if (a !== void 0) return a;
  let d = iQs(e, r);
  if (d !== void 0) return d.includes("xhigh");
  if (
    r.includes("claude-3-") ||
    r === "claude-opus-4-0" ||
    r === "claude-opus-4-1" ||
    r === "claude-opus-4-5" ||
    r === "claude-opus-4-6" ||
    r === "claude-sonnet-4-0" ||
    r === "claude-sonnet-4-5" ||
    r === "claude-sonnet-4-6" ||
    r === "claude-haiku-4-5"
  )
    return !1;
  if (iR(r, "xhigh_effort", e) || r === "claude-mythos-5") return !0;
  return jue(Hd(e));
}
function de(e, n, r) {
  if (KZr("effort", r, n) === !1) return !1;
  let a = KZr(e, r, n);
  if (a === void 0) return;
  return a && lT(n);
}
function Be(e) {
  return hkt(e);
}
function T4(e) {
  return Xy() && (e === void 0 || Be(e));
}
function qP(e, n) {
  return e === !0 && T4(n);
}
function U5r(e, n, r) {
  if (n.sessionEffort?.kind === "level") {
    let a = n.sessionEffort.value;
    return !(r === a || (typeof r === "string" && dT(r) && DPe(r, e) === a));
  }
  return Ane(e, ru(n)) !== Ane(e, r);
}
function B5r(e, n, r) {
  if (r.sessionEffort?.kind === "level" || typeof n !== "string") return !1;
  let a = ub(e, ru(r, e)),
    d = ub(e, ru(r, e, Pge), { carriedEffort: null });
  return YG(n) === a && a !== d;
}
function dT(e) {
  return Fa.includes(e);
}
function v(e) {
  return Fa.indexOf(e);
}
var bOn = "high";
function y7s(e) {
  return dT(e) && v(e) > v(bOn);
}
function _7s(e) {
  let n = bt(e);
  return iR(n, "thinking_disabled_effort_cap", e) ?? n === "claude-opus-5";
}
function le(e) {
  let n = ue(),
    r = n.some((d) =>
      Object.values(d?.modelSettings ?? {}).some((u) => u?.maxEffortLevel !== void 0),
    )
      ? T$(e)
      : void 0,
    a = null;
  for (let d of n) {
    if (!d) continue;
    let u;
    if (r !== void 0)
      for (let [g, p] of Object.entries(d.modelSettings ?? {})) {
        let y = p?.maxEffortLevel;
        if (y !== void 0 && (u === void 0 || v(y) < v(u)) && T$(g) === r) u = y;
      }
    if (((u ??= d.maxEffortLevel), u !== void 0 && u !== "max" && (a === null || v(u) < v(a))))
      a = u;
  }
  return a;
}
function ue() {
  return [...Cm(), ...rs().map((e) => ge(e)), ...j()];
}
function mdd() {
  return ue()
    .flatMap((e) => [e, ...Object.values(e?.modelSettings ?? {})])
    .some((e) => (e?.maxEffortLevel ?? "max") !== "max");
}
function _$t(e) {
  let n = le(e),
    r = null,
    a = ve();
  if (a === "firstParty" || a === "gateway") {
    let u = bt(az(e.trim().toLowerCase()), { identity: !0 }),
      g = IFe().find(
        (p) => bt(az(p.apiName.trim().toLowerCase()), { identity: !0 }) === u,
      )?.maxEffortLevel;
    r = g != null && dT(g) ? g : null;
  }
  let d = r === null ? n : n === null ? r : v(n) < v(r) ? n : r;
  return d === "max" ? null : d;
}
function S$t(e) {
  if (ve() !== "firstParty") return null;
  let n = DMn();
  if (n === null) return null;
  let r = n.default_effort_level;
  if (r == null || !dT(r)) return null;
  let a = bt(az(e.trim().toLowerCase()), { identity: !0 });
  return bt(az(n.name.trim().toLowerCase()), { identity: !0 }) === a ? r : null;
}
function S7s(e) {
  return DMn()?.override_user_effort === !0 && S$t(e) !== null;
}
function w7s(e, n) {
  let r = _$t(n);
  return r === null || v(e) <= v(r);
}
function MPe(e) {
  let n = _$t(e);
  return Fa.filter((r) => n === null || v(r) <= v(n));
}
function DPe(e, n) {
  let r = _$t(n);
  return r !== null && v(e) > v(r) ? r : e;
}
function J(e, n) {
  if (n === "xhigh") return hkt(e);
  if (n === "max") return qNe(e);
  return !0;
}
function Ten(e, n, r, { mayReachMax: a = !1 } = {}) {
  let d = MPe(e).filter((u) => (a || u !== "max") && J(e, u));
  return r === 1 ? d.find((u) => v(u) > v(n)) : d.findLast((u) => v(u) < v(n));
}
function rEa(e, n) {
  return n !== "max" && Ten(e, n, 1) === void 0 && w7s("max", e) && qNe(e);
}
function pe(e) {
  return lT(e) && !vt() && dE() === void 0;
}
function gkt(e, n = Yd()) {
  return (
    (pe(wD(e)) || (n && lT(e) && dE() === void 0 && l9e(e) && S("tengu_mutable_flask", !1))) &&
    c4o()
  );
}
function c4o() {
  return S("tengu_velvety_kay", !1);
}
function hdd(e) {
  let n = _$t(e);
  return n !== null && Fa.some((r) => v(r) > v(n) && J(e, r));
}
function gdd(e, n) {
  if (typeof e !== "string" || !dT(e)) return null;
  let r = _$t(n);
  if (r === null || v(e) <= v(r)) return null;
  let a = ub(n, e) ?? r;
  return `Effort '${e}' exceeds the cap for ${n} set by your settings or organization; using '${a}'.`;
}
var Ee = { med: "medium" },
  Se = { ultracode: "xhigh" };
function i9e(e) {
  if (typeof e !== "string") return;
  let n = e.trim().toLowerCase();
  return Object.hasOwn(Se, n) ? n : void 0;
}
function w$t(e) {
  let n = i9e(e);
  return n === void 0 ? void 0 : Se[n];
}
function Uce(e) {
  return String(e);
}
function YG(e) {
  let n = e.trim().toLowerCase(),
    r = Ee[n] ?? n;
  return dT(r) ? r : void 0;
}
function kOn(e) {
  let n = YG(e);
  if (n !== void 0) return { level: n, warning: void 0 };
  let r = i9e(e);
  if (r !== void 0) return { level: r, warning: void 0 };
  return {
    level: void 0,
    warning: `Unknown --effort value '${e}' \u2014 ignoring it and using the default effort. Valid values: ${Fa.join(", ")}.`,
  };
}
function sie(e) {
  if (e === void 0 || e === null || e === "") return;
  if (typeof e === "number" && ae(e)) return e;
  let n = String(e).toLowerCase(),
    r = Ee[n] ?? n;
  if (dT(r)) return r;
  let a = parseInt(n, 10);
  if (!isNaN(a) && ae(a)) return a;
  return;
}
function lat(e) {
  if (e === "low" || e === "medium" || e === "high" || e === "xhigh") return e;
  return;
}
function vOn(e) {
  return xt().ultracode === !0 || i9e(e) === "ultracode";
}
function EOn() {
  let e = s.CLAUDE_CODE_SUBAGENT_EFFORT;
  return e === void 0 ? void 0 : YG(e);
}
function dE() {
  let e = s.CLAUDE_CODE_EFFORT_LEVEL;
  return e?.toLowerCase() === "unset" || e?.toLowerCase() === "auto" ? null : sie(e);
}
function K() {
  return Xo() ? void 0 : dE();
}
function LPe(e) {
  let n = K();
  return n === null ? void 0 : (n ?? e);
}
function Aen(e, n) {
  if (K() === void 0 || !lT(n)) return null;
  let r = ub(n, e, { carriedEffort: null });
  if (r === AOn(e, n)) return null;
  return `effort stays ${r === void 0 ? "auto" : Uce(r)} (set by CLAUDE_CODE_EFFORT_LEVEL)`;
}
var j5r = Object.freeze({ kind: "inherit" }),
  He = Object.freeze({ kind: "default" });
function Oge(e) {
  return { kind: "level", value: e };
}
function Mze(e, n) {
  if (e === void 0) return He;
  return n === void 0 ? Oge(e) : { kind: "level", value: e, steppedFrom: n };
}
function a9e(e) {
  return e.kind === "level" ? e.steppedFrom : void 0;
}
function Ye(e) {
  return e === void 0 ? j5r : Oge(e);
}
function sEa(e) {
  return e.kind === "level" ? String(e.value) : null;
}
function W5r(e) {
  return typeof e === "string" && e !== "" && e.length <= Ofd ? e : null;
}
function Dze(e, n) {
  return (
    e === n ||
    (e.kind === n.kind && (e.kind !== "level" || (n.kind === "level" && e.value === n.value)))
  );
}
var je = new Set([
    "claude-3-5-haiku",
    "claude-3-5-sonnet",
    "claude-3-7-sonnet",
    "claude-haiku-4-5",
    "claude-sonnet-4-0",
    "claude-sonnet-4-5",
    "claude-sonnet-4-6",
    "claude-sonnet-5",
    "claude-opus-4-0",
    "claude-opus-4-1",
    "claude-opus-4-5",
    "claude-opus-4-6",
    "claude-opus-4-7",
    "claude-opus-4-8",
    "claude-opus-5",
    "claude-fable-5",
    "claude-fable-5-1",
    "claude-mythos-5",
    "claude-mythos-5-1",
  ]),
  fe = new Map();
function iEa(e) {
  let n = fe.get(e);
  if (n === void 0) (n = je.has(e) || !yO(cc(e))), fe.set(e, n);
  return n;
}
function Ge() {
  let e = _e();
  if (e.firstStartVersion !== void 0) return [];
  let n = [];
  if (!e.unpinOpus47LaunchEffort) n.push("claude-opus-4-7");
  if (!e.unpinOpus48LaunchEffort) n.push("claude-opus-4-8");
  if (!e.unpinFable5LaunchEffort) {
    n.push("claude-fable-5");
    let r = s.ANTHROPIC_DEFAULT_FABLE_MODEL;
    if (r && !C$t(bt(on(r), { deterministic: !0, identity: !0 }))) n.push(T$(r));
  }
  return n;
}
function u4o() {
  let e = new Set(),
    n = [];
  for (let r of rs()) {
    if (r === "flagSettings") {
      let [u, g] = j();
      if (u !== void 0) n.push({ source: "projectSettings", settings: u });
      if (g !== void 0) n.push({ source: "localSettings", settings: g });
    }
    let a = En(r);
    if (a !== void 0) {
      let u = Ie(a);
      if (e.has(u) && r !== "flagSettings") continue;
      e.add(u);
    }
    let d = ge(r);
    if (d !== void 0 && d !== null) n.push({ source: r, settings: d });
  }
  return n;
}
function b$t({ flagLayerAsLaunched: e = !1 } = {}) {
  let n = u4o(),
    r = e ? _u() : null;
  if (r !== null && ("effortLevel" in r || "modelSettings" in r)) {
    let m = En("flagSettings"),
      h = m === void 0 ? null : $v(m, vT() ?? U6()).settings;
    n = n.map((c) =>
      c.source === "flagSettings"
        ? {
            source: c.source,
            settings: {
              ...c.settings,
              effortLevel: h?.effortLevel,
              modelSettings: h?.modelSettings,
            },
          }
        : c,
    );
  }
  let a = DMn(),
    d = a !== null && S7s(a.name) ? T$(a.name) : void 0,
    u,
    g,
    p = [];
  for (let { source: m, settings: h } of n) {
    let c = h.effortLevel !== void 0;
    if (m === "userSettings") {
      (u = lat(h.effortLevel)), p.push({ source: m, setsTopLevel: !1, settings: h });
      continue;
    }
    if (c) g = { level: lat(h.effortLevel) };
    p.push({ source: m, setsTopLevel: c, settings: h });
  }
  p.reverse();
  let y = p.map(({ settings: m }) => {
      let h = new Map();
      for (let [c, L] of Object.entries(m.modelSettings ?? {})) {
        let b = L?.effortLevel;
        if (b === void 0) continue;
        let x = T$(c);
        if (c === x || !h.has(x)) h.set(x, b);
      }
      return h;
    }),
    M = new Set();
  if (d !== void 0) M.add(d);
  for (let m of y) for (let h of m.keys()) M.add(h);
  let _ = {};
  for (let m of M) {
    if (m === d) _[m] = void 0;
    for (let [h, c] of p.entries()) {
      if (m === d && !We(c.source)) continue;
      let L = y[h].get(m);
      if (L !== void 0) {
        _[m] = lat(L);
        break;
      }
      if (c.setsTopLevel) {
        _[m] = lat(c.settings.effortLevel);
        break;
      }
    }
  }
  if (g !== void 0) u = void 0;
  if (u !== void 0) {
    for (let m of Ge())
      if (!Object.hasOwn(_, m) && !Object.hasOwn(Object.prototype, m)) _[m] = void 0;
  }
  return { default: g?.level, legacyUserEffort: u, byModel: _ };
}
function We(e) {
  return e === "policySettings" || e === "flagSettings";
}
function G5r(e) {
  if (!S7s(e)) return null;
  return oH(AOn(TOn(b$t(), e) ?? xOn(e), e));
}
function TOn(e, n) {
  let r = T$(n);
  if (Object.hasOwn(e.byModel, r)) return e.byModel[r];
  if (e.default !== void 0 || e.legacyUserEffort === void 0) return e.default;
  return iEa(r) ? e.legacyUserEffort : void 0;
}
function $e(e) {
  if (e.legacyUserEffort !== void 0) return !1;
  for (let n in e.byModel) return !1;
  return !0;
}
function T$(e) {
  return Kt(bt(SOe(e), { deterministic: !0, identity: !0 }));
}
function Je(e, n) {
  return aEa(e, { effortLevel: n }, { effortLevel: n });
}
function aEa(e, n, r) {
  let a = T$(e);
  return Object.hasOwn(Object.prototype, a) ? r : { modelSettings: { [a]: n } };
}
function ydd(e) {
  let n = kn()?.accountUuid;
  return n !== void 0 && ee(_e(), n, e);
}
function ru(e, n, r = Zoo) {
  let a = e.sessionEffort ?? j5r;
  switch (a.kind) {
    case "level":
      return a.value;
    case "default":
      return;
    case "inherit": {
      if (e.settingsEffortTable === void 0) return;
      if ($e(e.settingsEffortTable) && !se()) return e.settingsEffortTable.default;
      let d = n ?? on(e.mainLoopModelForSession ?? e.mainLoopModel ?? Gc());
      return POn(d, r) !== void 0 ? void 0 : TOn(e.settingsEffortTable, d);
    }
  }
}
function k$t(e, n) {
  return T$(e) === T$(n);
}
function Cen(e, n, r) {
  return e.sessionEffort?.kind !== "level" || n === void 0 || r === void 0 || k$t(n, r)
    ? e
    : b7s(e);
}
function lEa(e, n) {
  return ru(b7s(e), n, Pge);
}
function b7s(e) {
  return e.sessionEffort?.kind === "level" ? { ...e, sessionEffort: j5r } : e;
}
function Lze(e) {
  return e.kind === "level" && typeof e.value === "string" ? e.value : void 0;
}
function ub(e, n, { turnEffort: r, hookEffortValue: a, carriedEffort: d = Zoo(U4(e)) } = {}) {
  if (!lT(e)) return;
  let u = U4(e),
    g = le(u) !== null;
  if (a !== void 0) {
    let _ = typeof a === "number" && g ? oH(a) : a;
    return AOn(_, u);
  }
  if (iC(u)) return AOn("medium", u);
  let p = Ize()?.effort ?? dE();
  if (p === null && !g) return;
  let y = xOn(e, d),
    M = p ?? (p === null ? y : void 0) ?? r ?? n ?? y;
  if (typeof M === "number" && g) M = oH(M);
  return AOn(M, u);
}
function f4o(e, n) {
  let r = dE(),
    a = r !== void 0 && r !== n;
  if (!lT(e) || a) return;
  if (typeof n === "string") return DPe(n, e);
  if (n === void 0 && S$t(e)) return Ige(e);
  return;
}
function AOn(e, n) {
  let r = e;
  if (typeof r === "string" && dT(r)) r = DPe(r, n);
  if (r === "max" && !qNe(n)) r = "high";
  if (r === "xhigh" && !hkt(n)) r = "high";
  return r;
}
function Ige(e) {
  return oH(AOn(xOn(e), e));
}
function l9e(e) {
  return Ztn(wD(e));
}
function Hze(e, n) {
  return unn() && (!ye() || _I()) && he(e, n);
}
function dEa(e, n) {
  let r = ls();
  return unn() && (!ye() || _I() || (fGt() && iCt.some((a) => a === r)) || $D()) && he(e, n);
}
function z5r(e, n, r = !1) {
  let a = ub(e, n);
  return (r ? dEa(e, n) : Hze(e, n)) && typeof a === "string" && v(a) < v("xhigh");
}
function he(e, n) {
  return (
    pe(e) && Ztn(e) && typeof ub(e, n) === "string" && ub(e, n, { turnEffort: "xhigh" }) === "xhigh"
  );
}
function _dd(e, n, r, a, d) {
  if (!d) return !1;
  let u = sv();
  if (u === 0 || u === a) return !1;
  if (!lT(r)) return !1;
  if (typeof ub(r, e) !== "number" && typeof ub(r, n) !== "number" && l9e(r)) return !1;
  if (ub(r, e, { carriedEffort: null }) === ub(r, n)) return !1;
  if (Yd() && e !== void 0 && lat(typeof e === "string" ? DPe(e, r) : e) === void 0) return !1;
  return !0;
}
async function Ke(e, n, r) {
  return pr("userSettings", Je(n, e), void 0, r);
}
async function HPe(e, n, r = !0, a) {
  let d = e !== void 0 ? lat(e) : void 0;
  if (r && (e === void 0 || d !== void 0) && !Xo()) {
    let u = await Ke(d, n, a);
    if (u.error) return u.error;
  }
  return;
}
function COn(e, n) {
  let r = { sessionEffort: Ye(n ?? p7s(e)), settingsEffortTable: b$t() };
  return (jtr(r), r);
}
function v$t(e, n, r) {
  let a = ub(e, n, { turnEffort: r });
  return a === void 0 ? void 0 : oH(a);
}
function Ane(e, n, r) {
  return v$t(e, n, r) ?? "high";
}
function L3(e, n, r) {
  return lT(e) ? Ane(e, n, r) : void 0;
}
function ROn(e, n, r, a) {
  if (n === void 0 && r === void 0) return "";
  let d = a ?? ub(e, n, { turnEffort: r });
  if (d === void 0) return "";
  return ` with ${Uce(oH(d))} effort`;
}
function ae(e) {
  return Number.isInteger(e);
}
function oH(e) {
  if (typeof e === "string") return dT(e) ? e : "high";
  return "high";
}
function ze(e) {
  switch (e) {
    case "low":
      return "Quick, straightforward implementation with minimal overhead";
    case "medium":
      return "Balanced approach with standard implementation and testing";
    case "high":
      return "Comprehensive implementation with extensive testing and documentation";
    case "xhigh":
      return "Deeper reasoning than high, just below maximum (on supported models)";
    case "max":
      return `Maximum capability with deepest reasoning. ${xoe}`;
  }
}
function cEa(e) {
  if (typeof e === "string") {
    let n = ze(e);
    if (e === "high" && p7e() && S("tengu_slate_finch", !1))
      return `${n} \xB7 burns fastest \u2014 medium handles most tasks`;
    return n;
  }
  return "Balanced approach with standard implementation and testing";
}
function xOn(e, n) {
  let r = U4(e),
    a = z(r);
  return (a === void 0 ? n : void 0) ?? S$t(r) ?? a ?? Ze(r) ?? qe(e) ?? et(r);
}
function qe(e) {
  let n = U4(e),
    r = typeof e === "string" ? void 0 : e.clientData,
    a = (r === void 0 ? qw(n, "default_effort") : r)?.default_effort;
  return typeof a === "string" && dT(a) && J(n, a) ? a : void 0;
}
function POn(e, n = Zoo) {
  let r = n(e);
  return r !== void 0 && z(e) === void 0 ? r : void 0;
}
function OOn(e) {
  return S$t(e) !== null || z(e) !== void 0 || Zoo(e) !== void 0;
}
var Xe = "tengu_witty_wand",
  Qe = f(() => Te(o(), ce()));
function z(e) {
  let n = S(Xe, {});
  if (typeof n === "string") n = tt(n, !1);
  let r = Qe().safeParse(n);
  if (!r.success) return;
  let a = r.data[Kt(bt(e))],
    d = typeof a === "string" ? a.trim().toLowerCase() : void 0;
  return d !== void 0 && dT(d) ? d : void 0;
}
function Ze(e) {
  let n = epd(e, bt(e));
  return n !== void 0 && dT(n) ? n : void 0;
}
function et(e) {
  return Dc(bt(e))?.default_effort ?? "high";
}
function K5r(e, n) {
  let r = K();
  return (r === null || (r === void 0 && e === void 0)) && POn(n) === void 0;
}
function p4o(e, n) {
  return;
}
export {
  Jva,
  Ize,
  SOn,
  c7s,
  rdd,
  sdd,
  AK,
  idd,
  o9e,
  CQ,
  u7s,
  y$t,
  O5r,
  r4o,
  s4o,
  __,
  nH,
  Vke,
  Yoo,
  f7s,
  I5r,
  i4o,
  p7s,
  Xoo,
  Qva,
  Zva,
  mkt,
  r9e,
  add,
  eEa,
  m7s,
  ldd,
  M5r,
  aat,
  Joo,
  h7s,
  a4o,
  D5r,
  L5r,
  tEa,
  ddd,
  nEa,
  wOn,
  l4o,
  i7,
  Qoo,
  cdd,
  d4o,
  oEa,
  g7s,
  Zoo,
  Pge,
  H5r,
  udd,
  N5r,
  fdd,
  pdd,
  s9e,
  F5r,
  $5r,
  lT,
  qNe,
  hkt,
  T4,
  qP,
  U5r,
  B5r,
  dT,
  bOn,
  y7s,
  _7s,
  mdd,
  _$t,
  S$t,
  S7s,
  w7s,
  MPe,
  DPe,
  Ten,
  rEa,
  gkt,
  c4o,
  hdd,
  gdd,
  i9e,
  w$t,
  Uce,
  YG,
  kOn,
  sie,
  lat,
  vOn,
  EOn,
  dE,
  LPe,
  Aen,
  j5r,
  Oge,
  Mze,
  a9e,
  sEa,
  W5r,
  Dze,
  iEa,
  u4o,
  b$t,
  G5r,
  TOn,
  T$,
  aEa,
  ydd,
  ru,
  k$t,
  Cen,
  lEa,
  b7s,
  Lze,
  ub,
  f4o,
  AOn,
  Ige,
  l9e,
  Hze,
  dEa,
  z5r,
  _dd,
  HPe,
  COn,
  v$t,
  Ane,
  L3,
  ROn,
  oH,
  cEa,
  xOn,
  POn,
  OOn,
  K5r,
  p4o,
};
