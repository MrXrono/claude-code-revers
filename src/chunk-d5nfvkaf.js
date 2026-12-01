// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yw, d1t } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { zi } from "/$bunfs/root/chunk-n4zf9tpy.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { IU } from "/$bunfs/root/chunk-7f6bn42b.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
var c = fn(!1);
function tjn(h) {
  let i = v(2),
    { children: o } = h,
    a;
  if (i[0] !== o) (a = e(c.Provider, { value: !0, children: o })), (i[0] = o), (i[1] = a);
  else a = i[1];
  return a;
}
function m() {
  return Se(c);
}
function sg() {
  let a = v(3),
    h = m(),
    o = Se(IU),
    i = zi("app:toggleTranscript", "Global", "ctrl+o");
  if (h || o) {
    return null;
  }
  let t;
  if (a[0] === R) (t = { keyCase: "lower" }), (a[0] = t);
  else t = a[0];
  let d;
  if (a[1] !== i)
    (d = e(n, {
      dimColor: !0,
      children: e(Ae, { chord: i, action: "expand", parens: !0, format: t }),
    })),
      (a[1] = i),
      (a[2] = d);
  else d = a[2];
  return d;
}
function Nc(h) {
  let l = v(11),
    { count: o, unit: i, expandable: a, hiddenChars: t } = h,
    d = i === void 0 ? "line" : i,
    b = a === void 0 ? !1 : a;
  if (o <= 0) {
    return null;
  }
  let p;
  if (l[0] !== o || l[1] !== d) (p = Yw(o, d)), (l[0] = o), (l[1] = d), (l[2] = p);
  else p = l[2];
  let f;
  if (l[3] !== t) (f = t !== void 0 && t >= 1000 && ` (~${d1t(t)} KB)`), (l[3] = t), (l[4] = f);
  else f = l[4];
  let u;
  if (l[5] !== b) (u = b && r(de, { children: [" ", e(sg, {})] })), (l[5] = b), (l[6] = u);
  else u = l[6];
  let C;
  if (l[7] !== p || l[8] !== f || l[9] !== u)
    (C = r(n, { dimColor: !0, children: [p, f, u] })),
      (l[7] = p),
      (l[8] = f),
      (l[9] = u),
      (l[10] = C);
  else C = l[10];
  return C;
}
export { tjn, sg, Nc };
