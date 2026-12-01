// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
function c() {
  return import.meta.require("/$bunfs/root/chunk-xw82qkhb.js");
}
async function tc(e, i) {
  let o = await c().lock(e, i);
  return Object.assign(o, { [Symbol.asyncDispose]: o });
}
function $Zr(e, i) {
  let o = c().lockSync(e, i);
  return Object.assign(o, { [Symbol.dispose]: o });
}
function iEd(e, i) {
  return c().check(e, i);
}
async function vp(e, i) {
  if (!e) return;
  try {
    await e();
  } catch (o) {
    let n;
    try {
      let r = b(o);
      n =
        r === "ERELEASED" || r === "ENOTACQUIRED"
          ? `lock was no longer held at release (${r}); the locked section may have run without exclusivity`
          : `lock directory could not be removed and is left to go stale: ${d(o)}`;
    } catch {
      n = "lock release rejected with a value that cannot be described";
    }
    t(`${i}: ${n}`, { level: "warn" });
  }
}
export { tc, $Zr, iEd, vp };
