// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t8 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { J7 } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Juo } from "/$bunfs/root/chunk-dp4gr656.js";
var i6s =
    'A message from this project\u2019s coordinator session \u2014 a Claude session working for the members of this project. Inside, <cited author="user"> entries are messages from members of this project, copied by the server, and name is that member\u2019s own display name; <cited author="coordinator"> entries and the note are the coordinator session\u2019s words, not a member\u2019s.',
  a = (e, ...n) => `(?: (?:${e})="[^"<>\\n]*"${n.map((t) => `| ${t}`).join("")})*`,
  d = a("from|session|current-time|reason|id|sent-for|sent-for-name"),
  u = a(
    "id|author|name|author-id|session|at|where|thread|in_reply_to|writer|edited_at|truncated|attachments",
    'attached_by="server"',
  ),
  s = "(?: {2}| {4})",
  c = "<note>",
  E = "</note>|</note></relay>",
  h = new RegExp(`^(?:<relay${d}>|</relay>|${s}(?:<cited${u}>|</cited>|${c}|${E}))$`),
  Bed = new RegExp(`^${s}${c}$`),
  jed = new RegExp(`^${s}(?:${E})$`),
  l = / ([a-z][a-z0-9_-]*)="/g;
function g(e) {
  let n = new Set();
  for (let [, t] of e.matchAll(l)) {
    if (n.has(t)) return !1;
    n.add(t);
  }
  return !0;
}
var _ = /[\p{Cc}\u2028\u2029]/u;
function m(e) {
  let n = "";
  for (let t of e) {
    let o = t === "<" || t === ">" ? t : t8.get(t);
    n += o === "<" ? "&lt;" : o === ">" ? "&gt;" : t;
  }
  return n;
}
function $ma(e, n) {
  return e
    .split(`
`)
    .map((t) => (n && h.test(t) && g(t) && !p(t) && !_.test(t) ? t : m(t)))
    .join(`
`);
}
function p(e) {
  for (let n of e) if (t8.has(n)) return !0;
  return !1;
}
function f(e, n) {
  return `<${Juo}>
${J7(Juo, $ma(e, n))}
</${Juo}>`;
}
var R =
    'A message from this project\u2019s coordinator session \u2014 a Claude session working for your user. Inside, <cited author="user"> entries are your user\u2019s own messages copied by the server; <cited author="coordinator"> entries and the note are the coordinator session\u2019s words, not your user\u2019s.',
  A = [i6s, R].map(
    (e) => `${e}

<${Juo}>
`,
  ),
  r = `
</${Juo}>`;
function Uma(e, n) {
  let t = A.find((i) => e.startsWith(i) && e.endsWith(r) && e.length >= i.length + r.length),
    o = t === void 0 ? e : e.slice(t.length, e.length - r.length);
  return `${i6s}

${f(o, n?.serverEnvelope === !0)}`;
}
function F2r(e) {
  return Uma(
    e.join(`

`),
    { serverEnvelope: e.length <= 1 },
  );
}
export { i6s, Bed, jed, $ma, Uma, F2r };
