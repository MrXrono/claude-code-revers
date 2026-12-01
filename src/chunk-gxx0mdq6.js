// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
var s = new Set(["EIO", "ENOTTY", "EBADF"]);
function vA(e, n) {
  if (!("setRawMode" in e) || typeof e.setRawMode !== "function") return;
  try {
    e.setRawMode(n);
  } catch (o) {
    let r = d(o),
      a = b(o);
    if (r.includes("setRawMode failed") || s.has(a ?? "")) {
      t(`setRawMode(${n}) failed on revoked tty: ${r}`);
      return;
    }
    throw o;
  }
}
export { vA };
