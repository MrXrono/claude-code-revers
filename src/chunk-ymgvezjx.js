// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Upo, ls, Ph, Ru, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { tnn } from "/$bunfs/root/chunk-jcvt2azr.js";
function r() {
  if (Ph() || vS()) return null;
  if (Tn()) {
    let t = ls();
    if (t === void 0 || !t.startsWith("remote") || Upo.has(t)) return null;
    return tnn() ? null : "cloud";
  }
  if (s.CLAUDE_CODE_REMOTE) return null;
  return Ru() ? "desktop" : null;
}
function iqr() {
  return s.CLAUDE_CODE_ARTIFACT_SHARE === !0 && r() !== null;
}
export { iqr };
