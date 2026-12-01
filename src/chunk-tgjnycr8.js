// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nH } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { c0t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { fd } from "/$bunfs/root/chunk-jgkena3t.js";
import { xKn } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { qAe, Wpe, e$i, t$i, vKn } from "/$bunfs/root/chunk-gy3w66hq.js";
function Wjn() {
  return xKn() || c0t("auto_mode_off") || vKn() || c0t("unattended_serving_off");
}
function Gjn(n) {
  try {
    if (xKn()) return nH() === "settings" ? "settings" : "breaker";
    if (c0t("auto_mode_off")) return "settings";
    let e = c0t("unattended_serving_off");
    if (!vKn(n) && !e) return "none";
    if (Wpe() || e) return "consent_forced_off";
    let t = qAe();
    if (t === "declined") return "consent_declined";
    if (t === "accepted" || e$i()) return "consent_unknown";
    return t$i() ? "sandbox_off" : "consent_unset";
  } catch {
    return "consent_unknown";
  }
}
function Dvi(n) {
  let e = Gjn();
  if (e === "none") return;
  return {
    key: `served-auto-off-${e === "consent_unset" || e === "consent_declined" ? "consent" : e}`,
    text: fd.auto_off_notice(n, fd[`auto_off.reason.${e}`]),
  };
}
export { Wjn, Gjn, Dvi };
