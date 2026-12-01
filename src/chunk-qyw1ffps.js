// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F5a, zUe } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { Hc, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Qh, gj, Tbe, c3 } from "/$bunfs/root/chunk-ya9crvy2.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { lo, _s, Ti } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Wk, t$ } from "/$bunfs/root/chunk-2n7ver93.js";
var xmt = (() => {
  try {
    return F5a(process.cwd());
  } catch {
    return process.cwd();
  }
})();
function tyl(e, r) {
  let n = zUe();
  if (
    n === null ||
    e === void 0 ||
    s.CLAUDE_CODE_ENVIRONMENT_KIND === "bridge" ||
    Oa(n) ||
    Hc(n) ||
    Wk(e, n) !== "same" ||
    Wk(ke(), r) !== "same"
  )
    return;
  let t = lo(n);
  if (t === null || Wk(t, n) !== "same" || _s(n) !== t) return;
  return Qh(n).canonical ?? void 0;
}
function KSr(e, r) {
  let n = Qh(e),
    t = Qh(r);
  if (c3(n) || c3(t)) return !0;
  if (n.skipped !== t.skipped) return !0;
  return gj(n, t);
}
function nyl(e) {
  if (Oa(e) || Hc(e)) return [];
  let r = Ti(e);
  if (r !== null && r !== void 0) return [r];
  let n = t$(e);
  return n.length > 0 ? n : [e];
}
function oyl(e) {
  if (Oa(e) || Hc(e)) return [];
  let r = Ti(e);
  return r !== null && r !== void 0 ? [r] : t$(e);
}
function vAo(e, r, n) {
  if (r.length === 0) return !1;
  if (
    !r.every((o) => {
      let i = Wk(e, o);
      if (i === "indeterminate") return !1;
      if (i === "same") return !0;
      return !KSr(o, e);
    })
  )
    return !1;
  if (n?.requireCovered === !0) {
    let o = Qh(e);
    if (c3(o)) return !1;
    let i = (a) =>
      a.some((c) => {
        let u = Qh(c);
        if (c3(u)) return !1;
        return Tbe(o, u);
      });
    return (
      i(n.coveredWitnesses ?? r) ||
      i(n.extraCoveredRoots ?? []) ||
      (n.bootLaunchTree !== void 0 && Wk(e, n.bootLaunchTree) === "same")
    );
  }
  return !0;
}
export { xmt, tyl, KSr, nyl, oyl, vAo };
