// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dmo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { to } from "/$bunfs/root/chunk-wk2fs3n6.js";
function Ga(l) {
  let o = v(10),
    { error: r } = l,
    c,
    i;
  if (o[0] !== r) {
    i = to;
    x: {
      let g = r ? d(r).trim() : "";
      if (g === "") {
        i = null;
        break x;
      }
      c = dmo(g);
    }
    (o[0] = r), (o[1] = c), (o[2] = i);
  } else (c = o[1]), (i = o[2]);
  if (i !== to) return i;
  let [f, t] = c,
    s;
  if (o[3] !== t) (s = t !== "" && e(Ro, { children: t })), (o[3] = t), (o[4] = s);
  else s = o[4];
  let m;
  if (o[5] !== f) (m = e(Ro, { children: f })), (o[5] = f), (o[6] = m);
  else m = o[6];
  let u;
  if (o[7] !== s || o[8] !== m)
    (u = e(rt, { status: "error", detail: s, children: m })), (o[7] = s), (o[8] = m), (o[9] = u);
  else u = o[9];
  return u;
}
export { Ga };
