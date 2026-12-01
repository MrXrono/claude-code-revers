// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Zo, zH, aho } from "/$bunfs/root/chunk-xjthbgqx.js";
import { hA } from "/$bunfs/root/chunk-4ja1j94k.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { q0n, tii, fes, T$a, UXo, Cco } from "/$bunfs/root/chunk-abt44fpx.js";
import { En, ge, EZ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { homedir as N } from "os";
import { join as x, sep as C } from "path";
function m() {
  return performance.now();
}
var M = "tengu_ax_screen_reader";
function ySd(e) {
  return o().swapRemoteGateReader(e);
}
class _ {
  #n;
  #a;
  #o;
  #u;
  #t = null;
  #i = null;
  #c = !1;
  #e = [];
  #r = !1;
  #s = 0;
  swapRemoteGateReader(e) {
    let n = this.#t;
    return ((this.#t = e), n);
  }
  isEnabled() {
    if (this.#n !== void 0) return this.#n;
    let e, n;
    if (hA("--ax-screen-reader")) (e = !0), (n = "flag");
    else {
      let r = s.CLAUDE_AX_SCREEN_READER;
      if (r !== void 0) (e = r), (n = "env");
      else (e = EZ("axScreenReader").find((l) => Yt(l.source))?.value === !0), (n = "settings");
    }
    if (!e) return (this.#n = !1);
    let t = this.#t?.(M, !0) ?? !0;
    return ((this.#a = t ? n : void 0), (this.#n = t));
  }
  activationSource() {
    return this.isEnabled() ? this.#a : void 0;
  }
  isArrowNavEnabled() {
    if (this.#o === void 0) this.#o = this.#t?.(D, !1) ?? !1;
    return this.#o;
  }
  isSuggestionNavEnabled() {
    {
      if (!this.isEnabled()) return !1;
      let e = !1;
      return ((this.#u ??= this.#t?.("tengu_ax_sr_suggestion_nav", e) ?? e), this.#u);
    }
    return !1;
  }
  markAnnouncementWritten(e) {
    if (this.#i === null) this.#i = e;
  }
  endStartupQuiet() {
    this.#c = !0;
  }
  startupQuietOpenedAtMs() {
    return this.#c ? null : this.#i;
  }
  queueAnnouncement(e, n = !1) {
    if ((this.#e.push(e), n)) this.#r = !0;
    if (this.#e.length > g) this.#e.splice(0, this.#e.length - g);
  }
  drainAnnouncements() {
    return this.#e.splice(0);
  }
  takeHoldRequest() {
    let e = this.#r;
    return ((this.#r = !1), e);
  }
  startHold(e) {
    this.#s = e;
  }
  endHold() {
    (this.#s = 0), (this.#r = !1);
  }
  holdActive(e) {
    return e < this.#s;
  }
  reset() {
    (this.#n = void 0),
      (this.#a = void 0),
      (this.#o = void 0),
      (this.#u = void 0),
      (this.#i = null),
      (this.#c = !1),
      (this.#e.length = 0),
      (this.#r = !1),
      (this.#s = 0);
  }
}
var T = new W(() => new _());
function o() {
  return T.of(F().host);
}
var D = "tengu_ax_sr_arrow_nav";
function vlo() {
  return o().isArrowNavEnabled();
}
function XXr() {
  return o().isSuggestionNavEnabled();
}
function fh() {
  return o().isEnabled();
}
function _Sd() {
  return o().activationSource();
}
function w() {
  {
    let e = o();
    if (e.isEnabled()) {
      let n = e.activationSource();
      return n ? `[Screen Reader Mode: on via ${n}]` : "[Screen Reader Mode: on]";
    }
  }
  return null;
}
function y() {
  {
    if (
      o().isEnabled() ||
      hA("--ax-screen-reader") ||
      s.CLAUDE_AX_SCREEN_READER !== void 0 ||
      EZ("axScreenReader").some((i) => Yt(i.source))
    )
      return null;
    if (
      !["projectSettings", "localSettings"].some((i) => {
        let u = Yt(i) ? ge(i) : null;
        return (
          u?.axScreenReader === !0 ||
          Object.entries(u?.env ?? {}).some(
            ([c, a]) => c.toUpperCase() === "CLAUDE_AX_SCREEN_READER" && Le(a),
          )
        );
      })
    )
      return null;
    let n = "start Claude Code with --ax-screen-reader";
    if (!Yt("userSettings"))
      return `Screen reader mode is off: project settings can't turn it on. To turn it on, ${n}.`;
    let t = N(),
      r = As(En("userSettings") ?? x(t, ".claude", "settings.json")).replace(/[\t\n]/g, " "),
      l = r.startsWith(t + C) ? `~${r.slice(t.length)}` : r;
    return `Screen reader mode is off: project settings can't turn it on. To turn it on, ${n}, or add "axScreenReader": true to your own settings file at ${l} and restart.`;
  }
  return null;
}
function SSd(e, n) {
  {
    if (!e) return null;
    let t = w();
    if (t !== null) return (n(t), k(), t);
    let r = y();
    if (r !== null) n(r);
    return r;
  }
  return null;
}
var X = 3000,
  U = 600000;
function k() {
  o().markAnnouncementWritten(m());
}
function bni() {
  o().endStartupQuiet();
}
function JXr() {
  {
    let e = o().startupQuietOpenedAtMs();
    if (e === null) return 0;
    let n = Math.min(s.CLAUDE_AX_STARTUP_QUIET_MS ?? X, U),
      t = e + n - m();
    return t > 0 ? t : 0;
  }
  return 0;
}
var H = 0,
  O = 5000;
function wSd() {
  return Math.min(s.CLAUDE_AX_PREPARK_MS ?? H, O);
}
function bSd() {
  return s.CLAUDE_AX_REWRITE_HELD_ANNOUNCEMENT ?? !1;
}
function X4() {
  if (o().isEnabled()) return { CLAUDE_AX_SCREEN_READER: "1" };
  return {};
}
function kSd() {
  {
    let e = o();
    if (e.isEnabled())
      return { screenReaderMode: !0, screenReaderActivationSource: me(e.activationSource()) };
  }
  return {};
}
var g = 16;
function WL(e, n) {
  o().queueAnnouncement(e, n?.hold === !0);
}
function vSd() {
  if (o().takeHoldRequest()) return Math.min(s.CLAUDE_AX_ANNOUNCEMENT_HOLD_MS ?? 1000, 1e4);
  return 0;
}
function ESd(e) {
  o().startHold(m() + e);
}
function Ton() {
  o().endHold();
}
function TSd() {
  return o().holdActive(m());
}
function ASd() {
  return o().drainAnnouncements();
}
function B8o(e) {
  return e
    .slice(0, 500)
    .replace(/https?:\/\/\S+/gi, "<url>")
    .replace(/\b[\w.+-]+@[\w.-]+\.\w{2,}\b/g, "<email>")
    .replace(/\b(?:sk-ant|sk|pk|ghp|gho|ghs|ghu|github_pat|xox[bpoars])[-_][\w-]{8,}\b/gi, "<key>")
    .replace(/[A-Za-z]:\\[^\s"']*/g, "<path>")
    .replace(/\\\\[^\s"']+/g, "<path>")
    .replace(/(?:[^\s"'\\]+\\){2,}[^\s"']+/g, "<path>")
    .replace(/(?:\/[^\s"':]+){2,}/g, "<path>")
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, "<id>")
    .replace(/\breq_[A-Za-z0-9_-]{12,}/g, "<id>")
    .replace(/\b[0-9a-fA-F]{16,}\b/g, "<id>")
    .replace(/\b[A-Za-z0-9+/]{32,}={0,2}/g, "<b64>")
    .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, "<ip>")
    .replace(/\b\d{4,}\b/g, "<num>");
}
var A = 4000,
  P = /^(?:(?:async |new )?<anonymous> \()?\.\/compiled\.js:(\d+):(\d+)\)?$/;
function L(e, n = 5) {
  let t = [],
    r;
  for (let l of e.slice(0, A).split(`
`)) {
    let i = l.trim();
    if (!i.startsWith("at ")) continue;
    let u = i.slice(3),
      c = u.indexOf(" (");
    if (r === void 0) {
      let R = c !== -1 ? u.slice(c + 2, -1) : u;
      if (/^(?:node|bun|internal):/.test(R)) r = R;
      else {
        let E = R.match(/([^/\\]+:\d+:\d+)\)?$/);
        if (E) r = E[1];
      }
    }
    let a = c !== -1 ? u.slice(0, c) : u;
    if (
      ((a = a.replace(/^async\s+/, "").replace(/^new\s+/, "")),
      (a = P.exec(u)?.slice(1).join(".") ?? a),
      a.includes("/") || a.includes("\\") || /:\d/.test(a))
    )
      continue;
    if (a) t.push(a);
    if (t.length >= n) break;
  }
  return { names: t, topFrame: r };
}
function G(e) {
  try {
    return String(e);
  } catch {
    return "[unstringifiable]";
  }
}
function Y_(e) {
  try {
    let n = G(e instanceof Error ? e.message : e),
      t = { error_message_hash: po(B8o(n)) },
      r = Zo(e);
    if (r !== void 0) t.error_code = r;
    if (!(e instanceof Error)) return t;
    let l = zH(e.constructor?.name);
    if (l !== void 0) t.error_constructor = l;
    let i = e.stack;
    if (typeof i !== "string") return t;
    let u = { name: e.name, message: e.message, stack: i },
      c = Cco(u),
      a = c.length < i.length && i.endsWith(c),
      { names: R, topFrame: E } = L(c);
    if (R.length > 0) t.error_stack_hash = po(R.join("|"));
    let h = i.length - c.length,
      b = i.slice(0, h + A),
      [f] = a ? UXo({ ...u, stack: b }, 1) : [];
    if (f !== void 0) {
      let S = T$a(f) ? f.file : fes(f) ? tii(f.file) : void 0,
        p = aho(S === void 0 ? q0n : `${S}:${f.line}:${f.column}`),
        v = S !== void 0 && aho(E ?? "") !== p;
      if (p !== void 0 && !v) t.error_top_frame = p;
    }
    return t;
  } catch {
    return {};
  }
}
export {
  B8o,
  Y_,
  ySd,
  vlo,
  XXr,
  fh,
  _Sd,
  SSd,
  bni,
  JXr,
  wSd,
  bSd,
  X4,
  kSd,
  WL,
  vSd,
  ESd,
  Ton,
  TSd,
  ASd,
};
