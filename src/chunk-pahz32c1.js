// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { Tee } from "/$bunfs/root/chunk-0j25q3gw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var jor = new W(() => ({ route: void 0 }));
function nYa({ api_base_url: e, session_id: o, session_token: n }) {
  return {
    address: `${e}/v2/ccr-sessions/${encodeURIComponent(o)}/mcp`,
    token: () => nr(Tee).renewedToken ?? n,
  };
}
export { jor, nYa };
