// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { posix as o } from "path";
var YDe = ".ccr-seed",
  wbl = 501,
  tVn = o.join(YDe, "manifest.json"),
  S = o.join(YDe, "ready.json"),
  T = o.join(YDe, "laptop.json"),
  x = o.join(YDe, "worker.json"),
  R1e = o.join(YDe, "home", "pack.json"),
  ign = o.join(YDe, "home", "ready.json");
var f = o.join(YDe, "overlay.bundle"),
  s = 256,
  i = 500,
  _ = 4,
  c = 2,
  l = 1,
  r = _ + c + l,
  e = 200,
  E = 2,
  A = Math.min(e, i - r - E - e),
  L = s - r,
  bbl = 400;
function I4t(n) {
  let t = o.join("/", n.replaceAll("\\", "/"));
  return t === `/${YDe}` || t.startsWith(`/${YDe}/`);
}
function ORo(n) {
  return !n.split("/").some((t) => t === "" || t === "." || t === "..");
}
var R = /^\.\.namedfork$/i;
function kbl(n) {
  return n.split("/").some((t) => R.test(t));
}
export { YDe, wbl, tVn, R1e, ign, bbl, I4t, ORo, kbl };
