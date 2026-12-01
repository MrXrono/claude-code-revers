// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { uZ } from "/$bunfs/root/chunk-we8hdwty.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
function Jet() {
  return u6e() === void 0;
}
function u6e() {
  if (gt() || ve() !== "firstParty") return "egress";
  return Pn("allow_remote_sessions") && !uZ() ? void 0 : "policy_org";
}
export { Jet, u6e };
