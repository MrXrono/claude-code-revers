// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Yge } from "/$bunfs/root/chunk-8t269xcn.js";
function A4t() {
  if (Yge()) return !1;
  if (!s.CLAUDE_CODE_EXPERIMENTAL_OBSERVER_AGENTS) return !1;
  if (!S("tengu_observer_agents_enabled", !0)) return !1;
  return !0;
}
function Kwl() {
  if (!A4t()) return !1;
  if (!S("tengu_observer_subagent_fanout", !0)) return !1;
  return !0;
}
function Vwl() {
  return S("tengu_keen_umbrella", !1);
}
export { A4t, Kwl, Vwl };
