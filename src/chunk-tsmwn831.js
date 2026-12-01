// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { uC, wF, GJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { em, Zg, Rs, Zr, jct, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { put, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { S, Sye, BL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { qC } from "/$bunfs/root/chunk-s65x7fs6.js";
import { rH, C$ } from "/$bunfs/root/chunk-gtkb116k.js";
import { Wte } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { Yzi, M2i, cv, vCe, ECe, CIr, lLo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ENr, HWe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { x6r } from "/$bunfs/root/chunk-qfz87zr9.js";
import { Bar } from "/$bunfs/root/chunk-c3pdgmbe.js";
var O = 1e4,
  w = 5000;
function srr() {
  return {
    progress: {
      rows: [],
      additionalContexts: [],
      isOvertaken: !1,
      lateInitialUserMessage: void 0,
      hasLoadedPluginHooks: !1,
    },
    orphan: xo(),
    startedAt: performance.now(),
  };
}
async function egi(r, { progress: e, orphan: o, startedAt: l }, p) {
  if (!put() || s.CLAUDE_CODE_REMOTE_SESSION_ID || vS() || wF()) return r;
  let f = l + O,
    n = await C(r, l + w),
    u = (e.pluginHooksLoadedAt ?? 1 / 0) + w,
    m = !1;
  if (n === void 0 && Math.max(u, performance.now()) < f)
    (n = await C(r, u)), (m = n === void 0 && b(e, "short") === void 0);
  if (n === void 0 && !m && performance.now() < f) n = await C(r, f);
  if (n !== void 0) return (c("hook_session_start_startup_wait"), n);
  let g = m ? void 0 : b(e, "full");
  if (
    (a("hook_session_start_startup_wait", g ?? (m ? "went_ahead_short" : "went_ahead")),
    g !== void 0)
  )
    return r;
  t(
    `SessionStart hooks are still running after ${Math.round(performance.now() - l)} ms: reading messages now, their output joins a later turn`,
  ),
    x6r(performance.now() - l, l);
  let _ = CIr(e),
    k = new Set(_);
  return (
    p({
      promise: r.then(
        (h) => h.filter((M) => !k.has(M)),
        (h) => (vCe(h), e.rows.filter((M) => !k.has(M))),
      ),
      placement: "tail",
      abort: () => o.abort(),
      progress: e,
    }),
    _
  );
}
function C(r, e) {
  return ue(r, Math.max(0, e - performance.now()));
}
function b(r, e) {
  let o;
  try {
    if (((o = lLo()), !r.hasLoadedPluginHooks)) o ??= "plugin_hooks_unknown";
    let l = GJe().size > 0;
    if (qC("SessionStart").some((p) => "pluginRoot" in p && (l || p.organizationRequires === !0)))
      o ??= "required_plugin";
    if (M2i("SessionStart")) o ??= "mod";
    if (
      o === void 0 &&
      ((e === "short" && !S("tengu_lucky_forest", !1)) || !S("tengu_zippy_pine", !1))
    )
      o = "flag_off";
  } catch (l) {
    t(`Whose SessionStart hooks still run could not be told (waiting for them): ${d(l)}`, {
      level: "error",
    }),
      (o = "look_failed");
  }
  return o;
}
var y = 86400000,
  R = 3,
  T = 7 + R;
function irr() {
  try {
    let r = Bar();
    return r === null ? {} : { credential_expires_at: r.toISOString() };
  } catch (r) {
    return (i(r), {});
  }
}
function r8a(r = Date.now()) {
  try {
    let e = Bar();
    if (e === null) return null;
    let { earliest: o, latest: l, daysToEarliest: p } = v(e, r);
    return `${e.getTime() <= r ? `Sign-in may have ended: between ${o} and ${l}` : p < 1 ? `Sign-in ends: any day now, by ${l}` : `Sign-in ends: between ${o} and ${l}`} (${e.toISOString()})`;
  } catch (e) {
    return (i(e), null);
  }
}
function s8a(r = Date.now()) {
  try {
    let e = Bar();
    if (e === null) return;
    let o = e.getTime() - r;
    if (o >= T * y) return;
    let { earliest: l, latest: p, daysToEarliest: f } = v(e, r);
    zb(
      o <= 0
        ? `Warning: this sign-in may have ended between ${l} and ${p}. If requests are refused, run claude auth login, or use claude setup-token for unattended jobs.
`
        : f < 1
          ? `Warning: this sign-in can end at any time from now until ${p}. Renewing it does not move that date. Run claude auth login now, or use claude setup-token for unattended jobs.
`
          : `Warning: this sign-in ends between ${l} and ${p} (in ${f} ${P(f, "day")} at the earliest). Renewing it does not move those dates. Run claude auth login before then, or use claude setup-token for unattended jobs.
`,
    ),
      c("oauth_expiry_warning");
  } catch (e) {
    i(e);
  }
}
function v(r, e) {
  let o = r.getTime() - R * y;
  return {
    earliest: new Date(o).toISOString().slice(0, 10),
    latest: r.toISOString().slice(0, 10),
    daysToEarliest: Math.floor(o / y) - Math.floor(e / y),
  };
}
var A = (r, e) => ECe(e) && !Sye(r, e);
function tgi() {
  return s.CLAUDE_CODE_SPARE_DEFER_ALL_MCP === !0 || ENr();
}
function AUn(r, e) {
  return (
    A(r, e) ||
    E(e) ||
    e.pluginSource?.endsWith(`@${Zg}`) === !0 ||
    (e.pluginSource !== void 0 && HWe(e.pluginSource, e.pluginPath)) ||
    e.scope === "agent" ||
    tgi()
  );
}
function Qls(r, e) {
  return e.heldForClaim === !0 || (uC() && AUn(r, e));
}
function i8a(r, { parked: e, refusedNow: o }) {
  if (!e) return { boot: r, held: {}, refused: [] };
  let l = BL(r, (n) => !E(n)),
    p = Object.entries(l)
      .filter(([n, u]) => {
        if (!AUn(n, u)) return !1;
        try {
          return o(n, u);
        } catch (m) {
          return (
            t(
              `parked spare: the policy check for MCP server "${n}" threw, so it waits for the claim: ${d(m)}`,
              { level: "error" },
            ),
            !1
          );
        }
      })
      .map(([n, u]) => ({ name: n, type: "failed", config: u, ...cv("managed-policy", n, u) })),
    f = new Set(p.map((n) => n.name));
  return {
    boot: BL(l, (n, u) => !AUn(u, n)),
    held: BL(l, (n, u) => !f.has(u) && AUn(u, n)),
    refused: p,
  };
}
function H(r, e, o) {
  let l = e.filter((n) => D(n.name, n.config, o, "record"));
  if (o.startsNone) return { record: l, start: {} };
  let p = BL(r, (n, u) => D(u, n, o, "start")),
    f = new Set();
  for (let [n, u] of Object.entries(p)) {
    let m = null;
    try {
      m = o.refusedAtClaim?.(n, u) ?? null;
    } catch (g) {
      (m = "managed-policy"),
        t(
          `claim_session: the policy check for held MCP server "${n}" threw, so it is refused: ${d(g)}`,
          { level: "error" },
        );
    }
    if (m !== null) f.add(n), l.push({ name: n, type: "failed", config: u, ...cv(m, n, u) });
  }
  return { record: l, start: BL(p, (n, u) => !f.has(u)) };
}
function D(
  r,
  e,
  { alreadyPresent: o, suppressed: l, loadsPlugin: p, enabledPlugins: f, marketplaceAdmitted: n },
  u,
) {
  if (o.has(r) || l.includes(r)) return !1;
  if (e.pluginSource === void 0) return p === void 0;
  if (p === void 0 || !p(e.pluginSource)) return !1;
  if (u === "record") return !0;
  let m = Rr(e.pluginSource);
  return (
    jct(e.pluginSource, [f])?.enabled !== !1 &&
    (m === void 0 || n === void 0 || n(m)) &&
    !HWe(e.pluginSource, e.pluginPath) &&
    e.heldForClaim !== !0
  );
}
var L = {
  sourceDisallowedOrUnverifiable: C$,
  skillFolderPluginsAdmitted: Yzi,
  sideloadFlagsDisabled: rH,
};
function N(r, e = L) {
  return (o) => {
    switch (o) {
      case Zg:
        return e.skillFolderPluginsAdmitted();
      case em:
        return !e.sideloadFlagsDisabled();
      case Rs:
      case Zr:
        return !0;
      default: {
        let l = Object.hasOwn(r, o) ? r[o] : void 0;
        return !e.sourceDisallowedOrUnverifiable(l?.source);
      }
    }
  };
}
function F() {
  return { ...Wte(), ...(xt().enabledPlugins ?? {}) };
}
async function a8a(r, e, o) {
  let l = o.loadsPlugin === void 0 ? void 0 : await o.loadRegistry(),
    { record: p, start: f } = H(r, e, {
      alreadyPresent: new Set([...o.alreadyPresent, ...o.presentNow()]),
      suppressed: o.lens.getSuppressedPluginServers(),
      loadsPlugin: o.loadsPlugin,
      enabledPlugins: F(),
      marketplaceAdmitted: l && N(l),
      startsNone: o.startsNone,
      refusedAtClaim: o.refusedAtClaim,
    });
  return (x(p, o.lens), await o.start(f), Object.keys(f));
}
function x(r, e) {
  if (r.length > 0) e.applyMcpUpdate((o) => ({ ...o, clients: [...o.clients, ...r] }));
}
function E(r) {
  return r.scope === "project" || r.scope === "local";
}
export { srr, egi, irr, r8a, s8a, tgi, AUn, Qls, i8a, a8a };
