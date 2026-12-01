// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Get } from "/$bunfs/root/chunk-az2d84zr.js";
var n = f(() =>
    o()
      .regex(/^[A-Za-z_][A-Za-z0-9_]{0,31}$/)
      .refine((r) => !(r in Object.prototype)),
  ),
  a = f(() => I(Ne({ arg: n(), local: n(), ref: n() })).length(1));
function syn(r) {
  let t = a().safeParse(r?.[Get]);
  if (!t.success) return;
  let [e] = t.data;
  return e !== void 0 && e.local !== e.ref ? e : void 0;
}
export { syn };
