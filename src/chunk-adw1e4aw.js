// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hr, _po, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Ep } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { uk } from "/$bunfs/root/chunk-6jg5rae5.js";
import { basename as a, dirname as c } from "path";
var lka = 6;
function j8e(e) {
  return e.endsWith(".meta.json") ? UA(e) : void 0;
}
function UA(e) {
  let d = a(e);
  if (_po(d)) return;
  let s = Ep(),
    t = [d],
    n = c(e);
  while (n !== s && t.length <= lka + 1) {
    let f = c(n);
    if (f === n) return;
    t.unshift(a(n)), (n = f);
  }
  let [r, i, ...o] = t;
  if (n !== s || r === void 0 || i === void 0 || !Hr(r) || !Hr(i) || o.length === 0 || !o.every(Hr))
    return;
  let u = ut.sidecar(r, i, o);
  return uk(u) === void 0 ? u : void 0;
}
function lqo(e) {
  return typeof e === "string" ? UA(e) : e.key;
}
export { lka, j8e, UA, lqo };
