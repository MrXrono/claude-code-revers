// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Re, bf, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { g2e, uao, Nie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Kd, xZo, li } from "/$bunfs/root/chunk-km97xqf9.js";
import { Frn } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Tti, aIa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { kKe } from "/$bunfs/root/chunk-nkhw0hes.js";
import { stn } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { ggt, ma } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ibn, MI } from "/$bunfs/root/chunk-nabj303b.js";
import { HEs } from "/$bunfs/root/chunk-pnhfv0dp.js";
import { TRe, d$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
var y = f(() =>
  qt({
    action: bf(["proceed", "confirm", "blocked"]),
    billing_note: Re().nullable().optional(),
    github_login: Re().nullable().optional(),
    confirm: qt({ title: Re().optional(), body: Re() }).nullable().optional(),
    blocked: qt({ message: Re(), action_url: Re().nullable(), reason: Re().optional() })
      .nullable()
      .optional(),
  }),
);
function u(n, e) {
  return { action: "blocked", blocked: { message: n, action_url: null, reason: e } };
}
async function Kwr(n) {
  try {
    let r = await HEs("preflight", { timeout: 5000, credentials: n, headers: { [g2e]: B() } });
    if (!r.ok)
      switch (r.reason) {
        case "essential-traffic-only":
          return u(
            "Ultrareview runs in a cloud session and is unavailable when essential-traffic-only mode is active.",
            "zdr",
          );
        case "data-residency":
          return u(
            "Ultrareview runs in a cloud session and is unavailable on third-party providers.",
            "data_residency",
          );
        case "no-auth":
          return u(
            "Ultrareview requires a Claude.ai account. Run /login to authenticate.",
            "no_oauth_token",
          );
      }
    let i = y().safeParse(r.data);
    if (!i.success)
      return (
        t(`fetchUltrareviewPreflight schema mismatch: ${i.error.message}`),
        a("api_ultrareview_preflight", "schema_mismatch"),
        null
      );
    return (c("api_ultrareview_preflight"), i.data);
  } catch (r) {
    return (
      t(`fetchUltrareviewPreflight failed: ${r}`),
      a("api_ultrareview_preflight", "request_failed"),
      null
    );
  }
}
import { resolve as w } from "path";
var KNi = 150000;
async function Vwr(n) {
  let e = w(re().cwd(), n),
    r = {},
    i = await aIa(e, KNi - 1, (s) => ((r.realPath = s), "ask"));
  if (!i.ok)
    return r.realPath !== void 0 && !Tti(e, r.realPath)
      ? { realPath: r.realPath }
      : { refused: i.error };
  let o;
  try {
    o = new TextDecoder("utf-8", { fatal: !0 }).decode(i.content);
  } catch {
    return "not_text";
  }
  if (o.includes("\x00")) return "not_text";
  return o.trim() === ""
    ? "blank"
    : {
        path: i.resolvedPath,
        raw: i.content,
        sha256: Qe(i.content),
        bytes: i.content.length,
        text: o,
      };
}
async function Jqt(n) {
  let e = await _(n);
  if (e === null) return null;
  return (
    a("ultrareview_launch", `hooks_blocked_by_${e.replace("env.", "")}`),
    `Your organization's managed settings (${e}) block the hook that sends a cloud review's findings back. Nothing was launched or billed. Ask your administrator to change that setting. If it was changed just now, try again in a new Claude Code session.`
  );
}
async function _(n = 1e4) {
  try {
    if (TRe()?.refuse_where_hooks_blocked === !1) return null;
    let { kind: e } = stn();
    if (e !== "org_login" && e !== "login") return null;
    if ((await ue(kKe(), n), !Kd() || xZo() !== void 0 || li() !== null)) return null;
    let r = Frn().settings;
    if (r === null || r.policyHelpers !== void 0) return null;
    if (r.disableAllHooks === !0) return "disableAllHooks";
    if (r.allowManagedHooksOnly === !0) return "allowManagedHooksOnly";
    let i = r.strictPluginOnlyCustomization;
    if (i === !0 || (Array.isArray(i) && i.includes("hooks")))
      return "strictPluginOnlyCustomization";
    let o = ["CLAUDE_CODE_SAFE_MODE", "CLAUDE_CODE_SIMPLE"].find((s) => Le(r.env?.[s]));
    return o === void 0 ? null : `env.${o}`;
  } catch (e) {
    return (t(`ultrareview: the hooks check failed: ${e}`, { level: "error" }), null);
  }
}
var h = 3000;
function b(n, e) {
  if (!n || !Ibn(n) || !g(n.currency)) return null;
  if (n.is_enabled !== !0) return 0;
  if (e === null || !g(e.currency)) return null;
  let { monthly_limit: r, used_credits: i } = n,
    o;
  if (r === null) o = 1 / 0;
  else if (typeof r === "number" && typeof i === "number") o = r - i;
  else return null;
  let s = Math.min(o, e.auto_reload_settings?.enabled === !0 ? 1 / 0 : e.amount);
  return Number.isFinite(s) ? Math.max(0, s) : null;
}
function g(n) {
  return typeof n === "string" && n.toUpperCase() === "USD";
}
async function VNi(n) {
  try {
    if (d$o() === null || uao() || Nie()) return null;
    let [e, r] = await rn(
      Promise.all([MI(n), ggt(n)]),
      h,
      "ultrareview: usage credits read timed out",
    );
    return b(e?.extra_usage, r);
  } catch {
    return (t("ultrareview: could not read usage credits left"), null);
  }
}
var v = {
  USD: 1,
  EUR: 1.176471,
  GBP: 1.333333,
  BRL: 0.181818,
  CAD: 0.714286,
  AUD: 0.645161,
  NZD: 0.588235,
  SGD: 0.769231,
};
async function P_l(n) {
  let e = d$o();
  if (uao() || Nie()) {
    let o =
      "If this review reaches a spend limit set by your organization, it can stop early, with few or no findings, and what it has used stays billed.";
    try {
      let s =
          e === null
            ? null
            : (await rn(MI(n), h, "ultrareview: spend limit read timed out"))?.extra_usage,
        l = s?.currency?.toUpperCase() ?? "",
        d = v[l];
      if (
        e !== null &&
        s?.is_enabled === !0 &&
        d !== void 0 &&
        typeof s.monthly_limit === "number" &&
        typeof s.used_credits === "number"
      ) {
        let m = Math.max(0, s.monthly_limit - s.used_credits);
        if (m * d < e * 100)
          o = `${p(m, l)} is left of your monthly spend limit, which an organization admin can raise. A review usually uses about ${ma(e * 100, "USD", "whole")}${l === "USD" ? "" : " USD"}. At that limit it stops, with few or no findings, and what it has used stays billed.`;
      }
    } catch {
      t("ultrareview: could not read the spend limit");
    }
    return { text: o, creditsFallShort: !1 };
  }
  let r = await VNi(n);
  if (e === null || r === null || r >= e * 100) return null;
  let i = ma(e * 100, "USD", "whole");
  return {
    text: `${p(r, "USD")} of usage credits left. A review usually uses about ${i} and stops if credits run out.`,
    creditsFallShort: !0,
  };
}
function p(n, e) {
  return n < 100
    ? `Less than ${ma(100, e, "whole")}`
    : `About ${ma(Math.floor(n / 100) * 100, e, "whole")}`;
}
export { Kwr, KNi, Vwr, Jqt, VNi, P_l };
