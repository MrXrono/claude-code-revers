// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { ile } from "/$bunfs/root/chunk-af3e88xz.js";
function n() {
  if (
    (process.env.CCR_AGENT_PROXY_TOKEN_FILE_DESCRIPTOR !== void 0 ||
      process.argv.includes("--session-tunnel")) &&
    sd()
  )
    ile(() => {});
}
export { n as guardRelayTokenDescriptor };
