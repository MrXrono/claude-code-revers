// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { lTe } from "/$bunfs/root/chunk-d7jxdbsq.js";
var s = /[\x7f-\x9f]/g,
  o = (e) => e.replace(s, (n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`),
  c = /[\x00-\x1f\x7f-\x9f]/g;
function tEr(e) {
  return e.replace(c, "");
}
function Pgn(e, { verbose: n }) {
  if (Object.keys(e).length === 0) return "";
  let r = lTe(e);
  if (r !== null) return r;
  return Object.entries(e)
    .map(([t, i]) => UCs(t, i, { verbose: n }))
    .join(", ");
}
function UCs(e, n, { verbose: r }) {
  let t = o(y(n));
  return `${o(ts(e).slice(1, -1))}: ${t}`;
}
export { tEr, Pgn, UCs };
