// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { link as s, lstat as o } from "fs/promises";
async function _zt(r, e, i = !1) {
  let n;
  try {
    return (await s(r, e), !0);
  } catch (t) {
    n = t;
  }
  let a = await o(e).catch((t) => {
    if (q(t)) return;
    throw t;
  });
  if (a?.isFile() || (i && a !== void 0)) return !1;
  if (i) throw n;
  return (await Pa(r, e), !0);
}
export { _zt };
