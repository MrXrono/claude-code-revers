// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Bpo, El, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { u9r, WR, VT, Rd, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Kl } from "/$bunfs/root/chunk-br9k2f97.js";
import { R$, otn } from "/$bunfs/root/chunk-cjbjkwqk.js";
var VJl = "claude-opus-4-8";
function qJl() {
  return S("tengu_amber_redwood2", "") || S("tengu_amber_redwood3", "");
}
var i = "tengu_goofy_jellyfish";
function YJl() {
  return S(i, "");
}
var u = "tengu_jaunty_breeze",
  XJl = "claude-opus-5-5",
  a = 300000;
function JJl() {
  let e = S(u, 0);
  return typeof e === "number" && Number.isInteger(e) && e >= a && e < 1e6 ? e : 0;
}
function n() {
  return Boolean(Le(process.env.DISABLE_COMPACT) || s.DISABLE_AUTO_COMPACT);
}
function dg() {
  if (n()) return !1;
  return Kl("autoCompactEnabled", !0).value;
}
function qHe() {
  return Kl("idleCompaction", !0).value;
}
function xJt() {
  return Kl("precomputeCompactionEnabled", !0).value;
}
function Kzr() {
  return ge("flagSettings")?.precomputeArmTokens ?? 1 / 0;
}
function Dpa() {
  if (n()) return !1;
  let e = Kl("autoCompactEnabled", !0);
  if (e.value) return !1;
  if (e.source === "userSettings") return !0;
  if (e.source === "legacyGlobalConfig") return Yt("userSettings");
  return !1;
}
class r {
  latched = void 0;
  isOpen() {
    return ((this.latched ??= S("tengu_reactive_compact_remote", otn())), this.latched);
  }
  reset() {
    this.latched = void 0;
  }
}
var l = new r();
function hB() {
  if (s.CLAUDE_CODE_REMOTE) {
    if (!l.isOpen()) return !1;
  }
  return !0;
}
function aRn() {
  return S("tengu_hidden_frog", !0);
}
function PJt() {
  return s.CLAUDE_CODE_REMOTE && S(u9r, !1);
}
function AGo() {
  return S("tengu_generic_papert", Bpo() && !vS() && R$());
}
function QJl() {
  return S("tengu_virtual_quiche", !1);
}
function ZJl() {
  return S("tengu_wobbly_sundae", !1);
}
function eQl() {
  return S("tengu_linked_shore", Bpo() && !vS() && R$());
}
function tQl() {
  return S("tengu_hazy_prism", !1);
}
function _4s() {
  return S("tengu_valiant_teapot", !1);
}
function FZn() {
  return S("tengu_soft_spark", otn());
}
function nQl() {
  return s.CLAUDE_CODE_REMOTE && S("tengu_typed_snail", !1);
}
function oQl() {
  return S("tengu_tidy_thimble", !1);
}
function rQl() {
  return S("tengu_sleepy_ripple", !0);
}
function sQl() {
  return S("tengu_mossy_sky", !1);
}
function Lpa() {
  return S("tengu_serene_rain", !1) && xJt();
}
function iQl() {
  let e = S("tengu_spare_attic", 0);
  return typeof e === "number" ? e : 0;
}
var t = "tengu_binary_music";
function aQl() {
  if (ye()) return El() && Rd() && ge("flagSettings")?.autoCompactRaisedForLoad === !0;
  let e = WR(t) ? S(t, {}) : Rd() && VT(t);
  return typeof e === "object" && e !== null && "arm" in e && e.arm === "offer";
}
var lQl = "tengu_nested_kite";
function S4s(e) {
  return S("tengu_scalable_meteor", !1) ? { byCharacterKind: e } : e;
}
function dQl() {
  let e = s.CLAUDE_CODE_ELEGANT_MIST ?? S("tengu_elegant_mist", "off");
  return e === "messages" || e === "messages_and_replies" ? e : void 0;
}
function cQl() {
  return S("tengu_dapper_fountain", !0);
}
function uQl() {
  return s.CLAUDE_CODE_INDEXED_SALAMANDER ?? S("tengu_indexed_salamander", !1);
}
function fQl() {
  return S("tengu_reflective_thimble", !0);
}
function pQl() {
  return S("tengu_sorted_hopper", !1);
}
function mQl() {
  return S("tengu_partitioned_brook", !1);
}
function hQl() {
  return S("tengu_wise_pillow", !1);
}
function gQl() {
  return S("tengu_gleaming_spring", !1);
}
function yQl() {
  return S("tengu_flickering_nest", !1);
}
function _Ql() {
  return S("tengu_groovy_eclipse", !1);
}
var p = "tengu_wise_comet";
function SQl(e) {
  let o = s.CLAUDE_CODE_WISE_COMET;
  if (o !== void 0) return { strip: o, source: "env" };
  if (e !== "adaptive") return { strip: !1, source: "thinking_type" };
  return { strip: S(p, !1), source: "flag" };
}
var c = new Set([
  "prompt_suggestion",
  "away_summary",
  "agent_summary",
  "resume_cache_warm",
  "hook_prompt",
  "comparison_fork",
]);
function Mwt(e) {
  return e !== void 0 && c.has(e);
}
var _ = new Set(["side_question", "app_side_question", "extract_memories"]);
function w4s(e) {
  return e !== void 0 && _.has(e);
}
function $Zn(e) {
  return e === "compact";
}
export {
  VJl,
  qJl,
  YJl,
  XJl,
  JJl,
  dg,
  qHe,
  xJt,
  Kzr,
  Dpa,
  hB,
  aRn,
  PJt,
  AGo,
  QJl,
  ZJl,
  eQl,
  tQl,
  _4s,
  FZn,
  nQl,
  oQl,
  rQl,
  sQl,
  Lpa,
  iQl,
  aQl,
  lQl,
  S4s,
  dQl,
  cQl,
  uQl,
  fQl,
  pQl,
  mQl,
  hQl,
  gQl,
  yQl,
  _Ql,
  SQl,
  Mwt,
  w4s,
  $Zn,
};
