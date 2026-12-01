// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { In, S, hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { If } from "/$bunfs/root/chunk-4he3ta8c.js";
import { $Ko, h8e } from "/$bunfs/root/chunk-qfp8w559.js";
import { R$ } from "/$bunfs/root/chunk-cjbjkwqk.js";
function yl(e = "send") {
  if (e === "send" && hm()) return !1;
  if ((e === "send" || e === "team") && If().messagingBeyondOwnAgentsDisabled) return !1;
  let r = s.CLAUDE_CODE_HARBOR_KITE;
  if (r !== void 0) return Le(r);
  if (E() === "windows" && !S("tengu_harbor_kite_win", !0)) return !1;
  return S("tengu_harbor_kite", !0);
}
function vNe(e) {
  if (h8e("tengu_cuddly_willow", !0)) return !1;
  if (
    e?.flagsSettled === !1 &&
    !($Ko("tengu_cuddly_willow") === !0 && R$()) &&
    In("tengu_cuddly_willow", !0).source === "fallback"
  )
    return !1;
  return S("tengu_cuddly_willow", !0);
}
var oZt = "Cross-session messaging is not available in this session.";
function mge() {
  return S("tengu_ethereal_curry", !0);
}
export { yl, vNe, oZt, mge };
