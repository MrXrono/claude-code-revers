// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { yC } from "/$bunfs/root/chunk-6pzdfxep.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function T(l, y) {
  let f = l.match(d);
  if (!f) {
    return e(n, { dimColor: !0, children: l }, y);
  }
  let p = f[0];
  let C = f.index ?? 0;
  let N = l.slice(0, C);
  let B = l.slice(C + p.length);
  return r(n, { dimColor: !0, children: [N, e(Rn, { url: p, children: p }), B] }, y);
}
var d = /https?:\/\/\S+/;
function ycn() {
  let o = v(10),
    h;
  if (o[0] === R) (h = oye.getInstance().getStatus()), (o[0] = h);
  else h = o[0];
  let [t, L] = _(h),
    x,
    I;
  if (o[1] === R) (x = () => oye.getInstance().subscribe(L)), (I = []), (o[1] = x), (o[2] = I);
  else (x = o[1]), (I = o[2]);
  if ((D(x, I), !t.isAuthenticating && !t.error && t.output.length === 0)) {
    return null;
  }
  if (!t.isAuthenticating && !t.error) {
    return null;
  }
  let u;
  if (o[3] !== t.output)
    (u = t.output.length > 0 && e(ee, { compact: !0, children: t.output.slice(-5).map(T) })),
      (o[3] = t.output),
      (o[4] = u);
  else u = o[4];
  let a;
  if (o[5] !== t.error) (a = t.error && e(Ga, { error: t.error })), (o[5] = t.error), (o[6] = a);
  else a = o[6];
  let k;
  if (o[7] !== u || o[8] !== a)
    (k = e(g, {
      marginY: 1,
      underFloat: "text",
      children: r(yC, { color: "permission", title: "Sign-in", children: [u, a] }),
    })),
      (o[7] = u),
      (o[8] = a),
      (o[9] = k);
  else k = o[9];
  return k;
}
export { ycn };
