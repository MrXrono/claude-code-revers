// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { yxe, gK } from "/$bunfs/root/chunk-ng8177a5.js";
var e = {
  disabled:
    "The Windows Secondary Logon service (seclogon) is disabled; an administrator must set its startup type to Manual (`sc.exe config seclogon start= demand`). The sandbox cannot start without it.",
  missing:
    "The Windows Secondary Logon service (seclogon) is not present on this machine; the sandbox cannot start without it.",
};
function GAr(n) {
  return n?.seclogon === "disabled" || n?.seclogon === "missing" ? e[n.seclogon] : void 0;
}
async function zAr() {
  if (E() !== "windows") return;
  let n = await yxe({ srtWin: gK() }).catch((o) => {
    t(`[sandbox] could not read the sandbox status: ${d(o)}`, { level: "error" });
    return;
  });
  return GAr(n?.user);
}
export { GAr, zAr };
