// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { MOd } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Aco } from "/$bunfs/root/chunk-abt44fpx.js";
function bfn() {
  let { namespace: e, cluster: t } = MOd();
  return { ...(e && { cooNamespace: Aco(e) }), ...(t && { cooCluster: Aco(t) }) };
}
export { bfn };
