// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xn } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { ex } from "/$bunfs/root/chunk-km97xqf9.js";
import { O$ } from "/$bunfs/root/chunk-x38cttzz.js";
import { w, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { DWt, urs, LWt, iFn } from "/$bunfs/root/chunk-m9h4vw38.js";
import { Lwt } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { pg, Nze } from "/$bunfs/root/chunk-f933qxrf.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { E7l } from "/$bunfs/root/chunk-dwywp4xr.js";
import { qBo, gia, Sia, wia, bia } from "/$bunfs/root/chunk-hsn2pzgc.js";
import { vbe } from "/$bunfs/root/chunk-06q0e9fn.js";
import { Ege, vs, tr, Gi, k4 } from "/$bunfs/root/chunk-w7t30t52.js";
import { zvr } from "/$bunfs/root/chunk-k0ycrjst.js";
import { vrt, Z0e, fia, yJn, GBo } from "/$bunfs/root/chunk-rhesfy3k.js";
import { cHe, tYe, Laa, Haa, XTn } from "/$bunfs/root/chunk-6vt8gh73.js";
import { lS, Hrt, tAn } from "/$bunfs/root/chunk-qtqktx6d.js";
import { xx } from "/$bunfs/root/chunk-r6462df1.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
var M = new Set(["userSettings", "policySettings"]),
  E = new Set([...M, "session"]),
  F = new Set(["user", "local", "enterprise", "managed"]),
  g = "A limit set on the server that serves the skill does not allow its skills";
function Tkl(e, o) {
  let { scope: r, pluginSource: n } = e.mcpInfo ?? {},
    { serverName: s, serverType: t, connectorId: p } = o;
  return {
    name: s,
    source: KI(s, { type: t, scope: r ?? "dynamic", pluginSource: n }),
    scope: r,
    pluginSource: n,
    serverType: t ?? "stdio",
    serverId: pg({ type: t, scope: r, id: p }),
  };
}
function s1i(e, o, r, n, s) {
  let { serverName: t } = o,
    p = Laa(t),
    d = { ...Tkl(e, o), serverName: t },
    m = (i) => i !== void 0 && i !== t && Laa(i) === p;
  return {
    askRule:
      k4(r, $n, "ask").find(({ ruleValue: { ruleContent: i = "" } }) => s(i)) ??
      Gi(r, { name: $n }) ??
      yJn(o, r, "ask"),
    serverRule:
      o.nested ||
      o.found === !0 ||
      !F.has(e.mcpInfo?.scope ?? "dynamic") ||
      n.commands === void 0 ||
      n.mcpClients === void 0 ||
      Nze(t, d) ||
      (urs(d) && !LWt(d)) ||
      iFn(d) ||
      DWt(d) ||
      n.mcpClients.some((i) => m(i.name)) ||
      n.commands.some(
        (i) =>
          m(i.mcpInfo?.serverName) ||
          (i.type === "prompt" && i.loadedFrom !== "mcp" && i.isMcp !== !0 && Z0e(p, i.name, i)),
      )
        ? void 0
        : p,
  };
}
function i1i(e, o, r, n, s, { serverRule: t, askRule: p } = {}) {
  let d = Lwt(o);
  if (d === "blocked")
    return {
      behavior: "deny",
      message: `A limit set on the server that serves the skill ${e.name} does not allow its skills.`,
      decisionReason: { type: "other", reason: g },
    };
  let m = d === "ask" || d === "unread" ? d : void 0,
    i = p !== void 0 || m !== void 0,
    u = tYe(e.name, r),
    f = k4(s, $n, "allow"),
    c = f.filter(({ source: S }) => E.has(S)),
    k = ({ ruleValue: S }) => S.ruleContent === u,
    h =
      c.find(k) ??
      f.find(({ source: S, ruleValue: A }) => t !== void 0 && M.has(S) && A.ruleContent === t),
    v = s.mode === "plan",
    y = vbe(fia(o.serverName), s),
    b =
      h === void 0 && c.some(({ ruleValue: S }) => S.ruleContent?.startsWith(`${e.name}@sha256:`)),
    L = Tkl(e, o),
    C = { serverName: o.serverName, version: r, isChanged: b, isConnector: qBo(L) },
    P = {
      command:
        o.description === void 0
          ? e
          : {
              ...e,
              description: o.description,
              hasUserSpecifiedDescription: o.hasUserSpecifiedDescription,
            },
      mcpSkill: { server: L, version: r, uri: o.uri, summary: Sia(e.name, C) },
    };
  if (h !== void 0 && !i && !v && !y)
    return {
      behavior: "allow",
      updatedInput: n,
      decisionReason: { type: "rule", rule: h },
      askMetadata: P,
    };
  let T = O$(o.serverName),
    R = v && !i ? vrt(e) : void 0,
    _ = ex(s.mode, s.isBypassPermissionsModeAvailable) ? void 0 : R?.message;
  return {
    behavior: "ask",
    ...(p !== void 0 && { matchedAskRule: p }),
    wholeToolRuleDoesNotCover: !0,
    ...(y && { suppressAlwaysAllowRule: !0 }),
    ...(R && { decisionReason: R.decisionReason }),
    ...(m !== void 0 && I(m)),
    standsInUnderHookAsk: !0,
    message:
      _ ??
      `${Sia(e.name, { ...C, isChanged: !1 })} This skill needs approval before it loads. A person can approve it in an interactive Claude Code session, where the permission dialog names the skill${T === null ? "" : ` and its ${gia(C.isConnector)}`}. Do not try to approve it yourself.`,
    ...(T !== null &&
      !i &&
      !v &&
      !y && {
        suggestions: [
          {
            type: "addRules",
            rules: [{ toolName: $n, ruleContent: u }],
            behavior: "allow",
            destination: XTn,
          },
        ],
      }),
    updatedInput: n,
    metadata: P,
  };
}
function a1i(e, o, r) {
  let n = e.map((t) => Lwt(t));
  if (n.includes("blocked"))
    return { behavior: "deny", message: `${g}.`, decisionReason: { type: "other", reason: g } };
  let s = ["ask", "unread"].find((t) => n.includes(t));
  if (o === null && s === void 0) return;
  return {
    behavior: "ask",
    ...(o !== null && { matchedAskRule: o }),
    ...(s !== void 0 && I(s)),
    suppressAlwaysAllowRule: !0,
    message: `This asks an MCP server for the skill at an address, and ${o === null ? "a limit on that server needs an approval or could not be read" : `an ask rule covers ${Wd}`}, so a person must approve it.`,
    updatedInput: r,
  };
}
function DCs(e) {
  return xx({}, e?.checked?.result);
}
function I(e) {
  return { orgLimit: e, decisionReason: { type: "other", reason: e === "unread" ? bia : wia } };
}
function tLd(e, o, r) {
  let n = cHe(r),
    s = xn(o.name),
    t = o.type === "prompt" ? o.mcpSkillEntry?.() : void 0,
    p = Lwt(t);
  if (p === "blocked")
    return `The skill "${e.toolUseId === void 0 ? "/" : ""}${s}" was not loaded, because a limit set on the server that serves it does not allow its skills.`;
  if (e.toolUseId !== void 0) {
    let { checked: u, pipeline: f } = e.permissionPhase ?? {},
      c = f?.result;
    if (
      u?.note === n &&
      (p === "ask" || p === "unread") &&
      !DCs({ checked: u }) &&
      !(u.result.behavior === "ask" && c?.behavior === "ask" && c.metadata?.mcpSkill?.version === n)
    )
      return `The skill "${s}" was not loaded, because its connector's limit asks for an approval now, or could not be read. Use the ${$n} tool once more. If the skill is refused again, stop and tell the user.`;
    let k =
        c?.behavior === "allow" && c.decisionReason?.type === "rule"
          ? c.decisionReason.rule.ruleValue.ruleContent
          : void 0,
      h = k === void 0 || !Haa(k) || k === tYe(o.name, n),
      v =
        c === void 0
          ? e.allowGivenBy?.toolUseId === e.toolUseId && e.allowGivenBy.approver === "hook"
          : c.behavior === "ask"
            ? c.metadata?.mcpSkill?.version === n
            : !0;
    return u?.note === n &&
      h &&
      (u.result.behavior === "allow" || (u.result.behavior === "ask" && v))
      ? void 0
      : `The skill "${s}" from an MCP server was not loaded, because Claude Code could not confirm that the version that the server serves now was approved. Use the ${$n} tool once more. If the skill is refused again, stop and tell the user.`;
  }
  let d = Y(e),
    m = vs(d).filter((u) => !Ege.includes(u.source)),
    i = yJn({ ...r, ...t }, d, "deny", m);
  if (
    i !== void 0 ||
    tr(d, { name: $n }, m) !== null ||
    m.some(
      ({ ruleValue: { toolName: u, ruleContent: f } }) =>
        u === $n && f !== void 0 && GBo(f, o.name, [o], tYe(o.name, n)),
    )
  )
    return `The skill "/${s}" was not loaded, because a deny rule for ${i === void 0 ? `the ${$n} tool` : "its MCP server"} applies to it. For a skill from an MCP server, a deny rule also stops a line that the owner of the session types.`;
  if (
    e.options.modelScheduledOrigin === !0 ||
    !((Hrt(e) && lS(e.submittedFromComposer)) || zvr(e) || tAn(e))
  )
    return O(o);
  return;
}
function l1i(e, o) {
  let r = o.type === "prompt" ? o.mcpSkillEntry?.() : void 0;
  return r !== void 0 && tLd(e, o, r) === O(o);
}
function O(e) {
  return `The skill "/${xn(e.name)}" comes from an MCP server, and this line did not load it. Type it at the session's own prompt, or ask Claude to use the skill. The ${$n} tool then asks for approval first, unless the permission mode or, outside plan mode, a rule already allows the skill.`;
}
function pxo(e, o, r, n) {
  let s = E7l($n, o, e, n);
  if (s.denyMessage === null) return;
  return (
    a("skill_invoke", "tool_isolation_denied"),
    l("tengu_tool_use_isolation_latch_denied", {
      toolName: w($n),
      toolUseID: Ce(r),
      isMcp: !1,
      isolationLatch: me(s.activeLatch),
      isolationClassifiedAs: me(s.classifiedAs),
    }),
    s.denyMessage
  );
}
export { Tkl, s1i, i1i, a1i, DCs, tLd, l1i, pxo };
