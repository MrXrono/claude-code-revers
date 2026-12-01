// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { jQn } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { ENn } from "/$bunfs/root/chunk-km97xqf9.js";
var i = 128;
function n(o) {
  return ENn(o) && o.length <= i;
}
var xht = "allow_connector_file_uploads";
function zWi(o) {
  if (!n(o)) return;
  let { MCP_PROXY_URL: t, MCP_PROXY_PATH: r } = mn(),
    e = r.replace("{server_id}", o);
  return {
    host: "mcp-proxy",
    pathPrefix: `${e.replace(/\/$/, "")}${jQn}`,
    mcpAddress: `${t}${e}`,
    policy: xht,
  };
}
var NRs = 523239424;
export { xht, zWi, NRs };
