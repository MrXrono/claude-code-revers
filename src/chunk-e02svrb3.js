// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { TW, cM, c1 } from "/$bunfs/root/chunk-ztabswsf.js";
import { u_, NT, q2, Hkn, qyt } from "/$bunfs/root/chunk-b5wnjpke.js";
import { Spe, xBe, Xki, gpt, Vun, qun } from "/$bunfs/root/chunk-vxyrd99q.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { tse, GNo } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { G5, Zre, aBs, J8n, lBs } from "/$bunfs/root/chunk-c0nahwyw.js";
import { Kl, Uge } from "/$bunfs/root/chunk-br9k2f97.js";
import {
  lBl,
  z0r,
  K0r,
  w9n,
  dBl,
  V0r,
  Okn,
  s8t,
  aot,
  cBl,
  Y0r,
  X0r,
} from "/$bunfs/root/chunk-qm5y7ft5.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { wet, OKn } from "/$bunfs/root/chunk-cdapyfq4.js";
import { fn, be, Se, D, oe, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
V();
import { EventEmitter as Fe } from "events";
class mKt {
  _didStopImmediatePropagation = !1;
  didStopImmediatePropagation() {
    return this._didStopImmediatePropagation;
  }
  stopImmediatePropagation() {
    this._didStopImmediatePropagation = !0;
  }
}
class Tjn extends Fe {
  constructor() {
    super();
    this.setMaxListeners(0);
  }
  emit(t, ...r) {
    if (t === "error") return super.emit(t, ...r);
    let n = this.rawListeners(t);
    if (n.length === 0) return !1;
    let a = r[0] instanceof mKt ? r[0] : null;
    for (let s of n) if ((s.apply(this, r), a?.didStopImmediatePropagation())) break;
    return !0;
  }
}
function Ajn() {
  return {
    lastWheelTime: 0,
    lastWheelDownTime: 0,
    bugConfirmed: !1,
    notified: !1,
    trackpadGesture: !1,
    pendingArrowBoost: 0,
  };
}
function Ge(t) {
  (t.bugConfirmed = !0), (t.trackpadGesture = !0), t.pendingArrowBoost++;
}
function te(t) {
  (t.trackpadGesture = !1), (t.pendingArrowBoost = 0);
}
function NZa(t) {
  let r = t.pendingArrowBoost;
  return ((t.pendingArrowBoost = 0), r);
}
function Bki(t) {
  if (t.bugConfirmed) return !0;
  if (
    process.env.INTELLIJ_TERMINAL_COMMAND_BLOCKS_REWORKED !== void 0 ||
    process.env.INTELLIJ_TERMINAL_COMMAND_BLOCKS !== void 0
  )
    return ((t.bugConfirmed = !0), !0);
  return !1;
}
var Ve = 75,
  qe = 250,
  jki = 200;
function FZa(t, r, n, a) {
  if (!Spe().jediTerm) return (te(t), r);
  let s = null;
  for (let i = 0; i < r.length; i++) {
    let o = L(r, i);
    if (o.kind !== "key") {
      s?.push(o);
      continue;
    }
    if (o.name === "wheelup" || o.name === "wheeldown") {
      if (n - t.lastWheelTime > jki) (t.lastWheelDownTime = 0), te(t);
      if (((t.lastWheelTime = n), o.name === "wheeldown")) t.lastWheelDownTime = n;
      if (o.name === "wheelup" && n - t.lastWheelDownTime < qe && Bki(t)) {
        (s ??= r.slice(0, i)), s.push({ ...o, name: "wheeldown" });
        continue;
      }
      s?.push(o);
      continue;
    }
    if (
      (o.name === "up" || o.name === "down") &&
      !o.ctrl &&
      !o.meta &&
      !o.shift &&
      n - t.lastWheelTime < Ve
    ) {
      if (!t.notified) (t.notified = !0), a();
      Ge(t), (s ??= r.slice(0, i));
      continue;
    }
    s?.push(o);
  }
  return s ?? r;
}
var re = fn({
  stdin: process.stdin,
  internal_eventEmitter: new Tjn(),
  setRawMode() {},
  isRawModeSupported: !1,
  internal_querier: null,
  internal_jediTermInput: Ajn(),
});
re.displayName = "InternalStdinContext";
var Nxt = re;
var Ue = () => Se(Nxt),
  LU = Ue;
V();
var N = Object.freeze({}),
  x = fn(N);
function Ejn(t) {
  let s = v(6),
    { storageV5: r, credentials: n, children: a } = t,
    i;
  if (s[0] !== n || s[1] !== r)
    (i = r === void 0 && n === void 0 ? N : { storageV5: r, credentials: n }),
      (s[0] = n),
      (s[1] = r),
      (s[2] = i);
  else i = s[2];
  let o = i,
    l;
  if (s[3] !== a || s[4] !== o)
    (l = e(x.Provider, { value: o, children: a })), (s[3] = a), (s[4] = o), (s[5] = l);
  else l = s[5];
  return l;
}
function Xe() {
  return Se(x);
}
var W = "dark",
  _pe = fn({
    themeSetting: W,
    setThemeSetting: () => {},
    setPreviewTheme: () => {},
    cancelPreview: () => {},
    currentTheme: W,
    resolvedTheme: tse(W),
    activeThemeOverrides: void 0,
    customThemes: [],
    reloadCustomThemes: () => Promise.resolve(),
    setPreviewOverrides: () => {},
  });
function Bdr() {
  let { value: t, source: r } = Kl("theme", "dark");
  if (r === "default") {
    let { hasCompletedOnboarding: n, lastOnboardingVersion: a } = _e();
    if (!n && a === void 0) return "auto";
  }
  return t;
}
function jdr(t) {
  let i = v(45),
    { children: r, initialState: n, onThemeSave: a } = t,
    { storageV5: s } = Xe(),
    o;
  if (i[0] !== a || i[1] !== s)
    (o = (l) => (a ? a(l) : Uge("theme", l, s))), (i[0] = a), (i[1] = s), (i[2] = o);
  else o = i[2];
  let u = o,
    [p, vt] = _(n ?? Bdr),
    [ft, H] = _(null),
    [ht, Tt] = _(null),
    [Y, St] = _(aBs),
    ye;
  if (i[3] === R) (ye = Zre()), (i[3] = ye);
  else ye = i[3];
  let Ee = ye.pluginThemes,
    z = Pt(Ee.subscribe, Ee.getState),
    Pe;
  if (i[4] !== z || i[5] !== Y) (Pe = [...Y, ...z]), (i[4] = z), (i[5] = Y), (i[6] = Pe);
  else Pe = i[6];
  let f = Pe,
    xe;
  if (i[7] !== n || i[8] !== p)
    (xe = () => ((n ?? p) === "auto" ? wet() : "dark")), (i[7] = n), (i[8] = p), (i[9] = xe);
  else xe = i[9];
  let [gt, y] = _(xe),
    m = ft ?? p,
    we;
  if (i[10] !== s) (we = () => J8n(s).then(St)), (i[10] = s), (i[11] = we);
  else we = i[11];
  let d = we,
    Re,
    Ce;
  if (i[12] !== d)
    (Re = () => (d(), lBs(() => void d()))), (Ce = [d]), (i[12] = d), (i[13] = Re), (i[14] = Ce);
  else (Re = i[13]), (Ce = i[14]);
  D(Re, Ce);
  let { internal_querier: E } = LU(),
    ke,
    Me;
  if (i[15] !== m)
    (ke = () => {
      if (m !== "auto") {
        return;
      }
      return (y(wet()), OKn(() => y(wet())));
    }),
      (Me = [m]),
      (i[15] = m),
      (i[16] = ke),
      (i[17] = Me);
  else (ke = i[16]), (Me = i[17]);
  D(ke, Me);
  let Ie, Oe;
  if (i[18] !== m || i[19] !== E)
    (Ie = () => {
      if (m !== "auto" || !E) {
        return;
      }
      let Ae;
      let Ke = !1;
      return (
        import("/$bunfs/root/chunk-taecctfg.js").then((I) => {
          let { watchSystemTheme: yt } = I;
          if (Ke) {
            return;
          }
          Ae = yt(E, y);
        }),
        () => {
          (Ke = !0), Ae?.();
        }
      );
    }),
      (Oe = [m, E]),
      (i[18] = m),
      (i[19] = E),
      (i[20] = Ie),
      (i[21] = Oe);
  else (Ie = i[20]), (Oe = i[21]);
  D(Ie, Oe);
  let I;
  if (i[22] !== m) (I = G5(m)), (i[22] = m), (i[23] = I);
  else I = i[23];
  let P = I,
    Le;
  if (i[24] !== P || i[25] !== f)
    (Le = P ? f.find((Et) => Et.slug === P) : void 0), (i[24] = P), (i[25] = f), (i[26] = Le);
  else Le = i[26];
  let X = Le,
    h = X ? X.base : m === "auto" ? gt : P ? "dark" : m,
    T = ht ?? X?.overrides,
    Ne;
  if (i[27] !== T || i[28] !== h) (Ne = GNo(tse(h), T)), (i[27] = T), (i[28] = h), (i[29] = Ne);
  else Ne = i[29];
  let Q = Ne,
    We;
  if (i[30] === R) (We = () => H(null)), (i[30] = We);
  else We = i[30];
  let xt = We,
    O;
  if (i[31] !== u)
    (O = (Z) => {
      if ((vt(Z), H(null), Z === "auto")) y(wet());
      u(Z);
    }),
      (i[31] = u),
      (i[32] = O);
  else O = i[32];
  let Be;
  if (i[33] === R)
    (Be = (je) => {
      if ((H(je), je === "auto")) y(wet());
    }),
      (i[33] = Be);
  else Be = i[33];
  let De;
  if (
    i[34] !== T ||
    i[35] !== h ||
    i[36] !== f ||
    i[37] !== d ||
    i[38] !== Q ||
    i[39] !== O ||
    i[40] !== p
  )
    (De = {
      themeSetting: p,
      setThemeSetting: O,
      setPreviewTheme: Be,
      cancelPreview: xt,
      currentTheme: h,
      resolvedTheme: Q,
      activeThemeOverrides: T,
      customThemes: f,
      reloadCustomThemes: d,
      setPreviewOverrides: Tt,
    }),
      (i[34] = T),
      (i[35] = h),
      (i[36] = f),
      (i[37] = d),
      (i[38] = Q),
      (i[39] = O),
      (i[40] = p),
      (i[41] = De);
  else De = i[41];
  let ee = De,
    Je;
  if (i[42] !== r || i[43] !== ee)
    (Je = e(_pe.Provider, { value: ee, children: r })), (i[42] = r), (i[43] = ee), (i[44] = Je);
  else Je = i[44];
  return Je;
}
function hi() {
  let n = v(3),
    { currentTheme: t, setThemeSetting: r } = Se(_pe),
    a;
  if (n[0] !== t || n[1] !== r) (a = [t, r]), (n[0] = t), (n[1] = r), (n[2] = a);
  else a = n[2];
  return a;
}
function nDe() {
  return Se(_pe).themeSetting;
}
function Wdr() {
  let n = v(3),
    { setPreviewTheme: t, cancelPreview: r } = Se(_pe),
    a;
  if (n[0] !== r || n[1] !== t)
    (a = { setPreviewTheme: t, cancelPreview: r }), (n[0] = r), (n[1] = t), (n[2] = a);
  else a = n[2];
  return a;
}
function eN() {
  return Se(_pe).resolvedTheme;
}
function Gdr() {
  return Se(_pe).activeThemeOverrides;
}
function KQe() {
  let a = v(4),
    { customThemes: t, reloadCustomThemes: r, setPreviewOverrides: n } = Se(_pe),
    s;
  if (a[0] !== t || a[1] !== r || a[2] !== n)
    (s = { customThemes: t, reloadCustomThemes: r, setPreviewOverrides: n }),
      (a[0] = t),
      (a[1] = r),
      (a[2] = n),
      (a[3] = s);
  else s = a[3];
  return s;
}
V();
var r5 = fn(null),
  zdr = r5.Provider;
function s5() {
  let t = Se(r5);
  if (!t) throw Error("useTerminalNotification must be used within TerminalWriteProvider");
  let r = be(
      ({ message: o, title: l }) => {
        let u = l ? `${l}: ${o}` : o;
        t(q2(NT(u_.ITERM2, u)));
      },
      [t],
    ),
    n = be(
      ({ message: o, title: l, id: u }) => {
        t(q2(NT(u_.KITTY, `i=${u}:d=0:p=title`, l))),
          t(q2(NT(u_.KITTY, `i=${u}:p=body`, o))),
          t(q2(NT(u_.KITTY, `i=${u}:d=1:a=focus`, "")));
      },
      [t],
    ),
    a = be(
      ({ message: o, title: l }) => {
        t(q2(NT(u_.GHOSTTY, "notify", l, o)));
      },
      [t],
    ),
    s = be(() => {
      t(TW);
    }, [t]),
    i = be(
      (o) => {
        if (!xBe()) return;
        if (!o) {
          t(q2(NT(u_.ITERM2, Hkn.PROGRESS, qyt.CLEAR, "")));
          return;
        }
        switch (o) {
          case "completed":
            t(q2(NT(u_.ITERM2, Hkn.PROGRESS, qyt.CLEAR, "")));
            break;
          case "indeterminate":
            t(q2(NT(u_.ITERM2, Hkn.PROGRESS, qyt.INDETERMINATE, "")));
            break;
        }
      },
      [t],
    );
  return oe(
    () => ({ notifyITerm2: r, notifyKitty: n, notifyGhostty: a, notifyBell: s, progress: i }),
    [r, n, a, s, i],
  );
}
function pt(t) {
  "use no memo";
  return cms(t);
}
function cms(t) {
  return e("ink-unsorted-box", { ...t });
}
var Nk = pt;
V();
function fe({ background: t, foreground: r }) {
  return NT(u_.SET_BG_COLOR, t) + NT(u_.SET_FG_COLOR, r);
}
function he() {
  return NT(u_.RESET_BG_COLOR) + NT(u_.RESET_FG_COLOR);
}
var M = {
  bracketedPaste: 0,
  themeReports: 0,
  extendedKeys: 0,
  progress: 0,
  altScreen: 1,
  altScreenKeys: 2,
  mouse: 2,
  mousePixels: 2,
  surface: 3,
  focusEvents: 4,
};
function Te(t) {
  switch (t) {
    case "bracketedPaste":
      return { mode: t, on: lBl, off: z0r };
    case "themeReports":
      return { mode: t, on: dBl, off: V0r };
    case "focusEvents":
      return { mode: t, on: K0r, off: w9n };
    case "mousePixels":
      return { mode: t, on: cBl, off: Y0r };
    case "extendedKeys":
      return {
        mode: t,
        get on() {
          return qun();
        },
        get off() {
          return Vun() + gpt();
        },
      };
    case "altScreen":
      return {
        mode: t,
        on: Okn + c1 + cM,
        get off() {
          return s8t + Vun();
        },
      };
    case "altScreenKeys":
      return {
        mode: t,
        get on() {
          return qun();
        },
        get off() {
          return gpt();
        },
      };
  }
}
class Cjn {
  entries = [];
  suspended = !1;
  kept;
  get isSuspended() {
    return this.suspended;
  }
  isSet(t) {
    return this.entries.some((r) => r.mode === t);
  }
  set(t, r) {
    if (this.isSet(t)) return "";
    let n = this.add(this.entry(t, r));
    if (t === "altScreen") n += this.add(Te("altScreenKeys"));
    return this.suspended ? "" : n;
  }
  setProgress(t) {
    this.remove("progress");
    let r = this.add({
      mode: "progress",
      get on() {
        return Xki(t);
      },
      get off() {
        return Xki(null);
      },
    });
    return this.suspended ? "" : r;
  }
  reset(t) {
    if (!this.isSet(t)) return "";
    let r = t === "altScreen" ? this.remove("altScreenKeys") : "",
      n = this.remove(t);
    if (this.suspended && t === this.kept) return ((this.kept = void 0), n);
    return this.suspended ? "" : r + n;
  }
  reassert(t) {
    if (this.suspended) return "";
    return this.entries.find((r) => r.mode === t)?.on ?? "";
  }
  reassertKeys() {
    if (this.suspended) return "";
    let t = this.isSet("altScreen") ? "altScreenKeys" : "extendedKeys";
    return this.entries.find((r) => r.mode === t)?.on ?? "";
  }
  reassertFrom(t) {
    if (this.suspended || !this.isSet(t)) return "";
    return this.entries.filter((r) => M[r.mode] >= M[t]).reduce((r, n) => r + n.on, "");
  }
  suspend(t) {
    if (this.suspended) return "";
    return (
      (this.suspended = !0),
      (this.kept = t),
      this.entries.reduceRight((r, n) => (n.mode === t ? r : r + n.off), "")
    );
  }
  resume({ clearKeys: t = !1 } = {}) {
    if (!this.suspended) return "";
    (this.suspended = !1), (this.kept = void 0);
    let r = this.isSet("altScreen"),
      n = t ? Vun() + (r ? "" : gpt()) : "";
    return this.entries.reduce((a, s) => a + s.on + (t && s.mode === "altScreen" ? gpt() : ""), n);
  }
  resetAll() {
    let t = this.suspended ? this.entries.filter((r) => r.mode === this.kept) : this.entries;
    return ((this.entries = []), (this.kept = void 0), t.reduceRight((r, n) => r + n.off, ""));
  }
  entry(t, r) {
    switch (t) {
      case "mouse": {
        let n = typeof r === "string" ? r : "off";
        return { mode: t, on: X0r(n), off: n === "off" ? "" : aot };
      }
      case "surface":
        return { mode: t, on: typeof r === "object" ? fe(r) : "", off: he() };
      default:
        return Te(t);
    }
  }
  add(t) {
    let r = this.entries.findIndex((n) => M[n.mode] > M[t.mode]);
    if (r === -1) this.entries.push(t);
    else this.entries.splice(r, 0, t);
    return t.on;
  }
  remove(t) {
    let r = this.entries.findIndex((n) => n.mode === t);
    if (r === -1) return "";
    return this.entries.splice(r, 1)[0].off;
  }
}
var ge = fn(new Cjn());
ge.displayName = "InternalTerminalModesContext";
var Fxt = ge;
V();
var bh = fn(null);
export {
  Ejn,
  Xe,
  mKt,
  Tjn,
  Ajn,
  NZa,
  Bki,
  jki,
  FZa,
  Nxt,
  LU,
  _pe,
  Bdr,
  jdr,
  hi,
  nDe,
  Wdr,
  eN,
  Gdr,
  KQe,
  Cjn,
  cms,
  Nk,
  bh,
  Fxt,
  r5,
  zdr,
  s5,
};
