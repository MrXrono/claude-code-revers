// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { mt, uD } from "/$bunfs/root/chunk-n8pccja5.js";
import { Lge } from "/$bunfs/root/chunk-88t0xg7c.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { JM, gXn, j9t } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { vs, ia, Gi, SQ } from "/$bunfs/root/chunk-w7t30t52.js";
import { DC } from "/$bunfs/root/chunk-cgb727be.js";
import { Va } from "/$bunfs/root/chunk-s85074e6.js";
import { bQt } from "/$bunfs/root/chunk-qeqysmdn.js";
import { kC, T5, Tme } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $O, gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { kit } from "/$bunfs/root/chunk-xpr6x0vd.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
function z_s(e) {
  return (mt(e, Ee) && !gc()) || (mt(e, kt) && !$O());
}
function O(e) {
  return e.isMcp !== !0 && (mt(e, Tr) || mt(e, DC));
}
function f(e, r) {
  let s = Lge();
  try {
    return (
      s === "unreadable" ||
      (s.PreToolUse ?? []).some(
        ({ matcher: t, hooks: i }) => kit(t, r) && (!kit(t, e) || i.some((n) => n.if !== void 0)),
      )
    );
  } catch {
    return !0;
  }
}
function JWd(e, r, s) {
  return e.some((t) => t.isMcp !== !0 && mt(t, fr)) ? wPt(e, r, s) : [];
}
function wPt(e, r, s) {
  let t = j9t(
      JM(
        Tme().filter((o) => !z_s(o)),
        r,
      ),
    ),
    i = s === void 0 ? t : t.filter((o) => s.has(o.name)),
    n = s !== void 0 && kC() && !i.some((o) => mt(o, Ee)),
    u = i.filter((o) => !bQt(o.name) || (n && (mt(o, sr) || mt(o, vo)))),
    T = new Set(e.map((o) => o.name)),
    l = e.filter((o) => !mt(o, fr) && (o.isMcp === !0 || !mt(o, Va)) && !uD(o) && !O(o));
  for (let o of u) if (!T.has(o.name)) l.push(o);
  if (!l.some((o) => o.isMcp !== !0 && mt(o, Ee))) return l;
  let a = r.toolAliases ?? {},
    c =
      [Ee, xe].some((o) => Object.hasOwn(a, o) && a[o] !== o) ||
      gXn(r, [...ia(r), ...vs(r)]) !== null,
    m = l.find((o) => o.isMcp !== !0 && mt(o, xe)),
    p = (o) =>
      f(o, Ee) && (m === void 0 || Gi(r, m) !== null || SQ(r, m, "ask").size > 0 || f(o, xe)),
    d = T5();
  return l.filter(
    (o) => o.isMcp === !0 || !d.has(o.name) || !(c || p(o.underlyingV1ToolName ?? o.name)),
  );
}
export { z_s, JWd, wPt };
