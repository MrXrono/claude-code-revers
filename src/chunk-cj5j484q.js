// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var e = f(() => u({ path: o(), text: o(), chars: T().int().min(0), clipped: M().optional() }));
function dSr() {
  return {
    init_references: u({
      docs: I(e()),
      unavailable: I(u({ path: o(), why: o() })).optional(),
    }).optional(),
  };
}
function eAo() {
  return {
    design_system: u({
      url: o().optional(),
      default: o().optional(),
      title: o().optional(),
      store: M().optional(),
      docs: I(e()).optional(),
      token_files: I(o()).optional(),
      unavailable: o().optional(),
    }).optional(),
  };
}
var t = f(() =>
    u({
      dir: o(),
      files: I(u({ path: o(), bytes: T() })),
      skipped: I(u({ path: o(), reason: o() })),
    }),
  ),
  cSr = f(() =>
    u({
      type: t().optional(),
      system_url: o().optional(),
      system: t().optional(),
      skill_in_result: M(),
      capabilities_skill: M(),
      repl_tool: M().optional(),
    }),
  );
export { dSr, eAo, cSr };
