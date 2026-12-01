// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  Vt,
  I2e,
  ri,
  Sg,
  EPa,
  BFe,
  ED,
  YN,
  FL,
  Hnn,
  RPa,
  Ve,
  _e,
  sr,
  vo,
  Zt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { F, lr, KD, OUe, ye, gR, mP, z_e, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Gz, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { L6 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { i0, rs, Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { T6, OW, em, AZo, Zg, Rs, Zr, Pw, Rr, Ft, of } from "/$bunfs/root/chunk-km97xqf9.js";
import { c0, dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { cae, $v, HS, Um, ge, pEe, ld } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { xB } from "/$bunfs/root/chunk-tn1atrfe.js";
import { Yke, P4o } from "/$bunfs/root/chunk-88t0xg7c.js";
import { zA } from "/$bunfs/root/chunk-nctk1ycw.js";
import { M$t, zen } from "/$bunfs/root/chunk-gtkb116k.js";
import { zdd } from "/$bunfs/root/chunk-jwycx97d.js";
import { mro, cE, FOn, Kdd } from "/$bunfs/root/chunk-wg26yxyc.js";
import { IS } from "/$bunfs/root/chunk-48jftcjh.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { aU, PEe } from "/$bunfs/root/chunk-ypspyge0.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var OL = "LSP",
  IEa = `Interact with Language Server Protocol (LSP) servers to get code intelligence features.

Supported operations:
- goToDefinition: Find where a symbol is defined
- findReferences: Find all references to a symbol
- hover: Get hover information (documentation, type info) for a symbol
- documentSymbol: Get all symbols (functions, classes, variables) in a document
- workspaceSymbol: Search for symbols matching a query across the entire workspace
- goToImplementation: Find implementations of an interface or abstract method
- prepareCallHierarchy: Get call hierarchy item at a position (functions/methods)
- incomingCalls: Find all functions/methods that call the function at a position
- outgoingCalls: Find all functions/methods called by the function at a position${""}

All operations require:
- filePath: The file to operate on
- line: The line number (1-based, as shown in editors)
- character: The character offset (1-based, as shown in editors)

The workspaceSymbol operation also takes:
- query: The symbol name or partial name to search for. Always provide it \u2014 most language servers return no results for an empty query.${""}

Note: LSP servers must be configured for the file type. If no server is available, an error will be returned.`;
var P = new Set([xe, st, Bt, si, sr, vo, OL, nl]),
  k = new Set([st, Bt, si]);
function Wdd(e) {
  return k.has(e);
}
function Hen(e, r) {
  return `${k.has(r) ? `lets ${r} run without asking only in the working directories` : `adds nothing to ${r}'s default, which already runs without asking in the working directories`}. "${r}" alone allows every path. Older versions of Claude Code treat "${e}" as "${r}", and this version will too if Anthropic turns this change off.`;
}
function Nj(e) {
  return e.ruleContent === "*" && P.has(e.toolName) && u3r();
}
function u3r() {
  return Vt("bot_protected_tengu_amber_plover", !0);
}
function Nh(e, r) {
  if (r === "allow") {
    let o = MEa(e);
    if (o !== void 0 && u3r()) return { toolName: o, ruleContent: "*" };
  }
  return dr(e);
}
function MEa(e) {
  if (typeof e !== "string" || !(e.endsWith("(*)") || e.endsWith("()"))) return;
  let r = c0(e);
  return r.kind === "call" && (r.rawContent === "*" || r.rawContent === "") && P.has(r.toolName)
    ? r.toolName
    : void 0;
}
function qke(e) {
  return An(dr(e));
}
function f3r(e) {
  if (e.source === "plugin") return e.pluginInfo?.repository;
  return e.source === "bundled" ? zdd(e.hooks) : void 0;
}
var I = "bot_protected_tengu_woolly_ripple";
function T() {
  return X(I, { safe: !0 });
}
function h(e, r) {
  let o = Object(e);
  return [...OW].some((n) => {
    let a = o[n];
    return (
      Array.isArray(a) &&
      a.some((u) => u?.hooks?.some((c) => c.type === "mcp_tool" && c.server === r))
    );
  });
}
function Gdd(e, r, o) {
  if (!T()) return new Set();
  let n = new Map(r.map((u) => [u.source, u.hooksConfig])),
    { pluginServersNamedByGuards: a } = lt();
  return new Set(
    Object.entries(e)
      .filter(
        ([u, c]) =>
          "command" in c &&
          [n.get(c.pluginSource ?? ""), ...o, ...(a.has(u) ? P4o() : [])].some((d) => h(d, u)),
      )
      .map(([u]) => u),
  );
}
function p3r(e) {
  let r = lt();
  for (let { name: o, duplicateOf: n } of e) r.pluginServersLeftOut.set(o, n);
}
function R7s(e, r) {
  let { pluginServersLeftOut: o, hooksOfListedPlugins: n } = lt();
  if (o.size === 0 || !T()) return !1;
  let a = [...o].find(([d]) => h(e, d) || h(n.get(r ?? ""), d));
  if (a === void 0) return !1;
  let [u, c] = a;
  return (
    t(
      `Not applying the allowed-tools or permission mode of ${r === void 0 ? "a skill or agent" : `plugin ${r}`} until Claude Code exits: a hook there calls MCP server "${u}", which was left out as a duplicate of "${c}", so the hook may not run. Remove "${c}", or ask whoever provides it to, then restart.`,
    ),
    !0
  );
}
var C = "bot_protected_tengu_luminous_canyon";
function k4o() {
  return X(C, { safe: !0 });
}
var uro = (e) => aU(e) || PEe(e, zA());
function Nen(e, r) {
  if (R7s(e, r)) return !0;
  if (Z().hooksLoad?.load.enabled.some((a) => a.source === r && a.entryGuardNotLoaded) && k4o())
    return !0;
  if (!mro() || !T6(e)) return !1;
  try {
    if (Yke()) return !0;
  } catch (a) {
    return (i(a), !0);
  }
  if (!cE()) return !1;
  let n = !0;
  try {
    n = r === void 0 || !uro(r);
  } catch (a) {
    i(a);
  }
  if (n) FOn();
  return n;
}
function tf(e = ge) {
  return e("policySettings")?.allowManagedPermissionRulesOnly === !0;
}
function A4() {
  return !tf();
}
function x(e, r, o = !1) {
  return v4o(e, r, o) === void 0;
}
function v4o(e, r, o = !1) {
  if (tf()) {
    if (!(e === "plugin" ? D(r) : xB(e))) return "managed_rules_only";
  }
  if (cae(e)) return "untrusted_folder";
  return IS() && !o && m(e, r) ? "personal_config" : void 0;
}
function m(e, r) {
  if (e === void 0 || e === "userSettings") return !0;
  if (e !== "plugin") return !1;
  let o = r?.marketplaceSource;
  if (o?.source === "claudeai" && o.scope !== "org" && o.scope !== "default") return !0;
  let n = r?.id;
  if (n === void 0) return !0;
  switch (Pw(n) ?? Rr(n)) {
    case Rs:
      return r?.officiallyAttested !== !0;
    case em:
      return Ft(n) === AZo;
    default:
      return !1;
  }
}
function D(e) {
  let r = e?.id;
  if (r === void 0) return !1;
  let o = Pw(r) ?? Rr(r);
  switch (o) {
    case void 0:
    case Zg:
      return !1;
    case em:
      return Ft(r) !== AZo && !(rl() && pEe()?.allowManagedPermissionRulesOnly === !0);
    case Zr:
      return !0;
    case Rs:
      return e?.officiallyAttested === !0;
    default:
      break;
  }
  if (e?.marketplaceSource === void 0) return !1;
  return (of(o) && zen(e.marketplaceSource)) || M$t(e.marketplaceSource, e.home);
}
var E = new W(() => new Set());
function DEa() {
  return E.of(F().host);
}
function m3r(e, r, o, n = "managed_rules_only") {
  let a = "pluginId" in r ? r.pluginId : N(r.source),
    u = "pluginId" in r ? (Pw(r.pluginId) === Zg ? "plugin_skills_dir" : "plugin_other") : r.source,
    c = As(`/${e} (${a})`);
  if (n === "untrusted_folder") {
    t(`Ignoring allowed-tools from ${c}: ${BFe}.`, { level: "warn" }),
      l("tengu_frontmatter_grant_withheld", { origin: p(u), tool_count: o.length, reason: p(n) });
    return;
  }
  let d = n === "personal_config";
  if (
    (t(
      d
        ? `Ignoring allowed-tools ${As(o.join(", "))} from ${c}: this session does not let your own skills and commands pre-approve tools (CLAUDE_CODE_RESTRICT_PERSONAL_CONFIG).`
        : `Ignoring allowed-tools ${As(o.join(", "))} from ${c}: permission rules are restricted to managed settings (allowManagedPermissionRulesOnly).`,
      { level: "warn" },
    ),
    !d)
  )
    E.of(F().host).add(c);
  if (
    (l("tengu_frontmatter_grant_withheld", {
      origin: p(u),
      tool_count: o.length,
      ...(d && { reason: p(n) }),
    }),
    gR() === "text" && !Zt())
  )
    console.error(
      d
        ? `allowed-tools from ${c} ignored: this session doesn't let your own skills and commands pre-approve tools (CLAUDE_CODE_RESTRICT_PERSONAL_CONFIG), so their tool calls are checked like any other call, and their inline shell commands run only if this session's permission rules already allow them.`
        : `allowed-tools from ${c} ignored: your organization restricts permission rules to managed settings (allowManagedPermissionRulesOnly). Ask an admin to add the rules it needs to managed settings.`,
    );
}
function N(e) {
  switch (e) {
    case "userSettings":
    case "projectSettings":
    case "localSettings":
    case "flagSettings":
    case "policySettings":
      return i0(e);
    case "builtin":
    case "bundled":
    case "mcp":
    case "memoryStore":
    case "plugin":
      return e;
  }
}
async function x$t(e) {
  let r = (await e.getAllowedTools?.()) ?? e.allowedTools ?? [],
    o = Nen(e.hooks, f3r(e));
  if (r.length === 0 || o || Kdd()) return [];
  return pat(e) ? r : [];
}
function pat(e) {
  return x(e.source, R(e), e.fromHostCatalog === !0);
}
function R(e) {
  return e.source === "plugin"
    ? {
        id: e.pluginInfo?.repository,
        officiallyAttested: e.pluginInfo?.officiallyAttested,
        marketplaceSource: e.pluginInfo?.marketplaceSource,
        home: e.pluginInfo?.home,
      }
    : void 0;
}
function UPe(e) {
  return IS() && m("plugin", x7s(e));
}
function x7s(e) {
  return {
    id: e.source,
    officiallyAttested: e.officialAttestation !== void 0,
    marketplaceSource: e.marketplaceSource,
  };
}
function LEa(e) {
  return $ze(e) || Nen(e.hooks, e.plugin);
}
function $ze(e) {
  if (!IS() || e.registeredAtRunTime === !0) return !1;
  return m(e.source, e.source === "plugin" ? (e.pluginProvenance ?? { id: e.plugin }) : void 0);
}
function HEa(e) {
  return IS() && e.fromHostCatalog !== !0 && m(e.source, R(e));
}
var j = ["allow", "deny", "ask"];
function l7(e, r) {
  if (!e || !e.permissions) return [];
  let { permissions: o } = e,
    n = [];
  for (let a of j) {
    let u = o[a];
    if (u) for (let c of u) n.push({ source: r, ruleBehavior: a, ruleValue: Nh(c, a) });
  }
  return n;
}
function NR() {
  return s.CLAUDE_CODE_EVAL_CONFINED === !0;
}
function IL(e = {}, r = ge) {
  let o = M(e, r);
  if (NR()) return o.filter((n) => n.ruleBehavior !== "allow");
  return o;
}
function M(e = {}, r = ge) {
  if (tf(r)) return mat("policySettings", r);
  let o = [];
  for (let n of rs()) o.push(...mat(n, r));
  if (!(e.strictPersistedTrust ?? Sg())) {
    let n = f9e(),
      { gateProject: a } = n,
      u = o.some((f) => f.source === "localSettings" && f.ruleBehavior === "allow") && n.gateLocal,
      c = new Set(),
      d = o.filter((f) => {
        if (f.ruleBehavior !== "allow") return !0;
        if (f.source === "projectSettings" && a) return (c.add(".claude/settings.json"), !1);
        if (f.source === "localSettings" && u) return (c.add(".claude/settings.local.json"), !1);
        return !0;
      });
    if (d.length !== o.length) b("permissions.allow", o.length - d.length, [...c], r);
    return d;
  }
  return o;
}
function fro(e) {
  let r = lr();
  if (r === null) return ["projectSettings", "localSettings"];
  let o = B.of(F().host),
    n = ge("localSettings") === null && RPa(),
    a = n || FL({ onIndeterminate: "tracked" });
  if (a && ri()) {
    if ((o.markTracked(r), !n && !o.persistIssued(r) && Hnn())) o.markPersistIssued(r), U(e);
  }
  return a || o.isTracked(r) || H() ? ["projectSettings", "localSettings"] : ["projectSettings"];
}
class w {
  tracked = new Set();
  persisted = new Set();
  isTracked(e) {
    return this.tracked.has(e);
  }
  markTracked(e) {
    this.tracked.add(e);
  }
  persistIssued(e) {
    return this.persisted.has(e);
  }
  markPersistIssued(e) {
    this.persisted.add(e);
  }
}
var B = new W(() => new w());
function H() {
  return _e().projects?.[YN()]?.localSettingsSeenGitTracked === !0;
}
function U(e) {
  let r = YN();
  Ve((o) => {
    if (o.projects?.[r]?.localSettingsSeenGitTracked === !0) return o;
    return {
      ...o,
      projects: {
        ...o.projects,
        [r]: { ...(o.projects?.[r] ?? I2e), localSettingsSeenGitTracked: !0 },
      },
    };
  }, e);
}
function E4o(e, r) {
  let o = fro(r),
    n = (c) =>
      new Set(c.flatMap((d) => (ge(d)?.permissions?.additionalDirectories ?? []).flatMap(e))),
    a = n(o),
    u = new Set([...n(rs().filter((c) => !o.includes(c))), ...Bu().flatMap(e)]);
  for (let c of u) a.delete(c);
  return { declared: new Set([...a, ...u]), repoOnly: a };
}
function u9e(e = {}) {
  if (NR()) return [];
  let o = (e.strictPersistedTrust ?? Sg()) ? { gateProject: !1, gateLocal: !1 } : f9e(),
    n = [],
    a = 0,
    u = new Set();
  for (let c of rs()) {
    let d = ge(c)?.permissions?.additionalDirectories ?? [];
    if (c === "projectSettings" && d.length > 0 && o.gateProject) {
      (a += d.length), u.add(".claude/settings.json");
      continue;
    }
    if (c === "localSettings" && d.length > 0 && o.gateLocal) {
      (a += d.length), u.add(".claude/settings.local.json");
      continue;
    }
    n.push(...d);
  }
  if (a > 0) b("permissions.additionalDirectories", a, [...u]);
  return n;
}
function f9e() {
  return {
    gateProject: !Um(),
    get gateLocal() {
      return FL({ onIndeterminate: "untracked" });
    },
  };
}
function _(e, r) {
  if (!rs().includes(e)) return !1;
  return (
    mat(e, r).some((o) => o.ruleBehavior === "allow") ||
    (r(e)?.permissions?.additionalDirectories?.length ?? 0) > 0
  );
}
function P7s() {
  if (s.CLAUDE_CODE_SANDBOXED) return !0;
  if (mP()) return !0;
  if (z_e()) return !0;
  if (Zt()) return !0;
  if (KD()) return !0;
  return Sg();
}
function V(e = ge) {
  if (P7s()) return !1;
  return pro(e);
}
function pro(e = ge) {
  let r = f9e();
  return (r.gateProject && _("projectSettings", e)) || (_("localSettings", e) && r.gateLocal);
}
class v {
  warned = new Set();
  firstTimeFor(e) {
    if (this.warned.has(e)) return !1;
    return (this.warned.add(e), !0);
  }
  reset() {
    this.warned.clear();
  }
}
var A = new W(() => new v());
function Fen(e) {
  return A.of(F().host).firstTimeFor(e);
}
function b(e, r, o, n = ge) {
  if (!A.of(F().host).firstTimeFor(e)) return;
  if (
    (t(
      `Dropped ${r} project-scoped ${e} entr${r === 1 ? "y" : "ies"} \u2014 workspace not yet trusted`,
    ),
    !ye() && (!ri() || V(n)))
  )
    return;
  let a = o.length > 0 ? o.join(" and ") : ".claude/ settings",
    u = `Ignoring ${r} ${e} ${r === 1 ? "entry" : "entries"} from ${a}: `;
  if (lr() === null) {
    console.error(`${u}a session with no working directory is never trusted.`);
    return;
  }
  if (ED()) {
    console.error(
      `${u}${BFe}. Put ${r === 1 ? "it" : "them"} in user or managed settings instead.`,
    );
    return;
  }
  let c = OUe() ? EPa().map(O) : [];
  if (c.length > 0) {
    console.error(
      u +
        `this session has moved and still reads its project settings from the folder that it was launched in, so both folders must be trusted. Run Claude Code interactively in ${c.join(" and ")} once and accept the trust dialog, or set ${c.map((f) => `projects[${f}].hasTrustDialogAccepted`).join(" and ")} to true in ${Gz()}.`,
    );
    return;
  }
  let d = YN();
  console.error(
    u +
      `this workspace has not been trusted. Run Claude Code interactively here once and accept the trust dialog, or set projects[${O(d)}].hasTrustDialogAccepted: true in ${Gz()}.`,
  );
}
function O(e) {
  return L6(y(e));
}
function mat(e, r = ge) {
  return l7(r(e), e);
}
var K = Uu;
async function T4o(e, r) {
  if (!K.includes(e.source)) return !1;
  let o = An(e.ruleValue),
    n = e.ruleBehavior === "allow" ? qke(o) : o;
  try {
    let a = !1;
    if (e.source === "localSettings") {
      let d = HS();
      if (d) a = !!$v(d).settings?.permissions?.[e.ruleBehavior]?.some((g) => qke(g) === n);
    }
    let u = !1,
      { error: c } = await ld(
        e.source,
        (d) => {
          let f = d?.permissions?.[e.ruleBehavior];
          if (!f || !f.some((g) => qke(g) === n)) return null;
          return ((u = !0), { permissions: { [e.ruleBehavior]: f.filter((g) => qke(g) !== n) } });
        },
        void 0,
        r,
      );
    if (c) return !1;
    if (!u && a) {
      let d = HS();
      if (d) return !$v(d).settings?.permissions?.[e.ruleBehavior]?.some((g) => qke(g) === n);
    }
    return u || a;
  } catch (a) {
    return (i(a), !1);
  }
}
async function NEa({ ruleValues: e, ruleBehavior: r }, o, n) {
  if (tf()) return !1;
  if (e.length < 1) return !0;
  let a = e.map(An);
  try {
    let u = await ld(
      o,
      (c) => {
        let d = c?.permissions?.[r] || [],
          f = new Set(d.map((S) => An(Nh(S, r)))),
          g = a.filter((S) => !f.has(S));
        if (g.length === 0) return null;
        return { permissions: { [r]: [...d, ...g] } };
      },
      { legacyRevocation: "skip" },
      n,
    );
    if (u.error) throw u.error;
    return !0;
  } catch (u) {
    return (
      t(
        `Failed to add permission rules to ${o} settings: ${u instanceof Error ? u.message : String(u)}`,
        { level: "error" },
      ),
      !1
    );
  }
}
export {
  OL,
  IEa,
  Wdd,
  Hen,
  Nj,
  u3r,
  Nh,
  MEa,
  qke,
  f3r,
  Gdd,
  p3r,
  R7s,
  k4o,
  uro,
  Nen,
  tf,
  A4,
  v4o,
  DEa,
  m3r,
  x$t,
  pat,
  UPe,
  x7s,
  LEa,
  $ze,
  HEa,
  l7,
  NR,
  IL,
  fro,
  E4o,
  u9e,
  f9e,
  P7s,
  pro,
  Fen,
  mat,
  T4o,
  NEa,
};
