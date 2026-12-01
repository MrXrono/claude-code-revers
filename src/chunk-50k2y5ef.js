// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { vae } from "/$bunfs/root/chunk-spp0288m.js";
import { nI, SKe } from "/$bunfs/root/chunk-we8hdwty.js";
import { Ow, Ft, FZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { bZ, sXe } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Ww, jC } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { W8e } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { IS } from "/$bunfs/root/chunk-48jftcjh.js";
import { pve } from "/$bunfs/root/chunk-mkxnexwf.js";
import { vIe } from "/$bunfs/root/chunk-4qn9z8xb.js";
function Fst() {
  return IS() && Ww() === void 0 && !jC() && !s.CLAUDE_CODE_SYNC_SESSION_REFS;
}
function xpa() {
  if (Ww() !== void 0 || vIe() || vae() || !Un()) return [];
  try {
    return pve()?.map((n) => n.toLowerCase()) ?? (bZ().length > 0 ? [] : void 0);
  } catch {
    return [];
  }
}
function LYe() {
  let e = xpa();
  if (e !== void 0 && new Set(e).size < 2) return e.slice(0, 1);
  let n = FZo();
  return n === void 0 || e?.includes(n) === !1 ? [] : [n];
}
var o = () => sXe().some((e) => e.syncClaudeAiPlugins === !1);
function i(e) {
  let n = nI("allow_account_plugins_sync");
  return n === "unregistered" ? e : n === "org_denied" || (n === "latched" && SKe());
}
function BGe({ whenUnreadable: e = !0 } = {}) {
  return [o, i].some((n) => {
    try {
      return n(e);
    } catch (r) {
      return (t(`plugin sync deny not read: ${d(r)}`, { level: "error" }), e);
    }
  });
}
var iRn = (e) =>
  (Ow(e.source, e.installationPreference) ||
    (e.requiredByOrganization === !0 && e.modulePath !== void 0)) &&
  !W8e(e.path, !0);
function ace(e, n) {
  let r = Z().deliveredCopyProofs.get(Ft(e));
  return r !== void 0 && (n === void 0 || n === r.path) && LYe().includes(r.organization);
}
export { Fst, xpa, LYe, BGe, iRn, ace };
