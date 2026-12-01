// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { $O, gc } from "/$bunfs/root/chunk-w7egdcfq.js";
function Npt() {
  let e = xt().defaultShell;
  if (e === "bash" && !gc()) return "powershell";
  if (e === "powershell" && !$O()) return "bash";
  return e ?? (gc() ? "bash" : "powershell");
}
export { Npt };
