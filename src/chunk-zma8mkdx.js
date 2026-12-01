// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zro } from "/$bunfs/root/chunk-npy2k0zt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function Vze(e) {
  let r = e.strippedDangerousRules;
  if (
    e.alwaysAllowRules.command === void 0 &&
    r?.command === void 0 &&
    e.connectorCardAllows === void 0
  )
    return e;
  return {
    ...e,
    alwaysAllowRules: { ...e.alwaysAllowRules, command: void 0 },
    ...(r && { strippedDangerousRules: { ...r, command: void 0 } }),
    ...(e.connectorCardAllows && { connectorCardAllows: void 0 }),
  };
}
function nFe(e) {
  let r = Vze(e);
  return r.pollEventDeliveryGuard === !0 ? r : { ...r, pollEventDeliveryGuard: !0 };
}
function lTa(e, r) {
  if (r.length === 0) return e;
  return {
    ...e,
    alwaysAllowRules: {
      ...e.alwaysAllowRules,
      command: C([...(e.alwaysAllowRules.command || []), ...r]),
    },
  };
}
function dTa(e, r) {
  if (r.length === 0) return e;
  return {
    ...e,
    alwaysDenyRules: {
      ...e.alwaysDenyRules,
      command: C([...(e.alwaysDenyRules.command || []), ...r]),
    },
  };
}
function JOn(e, r, a, o) {
  if (
    !o?.replaceCommandRules &&
    !o?.replaceDenyRules &&
    o?.frozenCommandDenies === void 0 &&
    r.length === 0 &&
    a.length === 0
  )
    return e;
  return () => {
    let s = e(),
      t =
        typeof o?.replaceCommandRules === "function"
          ? o.replaceCommandRules()
          : o?.replaceCommandRules,
      n =
        s.toolPermissionContext.pollEventDeliveryGuard === !0
          ? s.toolPermissionContext
          : t
            ? {
                ...s.toolPermissionContext,
                alwaysAllowRules: { ...s.toolPermissionContext.alwaysAllowRules, command: r },
              }
            : lTa(s.toolPermissionContext, r),
      l = o?.replaceDenyRules
        ? {
            ...n,
            alwaysDenyRules: {
              ...n.alwaysDenyRules,
              command: [...a, ...(n.turnDisallowedTools ?? [])],
            },
          }
        : o?.frozenCommandDenies !== void 0
          ? {
              ...n,
              alwaysDenyRules: {
                ...n.alwaysDenyRules,
                command: C([...o.frozenCommandDenies, ...(n.alwaysDenyRules.command ?? []), ...a]),
              },
            }
          : dTa(n, a);
    return { ...s, toolPermissionContext: l };
  };
}
var OB = "ReadMcpResourceDirTool",
  ycd = `
List the direct children of a directory resource on an MCP server.
- server: The name of the MCP server to read from
- uri: The URI of the directory resource

Only usable against a server that has declared support for directory listing. The listing is not recursive.
`,
  _cd = `
List the direct children of a directory resource on an MCP server (\`resources/directory/read\`).

Parameters:
- server (required): The name of the MCP server to read from
- uri (required): The URI of the directory resource

The listing is not recursive. Each entry carries its own \`uri\`; subdirectories appear with mimeType "${zro}" \u2014 call this tool again on a subdirectory's \`uri\` to descend.

Only usable against a server that has declared support for directory listing; other servers return an error.
`;
var Wd = "ReadMcpResourceTool",
  Scd = `
Reads a specific resource from an MCP server.
- server: The name of the MCP server to read from
- uri: The URI of the resource to read

Usage examples:
- Read a resource from a server: \`readMcpResource({ server: "myserver", uri: "my-resource-uri" })\`
`,
  wcd = `
Reads a specific resource from an MCP server, identified by server name and resource URI.

Parameters:
- server (required): The name of the MCP server from which to read the resource
- uri (required): The URI of the resource to read
`;
export { Vze, nFe, lTa, dTa, JOn, OB, ycd, _cd, Wd, Scd, wcd };
