// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { nXt } from "/$bunfs/root/chunk-aamye81m.js";
function E2(e) {
  try {
    nXt(mn().BASE_API_URL, e);
  } catch {
    return "egress_blocked";
  }
  if (Uo("zdr")) return "egress_blocked";
  return gt() ? "essential_traffic" : void 0;
}
export { E2 };
