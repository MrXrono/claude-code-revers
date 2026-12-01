// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { QVe, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import {
  au,
  Wli,
  IEe,
  cM,
  PZ,
  Nuo,
  mVe,
  c1,
  aAd,
  YHn,
  uAd,
  fAd,
  ABa,
  pAd,
  mAd,
} from "/$bunfs/root/chunk-ztabswsf.js";
import { Y8, u_, NT, q2, k9n, Hkn, qyt } from "/$bunfs/root/chunk-b5wnjpke.js";
import { HXi, SUl, IA } from "/$bunfs/root/chunk-8qtefhks.js";
import { aBl, G0r, AJ, ese, Okn, s8t } from "/$bunfs/root/chunk-qm5y7ft5.js";
import { p4t, cG } from "/$bunfs/root/chunk-bxk7kpbd.js";
import { Hz, fw } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class f {
  value = void 0;
  get() {
    let e = p4t(),
      r = Af(),
      i = r?.wheelFlood ?? qki(),
      o = r ? QVe.includes(r.terminal ?? "") : _x.isJetBrainsIdeTerminal(),
      t = r?.wtSession ?? !!s.WT_SESSION,
      a = cG(),
      l = this.value;
    if (
      l &&
      l.xtversion === (e ?? "(no reply)") &&
      l.wheelFlood === i &&
      l.jediTerm === o &&
      l.wtSession === t &&
      l.xtermJs === a
    )
      return l;
    let n = "linux";
    return (
      (this.value = {
        useDecayCurve: !i && (a || n === "win32" || t),
        useAdaptiveDrain: a,
        base: o ? 2 : T(a, i, t),
        xtermJs: a,
        wheelFlood: i,
        jediTerm: o,
        termProgram: s.TERM_PROGRAM ?? "unset",
        termProgramVersion: s.TERM_PROGRAM_VERSION ?? "unset",
        xtversion: e ?? "(no reply)",
        wtSession: t,
        scrollSpeedEnv: s.CLAUDE_CODE_SCROLL_SPEED ?? "unset",
        platform: n,
      }),
      this.value
    );
  }
  invalidate() {
    this.value = void 0;
  }
}
var m = new W(() => new f());
function Spe() {
  return m.of(F().host).get();
}
function qki() {
  if (process.env.CURSOR_TRACE_ID !== void 0) return !0;
  if (s.VSCODE_GIT_ASKPASS_MAIN?.includes("cursor")) return !0;
  if (s.TERM_PROGRAM === "vscode") {
    let e = b(s.TERM_PROGRAM_VERSION);
    if (e !== null) return e >= 1092000 && e < 1105000;
  }
  return p4t()?.startsWith("xterm.js") ?? !1;
}
function b(e) {
  if (!e) return null;
  let r = /^(\d+)\.(\d+)\.(\d+)/.exec(e);
  if (!r) return null;
  return +L(r, 1) * 1e6 + +L(r, 2) * 1000 + +L(r, 3);
}
function pms(e, r, i) {
  return !r && (e || !1 || i) ? 3 : 1;
}
function T(e, r, i) {
  let o = pms(e, r, i),
    t = s.CLAUDE_CODE_SCROLL_SPEED;
  if (!t) return o;
  let a = parseFloat(t);
  return Number.isNaN(a) || a <= 0 ? o : Math.min(a, 20);
}
function rwo() {
  m.of(F().host).invalidate();
}
var I = au(0, "f");
function GZa() {
  return c1 + aAd + cM;
}
function Yki() {
  return c1 + cM;
}
function qQe(e) {
  return cM + (mVe + Wli(1)).repeat(e) + cM;
}
function Ydr(e) {
  let r = Nuo() + Wli(1);
  return cM + mVe + r.repeat(e) + cM;
}
function zZa() {
  if (s.TMUX && IA().get("synchronizedOutput").state === "pending") return;
  return hpt();
}
function hKt() {
  return S({ beforeTheAnswer: !1 });
}
function hpt() {
  return S({ beforeTheAnswer: !0 });
}
function KZa() {
  return s.TMUX ? 1024 : 0;
}
function S({ beforeTheAnswer: e }) {
  if (s.CLAUDE_BG_BACKEND === "daemon") return Af()?.syncOutput !== !1;
  if (!s.TMUX && s.CLAUDE_CODE_FORCE_SYNC_OUTPUT) return !0;
  let r = IA().get("synchronizedOutput");
  if (r.state === "settled") return r.value;
  return e && r.likely;
}
function d(e = hKt()) {
  if (s.CLAUDE_BG_BACKEND === "daemon") return !1;
  return (
    e &&
    s.TMUX == null &&
    process.env.ZELLIJ == null &&
    !_x.isJetBrainsIdeTerminal() &&
    !cG() &&
    s.WT_SESSION == null
  );
}
function xBe() {
  let e = Af()?.progressReporting;
  if (e !== void 0) return e;
  if (!process.stdout.isTTY) return !1;
  if (s.WT_SESSION) return !1;
  if (s.ConEmuANSI || s.ConEmuPID || s.ConEmuTask) return !0;
  let r = Hz(s.TERM_PROGRAM_VERSION);
  if (!r) return !1;
  if (s.TERM_PROGRAM === "ghostty") return fw(r.version, "1.2.0");
  if (s.TERM_PROGRAM === "iTerm.app") return fw(r.version, "3.6.6");
  return !1;
}
function Xki(e) {
  if (!xBe()) return "";
  let r =
    typeof e === "number"
      ? [qyt.SET, Math.round(e)]
      : e === "error"
        ? [qyt.ERROR, 100]
        : [e === null ? qyt.CLEAR : qyt.INDETERMINATE, ""];
  return q2(NT(u_.ITERM2, Hkn.PROGRESS, ...r));
}
function _(e) {
  if (e != null) return HXi.includes(e);
  return IA().now("extendedKeys");
}
function swo(e = s.terminal, r = IA()) {
  if (s.TMUX || s.STY || !r.now("extendedKeys")) return !1;
  return e === null || !SUl.includes(e) || r.confirmed("kittyKeyboard");
}
function gpt() {
  return !Y8() && (_() || IA().now("kittyKeyboard")) ? ABa : "";
}
function Vun() {
  return Y8() ? "" : mAd;
}
function qun(e) {
  return _() ? ABa + (e?.legacyKitty ? fAd : uAd) + pAd : "";
}
function Pjn(e) {
  return Okn + c1 + cM + qun(e);
}
function PBe() {
  return gpt() + s8t + Vun();
}
var Xdr = 5000;
function Wqe() {
  return !!s.WT_SESSION;
}
var mms = d(hpt());
function E(e, r, i) {
  let o = performance.now(),
    t = e.slowestWrite;
  if (t === void 0 || o - r >= t.endedMs - t.startedMs)
    e.slowestWrite = { startedMs: r, endedMs: o, bytes: i };
}
function gKt(e, r) {
  if (e.stdoutDead) return;
  let i = performance.now(),
    o = Buffer.byteLength(r);
  try {
    e.stdout.write(r);
  } catch (t) {
    if (e.tolerateDeadStdout && (R(t) === "EIO" || R(t) === "EPIPE")) {
      (e.stdoutDead = !0), E(e, i, o);
      return;
    }
    throw t;
  }
  E(e, i, o);
}
function Jki(e, r, i = !1, o, t = "", a = 0) {
  let l = o !== void 0 && o > 1 ? o - 1 : void 0;
  if (r.length === 0) {
    if (t !== "") gKt(e, t);
    return;
  }
  let n = "",
    p = new Map();
  for (let u of r)
    switch (u.type) {
      case "stdout":
        n += u.content;
        break;
      case "clear":
        if (u.count > 0) n += YHn(u.count);
        break;
      case "clearTerminal":
        n += u.altScreen
          ? GZa()
          : _x.hasErasedRowsStayJoinedBug()
            ? Ydr(u.viewportRows)
            : qQe(u.viewportRows);
        break;
      case "cursorHide":
        n += ese;
        break;
      case "cursorShow":
        n += AJ;
        break;
      case "cursorMove":
        n += PZ(u.x, l !== void 0 ? Math.max(-l, Math.min(l, u.y)) : u.y);
        break;
      case "cursorTo":
        n += IEe(u.col);
        break;
      case "carriageReturn":
        n += "\r";
        break;
      case "hyperlink": {
        let c = p.get(u.uri);
        if (c === void 0) (c = k9n(u.uri)), p.set(u.uri, c);
        n += c;
        break;
      }
      case "styleStr":
        n += u.str;
        break;
    }
  if (!i && (n.length >= a || Buffer.byteLength(n) >= a)) n = aBl + n + G0r;
  gKt(e, t + n);
}
function R(e) {
  return e && typeof e === "object" && "code" in e ? String(e.code) : void 0;
}
export {
  Spe,
  qki,
  pms,
  rwo,
  GZa,
  Yki,
  qQe,
  Ydr,
  zZa,
  hKt,
  hpt,
  KZa,
  xBe,
  Xki,
  swo,
  gpt,
  Vun,
  qun,
  Pjn,
  PBe,
  Xdr,
  Wqe,
  mms,
  gKt,
  Jki,
};
