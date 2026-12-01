// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { wl } from "/$bunfs/root/chunk-mfp2zpxg.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { av } from "/$bunfs/root/chunk-55syv7rt.js";
function d(h) {
  return h.startsWith(".");
}
function kun(g) {
  let f = v(8),
    { place: o, files: t } = g;
  if (t.length === 0) {
    return null;
  }
  let s;
  if (f[0] !== t) (s = av(t)), (f[0] = t), (f[1] = s);
  else s = f[1];
  let c;
  if (f[2] !== o || f[3] !== s)
    (c = r(n, { children: ["Trusting ", o, " loads ", s, "."] })),
      (f[2] = o),
      (f[3] = s),
      (f[4] = c);
  else c = f[4];
  let i = c,
    a;
  if (f[5] !== t || f[6] !== i)
    (a = t.every(d) ? i : e(wl, { multiline: !0, children: i })),
      (f[5] = t),
      (f[6] = i),
      (f[7] = a);
  else a = f[7];
  return a;
}
export { kun };
