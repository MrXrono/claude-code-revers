// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { lr, ye, $qa, Bqa, Wqa, We, a8, KJe, EU, Inr, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me, Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { ht, bD, Xio, cH, S, Fie, TPa, Tw, TD, sr, vo, hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ns } from "/$bunfs/root/chunk-09sg9z2y.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { YY, Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bp } from "/$bunfs/root/chunk-16659z4r.js";
import { hu, Rfo, p_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { TE, wS, rJe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { zs, nx } from "/$bunfs/root/chunk-at5h8wd2.js";
import { EE, Yl, lfe, dr, An, Aoe, Yf, ian } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Spo } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Es, rs, Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { En, ge, sXe, hr, yb, kZ, iFa, H0n } from "/$bunfs/root/chunk-xs6bnakv.js";
import {
  Zc,
  eM,
  kc,
  f8o,
  AIa,
  RIa,
  p8o,
  Cye,
  xIa,
  flo,
  Rye,
  Oti,
  YBt,
  Qvt,
  TXr,
  zlt,
  m8o,
  Gie,
} from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { ip } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { AB } from "/$bunfs/root/chunk-n8pccja5.js";
import {
  o9e,
  CQ,
  y$t,
  O5r,
  s4o,
  __,
  nH,
  Vke,
  Xoo,
  mkt,
  aat,
  nEa,
  l4o,
} from "/$bunfs/root/chunk-e4ay5vyt.js";
import { n7s, A5r, o7s, r7s, C5r, xge } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Hen, Nj, Nh, tf, IL, E4o, u9e } from "/$bunfs/root/chunk-kbbmkpst.js";
import { HOn, RQ, PEa, Fdd, d3r, c9e } from "/$bunfs/root/chunk-zrbddt86.js";
import { Pg, WVo } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { GG, qbt, vs, ia } from "/$bunfs/root/chunk-w7t30t52.js";
import { YSe, q4e } from "/$bunfs/root/chunk-hykb0071.js";
import { JIt, uIs, zRr, z6n, Are, D0, L2 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { dFe } from "/$bunfs/root/chunk-yhn4vepf.js";
import { DC } from "/$bunfs/root/chunk-cgb727be.js";
import { Poa, DVl, wUo, uUr, kGs, E0t } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { tT } from "/$bunfs/root/chunk-y58dfkdm.js";
import { Uq } from "/$bunfs/root/chunk-nyc5fwzc.js";
import { qCo } from "/$bunfs/root/chunk-ygbc9h3p.js";
import { rwl, lkr } from "/$bunfs/root/chunk-s6n1wf76.js";
import { XLe } from "/$bunfs/root/chunk-rm9w5gdk.js";
import { ZE } from "/$bunfs/root/chunk-jjnvzb5x.js";
import { Xd, $O } from "/$bunfs/root/chunk-w7egdcfq.js";
import { uqr } from "/$bunfs/root/chunk-rrep6nmg.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { To } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { relative as Fe, resolve as Me } from "path";
import { createHash as Ne } from "crypto";
function fe(e) {
  return Ne("sha256")
    .update(
      e.join(`
`),
    )
    .digest("hex");
}
function Pe(e, i) {
  let { cli: o, env: r, settings: n, agentFrontmatter: d } = e;
  if (o.dangerouslySkipPermissions) return "skip_flag";
  if (o.permissionMode) return "mode_flag";
  let u = o.inheritPermissionMode;
  if (d?.permissionMode === "bypassPermissions" && (!u || u === "bypassPermissions"))
    return "agent";
  let f = i("bypassPermissions");
  if (
    u === "bypassPermissions" &&
    (f === void 0 || n.permissions?.defaultMode !== "bypassPermissions" || Le(r.CLAUDE_CODE_REMOTE))
  )
    return "inherited";
  switch (f) {
    case "policySettings":
      return "policy_settings";
    case "flagSettings":
      return "flag_settings";
    case "userSettings":
      return "user_settings";
    default:
      return "other";
  }
}
function G(e) {
  if (Es.includes(e)) {
    let i = En(e);
    if (i) {
      let o = ii(),
        r = o === null ? i : Fe(o, i);
      return r.length < i.length ? r : i;
    }
  }
  return e;
}
function YSl(e, i) {
  let o = [];
  for (let r of e)
    if (r.ruleBehavior === "allow" && xge(r.ruleValue.toolName, r.ruleValue.ruleContent)) {
      let n = r.ruleValue.ruleContent
        ? `${r.ruleValue.toolName}(${r.ruleValue.ruleContent})`
        : `${r.ruleValue.toolName}(*)`;
      o.push({
        ruleValue: r.ruleValue,
        source: r.source,
        ruleDisplay: n,
        sourceDisplay: G(r.source),
      });
    }
  for (let r of i) {
    let n = dr(r);
    if (xge(n.toolName, n.ruleContent))
      o.push({
        ruleValue: n,
        source: "cliArg",
        ruleDisplay: n.ruleContent ? `${n.toolName}(${n.ruleContent})` : `${n.toolName}(*)`,
        sourceDisplay: "--allowed-tools",
      });
  }
  return o;
}
var tkr = `--allow-dangerously-skip-permissions ignored: ${nEa}`,
  Ie = [...A5r, ...o7s, ...r7s];
function j(e) {
  return e === void 0 || /^[\s*]+$/.test(e);
}
function $e(e) {
  return !1;
}
function Ue(e) {
  if (e.toolName === kt) return "powershell";
  let i = e.ruleContent;
  if (i === void 0 || j(i)) return "bare";
  if (C5r(i, r7s)) return "cluster";
  if (C5r(i, o7s)) return "network";
  return "ace";
}
function XSl(e, i = !1) {
  {
    let { APPIFACT_REPL_TOOL_NAME: r } = import.meta.require("/$bunfs/root/chunk-s3rdc9qw.js");
    if (e.toolName === r) return j(e.ruleContent);
  }
  if (e.toolName !== Ee) return !1;
  let o = e.ruleContent;
  if (o === void 0 || j(o) || $e(o)) return !0;
  return i && C5r(o, Ie);
}
function he(e) {
  return e.toolName === Ee && e.ruleContent === void 0;
}
function JSl(e) {
  return e.toolName === kt && j(e.ruleContent);
}
function RDd() {
  let e = S("tengu_ant_yolo_equiv_strip_config", {});
  if (!e.enabled) return !1;
  let i = s.CLAUDE_CODE_ENTRYPOINT ?? "cli";
  if (e.includeEntrypoints) return e.includeEntrypoints.includes(i);
  return !(e.excludeEntrypoints ?? []).includes(i);
}
function QSl(e, i, o = !1) {
  let r = [];
  for (let n of e)
    if (n.ruleBehavior === "allow" && XSl(n.ruleValue, o))
      r.push({
        ruleValue: n.ruleValue,
        source: n.source,
        ruleDisplay: n.ruleValue.ruleContent
          ? `${n.ruleValue.toolName}(${n.ruleValue.ruleContent})`
          : `${n.ruleValue.toolName}(*)`,
        sourceDisplay: G(n.source),
      });
  for (let n of i) {
    let d = dr(n);
    if (XSl(d, o))
      r.push({
        ruleValue: d,
        source: "cliArg",
        ruleDisplay: d.ruleContent ? `${d.toolName}(${d.ruleContent})` : `${d.toolName}(*)`,
        sourceDisplay: "--allowed-tools",
      });
  }
  return r;
}
function ZSl(e, i) {
  let o = [];
  for (let r of e)
    if (r.ruleBehavior === "allow" && JSl(r.ruleValue))
      o.push({
        ruleValue: r.ruleValue,
        source: r.source,
        ruleDisplay: `${kt}(*)`,
        sourceDisplay: G(r.source),
      });
  for (let r of i) {
    let n = dr(r);
    if (JSl(n))
      o.push({
        ruleValue: n,
        source: "cliArg",
        ruleDisplay: `${kt}(*)`,
        sourceDisplay: "--allowed-tools",
      });
  }
  return o;
}
function DTs(e) {
  return [];
}
function Ve(e) {
  return Uu.includes(e) || e === "session" || e === "cliArg";
}
function xDd(e, i, o = !1) {
  let r = new Map();
  for (let d of i) {
    if (!o && !Ve(d.source)) continue;
    let u = d.source,
      f = r.get(u) || [];
    f.push(d.ruleValue), r.set(u, f);
  }
  let n = e;
  for (let [d, u] of r)
    n = Pg(n, { type: "removeRules", rules: u, behavior: "allow", destination: d });
  return n;
}
function Gpe(e) {
  let i = qbt(e.alwaysAllowRules, "allow"),
    o = YSl(i, []);
  if (o.length === 0)
    return e.strippedDangerousRules !== void 0 ? e : { ...e, strippedDangerousRules: {} };
  for (let n of o)
    t(
      `Ignoring dangerous permission ${n.ruleDisplay} from ${n.sourceDisplay} (bypasses classifier)`,
    );
  let r = {};
  for (let [n, d] of Object.entries(e.strippedDangerousRules ?? {})) if (d) r[n] = [...d];
  for (let n of o) {
    let d = An(n.ruleValue),
      u = (r[n.source] ??= []);
    if (n.source === "mcpMount" || !u.includes(d)) u.push(d);
  }
  return { ...xDd(e, o, !0), strippedDangerousRules: r };
}
function l$i(e, i, o = []) {
  let r = { ...e, toolAliases: i };
  if (!S("tengu_sorted_zebra", !1)) return r;
  for (let [n, d] of Object.entries(i ?? {})) {
    if (n.startsWith("mcp__") || !xge(n, void 0)) continue;
    let u = typeof d === "string" ? To(d) : null;
    if (u?.toolName) {
      n7s(u.serverName, [u.toolName]), c("auto_mode_tool_alias");
      continue;
    }
    let f = s.CLAUDE_AGENT_SDK_MCP_NO_PREFIX && typeof d === "string" && d !== "" && u === null;
    if (f && o.length > 0) {
      for (let P of o) n7s(P, [d]);
      c("auto_mode_tool_alias");
      continue;
    }
    a("auto_mode_tool_alias", f ? "no_sdk_server" : "target_not_mcp_tool"),
      t(
        `Auto mode: toolAliases maps ${n} to ${typeof d === "string" ? d : `a value of type ${typeof d}`}, ${f ? "and no SDK MCP server is registered that could hold it" : "which is not of the form mcp__<server>__<tool>"}, so an allow rule for that tool still runs its calls without the classifier's check`,
        { level: "warn" },
      );
  }
  return LTs(r);
}
function d$i(e) {
  let i = k(e),
    o = new Map(),
    r = i ? 0 : 1;
  for (let [n, d] of i ? Object.entries(e) : []) {
    if (n === "" || n.startsWith("mcp__") || !Array.isArray(d)) {
      r++;
      continue;
    }
    for (let u of d)
      if (typeof u === "string" && u !== "" && !u.startsWith("mcp__")) {
        n7s(n, [u]);
        let f = o.get(n) ?? [];
        if (!f.includes(u)) f.push(u);
        o.set(n, f);
      } else r++;
  }
  if (o.size > 0) c("auto_mode_code_running_mcp_tools");
  if (r > 0)
    a("auto_mode_code_running_mcp_tools", "malformed_entry"),
      t(
        `Auto mode: ignored ${r} malformed ${r === 1 ? "part" : "parts"} of codeRunningMcpTools, which should map each MCP server name to a list of tool names, e.g. {"workspace": ["bash"]}. In auto mode, allow rules and hooks can still approve calls to the tools meant there without the classifier.`,
        { level: "warn" },
      );
  return Object.fromEntries(o);
}
function LTs(e) {
  return e.strippedDangerousRules === void 0 ? e : Gpe(e);
}
function het(e) {
  let i = e.strippedDangerousRules;
  if (!i) return e;
  let o = e;
  for (let [r, n] of Object.entries(i)) {
    if (!n || n.length === 0) continue;
    let d = r === "command" ? n.filter((u) => !z6n(u)) : [...n];
    if (d.length === 0) continue;
    o = Pg(o, {
      type: "addRules",
      rules: d.map((u) => Nh(u, "allow")),
      behavior: "allow",
      destination: r,
    });
  }
  return { ...o, strippedDangerousRules: void 0 };
}
function c$i(e, i) {
  return {
    ...i,
    mode: e.mode,
    prePlanMode: e.prePlanMode,
    startupModeDecidedByProactivityLevel: e.startupModeDecidedByProactivityLevel,
    alwaysAllowRules: Ae(e.alwaysAllowRules, i),
    strippedDangerousRules: e.strippedDangerousRules && Ae(e.strippedDangerousRules, i),
  };
}
function Ae(e, i) {
  let o = Object.keys(e).reduce(
    (r, n) => {
      let d = i.strippedDangerousRules?.[n] ?? [],
        u = new Set([
          ...(i.alwaysAllowRules[n] ?? []),
          ...(n === "command" ? d.filter((y) => !z6n(y)) : d),
        ]),
        f = e[n] ?? [],
        P = f.filter((y) => u.has(y));
      return ((r.rules[n] = P), (r.dropped ||= P.length !== f.length), r);
    },
    { rules: {}, dropped: !1 },
  );
  return o.dropped ? o.rules : e;
}
function Uhn(e) {
  return e.planEnteredBy === void 0 ? e : { ...e, planEnteredBy: void 0 };
}
function FF(e, i, o, r, n) {
  if (((o = Uhn(o)), e === i)) return o;
  if (o.startupModeDecidedByProactivityLevel !== void 0)
    o = { ...o, startupModeDecidedByProactivityLevel: void 0 };
  if (
    (Qvt(void 0),
    zlt(!1),
    dFe({ from: e, to: i, trigger: r }),
    KJe(e, i),
    Inr(e, i),
    e === "plan" && i !== "plan")
  )
    a8(!0);
  if (i === "plan" && e !== "plan") return Bhn(o, n);
  let d = e === "auto" || (e === "plan" && kc()),
    u = i === "auto";
  if (u && !d) {
    if (!__()) throw Error("Cannot transition to auto mode: gate is not enabled");
    eM(!0), (o = Gpe(o));
  } else if (d && !u) eM(!1), EU(!0), (o = het(o));
  else if (u) Zc().setActiveForPlanOnly(!1);
  if (e === "plan" && i !== "plan" && o.prePlanMode) return { ...o, prePlanMode: void 0 };
  return o;
}
async function u$i() {
  return !1;
}
var je = {
  settings: "auto_mode_settings",
  "circuit-breaker": "auto_mode_circuit_breaker",
  "fast-mode": "auto_mode_fast_mode",
  model: "auto_mode_model",
};
function zpe(e, i) {
  let o = wS(e);
  if (o === void 0) return { ok: !1, error: rJe, code: "invalid_mode" };
  if (o === "bypassPermissions") {
    if (i.restricted) return { ok: !1, error: Poa, code: "bypass_restricted" };
    if (HR())
      return {
        ok: !1,
        error:
          "Cannot set permission mode to bypassPermissions because it is disabled by settings or configuration",
        code: "bypass_disabled",
      };
    if (!i.isBypassPermissionsModeAvailable)
      return {
        ok: !1,
        error: i.isBypassHeldForAutoSwitch
          ? "Bypass permissions is on hold in this session and can't be turned on from here."
          : "Cannot set permission mode to bypassPermissions because the session was not launched with --dangerously-skip-permissions",
        code: "bypass_not_launched",
      };
  }
  if (o === "auto" && !__()) return HTs(nH());
  return { ok: !0, mode: o };
}
function HTs(e) {
  return {
    ok: !1,
    error: e
      ? `Cannot set permission mode to auto: ${Vke(e)}`
      : "Cannot set permission mode to auto",
    code: e ? je[e] : "auto_mode_unavailable",
  };
}
function RP(e, i, o, r) {
  let n = zpe(e, i);
  if (!n.ok) return n;
  let d = n.mode,
    u;
  if (
    (o((f) => {
      if (f.mode === d) return Uhn(f);
      if (f !== i) {
        let y = zpe(d, f);
        if (!y.ok) return ((u = y), f);
      }
      return { ...FF(f.mode, d, f, r), mode: d };
    }),
    u !== void 0)
  )
    return u;
  return (
    setImmediate(() => {
      D0.emit();
    }),
    { ok: !0, mode: d }
  );
}
function f$i(e, i) {
  let o = i.context.mode;
  if (!zpe(o, e).ok) return i.context;
  FF(e.mode, o, e);
  let r = i.autoModeActive && __() && (o === "auto" || (o === "plan" && _$i()));
  if (kc() !== r) eM(r), EU(!r);
  return (
    setImmediate(() => {
      D0.emit();
    }),
    i.autoModeActive && !r ? het(i.context) : i.context
  );
}
function nkr(e) {
  let i = [],
    o = new Set(),
    r = !1,
    n = [],
    d = [],
    u = X("tengu_tools_exclusion_killswitch", { safe: !1 });
  for (let f = 0; f < e.length; f++) {
    let P = e[f];
    if (P === void 0) continue;
    if (!P.startsWith(Aoe)) {
      i.push(P);
      continue;
    }
    let y = P.slice(Aoe.length);
    if (y === "") {
      let M = e[f + 1];
      if (M === void 0 || M.startsWith(Aoe) || M.startsWith("(")) {
        r = !0;
        continue;
      }
      if ((f++, !u)) n.push(M);
      (P = Aoe + M), (y = M);
    }
    let _ = y.indexOf("(");
    if (_ === 0) {
      r = !0;
      continue;
    }
    if (_ > 0) {
      if (((y = y.slice(0, _)), !u)) d.push(P);
    }
    if (!u) o.add(Yl(y));
  }
  return { kept: i, excluded: o, bare: r, detached: n, scoped: d };
}
function PDd(e, i) {
  let o = e.join(" ").trim();
  if (qCo(o)) return kGs(i());
  let { kept: n, excluded: d } = nkr(Yf(e)),
    u = n.includes("preset:default")
      ? i()
          .map((f) => f.name)
          .concat(n.filter((f) => f !== "preset:default"))
      : n;
  if (d.size === 0) return u;
  return u.filter((f) => !d.has(Yl(f)));
}
var be = [...Tw("tool").keys(), Ee, kt, sr, vo];
function ODd({
  baseToolsCli: e,
  baseToolsIsPreset: i,
  parsedBaseTools: o,
  getAllBaseTools: r,
  disallowedToolsCli: n = [],
}) {
  let d = [],
    u = [],
    f = PDd(e, r),
    P = new Set(f.map(Yl)),
    y = r(),
    _ = i ? null : y,
    M = _ === null ? kGs(y) : _.map((g) => g.name),
    { excluded: v } = o;
  for (let g of _ ?? r())
    if (g.familyParentToolName !== void 0 && v.has(g.familyParentToolName)) P.delete(g.name);
  for (let g of y)
    if (g.familyParentToolName !== void 0 && P.has(g.familyParentToolName)) P.add(g.name);
  if (Xd.some((g) => P.has(g))) P.add(tT);
  if (zs() && ye()) P.add(fr), P.add(Tr);
  for (let g of v) P.delete(g);
  if (v.has(Ee)) for (let g of E0t) P.delete(g);
  let B = new Set(
    Yf(n)
      .map((g) => dr(g))
      .filter((g) => g.ruleContent === void 0)
      .map((g) => g.toolName),
  );
  if (!v.has(DC) && [...P].some((g) => zRr(g) && !B.has(g))) P.add(DC);
  let b = M.filter((g) => !P.has(g));
  for (let g of v) {
    if (M.includes(g)) continue;
    if (XLe.has(g)) {
      t(`--tools exclusion names a removed tool: ${g}`);
      continue;
    }
    if ((b.push(g), be.includes(g))) continue;
    d.push(
      `--tools entry "${Aoe}${g}" matches no built-in tool \u2014 check for typos. An MCP tool with exactly that name is still withheld.`,
    ),
      u.push(`--tools "${Aoe}${g}" matches no tool \xB7 check for typos`);
  }
  for (let g of o.scoped)
    d.push(
      `--tools entry "${g}" names a rule, not a tool; the whole tool is withheld. Write "${Aoe}${g.slice(Aoe.length, g.indexOf("("))}" to say so.`,
    );
  for (let g of o.detached)
    d.push(
      `--tools entry "${Aoe} ${g}" was read as "${Aoe}${g}" and ${g} is withheld; write it without the space.`,
    );
  if (o.bare)
    d.push(
      `--tools has a "${Aoe}" with no tool name after it; write the name right after it, as in "${Aoe}Bash".`,
    ),
      u.push(`--tools has a "${Aoe}" with no tool name \xB7 write "${Aoe}Bash"`);
  if (!i) {
    for (let g of [...(E() === "windows" ? [kt] : []), sr, vo])
      if (!P.has(g) && !b.includes(g)) b.push(g);
  }
  return {
    toolsToDisallow: b,
    toolsKept: i || o.kept.includes("preset:default") ? void 0 : P,
    warnings: d,
    securityWarnings: u,
  };
}
function Ge({ processPwd: e, originalCwd: i }) {
  let { resolvedPath: o, isSymlink: r } = Ao(re(), e);
  return r ? o === Me(i) : !1;
}
function p$i(e) {
  return { relaunchedBaseline: rwl(Boolean(e)), relaunchedStartupModeDecided: lkr() };
}
function NTs({
  permissionModeCli: e,
  inheritPermissionModeCli: i,
  dangerouslySkipPermissions: o,
  allowDangerouslySkipPermissions: r,
  bypassPermissionsBlockedByHost: n,
  agentPermissionMode: d,
  proactivityLevel: u,
  ignoreProjectModePick: f,
  relaunchedBaseline: P,
  relaunchedStartupModeDecided: y,
}) {
  let _ = TE(e),
    M = TE(i);
  if (ip()) {
    let h = o || (_ && _ !== "default") || (M && M !== "default") || (d && d !== "default"),
      D =
        "Permission mode forced to default \u2014 CLAUDE_CODE_SUBPROCESS_ENV_SCRUB is set " +
        "(allowed_non_write_users hardening). Declare allowedTools explicitly, or set CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=0 to opt out.";
    if (h)
      process.stderr.write(`\u26A0 ${D}
`);
    return { mode: "default", notification: h ? D : void 0, modeSuppliedOnInvocation: !0 };
  }
  let B = {
      cli: {
        permissionMode:
          y === !0 && u !== void 0 && _ !== void 0 && mkt(u, _, void 0) !== void 0 ? void 0 : _,
        inheritPermissionMode: M,
        dangerouslySkipPermissions: o,
        allowDangerouslySkipPermissions: r,
        bypassPermissionsBlockedByHost: n,
        isNonInteractiveSession: ye(),
      },
      env: { ...process.env, CLAUDE_CODE_SUBPROCESS_ENV_SCRUB: void 0 },
      settings: hr() || {},
      agentFrontmatter: d ? { permissionMode: d } : void 0,
      proactivityLevel: y === !1 ? void 0 : u,
      ignoreProjectModePick: f,
    },
    b = Xoo(B);
  flo(b.fromAutoFallback),
    zlt(b.fromAutoFallback || b.projectModePick !== void 0),
    Oti(b.projectModePick);
  let g = !ye() && cH(),
    R = b.levelPickHeldForPendingVerdict || b.projectModePickHeldForPendingVerdict;
  Qvt(
    !b.modeSuppliedOnInvocation && (g || R)
      ? { mode: b.mode, inputs: B, awaitsGrowthBook: g, awaitsPolicyVerdict: R }
      : void 0,
  );
  let O;
  {
    let h = b.decidedByProactivityLevel || (y === !0 && u !== void 0);
    O = {
      proactivityBaseline: { mode: P ?? b.baselineMode, fromRelaunchHandoff: P !== void 0 },
      startupModeDecidedByProactivityLevel: h ? u : void 0,
    };
  }
  if (b.mode === "auto") eM(!0);
  return {
    mode: b.mode,
    notification: b.notification,
    proactivity: O,
    modeSuppliedOnInvocation: b.modeSuppliedOnInvocation,
    bypassRequestSource: b.mode === "bypassPermissions" ? Pe(B, aat) : void 0,
  };
}
function FTs() {
  return s.CLAUDE_CODE_SESSION_KIND !== "bg";
}
function IDd(e) {
  return e === "cliArg" && FTs();
}
function $Ts() {
  return (
    s.CLAUDE_CHROME_CLASSIFIER_FLOOR ??
    (s.CLAUDE_CODE_REMOTE
      ? X("tengu_cowork_chrome_automode_default", { safe: !0 })
      : S("tengu_cowork_chrome_automode_default", !1))
  );
}
function UTs(e) {
  if (
    e.blockFileToolReadsOutsideWorkingDirectories === !0 &&
    ye() &&
    !sXe().some((i) => i.permissions?.blockWritesOutsideWorkingDirectories === !0)
  )
    return { ...e, blockWritesOutsideWorkingDirectories: !0 };
  return {
    ...e,
    blockWritesOutsideWorkingDirectories: !0,
    alwaysDenyRules: {
      ...e.alwaysDenyRules,
      toolsNarrowing: C([...(e.alwaysDenyRules.toolsNarrowing ?? []), ZE, Uq]),
    },
  };
}
async function m$i({
  allowedToolsCli: e,
  disallowedToolsCli: i,
  baseToolsCli: o,
  getAllBaseTools: r,
  restricted: n = !1,
  permissionMode: d,
  allowDangerouslySkipPermissions: u,
  addDirs: f,
  backgroundSessionPermissionRules: P,
  relaunchSessionAddDirs: y,
  storageV5: _,
}) {
  let M = [],
    v = [],
    B = null,
    b = d === "bypassPermissions" || u,
    g = Yf(e)
      .map((m) => An(Nh(m, "allow")))
      .filter((m) => {
        let A = Rfo(dr(m).toolName);
        if (A)
          return (M.push(`Ignoring --allowedTools rule "${m}": ${A.error}. ${A.suggestion}.`), !1);
        return !0;
      }),
    R = C([...ian(i), ...Are(), ...[]]),
    O = !!o && o.length > 0 && qCo(o.join(" ").trim()) !== null,
    h =
      o && !O ? nkr(Yf(o)) : { kept: [], excluded: new Set(), bare: !1, detached: [], scoped: [] },
    D = h.kept.map(Yl).filter((m) => !h.excluded.has(m)),
    H = !!o?.length && !O && D.length === 0,
    oe = (m) => D.includes(m) || g.some((A) => dr(A).toolName === m);
  $qa([sr, vo].some(oe)), Bqa(JIt.some(oe));
  let U = [],
    te = [],
    Y,
    se = new Set();
  if (o && o.length > 0) {
    let m = ODd({
      baseToolsCli: o,
      baseToolsIsPreset: O,
      parsedBaseTools: h,
      getAllBaseTools: r,
      disallowedToolsCli: i,
    });
    M.push(...m.warnings),
      v.push(...m.securityWarnings.map((A) => ({ text: A }))),
      (U = m.toolsToDisallow),
      (te = H ? [] : m.toolsToDisallow),
      (Y = m.toolsKept);
  }
  if (n) {
    let m = wUo(uUr(r()), DVl(D));
    for (let A of m) se.add(A);
    U = C([...U, ...m]);
  }
  Wqa(te.filter((m) => !se.has(m)));
  let ie = new Map(),
    x = s.PWD,
    q = x ? lr() : null;
  if (x && q !== null && x !== q && Ge({ originalCwd: q, processPwd: x }))
    ie.set(x, { path: x, source: "session" }), Fdd(x);
  let ne = HR(),
    K = u && d !== "bypassPermissions" && !ne && !n && l4o("bypassPermissions");
  if (K) l("tengu_bg_allow_bypass_unconsented_ignored", {}), M.push(tkr);
  let Ce = (d === "bypassPermissions" || (u && !K)) && !ne && !n && !0,
    le =
      ae() && _ !== void 0 && _.hostFiles.serving("workspace") === "host"
        ? { strictPersistedTrust: await TPa(_) }
        : {},
    F = IL(le),
    z = [...R, ...U].map(dr),
    we = z.some(he),
    De =
      z.some((m) => m.toolName === Ee) ||
      F.some((m) => m.ruleBehavior === "deny" && m.ruleValue.toolName === Ee),
    Re =
      s.CLAUDE_CODE_USE_POWERSHELL_TOOL ||
      Yf(o ?? [])
        .map(Yl)
        .includes(kt) ||
      g.some((m) => dr(m).toolName === kt) ||
      z.some((m) => m.toolName === kt) ||
      F.some((m) => m.ruleValue.toolName === kt);
  if (E() === "windows" && YY() !== null && De && !Re) {
    R = [...R, kt];
    let m = F.filter((A) => A.ruleBehavior === "deny" && he(A.ruleValue));
    if ($O() && (we || m.length > 0) && !m.some((A) => A.source === "policySettings"))
      M.push(
        `Denying ${Ee} also turns off the ${kt} tool, so Claude has neither. To use ${kt}, set CLAUDE_CODE_USE_POWERSHELL_TOOL=1.`,
      );
  }
  let ue = [];
  if (!s.CLAUDE_CODE_REMOTE && s.CLAUDE_CODE_ENTRYPOINT !== "local-agent") {
    let m = [...QSl(F, g, !0), ...ZSl(F, g)];
    if (m.length > 0) {
      let A = m.map((I) => Ue(I.ruleValue)),
        N = !1,
        W = !1;
      l("tengu_ant_overly_broad_bash_detected", {
        count: m.length,
        categories: Gl(C(A)),
        yoloEquivEnabled: N,
        willStrip: ue.length,
        entrypoint: me(Bp()) ?? w("other"),
        ...!1,
      });
    }
  }
  let de = [];
  if (d === "auto") de = YSl(F, g);
  let Z = tf(),
    ce = d3r();
  if ((WVo(), Z && g.length > 0))
    M.push(
      `Ignoring --allowedTools ${g.join(", ")}: permission rules are restricted to managed settings (allowManagedPermissionRulesOnly).`,
    );
  let T = L2(
    {
      mode: d,
      additionalWorkingDirectories: ie,
      alwaysAllowRules: { cliArg: Z ? [] : g, ...(P && { session: Z ? [] : P.allow }) },
      alwaysDenyRules: {
        cliArg: R,
        ...(P && { session: P.deny }),
        ...(U.length > 0 && { toolsNarrowing: U }),
      },
      alwaysAskRules: {},
      mcpPermissionModeOverrides: {},
      ...(n && { restricted: n }),
      ...(H && { builtInToolsDisabled: H }),
      ...(Y !== void 0 && { toolsKeptByLaunchList: Object.freeze([...Y]) }),
      ...(c9e() && { blockReadsOutsideWorkingDirectories: !0 }),
      ...((RQ() || hm()) && { blockFileToolReadsOutsideWorkingDirectories: !0 }),
      ...(ce.length > 0 && { readBlockExemptPaths: ce }),
      isBypassPermissionsModeAvailable: Ce,
      ...((m) => ({
        isAutoModeAvailable: m,
        canAutoClassifierRun: m,
        chromeClassifierFloorEnabled: $Ts(),
        chromeNavigationClassifierEnabled: S("tengu_auto_mode_config", {})?.chromeNavigation === !0,
        chromeClickClassifierEnabled:
          S("tengu_auto_mode_config", {})?.classifyChromeClicks === !0 || uIs("browserClicks"),
        chromeHostToolAsksEnabled: S("tengu_cozy_eagle", !0) !== !1,
      }))(__()),
      isRemoteMode: s.CLAUDE_CODE_REMOTE || jn(),
    },
    F,
  );
  if (HOn()) T = UTs(T);
  T = uqr(T);
  for (let m of C([...Yf(e), ...rs().flatMap((A) => ge(A)?.permissions?.allow ?? [])])) {
    let A = Nh(m, "allow");
    if (Nj(A) && Object.values(T.alwaysAllowRules).flat().includes(An(A))) {
      let { toolName: N } = A;
      M.push(`Permission allow rule "${m}" ${Hen(m, N)}`),
        v.push({ text: `Allow rule "${m}" ${Hen(m, N)}` });
    }
  }
  for (let m of MDd([...GG(T), ...vs(T), ...ia(T)], r))
    if ((M.push(m.line), m.securityWarning !== void 0)) v.push(m.securityWarning);
  let { repoOnly: Oe } = E4o((m) => {
      try {
        return [Me(Dt(m))];
      } catch {
        return [];
      }
    }, _),
    Be = [
      ...u9e(le).map((m) => ({ dir: m, destination: "localSettings" })),
      ...[...(P?.addDirs ?? []), ...(y ?? [])].map((m) => ({ dir: m, destination: "session" })),
      ...f.map((m) => ({ dir: m, destination: "cliArg" })),
    ],
    ke = await Promise.all(
      Be.map(async ({ dir: m, destination: A }) => ({ destination: A, result: await YSe(m, T) })),
    ),
    Q = new Map(),
    pe = [];
  for (let { result: m, destination: A } of ke)
    if (m.resultType === "success") {
      if (A === "session") pe.push(m.absolutePath);
      if (
        ((T = Pg(T, {
          type: "addDirectories",
          directories: [m.absolutePath],
          destination: A === "localSettings" && Oe.has(m.absolutePath) ? "projectSettings" : A,
        })),
        IDd(A))
      ) {
        PEa(m.absolutePath);
        let N = Spo(m.absolutePath);
        if (N.length > 0) {
          Q.set(m.absolutePath, N);
          let W = N.filter((I) => I !== m.absolutePath);
          if (W.length > 0) {
            for (let I of W) PEa(I);
            T = Pg(T, { type: "addDirectories", directories: W, destination: A });
          }
        }
      }
    } else if (m.resultType !== "alreadyInWorkingDirectory" && m.resultType !== "pathNotFound")
      M.push(q4e(m));
  if (Q.size > 0) T = { ...T, trustedNetworkDirectories: Q };
  return {
    toolPermissionContext: T,
    warnings: M,
    securityWarnings: v,
    dangerousPermissions: de,
    overlyBroadBashPermissions: ue,
    ...(K && { bypassCapabilityNotification: tkr }),
    inheritedSessionDirectories: pe,
  };
}
function MDd(e, i) {
  let o = [],
    r = i(),
    n = new Set([...r.map((u) => u.name), ...be]),
    d = new Map([
      [Ee, "command"],
      [kt, "command"],
      [sr, "path"],
      [vo, "path"],
      ...r.filter((u) => u.ruleContentField).map((u) => [u.name, u.ruleContentField]),
    ]);
  for (let u of [...V(e, "deny"), ...V(e, "ask")]) {
    if (u.source === "toolsNarrowing" || u.source === "session") continue;
    let { toolName: f, ruleContent: P } = u.ruleValue;
    if (XLe.has(f)) {
      t(`Permission ${u.ruleBehavior} rule names a removed tool: ${f}`);
      continue;
    }
    if (EE(f) || f.includes("_") || lfe(f).length > 0 || n.has(f)) {
      let y = d.get(f);
      if (y && P !== void 0) {
        let _ = P.indexOf(":");
        if (_ > 0 && P.slice(0, _).trim() === y) {
          let M = `Permission ${u.ruleBehavior} rule "${An(u.ruleValue)}" targets ${y} as a raw string and will not match`,
            v =
              f === vo
                ? "."
                : f === sr
                  ? ` \u2014 use ${xe}(${"\u2026"}) to match file-read paths.`
                  : f === Bt || f === si
                    ? ` \u2014 use ${st}(${"\u2026"}) to match file-write paths.`
                    : ` \u2014 use ${f}(${"\u2026"}) for ${f}'s own matcher.`;
          o.push(
            J(
              u,
              M + v,
              `${Ns(u.ruleBehavior)} rule ${An(u.ruleValue)} never matches${f === vo ? "" : ` \xB7 use ${f === sr ? xe : f === Bt || f === si ? st : f}(${"\u2026"})`}`,
            ),
          );
        }
      }
      continue;
    }
    o.push(
      J(
        u,
        `Permission ${u.ruleBehavior} rule "${An(u.ruleValue)}" matches no known tool \u2014 check for typos.`,
        `${Ns(u.ruleBehavior)} rule ${An(u.ruleValue)} matches no tool \xB7 check for typos`,
      ),
    );
  }
  for (let u of [...V(e, "allow"), ...V(e, "deny"), ...V(e, "ask")]) {
    if (u.source === "session" || u.source === "toolsNarrowing") continue;
    if (u.source === "cliArg" && u.ruleBehavior === "allow" && u.ruleValue.toolName === sr)
      continue;
    let { ruleContent: f } = u.ruleValue;
    if (f !== void 0) {
      let y = f.indexOf(":");
      if (
        y > 0 &&
        /^[A-Za-z_][A-Za-z0-9_]*$/.test(f.slice(0, y).trim()) &&
        !/^[A-Za-z]:[\\/]/.test(f.trim())
      )
        continue;
    }
    let P = p_e(An(u.ruleValue), u.ruleBehavior);
    if (P.valid && P.warning) {
      let y =
        u.source === "cliArg"
          ? u.ruleBehavior === "allow"
            ? "--allowed-tools"
            : "--disallowed-tools"
          : u.source === "flagSettings" && !En("flagSettings")
            ? "--settings"
            : u.source === "policySettings"
              ? "managed policy settings"
              : G(u.source);
      o.push(
        J(
          u,
          `Permission ${u.ruleBehavior} rule (${y}): ${P.warning}`,
          P.securityNotice === void 0 ? void 0 : `${Ns(u.ruleBehavior)} rule ${P.securityNotice}`,
        ),
      );
    }
  }
  return o;
}
function J(e, i, o) {
  if (o === void 0) return { line: i };
  let r = Es.find((d) => d === e.source && d !== "flagSettings"),
    n = r === void 0 ? void 0 : En(r);
  return {
    line: i,
    securityWarning: n === void 0 ? { text: o } : { text: o, seenKey: fe([e.source, n, o]) },
  };
}
function V(e, i) {
  return e.filter((o) => o.ruleBehavior === i);
}
function h$i(e, i) {
  if (tf()) return e;
  return {
    ...e,
    alwaysAllowRules: {
      ...e.alwaysAllowRules,
      cliArg: [...(e.alwaysAllowRules.cliArg ?? []), ...i],
    },
  };
}
function okr(e, i = {}) {
  let o = TXr();
  if (!o) return e;
  let r = o.awaitsGrowthBook && cH();
  if (r && !o.awaitsPolicyVerdict) return e;
  if (e.mode !== o.mode) return (Qvt(void 0), e);
  let n = Xoo(o.inputs);
  if (n.levelPickHeldForPendingVerdict) return e;
  let d = YBt();
  if (d !== void 0 && n.projectModePick === void 0) return (Qvt(void 0), e);
  let u =
    r || n.projectModePickHeldForPendingVerdict
      ? {
          mode: n.mode,
          inputs: o.inputs,
          awaitsGrowthBook: r,
          awaitsPolicyVerdict: n.projectModePickHeldForPendingVerdict,
        }
      : void 0;
  if (
    (Qvt(u),
    Oti(n.projectModePick),
    d === void 0 && n.projectModePick !== void 0 && e.mode !== "auto")
  )
    zlt(!0);
  if (n.notification !== void 0) i.onNotification?.(n.notification);
  if (
    n.mode === e.mode ||
    (n.mode === "bypassPermissions" && !e.isBypassPermissionsModeAvailable) ||
    (n.mode === "auto" && !__())
  )
    return e;
  t(
    `[permission-mode] startup resolved ${e.mode} against ${o.awaitsPolicyVerdict ? "a pending policy verdict" : "an empty GrowthBook cache"}; re-resolved to ${n.mode}`,
  ),
    flo(n.fromAutoFallback);
  let f = n.projectModePick !== void 0 && m8o(),
    P = {
      ...FF(e.mode, n.mode, e, "startup_reresolve"),
      mode: n.mode,
      ...(o.awaitsPolicyVerdict &&
        n.decidedByProactivityLevel && {
          startupModeDecidedByProactivityLevel: o.inputs.proactivityLevel,
        }),
    };
  return (Qvt(u), zlt(f), P);
}
function BTs() {
  let e = TXr();
  return e?.awaitsPolicyVerdict && Xoo(e.inputs).levelPickHeldForPendingVerdict
    ? "Accept edits didn't start: your organization's policy hasn't loaded \xB7 Shift+Tab to switch"
    : void 0;
}
function jTs() {
  let e = TXr();
  if (!e?.awaitsPolicyVerdict) return;
  Qvt(e.awaitsGrowthBook && cH() ? { ...e, awaitsPolicyVerdict: !1 } : void 0);
}
async function MOt(e, i, o = !1) {
  let r = await Fie("tengu_auto_mode_config", {}),
    n = Se(r?.enabled),
    d = O5r();
  if (!d && CQ(hr() || {}))
    t(
      "disableAutoMode in this repository's .claude settings is ignored: in an Anthropic-hosted cloud session, a repository can't turn auto mode off. Set it in your user settings or in managed settings instead.",
      { level: "warn" },
    );
  if (!Cye()) p8o(n === "disabled");
  let u = ht(),
    { supported: f, disableFastModeBreakerFires: P } = Xio({
      model: u,
      fastMode: !!i,
      disableFastMode: !!r?.disableFastMode,
    });
  xIa(P ? (i ? "fast-mode" : "model") : null);
  let y = n !== "disabled" && !d && f,
    _ = y,
    M = d && n !== "disabled" && f;
  t(
    `[auto-mode] verifyAutoModeGateAccess: enabledState=${n} disabledBySettings=${d} model=${u} modelSupported=${f} disableFastModeBreakerFires=${P} carouselAvailable=${_} canEnterAuto=${y}`,
  );
  let v = RIa();
  if (!y) Qvt(void 0);
  let B = (h, D) => {
    if (h.isAutoModeAvailable !== D)
      t(`[auto-mode] verifyAutoModeGateAccess setAvailable: ${h.isAutoModeAvailable} -> ${D}`);
    return h.isAutoModeAvailable === D && h.canAutoClassifierRun === y
      ? h
      : { ...h, isAutoModeAvailable: D, canAutoClassifierRun: y };
  };
  if (y)
    return {
      canEnterAuto: y,
      refusedForSettingsAlone: M,
      updateContext: (h) => {
        if ((jTs(), (h = okr(h)), Qvt(void 0), h.mode === "plan" && !h.prePlanMode)) {
          let D = skr(h);
          if (D) return B({ ...D, prePlanMode: "default" }, _);
        }
        return B(h, _);
      },
    };
  let b;
  if (d) (b = "settings"), t("auto mode disabled: disableAutoMode in settings", { level: "warn" });
  else if (n === "disabled")
    (b = "circuit-breaker"),
      t('auto mode disabled: tengu_auto_mode_config.enabled === "disabled" (circuit breaker)', {
        level: "warn",
      });
  else if (i && P && bD(u))
    (b = "fast-mode"),
      t("auto mode disabled: tengu_auto_mode_config.disableFastMode with the /fast toggle on", {
        level: "warn",
      });
  else
    (b = "model"),
      t(`auto mode disabled: model ${ht()} does not support auto mode`, { level: "warn" });
  let g = Vke(b),
    R = (h) => {
      if (
        (t(
          `[auto-mode] kickOutOfAutoIfNeeded applying: ctx.mode=${h.mode} ctx.prePlanMode=${h.prePlanMode} reason=${b}`,
        ),
        !get(h))
      )
        return B(h, !1);
      return WTs(h);
    },
    O = get(e);
  if (!O && !v) return { updateContext: R, canEnterAuto: y, refusedForSettingsAlone: M };
  if (O) {
    let h = o && b === "model" && Rye();
    return {
      updateContext: R,
      canEnterAuto: y,
      refusedForSettingsAlone: M,
      notification: h ? void 0 : g,
    };
  }
  return {
    updateContext: R,
    canEnterAuto: y,
    refusedForSettingsAlone: M,
    notification: e.isAutoModeAvailable ? g : void 0,
  };
}
function xKn() {
  return Cye() || O5r();
}
function rkr() {
  let e = y$t().at(-1),
    i = ewl();
  return {
    autoModeAvailable: __(),
    autoModeUnavailableReason: me(nH()),
    autoModeDisabledBySettingsSource: me(e),
    autoModeDisabledByPolicyOrigin: e === "policySettings" ? me(yb()) : void 0,
    autoModeDisabledByTrustedPolicy: qmt(),
    autoModeEnabledState: p(i.value),
    autoModeEnabledStateSource: p(i.src),
    autoModeCircuitBroken: Cye(),
    defaultModeSetting: me((hr() || {}).permissions?.defaultMode),
    autoModeFromFallback: Rye(),
  };
}
function qmt() {
  return CQ(ge("policySettings") || {}) && kZ().some(CQ);
}
var He = "enabled";
function Se(e) {
  if (e === "enabled" || e === "disabled" || e === "opt-in") return e;
  return He;
}
function g$i() {
  return ewl().value;
}
function ewl() {
  let i = S("tengu_auto_mode_config", {})?.enabled,
    o = Se(i);
  return { value: o, src: i === o ? "gb" : "default" };
}
function zCo(e) {
  let i = e;
  if (e.mode === "bypassPermissions")
    i = Pg(e, { type: "setMode", mode: "default", destination: "session" });
  return (
    Zc().noteBypassAutoSwitch({ isHeld: void 0 }),
    {
      ...i,
      prePlanMode: i.prePlanMode === "bypassPermissions" ? "default" : i.prePlanMode,
      isBypassPermissionsModeAvailable: !1,
      isBypassHeldForAutoSwitch: void 0,
    }
  );
}
function get(e) {
  return (
    e.mode === "auto" ||
    (e.mode === "plan" && (e.prePlanMode === "auto" || !!e.strippedDangerousRules))
  );
}
function WTs(e) {
  let i = "default";
  {
    let o = e.startupModeDecidedByProactivityLevel;
    if ((e.mode === "auto" || e.prePlanMode === "auto") && o !== void 0) {
      if (AB()) {
        let r = hu(
            o9e(
              o,
              { isAutoModeAvailable: !1, isBypassPermissionsModeAvailable: !1 },
              e.proactivityBaseline?.mode,
            ),
          ),
          n = mkt(o, r, e.proactivityBaseline?.mode) !== void 0;
        i = r === "plan" || n ? "default" : r;
      }
      e = { ...e, startupModeDecidedByProactivityLevel: void 0 };
    }
  }
  if ((eM(!1), EU(!0), e.mode === "auto"))
    return (
      dFe({ from: "auto", to: i, trigger: "auto_gate_denied" }),
      {
        ...Pg(het(e), { type: "setMode", mode: i, destination: "session" }),
        isAutoModeAvailable: !1,
        canAutoClassifierRun: !1,
      }
    );
  return {
    ...het(e),
    prePlanMode: e.prePlanMode === "auto" ? i : e.prePlanMode,
    isAutoModeAvailable: !1,
    canAutoClassifierRun: !1,
  };
}
function y$i() {
  return (hr() || {}).permissions?.defaultMode === "auto";
}
function _$i() {
  return __() && H0n();
}
function _e() {
  return kc() && s4o() && !qmt() && !CQ(ge("flagSettings") || {});
}
function KCo() {
  if (!We()) return !0;
  let e = Gie();
  return e === "auto" || e === "plan";
}
function Te(e) {
  if (nx() && e?.chosenByHost !== !0) return !1;
  if (Zc().endOfferChoice === "switch") return !1;
  return KCo() && _$i();
}
function VCo(e) {
  return __() || (e === "auto" && _e());
}
function GTs() {
  f8o(!H0n());
}
function zTs(e) {
  return (GTs(), ee(e, () => KCo() && _$i()));
}
function ve() {
  return KCo() && (__() || _e()) && (!AIa() || H0n()) && !iFa("useAutoModeDuringPlan");
}
function skr(e, i) {
  if (!Te(i)) return null;
  return (eM(!0), Zc().setActiveForPlanOnly(e.prePlanMode !== "auto"), Gpe(e));
}
function Bhn(e, i) {
  let o = e.mode;
  if (o === "plan") return e;
  if (e.planDoc !== void 0) return Bhn({ ...e, planDoc: void 0 }, i);
  if (o === "auto") {
    if (ve()) return { ...e, prePlanMode: "auto" };
    return (eM(!1), EU(!0), { ...het(e), prePlanMode: "auto" });
  }
  if (o !== "bypassPermissions") {
    let r = skr(e, i);
    if (r) return { ...r, prePlanMode: o };
  }
  return (
    t(`[prepareContextForPlanMode] plain plan entry, prePlanMode=${o}`, { level: "info" }),
    { ...e, prePlanMode: o }
  );
}
function S$i(e, i) {
  let o = e;
  if (o.startupModeDecidedByProactivityLevel !== void 0)
    o = { ...o, startupModeDecidedByProactivityLevel: void 0 };
  if (
    o.mode !== "bypassPermissions" &&
    o.isBypassPermissionsModeAvailable &&
    !i.bypassAvailableByFlag
  )
    o = { ...o, isBypassPermissionsModeAvailable: !1 };
  if (o.mode === "plan" && o.prePlanMode !== void 0) {
    let r = yet({ ...o, prePlanMode: "default" });
    o = kc() ? r : { ...r, prePlanMode: void 0 };
  }
  return o;
}
function yet(e) {
  return ee(e, ve);
}
function w$i(e, i) {
  let o = e.prePlanMode === i ? e : { ...e, prePlanMode: i };
  return i === "auto" || kc() ? yet(o) : o;
}
function b$i(e) {
  return kc() ? ee(e, () => !1) : e;
}
function k$i(e, i, o, r) {
  try {
    e();
  } catch (n) {
    eM(!1), EU(!0);
    try {
      if (i().mode === "auto")
        o((d) => ({ ...d, mode: "default", startupModeDecidedByProactivityLevel: void 0 })),
          dFe({ from: "auto", to: "default", trigger: "auto_gate_denied" });
    } catch (d) {
      r(d);
    }
    r(n);
  }
}
function ee(e, i) {
  if (e.mode === "auto") return Gpe(e);
  if (e.mode !== "plan") return e;
  if (!e.prePlanMode || e.prePlanMode === "bypassPermissions") return e;
  let o = kc(),
    r = o ? i() : Te();
  if (r && o) return (Zc().setActiveForPlanOnly(e.prePlanMode !== "auto"), Gpe(e));
  if (!r && !o) return e;
  if (r) return (eM(!0), Zc().setActiveForPlanOnly(e.prePlanMode !== "auto"), EU(!1), Gpe(e));
  return (eM(!1), EU(!0), het(e));
}
export {
  YSl,
  tkr,
  XSl,
  JSl,
  RDd,
  QSl,
  ZSl,
  DTs,
  xDd,
  Gpe,
  l$i,
  d$i,
  LTs,
  het,
  c$i,
  Uhn,
  FF,
  u$i,
  zpe,
  HTs,
  RP,
  f$i,
  nkr,
  PDd,
  ODd,
  p$i,
  NTs,
  FTs,
  IDd,
  $Ts,
  UTs,
  m$i,
  MDd,
  h$i,
  okr,
  BTs,
  jTs,
  MOt,
  xKn,
  rkr,
  qmt,
  g$i,
  ewl,
  zCo,
  get,
  WTs,
  y$i,
  _$i,
  KCo,
  VCo,
  GTs,
  zTs,
  skr,
  Bhn,
  S$i,
  yet,
  w$i,
  b$i,
  k$i,
};
