// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I } from "/$bunfs/root/chunk-43ad939j.js";
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { EF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { g7, dRa, an, ht, zUt, Ove, bt, zf, S, Vt, qw, pei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { jpo } from "/$bunfs/root/chunk-16659z4r.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { uEd, iR, VZr, iXo, FFa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { ykt } from "/$bunfs/root/chunk-bz62xx7s.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { Kt, _M, Do, cc, yO } from "/$bunfs/root/chunk-h56r03bj.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function y(e) {
  return !jpo() && iR(e, "fable_5_2_prompt_bundle") === !0;
}
var V = "tengu_fennel_godwit";
function g6r(e) {
  if (e === void 0) return !1;
  if (iR(bt(e), "opus_5_prompt_bundle", e) !== !0) return !1;
  return !S(V, !1);
}
function _(e) {
  return !jpo() && iR(e, "opus_5_5_prompt_bundle") === !0;
}
var z = new Set([
    "turn_updates",
    "bash_output_audience_note",
    "silent_turn_reminder",
    "thinking_display_updates",
  ]),
  G = new Set(["bison_cairn", "larch_cistern"]),
  Y = new Set(["silent_turn_reminder", "original_games_guidance"]),
  j = new Set([
    "silent_turn_reminder",
    "original_games_guidance",
    "finishing_work_guidance",
    "memory_guidance",
    "timed_silent_turn_reminder",
  ]),
  K = 64,
  Z = "tengu_model_capability_from_client_data",
  h = "tengu_model_capability_off_from_client_data";
function aT(e, n, r, a) {
  if (a !== void 0) return a;
  let d = iR(n, e, r);
  if (d === void 0) return M(e, n, r);
  if (d !== (VZr(n, e, r) === !0 || M(e, n, r)) && iXo(e, n) === void 0) {
    let u = L(e, n, r);
    if (u !== void 0) q(d ? Z : h, e, u);
  }
  return d;
}
function aid(e, n, r) {
  let a = FFa(n);
  return [...(dRa(r, n) ?? []), ...a.keys()]
    .findLast((d) => d.startsWith(e) && a.get(d) !== !1)
    ?.slice(e.length);
}
function q(e, n, r) {
  let a = r.model ?? Do(ht()),
    d = (Eo().clientDataCapabilityLogged ??= new Map()),
    u = B(),
    c = d.get(u);
  if (c === void 0) {
    if (((c = new Set()), d.set(u, c), d.size > K)) {
      let C = d.keys().next().value;
      if (C !== void 0) d.delete(C);
    }
  }
  let g = `${e === h ? "-" : ""}${n}:${a}`;
  if (!c.has(g)) c.add(g), l(e, { capability: p(n), model: an(a) });
}
function A() {
  try {
    return bt(ht());
  } catch {
    return null;
  }
}
function M(e, n, r) {
  return (z.has(e) && ykt(n)) || (G.has(e) && g6r(r)) || (Y.has(e) && _(n)) || (j.has(e) && y(n));
}
function L(e, n, r) {
  if (g7()) return;
  try {
    let a = pei(r ?? (A() === n ? void 0 : n), e);
    return typeof a?.data?.[e] === "boolean" ? a : void 0;
  } catch (a) {
    if (!EF(a, "Config accessed before allowed.")) i(a);
    return;
  }
}
function J(e, n, r) {
  let a = L(e, n, r);
  return a && a.data?.[e] === !0;
}
uEd(J, A);
function lid(e) {
  return !1;
}
function JZt(e) {
  return Kt(e) === "claude-opus-4-8";
}
function Pka(e) {
  return Kt(e) === "claude-fable-5-2";
}
function did(e) {
  return Kt(e) === "claude-mythos-5-2";
}
function cid(e) {
  return !1;
}
function uid(e) {
  return !1;
}
var Q = new Set([
  "claude-opus-4-6",
  "claude-haiku-4-5",
  "claude-opus-4-5",
  "claude-opus-4-1",
  "claude-opus-4-0",
  "claude-sonnet-4-5",
  "claude-sonnet-4-0",
  "claude-3-7-sonnet",
  "claude-3-5-sonnet",
  "claude-3-5-haiku",
]);
function O(e) {
  return Q.has(Kt(e));
}
function fid(e, n) {
  if (n === void 0) return O(e);
  return n.model !== void 0 && O(n.model);
}
var P = "tengu_loggia_roster",
  R = [],
  X = f(() => I(o().trim())),
  D;
function ee() {
  let e = S(P, R),
    n = D;
  if (n !== void 0 && n.raw === e) return n.ids;
  let r = X().safeParse(e);
  if (!r.success)
    t(`GrowthBook: ${P} is not a JSON array of model ids; treating it as empty`, { level: "warn" });
  let a = r.success ? r.data : R;
  return ((D = { raw: e, ids: a }), a);
}
function Oka(e) {
  return ee().some((n) => _M(e, n));
}
function pid() {
  return S("tengu_wondrous_oasis", !1);
}
function mid() {
  return S("tengu_quiet_larch", !1) === !0;
}
function U(e, n) {
  let r = qw()?.[e];
  return (
    typeof r === "object" &&
    r !== null &&
    Object.entries(r).some(([a, d]) => d === !0 && n.includes(a))
  );
}
function hid(e) {
  return s.CLAUDE_CODE_BASALT_COVE || U("basalt_cove", e);
}
var k = "tengu_thrifty_sonic";
function ne() {
  let e = m();
  return g7() ? e.bashFirstSessionAssignmentCompiledOnly() : e.bashFirstSessionAssignment();
}
function N() {
  let e = Jse(ht()),
    n = bt(e),
    r = iR(n, "thrifty_sonic", e);
  if (r === !1) return "none";
  if (ykt(n) || _(n) || qw()?.[k] === !0 || r) return "forced";
  return zUt(e) ? "cohort" : "none";
}
function wqo() {
  if (s.CLAUDE_CODE_THRIFTY_SONIC !== void 0) return s.CLAUDE_CODE_THRIFTY_SONIC;
  switch (ne()) {
    case "forced":
      return !0;
    case "none":
      return !1;
    case "cohort":
      return S(k, !1);
  }
}
var x = "tengu_cozy_teapot";
function T(e) {
  return e === "strict" || e === "relaxed" ? e : void 0;
}
function gid() {
  return s.CLAUDE_CODE_COZY_TEAPOT ?? m().bashFirstSteerVariant();
}
function oe() {
  return T(qw()?.[x]) ?? (_(bt(Jse(ht()))) ? "relaxed" : void 0) ?? T(Vt(x, null)) ?? "strict";
}
var te = "tengu_gorse_plover",
  b = "tengu_willow_tern";
function re(e, n) {
  return e || qw()?.[n] === !0 || S(n, !1);
}
function yid() {
  let e = Eo();
  return ((e.bashActFirstEnabled ??= re(s.CLAUDE_CODE_GORSE_PLOVER, te)), e.bashActFirstEnabled);
}
function _id(e) {
  return aT("amber_astrolabe", bt(e), e, s.CLAUDE_CODE_AMBER_ASTROLABE || void 0);
}
function Sid(e) {
  return aT("bison_cairn", bt(e), e, s.CLAUDE_CODE_BISON_CAIRN);
}
function wid(e) {
  return aT("larch_cistern", bt(e), e, s.CLAUDE_CODE_LARCH_CISTERN || void 0);
}
function Ika() {
  let e = qw()?.[b];
  if (typeof e === "boolean") return e;
  if (e !== void 0) {
    let n = m();
    if (!n.unusableWritingOverrideTold)
      (n.unusableWritingOverrideTold = !0),
        t(`willow_tern: ignoring non-boolean clientData ${b} value of type ${typeof e}`);
  }
  return;
}
function bid(e) {
  if (s.CLAUDE_CODE_WILLOW_TERN) return !0;
  let n = Ika();
  if (n !== void 0) return n;
  if (e === void 0) return !1;
  let r = bt(e);
  if (ykt(r)) return !0;
  if (iR(r, "opus_5_prompt_bundle", e) !== !0) return !1;
  return S(b, !1);
}
function bne() {
  return s.CLAUDE_CODE_SIMPLE;
}
function ie(e) {
  let n = bt(e, { deterministic: !0 }),
    r = iR(n, "lean_prompt", e);
  if (r !== void 0) return !r;
  return (
    n.includes("claude-3-") ||
    n === "claude-haiku-4-5" ||
    n === "claude-sonnet-4-0" ||
    n === "claude-sonnet-4-5" ||
    n === "claude-sonnet-4-6" ||
    n === "claude-sonnet-5" ||
    n === "claude-opus-4-0" ||
    n === "claude-opus-4-1" ||
    n === "claude-opus-4-5" ||
    n === "claude-opus-4-6" ||
    n === "claude-opus-4-7"
  );
}
function Fke(e) {
  let n = m();
  return g7() ? n.leanPromptCompiledOnly(e) : n.leanPrompt(e);
}
function E$(e) {
  return e.leanPrompt ?? Fke(e.model);
}
function w(e) {
  if (!e) return !1;
  if (Le(s.CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT)) return !0;
  if (ui(s.CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT)) return !1;
  if (!ie(e)) return !0;
  if (S("tengu_velvet_tide", !1)) return !0;
  return U("simple_system_prompt", bt(e));
}
var ae = "breezy_horizon";
function Jse(e) {
  if (e === void 0) return;
  let n = m();
  return g7() ? n.modelForPromptCompiledOnly(e) : n.modelForPrompt(e);
}
function kid(e) {
  let n = m().modelForPrompt;
  return n.cache.has(e) ? n(e) : void 0;
}
function v(e) {
  let n = s.CLAUDE_CODE_BREEZY_HORIZON;
  if (ui(n)) return e;
  let r = zf(e),
    a = qw()?.[ae],
    d =
      n ??
      (typeof a === "object" && a !== null
        ? Object.entries(a).find(([g]) => g === r)?.[1]
        : void 0);
  if (d === void 0) return e;
  let u = n !== void 0 ? "env" : "client_data";
  if (typeof d !== "string" || !se(d))
    return (
      t(`[breezy_horizon] ${u}: ignoring ${String(d)} for ${r}: not a model id`, { level: "warn" }),
      e
    );
  let c = zf(d);
  if (c === r) {
    if (!yO(cc(d)))
      t(`[breezy_horizon] ${u}: ${d} names ${r} itself, so it maps nothing`, { level: "warn" });
    return e;
  }
  let E = m().promptModelSwapsLogged;
  if (!E.has(e))
    E.add(e), l("tengu_breezy_horizon", { from_model: an(r), to_model: an(c), source: p(u) });
  return d;
}
function se(e) {
  return Ove(e) || yO(cc(e));
}
class H {
  bashFirstSessionAssignment = Io(N);
  bashFirstSessionAssignmentCompiledOnly = Io(N);
  bashFirstSteerVariant = Io(oe);
  leanPrompt = Io(w);
  leanPromptCompiledOnly = Io(w);
  modelForPrompt = Io(v);
  modelForPromptCompiledOnly = Io(v);
  promptModelSwapsLogged = new Set();
  unusableWritingOverrideTold = !1;
}
var le = new W(() => new H());
function m() {
  return le.of(F().host);
}
export {
  g6r,
  aT,
  aid,
  lid,
  JZt,
  Pka,
  did,
  cid,
  uid,
  fid,
  Oka,
  pid,
  mid,
  hid,
  wqo,
  gid,
  yid,
  _id,
  Sid,
  wid,
  Ika,
  bid,
  bne,
  Fke,
  E$,
  Jse,
  kid,
};
