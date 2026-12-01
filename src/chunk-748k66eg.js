// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { GZo } from "/$bunfs/root/chunk-hh04f5zh.js";
function nFt(t, i) {
  let n = t.get(i);
  if (n) return n;
  let e = l(i),
    o;
  for (let [c, s] of t) {
    let r = l(c);
    if (!r.includes("*")) {
      if (r === e) return s;
    } else if (o === void 0 && f(r, e)) o = s;
  }
  return o;
}
function l(t) {
  if (!t.startsWith("domain:")) return t;
  return `domain:${t
    .slice(7)
    .toLowerCase()
    .replace(/(?<=[^*.])\.+(?=(:\d+)?$)/, "")}`;
}
var a = ".:";
function f(t, i) {
  if (!t.startsWith("domain:") || !i.startsWith("domain:")) return !1;
  if (t === "domain:*") return !0;
  let n = u(t.slice(7)),
    e = u(i.slice(7));
  if (!n.startsWith("*.")) return GZo(n, e, a);
  let o = n.slice(2),
    c = 1;
  for (let m of o) if (a.includes(m)) c++;
  let s = e.length;
  while (c > 0 && s > 0) if ((s--, a.includes(e.charAt(s)))) c--;
  let r = e.slice(0, s + 1);
  return (
    c === 0 &&
    !r.startsWith(".") &&
    !r.includes("..") &&
    !r.includes(":") &&
    GZo(o, e.slice(s + 1), a)
  );
}
function u(t) {
  return t.replace(/[^\0-\x7f]/g, (i) => {
    let n = i.toUpperCase();
    return n.length === 1 && n.charCodeAt(0) > 127 ? n : i;
  });
}
function wtd(t, i) {
  let n = l(`domain:${t}`),
    e = l(`domain:${i}`);
  return n.includes("*") ? f(n, e) : n === e;
}
export { nFt, wtd };
