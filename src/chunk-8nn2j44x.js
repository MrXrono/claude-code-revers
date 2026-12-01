// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { MMe } from "/$bunfs/root/chunk-39zhzpj4.js";
import { Xhi } from "/$bunfs/root/chunk-dfhe0va7.js";
var eAe = "repo_rules_unread";
function JBd(e, o) {
  let t = MMe(e, o.meta);
  return t instanceof Promise ? t.then((r) => s(r, o)) : s(t, o);
}
function s(e, o) {
  if (e.refused !== void 0)
    return (
      (e.refused.cause === "repo_rules_read_failed" ? m : a)(
        "mcp_serve_file_call",
        e.refused.cause,
      ),
      eAe
    );
  return e.repoRules === void 0
    ? o.launchPermissionContext
    : n(o.launchPermissionContext, e.repoRules, o);
}
function n(e, o, { session: t }) {
  let r = e ?? Bd();
  return {
    ...r,
    ...Xhi({ alwaysDenyRules: {}, alwaysAskRules: {} }, r, ci(t).originalCwd, o, "upload"),
  };
}
export { eAe, JBd };
