// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
function Ywe(o) {
  return (
    o.hookCaller === void 0 &&
    o.pluginUnnamed === !0 &&
    (Z().loadedModules.some((n) => !bd(n)) || M9())
  );
}
var iHr =
  "A plugin started or resumed this subagent, or the one that spawned it, and that plugin is not known in this session. It cannot schedule work: nothing would hold that work after a Stop.";
export { Ywe, iHr };
