// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zn, Ds, DE, edn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { KW, Rp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { cae, ge, hr, _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { Jk, Og, lh, Yke } from "/$bunfs/root/chunk-88t0xg7c.js";
import { Ova } from "/$bunfs/root/chunk-s65x7fs6.js";
import { QNe, RB } from "/$bunfs/root/chunk-nctk1ycw.js";
import { $0, X7n, N$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Mjn, cwo, bKt } from "/$bunfs/root/chunk-n9nnpz7e.js";
import { s_t, f1s } from "/$bunfs/root/chunk-2n7ver93.js";
import { cE } from "/$bunfs/root/chunk-wg26yxyc.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
function gms(o) {
  if (o.type !== "http" || o.headers === void 0) return o;
  return { ...o, headers: Object.fromEntries(Object.keys(o.headers).map((t) => [t, ""])) };
}
function v(o) {
  let t = 0,
    n = ge(o)?.hooks ?? {};
  for (let s of Object.values(n)) {
    if (!Array.isArray(s)) continue;
    for (let r of s) t += r.hooks?.length ?? 0;
  }
  return t;
}
function R(o) {
  switch (o.type) {
    case "command":
      return "Command";
    case "prompt":
    case "agent":
      return "Prompt";
    case "http":
      return "URL";
    case "mcp_tool":
      return "MCP tool";
    case "script":
      return o.file !== void 0 ? "Script file" : "Script";
    default:
      return "Definition";
  }
}
function E(o) {
  if (o.type === "script") return o.file ?? o.script ?? "";
  return $0(o);
}
function L(o) {
  if (o.source === "sessionHook") return (!Yke() || Ova(o.config)) && (!cE() || f1s(o.config));
  let t = or("hooks");
  if (t && o.source !== "pluginHook") return !1;
  if (o.source === "builtinHook") return !0;
  if (lh()) return !1;
  if (o.source === "policySettings") return !0;
  let n = t || Jk() || cE();
  if (o.source === "pluginHook") {
    let s = o.pluginName ?? "",
      r = cE() ? s_t(s) : RB()?.has(s) === !0;
    return !n || r;
  }
  return !n && !Dd("hooks") && !cae(o.source);
}
function S(o) {
  let t = o.config,
    n =
      o.source === "userSettings" || o.source === "projectSettings" || o.source === "localSettings",
    s = gms(t);
  return {
    event: o.event,
    matcher: Rp(o.matcher ?? ""),
    source: o.source,
    sourceLabel:
      o.source === "policySettings" ? "Managed settings (set by your organization)" : N$o(o.source),
    ...(o.pluginName !== void 0 && { pluginName: Rp(o.pluginName) }),
    type: t.type,
    displayText: X7n(t),
    commandText: KW(E(t)),
    contentLabel: R(t),
    ...("if" in t && t.if !== void 0 && { condition: Rp(t.if) }),
    ...("timeout" in t && typeof t.timeout === "number" && { timeout: t.timeout }),
    ...("statusMessage" in t &&
      t.statusMessage !== void 0 &&
      t.statusMessage !== "" && { statusMessage: Rp(t.statusMessage) }),
    ...("once" in t && t.once === !0 && { runsOnce: !0 }),
    ...(t.type === "command" &&
      (t.async === !0 || t.asyncRewake === !0) && { runsInBackground: !0 }),
    ...(!L(o) && { disabled: !0 }),
    ...(n && {
      editable: { matcher: o.matcher ?? "", config: s, ...(s !== t && { headersRedacted: !0 }) },
    }),
  };
}
function h(o, t) {
  let n = [];
  for (let s of ["flagSettings", "policySettings"]) {
    let r = ge(s)?.hooks?.[o];
    if (!Array.isArray(r)) continue;
    for (let u of r) {
      if ((u.matcher ?? "") !== t) continue;
      for (let i of u.hooks) n.push(S({ event: o, config: i, matcher: t, source: s }));
    }
  }
  return n;
}
function oel(o) {
  let t = ge("policySettings"),
    n = t?.allowManagedHooksOnly === !0,
    s = Dd("hooks"),
    r = t?.disableAllHooks === !0,
    u = hr()?.disableAllHooks === !0,
    i = Mjn([]),
    m = cwo(o, []),
    b = (e) =>
      e.source === "sessionHook" ||
      e.source === "pluginHook" ||
      e.source === "builtinHook" ||
      Yt(e.source),
    p = !n && !s,
    g = [],
    d = [];
  for (let e of uc(i)) {
    let C = bKt(m, e),
      c = [],
      y = new Set();
    for (let a of C)
      if ((y.add(a), c.push(...(m[e]?.[a] ?? []).filter(b).map(S)), p)) c.push(...h(e, a));
    if (p) {
      let a = new Set();
      for (let l of ["flagSettings", "policySettings"]) {
        let k = ge(l)?.hooks?.[e];
        if (!Array.isArray(k)) continue;
        for (let M of k) {
          let H = M.matcher ?? "";
          if (!y.has(H)) a.add(H);
        }
      }
      for (let l of [...a].sort()) c.push(...h(e, l));
    }
    if (c.length > 0)
      g.push({
        name: e,
        summary: i[e].summary,
        supportsMatcher: i[e].matcherMetadata !== void 0 || c.some((a) => a.matcher !== ""),
        hookCount: c.length,
      }),
        d.push(...c);
  }
  let f = _m()
    .errors.filter((e) => e.severity !== "warning")
    .map((e) => ({ file: e.file, path: e.path, message: e.message }));
  return {
    events: g,
    hooks: d,
    eventCatalog: uc(i).map((e) => ({
      name: e,
      summary: i[e].summary,
      supportsMatcher: i[e].matcherMetadata !== void 0 || e === "FileChanged",
    })),
    policy: {
      disabledByPolicy: r,
      managedOnly: n,
      pluginOnly: s,
      allDisabled: u,
      policyHookCount: v("policySettings"),
      ...(Og() && { policyUnreadable: !0 }),
    },
    ...(Ds() && { safeMode: { managedHooksStillApply: QNe(), exitHint: DE() } }),
    ...(Zn() && or("hooks") && { bareMode: { exitHint: edn() } }),
    ...(f.length > 0 && { errors: f }),
  };
}
export { gms, oel };
