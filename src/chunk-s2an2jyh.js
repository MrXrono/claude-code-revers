// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xd } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { GWt, ipo } from "/$bunfs/root/chunk-16pxay6h.js";
import { o2r } from "/$bunfs/root/chunk-hftskd6q.js";
import { Iue, u$e, srn, gQr, KLn, Qoi } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Uwe, $k } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Hxo } from "/$bunfs/root/chunk-ap85775a.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
function m(t) {
  if (!("scope" in t)) return;
  let n = t.scope;
  return Uwe.find((e) => e === n);
}
function eLe(t, n, e) {
  let r = xd(n),
    i = C(t, n);
  if (i === void 0 && m(n)) return e?.detail === "origin" ? void 0 : u$e(n);
  return gQr({ authoredUnexpanded: i, expanded: n, cliOwned: r, detail: e?.detail });
}
function C(t, n) {
  let e = m(n);
  if (e === void 0) return;
  try {
    let r = $k(e, { expandVars: !1 }).servers[t];
    return r && vji(r, n) ? r : void 0;
  } catch {
    return;
  }
}
function vji(t, n) {
  if ((t.type ?? "stdio") !== (n.type ?? "stdio")) return !1;
  let e = Iue(t),
    r = Iue(n);
  if (e !== null || r !== null) {
    if (
      !(() => {
        if (e === null || r === null) return !1;
        let s = ipo(e),
          c = KLn(e, s),
          l = KLn(r),
          h = (M) => GWt(M).every((y) => y === "");
        if (h(e)) return !0;
        if (c.scheme === "" && h(c.authority)) return u(e, r);
        let p = KLn(s).authority.lastIndexOf("@"),
          d = l.authority.lastIndexOf("@");
        if ((p === -1) !== (d === -1)) return !1;
        if (c.scheme === "") return l.scheme === "" && !Qoi(r) && u(e, r);
        if (l.scheme === "") return !1;
        return (
          u(c.scheme.toLowerCase(), l.scheme.toLowerCase()) &&
          (p === -1 || u(c.authority.slice(0, p), l.authority.slice(0, d))) &&
          u(c.authority.slice(p + 1), l.authority.slice(d + 1)) &&
          u(c.rest, l.rest)
        );
      })()
    )
      return !1;
  }
  let i = srn(t),
    o = srn(n);
  if (i !== null || o !== null) {
    if (i === null || o === null || i.length !== o.length || !i.every((f, s) => u(f, o[s] ?? "")))
      return !1;
  }
  return S(a(t, "headers"), a(n, "headers")) && S(a(t, "env"), a(n, "env"));
}
function a(t, n) {
  let e = it(t, n);
  return e && typeof e === "object" ? e : void 0;
}
function S(t, n) {
  let e = Object.entries(t ?? {}),
    r = n ?? {};
  if (e.length !== Object.keys(r).length) return !1;
  return e.every(([i, o]) => typeof r[i] === "string" && u(o, r[i]));
}
function u(t, n) {
  let e = GWt(t);
  if (e.length === 1) return t === n;
  let r = e[0] ?? "",
    i = e.at(-1) ?? "";
  if (!n.startsWith(r) || !n.endsWith(i)) return !1;
  let o = r.length,
    f = n.length - i.length;
  for (let s = 1; s < e.length - 1; s++) {
    let c = e[s] ?? "",
      l = n.indexOf(c, o);
    if (l === -1 || l + c.length > f) return !1;
    o = l + c.length;
  }
  return o <= f;
}
function Tg(t, n, e) {
  let r = g(t, n, e),
    i = Hxo(e);
  if (i === void 0) return r;
  let o = e.indexOf(i),
    f = g(t, n, e.slice(0, o)),
    s = g(t, n, e.slice(o + i.length));
  return r.length >= f.length + s.length && r.startsWith(f) && r.endsWith(s) ? `${f}${i}${s}` : r;
}
function g(t, n, e) {
  try {
    return o2r(e, n, eLe(t, n, { detail: "origin" }) ?? u$e(n), C(t, n));
  } catch {
    return "[mcp error detail unavailable: redaction failed]";
  }
}
export { eLe, vji, Tg };
