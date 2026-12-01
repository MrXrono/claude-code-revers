// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { $z } from "/$bunfs/root/chunk-km97xqf9.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { pw } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Zte } from "/$bunfs/root/chunk-mk7zm5hs.js";
function d5s(e) {
  return `Claude requested permissions to use ${e}, but you haven't granted it yet.`;
}
function hce(e) {
  return pw(e);
}
function Bc(e, r) {
  if (r) {
    if (r.type === "classifier")
      return `Classifier '${r.classifier}' requires approval for this ${e} command: ${r.reason}`;
    switch (r.type) {
      case "hook":
        return r.reason
          ? `Hook '${r.hookName}' blocked this action: ${r.reason}`
          : `Hook '${r.hookName}' requires approval for this ${e} command`;
      case "rule": {
        let s = An(r.rule.ruleValue),
          t = hce(r.rule.source);
        return `Permission rule '${s}' from ${t} requires approval for this ${e} command`;
      }
      case "subcommandResults": {
        let s = [];
        for (let [t, o] of r.reasons)
          if (o.behavior === "ask" || o.behavior === "passthrough")
            if (e === "Bash") {
              let { commandWithoutRedirections: i, redirections: n } = Zte(t),
                u = n.length > 0 ? i : t;
              s.push(u);
            } else s.push(t);
        if (s.length > 0) {
          let t = s.length;
          return `This ${e} command contains multiple operations. The following ${P(t, "part")} ${P(t, "requires", "require")} approval: ${s.join(", ")}`;
        }
        return `This ${e} command contains multiple operations that require approval`;
      }
      case "permissionPromptTool":
        return `Tool '${r.permissionPromptToolName}' requires approval for this ${e} command`;
      case "sandboxOverride":
        return "Run outside of the sandbox";
      case "workingDir":
        return r.reason;
      case "safetyCheck":
      case "other":
        return r.reason;
      case "mode":
        return `Current permission mode (${$z(r.mode)}) requires approval for this ${e} command`;
      case "asyncAgent":
        return r.reason;
    }
  }
  return d5s(e);
}
export { d5s, hce, Bc };
