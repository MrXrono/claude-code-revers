// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $od, UT } from "/$bunfs/root/chunk-fnbapgj3.js";
import { Zfd, kve, D4, bt, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Dc, ve, Hd, Ls, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
var h = 1568,
  I = { min: 1568, max: 1e5 },
  _ = {
    firstParty: 2000,
    bedrock: 2000,
    vertex: 2000,
    foundry: 2000,
    anthropicAws: 2000,
    anthropicGoogleCloud: 2000,
    mantle: 2000,
    gateway: 2000,
  };
function p(t) {
  return Ls() && S("tengu_mossy_gray", !1) === !0 ? 1 / 0 : _[Hd(t)];
}
function du(t) {
  let i = M(),
    e = t ? bt(t) : void 0,
    n = e ? Dc(e)?.image_limits : void 0,
    a = f(t, e),
    m = p(t),
    g = m,
    u = Math.min(n?.maxWidth ?? UT.maxWidth, m),
    c = Math.min(n?.maxHeight ?? UT.maxHeight, m),
    o = Math.min(r(a.maxWidth, u), g),
    s = Math.min(r(a.maxHeight, c), g),
    x = a.maxImageTokens ?? n?.maxImageTokens,
    d = n?.maxBase64Size ?? i;
  if (x === void 0 && o === UT.maxWidth && s === UT.maxHeight && d === UT.maxBase64Size) return UT;
  return {
    maxWidth: o,
    maxHeight: s,
    maxImageTokens: x,
    rejectMaxWidth: Math.max(u, o),
    rejectMaxHeight: Math.max(c, s),
    maxBase64Size: d,
    targetRawSize: (d * 3) / 4,
  };
}
function b4l(t) {
  let i = t ? bt(t) : void 0,
    e = i ? Dc(i)?.image_limits : void 0;
  if (e?.maxWidth === void 0 || e.maxHeight === void 0) return;
  let n = f(t, i),
    a = Math.min(e.maxWidth, r(n.maxWidth, e.maxWidth)),
    m = Math.min(e.maxHeight, r(n.maxHeight, e.maxHeight));
  if (a <= UT.maxWidth || m <= UT.maxHeight) return;
  return { ...UT, maxWidth: a, maxHeight: m, maxImageTokens: n.maxImageTokens ?? e.maxImageTokens };
}
function f(t, i) {
  let e = i ? D4(i) : void 0;
  return {
    ...(e && Zfd(e.id, e.id)),
    maxImageTokens: kve(e?.runtime?.image_limits?.max_image_tokens, I),
  };
}
function r(t, i) {
  return t === void 0 ? i : Math.max(h, t);
}
function M() {
  if (ve() === "firstParty" && Sa() && S("tengu_crimson_vector", !1)) return $od;
  return UT.maxBase64Size;
}
export { du, b4l };
