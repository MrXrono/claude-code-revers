// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $t, km, tzt, nzt, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { hGt } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xn, kln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { gco, Jn, ve, Un, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { E7e, DDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { eIe } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { pH } from "/$bunfs/root/chunk-nygg6d2r.js";
import {
  Eie,
  Fh,
  AFe,
  e3o,
  br,
  i3o,
  rlt,
  on,
  Qm,
  w7,
  IFe,
  klt,
  lBt,
  S,
  Ve,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { rCn, PGe, eca, Axe, Fbe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Z4, qlo, o$e, $7e, Kon, Twd, eae } from "/$bunfs/root/chunk-vsyqv80r.js";
import { ixr, iN } from "/$bunfs/root/chunk-80fdvzwc.js";
import { qet } from "/$bunfs/root/chunk-g4tkt5za.js";
import { v_e, yUe } from "/$bunfs/root/chunk-h56r03bj.js";
var k = new Set(["fetch_error", "unknown", "org_level_disabled_until"]),
  F = "tengu_eager_thimble",
  I = 5000,
  T = 2500;
function D() {
  return Jn().providerCache.validatedModels;
}
async function XTs(e, o) {
  let r = e.trim();
  if (!r) return { valid: !1, error: "Model name cannot be empty" };
  if (!br(r, o.skipEntitlementDenyOverlay || vt() ? { skipEntitlementDenyOverlay: !0 } : void 0))
    return {
      valid: !1,
      error: `Model '${Fh(r)}' is not in the list of available models`,
      notAllowed: !0,
    };
  if (!o.forceServerProbe) {
    let p = r.toLowerCase();
    if (v_e.includes(p)) return { valid: !0 };
    if (r === s.ANTHROPIC_CUSTOM_MODEL_OPTION) return { valid: !0 };
    if (eca(r) && rlt()?.picker.options.some((E) => E.model.trim() === r)) return { valid: !0 };
    if (D().has(r)) return { valid: !0 };
  }
  let n = ve(),
    u = s.ANTHROPIC_BASE_URL,
    l = u && URL.canParse(u) ? new URL(u).hostname : void 0,
    y =
      Sa() ||
      (l !== void 0 &&
        (l === "anthropic.com" ||
          l.endsWith(".anthropic.com") ||
          hGt.some((p) => new URL(p).hostname === l)));
  if (!(n === "gateway" || (n === "firstParty" && !y)) && /[\s\p{Cc}\p{Cf}]/u.test(r))
    return { valid: !1, error: `Model '${Fh(r)}' not found`, notFound: !0 };
  if (o.serverProbe === !1 || vt()) return { valid: !0 };
  let f,
    _ = Date.now(),
    v = 0;
  for (; ; v++) {
    let p = v > 0;
    if (!S(F, !1)) f = await M(r, o, p);
    else {
      let P = Date.now(),
        { result: R, hedged: O } = await lBt({
          first: klt(async (g) => ({ second: !1, result: await M(r, o, p, g) })),
          send: async (g) => ({ second: !0, result: await M(r, o, p, g) }),
          isAnswer: (g) => !g.second || g.result.valid,
          delayMs: I,
          stillWanted: () => !o.signal?.aborted,
        });
      if (((f = R.result), O)) {
        let g = { duration_ms: Date.now() - P };
        if (R.second) c("model_check_second_request", g);
        else if (f.valid) a("model_check_second_request", "first_accepted", g);
        else m("model_check_second_request", "none_accepted", g);
      }
    }
    if (f.valid || !f.overloaded || o.automatic) break;
    let E = pH(v + 1, f.overloaded.retryAfter);
    if (Date.now() - _ + E >= T) break;
    if ((await G(E, o.signal), o.signal?.aborted)) break;
  }
  if (v > 0) {
    let p = { count: v };
    if (f.valid) c("model_check_overloaded_resend", p);
    else if (f.overloaded) m("model_check_overloaded_resend", "still_overloaded", p);
    else a("model_check_overloaded_resend", "other_end", p);
  }
  if (f.valid) D().add(r);
  return f;
}
async function M(e, o, r, n) {
  try {
    let u = () =>
      iN({
        model: e,
        max_tokens: 1,
        maxRetries: 0,
        querySource: "model_validation",
        resendWithoutRefusedContext1m: !0,
        isCallerResend: r,
        credentials: o.credentials,
        timeout: o.timeout,
        signal: o.signal && n ? AbortSignal.any([o.signal, n]) : (n ?? o.signal),
        messages: [
          {
            role: "user",
            content: [{ type: "text", text: "Hi", cache_control: { type: "ephemeral" } }],
          },
        ],
      });
    return (await (o.automatic ? u() : DDn(u)), { valid: !0 });
  } catch (u) {
    return x(u, e);
  }
}
var L = 15000;
async function C(e, o) {
  let r = Jn(),
    n = r.sessionModelDenyReprobe.generation,
    u = new AbortController(),
    l = await ue(
      XTs(e, {
        forceServerProbe: o.forceServerProbe,
        skipEntitlementDenyOverlay: o.skipEntitlementDenyOverlay,
        automatic: o.automatic,
        credentials: o.credentials,
        timeout: o.deadlineMs,
        signal: u.signal,
      }),
      o.deadlineMs,
    );
  if (l === void 0) return (u.abort(), { probe: void 0, accountChanged: !1 });
  let y = r.sessionModelDenyReprobe.generation !== n;
  if (y) r.providerCache.validatedModels.delete(e.trim());
  return { probe: l, accountChanged: y };
}
async function I$i(e, o, r) {
  if (r === void 0 || o.serverProbe === !1) return XTs(e, o);
  let { probe: n, accountChanged: u } = await C(e, { ...o, deadlineMs: r });
  if (n === void 0 || u) {
    let l = Eie("model");
    return {
      valid: !1,
      error: `Couldn't confirm model "${Fh(e)}" with the API, so the model was not changed. ${l ? `Try again, or run ${l} to see available models.` : "Try again."}`,
      retryable: !0,
      noAnswer: !0,
    };
  }
  return n;
}
function bet(e) {
  let o = e.toLowerCase().trim();
  return yUe(o);
}
function JTs(e) {
  return bet(e) || i3o(e) ? on(e) : e;
}
async function aRo(e, o, r) {
  try {
    if (!br(e, { skipEntitlementDenyOverlay: !0 })) return { outcome: "denied_by_policy" };
    if (vt()) {
      if (bet(e)) return A("Use a full model ID instead.");
      return (w(e), { outcome: "overturned" });
    }
    let n = JTs(e);
    if (bet(n)) return { outcome: "denied_by_policy" };
    let u = Jn(),
      { confirmedEntitlementDenies: l } = u.providerCache,
      y = AFe(n),
      h = l.get(y);
    if (h !== void 0 && Date.now() - h < gco) return { outcome: "denied_by_server" };
    let { probe: f, accountChanged: _ } = await C(n, {
      credentials: r,
      deadlineMs: L,
      forceServerProbe: !0,
      skipEntitlementDenyOverlay: !0,
      automatic: !0,
    });
    if (f === void 0)
      return (t("[model-access] stale-deny re-probe timed out", { level: "warn" }), A());
    if (!f.valid && !f.notFound && !f.permissionDenied) return A(_ ? void 0 : f.error);
    if (_)
      return (
        t(
          "[model-access] stale-deny re-probe answered after the account changed; recording nothing",
        ),
        { outcome: f.valid ? "overturned" : "denied_by_server" }
      );
    if (!f.valid) {
      let v = Date.now();
      l.set(y, v);
      for (let p of IFe()) if (e3o(p, e)) l.set(AFe(p.apiName), v);
      return { outcome: "denied_by_server" };
    }
    l.delete(y), w(e);
    try {
      await N(e, o);
    } catch (v) {
      if (b(v) !== void 0)
        t(`[model-access] stale-deny eviction failed: ${d(v)}`, { level: "warn" });
      else i(v);
    }
    return (qet(o, r), { outcome: "overturned" });
  } catch (n) {
    return (i(n), A());
  }
}
function w(e) {
  let { overturnedEntitlementDenies: o } = Jn().providerCache,
    r = Date.now();
  for (let n of IFe()) if (e3o(n, e)) o.set(AFe(n.apiName), r);
}
async function lRo(e, o, r) {
  return (await aRo(e, o, r)).outcome;
}
async function N(e, o) {
  await Ve((r) => {
    let n = r.modelAccessCache;
    if (!n?.length) return r;
    let u = n.filter((l) => {
      if (
        l == null ||
        typeof l !== "object" ||
        typeof l.apiName !== "string" ||
        typeof l.entitled !== "boolean"
      )
        return !0;
      return !e3o(l, e);
    });
    return u.length === n.length ? r : { ...r, modelAccessCache: u };
  }, o);
}
function x(e, o) {
  if (e instanceof nzt) {
    let r = ixr(o),
      n = r ? `. Try '${Fh(r)}' instead` : "";
    return {
      valid: !1,
      error: `Model '${Fh(o)}' not found${n}`,
      notFound: !0,
      ...($7e(e) && { serverRefusedModel: !0 }),
    };
  }
  if (e instanceof $t) {
    if (e instanceof tzt)
      return {
        valid: !1,
        error: "Authentication failed. Please check your API credentials.",
        authFailed: !0,
        ...(qlo(e) && { oauthOrgNotAllowed: !0 }),
      };
    if (e instanceof km) {
      let _ = Fbe(e);
      return {
        valid: !1,
        error: "Network error. Please check your internet connection \xB7 model not changed",
        retryable: !0,
        noAnswer: !0,
        ...(_?.status === 529 && { overloaded: { retryAfter: _.retryAfter } }),
      };
    }
    let r = e.error;
    if (
      r &&
      typeof r === "object" &&
      "type" in r &&
      r.type === "not_found_error" &&
      "message" in r &&
      typeof r.message === "string" &&
      r.message.includes("model:")
    )
      return {
        valid: !1,
        error: `Model '${Fh(o)}' not found`,
        notFound: !0,
        serverRefusedModel: !0,
      };
    if (o$e(e))
      return {
        valid: !1,
        error: `Model '${Fh(o)}' isn't available for your account`,
        permissionDenied: !0,
        serverRefusedModel: !0,
      };
    let n = r?.error?.details,
      u = e.status === 429 && n?.error_code === "credits_required",
      l = e.headers?.get?.(rCn),
      y = u && !l && !k.has(e.headers?.get?.(PGe) ?? n?.disabled_reason ?? ""),
      h = kln(xn(eae(e))).replace(/[.!?\u2026]+$/, "");
    if (
      Z4(e) ||
      (e.status === 403 && E7e(e.headers?.get?.("x-amzn-errortype") ?? void 0, e.message))
    )
      return { valid: !1, error: `API error: ${h} \xB7 model not changed`, authFailed: !0 };
    let f =
      U(e.status) ||
      (e.status === 407 && Boolean(eIe())) ||
      (e.status === 403 && (s.CLAUDE_CODE_REMOTE || (Un() && !Qm() && w7())));
    return {
      valid: !1,
      error: `API error: ${h} \xB7 model not changed`,
      ...(f ? { retryable: !0 } : { rejected: !0 }),
      ...(qlo(e) && { oauthOrgNotAllowed: !0 }),
      ...((e.status === 408 || (e.status ?? 0) >= 500) && { serverError: !0 }),
      ...(e.status === 529 &&
        e.headers?.get?.("x-should-retry") !== "false" &&
        !Axe(e) && { overloaded: { retryAfter: e.headers?.get?.("retry-after") ?? null } }),
      ...(e.status === 429 && { rateLimited: !0 }),
      ...(u && { creditsRequired: !0 }),
      ...(e.status === 400 && Kon(e) && { sessionModeRefused: !0 }),
      ...(e.status === 400 && Twd(e) && { needsAutoMode: !0 }),
      ...(e.status === 429 &&
        !u &&
        (l === "five_hour" || l === "seven_day") && { sharedLimitReached: !0 }),
      ...(y && { serverRefusedModel: !0 }),
    };
  }
  return { valid: !1, error: `Unable to validate model: ${kln(xn(d(e)))}`, retryable: !0 };
}
function U(e) {
  return e === void 0 || e === 408 || e === 409 || e === 429 || e >= 500;
}
function A(e = "Try again.") {
  return {
    outcome: "probe_failed",
    error: `Couldn't check whether your account can use this model. ${e}`,
  };
}
export { XTs, I$i, bet, JTs, aRo, lRo };
