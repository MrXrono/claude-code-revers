// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i6l, u6l } from "/$bunfs/root/chunk-jgkena3t.js";
import { lBe } from "/$bunfs/root/chunk-m242b2kk.js";
function MUn({ sessionId: s, getAccessToken: i, fetchSession: n, initial: e, createOrigin: a }) {
  if (!lBe()) return;
  let o = !1,
    r = (t) => {
      if (!Array.isArray(t.tags)) throw Error("the session came without a readable tag list");
      return i6l(t, o);
    };
  return u6l({ ...(e && { initial: e.then(r) }), read: () => n(s, { accessToken: i() }).then(r) });
}
export { MUn };
