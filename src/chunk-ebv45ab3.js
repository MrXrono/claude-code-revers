// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { uV } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { uu } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xZe } from "/$bunfs/root/chunk-37jm0nbn.js";
var o = 48;
function hvo(r) {
  return uV(xZe(r))
    .replace(/[\s\u2800]+/g, " ")
    .trim();
}
function Chr(r, t) {
  let n = uu(hvo(t), o, { hard: !0, trim: !0 }).split(`
`);
  return [r, ...n.map((i) => `\u2502 ${i}`)].join(`
`);
}
export { hvo, Chr };
