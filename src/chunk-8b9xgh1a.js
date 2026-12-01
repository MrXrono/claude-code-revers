// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dd } from "/$bunfs/root/chunk-789n3rpq.js";
var F1 = 8;
function jTr(e, n) {
  let o = [],
    t = "",
    r = 0;
  for (let u of e) {
    let s = l(u);
    if (r + s > n && t !== "") o.push(t), (t = ""), (r = 0);
    (t += u), (r += s);
  }
  return (o.push(t), o);
}
function GWi(e, n) {
  let o = [],
    t = "",
    r = 0;
  for (let { segment: u } of dd().segment(e)) {
    let s = 0;
    for (let c of u) s += l(c);
    if (s > n) {
      for (let c of jTr(t + u, n)) o.push(c);
      (t = o.pop() ?? ""), (r = Wet(t));
      continue;
    }
    if (r + s > n && t !== "") o.push(t), (t = ""), (r = 0);
    (t += u), (r += s);
  }
  return (o.push(t), o);
}
function l(e) {
  return e.length === 1 && e < "\x80" ? 1 : 2;
}
function Wet(e) {
  let n = 0;
  for (let o of e) n += l(o);
  return n;
}
export { F1, jTr, GWi, Wet };
