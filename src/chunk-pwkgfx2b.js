// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We, SX, Hmo } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Er, S, Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Lg, Hg, Yi, ls, Xui, JFn, Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { AAt, g1, rX } from "/$bunfs/root/chunk-km97xqf9.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ini } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Xp } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { hDe, pys } from "/$bunfs/root/chunk-5cpq67a5.js";
import { CXe } from "/$bunfs/root/chunk-551rmmxf.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { f_, sa } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { bd, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Uco } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { Mz } from "/$bunfs/root/chunk-dj981q8k.js";
import { z6t, OLd, eyt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { tj } from "/$bunfs/root/chunk-0q7vaejr.js";
import { M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { BO } from "/$bunfs/root/chunk-4g4070vf.js";
import { Bkn, DA } from "/$bunfs/root/chunk-wwrqj8m6.js";
import { Dh, kde } from "/$bunfs/root/chunk-hgve582x.js";
import { I8l } from "/$bunfs/root/chunk-0s40zhwk.js";
import { gCi, xil, Pil, yCi } from "/$bunfs/root/chunk-a5j1cese.js";
import { kpr } from "/$bunfs/root/chunk-tbmnzykh.js";
import { bZe } from "/$bunfs/root/chunk-cn8bxdw3.js";
import { RS } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function dys() {
  return Ts() && !S("tengu_melodic_ember", !0);
}
function d() {
  return S("tengu_abstract_lake", !0);
}
function m() {
  return rX() && !g1() && Xp();
}
function Zsl(e) {
  return () => {};
}
function eil(e) {
  return (
    (void 0)?.subscribe(() => {
      try {
        if (d()) e();
      } catch (r) {
        i(H(r));
      }
    }) ?? (() => {})
  );
}
function til(e, o) {
  if (!Ts()) return () => {};
  let r = e();
  return Er(() => {
    let t = e(),
      n = r && !t;
    if (((r = t), n)) o();
  });
}
function tpr() {
  return Vt("tengu_sdk_mcp_manifests", !0);
}
var p = "sdk_mcp_tools_list_changed",
  C = "sdk_mcp_manifests";
function nil(e) {
  if (!S("tengu_sdk_mcp_manifests", !0)) return [];
  return e?.isRemoteTransport() !== !0 || (hDe(e.sessionWriters()) && E() && R()) ? [p, C] : [p];
}
function oil(e) {
  return e.includes("sdkMcpServerManifests") ? g(e, 0) : void 0;
}
var _ = ["payload", "request", "sdkMcpServerManifests"];
function g(e, o) {
  return I8l(e, (r, t) => {
    if (r !== _[o]) return t;
    return o === _.length - 1 ? "{}" : (g(t, o + 1) ?? t);
  });
}
var c = 300000,
  XWn = 300000,
  w = 900000;
function ril({ origin: e, frameCreatedAt: o, sessionWriters: r, now: t = Date.now() }) {
  if (e !== "host_per_send") return "no_origin_marker";
  let n = pys({
    frameCreatedAt: o,
    sessionWriters: r,
    maxFrameAgeMs: c,
    maxStatementAgeMs: w,
    now: t,
  });
  if (n !== void 0) return n;
  if (!E()) return "not_interactive_cowork_chat";
  return R() ? void 0 : "kill_switch_not_on";
}
function E() {
  return (Yi() || s.CLAUDE_CODE_CHROME_SIDE_PANEL === "1") && (Lg() || Hg());
}
function R() {
  return S("tengu_sdk_mcp_manifests", !1);
}
var O = "ui_",
  T = "ui_detach",
  M = "remote_cowork",
  k = new Set([M, "remote_mobile"]),
  a = "vscode",
  U = se(ko(), (e) => e.set(void 0));
function I() {
  return sa() === void 0 || U.get() !== !0 ? void 0 : (SX() ?? Hmo());
}
function h(e) {
  return Xui.has(e) && (k.has(e) || OLd());
}
function npr(e, o) {
  if (We()) {
    let t = o ? (SX() ?? Hmo()) : I();
    return e.isRemoteTransport && h(t ?? "");
  }
  let r = ls() ?? "";
  return (
    !e.redactsWhatItPersists &&
    (!e.isRemoteTransport ||
      (Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID) &&
        Xui.has(r) &&
        (qd.isSelfHostedRunnerChild || (Tn() && h(r)))))
  );
}
function f() {
  return b() && !dys();
}
function b() {
  return We() ? Bkn() : DA();
}
function mDe(e) {
  return f() && npr(e) && (!e.isRemoteTransport || hDe(e.sessionWriters));
}
function sil(e, o) {
  return e.isRemoteTransport && !o && f() && npr(e);
}
function lCi() {
  return S("tengu_calm_osprey", !0);
}
function cys() {
  return S("tengu_toasty_cupcake", !1);
}
function SZe(e) {
  return typeof e === "string" && e.startsWith(O);
}
function iil(e) {
  return e === "ui_press" || e === "ui_input" || e === "ui_select";
}
function ail(e) {
  return e === "ui_attach" || e === "ui_detach" || e === "ui_panes" || e === "ui_render";
}
function lil(e) {
  try {
    let o = e();
    return o.isRemoteTransport && o.leavesBelowFloor;
  } catch (o) {
    return (i(H(o)), !0);
  }
}
function opr(e, o) {
  return pys({
    frameCreatedAt: e.createdAt,
    sessionWriters: e.sessionWriters,
    maxFrameAgeMs: c,
    maxStatementAgeMs: XWn,
    now: o,
  });
}
function rpr(e, o, r = Date.now, t) {
  if (!SZe(e)) return !1;
  try {
    let n = o(),
      P =
        !n.isRemoteTransport ||
        ((n.isAtFloor || (n.leavesBelowFloor && e === T)) && opr(n, r()) === void 0),
      y = e === T && n.isAnySurfaceAttached;
    return !(npr(n, t) && P && (y || f()));
  } catch (n) {
    return (i(H(n)), !0);
  }
}
function dil(e, o) {
  return e.isRemoteTransport && o && b() && !hDe(e.sessionWriters);
}
function v() {
  try {
    return Mi(
      "prompt.submit",
      void 0,
      Z().loadedModules.filter((e) => !bd(e)),
    );
  } catch (e) {
    return (i(H(e)), !0);
  }
}
function dCi() {
  return v() || BO() || bZe() || kpr();
}
function cCi() {
  return dCi() || !u();
}
function cil() {
  try {
    return u() && !Mz() && !Mi("prompt.edit") && eyt("ui_prompt_read").length > 0;
  } catch (e) {
    return (i(H(e)), !1);
  }
}
function u() {
  let e = Z();
  return !e.hookRegistrationOwed && e.hookRegistrationInFlight === void 0 && !M9();
}
function Ybo(e) {
  try {
    let o = e(),
      r = We(),
      t = r ? I() : ls();
    if (
      !(
        mDe(o) &&
        (!o.isRemoteTransport ||
          t === M ||
          z6t() ||
          ((r || qd.isSelfHostedRunnerChild) && JFn.has(t ?? "")))
      )
    )
      return [];
    return cCi() ? [gCi, Pil] : [gCi];
  } catch (o) {
    return (i(o), []);
  }
}
function spr(e) {
  return Ybo(e).length > 0 ? [xil] : [];
}
function ipr(e) {
  return [];
}
function apr(e) {
  return [];
}
function JWn(e, o) {
  let r = kde(e),
    t = e === "CommandRow";
  return Mi(
    Dh,
    o === a || e === "BesidePrompt" || t ? { component: r, surface: o } : { component: r },
    t ? f_(Dh, void 0, { call: { component: e } }) : void 0,
  );
}
function uil(e, o) {
  let r = Z().loadedModules.filter((n) => !tj(n.args.pluginStorageId)),
    t = e === "ToolUse";
  return (
    o === a &&
    Ts() &&
    d() &&
    JWn(e, o) &&
    u() &&
    !RS() &&
    !m() &&
    r.every($l) &&
    !Mi(Dh, { component: t ? [e, "ToolResult"] : kde(e), surface: o }, r)
  );
}
function uys(e, o) {
  let r = e.component === "CommandRow";
  if (e.component === "Annotation") return !lpr(e.surface);
  return (e.component === "BesidePrompt" || r) && (e.surface !== "desktop" || We() || (r && o));
}
function lpr(e) {
  return Uco() && !We() && CXe.Annotation.some((o) => o === e);
}
function fil() {
  return [];
}
function fys() {
  try {
    if (!Z().loadedModules.every($l)) return;
    return ini().options.filter(
      (e) => !JWn(e, "desktop") && (e !== "Annotation" || lpr("desktop")),
    );
  } catch (e) {
    i(H(e));
    return;
  }
}
function pil(e) {
  return e === a ? Z().hookRegistrationInFlight?.catch(() => {}) : void 0;
}
function dpr(e) {
  try {
    if (!Ts() || !mDe(e()) || !u()) return [];
    let o = ini().options.filter((r) => !uys({ component: r, surface: a }, !1) && JWn(r, a));
    return [yCi, ...o.flatMap((r) => [`${yCi}:${r}`, ...[]]), ...[]];
  } catch (o) {
    return (i(H(o)), []);
  }
}
export {
  dys,
  Zsl,
  eil,
  til,
  tpr,
  nil,
  oil,
  XWn,
  ril,
  npr,
  mDe,
  sil,
  lCi,
  cys,
  SZe,
  iil,
  ail,
  lil,
  opr,
  rpr,
  dil,
  dCi,
  cCi,
  cil,
  Ybo,
  spr,
  ipr,
  apr,
  JWn,
  uil,
  uys,
  lpr,
  fil,
  fys,
  pil,
  dpr,
};
