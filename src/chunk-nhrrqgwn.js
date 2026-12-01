// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jc, e8e, v3, GO, sit, WKr, nxn, tze } from "/$bunfs/root/chunk-2zncr5b5.js";
var m = sit({ command: jc(), args: GO(jc()).optional(), env: nxn(jc(), jc()).optional() }),
  b = sit({ name: jc(), email: jc().email().optional(), url: jc().url().optional() }),
  y = sit({ type: jc(), url: jc().url() }),
  h = m.partial(),
  _ = m.extend({ platform_overrides: nxn(jc(), h).optional() }),
  x = sit({ type: tze(["python", "node", "binary"]), entry_point: jc(), mcp_config: _ }),
  M = sit({
    claude_desktop: jc().optional(),
    platforms: GO(tze(["darwin", "win32", "linux"])).optional(),
    runtimes: sit({ python: jc().optional(), node: jc().optional() }).optional(),
  }).passthrough(),
  O = sit({ name: jc(), description: jc().optional() }),
  S = sit({ name: jc(), description: jc().optional(), arguments: GO(jc()).optional(), text: jc() }),
  v = sit({
    type: tze(["string", "number", "boolean", "directory", "file"]),
    title: jc(),
    description: jc(),
    required: v3().optional(),
    default: WKr([jc(), e8e(), v3(), GO(jc())]).optional(),
    multiple: v3().optional(),
    sensitive: v3().optional(),
    min: e8e().optional(),
    max: e8e().optional(),
  }),
  A = nxn(jc(), WKr([jc(), e8e(), v3(), GO(jc())])),
  k = sit({
    $schema: jc().optional(),
    dxt_version: jc().optional().describe("@deprecated Use manifest_version instead"),
    manifest_version: jc().optional(),
    name: jc(),
    display_name: jc().optional(),
    version: jc(),
    description: jc(),
    long_description: jc().optional(),
    author: b,
    repository: y.optional(),
    homepage: jc().url().optional(),
    documentation: jc().url().optional(),
    support: jc().url().optional(),
    icon: jc().optional(),
    screenshots: GO(jc()).optional(),
    server: x,
    tools: GO(O).optional(),
    tools_generated: v3().optional(),
    prompts: GO(S).optional(),
    prompts_generated: v3().optional(),
    keywords: GO(jc()).optional(),
    license: jc().optional(),
    privacy_policies: GO(jc()).optional(),
    compatibility: M.optional(),
    user_config: nxn(jc(), v).optional(),
  }).refine((t) => !!(t.dxt_version || t.manifest_version), {
    message: "Either 'dxt_version' (deprecated) or 'manifest_version' must be provided",
  }),
  w = sit({
    status: tze(["signed", "unsigned", "self-signed"]),
    publisher: jc().optional(),
    issuer: jc().optional(),
    valid_from: jc().optional(),
    valid_to: jc().optional(),
    fingerprint: jc().optional(),
  });
function z(t, i) {
  if (typeof t === "string") {
    let n = t;
    for (let [e, r] of Object.entries(i)) {
      let o = new RegExp(`\\$\\{${e}\\}`, "g");
      if (n.match(o))
        if (Array.isArray(r))
          console.warn(`Cannot replace ${e} with array value in string context: "${t}"`, {
            key: e,
            replacement: r,
          });
        else n = n.replace(o, r);
    }
    return n;
  } else if (Array.isArray(t)) {
    let n = [];
    for (let e of t)
      if (typeof e === "string" && e.match(/^\$\{user_config\.[^}]+\}$/)) {
        let r = e.match(/^\$\{([^}]+)\}$/)?.[1];
        if (r && i[r]) {
          let o = i[r];
          if (Array.isArray(o)) n.push(...o);
          else n.push(o);
        } else n.push(e);
      } else n.push(z(e, i));
    return n;
  } else if (t && typeof t === "object") {
    let n = {};
    for (let [e, r] of Object.entries(t)) n[e] = z(r, i);
    return n;
  }
  return t;
}
async function R(t) {
  let {
      manifest: i,
      extensionPath: n,
      systemDirs: e,
      userConfig: r,
      pathSeparator: o,
      logger: d,
    } = t,
    c = i.server?.mcp_config;
  if (!c) return;
  let s = { ...c };
  if (c.platform_overrides) {
    if ("linux" in c.platform_overrides) {
      let p = c.platform_overrides.linux;
      (s.command = p.command || s.command), (s.args = p.args || s.args), (s.env = p.env || s.env);
    }
  }
  if (j({ manifest: i, userConfig: r })) {
    d?.warn(`Extension ${i.name} has missing required configuration, skipping MCP config`);
    return;
  }
  let l = { __dirname: n, pathSeparator: o, "/": o, ...e },
    f = {};
  if (i.user_config) {
    for (let [p, a] of Object.entries(i.user_config)) if (a.default !== void 0) f[p] = a.default;
  }
  if (r) Object.assign(f, r);
  for (let [p, a] of Object.entries(f)) {
    let g = `user_config.${p}`;
    if (Array.isArray(a)) l[g] = a.map(String);
    else if (typeof a === "boolean") l[g] = a ? "true" : "false";
    else l[g] = String(a);
  }
  return ((s = z(s, l)), s);
}
function u(t) {
  return t === void 0 || t === null || t === "";
}
function j({ manifest: t, userConfig: i }) {
  if (!t.user_config) return !1;
  let n = i || {};
  for (let [e, r] of Object.entries(t.user_config))
    if (r.required) {
      let o = n[e];
      if (u(o) || (Array.isArray(o) && (o.length === 0 || o.some(u)))) return !0;
    }
  return !1;
}
export { k as McpbManifestSchema, R as getMcpConfigForManifest };
