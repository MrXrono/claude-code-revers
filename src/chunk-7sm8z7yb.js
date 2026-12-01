// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, ke, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { hln, IV } from "/$bunfs/root/chunk-43b9tehq.js";
import { Oie, bvt, Ixa, QP, kn, Ov, N$, $K } from "/$bunfs/root/chunk-jcvt2azr.js";
import { xOd, Aas } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { but, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Es } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { gXe, qx, uIe, oHn, csn } from "/$bunfs/root/chunk-fpen4vnx.js";
import { p2a } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { o, ce, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { fF } from "/$bunfs/root/chunk-km97xqf9.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { PKe } from "/$bunfs/root/chunk-td9w3nc8.js";
import { Jn, ve, Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { W$ } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { nF, pu, yz } from "/$bunfs/root/chunk-dkyakv15.js";
import { sma } from "/$bunfs/root/chunk-5s31y1r1.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { YP } from "/$bunfs/root/chunk-88t0xg7c.js";
import { sFe } from "/$bunfs/root/chunk-br9k2f97.js";
import { uma, QHe, TZl, m2r, IZl } from "/$bunfs/root/chunk-9p3r48qb.js";
import { Vk } from "/$bunfs/root/chunk-q6qb8qfn.js";
import { $Go, KGe } from "/$bunfs/root/chunk-hrbek959.js";
import { z0 } from "/$bunfs/root/chunk-5geg76xb.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { gh, Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { createHash as dt } from "crypto";
var JZn = "__SYSTEM_PROMPT_STATIC_BREAKPOINT__";
function QZn(e, n = fF) {
  let r = e.indexOf(n);
  while (r !== -1) {
    let c =
        r === 0
          ? 0
          : e.lastIndexOf(
              `
`,
              r - 1,
            ) + 1,
      a = e.indexOf(
        `
`,
        r,
      ),
      p = a === -1 ? e.length : a;
    if (e.slice(c, p).trim() === n) {
      let d = e.slice(0, c),
        S = e.slice(p);
      return [...(d.trim() ? [d] : []), n, ...(S.trim() ? [S] : [])];
    }
    if (a === -1) break;
    r = e.indexOf(n, a + 1);
  }
  return [e];
}
function tma(e) {
  if (!e.includes(JZn)) return [e];
  return QZn(e, JZn).filter((n) => n !== JZn);
}
function HJt(e, n) {
  return typeof e === "string" ? QZn(e) : Array.isArray(e) ? e : n;
}
function FGo(e, n, r) {
  let c = r ? e.indexOf(fF) : -1;
  if (c === -1) return [...e, ...j(n)];
  return [
    ...e.slice(0, c),
    ...j(n.filter(([a]) => a === "shared")),
    ...e.slice(c),
    ...j(n.filter(([a]) => a === "session")),
  ];
}
function j(e) {
  return e.flatMap(([, n]) => (n ? [n] : []));
}
import { createHash as Oe } from "crypto";
var he = "59cf53e54c78";
function Ie(e) {
  let n = e.find((c) => c.type === "user" && !c.isMeta);
  if (!n) return "";
  let r = n.message.content;
  if (typeof r === "string") return r;
  if (Array.isArray(r)) {
    let c = r.find((a) => a.type === "text");
    if (c && c.type === "text") return c.text;
  }
  return "";
}
function nma(e, n) {
  let c = [4, 7, 20].map((d) => e[d] || "0").join(""),
    a = `${he}${c}${n}`;
  return Oe("sha256").update(a).digest("hex").slice(0, 3);
}
function iZl(e) {
  let n = Ie(e);
  return nma(
    n,
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
  );
}
function pd(e) {
  return e;
}
var Re = new Set(["ti", "os", "sb", "he", "uf", "ap", "tk", "cd"]),
  v = 512;
function ee(e) {
  let n = {};
  for (let [r, c] of Object.entries(e))
    if (!Re.has(r) && (typeof c === "string" || typeof c === "number" || typeof c === "boolean"))
      n[r] = c;
  return n;
}
import { randomBytes as Pe } from "crypto";
import { homedir as Y } from "os";
import { join as te } from "path";
var De = ".claude-seat-values.json",
  xe = ".claude-seat-key",
  be = "seat-key-check",
  Ue = 20,
  ie = /^[0-9a-f]{16}\.\d+$/,
  Ne = /^[0-9a-f]{16}$/,
  I = f(() => o().regex(Ne)),
  Me = f(() =>
    u({
      round: I().optional(),
      settingsFolder: I(),
      workingFolder: I(),
      user: I(),
      userRest: I(),
      project: I(),
      projectRest: I(),
      hooks: I(),
      launcher: I(),
      before: u({ entry: o().regex(ie), hooks: I() }).optional(),
    }),
  ),
  Fe = f(() => u({ keyCheck: I(), entries: Te(o(), ce()) })),
  L = [
    "ANTHROPIC_BETAS",
    "API_FORCE_IDLE_TIMEOUT",
    "API_TIMEOUT_MS",
    "CLAUDE_CODE_BASH_EDIT_DIFF",
    "CLAUDE_CODE_DISABLE_FAST_MODE",
    "CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK",
    "CLAUDE_CODE_DISABLE_REFUSAL_RETRY",
    "CLAUDE_CODE_EXTRA_BODY",
    "CLAUDE_CODE_MAX_OUTPUT_TOKENS",
    "CLAUDE_CODE_MODEL_CAPABILITIES",
    "CLAUDE_CODE_POLISHED_DEWDROP",
    "CLAUDE_CODE_PROMPT_CACHE_TTL",
    "CLAUDE_CODE_SILENT_TURN_REMINDER",
    "CLAUDE_CODE_SILENT_TURN_REMINDER_SECONDS",
    "CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT",
    "CLAUDE_CODE_SUBAGENT_MODEL_FORCE",
    "CLAUDE_CODE_TOTAL_TOKENS_REMINDER",
    "CLAUDE_STREAM_IDLE_TIMEOUT_MS",
    "DISABLE_AUTOUPDATER",
    "_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL",
  ],
  Be =
    /^(_?CLAUDE|ANTHROPIC|API_|DISABLE_|DO_NOT_TRACK|MAX_THINKING_TOKENS|BASH_MAX_|FORCE_PROMPT_CACHING_5M$|FORCE_AUTOUPDATE_PLUGINS$)/,
  je = [
    "ANTHROPIC_API_KEY",
    "ANTHROPIC_AUTH_TOKEN",
    "ANTHROPIC_BASE_URL",
    "CLAUDE_CODE_CLIENT_DATA_URL",
    "CLAUDE_CODE_ENTRYPOINT",
    "CLAUDE_CONFIG_DIR",
  ],
  He = "CLAUDE_CODE_API_KEY_HELPER_TTL_MS",
  we = ["model", "modelSettings"],
  G = ["ANTHROPIC_MODEL", "CLAUDE_CODE_CLIENT_DATA_URL"],
  ne = ["projectSettings", "localSettings"],
  re = [
    ...sFe,
    "autoMode",
    "disabledMcpjsonServers",
    "enableAllProjectMcpServers",
    "enabledMcpjsonServers",
    "enabledPlugins",
    "extraKnownMarketplaces",
    "fastMode",
    "feedbackDrafts",
    "outputStyle",
    "permissions.additionalDirectories",
    "permissions.allow",
    "permissions.blockReadsOutsideWorkingDirectories",
    "permissions.defaultMode",
    "pluginConfigs",
    "responseComparisonEnabled",
    "skillOverrides",
    "skipAutoPermissionPrompt",
    "skipDangerousModePermissionPrompt",
    "skipWorkflowUsageWarning",
    "switchModelsOnFlag",
    "syntaxHighlightingDisabled",
    "tui",
  ],
  K = ["CLAUDE_CODE_SUBAGENT_MODEL_FORCE"],
  $e =
    /(^|_)(TOKEN|KEY|SECRET|PASSWORD|PASSWD|PASSPHRASE|CREDENTIALS?|AUTH|COOKIE|BEARER|SESSION)(_|$)/i,
  X = /^(|0|1|true|false|yes|no|on|off)$/i,
  Ve = /:\/\/[^/\s]*@/g,
  Ye = /^[\w.\-[\]]{1,64}$/,
  Ke = /^[\w.\-*=,;]{1,64}$/,
  Je =
    /^!?(?!-+[a-z])[\w.\-[\]*]{0,64}$|^\w[\w-]{0,63}\((?:domain:)?(?:[\w *.,]|\b-\b){0,64}(?::\*)?\)$/i,
  We = /[^,(]+(\([^()]*\))?|\(/g,
  Ge = [
    ...L.map((e) => `env.${e}`),
    "effortLevel",
    "fallbacks",
    "fallbacks.model",
    "max_tokens",
    "output_config.effort",
    "permissions.defaultMode",
    "permissions.deny",
    "permissions.disableBypassPermissionsMode",
    "temperature",
    "thinking.budget_tokens",
    "thinking.display",
    "thinking.type",
  ],
  se = ["--debug", "--disallowedTools", "--settings", "ANTHROPIC_BETAS", "CLAUDE_CODE_EXTRA_BODY"];
function ae() {
  return de(ue())
    .map(([e, n]) => `${e}=${J(e, n)}\x00`)
    .join("");
}
function J(e, n) {
  let r = e === "CLAUDE_CODE_MODEL_CAPABILITIES" ? Ke : Ye;
  return se.includes(e) || !r.test(n) ? "set" : n;
}
function ue() {
  let { handed: e, lineFlags: n } = Jn().clientDataUrl.seatActs;
  return e?.lineFlags ?? n;
}
function de(e) {
  return [
    ...xOd(L.filter((n) => !K.includes(n))),
    ...K.flatMap((n) => {
      let r = ot(n);
      return r ? [[n, r]] : [];
    }),
    ...e,
  ].toSorted(([n], [r]) => (n < r ? -1 : 1));
}
function z(e) {
  if (e === void 0) return "x";
  let { handed: n, lineFlags: r } = Jn().clientDataUrl.seatActs;
  if (n?.free?.expected === e) return n.free.read;
  let c = de(r).filter(([d]) => se.includes(d));
  if (
    c.some(([, d]) => {
      let S = tt(d, !1);
      if (S === null) return b(d.match(We));
      return y(S).replace(/\s/g, "") !== d.replace(/\s/g, "") || b(S, "");
    })
  )
    return "n";
  let p = c.map(([d, S]) => `${d}=${S}\x00`).join("");
  return Qe(p) === e ? "y" : "n";
}
function b(e, n) {
  if (Array.isArray(e)) return e.some((c) => b(c, n));
  if (k(e))
    return Object.entries(e).some(([c, a]) => /^$|\./.test(c) || b(c) || b(a, n ? `${n}.${c}` : c));
  let r = String(e);
  return (n !== void 0 && !Ge.includes(n) && !X.test(r)) || !Je.test(r) || hln(r) !== r;
}
function Xe(e) {
  return Es.map((n) => ge(n)?.env?.[e]).findLast(Boolean);
}
function q() {
  let e = pm(),
    n = Jn().clientDataUrl.seatActs;
  if (n.handed !== void 0) {
    let c = n.handed.launch;
    return { ...c, overrides: Math.max(c.overrides, oe(e)) };
  }
  let r = e.ANTHROPIC_BASE_URL;
  return {
    dir: Boolean(e.CLAUDE_CONFIG_DIR),
    url: (r && Aas("ANTHROPIC_BASE_URL") !== r) || PKe().includes("ANTHROPIC_BASE_URL") ? "n" : "y",
    listed: U(L, (c) => Boolean(e[c])) + n.lineFlags.length,
    known: n.knownFlags,
    flags: n.otherFlags,
    vars: ze(e),
    overrides: oe(e),
  };
}
function oe(e) {
  let n = Object.keys(ge("policySettings") ?? {}),
    r = Es.filter((c) => c !== "flagSettings").flatMap((c) => Object.keys(ge(c)?.env ?? {}));
  return (
    n.length +
    U(L, (c) => r.includes(c) && Aas(c) !== e[c]) +
    U(C(r), (c) => le(c) && !G.includes(c) && c !== "ANTHROPIC_CUSTOM_HEADERS")
  );
}
function a2r(e) {
  try {
    let { document: n, seatActs: r } = Jn().clientDataUrl,
      c = n?.seatFreeText,
      a =
        n === void 0
          ? r.handed
          : {
              lineFlags: ue().map(([p, d]) => [p, J(p, d)]),
              written: Object.fromEntries(
                K.flatMap((p) => {
                  let d = pe(p);
                  return d ? [[p, J(p, d)]] : [];
                }),
              ),
              via: uma(),
              free: c === void 0 ? void 0 : { expected: c, read: z(c) },
              launch: q(),
            };
    if (a !== void 0) e.CLAUDE_CODE_RELAUNCH_SEAT_LAUNCH = y(a);
  } catch (n) {
    t(`[clientDataUrl] no start to hand down: ${n}`);
  }
}
function ze(e) {
  return U(Object.keys(e), (n) => Boolean(e[n]) && le(n));
}
function le(e) {
  return fe(e) && e !== He;
}
function fe(e) {
  return Be.test(e) && !L.includes(e) && !je.includes(e);
}
async function aZl() {
  try {
    let { document: e, linkKey: n, seatActs: r } = Jn().clientDataUrl;
    if (e !== void 0 && n !== void 0 && but() === "default")
      r.compare = await qe(n, e.version, e.seatRound);
  } catch (e) {
    t(`[clientDataUrl] no compare of the seat: ${e}`);
  }
}
async function qe(e, n, r) {
  let c = te(Y(), xe),
    a = (await z0(c)) ?? "";
  if (!gh.test(a)) (a = Pe(32).toString("hex")), await Po(c, a, 384);
  let p = QHe(a, e),
    d = `${p}.${n}`,
    S = te(Y(), De),
    T = QHe(a, be),
    R = await rt(S, T),
    m = Object.entries(R).filter(([P]) => !P.startsWith(`${p}.`)),
    g = m.at(-1),
    A = r && QHe(a, r),
    O = m.findLast(([, P]) => A && P.round === A)?.[1],
    h = R[d],
    E = {
      ...et(a, h),
      round: A,
      before: h === void 0 ? g && { entry: g[0], hooks: g[1].hooks } : h.before,
    };
  await Po(S, y({ keyCheck: T, entries: Object.fromEntries([...m.slice(1 - Ue), [d, E]]) }), 384);
  let { before: _ } = E,
    x = V(O && O.user + O.project, E.user + E.project);
  return {
    same: x === "n" && O?.userRest === E.userRest && O.projectRest === E.projectRest ? "x" : x,
    hooks: V(_ && (R[_.entry] ?? _).hooks, E.hooks),
    launcher: V(O?.launcher, E.launcher),
  };
}
function et(e, n) {
  if (n !== void 0 && !nt()) return n;
  let r = QHe(e, `${Aas("CLAUDE_CONFIG_DIR")}\x00${N$()}`),
    c = QHe(e, ke()),
    a = n?.settingsFolder === r;
  if (a && n.workingFolder === c) return n;
  return {
    settingsFolder: r,
    workingFolder: c,
    user: a ? n.user : QHe(e, M(["userSettings"])),
    userRest: a ? n.userRest : QHe(e, M(["userSettings"], re)),
    project: QHe(e, M(ne)),
    projectRest: QHe(e, M(ne, re)),
    hooks: QHe(e, Q(YP())),
    launcher: QHe(e, ut()),
  };
}
function nt() {
  let { handed: e, resumed: n } = Jn().clientDataUrl.seatActs;
  return e === void 0 && n === 0 && $K() === void 0 && !ye() && !pu() && !yz();
}
async function rt(e, n) {
  let r = Fe().safeParse(tt(await z0(e), !1));
  if (!r.success || r.data.keyCheck !== n) return {};
  return Object.fromEntries(
    Object.entries(r.data.entries).flatMap(([c, a]) => {
      let p = Me().safeParse(a);
      return ie.test(c) && p.success ? [[c, p.data]] : [];
    }),
  );
}
function V(e, n) {
  if (e === void 0) return "x";
  return e === n ? "y" : "n";
}
function ot(e) {
  return Xe(e) ?? pe(e);
}
function pe(e) {
  let { handed: n } = Jn().clientDataUrl.seatActs;
  return n === void 0 ? pm()[e] : n.written[e];
}
function M(e, n = []) {
  return Q(Object.fromEntries(e.map((r) => [r, it(ge(r), n)])));
}
function it(e, n) {
  if (e === null || e === void 0) return e;
  let r = { ...e };
  for (let c of [...we, ...G.map((a) => `env.${a}`), ...n]) {
    let [a = "", p = ""] = c.split("."),
      d = r[a];
    if (c in r) delete r[c];
    else if (k(d)) r[a] = Vk(d, p);
  }
  return me(r);
}
function me(e) {
  let n = { ...e };
  for (let [r, c] of Object.entries(n)) {
    if (typeof c !== "string") continue;
    if (r === "ANTHROPIC_CUSTOM_HEADERS")
      n[r] = W$(c)
        .map(([a]) => a)
        .toSorted()
        .join(`
`);
    else if (!X.test(c) && !oHn(r) && Ee(r, c)) n[r] = "set";
  }
  return n;
}
function Ee(e, n) {
  return st(e) || ($e.test(e) && !(/_PER_SESSION$/i.test(e) && /^\d+$/.test(n)));
}
function st(e) {
  return uIe(e) || gXe.includes(qx(e)) || csn(e) || /headers/i.test(e);
}
function Q(e) {
  return y(W(e, ct()));
}
function ct() {
  return [
    [ke(), "<cwd>"],
    [Aas("CLAUDE_CONFIG_DIR") ?? "", "<config>"],
    [Y(), "<home>"],
  ]
    .filter(([n]) => n !== "")
    .toSorted(([n], [r]) => r.length - n.length);
}
function W(e, n) {
  if (typeof e === "string")
    return n.reduce((r, [c, a]) => r.replaceAll(c, a), IV(e.replace(Ve, "://set@")));
  if (Array.isArray(e)) return e.map((r) => W(r, n));
  if (e === null || typeof e !== "object") return e;
  return Object.fromEntries(
    Object.entries(e)
      .toSorted(([r], [c]) => (r < c ? -1 : 1))
      .map(([r, c]) => [
        r,
        r === "headers" && k(c) ? Object.keys(c).toSorted() : W(r === "env" && k(c) ? me(c) : c, n),
      ])
      .filter(([, r]) => !at(r)),
  );
}
function at(e) {
  return e === null || e === void 0 || (typeof e === "object" && Object.keys(e).length === 0);
}
function ut() {
  let e = pm(),
    n = Object.keys(e)
      .filter((a) => Boolean(e[a]) && fe(a) && !G.includes(a) && a !== "ANTHROPIC_CUSTOM_HEADERS")
      .toSorted()
      .map((a) => [
        a,
        !X.test(e[a] ?? "") &&
        (!p2a.has(a.toUpperCase()) || Ee(a, e[a] ?? "") || a === e.CLAUDE_CODE_HOST_AUTH_ENV_VAR)
          ? "set"
          : e[a],
      ]),
    { typedFlags: r, positional: c } = Jn().clientDataUrl.seatActs;
  return Q([n, r.toSorted(), c]);
}
function _e() {
  try {
    let { document: e, linkKey: n } = Jn().clientDataUrl;
    if (e?.sha256 === void 0 || n === void 0 || but() !== "default" || !Pn("allow_model_catalog"))
      return;
    let r = e.entries.length === 0 || m2r() ? "none" : "ok",
      c = TZl({ ...IZl(), free: z(e.seatFreeText), launch: q() });
    return `${e.version}.${QHe(n, e.sha256)}.${r}.${QHe(n, ae())}.${c}`;
  } catch (e) {
    t(`[clientDataUrl] no report on this request: ${e}`);
    return;
  }
}
var Z = "You are Claude Code, Anthropic's official CLI for Claude.",
  Se =
    "You are Claude Code, Anthropic's official CLI for Claude, running within the Claude Agent SDK.",
  Ae = "You are a Claude agent, built on Anthropic's Claude Agent SDK.",
  lt = [Z, Se, Ae],
  F = new Set(lt);
function l2r(e) {
  return F.has(e);
}
function d2r(e) {
  if (ve() === "vertex") return Z;
  if (e?.recorded !== void 0) return e.recorded;
  if (e?.isNonInteractive) {
    if (e.hasAppendSystemPrompt) return Se;
    return Ae;
  }
  return Z;
}
function lZl(e, n, r) {
  let c = Ixa(
      r.fingerprint,
      r.agentContext,
      r.previousRequestId,
      r.promptId,
      r.turnOrigin,
      r.turnPosition,
      { attributionProject: sma(), responseBeforeCompaction: r.responseBeforeCompaction },
    ),
    a = pd([c, n, ...e].filter(Boolean));
  return (ft(a), a);
}
function dZl(e, n) {
  let r = Ixa(n.fingerprint, n.agentContext, void 0, void 0, void 0, void 0, {
    ignoreEnvOptOut: n.forceAttributionHeader === !0 && !QP(),
    attributionProject: sma(),
  });
  if (!r) return e;
  return [{ type: "text", text: r }, ...e];
}
function ft(e) {
  try {
    let [n] = oma(e, { skipTelemetry: !0 }),
      r = n?.text;
    l("tengu_sysprompt_block", {
      length: r?.length ?? 0,
      hash: r ? Ce(dt("sha256").update(r).digest("hex")) : w(""),
    });
  } catch (n) {
    i(Ze(H(n), "system prompt block telemetry failed"));
  }
}
function oma(e, n) {
  let r = Oie(),
    c = e.findIndex((m) => m === fF);
  if (r && n?.skipGlobalCacheForSystemPrompt && c === -1) {
    if (!n?.skipTelemetry)
      l("tengu_sysprompt_using_tool_based_cache", { promptBlockCount: e.length });
    let m,
      g,
      A,
      O = [];
    for (let _ of e) {
      if (!_) continue;
      if (_ === fF) continue;
      if (_.startsWith(KGe)) m = _;
      else if (F.has(_)) g = _;
      else if (_ === $Go) A = _;
      else O.push(_);
    }
    let h = [];
    if (m) h.push({ text: m, cacheScope: null });
    if (g) h.push({ text: g, cacheScope: "org" });
    if (A && m && g) h.push({ text: A, cacheScope: null });
    let E = O.join(`

`);
    if (E) h.push({ text: E, cacheScope: "org" });
    return h;
  }
  if (r) {
    if (c !== -1) {
      let m,
        g,
        A,
        O = [],
        h = [];
      for (let P = 0; P < e.length; P++) {
        let D = e[P];
        if (!D || D === fF) continue;
        if (D.startsWith(KGe)) m = D;
        else if (F.has(D)) g = D;
        else if (D === $Go) A = D;
        else if (P < c) O.push(D);
        else h.push(D);
      }
      let E = [];
      if (m) E.push({ text: m, cacheScope: null });
      if (g) E.push({ text: g, cacheScope: null });
      if (A && m && g) E.push({ text: A, cacheScope: null });
      let _ = O.join(`

`),
        x = _ ? tma(_) : [];
      for (let P of x) E.push({ text: P, cacheScope: "global" });
      let N = h.join(`

`);
      if (N) E.push({ text: N, cacheScope: x.length > 1 ? null : "org" });
      if (!n?.skipTelemetry)
        l("tengu_sysprompt_boundary_found", {
          blockCount: E.length,
          staticBlockLength: _.length,
          dynamicBlockLength: N.length,
        });
      return E;
    } else if (!n?.skipTelemetry)
      l("tengu_sysprompt_missing_boundary_marker", { promptBlockCount: e.length });
  }
  let a,
    p,
    d,
    S = [];
  for (let [m, g] of e.entries()) {
    if (!g || g === fF) continue;
    if (g.startsWith(KGe)) a = g;
    else if (F.has(g)) p = g;
    else if (g === $Go) d = g;
    else S.push(m < c ? tma(g).join("") : g);
  }
  let T = [];
  if (a) T.push({ text: a, cacheScope: null });
  if (p) T.push({ text: p, cacheScope: "org" });
  if (d && a && p) T.push({ text: d, cacheScope: null });
  let R = S.join(`

`);
  if (R) T.push({ text: R, cacheScope: "org" });
  return T;
}
function Uwt({ agentContext: e, servedSessionMode: n } = {}) {
  let r = {},
    c = process.env.CLAUDE_CODE_EXTRA_METADATA;
  if (c) {
    let A = tt(c, !1);
    if (A && typeof A === "object" && !Array.isArray(A)) r = ee(A);
    else
      t(`CLAUDE_CODE_EXTRA_METADATA env var must be a JSON object, but was given ${c}`, {
        level: "error",
      });
  }
  let a = {},
    p,
    d = nF(),
    S = Le(s.CLAUDE_CODE_REMOTE) && Un() ? bvt(e) : void 0,
    T = Un() ? _e() : void 0,
    R = {
      ...(p && { ti: p }),
      device_id: N$(),
      account_uuid:
        (Le(s.CLAUDE_CODE_REMOTE) && s.CLAUDE_CODE_ACCOUNT_UUID) ||
        Ov()?.accountUuid ||
        kn()?.accountUuid ||
        "",
      session_id: B(),
      ...(d && { parent_session_id: d }),
      ...(S && { tk: S }),
      ...(T && { cd: T }),
    },
    m = { ...a, ...r, ...R };
  if ((Object.keys(r).length > 0 || Object.keys(a).length > 0) && y(m).length > v) {
    if (((m = { ...a, ...R }), y(m).length > v)) m = R;
  }
  return { user_id: y(m) };
}
export { JZn, QZn, tma, HJt, FGo, nma, iZl, pd, a2r, aZl, l2r, d2r, lZl, dZl, oma, Uwt };
