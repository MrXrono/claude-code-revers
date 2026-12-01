// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hf } from "/$bunfs/root/chunk-09sg9z2y.js";
import { fBo } from "/$bunfs/root/chunk-2vxwcwrj.js";
import { R1e } from "/$bunfs/root/chunk-jmbshynj.js";
import { Ybt } from "/$bunfs/root/chunk-jevfesmq.js";
import { posix as _ } from "path";
var l = "/mnt/user-data/working",
  WUi = _.join(l, R1e),
  x4t = 32,
  C1e = 524288,
  CRo = 2097152,
  GUi = 200,
  a = 237,
  p = 4,
  qDe = "CLAUDE.md",
  oht = "rules",
  P4t = "output-styles",
  JKn = "settings.json",
  e = ".md",
  E =
    /[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800\u{1D159}\u2024-\u2026\u2044\u2215\u2216\u2236\u2571\u2572\u27CB\u27CD\u29F5\u29F8\u29F9\u02D0\u05C3\u0589\uA789\uFE13\uFE52\uFE55\uFE68\uFF0E\uFF0F\uFF1A\uFF3C\uFF61\u3002]|(?!\u0020)\p{Zs}/u,
  c = /^\p{M}/u;
function d(t) {
  return (
    t !== "" &&
    t === t.trim() &&
    Buffer.byteLength(t, "utf8") <= a &&
    !t.startsWith(".") &&
    !Ybt(t) &&
    !t.includes("\\") &&
    !E.test(t) &&
    !c.test(t) &&
    !t.endsWith("~") &&
    !t.endsWith(".swp") &&
    !t.endsWith(".tmp")
  );
}
function r(t) {
  return t.length > e.length && t.endsWith(e);
}
function RRo(t) {
  return fBo(t);
}
function M(t) {
  return r(RRo(t));
}
function rht(t) {
  if (t.length > GUi || !Hf(t) || t.normalize("NFC") !== t) return null;
  let n = t.split("/");
  if (!n.every(d)) return null;
  let [i, ...o] = n;
  if (o.length === 0) return i === qDe ? "claude_md" : null;
  let u = o.slice(0, -1),
    s = o.at(-1) ?? "";
  if (!r(s) || u.some(M)) return null;
  if (o.length > p) return null;
  return i === oht ? "rule" : i === P4t ? "output_style" : null;
}
function QKn(t) {
  return rht(t) !== null;
}
function ogn(t) {
  let n = rht(t);
  return n === null ? null : { destination: t, kind: n };
}
export { WUi, x4t, C1e, CRo, GUi, qDe, oht, P4t, JKn, RRo, rht, QKn, ogn };
