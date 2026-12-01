// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function ju(p) {
  let i = v(5),
    { children: o, color: l, dimColor: t } = p,
    c;
  if (i[0] === R)
    (c = e(g, {
      "aria-hidden": !0,
      width: 2,
      flexShrink: 0,
      children: e(n, { children: Fe.bullet }),
    })),
      (i[0] = c);
  else c = i[0];
  let d;
  if (i[1] !== o || i[2] !== l || i[3] !== t)
    (d = r(g, {
      flexDirection: "row",
      children: [
        c,
        e(g, {
          flexGrow: 1,
          flexShrink: 1,
          children: e(n, { color: l, dimColor: t, children: o }),
        }),
      ],
    })),
      (i[1] = o),
      (i[2] = l),
      (i[3] = t),
      (i[4] = d);
  else d = i[4];
  return d;
}
export { ju };
