// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ip } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { RSa } from "/$bunfs/root/chunk-qg8922hf.js";
import { Joo, a4o } from "/$bunfs/root/chunk-e4ay5vyt.js";
function gol() {
  let e = RSa();
  if (e !== "auto") {
    t(
      `[code-session] move-to-cloud names no permission mode: ${e === void 0 ? "the terminal has reported no mode yet" : `the terminal's last reported mode is ${e}`}`,
    );
    return;
  }
  let o = d();
  if (o?.kill_switch) {
    t(
      "[code-session] move-to-cloud names no permission mode: the kill switch tengu_happy_ocean is served on",
    ),
      n(o);
    return;
  }
  if (o !== void 0) {
    let i = [
      o.auto_mode_off && "auto_mode_off",
      o.settings_unreadable && "settings_unreadable",
    ].filter(Boolean);
    t(`[code-session] move-to-cloud names no permission mode: withheld for ${i.join("; ")}`), n(o);
    return;
  }
  return (t("[code-session] move-to-cloud names auto mode"), n(), "auto");
}
function d() {
  if (S("tengu_happy_ocean", !1)) return { kill_switch: !0 };
  let e = !Joo(xt()) || ip(),
    o = a4o();
  return e || o ? { kill_switch: !1, auto_mode_off: e, settings_unreadable: o } : void 0;
}
function n(e) {
  try {
    l(
      "tengu_teleport_to_cloud",
      e === void 0 ? { action: w("auto_mode_asked") } : { action: w("auto_mode_not_asked"), ...e },
    );
  } catch {}
}
export { gol };
