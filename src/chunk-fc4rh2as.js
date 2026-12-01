// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
var yCn =
    "Your organization's web search / connector isolation policy keeps connector data and the internet apart, so web search, web fetch and browser tools are refused while files downloaded from claude.ai connectors may be within this session's reach. Meanwhile, do not reach external addresses any other way either (a shell command such as curl, a browser, or any other tool besides the connectors), and do not send connector data, or anything taken from it, to any external address.",
  UQn =
    "Your organization's web search / connector isolation policy: a later check found no files downloaded from claude.ai connectors within this session's reach, so the earlier reminder about them no longer applies. Web search, web fetch and browser tools are no longer refused for that reason.";
function CGr(e) {
  let t;
  for (let o = e.length - 1; o >= 0; o--) {
    let n = e[o];
    if (n.type !== "attachment" || n.attachment?.type !== "critical_system_reminder") continue;
    if (
      n.attachment.content ===
      "Your organization's web search / connector isolation policy: a later check found no files downloaded from claude.ai connectors within this session's reach, so the earlier reminder about them no longer applies. Web search, web fetch and browser tools are no longer refused for that reason."
    )
      break;
    if (
      n.attachment.content ===
      "Your organization's web search / connector isolation policy keeps connector data and the internet apart, so web search, web fetch and browser tools are refused while files downloaded from claude.ai connectors may be within this session's reach. Meanwhile, do not reach external addresses any other way either (a shell command such as curl, a browser, or any other tool besides the connectors), and do not send connector data, or anything taken from it, to any external address."
    ) {
      if (!n.attachment.connectorDownloadsUnchecked) return "found";
      t = "unchecked";
    }
  }
  return t;
}
function jhe(e, t) {
  let o = e.filter((r) => r.name === t);
  if (o.length > 0) return o;
  let n = Nn(t);
  return e.filter((r) => Nn(r.name) === n);
}
function pst(e) {
  return e.type === "cached" && e.resourcesUnknown === !0;
}
export { yCn, UQn, CGr, jhe, pst };
