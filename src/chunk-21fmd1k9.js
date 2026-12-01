// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ME, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { TWt, SV } from "/$bunfs/root/chunk-km97xqf9.js";
import { Hb } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { $C } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { OP, C_n, mLe, oi, GM, b5e, LT, iy, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { uhe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Bxe, DG } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { L9 } from "/$bunfs/root/chunk-83byeew4.js";
import { R4 } from "/$bunfs/root/chunk-hbh2z188.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
var S = [
  {
    isOn: () => or("mcpAutoDiscovered"),
    message: "This session runs in safe mode, which connects no plugin servers.",
  },
  { isOn: () => Zn(), message: "This session runs with --bare, which connects no plugin servers." },
  {
    isOn: () => ME(),
    message: "This session runs with --strict-mcp-config, which connects no plugin servers.",
  },
  {
    isOn: () => jn(),
    message: "This session is a remote client, which connects no plugin servers.",
  },
  {
    isOn: () => iy(),
    message:
      "Your organization's managed MCP config has exclusive control over MCP servers in this session.",
  },
];
async function jdn(e) {
  let { enabled: r } = await R4(e.load ?? (await oi(e.storageV5, e.credentials))),
    n = r.find((i) => i.source === e.pluginId);
  if (n === void 0) return m(e.key);
  return M(n, e);
}
async function M(e, r) {
  let { inline: n, key: i } = r,
    s = TWt(e.name, e.source, i),
    o = n ? i : s,
    a = [],
    l = n && { ...e, manifest: { ...e.manifest, mcpServers: { [i]: n } }, mcpServers: void 0 },
    u = await P(l ?? e, r, a),
    t = u?.[s] && (n ?? u[s]);
  if (t === void 0) return w(r.key, o, a);
  if (t.configError !== void 0)
    return c("failed", `The MCP server "${o}" cannot be resolved: ${t.configError}`);
  let p = SV(e) ? mLe(o) : "approved";
  if (p !== "approved") return c("unapproved", C(o, p));
  if (Ri(o)) return c("disabled", `The MCP server "${o}" is turned off; turn it on in /mcp.`);
  let f = h();
  if (f !== void 0) return c("policy", f);
  if ((await OP(), DG(t)))
    try {
      await L9(uhe(t, r.credentials), { serverName: o, context: Bxe });
    } catch (v) {
      return c("failed", d(v));
    }
  if (b5e({ [o]: t }).blocked.length > 0)
    return c("policy", `Your organization's MCP policy does not allow "${o}".`);
  let g = await y(o, t, r);
  return g === void 0 ? R(o, t) : O(g);
}
async function P(e, r, n) {
  let i = e.isBuiltin ? $C(e.name)?.mcpServers : void 0;
  return e.isBuiltin && i === void 0
    ? void 0
    : C_n(e.isBuiltin ? { ...e, mcpServers: i } : e, n, r.storageV5, r.credentials);
}
async function y(e, r, n) {
  let { warnings: i } = await LT(
      Hs(n.dynamicServers, (a, l) => l === e),
      { storageV5: n.storageV5, credentials: n.credentials, pluginLoadResult: n.load },
    ),
    s = i.flatMap((a) =>
      a.type === "mcp-server-suppressed-duplicate" && a.source === e ? [a.duplicateOf] : [],
    )[0];
  return s !== void 0 &&
    Object.hasOwn(n.dynamicServers, s) &&
    GM(n.dynamicServers[s], { includeEnv: !1 }) !== GM(r, { includeEnv: !1 })
    ? void 0
    : s;
}
function h() {
  return S.find((e) => e.isOn())?.message;
}
function w(e, r, n) {
  let i = n.find((s) => "source" in s && s.source === e);
  if (i === void 0) return m(e);
  return c("failed", `The MCP server "${r}" cannot be resolved: ${Hb(i)}`);
}
function C(e, r) {
  return r === "rejected"
    ? `The MCP server "${e}" comes with this repository and you rejected it; \`claude mcp reset-project-choices\` asks again.`
    : `The MCP server "${e}" comes with this repository and waits for your approval in /mcp.`;
}
function m(e) {
  return c("unlisted", `Neither this plugin's manifest nor /mcp lists an MCP server named "${e}".`);
}
function c(e, r) {
  return { isListed: !1, refused: e, message: r };
}
function R(e, r) {
  return { isListed: !0, isTwin: !1, name: e, config: r };
}
function O(e) {
  return { isListed: !0, isTwin: !0, name: e };
}
export { jdn };
