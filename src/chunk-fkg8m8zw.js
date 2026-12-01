// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hBs } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { Bdr } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { _Re } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { Rjn } from "/$bunfs/root/chunk-s5ynfprb.js";
import { nAe } from "/$bunfs/root/chunk-ddvgkekq.js";
import { ALt, hL } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { jSl } from "/$bunfs/root/chunk-br7fsq18.js";
import { ckr, OKn, oRo } from "/$bunfs/root/chunk-cdapyfq4.js";
import { D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var a = {
  light: { background: "#f9f9f7", foreground: "#000000" },
  dark: { background: "#1f1f1e", foreground: "#ffffff" },
};
function K7a(i, t, n) {
  if (!n) return;
  let r;
  if (i === "auto") {
    if (t === void 0) return;
    r = t;
  } else r = oRo(i);
  return _Re(r) ? a.light : a.dark;
}
function u() {
  let n = v(4),
    [i, t] = _(ckr),
    r,
    o;
  if (n[0] === R) (r = () => OKn(() => t(ckr()))), (o = []), (n[0] = r), (n[1] = o);
  else (r = n[0]), (o = n[1]);
  D(r, o);
  let m;
  if (n[2] !== i) (m = K7a(Bdr(), i, hBs())), (n[2] = i), (n[3] = m);
  else m = n[3];
  return m;
}
function Ics(i) {
  let m = v(9),
    { children: t, mouseTracking: n, killRing: r } = i,
    o = u(),
    l;
  if (m[0] !== t || m[1] !== r)
    (l = e(Rjn, { handle: r, children: t })), (m[0] = t), (m[1] = r), (m[2] = l);
  else l = m[2];
  let f = l;
  if (ALt()) {
    let s;
    if (m[3] !== n) (s = n ?? hL()), (m[3] = n), (m[4] = s);
    else s = m[4];
    let c;
    if (m[5] !== o || m[6] !== s || m[7] !== f)
      (c = e(nAe, { mouseTracking: s, surface: o, children: f })),
        (m[5] = o),
        (m[6] = s),
        (m[7] = f),
        (m[8] = c);
    else c = m[8];
    return c;
  }
  return f;
}
function N1d() {
  if (jSl()) process.env.CLAUDE_CODE_ALT_SCREEN_FULL_REPAINT ??= "1";
}
export { K7a, Ics, N1d };
