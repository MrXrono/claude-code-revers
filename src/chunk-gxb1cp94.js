// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
V();
var t = fn(void 0);
function yun() {
  return Se(t);
}
function hps(g) {
  let u = v(6),
    { selectionHighlight: o, noticeSystemLines: n, children: i } = g,
    c;
  if (u[0] !== n || u[1] !== o)
    (c = { isQueued: !0, selectionHighlight: o, noticeSystemLines: n }),
      (u[0] = n),
      (u[1] = o),
      (u[2] = c);
  else c = u[2];
  let s = c,
    l;
  if (u[3] !== i || u[4] !== s)
    (l = e(t.Provider, { value: s, children: i })), (u[3] = i), (u[4] = s), (u[5] = l);
  else l = u[5];
  return l;
}
export { yun, hps };
