// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { a8t, Tde } from "/$bunfs/root/chunk-b5wnjpke.js";
import { yhe, cbe, qWe } from "/$bunfs/root/chunk-axthnxg7.js";
var c = ["shift+up", "shift+down", "ctrl+="].map(yhe);
function rpn(e, i) {
  let t = cbe(e, "Chat", i),
    r = t.at(-1) ?? null,
    s = a8t() ?? "",
    n = Tde() !== null || /^(tmux|screen|ssh-session)/.test(s);
  if (!n && s !== "Apple_Terminal") return r;
  return t.findLast((o) => !o.some((p) => c.some((d) => qWe(d, p)))) ?? (n ? r : null);
}
var a = /^served-tip-[a-z0-9]+(?:-[a-z0-9]+)*$/;
var lal = "served-tip-";
function $pt(e) {
  return e.length <= 64 && a.test(e);
}
export { rpn, lal, $pt };
