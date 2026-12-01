// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { st } from "/$bunfs/root/chunk-1qref4py.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
var e = "claudecode/editResult",
  l = "1";
function Ahi(o, t) {
  return o === st && Oe(t) && t[e] === l;
}
async function Chi(o, t) {
  if (o.isError === !0 || t.subagentFrameResult === void 0) return o;
  try {
    if ((await t.subagentFrameResultHolds?.()) === !1) return o;
  } catch (r) {
    return (i(r), o);
  }
  return { ...o, _meta: { ...o._meta, [e]: t.subagentFrameResult } };
}
export { Ahi, Chi };
