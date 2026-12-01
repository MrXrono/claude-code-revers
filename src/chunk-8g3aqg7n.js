// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  _$n,
  DKa,
  Atr,
  b0,
  uA,
  Ny,
  Al,
  F,
  jqa,
  l5a,
  d5a,
  kas,
  Ypi,
  oRt,
  S5a,
  er,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _0 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import {
  _f,
  cvt,
  Q8r,
  bt,
  xFe,
  S,
  Dao,
  Sei,
  vBt,
  v$d,
  Tw,
  eO,
  $o,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { wa, fAt, gos, AH, tZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { u } from "/$bunfs/root/chunk-43ad939j.js";
import { Bi } from "/$bunfs/root/chunk-dbp7h2th.js";
import {
  pF,
  vRd,
  ERd,
  TRd,
  RAt,
  ARd,
  ORd,
  aFn,
  Tk,
  lFn,
  S_e,
} from "/$bunfs/root/chunk-m9h4vw38.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { NZ, hrs } from "/$bunfs/root/chunk-hh04f5zh.js";
import { uy, hT, tv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xd, Wn, xs, PD, CQr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Jt } from "/$bunfs/root/chunk-146dcaqz.js";
import { pl, Tae } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { mt, Bke, VG, eie, tn, Y8e, Cn, GA } from "/$bunfs/root/chunk-n8pccja5.js";
import { hg } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { a7, LOn } from "/$bunfs/root/chunk-f933qxrf.js";
import { fr, _ie, hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Y, s7, dy } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Wg, qst, GYe } from "/$bunfs/root/chunk-y0rczs3z.js";
import { Mj, vs, ia, tr, Tka, Soo, NNe, tat } from "/$bunfs/root/chunk-w7t30t52.js";
import { aK } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { md, mZt } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { GGe, PNt, g3, Ud, NYe, HGo } from "/$bunfs/root/chunk-hftskd6q.js";
import { KTn } from "/$bunfs/root/chunk-zp3wmh4t.js";
import { Va } from "/$bunfs/root/chunk-s85074e6.js";
import { U9 } from "/$bunfs/root/chunk-qeqysmdn.js";
import { eKs, XJn, kAn, jrt } from "/$bunfs/root/chunk-mhwf42g5.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { SAn } from "/$bunfs/root/chunk-z53ayxs7.js";
import { d3, pHe } from "/$bunfs/root/chunk-qn9sm9c1.js";
import { kL } from "/$bunfs/root/chunk-erpdbkdk.js";
import { wze } from "/$bunfs/root/chunk-dmg4e60f.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { lie } from "/$bunfs/root/chunk-8m0jzpk6.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { PQr } from "/$bunfs/root/chunk-efszt7ay.js";
import { gu, yM, To, Mo, go, KY } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
function IVl() {
  Z().toolList.isInvalidated = !0;
}
var D = new Ue(() => ({
  ok: !1,
  kept: !1,
  failed: !1,
  resumedOnSharedKey: !1,
  serverKeyMoved: !1,
  sendNotRenamed: !1,
  sentNames: new Map(),
}));
function V({ mcpInfo: e }) {
  return (
    e != null &&
    e.standardKey === void 0 &&
    (typeof e.serverName !== "string" || typeof e.toolName !== "string")
  );
}
function ae(e) {
  let o = e.filter((n) => !V(n));
  return Bi(o, "name").flatMap((n) =>
    n.mcpInfo !== void 0 && n.name === go(n.mcpInfo.serverName, n.mcpInfo.toolName)
      ? [
          {
            name: n.name,
            server: n.mcpInfo,
            standardKey: n.mcpInfo.standardKey,
            denyKey: n.mcpInfo.denyKey,
            mayRecordOwner:
              n.mcpInfo.scope === void 0 ? void 0 : LOn(n.mcpInfo.serverName, n.mcpInfo),
          },
        ]
      : [],
  );
}
function z(e, o) {
  let n = Tk(e);
  return (o(e, n), n);
}
function le(e, o) {
  let n = lFn(e);
  return (o(e, n), n);
}
function ce(e, o) {
  return "name" in e && typeof e.name === "string" ? { ...e, name: z(e.name, o) } : e;
}
function K(e) {
  return typeof e === "object" && e !== null;
}
function I(e, o) {
  return typeof e === "string" ? z(e, o) : e;
}
function L(e, o) {
  if (Array.isArray(e)) return e.map((r) => L(r, o));
  if (!K(e)) return e;
  let n = {};
  for (let r of Object.keys(e)) {
    let d = e[r];
    n[r] =
      r === "input"
        ? d
        : (r === "exclude_tools" || r === "clear_tool_inputs") && Array.isArray(d)
          ? d.map((p) => I(p, o))
          : L(d, o);
  }
  switch (n.type) {
    case "tool_use":
      return typeof n.name === "string" ? { ...n, name: le(n.name, o) } : n;
    case "tool_reference":
      return {
        ...n,
        ...("name" in n && { name: I(n.name, o) }),
        ...("tool_name" in n && { tool_name: I(n.tool_name, o) }),
      };
    case "tool_definition":
      return K(n.definition)
        ? { ...n, definition: { ...n.definition, name: I(n.definition.name, o) } }
        : n;
    default:
      return n;
  }
}
function fe(e, o) {
  return Array.isArray(e.content) ? { ...e, content: L(e.content, o) } : e;
}
function me() {
  let e = D.of(F());
  if (vRd() && !e.serverKeyMoved)
    (e.serverKeyMoved = !0), a("mcp_standard_key", "server_key_moved");
  if (ARd() > 0 && !e.kept) (e.kept = !0), a("mcp_standard_key", "kept_legacy_names");
  else if (!e.ok && !e.kept) (e.ok = !0), c("mcp_standard_key");
}
function ye(e) {
  let o = D.of(F());
  if (
    !o.resumedOnSharedKey &&
    TRd() &&
    e.some(
      ({ content: n }) =>
        Array.isArray(n) &&
        n.some((r) => K(r) && r.type === "tool_use" && typeof r.name === "string" && ERd(r.name)),
    )
  )
    (o.resumedOnSharedKey = !0), a("mcp_standard_key", "resumed_on_shared_key");
}
function j(e) {
  i(e);
  let o = D.of(F());
  if (!o.failed) (o.failed = !0), m("mcp_standard_key", "translate_failed");
}
function ne(e) {
  try {
    if (!e.some(V) || !a7()) return e;
    if (ll().claim("mcp_malformed_entry_withheld"))
      t(
        "At least one MCP tool was not offered to the model: its entry has no server name or tool name. Other MCP tools are not affected.",
        { level: "warn" },
      );
    return e.filter((o) => !V(o));
  } catch (o) {
    return (j(o), e);
  }
}
function bGs(e) {
  try {
    if (e.some((o) => o.mcpInfo !== void 0) && a7()) ORd(ae(e)), me();
    return !0;
  } catch (o) {
    return (j(o), !1);
  }
}
function q(e, o) {
  let n = e.tool_choice;
  return {
    ...e,
    messages: e.messages.map((r) => fe(r, o)),
    ...(e.context_management != null && { context_management: L(e.context_management, o) }),
    ...(e.tools !== void 0 && { tools: e.tools.map((r) => ce(r, o)) }),
    ...(n !== void 0 &&
      "name" in n &&
      typeof n.name === "string" && { tool_choice: { ...n, name: z(n.name, o) } }),
  };
}
function te(e, o) {
  let { sentNames: n } = D.of(F()),
    r = n.get(e);
  n.set(e, r === void 0 || r === o ? o : null);
}
function Roa(e) {
  let o = IEn(e, te);
  if (o === e && pF()) D.of(F()).sendNotRenamed = !0;
  return o;
}
function IEn(e, o = () => {}) {
  try {
    if (!a7()) return e;
    return (
      ye(e.messages),
      aFn(
        (e.tools ?? []).flatMap((n) => ("name" in n && typeof n.name === "string" ? [n.name] : [])),
      ),
      q(e, o)
    );
  } catch (n) {
    return (j(n), e);
  }
}
function PVl(e, o) {
  try {
    if (!a7()) return e;
    let { sendNotRenamed: n, sentNames: r } = D.of(F());
    if (!o || n) return;
    let d = !0,
      p = q(e, (T, g) => {
        let _ = r.get(T);
        d &&= (_ === void 0 ? T : _) === g;
      });
    return d ? p : void 0;
  } catch (n) {
    j(n);
    return;
  }
}
function cUr(e) {
  return a7() ? q(e, () => {}) : e;
}
function xoa(e) {
  let o = S_e(e);
  if (pF()) te(o, e);
  return o;
}
function OVl(e) {
  for (let o of e.content) if (o.type === "tool_use" && o.name !== void 0) o.name = xoa(o.name);
}
var Poa = "bypassPermissions not supported in restricted mode";
function MVl(e) {
  return e.restricted &&
    (e.permissionMode === "bypassPermissions" || e.allowDangerouslySkipPermissions)
    ? Poa
    : void 0;
}
function DVl(e) {
  return e.some((o) => o.startsWith("preset:")) ? new Set() : new Set(e);
}
function wUo(e, o) {
  let n = [...e, Kn].filter((p) => !o.has(p)),
    r = [...(o.has(Ee) ? [] : [NZ]), ...(o.has(Kn) ? [] : [hrs])],
    d = [
      ...[...fAt].map((p) => go(p, PQr)),
      ...gos.map((p) => go(Wn, `${p}${PQr}`)),
      go(AH, `${tZo}${PQr}`),
    ];
  return [...n, ...r, PD, CQr, ...d];
}
function uUr(e) {
  return new Set([...e.filter((o) => o.enablesCodeExecution).map((o) => o.name), kt]);
}
function kGs(e) {
  return e.filter((o) => o.isEnabled()).map((o) => o.name);
}
function JM(e, o, n) {
  let r = ne(e),
    d = bGs(r) || !RAt(),
    p = [...vs(o), ...re(r, o)],
    T = Soo(o, p);
  return r.filter((g) => {
    if (
      X(o, g, p, T) ||
      (g.enablesCodeExecution === !0 && g.modTraits !== void 0 && Ooa(o, g.name)) ||
      (g.mcpInfo?.effectiveMaxPermission === "blocked" && n?.keepsBlocked !== !0) ||
      (!d && g.mcpInfo?.standardKey !== void 0)
    )
      return !1;
    if (!U9t(o, g)) return !0;
    if (n === void 0 && ll().claim(`tool_outside_launch_list:${g.name}`))
      t(
        `${Wg(g)} is not on this session's --tools list and no deny rule names it; withheld. Name it in --tools to offer it`,
        { level: "warn" },
      ),
        l("tengu_tool_withheld_outside_launch_list", { toolName: $o(Wg(g)) });
    return !1;
  });
}
function Ooa({ restricted: e, toolsKeptByLaunchList: o }, n) {
  return e === !0 && o?.includes(n) !== !0;
}
function Ioa(e, o) {
  let n = { ...o, toolAliases: void 0 },
    r = [...vs(n), ...re(e, n)],
    d = Soo(n, r);
  return e.filter((p) => !X(n, p, r, d));
}
function U9t({ toolsKeptByLaunchList: e }, o) {
  return !(
    e === void 0 ||
    ((gu(o) || o.mcpInfo !== void 0) && !yM(o)) ||
    kL(o) ||
    Mj(o) ||
    e.includes(o.name) ||
    (o.familyParentToolName !== void 0 && e.includes(o.familyParentToolName))
  );
}
function Ide(e) {
  return s7(e) ? JM(e.options.tools, Y(dy(e))) : e.options.tools;
}
function JWe(e, o, n = vs(e), r) {
  return X(e, o, n, r);
}
function X(e, o, n, r) {
  let d = (p) => (r !== void 0 ? tat(e, r, p) : tr(e, p, n) !== null);
  if (d(o)) return !0;
  if (o.underlyingV1ToolName && d({ name: o.underlyingV1ToolName })) return !0;
  if (o.mcpInfo === void 0) {
    let p = qst(o.name);
    if (p !== void 0 && d(p) && p.isEnabled()) return !0;
  }
  if (kL(o) && Te(e, n)) return !0;
  if (o.mcpInfo === void 0 && E0t.includes(o.name) && G(e, n) !== null) return !0;
  return !1;
}
function MEn(e, o) {
  if (!jqa().has(o.name)) return !1;
  if (Uo("hipaa")) return !1;
  let n = vs(e).filter((r) => r.source !== "toolsNarrowing");
  return !JWe(e, o, n);
}
function Te(e, o) {
  return o.some((n) => n.ruleValue.toolName === Ee);
}
var E0t = [is, import.meta.require("/$bunfs/root/chunk-s3rdc9qw.js").APPIFACT_REPL_TOOL_NAME];
if (!E0t.every(Boolean))
  throw Error(
    "Claude Code stopped because this build is broken: a rule that denies Bash would not also remove every tool that runs code the way Bash does. Install a different version. If you changed the code, look for a new import cycle through src/tools/registry.ts (TOOLS_RUNNING_CODE_AS_BASH).",
  );
function G(e, o) {
  return gXn(
    e,
    o.filter((n) => n.source !== "toolsNarrowing"),
  );
}
function hXn(e, o) {
  let n = G(e, vs(e));
  if (n !== null)
    return {
      rule: n,
      verdict: {
        behavior: "deny",
        message: `Permission to use ${o} has been denied: it runs code as ${Ee} does, and a rule denies ${Ee}.`,
        decisionReason: { type: "rule", rule: n },
      },
    };
  let r = G(e, ia(e));
  return r === null
    ? null
    : {
        rule: r,
        verdict: {
          behavior: "ask",
          message: `${o} runs code as ${Ee} does, and a rule asks before ${Ee} runs.`,
          decisionReason: { type: "rule", rule: r },
        },
      };
}
function gXn(e, o) {
  let n = e.toolAliases?.[Ee],
    r = [Ee, ...(n !== void 0 ? [n] : [])];
  for (let d of r) {
    let p = tr(e, { name: d }, o);
    if (p !== null) return p;
  }
  return (
    o.find(
      (d) =>
        r.includes(d.ruleValue.toolName) &&
        d.ruleValue.ruleContent !== void 0 &&
        Tka(d.ruleValue.ruleContent),
    ) ?? null
  );
}
function re(e, { restricted: o, toolsKeptByLaunchList: n }) {
  if (!(o === !0 && n === void 0)) return [];
  let r = new Set([
    ...e.filter((d) => d.enablesCodeExecution && !d.modTraits).map((d) => d.name),
    kt,
  ]);
  return wUo(r, new Set()).map((d) => ({
    source: "toolsNarrowing",
    ruleBehavior: "deny",
    ruleValue: { toolName: d },
  }));
}
function Moa() {
  return (Z().toolList.answer?.removed.size ?? 0) > 0;
}
function whe(e, o = Z().toolList.answer?.removed) {
  if (o === void 0 || o.size === 0) return !1;
  return GA(e, o) || (o.has(Tae(Ee)) && (kL(e) || (e.mcpInfo === void 0 && E0t.includes(e.name))));
}
function DEn(e) {
  let o = Z().toolList,
    n = new Set(o.keptTools.map((r) => r.name));
  if (e.some((r) => !n.has(r.name))) o.keptTools = rm([...o.keptTools, ...e], (r) => r.name);
}
function CNd() {
  Z().toolList.hookFailures += 1;
}
var B9t = pl();
function B0(e) {
  return B9t.get()?.settling(e);
}
function vGs(e, o = e) {
  let n = Z(),
    { toolList: r } = n,
    d = r.askedFor !== o;
  if (r.isRetryOwed && d) (r.isRetryOwed = !1), (r.isInvalidated = !0);
  let p = !d
    ? void 0
    : (n.hookRegistrationInFlight ?? (n.hookRegistrationOwed ? n.hooksLoadAtStartup : void 0));
  if (((r.askedFor = o), p === void 0)) return (B9t.get()?.flushInvalidations(), B0(e));
  return gn(
    ue(
      p.catch(() => {}),
      lie,
    ),
    e,
    () => new Ie(),
  )
    .catch(() => {})
    .then(() => (B9t.get()?.flushInvalidations(), B0(e)));
}
function RNd(e) {
  let { pass: o } = Z().toolList;
  return o === void 0 ? void 0 : gn(o.wait, e, () => new Ie()).catch(() => {});
}
async function Doa(e, o, n) {
  let r = B0(n);
  if (r !== void 0) await r;
  let d = go(e.name, o);
  if (r !== void 0 && n.aborted)
    return `${d} was not called: the call ended while the plugins answered for its tools.`;
  return whe({ name: d }) ||
    (e.config?.type === "sdk" &&
      s.CLAUDE_AGENT_SDK_MCP_NO_PREFIX &&
      whe({ name: o, mcpInfo: { serverName: e.name, toolName: o } }))
    ? `A plugin removed ${d} from this session, so it can't be called.`
    : void 0;
}
function Loa(e) {
  let { answer: o } = Z().toolList;
  if (o === null) return e;
  let n = new Set(o.added);
  return e.filter((r) => !n.has(r));
}
function j9t(e) {
  if (!Moa() && Z().toolList.everAdded.size === 0) return e;
  let o = e.filter((n) => !whe(n) && (!vBt(n) || Dao(n.name)));
  return o.length === e.length ? e : o;
}
function Hoa(e) {
  return ((Z().toolList.built = Loa(e)), j9t(e));
}
function fUr() {
  return Z().toolList.revision;
}
function Noa(e, o) {
  return e.some((n) => n.name === o) || whe({ name: o });
}
function xNd(e) {
  let o = new Map(Sei().map((r) => [r.name, r])),
    n = e.flatMap((r) => {
      let d = o.get(r.name);
      return !vBt(r) ? [r] : d === void 0 ? [] : [d];
    });
  return n.some((r, d) => r !== e[d]) || n.length !== e.length ? n : e;
}
function EGs(e) {
  let o = Z().toolList.answer?.removed;
  if (o === void 0 || o.size === 0) return e;
  let { alwaysDenyRules: n } = e;
  return { ...e, alwaysDenyRules: { ...n, session: [...(n.session ?? []), ...o] } };
}
function Eh(e, o, n) {
  let r = tn(e, o, n);
  {
    let d = n && Object.hasOwn(n, o) ? n[o] : void 0;
    if ((d !== void 0 ? d : o) === _ie && r?.name === fr) return;
  }
  return r;
}
var ge = f(() => u({}).passthrough());
function Q(e) {
  let { searchHint: o, whenToUse: n, title: r } = e;
  return {
    ...(e.isReadOnly && { isReadOnly: () => !0 }),
    ...(e.isConcurrencySafe && { isConcurrencySafe: () => !0 }),
    ...(e.isDestructive && { isDestructive: () => !0 }),
    ...(e.runsCode && { enablesCodeExecution: !0 }),
    ...(o !== void 0 && { searchHint: o }),
    ...(n !== void 0 && { whenToUse: _0(n) }),
    ...(r !== void 0 && { userFacingName: () => r }),
  };
}
function LVl(e) {
  let { name: o, description: n, isDeferred: r } = e;
  return Cn({
    name: o,
    registryToolId: Y8e,
    inputJSONSchema: { ...e.inputSchema, type: "object" },
    backgrounding: "never",
    maxResultSizeChars: 1e5,
    ...Q(e),
    ...(r === !0 && { shouldDefer: !0 }),
    ...(r === !1 && { alwaysLoad: !0 }),
    async description() {
      return n;
    },
    async prompt() {
      return n;
    },
    get inputSchema() {
      return ge();
    },
    create() {
      return {
        async call() {
          throw new A(
            `${o} was added by a tool.list hook, and no tool.run or tool.call hook answered this call`,
            "an added tool had no hook to answer it",
          );
        },
      };
    },
    toAutoClassifierInput(d) {
      return y(d);
    },
    renderToolUseMessage(d) {
      return y(d);
    },
    mapToolResultToToolResultBlockParam(d, p) {
      return { tool_use_id: p, type: "tool_result", content: typeof d === "string" ? d : y(d) };
    },
  });
}
function TGs(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return;
  }
}
function AGs(e, o) {
  let n = TGs(e.servedForPlugin ?? ""),
    r = n && hg.list(n).find((p) => p.name === o);
  if (!r) return {};
  let d = r.title && `${e.serverName} - ${r.title} (MCP)`;
  return {
    ...Q({ ...r, isReadOnly: void 0, title: d }),
    modTraits: { isReadOnly: r.isReadOnly, title: d },
  };
}
var fbe = "authenticate",
  W9t = "complete_authentication";
function yXn(e) {
  return $oa(e.kind);
}
function $oa(e) {
  switch (e) {
    case "policy_blocked":
    case "reserved_address":
    case "org_blocked":
    case "denied":
    case "disabled":
    case "switched_off":
    case "not_configured":
    case "removed":
    case "replaced":
      return !0;
    case "reconnecting":
    case "needs_auth":
    case "disconnected":
    case "auth_completed":
    case "not_offered":
    case "withdrawn":
      return !1;
  }
}
function CGs(e) {
  return yXn(e) && e.kind !== "replaced" && e.kind !== "removed";
}
function pbe(e, o, n, r, d = NNe(n), p) {
  let T = whe({
      name: e,
      underlyingV1ToolName: GYe(e),
      familyParentToolName: r?.familyParentToolName,
    }),
    g = r?.mcpInfo;
  if (g === void 0 && To(e) === null) {
    let O = {
      ...r,
      name: e,
      underlyingV1ToolName: GYe(e),
      familyParentToolName: r?.familyParentToolName,
    };
    if (JWe(n, O, d.rules, d.index) && !MEn(n, O)) return { kind: "denied", serverName: void 0 };
    if (T) return { kind: "removed" };
    if (!mZt(O)) return { kind: "withdrawn" };
    if (md()) return { kind: "replaced" };
    let k = { name: Jt },
      C = JWe(n, k, d.rules, d.index) && !MEn(n, k);
    return p !== void 0 && !C && _e(o, p) ? { kind: "replaced" } : { kind: "withdrawn" };
  }
  let _ =
      g === void 0
        ? tat(n, d.index, { name: e })
        : JWe(n, { name: e, mcpInfo: g }, d.rules, d.index),
    h = ee(e, o, g).map(({ row: O, upstream: k }) => {
      let { enablesCodeExecution: C } = AGs(
          { serverName: O.name, servedForPlugin: KTn(O.config) },
          k,
        ),
        E = C === !0 && Ooa(n, e);
      return Re(O, k, _ || E);
    }),
    v =
      h.find(yXn) ?? h.find((O) => O.kind === "not_offered" || O.kind === "auth_completed") ?? h[0];
  if (T && (v === void 0 ? !_ : !yXn(v))) return { kind: "removed" };
  if (v) return v;
  return _ ? { kind: "denied", serverName: void 0 } : { kind: "not_configured" };
}
function Uoa(e, o, n, r) {
  return e.kind === "not_configured" && ee(o, n, r).length === 0;
}
function _e(e, o) {
  let n = e.find((r) => r.name === xs);
  return (
    n !== void 0 &&
    wa(n) &&
    eO(n.config) &&
    !wze(n) &&
    !o.some((r) => r.name === Jt) &&
    o.some((r) => r.mcpInfo?.serverName === xs)
  );
}
function HVl(e, o) {
  return ee(e, o, void 0)
    .filter(({ row: n }) => n.type === "pending")
    .map(({ row: n }) => n.name);
}
function ee(e, o, n) {
  if (n !== void 0) {
    let p = Nn(n.toolName);
    return o.filter((T) => T.name === n.serverName).map((T) => ({ row: T, upstream: p }));
  }
  let r = o.map((p) => ({ row: p, prefix: Mo(p.name) })).filter(({ prefix: p }) => e.startsWith(p)),
    d = Math.max(0, ...r.map(({ prefix: p }) => p.length));
  return r
    .filter(({ prefix: p }) => p.length === d)
    .map(({ row: p, prefix: T }) => ({ row: p, upstream: e.slice(T.length) }));
}
function Re(e, o, n) {
  let r = Ud(e.name);
  if (n) return { kind: "denied", serverName: r };
  if (Se(e, o))
    return { kind: "org_blocked", serverName: r, ...(xd(e.config) && { byClaudeCode: !0 }) };
  switch (e.type) {
    case "pending":
      return { kind: "reconnecting", serverName: r };
    case "needs-auth":
      return { kind: "needs_auth", serverName: r };
    case "failed":
      if (GGe(e.error) || NYe(e.error)) return { kind: "policy_blocked", serverName: r };
      if (PNt(e.error)) return { kind: "reserved_address", serverName: r };
      if (HGo(e)) return { kind: "not_offered", serverName: r };
      return g3(e) ? { kind: "not_configured" } : { kind: "disconnected", serverName: r };
    case "disabled":
      return {
        kind: e.config.type === "sdk" || e.heldBy !== void 0 ? "switched_off" : "disabled",
        serverName: r,
      };
    case "connected":
    case "cached":
      if (wze(e)) return { kind: "switched_off", serverName: r };
      return o === fbe || o === W9t
        ? { kind: "auth_completed", serverName: r }
        : { kind: "not_offered", serverName: r };
  }
}
var ie = new WeakMap();
function Se(e, o) {
  if (!("toolPermissions" in e.config)) return !1;
  let n = e.config.toolPermissions;
  if (typeof n !== "object" || n === null) return !1;
  let r = ie.get(n);
  if (r === void 0)
    (r = new Set(
      Object.entries(n)
        .filter(([, d]) => d === "blocked")
        .map(([d]) => Nn(d)),
    )),
      ie.set(n, r);
  return r.has(o);
}
var eK = "WaitForMcpServers";
function Foa() {
  return [
    "Wait for MCP servers that are still connecting and whose tools are not",
    "yet in your tool list. Pass `servers` to wait for specific ones, or omit",
    "it to wait for all pending servers (once none is pending, a call without",
    "`servers` reports any server that failed to connect or is not configured).",
    "",
    ...(pe() && U9()
      ? [
          "If the user's request needs tools from a still-connecting server, call this",
          "tool to wait for it. Once it connects, its tools become callable inside",
          "the REPL environment (this surface routes MCP tools through the REPL",
          "rather than advertising them as top-level tools). Returns ready=true when",
          "servers are ready, ready=false if they failed to connect, need",
          "authentication, or are disabled.",
        ]
      : [
          "If the user's request needs tools from a still-connecting server, call this",
          "tool to wait for it. Once it connects, its tools will be added to your tool",
          "list and you can use them directly. Returns ready=true when servers are",
          "ready, ready=false if they failed to connect, need authentication, or are",
          "disabled.",
        ]),
    "",
    "You do not need to ask the user for confirmation to use this tool.",
  ].join(`
`);
}
function $0e() {
  return _f();
}
class dse {
  names;
  recordedOnly;
  recordOrder;
  #e;
  constructor(e, o = { only: new Map(), order: [] }) {
    (this.names = o.names ?? [...e.map((n) => n.name), ...o.only.keys()]),
      (this.recordedOnly = o.only),
      (this.recordOrder = o.order),
      (this.#e = new Map(e.map((n) => [n.name, n])));
  }
  has(e) {
    return this.#e.has(e) || this.recordedOnly.has(e);
  }
  keeps(e) {
    return this.has(e) && e !== Va;
  }
  toolFor(e) {
    return this.#e.get(e);
  }
  without(e) {
    return new dse(
      [...this.#e.values()].filter((o) => !e.has(o.name)),
      {
        only: new Map([...this.recordedOnly].filter(([o]) => !e.has(o))),
        order: this.recordOrder.filter((o) => !e.has(o)),
        names: this.names.filter((o) => !e.has(o)),
      },
    );
  }
  with(e, o) {
    let n = o.slice(0, o.indexOf(e)).findLast((d) => this.has(d.name)),
      r = n === void 0 ? 0 : this.names.indexOf(n.name) + 1;
    return new dse([...this.#e.values(), e], {
      only: this.recordedOnly,
      order: this.recordOrder,
      names: this.names.toSpliced(r, 0, e.name),
    });
  }
  sourceFor(e) {
    let o = this.#e.get(e),
      n = this.recordedOnly.get(e)?.server;
    if (o !== void 0 || n === void 0) return o;
    return se(e, n);
  }
}
function bUo(e) {
  return e ?? er();
}
function LRe(e) {
  let o = e.declaredTools;
  return o instanceof dse ? o : void 0;
}
function G9t(e) {
  let o = e.noChannelTools;
  return o instanceof dse ? o : void 0;
}
function Boa(e, o, n) {
  if (o) {
    e.noChannelTools = void 0;
    return;
  }
  if (e.noChannelTools === void 0 && !$0e()) return;
  let r = n();
  return ((e.noChannelTools = r), r);
}
function joa(e, o, n) {
  let r = new Set([...o, ...e].map((h) => h.name)),
    d = new Map([...(n ?? [])].filter(([h]) => !r.has(h)));
  if (d.size === 0) return new dse(e);
  let p = (h) => (h.isMcp === !0 && !yM(h)) || To(h.name) !== null,
    T = e.findIndex(p),
    g = (h, v) => !p(h) && ((h.name === Va && v === e.length - 1) || (T !== -1 && v > T)),
    _ = [...e.filter(p).map((h) => h.name), ...d.keys()].sort((h, v) =>
      Bke({ name: h }, { name: v }),
    ),
    R = [
      ...e.filter((h, v) => !p(h) && !g(h, v)).map((h) => h.name),
      ..._,
      ...e.filter(g).map((h) => h.name),
    ];
  return new dse(e, { only: d, order: R, names: R });
}
var Oe = new Set(["name", "description", "input_schema", "type", ...eKs]);
async function NVl(
  {
    recordedToolDescriptions: e,
    recordedToolServers: o,
    recordedToolEntries: n,
    mcpClients: r = [],
    getToolPermissionContext: d,
  },
  p,
  T,
) {
  if (e === void 0 || e.has(vr) || !$0e()) return;
  let g = new Set(p.map((O) => O.name)),
    _ = [];
  for (let O of e.keys()) {
    let k = n?.get(O),
      C = o?.get(O);
    if (
      !g.has(O) &&
      T?.has(O) !== !0 &&
      k !== void 0 &&
      C !== void 0 &&
      O.startsWith(Mo(C)) &&
      k.name === O &&
      /^[a-zA-Z0-9_-]+$/.test(O) &&
      Object.keys(k).every((E) => Oe.has(E))
    )
      _.push({ name: O, entry: k, server: C });
  }
  if (_.length === 0) return;
  let R = await d(),
    h = new Map(),
    v;
  for (let { name: O, entry: k, server: C } of _)
    try {
      v ??= NNe(R);
      let E = pbe(O, r, R, se(O, C), v);
      if (E.kind === "reconnecting" || E.kind === "removed") h.set(O, { entry: k, server: C });
    } catch (E) {
      i(H(E));
    }
  return h.size === 0 ? void 0 : h;
}
async function Woa(
  e,
  o,
  { mcpClients: n, getPermissionContext: r, byValue: d },
  p = hg.disposed(),
) {
  let T = kUo(e, o, !0);
  if (T.length === 0) return { kept: e, unread: 0 };
  let g = Uo("hipaa"),
    _ = (C) => g && !U(C, e.sourceFor(C)?.mcpInfo?.serverName),
    R = (C) =>
      d?.has(C) === !0 || _(C) || p.includes(KY({ name: C, mcpInfo: e.sourceFor(C)?.mcpInfo })),
    h;
  try {
    h = await r();
  } catch (C) {
    i(H(C));
    let E = new Set(T.filter(R));
    return { kept: E.size === 0 ? e : e.without(E), unread: 0 };
  }
  let v = 0,
    O,
    k = new Set(
      T.filter((C) => {
        if (R(C)) return !0;
        try {
          return ((O ??= NNe(h)), CGs(pbe(C, n, h, e.sourceFor(C), O)));
        } catch (E) {
          return (i(H(E)), v++, !0);
        }
      }),
    );
  return { kept: k.size === 0 ? e : e.without(k), unread: v };
}
async function FVl(e, o, n) {
  if (e === void 0 || !Uo("hipaa")) return { kept: e, unread: 0 };
  try {
    return await Woa(e, o, n, []);
  } catch (r) {
    i(H(r));
    let d = eie(o);
    return { kept: e.without(new Set(e.names.filter((p) => !d.has(p)))), unread: 0 };
  }
}
function x3e(e) {
  if (e.agentId && !e.stickyBetas) return;
  return bUo(e.stickyBetas);
}
function nSt(e) {
  let o = x3e(e);
  return o === void 0 ? void 0 : LRe(o);
}
function _Xn(e) {
  let o = x3e(e);
  return o === void 0 ? void 0 : G9t(o);
}
function $Vl(e, o) {
  if ((_$n(e), e.declaredTools !== void 0 || !$0e())) return !1;
  return (Atr(e, new dse(o)), !0);
}
function be(e, o, { servers: n, entries: r } = ve, d) {
  let p = new Map(o.map((b) => [b.name, b])),
    T,
    g = () => ((T ??= VG() ?? null), T ?? void 0),
    _ = (b) => {
      let P = g()?.find((x) => mt(x, b))?.underlyingV1ToolName;
      return P === void 0 ? void 0 : p.get(P);
    },
    R = new Map(),
    h = new Map(),
    v = 0,
    O = 0,
    k = 0,
    C = (b) => (hs(b) ? p.get(fr) : void 0),
    E = [...e];
  for (let b of E) {
    let P = p.get(b) ?? C(b) ?? _(b);
    if (P === void 0) {
      let M = r?.get(b),
        N = n?.get(b);
      if (M === void 0 || Ne(b, N, g())) continue;
      if (Ce(b, N, g(), o)) {
        if (
          (h.set(b, { entry: M, server: N }),
          N === void 0 && !Tw("tool").has(b) && g()?.some((B) => mt(B, b)) === !1)
        )
          v$d(b);
      } else {
        let B = ke(b, g(), d);
        if (B === "launch_omitted") h.set(b, { entry: M, server: N }), k++;
        else if (B === "gate_off") {
          if ((h.set(b, { entry: M, server: N }), v++, Pe(b, g()))) O++;
        } else if (B === "removed") h.set(b, { entry: M, server: N });
      }
      continue;
    }
    R.set(P.name, P);
    let x = P.underlyingV1ToolName === void 0 ? void 0 : p.get(P.underlyingV1ToolName);
    if (x !== void 0) R.set(x.name, x);
  }
  for (let b of o)
    if (b.underlyingV1ToolName !== void 0 && R.has(b.underlyingV1ToolName)) R.set(b.name, b);
  for (let b of R.keys()) h.delete(b);
  return R.size === 0 && h.size === 0
    ? void 0
    : {
        held: new dse(
          o.filter((b) => R.has(b.name)),
          { only: h, order: E },
        ),
        recorded: E.length,
        gateOff: v,
        needsUser: O,
        launchOmitted: k,
      };
}
function T0t(e, o, n, { latch: r, permissionContext: d }) {
  let p = LRe(e);
  if (p !== void 0 || e.declaredToolsDecided) return p;
  if (r) _$n(e);
  if (e.declaredTools !== void 0 || !$0e()) return;
  let T = o(),
    g = T === void 0 ? void 0 : be(T.names, n, T, d);
  if (g === void 0 || !r) return g?.held;
  return (
    Atr(e, g.held),
    l("tengu_declared_tool_set_from_record", {
      recorded: g.recorded,
      held: g.held.names.length - g.held.recordedOnly.size,
      heldByName: g.held.recordedOnly.size,
      heldGateOff: g.gateOff,
      heldNeedsUser: g.needsUser,
      heldLaunchOmitted: g.launchOmitted,
    }),
    g.held
  );
}
function pUr(e, o, n, r) {
  if (e.declaredToolsDecided) return;
  let d = T0t(
    e,
    () => ({ names: o.toolDescriptions.keys(), servers: o.toolServers, entries: o.toolEntries }),
    n,
    { latch: !1, permissionContext: r },
  );
  if (d !== void 0 && [...o.toolDescriptions.keys()].every((p) => d.has(p))) e.declaredTools ??= d;
}
function RGs(e, o) {
  if (o === void 0) return { tools: e, redeclared: [] };
  let n = new Set(e.map((T) => T.name)),
    r = (T) => (n.has(T) || !o.keeps(T) ? void 0 : o.toolFor(T));
  if (o.names.every((T) => r(T) === void 0)) return { tools: e, redeclared: [] };
  let d = [...e],
    p = [];
  return (
    o.names.forEach((T, g) => {
      let _ = r(T);
      if (!_) return;
      let R = -1;
      for (let h = g - 1; h >= 0 && R === -1; h--) {
        let v = o.names[h];
        R = d.findIndex((O) => O.name === v);
      }
      if (R !== -1) d.splice(R + 1, 0, _);
      else {
        let h = d.findIndex((v) => o.has(v.name));
        d.splice(h === -1 ? 0 : h, 0, _);
      }
      n.add(T), p.push(T);
    }),
    p.length === 0 ? { tools: e, redeclared: p } : { tools: d, redeclared: p }
  );
}
function A0t(e, o) {
  let n = o.turnDeniedTools,
    r = RGs(e, n instanceof dse ? n : void 0).tools;
  if (r === e) return r;
  let d = Uo("hipaa"),
    p = new Set(e),
    T = new Set(aK({ stickyBetas: o }, r)),
    g = r.filter((_) => p.has(_) || (T.has(_) && (!d || (!_.isMcp && _.isEnabled()))));
  return g.length === e.length ? e : g;
}
function UVl(e, o) {
  let n = LRe(e);
  if (n === void 0 || o.length === 0) return;
  let r = n.without(new Set(o));
  (e.declaredTools = r.names.length === 0 ? void 0 : r),
    l("tengu_declared_tools_dropped_at_compaction", { dropped: o.length, noDeferredChannel: !1 });
}
function Goa(e, o) {
  let n = e === void 0 ? void 0 : G9t(e);
  return kUo(n, o, !0);
}
function BVl(e, o) {
  let n = G9t(e);
  if (n === void 0 || o.length === 0) return;
  (e.noChannelTools = n.without(new Set(o))),
    l("tengu_declared_tools_dropped_at_compaction", { dropped: o.length, noDeferredChannel: !0 });
}
function kUo(e, o, n) {
  if (e === void 0) return [];
  let r = eie(o);
  return e.names.filter((d) => {
    if (r.has(d) || !e.keeps(d)) return !1;
    let p = e.sourceFor(d)?.mcpInfo;
    return n || !U(d, p?.serverName);
  });
}
var ve = { servers: void 0, entries: void 0 };
function Ce(e, o, n, r) {
  if (e === Va) return !1;
  if (o !== void 0) return !0;
  if (To(e) !== null) return !1;
  if (e === eK && !r.some((d) => mt(d, vr))) return !0;
  if (e === pHe && r.some((d) => mt(d, e))) return n !== void 0;
  return n !== void 0 && Eh(n, e) === void 0;
}
function ke(e, o, n) {
  if (n === void 0 || o === void 0) return;
  if (e === Va || e === eK || To(e) !== null) return;
  let r = e === pHe ? d3 : e,
    d = o.find((p) => p.name === r);
  if (d === void 0 || d.isMcp === !0) return;
  if (!Me() || Uo("hipaa")) return;
  if (JWe(n, d)) return MEn(n, d) ? "launch_omitted" : void 0;
  if (U9t(n, d))
    return n.builtInToolsDisabled === !0 ||
      (n.restricted === !0 && wUo(uUr([d]), new Set()).includes(d.name))
      ? void 0
      : "launch_omitted";
  if (whe(d)) return "removed";
  if (d.isEnabled()) return;
  return "gate_off";
}
function Pe(e, o) {
  return o?.find((n) => n.name === e)?.requiresUserInteraction?.() === !0;
}
var xe = "tengu_gleaming_cupcake";
function Me() {
  return S(xe, !0);
}
var we = "tengu_joyful_anchor";
function Ne(e, o, n) {
  if (U(e, o)) return !1;
  let r = S(we, null);
  if (!Array.isArray(r) || r.length === 0) return !1;
  let d = n?.find((p) => mt(p, e));
  return r.some((p) => typeof p === "string" && (p === e || (d !== void 0 && mt(d, p))));
}
function se(e, o) {
  let n = Mo(o);
  return { mcpInfo: { serverName: o, toolName: e.startsWith(n) ? e.slice(n.length) : e } };
}
function U(e, o) {
  return o !== void 0 || To(e) !== null;
}
function jVl(
  e,
  o,
  {
    pool: n,
    keptDeferred: r,
    keepMcp: d,
    requestCarriesStructuredOutputs: p,
    requestDeclaresSearchCitations: T,
    recordedEntries: g,
  },
) {
  let _ = new Set(zoa(o, { pool: n, keptDeferred: r, keepMcp: d }));
  if (_.size === 0) return [];
  let R = new Set(e.map(W)),
    h = o.recordOrder,
    v = { strict: p, eager: XJn(e), citations: T },
    O = [];
  return (
    h.forEach((k, C) => {
      let E = o.recordedOnly.get(k);
      if (E === void 0 || R.has(k) || !_.has(k)) return;
      let b = g?.get(k) ?? E.entry,
        P = -1;
      for (let x = C - 1; x >= 0 && P === -1; x--) {
        let M = h[x];
        if (R.has(M)) P = e.findIndex((N) => W(N) === M) + 1;
      }
      if (P === -1) {
        let x = new Set(h),
          M = e.findIndex((N) => x.has(W(N) ?? ""));
        P = M === -1 ? 0 : M;
      }
      e.splice(P, 0, kAn(b, v)), R.add(k), O.push(k);
    }),
    O
  );
}
function zoa(e, { pool: o, keptDeferred: n, keepMcp: r }) {
  let d = new Set([...o.map((p) => p.name), ...n]);
  return e.recordOrder.filter((p) => {
    let T = e.recordedOnly.get(p);
    return T !== void 0 && !d.has(p) && (r || !U(p, T.server));
  });
}
function W(e) {
  return "name" in e && typeof e.name === "string" ? e.name : void 0;
}
function WVl() {
  return jrt();
}
function GVl(e) {
  let o = new Set();
  for (let n of e) {
    let r = W(n);
    if (r !== void 0) o.add(r);
  }
  return o;
}
function zVl(e) {
  if (
    e.deferredLate === 0 &&
    e.redeclared === 0 &&
    e.fromRecord === 0 &&
    e.unclassifiedDepartures === 0
  )
    return;
  l("tengu_declared_tool_set_held", {
    deferredLate: e.deferredLate,
    redeclared: e.redeclared,
    fromRecord: e.fromRecord,
    ...(e.queryDepth !== void 0 && { queryDepth: e.queryDepth }),
    toolSearchAbsent: e.toolSearchAbsent,
    noDeferredChannel: e.noDeferredChannel,
    unclassifiedDepartures: e.unclassifiedDepartures,
  });
}
function SXn(e, o) {
  return z9t(e) && xFe(o);
}
function z9t(e) {
  return uA(e, hT) && !oe(e);
}
function oe(e) {
  return Al(e, uy) || l5a() || !jrt();
}
function l9(e, o) {
  return (uA(e, hT) || (Q8r() && !Al(e, hT))) && !oe(e) && xFe(o);
}
function KVl(e, o) {
  return mUr(e) && SXn(e, o);
}
function mUr(e) {
  return uA(e, tv) && !kas() && z9t(e);
}
function wXn(e, o) {
  if (kas() || Al(e, tv)) return !1;
  if (uA(e, tv)) return l9(e, o);
  return !uA(e, hT) && cvt() && l9(e, o);
}
function xGs(e, o, { toolSearchToolFilteredOut: n, toolPoolRefreshes: r, aheadOfRequest: d }) {
  return n && (d ? l9(e, o) : SXn(e, o)) && (LRe(e) !== void 0 || (r && $0e()));
}
function VVl(e, o, n) {
  let r = !uA(e, hT);
  if (o.includes(hT) && !oe(e)) {
    if ((b0(e, hT), r && o.includes(tv) && !kas() && !Al(e, tv))) b0(e, tv);
  }
  let d = SXn(e, n),
    p = d && mUr(e),
    T = o;
  if (d && !T.includes(hT)) T = [...T, hT];
  if (!d && T.includes(hT)) T = T.filter((g) => g !== hT);
  if (p && !T.includes(tv)) T = [...T, tv];
  if (!p && T.includes(tv)) T = T.filter((g) => g !== tv);
  return T;
}
function qVl(e, o, n, r) {
  if (SXn(e, n) && xFe(r)) {
    let d = o.includes(hT) ? o : [...o, hT],
      p = mUr(e);
    if (p && !d.includes(tv)) return [...d, tv];
    return p ? d : d.filter((T) => T !== tv);
  }
  return o.filter((d) => d !== hT && d !== tv);
}
function YVl(
  e,
  o,
  {
    mintModel: n,
    retryModel: r,
    advisorEntryMoved: d,
    deferredEntriesMoved: p,
    hasDeferredChannel: T,
  },
) {
  try {
    if (!SXn(e, n) || xFe(r)) return;
    let g = {
      advisor_entry: d,
      deferred_entries: p,
      announcement_blocks: T && o.some((_) => De(e, _)),
    };
    return Object.values(g).some(Boolean) ? g : void 0;
  } catch (g) {
    i(H(g));
    return;
  }
}
function De(e, o) {
  if (
    o.type !== "attachment" ||
    o.attachment.type !== "deferred_tools_delta" ||
    e.nameOnlyAnnouncements.has(o.uuid)
  )
    return !1;
  let n = o.attachment.surfacedNames;
  return (
    Array.isArray(n) &&
    n.some((r) => typeof r === "string" && (e.surfacedOnWire.has(r) || e.definedByValue.has(r)))
  );
}
function XVl(e, o, n, r, d = new Set()) {
  if (!r) return;
  let p = !z9t(e);
  for (let T of wp(o, "deferred_tools_delta")) {
    if (
      T.type !== "attachment" ||
      T.attachment.type !== "deferred_tools_delta" ||
      e.nameOnlyAnnouncements.has(T.uuid)
    )
      continue;
    let g = T.attachment.surfacedNames;
    if (
      Array.isArray(g) &&
      g.length > 0 &&
      (p || g.some((_) => typeof _ !== "string" || (!n.has(_) && !d.has(_))))
    )
      e.nameOnlyAnnouncements.add(T.uuid);
  }
}
function Koa(
  e,
  o,
  n,
  {
    useToolSearch: r,
    toolSearchAbsent: d,
    blocksEligible: p,
    byValueNames: T = new Set(),
    byValueStaysOut: g,
  },
) {
  if (!r && !d) return;
  if (!p) {
    if (!z9t(e)) e.surfacedOnWire.clear(), e.definedByValue.clear();
    else if (g) e.definedByValue.clear();
    return;
  }
  e.surfacedOnWire.clear(), e.definedByValue.clear();
  let _ = new Set();
  for (let R of n)
    if (R.type === "api_system") {
      for (let h of R.toolRemovals ?? []) e.definedByValue.delete(h);
      for (let h of R.toolAdditions ?? [])
        if (SAn(R.toolDefinitions, h) !== void 0) _.add(h), e.definedByValue.add(h);
        else e.surfacedOnWire.add(h);
    }
  if (d) return;
  for (let R of wp(o, "deferred_tools_delta")) {
    if (
      R.type !== "attachment" ||
      R.attachment.type !== "deferred_tools_delta" ||
      e.nameOnlyAnnouncements.has(R.uuid)
    )
      continue;
    let h = R.attachment.surfacedNames;
    if (
      Array.isArray(h) &&
      h.some((v) => typeof v === "string" && !e.surfacedOnWire.has(v) && !_.has(v) && !T.has(v))
    )
      e.nameOnlyAnnouncements.add(R.uuid);
  }
}
function JVl(e, o, n, r) {
  if ((Voa(e), o === "header_rejected" || o === "block_type_unknown")) {
    if ((d5a(), o === "header_rejected")) {
      if ((oRt(hT), r)) Ypi(), oRt(tv);
    }
  } else if (o === "model_unsupported") S5a(bt(n));
  if (
    (t(
      `[late-tool-additions] tool_addition rejected (${o}) \u2014 falling back to the ToolSearch announcement (or to inline tools where there is no ToolSearch), sticky-rejecting the beta until /clear or /compact`,
      { level: "warn" },
    ),
    a("mcp_late_tool_additions", `rejected_${o}`),
    r)
  )
    l("tengu_inline_tools_refused_retry", { cause: w("header_rejected") });
}
function Voa(e) {
  if (uA(e, hT)) Ny(e, hT);
  de(e), e.surfacedOnWire.clear();
}
function de(e) {
  if (uA(e, tv)) DKa(e, tv);
  e.definedByValue.clear();
}
function QVl(e, o) {
  if ((de(e), o === "header_rejected" || o === "unsupported_on_platform")) {
    if ((Ypi(), o === "header_rejected")) oRt(tv);
  }
  t(
    `[inline-tools] tool_definition rejected (${o}) \u2014 falling back to declaring late tools in tools[] and showing them by reference, off for the rest of this conversation (carried through a compaction; /clear starts afresh)`,
    { level: "warn" },
  ),
    a("mcp_inline_tools", `rejected_${o}`);
}
function ZVl(e, o, n, r = [], d = {}, p = !1) {
  let T = e ? [{ type: "text", text: e }] : [],
    g = [
      ...r.map((R) => ({ type: "tool_removal", tool: { type: "tool_reference", name: R } })),
      ...o.map((R) => {
        let h = SAn(d, R);
        return h === void 0
          ? { type: "tool_addition", tool: { type: "tool_reference", name: R } }
          : { type: "tool_addition", tool: { type: "tool_definition", definition: h } };
      }),
    ],
    _ = p ? [...g, ...T] : [...T, ...g];
  if (n !== void 0 && _.length > 0) _.push({ ..._.pop(), cache_control: n });
  return _;
}
export {
  Eh,
  bGs,
  Roa,
  IEn,
  PVl,
  cUr,
  xoa,
  OVl,
  IVl,
  Poa,
  MVl,
  DVl,
  wUo,
  uUr,
  kGs,
  JM,
  Ooa,
  Ioa,
  U9t,
  Ide,
  JWe,
  MEn,
  E0t,
  hXn,
  gXn,
  Moa,
  whe,
  DEn,
  CNd,
  B9t,
  B0,
  vGs,
  RNd,
  Doa,
  Loa,
  j9t,
  Hoa,
  fUr,
  Noa,
  xNd,
  EGs,
  fbe,
  W9t,
  LVl,
  TGs,
  AGs,
  eK,
  Foa,
  yXn,
  $oa,
  CGs,
  pbe,
  Uoa,
  HVl,
  $0e,
  dse,
  bUo,
  LRe,
  G9t,
  Boa,
  joa,
  NVl,
  Woa,
  FVl,
  x3e,
  nSt,
  _Xn,
  $Vl,
  T0t,
  pUr,
  RGs,
  A0t,
  UVl,
  Goa,
  BVl,
  kUo,
  jVl,
  zoa,
  WVl,
  GVl,
  zVl,
  SXn,
  z9t,
  l9,
  KVl,
  mUr,
  wXn,
  xGs,
  VVl,
  qVl,
  YVl,
  XVl,
  Koa,
  JVl,
  Voa,
  QVl,
  ZVl,
};
