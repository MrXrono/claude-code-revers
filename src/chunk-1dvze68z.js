// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, Te } from "/$bunfs/root/chunk-43ad939j.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { $Qr } from "/$bunfs/root/chunk-4c2bzs43.js";
import { Kqr } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { e6t } from "/$bunfs/root/chunk-y6pskg5r.js";
import { Px } from "/$bunfs/root/chunk-emxvxqz4.js";
import { To } from "/$bunfs/root/chunk-n6wq2tta.js";
function wEl() {
  return Nr.CLAUDE_CODE_ARTIFACT_MCP ?? !0;
}
function bEl() {
  return Te(o().min(1).max(64), ce())
    .optional()
    .describe(
      `Runtime capabilities this page declares, as {name: config}. The control plane is the authority on valid names and config shapes. An empty object clears any previously stored declaration; omit the field on a redeploy to carry the stored declaration forward unchanged. Before declaring any capability, load the \`${Px}\` skill for the current contract and per-capability guidance.`,
    );
}
function Iji(i) {
  let a = new Map();
  for (let e of i) {
    if (e.mcpInfo?.scope !== "claudeai") continue;
    let t = e.mcpInfo.serverName,
      r = a.get(t);
    if (r !== void 0) {
      r.toolNames.push(e.mcpInfo.toolName);
      continue;
    }
    let n = e.mcpInfo.displayName ?? t;
    a.set(t, {
      server: n,
      toolPrefix: To(e.name)?.serverName ?? t,
      toolNames: [e.mcpInfo.toolName],
      ...(Kqr(n) ? {} : { declarable: !1 }),
    });
  }
  return [...a.values()];
}
function Mji(i) {
  let a = `mcp__${Wn}__`,
    e = new Set();
  for (let t of i) {
    if (!t.name.startsWith(a)) continue;
    let r = t.name.slice(a.length),
      n = r.indexOf("__");
    if (n > 0) e.add(r.slice(0, n));
  }
  return [...e];
}
function Dji() {
  return rl();
}
function d(i) {
  let a = new Map(),
    e = new Set();
  for (let r of i) {
    let n = r.mcpInfo;
    if (n?.serverType !== "sdk" || ct(n.serverName) === null) continue;
    let l = a.get(n.serverName);
    if (l !== void 0) {
      l.toolNames.push(n.toolName);
      continue;
    }
    if (e.has(n.serverName)) continue;
    let c = n.serverInfoName ?? "";
    if (c.trim() === "" || ct(c.trim()) !== null) {
      e.add(n.serverName);
      continue;
    }
    a.set(n.serverName, {
      server: c,
      toolPrefix: n.serverName,
      toolNames: [n.toolName],
      ...(Kqr(c) ? {} : { declarable: !1 }),
    });
  }
  let t = [...a.values()];
  return {
    named: t.filter((r) => r.declarable !== !1),
    unnamedIds: [...e],
    undeclarable: t.filter((r) => r.declarable === !1),
  };
}
function p() {
  return S("tengu_cobalt_plinth_yew", !1);
}
function Lji(i, a) {
  let e = Dji() ? d(i) : null,
    t = e6t(a ?? []);
  if (!t) return { ccrHosted: !1, metaConnector: null, hosted: e };
  let r = s.CLAUDE_CODE_REMOTE === !0,
    n = t.name,
    l = i.find((f) => f.mcpInfo?.serverName === n),
    c = l && To(l.name)?.serverName,
    m = c && p() ? { server: $Qr, toolPrefix: c } : null;
  return { ccrHosted: r, metaConnector: m, hosted: e };
}
function kEl(i, a) {
  let { metaConnector: e, hosted: t } = Lji(i, a),
    r = [...Iji(i), ...(t === null ? [] : [...t.named, ...t.undeclarable])];
  return e ? [...r, e] : r;
}
export { wEl, bEl, Iji, Mji, Dji, Lji, kEl };
