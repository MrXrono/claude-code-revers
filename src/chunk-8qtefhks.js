// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { bBl, v9n, kBl } from "/$bunfs/root/chunk-b5wnjpke.js";
import { Hz, fw } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class b {
  hooks = null;
  uiMounted = !1;
  setHooks(e) {
    this.hooks = e;
  }
  setUiMounted(e) {
    this.uiMounted = e;
  }
}
var m = new b();
function MXi(e) {
  m.setHooks(e);
}
function DXi() {
  return m.hooks;
}
function S(e) {
  m.setUiMounted(e);
}
function S0r() {
  return m.uiMounted;
}
class k extends Map {
  get everMounted() {
    return S0r();
  }
  set everMounted(e) {
    S(e);
  }
  set(e, t) {
    this.everMounted = !0;
    let r = this.get(e);
    if (r && r !== t && !r.hasUnmounted && r.holdsRawMode)
      i(
        Error(
          "ink: second root created on a stream whose mounted root still holds stdin (raw mode); unmount the previous root first",
        ),
      );
    return super.set(e, t);
  }
  treeRoots = new Map();
  restoredAtExit;
  standaloneRender = null;
  claimForStandaloneRender(e) {
    let t = () => {
        if (this.standaloneRender === r) this.standaloneRender = null;
      },
      r = e.then(t, t);
    this.standaloneRender = r;
  }
  get pendingStandaloneRender() {
    return this.standaloneRender;
  }
}
var I = new W(() => new k());
function Ja() {
  return I.of(F().host);
}
function X8n(e) {
  if (e === void 0) return null;
  if (/^st(term)?(-|$)/.test(e)) return "st";
  if (/^rxvt(-|$)/.test(e)) return "rxvt";
  return null;
}
var HXi = ["iTerm.app", "kitty", "WezTerm", "ghostty", "tmux", "windows-terminal", "WarpTerminal"],
  SUl = ["windows-terminal"];
function E(e) {
  return X8n(e) === "st";
}
function p(e) {
  return `env: terminal=${e}, VTE before 0.53 (shows the query as text)`;
}
var x = "env: images are dropped on the way to this terminal",
  T = "env: inside tmux, waiting for tmux to say whether it passes images through";
function v() {
  let e = LH() !== null;
  return {
    extendedKeys: N(s.terminal, s.CLAUDE_CODE_SESSION_KIND === "bg"),
    synchronizedOutput: U(),
    kittyKeyboard: L(s.terminal, s.CLAUDE_CODE_SESSION_KIND === "bg"),
    kittyGraphics: M({
      terminal: s.terminal,
      bgWorker: s.CLAUDE_CODE_SESSION_KIND === "bg",
      multiplexed: Boolean(s.TMUX) || Boolean(s.STY),
      tmux: Boolean(s.TMUX) && !s.STY,
      forced: s.CLAUDE_CODE_FORCE_TERMINAL_IMAGES,
      imagesDropped: e,
    }),
    itermImages: O({
      bgWorker: s.CLAUDE_CODE_SESSION_KIND === "bg",
      multiplexed: Boolean(s.TMUX) || Boolean(s.STY),
      tmux: Boolean(s.TMUX) && !s.STY,
      imagesDropped: e,
    }),
    mousePixels: P({
      terminal: s.terminal,
      bgWorker: s.CLAUDE_CODE_SESSION_KIND === "bg",
      multiplexed: Boolean(s.TMUX) || Boolean(s.STY),
    }),
    programStatus: _({
      terminal: s.terminal,
      bgWorker: s.CLAUDE_CODE_SESSION_KIND === "bg",
      tabWritesDisabled: s.CLAUDE_CODE_DISABLE_TERMINAL_TITLE,
    }),
  };
}
function _(e) {
  if (e.tabWritesDisabled)
    return { settled: !1, source: "env: CLAUDE_CODE_DISABLE_TERMINAL_TITLE" };
  if (e.bgWorker) return { settled: !1, source: "bg worker" };
  if (_x.hasUnknownSequencePrintingBug(e.terminal)) return { settled: !1, source: p(e.terminal) };
  return { likely: !1, source: "not asked yet" };
}
function P(e) {
  if (e.bgWorker) return { settled: !1, source: "bg worker" };
  if (e.multiplexed) return { settled: !1, source: "env: inside tmux or screen" };
  return { likely: !1, source: `env: terminal=${e.terminal || "unknown"}, not asked yet` };
}
var R = ["kitty", "ghostty"],
  D = "0.28.0";
function w0r(e) {
  if (e === null) return !1;
  if (e.startsWith("kitty(")) {
    let t = Hz(e.slice(6));
    return t !== null && fw(t.version, D);
  }
  return R.some((t) => e === t || e.startsWith(`${t} `));
}
function M(e) {
  if (e.forced) return { settled: !0, source: "env: CLAUDE_CODE_FORCE_TERMINAL_IMAGES" };
  if (e.imagesDropped) return { settled: !1, source: x };
  if (e.bgWorker) return { settled: !1, source: "bg worker" };
  if (e.tmux) return { likely: !1, source: T };
  if (e.multiplexed) return { settled: !1, source: "env: inside screen" };
  return { likely: !1, source: `env: terminal=${e.terminal || "unknown"}, not asked yet` };
}
var A = "3.5.0";
function b0r(e) {
  if (e === null || !/^iTerm2\s/.test(e)) return !1;
  let t = Hz(e.slice(6).trim());
  return t !== null && fw(t.version, A);
}
function O(e) {
  if (e.imagesDropped) return { settled: !1, source: x };
  if (e.bgWorker) return { settled: !1, source: "bg worker" };
  if (e.tmux) return { likely: !1, source: T };
  if (e.multiplexed) return { settled: !1, source: "env: inside screen, not supported" };
  return { likely: !1, source: "yes only on an XTVERSION reply naming iTerm2 3.5 or later" };
}
function L(e, t) {
  if (t) return { settled: !0, source: "bg worker" };
  if (e !== null && E(e)) return { settled: !1, source: `env: terminal=${e}` };
  if (_x.hasUnknownSequencePrintingBug(e)) return { settled: !1, source: p(e) };
  return { likely: !0, source: "not asked yet" };
}
function N(e, t) {
  let r = `env: terminal=${e || "unknown"}`;
  if (t) return { settled: !1, source: `${r}, bg worker` };
  if (e !== null && HXi.includes(e)) return { settled: !0, source: r };
  if (e !== null && E(e)) return { settled: !1, source: r };
  if (_x.hasUnknownSequencePrintingBug(e)) return { settled: !1, source: p(e) };
  return { likely: !1, source: r };
}
function U() {
  if (s.TMUX) return { likely: !1, source: "env: TMUX (tmux answers for itself)" };
  if (s.CLAUDE_CODE_FORCE_SYNC_OUTPUT)
    return { settled: !0, source: "env: CLAUDE_CODE_FORCE_SYNC_OUTPUT" };
  if (_x.isJetBrainsIdeTerminal())
    return { settled: !0, source: "env: TERMINAL_EMULATOR=JetBrains-JediTerm" };
  let e = K();
  if (e) return { likely: !0, source: `env: ${e}` };
  return { likely: !1, source: "env: no known terminal" };
}
function K() {
  let e = s.TERM_PROGRAM,
    t = s.TERM;
  if (
    e === "iTerm.app" ||
    e === "WezTerm" ||
    e === "WarpTerminal" ||
    e === "ghostty" ||
    e === "contour" ||
    e === "vscode" ||
    e === "alacritty" ||
    e === "mintty" ||
    e === "rio" ||
    e === "Tabby"
  )
    return `TERM_PROGRAM=${e}`;
  if (t?.includes("kitty")) return `TERM=${t}`;
  if (s.KITTY_WINDOW_ID) return "KITTY_WINDOW_ID";
  if (t === "xterm-ghostty") return `TERM=${t}`;
  if (t?.startsWith("foot")) return `TERM=${t}`;
  if (t?.includes("alacritty")) return `TERM=${t}`;
  if (s.ZED_TERM) return "ZED_TERM";
  if (s.WT_SESSION) return "WT_SESSION";
  if (parseInt(s.VTE_VERSION ?? "", 10) >= 6800) return `VTE_VERSION=${s.VTE_VERSION}`;
  return;
}
class c {
  reading;
  settled = ze();
  constructor(e) {
    this.reading =
      e === void 0 ? { state: "unasked" } : { state: "settled", value: e.value, source: e.source };
  }
  get() {
    return this.reading;
  }
  now() {
    return this.reading.state === "settled" && this.reading.value;
  }
  begin() {
    if (this.reading.state !== "unasked") return !1;
    return ((this.reading = { state: "asking" }), !0);
  }
  unask() {
    if (this.reading.state === "asking") this.reading = { state: "unasked" };
  }
  answer(e) {
    if (this.reading.state === "settled") return !1;
    this.reading = { state: "settled", ...e };
    try {
      this.settled.emit(e.value);
    } finally {
      this.settled.clear();
    }
    return !0;
  }
  onSettle(e) {
    if (this.reading.state === "settled") return (e(this.reading.value), () => {});
    return this.settled.subscribe(e);
  }
}
var LXi = { keep: "all" };
class g {
  #r = new Set();
  #e = new Map();
  #t;
  #o = 0;
  #n = !1;
  get hasReported() {
    return this.#n;
  }
  show(e) {
    return (this.#r.add(e), () => void this.#r.delete(e));
  }
  update(e, t, r = !1) {
    let o = this.#t !== e;
    if (((this.#t = e), e.keep === "none")) {
      let n = this.#i();
      return t ? n : "";
    }
    let a = [...this.#r].sort((n, d) => Number(d.main !== void 0) - Number(n.main !== void 0)),
      y = a.find((n) => n.root.state === "blocked") ?? a[0];
    if (y === void 0) return this.#i();
    let u = a[0]?.main;
    if (u !== void 0 && u.drops !== this.#o) (this.#o = u.drops), this.#e.clear();
    let f = new Map();
    for (let n of [y.root, ...(u?.children ?? [])])
      f.set(n.id ?? "", bBl(r ? { ...n, title: void 0, msg: void 0 } : n));
    let l = "";
    for (let [n, d] of f) if (o || this.#e.get(n) !== d) this.#e.set(n, d), (l += d);
    for (let n of this.#e.keys()) if (!f.has(n)) this.#e.delete(n), (l += kBl(n));
    if (l === "" || this.#n) return l;
    return ((this.#n = !0), e === LXi ? l : v9n + l);
  }
  leave(e) {
    let t = this.#i();
    return e ? v9n : t;
  }
  #i() {
    let e = this.#e.size > 0 ? v9n : "";
    return (this.#e.clear(), e);
  }
}
var w = {
    extendedKeys: !1,
    synchronizedOutput: !1,
    kittyKeyboard: !0,
    kittyGraphics: !1,
    itermImages: !1,
    mousePixels: !1,
    programStatus: !1,
  },
  iBs = uc(w);
class h {
  readings = new Map();
  answeredYes = new Set();
  listeners = new Map();
  constructor(e) {
    for (let t of iBs) {
      let r = e[t];
      this.readings.set(
        t,
        "settled" in r
          ? { state: "settled", value: r.settled, source: r.source }
          : { state: "pending", likely: r.likely, source: r.source },
      );
    }
  }
  get(e) {
    return na(this.readings, e);
  }
  now(e) {
    let t = this.get(e);
    return t.state === "settled" ? t.value : w[e];
  }
  confirmed(e) {
    return this.answeredYes.has(e);
  }
  pending() {
    return iBs.filter((e) => this.get(e).state === "pending");
  }
  answer(e, t, r) {
    let o = this.get(e);
    if (o.state === "settled") {
      if (t && o.value) this.answeredYes.add(e);
      return !1;
    }
    if (t) this.answeredYes.add(e);
    return (this.settle(e, t, r), !0);
  }
  deadline() {
    for (let e of this.pending()) {
      let t = this.get(e);
      this.settle(e, t.likely, `${t.source}, no answer`);
    }
  }
  onSettle(e, t) {
    let r = this.get(e);
    if (r.state === "settled") return (t(r.value), () => {});
    let o = this.listeners.get(e) ?? new Set();
    return (
      this.listeners.set(e, o),
      o.add(t),
      () => {
        o.delete(t);
      }
    );
  }
  settle(e, t, r) {
    this.readings.set(e, { state: "settled", value: t, source: r });
    let o = this.listeners.get(e);
    this.listeners.delete(e);
    for (let a of o ?? []) a(t);
  }
}
class C {
  xtversionName = void 0;
  #r = void 0;
  get capabilities() {
    return (this.#r ??= new h(v()));
  }
  #e = void 0;
  get imageFiles() {
    return (this.#e ??= new c(
      s.CLAUDE_CODE_FORCE_TERMINAL_IMAGES
        ? { value: !0, source: "env: CLAUDE_CODE_FORCE_TERMINAL_IMAGES" }
        : s.TMUX
          ? {
              value: !1,
              source: "env: inside tmux, where the terminal cannot be asked whether it reads files",
            }
          : void 0,
    ));
  }
  tmuxPane = void 0;
  isTmuxPaneAsked = !1;
  tmuxPaneAnsweredAt = void 0;
  resetCapabilities() {
    (this.#r = void 0),
      (this.#e = void 0),
      (this.tmuxPane = void 0),
      (this.isTmuxPaneAsked = !1),
      (this.tmuxPaneAnsweredAt = void 0);
  }
  osc11Responsive = void 0;
  #t = void 0;
  cellPixelsChanged = ze();
  get cellPixels() {
    return this.#t;
  }
  set cellPixels(e) {
    if (e?.width === this.#t?.width && e?.height === this.#t?.height) return;
    (this.#t = e), this.cellPixelsChanged.emit();
  }
  versionReply = void 0;
  versionWasAsked = !1;
  measured = void 0;
  measuringWasTried = !1;
  cursorChecks = { answered: 0, mismatches: 0, afterFrames: 0 };
  characterWidths = void 0;
  lastCapabilities = void 0;
  programStatus = new g();
  probeEventLogged = !1;
  nativeCursorEnabled = void 0;
  newRendererEnabled = void 0;
  showHiddenCharactersEnabled = void 0;
}
var z = new W(() => new C());
function Ou() {
  return z.of(F().host);
}
function IA() {
  return Ou().capabilities;
}
function wUl() {
  return IA().now("kittyGraphics");
}
function Byt() {
  let e = IA();
  return e.now("kittyGraphics") ? "kitty" : e.now("itermImages") ? "iterm" : void 0;
}
function bUl(e) {
  let t = IA(),
    r = () => e(Byt()),
    o = [t.onSettle("kittyGraphics", r), t.onSettle("itermImages", r)];
  return () => o.forEach((a) => a());
}
function iNo() {
  return Ou().imageFiles;
}
export { MXi, DXi, S0r, Ja, LXi, iBs, X8n, HXi, SUl, w0r, b0r, Ou, IA, wUl, Byt, bUl, iNo };
