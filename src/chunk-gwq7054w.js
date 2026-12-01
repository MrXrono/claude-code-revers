// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, Bf, F_, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
function C(g) {
  return g !== "" && !p(g);
}
function u(a, h) {
  return r(
    Bf,
    { children: [h > 0 && e(n, { dimColor: !0, children: " \xB7 " }), a] },
    F_(a) ? (a.key ?? h) : h,
  );
}
function ft(d) {
  let m = v(5),
    { children: t } = d,
    i,
    l;
  if (m[0] !== t) {
    l = to;
    q: {
      let s = ww.toArray(t).filter(C);
      if (s.length === 0) {
        l = null;
        break q;
      }
      i = s.map(u);
    }
    (m[0] = t), (m[1] = i), (m[2] = l);
  } else (i = m[1]), (l = m[2]);
  if (l !== to) return l;
  let y;
  if (m[3] !== i) (y = e(de, { children: i })), (m[3] = i), (m[4] = y);
  else y = m[4];
  return y;
}
function p(d) {
  return F_(d) && [d.props.chord].flat().every((t) => t === "");
}
export { ft };
