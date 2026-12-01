// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function Cxt(a) {
  let d = v(4),
    { children: r } = a;
  if (et()) {
    let o;
    if (d[0] !== r) (o = e(g, { "aria-role": "blockquote", children: r })), (d[0] = r), (d[1] = o);
    else o = d[1];
    return o;
  }
  let o;
  if (d[2] !== r)
    (o = e(g, {
      borderStyle: "single",
      borderLeft: !0,
      borderRight: !1,
      borderTop: !1,
      borderBottom: !1,
      borderDimColor: !0,
      paddingLeft: 1,
      children: r,
    })),
      (d[2] = r),
      (d[3] = o);
  else o = d[3];
  return o;
}
export { Cxt };
