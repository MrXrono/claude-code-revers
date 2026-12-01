// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { sv, hMe, Bnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { xn, PE, kln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { pO } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, ge, tC, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import {
  Eie,
  Ba,
  pb,
  iz,
  Y3,
  Zce,
  Fh,
  IK,
  MK,
  Z9e,
  _7,
  br,
  Tie,
  Aie,
  S7,
  GT,
  L4,
  iye,
  JO,
  zT,
  VUt,
  kMn,
  Gc,
  bt,
  _Oe,
  b2e,
  jB,
  Qs,
  on,
  WB,
  sw,
  HL,
  Rt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Fda, BWr, DXt, Hte, $8l, IGe, ZWr } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ch, Pso, Ld } from "/$bunfs/root/chunk-x38cttzz.js";
import { LPe, ru } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { qet } from "/$bunfs/root/chunk-g4tkt5za.js";
import { KMt, LLe, uDo, fDo, lL, J4i, AC, TR, jje, Wje, gLs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { fkr } from "/$bunfs/root/chunk-pt1eaz27.js";
import { fwl } from "/$bunfs/root/chunk-rh44pfxg.js";
import { I$i, bet, JTs, aRo } from "/$bunfs/root/chunk-j7f1v905.js";
import { Kt, Do, iC, IH } from "/$bunfs/root/chunk-h56r03bj.js";
function R(e) {
  switch (DXt(e)) {
    case "pay_per_request":
    case "included_in_plan":
      return !1;
    case "admin_billed":
      return BWr(e) || !Fda(e);
    case "needs_consent":
    case "needs_credits":
    case "out_of_credits":
    case "consented":
      return !0;
  }
}
function k(e, t, r) {
  if (!Rt()) return !1;
  let i = e !== null ? on(e) : Gc(),
    o = i.toLowerCase(),
    p = o.includes("opus") || o.includes("fable"),
    n = o.includes("opus-4-6"),
    l = o.includes("sonnet-4-6");
  if (t && pb(e)) return !0;
  if (R(i)) return !0;
  if (!sw(o)) return !1;
  if (p && r) return !1;
  return n || l;
}
function Xmt(e, t, r, i) {
  let o = Ba(),
    p = o && t && (!e || i?.announceKeptOn === !0),
    n = o && !!e && !t;
  return (
    (p ? " \xB7 Fast mode ON" : "") +
    (k(r, t, b2e()) ? " \xB7 Draws from usage credits" : "") +
    (n ? ` \xB7 Fast mode OFF${pb(r) ? " (/fast turns it on)" : ""}` : "")
  );
}
function dwl(e, t, r) {
  if (!!e === t) return null;
  return t
    ? `Fast mode ON${k(r, !0, b2e()) ? " \xB7 Draws from usage credits" : ""}`
    : "Fast mode OFF";
}
function UM(e) {
  let t = _Oe(e ?? zT());
  return e === null ? `${t} (default)` : t;
}
async function Jmt(...e) {
  let t = await L(...e);
  if (!t.ok) return { ...t, message: xn(t.message) };
  return t.creditsRefusal === void 0 ? t : { ...t, creditsRefusal: xn(t.creditsRefusal) };
}
async function L(e, t, r, i) {
  let o = e === "default" ? null : e;
  if (o === null) {
    let n = _7(zT(), "switch");
    if (n !== null)
      return (
        m("model_switch", "denied_by_managed_settings"),
        { ok: !1, message: n, code: "restricted_by_org" }
      );
  }
  let p;
  if (o) {
    let n = T(o);
    if (n !== null) {
      let l = Kt(o.trim().toLowerCase()),
        u = Fh(o),
        f = Eie("model");
      switch (n.kind) {
        case "disabled":
          return (
            m("model_switch", "alias_1m_disabled"),
            {
              ok: !1,
              message: f
                ? `1M context is turned off here (CLAUDE_CODE_DISABLE_1M_CONTEXT is set), so '${u}' isn't available. Run ${f} ${l} instead.`
                : `1M context is turned off (CLAUDE_CODE_DISABLE_1M_CONTEXT is set), so '${u}' isn\u2019t available. Switch to ${l} instead.`,
              code: "alias_1m_disabled",
            }
          );
        case "unsupported":
          return (
            m("model_switch", "alias_1m_unsupported"),
            {
              ok: !1,
              message: f
                ? `${PE(Qs(n.carrier))} doesn't have a 1M context window, so '${u}' isn't available. Run ${f} ${l} to use it with its standard context window.`
                : `${PE(Qs(n.carrier))} doesn\u2019t have a 1M context window, so '${u}' isn\u2019t available. Switch to ${l} to use its standard context window.`,
              code: "alias_1m_unsupported",
            }
          );
        case "noModeDependentVariant":
          return (
            m("model_switch", "alias_1m_no_mode_variant"),
            {
              ok: !1,
              message: f
                ? `'${u}' isn't available: the ${l} setting switches models in plan mode and has no 1M form. Run ${f} ${l}, or ${f} sonnet[1m] for a 1M context window.`
                : `'${u}' isn\u2019t available, because the ${l} setting switches models in plan mode and has no 1M form. You can switch to ${l}, or to sonnet[1m] for a 1M context window.`,
              code: "alias_1m_unsupported",
            }
          );
      }
    }
  }
  if (o && IK(o, MK())) {
    let n = JO(o);
    if (n === null) {
      let l = await aRo(o, t, r);
      if (l.outcome === "probe_failed")
        return (
          m("model_switch", "entitlement_probe_failed"),
          { ok: !1, message: l.error, code: "check_failed" }
        );
      if (l.outcome !== "overturned") {
        m("model_switch", "denied_by_entitlement");
        let u = Eie("model");
        return {
          ok: !1,
          message: `Model '${Fh(o)}' is restricted by your organization's settings. ${u ? `Run ${u} to choose a different model.` : "Switch to a different model."}`,
          code: "restricted_by_org",
        };
      }
    } else (p = o), (o = n);
  } else if (o && !br(o)) {
    let n = JO(o);
    if (n === null)
      return (
        m("model_switch", I(o)),
        {
          ok: !1,
          message: `Model '${Fh(o)}' is not available. Your organization restricts model selection.`,
          code: "restricted_by_org",
        }
      );
    (p = o), (o = n);
  }
  if (o && A$i(o))
    return (
      m("model_switch", "opus_1m_unavailable"),
      {
        ok: !1,
        message:
          "Opus with 1M context is not available for your account. Learn more: https://code.claude.com/docs/en/model-config#extended-context-with-1m",
        code: "unavailable_for_account",
      }
    );
  if (o && C$i(o))
    return (
      m("model_switch", "sonnet_1m_unavailable"),
      {
        ok: !1,
        message:
          "Sonnet with 1M context is not available for your account. Learn more: https://code.claude.com/docs/en/model-config#extended-context-with-1m",
        code: "unavailable_for_account",
      }
    );
  if (o && (!vt() || bet(o))) {
    let n = S7(o, { namedPick: !bet(o) });
    if (n)
      switch (n.reason) {
        case "disabled":
          if (n.notOffered)
            return (
              m("model_switch", "not_offered"),
              {
                ok: !1,
                message: `Model '${Fh(o)}' is not available. ${kln(n.description)}`,
                code: "not_offered",
              }
            );
          return (
            m("model_switch", "disabled_by_org"),
            {
              ok: !1,
              message:
                `Model '${Fh(o)}' is not currently available for your account. ${kln(n.description)}`.trimEnd(),
              code: "unavailable_for_account",
            }
          );
        case "absent": {
          let l = await I$i(JTs(o), { forceServerProbe: !0, credentials: r }, i?.deadlineMs),
            u = E(l, i);
          if (!l.valid && !u) {
            m("model_switch", l.notFound ? "fable_unavailable" : "fable_probe_failed");
            let f = Eie("model");
            return {
              ok: !1,
              message: l.notFound
                ? `${n.displayName} isn't available for your account yet. ${f ? `Run ${f} to pick another model.` : "Switch to a different model."}`
                : l.error,
              ...x(l.notFound || l.permissionDenied ? "unavailable_for_account" : F(l)),
              ...(l.serverRefusedModel === !0 && p === void 0 && { serverRefusedModel: !0 }),
            };
          }
          if (l.valid) qet(t, r);
          return {
            ok: !0,
            model: bet(o) ? o.trim().toLowerCase() : o,
            ...(p !== void 0 && { substitutedFrom: p }),
            ...(u && { unconfirmed: !0 }),
          };
        }
      }
  }
  if (!o) return { ok: !0, model: o };
  if (bet(o)) return { ok: !0, model: o.trim().toLowerCase() };
  try {
    let n = await I$i(
        JTs(o),
        { credentials: r, ...(i?.confirmWithServer === !1 && { serverProbe: !1 }) },
        i?.deadlineMs,
      ),
      l = !n.valid && n.creditsRequired === !0 && i?.acceptCreditsRequired === !0 && iRo(C(o)),
      u = E(n, i),
      f = !n.valid && n.sharedLimitReached === !0 && i?.acceptSharedLimitRefusal === !0;
    if (!n.valid && !l && !u && !f) {
      let g = F(n),
        h = n.retryable || n.authFailed || n.oauthOrgNotAllowed || n.sessionModeRefused;
      return (
        m("model_switch", (h ? g : void 0) ?? "invalid_model"),
        {
          ok: !1,
          message: n.error,
          ...x(g),
          ...(n.serverRefusedModel === !0 && p === void 0 && { serverRefusedModel: !0 }),
        }
      );
    }
    return {
      ok: !0,
      model: C(o),
      ...(p !== void 0 && { substitutedFrom: p }),
      ...(!n.valid && l && { creditsRefusal: n.error }),
      ...(u && { unconfirmed: !0 }),
    };
  } catch (n) {
    return (
      m("model_switch", "validate_exception"),
      { ok: !1, message: `Failed to validate model: ${kln(d(n))}`, code: "check_failed" }
    );
  }
}
function C(e) {
  return e;
}
async function BM(e, t, r, i, o = {}) {
  let p = t(),
    n = lL(p),
    l = P(p, r);
  if (l.length === 0) return { decision: "proceed", skipConfirm: !1, messages: [] };
  let u = [],
    f,
    g = !1,
    h = !0;
  for (let S of l) {
    let M = await J4i(e, { ...S, requestedModel: r, source: i }, { signal: o.signal });
    if ((u.push(...M.messages), M.decision === "block")) return { ...M, messages: u };
    if (M.decision === "ask") (g = !0), (f ??= M.reason);
    else h = h && M.skipConfirm;
  }
  if (lL(t()) !== n) {
    if (o.revalidating)
      return {
        decision: "block",
        reason: "the session model changed while a PreModelSwitch hook was running; pick again",
        messages: u,
      };
    let S = await BM(e, t, r, i, { ...o, revalidating: !0 });
    return { ...S, messages: [...u, ...S.messages] };
  }
  return g
    ? { decision: "ask", reason: f, messages: u }
    : { decision: "proceed", skipConfirm: h, messages: u };
}
function P(e, t) {
  let r = fDo(e),
    i = e.toolPermissionContext.mode,
    o = [i, i === "plan" ? "default" : "plan"],
    p = new Set(),
    n = [];
  for (let l of o) {
    let u = uDo(r, l),
      f = uDo(t, l),
      g = `${u}\x00${f}`;
    if (u !== f && !p.has(g)) p.add(g), n.push({ fromModel: u, toModel: f });
  }
  return n;
}
function _4t(e) {
  return [
    `Model switch blocked by a PreModelSwitch hook${e.reason !== void 0 ? `: ${kh(e.reason)}` : e.decision === "ask" ? ": confirmation required, and this session cannot ask" : ""}`,
    ...e.messages.map(kh),
  ].join(`
`);
}
function kh(e) {
  return Ld(ch(Pso(e.trimEnd())));
}
function b5(e, t, r) {
  return [
    `Model switch to ${UM(e)} was blocked by a PreModelSwitch hook${t ? `: ${kh(t)}` : ""}`,
    ...r.map(kh),
  ].join(`
`);
}
async function S4t(e, t, r, i, o, p, n, l, u) {
  let f = r().fastMode;
  if (
    (hMe(),
    AC(e, r(), t, p),
    i((w) => ({ ...w, mainLoopModel: t, mainLoopModelForSession: null })),
    n !== void 0)
  )
    a("model_switch", "family_alias_stepped_down");
  else c("model_switch");
  let g = Ba() ? iz(t, f) : !!f;
  if (Ba()) {
    if ((Zce(), g !== !!f)) i((w) => ({ ...w, fastMode: g })), Y3(f, g);
  }
  let h = o ? await IKn(t, l) : null;
  u?.(h);
  let S = h?.kind === "saved",
    M = `${jje}${TR(UM(t))}${S ? Wje : " for this session only"}`;
  (M += Xmt(f, g, t, { announceKeptOn: !0 })), (M += MKn(h)), (M += (S ? E$i(t) : "") || T$i(t));
  let y = vt() ? null : fkr(Kpe(t), r().autoCompactWindow);
  if (y !== null)
    M += `
${y.text}`;
  return M;
}
var N = 3000,
  ukr = 15000;
async function IKn(e, t, r = N) {
  if (iC(e)) return null;
  let i = pr("userSettings", { model: e ?? void 0 }, void 0, t);
  i.then((p) => (p.error ? void 0 : fwl(e))).catch(() => {});
  let o = await ue(i, r);
  if (o === void 0) return (a("model_set_default", "unconfirmed"), { kind: "unconfirmed" });
  if (o.error) return (m("model_set_default", "write_failed"), { kind: "failed", error: o.error });
  return (c("model_set_default"), { kind: "saved" });
}
function MKn(e) {
  if (e === null || e.kind === "saved") return "";
  let t = Ms(En("userSettings") ?? "settings.json");
  switch (e.kind) {
    case "unconfirmed":
      return ` \xB7 couldn't confirm it was saved as your default (${t} is still being written)`;
    case "failed": {
      let r = e.error.cause,
        i =
          r instanceof Error ? `can't be written (${b(r) ?? kln(r.message)})` : "isn't valid JSON";
      return ` \xB7 couldn't save it as your default: ${t} ${i}`;
    }
  }
}
function E$i(e) {
  let t = s.ANTHROPIC_MODEL;
  if (!t || !br(t)) return "";
  if (!v(e ?? zT(), t)) return "";
  return _("ANTHROPIC_MODEL is set to ", jB(t), " \u2014 new sessions use that while it is set");
}
function v(e, t) {
  let r = on(e),
    i = on(t);
  return (
    L4(e) ||
    bt(r, { identity: !0 }) !== bt(i, { identity: !0 }) ||
    /\[1m\]$/i.test(r) !== /\[1m\]$/i.test(i)
  );
}
function T$i(e) {
  let t = tC("model");
  if (t !== "projectSettings" && t !== "localSettings" && t !== "policySettings") {
    let o = VUt();
    if (o !== null && e !== null && t !== "flagSettings" && !s.ANTHROPIC_MODEL && v(e, o.model))
      return O(o);
    return "";
  }
  if (t !== "policySettings") {
    let o = VUt();
    if (o !== null && !s.ANTHROPIC_MODEL) {
      if (e === null) return "";
      if (v(e, o.model)) return O(o);
      return "";
    }
  }
  let r = ge(t)?.model;
  if (r === void 0 || e === r) return "";
  let i = t === "policySettings" ? "Managed settings" : pO(t);
  return _(`${i} pins `, jB(r), " \u2014 that applies on restart");
}
function _(e, t, r) {
  return `${Pe.dim(`
     ${e}`)}${TR(t)}${Pe.dim(r)}`;
}
function O(e) {
  let t = jB(e.model);
  switch (e.kind) {
    case "org":
      return _("Your organization's default (", t, ") applies on restart");
    case "standard":
      return _(
        "Your organization's default model isn't available in this build, so the standard default (",
        t,
        ") applies on restart",
      );
  }
}
function D(e) {
  return Kt(e.toLowerCase().trim()) === "opusplan" ? [GT(), on(e)] : [on(e)];
}
function T(e) {
  let t = e.toLowerCase().trim(),
    r = Kt(t);
  if (r === t || !bet(t)) return null;
  if (WB()) return { kind: "disabled" };
  let i = D(t).find((o) => kMn(o));
  if (i !== void 0) return { kind: "unsupported", carrier: Kt(i) };
  if (L4(r) && iye(t) === null) return { kind: "noModeDependentVariant" };
  return null;
}
function A$i(e) {
  let t = e.toLowerCase();
  if (!(t.includes("opus") && t.includes("[1m]"))) return !1;
  if (D(e).every((r) => HL(r))) return !1;
  return !Tie() && !b2e();
}
var A = new Set([
  "claude-sonnet-4-5",
  "claude-sonnet-4-0",
  "claude-3-7-sonnet",
  "claude-3-5-sonnet",
]);
function C$i(e) {
  let t = e.toLowerCase();
  if (!((t.includes("sonnet") && t.includes("[1m]")) || t.trim() === "opusplan[1m]")) return !1;
  if (A.has(bt(t.trim(), { identity: !0 }))) return !1;
  if (HL(on(e))) return !1;
  return !Aie();
}
function Kpe(e) {
  return on(e ?? zT());
}
function YTs(e, t, r, i, o) {
  if (o === void 0) return !1;
  let p = sv();
  if (p === 0 || p === i) return !1;
  let n = Kpe(e),
    l = Kpe(LLe({ mainLoopModel: t, mainLoopModelForSession: r })),
    u = Do(IH(n));
  if (u === Do(IH(l))) return !1;
  let f = o.response?.message.model;
  return !(typeof f === "string" && (f === u || Bnr(u)?.has(f) === !0));
}
function sRo(e) {
  let t = TR(UM(e.mainLoopModel)),
    r = LPe(ru(e)),
    i = r !== void 0 ? ` (effort: ${r})` : "",
    o = KMt(e.mainLoopModelForSession, e.mainLoopModel);
  if (o !== null)
    return `${gLs}${TR(UM(o))} (this session only)${i}
Base model: ${t}`;
  let p = IGe(),
    n = p !== void 0 ? ` (${ZWr(TR(UM(p.previousModel)))})` : "";
  return `${gLs}${t}${n}${i}`;
}
function iRo(e) {
  let t = on(e ?? zT());
  return $8l(t);
}
var cwl = "needs usage-credits consent \u2014 run /model first";
function v1e(e) {
  if (e === null) return !1;
  return Hte(on(e));
}
function E(e, t) {
  return !1;
}
function F(e) {
  if (e.notFound) return "not_found";
  if (e.permissionDenied) return "unavailable_for_account";
  if (e.notAllowed) return "restricted_by_org";
  if (e.oauthOrgNotAllowed) return "oauth_org_not_allowed";
  if (e.authFailed) return "auth_failed";
  if (e.creditsRequired && e.serverRefusedModel) return "credits_required";
  if (e.rateLimited) return "rate_limit";
  if (e.noAnswer) return "check_unreachable";
  if (e.serverError) return "check_server_error";
  if (e.retryable) return "check_failed";
  return e.rejected ? "check_rejected" : void 0;
}
function x(e) {
  return e === void 0 ? {} : { code: e };
}
function I(e) {
  try {
    return Z9e(e) ? "denied_by_managed_settings" : "not_allowed";
  } catch {
    return "not_allowed";
  }
}
export {
  Xmt,
  dwl,
  UM,
  Jmt,
  BM,
  _4t,
  kh,
  b5,
  S4t,
  ukr,
  IKn,
  MKn,
  E$i,
  T$i,
  A$i,
  C$i,
  Kpe,
  YTs,
  sRo,
  iRo,
  cwl,
  v1e,
};
