// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { uI, gVe, Pns } from "/$bunfs/root/chunk-8xgdh2e3.js";
var l = ["dev", "engine", "aot"];
function sfn(n) {
  return l.find((e) => n.includes(`-${e}.`)) ?? null;
}
function Pwo(n) {
  return sfn(n) !== null;
}
function ifn(n, e) {
  if (!n) return !1;
  let t = sfn(n),
    r = sfn(e);
  return t !== null && r !== null && t !== r;
}
var u = new RegExp(`-(?:${l.join("|")})\\.(\\d{8})\\.t(\\d{6})(?:\\.|$)`, "g");
function afn(n) {
  let e;
  for (let i of n.matchAll(u)) e = i;
  let t = e?.[1],
    r = e?.[2];
  if (!t || !r) return null;
  let s = Date.UTC(
    Number(t.slice(0, 4)),
    Number(t.slice(4, 6)) - 1,
    Number(t.slice(6, 8)),
    Number(r.slice(0, 2)),
    Number(r.slice(2, 4)),
    Number(r.slice(4, 6)),
  );
  return new Date(s).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "t") ===
    `${t}t${r}`
    ? s
    : null;
}
function Ntl(n, e) {
  let t = afn(n),
    r = afn(e);
  return t !== null && r !== null && r < t;
}
function jxt(n, e) {
  let t = afn(n),
    r = afn(e);
  if (t !== null && r !== null) {
    if (sfn(n) !== sfn(e)) return !1;
    return t > r;
  }
  if (Pwo(n) || Pwo(e)) return !1;
  return uI(n) !== null && uI(e) !== null && gVe(n, e);
}
function Owo(n, e, t) {
  if (!n) return !1;
  if (n === t) return !0;
  let r = afn(n);
  if (r !== null) return r >= e.commitMs;
  if (Pwo(n)) return !1;
  return uI(n) !== null && Pns(n, e.release);
}
export { sfn, Pwo, ifn, afn, Ntl, jxt, Owo };
