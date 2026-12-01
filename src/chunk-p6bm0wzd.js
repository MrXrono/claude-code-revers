// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, M, j, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { B, I_, jtr, Fy, Om, We, j4a, jn, TU, qut, pc } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Lt, hu, BCd, mO } from "/$bunfs/root/chunk-km97xqf9.js";
import { oJe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Fa, jb } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { c0 } from "/$bunfs/root/chunk-hh04f5zh.js";
import { El } from "/$bunfs/root/chunk-16659z4r.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import {
  p7s,
  N5r,
  fdd,
  T4,
  qP,
  U5r,
  B5r,
  dT,
  S7s,
  DPe,
  i9e,
  w$t,
  kOn,
  sie,
  dE,
  Oge,
  Mze,
  sEa,
  W5r,
  Dze,
  iEa,
  u4o,
  TOn,
  T$,
  ru,
  Lze,
  ub,
  f4o,
  Ane,
  POn,
  OOn,
} from "/$bunfs/root/chunk-e4ay5vyt.js";
import { pon } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  Js,
  nnn,
  BB,
  pb,
  Zat,
  Ypd,
  ht,
  Gc,
  dnn,
  knn,
  C2e,
  FMn,
  sao,
  ys,
  S,
  _e,
  Yu,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { yn, zR } from "/$bunfs/root/chunk-amve48s7.js";
import { Uge } from "/$bunfs/root/chunk-br9k2f97.js";
import { bzr, kzr, Tst, rGo, Azr } from "/$bunfs/root/chunk-6qrk6a8t.js";
import {
  _Rl,
  IRl,
  Tre,
  Lxr,
  Twe,
  _q,
  lL,
  ADl,
  Q4i,
  jIr,
  ite,
  eRe,
  k8i,
  yJ,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { WTa } from "/$bunfs/root/chunk-abj28dzx.js";
import { jad } from "/$bunfs/root/chunk-n8pccja5.js";
import { tf } from "/$bunfs/root/chunk-kbbmkpst.js";
import { XFt, _sd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { wrd } from "/$bunfs/root/chunk-jzqawf6h.js";
import { eWo, WQn, SCn } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { Cyt } from "/$bunfs/root/chunk-nabj303b.js";
import { SGr } from "/$bunfs/root/chunk-5thebamf.js";
import { W8n } from "/$bunfs/root/chunk-vtkgx540.js";
import { J1 } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { EFt, f8e } from "/$bunfs/root/chunk-qg8922hf.js";
import { cRn } from "/$bunfs/root/chunk-j4fjspf9.js";
import { lPe, kYs, xit } from "/$bunfs/root/chunk-6n4d71ge.js";
import { b4t } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { Gpe, FF } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { v_s } from "/$bunfs/root/chunk-rvbctr6s.js";
import { tko } from "/$bunfs/root/chunk-dakz9wjw.js";
import { VX } from "/$bunfs/root/chunk-wd9awkev.js";
import { dkr } from "/$bunfs/root/chunk-179gt230.js";
import { Z$i } from "/$bunfs/root/chunk-mfkm79kr.js";
import { Phe, N7t, hf, PJn, p_, OJn, hj, LSt } from "/$bunfs/root/chunk-px5mn7p7.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ta, OQr } from "/$bunfs/root/chunk-efszt7ay.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var ce = 500,
  Vgs = 6,
  me = 120,
  W = 60,
  ge = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/,
  qgs = ["high", "xhigh", "max"],
  IAi = ["medium", "high", "xhigh"],
  ye = ["high"],
  q = "medium",
  Ee = 200,
  MAi = f(() =>
    u({
      title: o()
        .min(1)
        .max(me)
        .refine(WWn, "title must not contain control chars")
        .refine(Hbo, "title must be a single line")
        .optional(),
      body: o()
        .min(1)
        .max(ce)
        .refine(WWn, "body must not contain control chars")
        .refine((e) => Z(e) <= Vgs, `body must be at most ${Vgs} lines`),
      confirmLabel: o()
        .min(1)
        .max(W)
        .refine(WWn, "confirmLabel must not contain control chars")
        .refine(Hbo, "confirmLabel must be a single line")
        .optional(),
      cancelLabel: o()
        .min(1)
        .max(W)
        .refine(WWn, "cancelLabel must not contain control chars")
        .refine(Hbo, "cancelLabel must be a single line")
        .optional(),
      cancelFirst: M().optional(),
      fromEffort: pt([j(qgs), I(j(qgs)).min(1)]).optional(),
      toEffort: j(IAi).optional(),
      showWarning: M().optional(),
      warningText: o()
        .min(1)
        .max(Ee)
        .refine(WWn, "warningText must not contain control chars")
        .refine(Hbo, "warningText must be a single line")
        .optional(),
    }),
  );
function he(e) {
  let n = z(e.toEffort ?? q);
  return V(e).every((l) => n < z(l));
}
function V(e) {
  if (e.fromEffort === void 0) return ye;
  return typeof e.fromEffort === "string" ? [e.fromEffort] : e.fromEffort;
}
function z(e) {
  return Fa.indexOf(e);
}
var Mfr = {
    "claude-opus-5": { flag: "tengu_radiant_island", from: ["high"] },
    "claude-fable-5-1": { flag: "tengu_steady_plum", from: ["high", "xhigh", "max"] },
  },
  Y = "claude-opus-5";
function Ygs(e) {
  let n = T$(e);
  return Object.hasOwn(Mfr, n) ? n : void 0;
}
function ssl({ model: e, effortValue: n }) {
  let l = _e(),
    r = Ygs(e);
  if (!l.hasCompletedOnboarding || r === void 0 || ve(l, r)) return;
  let d = DAi({ model: e, effortValue: n });
  if (d === void 0) return;
  let { cohort: p, fromLevel: g } = d,
    _ = ke(S(Mfr[r].flag, {}));
  if (_ === void 0 || !V(_).includes(g)) return;
  let v = _.toEffort ?? q;
  return { ..._, cohort: p, modelKey: r, fromLevel: g, toLevel: v };
}
function ve(e, n) {
  return (
    e.hasSeenEffortMediumNudgeByModel?.[n] === !0 || (n === Y && e.hasSeenEffortMediumNudge === !0)
  );
}
function isl(e, n) {
  let l = n === Y;
  if (e.hasSeenEffortMediumNudgeByModel?.[n] === !0 && (!l || e.hasSeenEffortMediumNudge === !0))
    return e;
  return {
    ...e,
    hasSeenEffortMediumNudgeByModel: { ...e.hasSeenEffortMediumNudgeByModel, [n]: !0 },
    ...(l && { hasSeenEffortMediumNudge: !0 }),
  };
}
function ke(e) {
  let n = MAi(),
    l = n.safeParse(e);
  if (l.success) return G(l.data);
  if (typeof e !== "object" || e === null || Object.keys(e).length === 0) return;
  a("effort_medium_nudge", "served_copy_invalid");
  let r = new Set(l.error.issues.map((p) => p.path[0]));
  if (r.has("body") || r.has("fromEffort") || r.has("toEffort")) return;
  let d = n.safeParse(Hs(e, (p, g) => r.has(g)));
  return d.success ? G(d.data) : void 0;
}
function G(e) {
  if (he(e)) return e;
  a("effort_medium_nudge", "served_copy_invalid");
  return;
}
function DAi({ model: e, effortValue: n }) {
  let l = Ygs(e);
  if (
    l === void 0 ||
    dE() !== void 0 ||
    vt() ||
    !Yt("userSettings") ||
    S7s(e) ||
    Yu() ||
    s.CLAUDE_BRIDGE_REATTACH_SESSION !== void 0 ||
    Om() !== void 0
  )
    return;
  let r = Me(Ane(e, n), Mfr[l].from);
  if (r === void 0) return;
  let d = P(e);
  if (d === void 0 && n === void 0) return { cohort: "default", fromLevel: r };
  if (d?.source === "userSettings" && d.effortLevel === r && n === r)
    return { cohort: "user_pin", fromLevel: r };
  return;
}
function Me(e, n) {
  return n.find((l) => l === e);
}
function P(e) {
  let n = T$(e),
    l = u4o();
  for (let { source: r, settings: d } of l.toReversed()) {
    let p;
    for (let [_, v] of Object.entries(d.modelSettings ?? {})) {
      let k = v?.effortLevel;
      if (k === void 0 || T$(_) !== n) continue;
      if (_ === n) {
        p = k;
        break;
      }
      p ??= k;
    }
    let g = p ?? (r !== "userSettings" || iEa(n) ? d.effortLevel : void 0);
    if (g !== void 0) return { source: r, effortLevel: g };
  }
  return;
}
function LAi(e) {
  return e.replace(
    /\r\n?/g,
    `
`,
  );
}
function Z(e) {
  return (
    It(
      LAi(e),
      `
`,
    ) + 1
  );
}
function Hbo(e) {
  return Z(e) === 1 && !e.includes("\t");
}
function WWn(e) {
  return !ge.test(e);
}
function BBe(e, n) {
  let l = ub(e, n);
  return typeof l === "string" ? l : null;
}
function Dfr(e, { model: n, getAppState: l, setAppState: r }) {
  if (!Azr())
    return (
      m("bridge_flag_settings", "disabled"),
      { ok: !1, error: "apply_flag_settings: effort changes over Remote Control are turned off" }
    );
  let d,
    p,
    g = !1;
  if ("effortLevel" in e && !B5r(n, e.effortLevel, l())) {
    if (((g = !0), e.effortLevel != null)) {
      let h = sie(e.effortLevel) ?? w$t(e.effortLevel);
      if (typeof h !== "string" || !dT(h))
        return (
          m("bridge_flag_settings", "invalid_effort_level"),
          { ok: !1, error: "apply_flag_settings: unrecognized effortLevel" }
        );
      (d = h), (p = DPe(h, n));
    }
    let y = dE();
    if (y !== void 0 && p !== y)
      return (
        m("bridge_flag_settings", "env_override"),
        {
          ok: !1,
          error: "apply_flag_settings: CLAUDE_CODE_EFFORT_LEVEL overrides effort for this session",
        }
      );
  }
  let _ = i9e(e.effortLevel) === "ultracode",
    v = "ultracode" in e ? e.ultracode === !0 : void 0;
  if ((v === !0 || (v === void 0 && _)) && !T4(n))
    return (
      m("bridge_flag_settings", "ultracode_unavailable"),
      {
        ok: !1,
        error: `apply_flag_settings: ultracode is not available for this session (${T4() ? `${n} does not support it` : "dynamic workflows are off"})`,
      }
    );
  r((y) => {
    let h = g && !_ && U5r(n, y, d),
      E = y;
    if (g) {
      let b = Mze(p);
      if (!Dze(E.sessionEffort, b)) E = { ...E, sessionEffort: b };
    }
    if (v === void 0) {
      if (_) {
        if (!E.ultracode) E = { ...E, ultracode: !0 };
      } else if (h && E.ultracode) E = { ...E, ultracode: !1 };
    } else if ((E.ultracode ?? !1) !== v) E = { ...E, ultracode: v };
    return E;
  });
  let k = l();
  return (
    t(
      `[bridge] apply_flag_settings applied effort=${ru(k) ?? "auto"} ultracode=${k.ultracode === !0}`,
    ),
    { ok: !0 }
  );
}
function Nbo(e, n, l) {
  let r = e.settingsEffortTable,
    d = T$(n),
    p = T$(l);
  if (TOn(r, n) === void 0)
    return Object.hasOwn(r.byModel, d) ? r : { ...r, byModel: { ...r.byModel, [d]: void 0 } };
  let g = ru(e, n);
  if (
    e.sessionEffort.kind !== "inherit" ||
    g === void 0 ||
    !Object.hasOwn(r.byModel, d) ||
    Object.hasOwn(r.byModel, p) ||
    TOn(r, l) !== void 0 ||
    OOn(l) ||
    dE() !== void 0 ||
    !Azr() ||
    (!r.keptKeys?.includes(d) && P(n)?.source !== "userSettings")
  )
    return r;
  return {
    ...r,
    byModel: { ...r.byModel, [p]: BBe(n, g) ?? g },
    keptKeys: [...(r.keptKeys ?? []), p],
  };
}
function asl(e, { getAppState: n, setAppState: l, latch: r }) {
  let d = kOn(e.trim()).level,
    p = d === void 0 ? void 0 : p7s(d);
  if (p === void 0) return { ok: !1, error: "unrecognized effort" };
  let g = i9e(d) === "ultracode",
    _ = !g && r.seedSetUltracode;
  return (
    (r.seedSetUltracode = g),
    l((v) => {
      let k = v;
      if (!Dze(v.sessionEffort, Oge(p))) k = { ...k, sessionEffort: Oge(p) };
      if (g && !k.ultracode) k = { ...k, ultracode: !0 };
      else if (_ && k.ultracode) k = { ...k, ultracode: !1 };
      return k;
    }),
    t(`[bridge] effort seeded effort=${ru(n()) ?? "auto"} ultracode=${n().ultracode === !0}`),
    { ok: !0 }
  );
}
function GWn({ level: e, ultracodeActive: n, requestId: l }) {
  let r = J();
  if (!r || !Azr()) return;
  let d = Xr(),
    p = {};
  if (e !== void 0) {
    if (((d.lastKnownEffort = e), d.lastReportedEffort !== e))
      (d.lastReportedEffort = e), (p.effort_level = e);
  }
  if (n !== void 0) {
    if (((d.lastKnownUltracodeActive = n), d.lastReportedUltracodeActive !== n))
      (d.lastReportedUltracodeActive = n), (p.is_ultracode_active = n || null);
  }
  if (l !== void 0) (d.lastKnownEffortRequestId = l), (p.effort_request_id = l);
  if (Object.keys(p).length > 0) r.reportMetadata(p);
}
function jBe(e, n) {
  if (!J()) return;
  let l = f4o(e, ru(n, e) ?? POn(e));
  GWn({ level: l === void 0 ? null : BBe(e, l), ultracodeActive: qP(n.ultracode, e) });
}
function Lfr(e) {
  GWn({ requestId: W5r(e) });
}
function J() {
  let e = Xr(),
    n = e.replHandle ?? e.sdkHostedHandle;
  return n && !n.outboundOnly ? n : null;
}
function lsl() {
  let e = Xr();
  (e.lastReportedEffort = void 0),
    (e.lastReportedUltracodeActive = void 0),
    GWn({
      level: e.lastKnownEffort,
      ultracodeActive: e.lastKnownUltracodeActive,
      requestId: e.lastKnownEffortRequestId,
    });
}
function HAi(e) {
  return e !== "requesting" && Tst();
}
function Q() {
  return !eRe() && !ite();
}
function Fbo(e) {
  if (
    e.type === "system" &&
    "subtype" in e &&
    e.subtype === "status" &&
    "compact_error" in e &&
    e.compact_error !== void 0 &&
    !Q()
  )
    return { ...e, compact_error: void 0 };
  return e;
}
var R = new tko();
function dsl() {
  R.skip();
}
function jfn({ status: e, permissionMode: n, compactResult: l, compactError: r }) {
  try {
    if (e === "requesting") R.skip();
    if (!HAi(e)) return;
    Js({
      type: "system",
      subtype: "status",
      status: e,
      ...(n !== void 0 && { permissionMode: n }),
      ...(l !== void 0 && { compact_result: l }),
      ...(r !== void 0 && Q() && { compact_error: r }),
    });
  } catch (d) {
    i(d);
  }
}
function csl() {
  try {
    return pc() && rGo();
  } catch {
    return !0;
  }
}
function NAi(e, n) {
  try {
    if (!pc()) {
      R.skip();
      return;
    }
    if (yJ(e.event)) return;
    if ((R.add(e.event), !rGo())) return;
    Js({
      type: "stream_event",
      event: e.event,
      parent_tool_use_id: null,
      ...(e.ttftMs !== void 0 && { ttft_ms: e.ttftMs }),
      ...(n !== void 0 && { user_message_uuid: n, user_message_uuids: [n] }),
    });
  } catch (l) {
    i(l);
  }
}
function usl(e, n, l) {
  if (e.parent_tool_use_id !== null || yJ(e.event)) return;
  if ((l.add(e.event), !rGo() || !S("tengu_breezy_blanket", !0))) return;
  if (e.user_message_uuid === void 0) return e;
  let { user_message_uuid: r, user_message_uuids: d, resume_reason: p, owed_rows: g, ..._ } = e;
  return r === n ? { ..._, user_message_uuid: r, user_message_uuids: [r] } : _;
}
var be = 32768,
  Ce = 512;
function oe(e, n, l, r) {
  if (r?.onInternalMetadataChanged === void 0) return;
  if (
    e.alwaysAllowRules.session === n.alwaysAllowRules.session &&
    e.alwaysDenyRules.session === n.alwaysDenyRules.session &&
    e.alwaysAskRules.session === n.alwaysAskRules.session
  )
    return;
  let d = _sd(l),
    { pluginRulesToKeep: p } = r,
    { record: g, whole: _ } = ee(n, d, p),
    v = Lt(g, ee(e, new Set(), p).record);
  if (r.keepsSessionRules !== !0) {
    if (r.keepsSessionRules === !1 && !v)
      a("ccr_kept_session_rules", "write_held_record_not_restored");
    return;
  }
  if (!_) a("ccr_kept_session_rules", "lists_not_written_whole");
  if (!v) r.notifyInternalMetadataChanged(g);
}
function te(e) {
  let n = A(e.session_deny_rules),
    l = A(e.session_ask_rules),
    r = N(e.session_allow_rules, n.whole && l.whole);
  if (!r.whole) a("ccr_kept_session_rules", "lists_not_restored_whole");
  let d = tf() ? [] : jad(r.rules);
  if (d.length + n.rules.length + l.rules.length === 0) return (p) => p;
  if (n.rules.length + l.rules.length > 0)
    c("ccr_kept_session_rules", { count: n.rules.length + l.rules.length });
  return (p) => ({
    ...p,
    sessionRulesFromRecord: {
      deny: oJe(n.rules, p.alwaysDenyRules.session ?? [], XFt),
      ask: oJe(l.rules, p.alwaysAskRules.session ?? [], XFt),
    },
    ...(d.length > 0 && { alwaysAllowRules: { ...p.alwaysAllowRules, session: d } }),
    ...(n.rules.length > 0 && {
      alwaysDenyRules: {
        ...p.alwaysDenyRules,
        session: w([...n.rules, ...(p.alwaysDenyRules.session ?? [])]),
      },
    }),
    ...(l.rules.length > 0 && {
      alwaysAskRules: {
        ...p.alwaysAskRules,
        session: w([...l.rules, ...(p.alwaysAskRules.session ?? [])]),
      },
    }),
  });
}
function fsl(e, n, l) {
  let r = new Set(l.alwaysAllowRules.session),
    d = new Set(l.alwaysDenyRules.session),
    p = new Set(l.alwaysAskRules.session);
  e.keepsSessionRules =
    n !== null &&
    n.readFailed !== !0 &&
    A(n.internal?.session_deny_rules).rules.every((g) => d.has(g)) &&
    A(n.internal?.session_ask_rules).rules.every((g) => p.has(g)) &&
    (tf() || N(n.internal?.session_allow_rules, !1).rules.every((g) => r.has(g)));
}
function F(e) {
  if (
    typeof e !== "string" ||
    e.length > Ce ||
    /[\p{C}\p{Zl}\p{Zp}`]/u.test(e) ||
    (We() && jb.test(e))
  )
    return !1;
  let n = c0(e);
  return /^[\w.*-]+$/.test(n.kind === "call" ? n.toolName : e);
}
function w(e) {
  return C(e.toReversed()).reverse();
}
function D(e) {
  let n = 1,
    l = e.findIndex((r) => ((n += Buffer.byteLength(ts(r)) + 1), n > be));
  return e.slice(0, l === -1 ? void 0 : l);
}
function A(e) {
  let n = Array.isArray(e) ? e : [],
    l = w(n.filter(F)),
    r = D(l);
  return {
    rules: r,
    whole: (Array.isArray(e) || e === void 0 || e === null) && n.every(F) && r.length === l.length,
  };
}
function Le(e) {
  let n = c0(e);
  return n.kind === "call" && n.toolName === `mcp__${Ta}__select_browser` && OQr.test(n.rawContent);
}
function Ae(e) {
  if (!F(e) || !e.startsWith("mcp__")) return !1;
  let n = c0(e);
  return n.kind === "call" && /^[\w-]+$/.test(n.rawContent);
}
function N(e, n, l = []) {
  let r = (Array.isArray(e) ? e : []).filter(
      (g) => typeof g === "string" && (!g.startsWith("mcp__") || (We() && Le(g))),
    ),
    d = C([...r, ...l]);
  if (n && D(d).length === d.length) return { rules: d, whole: !0 };
  let p = d.filter((g) => jb.test(g));
  return { rules: D(p), whole: !1 };
}
function ee(e, n, l) {
  let r = A(e.alwaysDenyRules.session),
    d = A(e.alwaysAskRules.session),
    p = e.alwaysAllowRules.session?.filter((k) => !n.has(k) || jb.test(k)) ?? [],
    g = Array.from(l?.(p) ?? [], ([k, y]) => `${k}(${y})`),
    { rules: _, whole: v } = N(p, r.whole && d.whole, g.filter(Ae));
  return {
    record: {
      session_allow_rules: _.length > 0 ? _ : null,
      session_deny_rules: r.rules.length > 0 ? r.rules : null,
      session_ask_rules: d.rules.length > 0 ? d.rules : null,
    },
    whole: v,
  };
}
var Te = "bot_protected_tengu_greedy_heron",
  Re = 2000;
function ne(e, n, l, r) {
  if (
    n === void 0 ||
    (n.totalDenials === (e?.totalDenials ?? 0) &&
      n.consecutiveDenials === (e?.consecutiveDenials ?? 0)) ||
    l?.onInternalMetadataChanged !== void 0 ||
    !U()
  )
    return;
  k8i(n.consecutiveDenials, n.totalDenials, r);
}
async function FAi(e, n) {
  if (e?.sessionId !== B() || (e.consecutive === 0 && e.total === 0) || !U()) return;
  if (
    (await ue(
      ys().catch(() => null),
      Re,
    ),
    !U())
  )
    return;
  n((l) => ({
    ...l,
    denialTracking: {
      ...l.denialTracking,
      consecutiveDenials: e.consecutive,
      totalDenials: e.total,
    },
  })),
    c("auto_mode_saved_denial_counts");
}
function U() {
  return El() && Fy() === "stdio" && X(Te, { safe: !0 });
}
function $bo(e, n) {
  let l = Object.keys(e),
    r = Object.keys(n);
  if (l.length !== r.length) return !1;
  for (let d = 0; d < r.length; d++) {
    let p = r[d];
    if (p === void 0 || p !== l[d]) return !1;
    let g = e[p],
      _ = n[p];
    if (g === _) continue;
    if (g === void 0 || _ === void 0) return !1;
    for (let v of Object.keys(_))
      if (v !== "progress" && (!Object.hasOwn(g, v) || g[v] !== _[v])) return !1;
    for (let v of Object.keys(g)) if (v !== "progress" && !Object.hasOwn(_, v)) return !1;
  }
  return !0;
}
var Se = u({
  status_category: o(),
  status_detail: o(),
  needs_action: o(),
  recent_action: o().optional(),
  description: o().optional(),
  reply: o().optional(),
  standing: o().optional(),
});
function xe(e) {
  return (n) => {
    let l = n.toolPermissionContext;
    if (typeof e.permission_mode === "string") {
      let d = mO(e.permission_mode);
      if ((pon(d), d === "bypassPermissions" && (HR() || !l.isBypassPermissionsModeAvailable)))
        t(
          "[externalMetadataToAppState] Refusing restored mode 'bypassPermissions' (disabled by settings/policy or session not launched with --dangerously-skip-permissions); falling back to 'default'",
          { level: "warn" },
        ),
          (d = "default");
      try {
        if (((l = { ...FF(l.mode, d, l), mode: d }), d === "auto")) l = Gpe(l);
      } catch (p) {
        t(
          `[externalMetadataToAppState] transitionPermissionMode rejected restored mode '${d}': ${H(p).message}`,
        );
      }
    }
    let r = Se.safeParse(e.post_turn_summary);
    return {
      ...n,
      toolPermissionContext: l,
      ...(typeof e.is_ultraplan_mode === "boolean" && { isUltraplanMode: e.is_ultraplan_mode }),
      ...(r.success && { postTurnSummary: r.data }),
    };
  };
}
function Oe(e) {
  let n = te(e);
  return (l) => {
    let r = n(l.toolPermissionContext);
    return r === l.toolPermissionContext ? l : { ...l, toolPermissionContext: r };
  };
}
function psl(e) {
  let n = Oe(e.internal ?? {});
  return (l) => xe(e.external ?? {})(n(l));
}
function Hfr({ newState: e, oldState: n }, l, r, d, p) {
  let g = n.toolPermissionContext.mode,
    _ = e.toolPermissionContext.mode,
    v = e.proactivityLevel !== n.proactivityLevel;
  if (g !== _) {
    if (g === "plan") j4a();
    let y = hu(g),
      h = hu(_);
    if (y !== h) {
      let E = BCd({
          rule: "first-entry",
          prevMode: g,
          newMode: _,
          prevUltraplan: n.isUltraplanMode,
          newUltraplan: e.isUltraplanMode,
        }),
        b = E.is_ultraplan_mode;
      if ((r?.notifyMetadataChanged(E), r?.isWorkerPermissionModeRecordEnabled))
        r.notifyInternalMetadataChanged({
          worker_permission_mode: h,
          plan_doc: null,
          plan_entered_by:
            _ === "plan" && e.toolPermissionContext.planEnteredBy === "model" ? "model" : null,
        });
      if ((EFt(_, b), !r)) jfn({ status: null, permissionMode: h });
    }
    r?.notifyPermissionModeChanged(_), SCn(_);
  } else if (v) r?.notifyProactivityLevelChanged();
  if (
    g === _ &&
    n.toolPermissionContext.planEnteredBy === "model" &&
    e.toolPermissionContext.planEnteredBy !== "model" &&
    r?.isWorkerPermissionModeRecordEnabled
  )
    r.notifyInternalMetadataChanged({ plan_entered_by: null });
  let k = e.toolPermissionContext.planDoc?.id;
  if (k !== n.toolPermissionContext.planDoc?.id && r?.isWorkerPermissionModeRecordEnabled)
    r.notifyInternalMetadataChanged(
      k === void 0 ? { plan_doc: null } : { plan_doc: { id: k }, worker_permission_mode: hu(_) },
    );
  if (g !== _ || v) {
    if (
      (J1(
        "--permission-mode",
        ["--inherit-permission-mode"],
        Twe(_, e.proactivityLevel, _q(e.toolPermissionContext)),
        void 0,
        d,
      ),
      v)
    )
      J1("--proactivity", [], e.proactivityLevel, void 0, d);
  }
  if (e.toolPermissionContext !== n.toolPermissionContext) wrd();
  if (
    e.toolPermissionContext.isBypassPermissionsModeAvailable !==
      n.toolPermissionContext.isBypassPermissionsModeAvailable &&
    WQn()?.permissionMode
  )
    eWo({ bypassPermissionsAvailable: e.toolPermissionContext.isBypassPermissionsModeAvailable });
  if (
    e.toolPermissionContext.additionalWorkingDirectories !==
      n.toolPermissionContext.additionalWorkingDirectories &&
    SGr(e.toolPermissionContext)
  )
    try {
      import.meta
        .require("/$bunfs/root/chunk-zmj0s8bc.js")
        .mcpClientModule()
        .notifyMcpRootsListChanged();
    } catch (y) {
      t(`Failed to notify MCP servers of roots change: ${H(y).message}`);
    }
  if (e.tasks !== n.tasks) {
    let y = $bo(n.tasks, e.tasks);
    if (r) {
      let h = {};
      if (!y) {
        if (!ie(n, e, ae)) h.running_background_tasks = Nfr(e);
        if (VX() && !ie(n, e, le)) h.running_foreground_agents = Fe(e);
      }
      let E = r.resumableOrphanedAgents,
        b = E.filter((O) => !Object.hasOwn(e.tasks, O.task_id));
      if (b.length !== E.length) (r.resumableOrphanedAgents = b), (h.resumable_orphaned_agents = b);
      if (Object.keys(h).length > 0) r.notifyInternalMetadataChanged(h);
    }
    if (!y) {
      let h = Object.values(n.tasks).filter(K),
        E = Object.values(e.tasks).filter(K);
      if (
        h.length !== E.length ||
        E.some((b, O) => {
          let L = h[O];
          return (
            L === void 0 ||
            PJn(b, e.tasks) !== PJn(L, n.tasks) ||
            (b !== L &&
              (b.id !== L.id ||
                b.description !== L.description ||
                hj(b) !== hj(L) ||
                OJn(b) !== OJn(L) ||
                x(b) !== x(L)))
          );
        })
      )
        Js({ type: "system", subtype: "background_tasks_changed", tasks: fe(e) });
    }
  }
  if (
    (oe(n.toolPermissionContext, e.toolPermissionContext, l, r),
    ne(n.denialTracking, e.denialTracking, r, d),
    e.mainLoopModel !== n.mainLoopModel ||
      e.mainLoopModelForSession !== n.mainLoopModelForSession ||
      e.toolPermissionContext.mode !== n.toolPermissionContext.mode)
  ) {
    let y = ADl(l);
    try {
      let h = lL(n),
        E = lL(e);
      if (h !== E) {
        if (
          (Cyt(["seven_day_overage_included"]),
          e.mainLoopModel !== n.mainLoopModel ||
            e.mainLoopModelForSession !== n.mainLoopModelForSession)
        )
          IRl(l.host, h, E);
        if (!jn())
          Q4i(l, { fromModel: h, toModel: E, requestedModel: y.requestedModel, source: y.source });
        if ((fdd(E), pe())) {
          let { noteMainModelSwitch: b } = import.meta.require("/$bunfs/root/chunk-k7wyrv01.js");
          b(l, E, y.source);
        }
      }
    } catch (h) {
      i(H(h));
    }
  }
  if (e.mainLoopModel !== n.mainLoopModel) {
    let y = e.mainLoopModel,
      h = bzr(() => I_(y)),
      E = ht();
    try {
      f8e(E);
    } catch (b) {
      i(H(b));
    }
    jBe(E, e),
      b4t(),
      jIr(l.precompute),
      kzr(d, p, h),
      r?.notifyMetadataChanged({ model: y ?? Gc() }),
      J1("--launch-model-request", [], (y && dnn(y)) ?? null, void 0, d),
      J1("--model", ["-m"], y, void 0, d);
  }
  if (e.fotwClaim?.phase === "granted" && n.fotwClaim?.phase !== "granted") b4t();
  if (!Dze(e.sessionEffort, n.sessionEffort) || e.settingsEffortTable !== n.settingsEffortTable)
    jtr({ sessionEffort: e.sessionEffort, settingsEffortTable: e.settingsEffortTable });
  if (e.settingsEffortTable !== n.settingsEffortTable && Dze(e.sessionEffort, n.sessionEffort))
    jBe(ht(), e);
  if (!Dze(e.sessionEffort, n.sessionEffort)) {
    N5r(), qut().clear();
    let y = r?.ultracodeActivePatch(qP(e.ultracode, ht()));
    r?.notifyMetadataChanged({ effort_level: sEa(e.sessionEffort), ...y }),
      jBe(ht(), e),
      re(e.sessionEffort, d);
  }
  if (e.fastMode !== n.fastMode) {
    if (
      (Be(e.fastMode === !0, d),
      e.fastMode === !0 &&
        e.mainLoopModel === n.mainLoopModel &&
        e.mainLoopModelForSession === n.mainLoopModelForSession)
    )
      Zat(ht());
  }
  if (e.mainLoopModelForSession !== n.mainLoopModelForSession) {
    let y = ht();
    try {
      f8e(y);
    } catch (h) {
      i(H(h));
    }
    if (
      (jBe(y, e),
      nnn() &&
        (e.mainLoopModelForSession === null || e.mainLoopModelForSession === void 0) &&
        n.mainLoopModelForSession !== null &&
        n.mainLoopModelForSession !== void 0 &&
        e.mainLoopModel === n.mainLoopModel)
    )
      I_(e.mainLoopModel), r?.notifyMetadataChanged({ model: e.mainLoopModel ?? Gc() });
  }
  if (e.advisorModel !== n.advisorModel) J1("--advisor", [], e.advisorModel ?? null, void 0, d);
  if (r && e.frameUrls !== n.frameUrls) {
    let y = xit(),
      h = We() ? kYs() : lPe(),
      E = Lxr(e.frameUrls)
        .map(([, b]) => b)
        .filter((b) => (b.mcpPublishedHere === !0 ? h : y));
    if (E.length > 0 || (y && Tre(n.frameUrls).length > 0))
      r.notifyMetadataChanged({ artifacts: E.length === 0 ? null : E.map(Z$i) });
  }
  if (r && !De(e.activeGoal, n.activeGoal)) {
    let y = e.activeGoal;
    if ((r.notifyActiveGoalChanged(y), y)) {
      let { tokens_at_start: h, ...E } = $Ai(y);
      r.notifyMetadataChanged({ goal: { ...E, last_reason: E.last_reason ?? null, met: !1 } });
    } else r.notifyMetadataChanged({ goal: null });
  }
  if (
    r &&
    (e.autoCompactWindow !== n.autoCompactWindow ||
      e.mainLoopModel !== n.mainLoopModel ||
      e.mainLoopModelForSession !== n.mainLoopModelForSession ||
      e.settings !== n.settings)
  )
    r.notifyAutocompactInputsChanged();
  if (e.verbose !== n.verbose) Uge("verbose", e.verbose, d);
  if (e.settings !== n.settings) {
    try {
      if ((knn(), C2e(), FMn(), sao(), e.settings.env !== n.settings.env || WTa()))
        v_s(), r?.notifyAutocompactInputsChanged();
    } catch (y) {
      t(`Failed to apply settings change (clear auth caches / re-apply env): ${H(y).message}`, {
        level: "error",
      });
    }
    if (e.settings.outputStyle !== n.settings.outputStyle) TU("output_style");
  }
  if (
    e.ultracode !== n.ultracode ||
    e.mainLoopModel !== n.mainLoopModel ||
    e.mainLoopModelForSession !== n.mainLoopModelForSession ||
    e.settings !== n.settings
  ) {
    let y = qP(e.ultracode, ht());
    if (
      n.ultracode === !0 &&
      e.ultracode !== !0 &&
      e.sessionEffort.kind === "level" &&
      Dze(e.sessionEffort, n.sessionEffort)
    )
      r?.notifyMetadataChanged({
        effort_level: sEa(e.sessionEffort),
        ...r.ultracodeActivePatch(y),
      }),
        re(e.sessionEffort, d);
    else r?.notifyUltracodeActive(y);
    GWn({ ultracodeActive: y });
  }
}
function re(e, n) {
  switch (e.kind) {
    case "inherit":
    case "default":
      J1("--effort", [], null, void 0, n);
      return;
    case "level": {
      let l = Lze(e);
      if (l !== void 0 && dT(l)) J1("--effort", [], l, void 0, n);
      return;
    }
  }
}
function Pe(e, n) {
  if (e.type !== "local_bash" && e.type !== "monitor_mcp" && e.type !== "monitor_ws") return !1;
  let l = e.agentId !== void 0 ? n[e.agentId] : void 0;
  return l !== void 0 && hf(l);
}
function se(e) {
  if (yn().clientLaunches.has(e.id)) return {};
  return {
    agent_type: e.agentType,
    ...(e.selectedAgent && { is_built_in: e.selectedAgent.source === "built-in" }),
    forked_skill: e.forkedSkillName !== void 0,
    main_thread_spawned: e.spawnDepth === 1 && e.parentAgentId === void 0,
    default_launch: e.cwd === void 0 && e.launchedWithDefaults === !0,
    ...(e.cwd === void 0 && e.launchModel !== void 0 && { launch_model: e.launchModel }),
    ...(e.requestShape && { request_shape: e.requestShape }),
    ...(e.launchToolUseId && { launch_tool_use_id: e.launchToolUseId }),
  };
}
function Nfr(e) {
  return Object.values(e.tasks)
    .filter(ae)
    .map((n) => ({
      task_id: n.id,
      task_type: n.type,
      description: n.description,
      ...((n.type === "local_bash" || n.type === "monitor_mcp" || n.type === "monitor_ws") &&
        n.agentId !== void 0 && { owner_agent_id: n.agentId }),
      ...(n.type === "local_bash" && n.kind !== void 0 && { shell_kind: n.kind }),
      ...(Phe(n) && { ambient: !0 }),
      ...(n.type === "local_agent" && {
        ...se(n),
        run_id: zR(n.id),
        warning_owed: _Rl(n.id),
        ...(n.awaitedByMainTurn === !0 && VX() && { woken_by_call: n.toolUseId }),
      }),
      ...(Pe(n, e.tasks) && { observer_owned: !0 }),
    }));
}
function ae(e) {
  return (
    p_(e) &&
    !hf(e) &&
    (e.type === "local_bash" ||
      e.type === "monitor_mcp" ||
      e.type === "monitor_ws" ||
      e.type === "local_agent" ||
      e.type === "local_workflow")
  );
}
function ie(e, n, l) {
  let r = Object.values(e.tasks).filter(l),
    d = Object.values(n.tasks).filter(l);
  return r.length === d.length && d.every((p, g) => p.id === r[g]?.id);
}
function Fe({ tasks: e }) {
  return Object.values(e)
    .filter(le)
    .map((n) => ({
      task_id: n.id,
      task_type: n.type,
      description: n.description,
      tool_use_id: n.toolUseId,
      ...se(n),
      run_id: zR(n.id),
    }));
}
function le(e) {
  return (
    e.type === "local_agent" &&
    e.status === "running" &&
    e.isBackgrounded === !1 &&
    e.directCall === !0 &&
    e.toolUseId !== void 0 &&
    e.spawnDepth === 1 &&
    e.parentAgentId === void 0
  );
}
var we = ["condition", "setAt", "iterations", "tokensAtStart", "lastReason"];
function $Ai(e) {
  return {
    condition: e.condition,
    iterations: e.iterations,
    set_at: e.setAt,
    tokens_at_start: e.tokensAtStart,
    ...(e.lastReason !== void 0 && { last_reason: e.lastReason }),
  };
}
function De(e, n) {
  if (e === n) return !0;
  if (e === void 0 || n === void 0) return !1;
  return we.every((l) => e[l] === n[l]);
}
function fe(e) {
  return Object.values(e.tasks)
    .filter(K)
    .map((n) => ({
      task_id: n.id,
      run_id: zR(n.id),
      task_type: n.type,
      subagent_type: LSt(n),
      description: n.description,
      parent_task_id: PJn(n, e.tasks),
      ...(hj(n) && { ambient: !0 }),
      ...(OJn(n) && { awaited: !0 }),
      ...(x(n) && { off_host: !0, tool_use_id: n.toolUseId }),
    }));
}
function K(e) {
  return !(pe() && N7t(e)) && p_(e) && !hf(e) && (!W8n(e) || x(e)) && e.type !== "post_turn_memory";
}
function x(e) {
  return e.type === "mcp_task" && e.polledBy !== void 0 && e.pollerStopped === void 0 && cRn();
}
function Be(e, n) {
  if (!e && (!pb(ht()) || BB(ht()) !== null || Ypd())) return;
  dkr(e, n);
}
function rPt(e) {
  Js({ type: "system", subtype: "background_tasks_changed", tasks: fe(e) });
}
function msl(e, n, l) {
  e.settleUltracodeActive(qP(n, ht()), l);
}
export {
  Vgs,
  qgs,
  IAi,
  MAi,
  Mfr,
  Ygs,
  ssl,
  isl,
  DAi,
  LAi,
  Hbo,
  WWn,
  BBe,
  Dfr,
  Nbo,
  asl,
  GWn,
  jBe,
  Lfr,
  lsl,
  HAi,
  Fbo,
  dsl,
  jfn,
  csl,
  NAi,
  usl,
  fsl,
  FAi,
  $bo,
  psl,
  Hfr,
  Nfr,
  $Ai,
  rPt,
  msl,
};
