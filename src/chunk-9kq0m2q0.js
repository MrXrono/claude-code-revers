// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Ug, Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
var zy = (s = "agent") =>
  Mi(
    "vcs.isolate",
    { for: s },
    Z().loadedModules.filter(
      (o) => !Ug(o) && o.standingFor("vcs.isolate").some(({ pattern: t }) => t.startsWith("vcs.")),
    ),
  );
export { zy };
