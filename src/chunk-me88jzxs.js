// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Ug, Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
var gEo = () =>
  Mi(
    "vcs.list",
    {},
    Z().loadedModules.filter(
      (o) => !Ug(o) && o.standingFor("vcs.list").some(({ pattern: s }) => s.startsWith("vcs.")),
    ),
  );
export { gEo };
