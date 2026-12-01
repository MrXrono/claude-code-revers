// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Y_e, pA, ct } from "/$bunfs/root/chunk-cvwep0y9.js";
var r = "3ab19d7e-9f35-45c2-926e-75e271cc60b3";
function q_e(s) {
  return pA(s.trim(), r);
}
function X$n() {
  let s = process.env.CLAUDE_CODE_REMOTE_SESSION_ID?.trim();
  return s ? pA(s, r) : null;
}
function umi() {
  if (!Le(process.env.CLAUDE_CODE_CHILD_SESSION) || X$n() === null) return !1;
  let s = process.argv ?? [],
    e = s.indexOf("--");
  return (
    !s
      .slice(0, e === -1 ? void 0 : e)
      .some((n, l) =>
        n === "--sdk-url" ? Boolean(s[l + 1]) : n.startsWith("--sdk-url=") && n !== "--sdk-url=",
      ) && !(s[2] === "mcp" && s[3] === "serve")
  );
}
function sor() {
  return umi() && !Le(process.env.CLAUDE_CODE_DISABLE_NESTED_SESSION_ID) ? null : X$n();
}
function uho(s) {
  if (s.toLowerCase().endsWith(".jsonl"))
    return { sessionId: Y_e(), ingressUrl: null, isUrl: !1, jsonlFile: s, isJsonlFile: !0 };
  if (ct(s)) return { sessionId: s, ingressUrl: null, isUrl: !1, jsonlFile: null, isJsonlFile: !1 };
  try {
    let e = new URL(s);
    return {
      sessionId: X$n() ?? pA(e.href, r),
      ingressUrl: e.href,
      isUrl: !0,
      jsonlFile: null,
      isJsonlFile: !1,
    };
  } catch {}
  return null;
}
export { q_e, X$n, umi, sor, uho };
