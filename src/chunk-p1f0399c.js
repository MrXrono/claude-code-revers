// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gns, gQo } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { bk, au, Fuo, $uo, Uuo, Buo } from "/$bunfs/root/chunk-ztabswsf.js";
import { fh } from "/$bunfs/root/chunk-gex1cjhc.js";
import { X8n, Ou } from "/$bunfs/root/chunk-8qtefhks.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Buffer as w } from "buffer";
var fe = /^\x1b\[(\d*(?:;\d*){0,5})_$/,
  ce = 1,
  le = 2,
  de = 4,
  pe = 8,
  me = 16,
  xe = 8,
  be = 9,
  ye = 13,
  he = 18,
  Ee = 27,
  ge = 32,
  W = 112,
  Pe = 115,
  X = 116,
  _e = 123,
  Re = 8,
  Se = {
    33: { code: 5, final: "~" },
    34: { code: 6, final: "~" },
    35: { code: 1, final: "F" },
    36: { code: 1, final: "H" },
    37: { code: 1, final: "D" },
    38: { code: 1, final: "A" },
    39: { code: 1, final: "C" },
    40: { code: 1, final: "B" },
    45: { code: 2, final: "~" },
    46: { code: 3, final: "~" },
  },
  Ae = [15, 17, 18, 19, 20, 21, 23, 24];
function q(e, n) {
  let t = fe.exec(e);
  if (!t) return null;
  let r = L(t, 1).split(";"),
    o = O(r, 0, 0),
    u = O(r, 2, 0),
    f = O(r, 3, 0) !== 0,
    p = O(r, 4, 0),
    c = Math.min(Math.max(O(r, 5, 1), 1), Re);
  if (!f) {
    if (o === he && u !== 0) return { sequences: [String.fromCharCode(u)], highSurrogate: "" };
    return { sequences: [], highSurrogate: n };
  }
  let i = (p & (le | ce)) !== 0,
    y = (p & (pe | de)) !== 0,
    P = (p & me) !== 0,
    a = i && y && u > 32 && u !== 127,
    l = y && !a,
    m = i && !a,
    d = 1 + (P ? 1 : 0) + (m ? 2 : 0) + (l ? 4 : 0),
    h = Se[o];
  if (h) {
    if (h.final === "~") return _(c, d === 1 ? au(h.code, "~") : au(h.code, d, "~"));
    return _(c, d === 1 ? au(h.final) : au(1, d, h.final));
  }
  if (o >= W && o <= Pe) {
    let g = String.fromCharCode(80 + (o - W));
    return _(c, d === 1 ? `\x1BO${g}` : au(1, d, g));
  }
  if (o >= X && o <= _e) {
    let g = Ae[o - X];
    return _(c, d === 1 ? au(g, "~") : au(g, d, "~"));
  }
  let E = m ? "\x1B" : "";
  switch (o) {
    case xe:
      return _(c, E + (l ? "\b" : "\x7F"));
    case be:
      return _(c, E + (P ? au("Z") : "\t"));
    case ye:
      return _(
        c,
        E +
          (l
            ? `
`
            : "\r"),
      );
    case Ee:
      return _(c, E + "\x1B");
    default:
      break;
  }
  let x = u;
  if (l && o === ge) x = 0;
  else if (x === 0) {
    let g = o >= 65 && o <= 90,
      ue = o >= 48 && o <= 57;
    if (!(l || m) || !(g || ue)) return { sequences: [], highSurrogate: n };
    if (((x = g && !P ? o + 32 : o), l)) x = Y(x);
  } else if (l) x = Y(x);
  if (x >= 55296 && x <= 56319) return { sequences: [], highSurrogate: String.fromCharCode(x) };
  let R = String.fromCharCode(x);
  if (x >= 56320 && x <= 57343) {
    if (!n) return { sequences: [], highSurrogate: "" };
    R = n + R;
  }
  return _(c, E + R);
}
function O(e, n, t) {
  let r = e[n];
  return r === void 0 || r === "" ? t : parseInt(r, 10);
}
function _(e, n) {
  return { sequences: Array(e).fill(n), highSurrogate: "" };
}
function Y(e) {
  if (e < 32) return e;
  if ((e >= 64 && e <= 95) || (e >= 97 && e <= 122)) return e & 31;
  switch (e) {
    case 32:
    case 50:
      return 0;
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
      return e - 51 + 27;
    case 56:
    case 63:
      return 127;
    case 47:
      return 31;
    default:
      return e;
  }
}
var Ie = /^(?:\x1b)([a-zA-Z0-9])$/,
  Te = /^(?:\x1b+)(O|N|\[|\[\[)(?:(\d+)(?:;(\d+))?([~^$])|(?:1;)?(\d+)?([a-zA-Z]))/,
  k = /^\x1b\[(\d+)(?::(\d*)(?::(\d+))?)?(?:;(\d+))?u/,
  U = /^\x1b\[27;(\d+);(\d+)~/,
  Oe = /^\x1b\[\?(\d+);(\d+)\$y$/,
  Ce = /^\x1b\[\?([\d;]*)c$/,
  ke = /^\x1b\[>([\d;]*)c$/,
  Me = /^\x1b\[\?(\d+)u$/,
  Ke = /^\x1b\[\?(\d+);(\d+)R$/,
  we = /^\x1b\[(?!1;(?:\d|1[0-6])R)(\d+);(\d+)R$/,
  Be = /^\x1b\[6;(\d+);(\d+)t$/,
  De = /^\x1b\[\?997;([12])n$/,
  ve = /^\x1b\](\d+);(.*?)(?:\x07|\x1b\\)$/s,
  Ne = /^\x1bP>\|(.*?)(?:\x07|\x1b\\)$/s,
  $e = /^\x1b_G(?:[^;]*,)?i=(\d+)[^;]*;(.*?)\x1b\\$/s,
  M = /^\x1b\[<(\d+);(-?\d+);(-?\d+)([Mm])$/,
  G = /^\x1b\[<[\d;-]*$/,
  Fe = /^\x1b\[<[\d;-]*[Mm]/,
  Ue = /^\x1b[[\]P_]?$/,
  Ge = 32;
function B(e) {
  return e.length <= Ge && G.test(e);
}
var He = /^\x1b\[(?:[0-9:;]+|[<=>?][0-9:;]*[ -/]*)$/,
  We = /^\x1b(?:\][0-9]|P[0-9>|$+=!]|_G)[^\x07]*$/s,
  Xe = 256,
  Ye = 64;
function C(e) {
  if (G.test(e)) return B(e);
  if (We.test(e)) return e.length <= Xe;
  return e.length <= Ye && He.test(e);
}
function se(e) {
  return { ...e, incomplete: "", droppedMousePrefix: e.incomplete };
}
function D(e) {
  if (e.startsWith("\x1B[")) {
    let n;
    if ((n = Oe.exec(e)))
      return { type: "decrpm", mode: parseInt(L(n, 1), 10), status: parseInt(L(n, 2), 10) };
    if ((n = Ce.exec(e))) return { type: "da1", params: z(L(n, 1)) };
    if ((n = ke.exec(e))) return { type: "da2", params: z(L(n, 1)) };
    if ((n = Me.exec(e))) return { type: "kittyKeyboard", flags: parseInt(L(n, 1), 10) };
    if ((n = Ke.exec(e)))
      return { type: "cursorPosition", row: parseInt(L(n, 1), 10), col: parseInt(L(n, 2), 10) };
    if ((n = we.exec(e)))
      return { type: "cursorReport", row: parseInt(L(n, 1), 10), col: parseInt(L(n, 2), 10) };
    if ((n = De.exec(e))) return { type: "themeNotify", dark: n[1] === "1" };
    if ((n = Be.exec(e)))
      return { type: "cellSize", height: parseInt(L(n, 1), 10), width: parseInt(L(n, 2), 10) };
    return null;
  }
  if (e.startsWith("\x1B]")) {
    let n = ve.exec(e);
    if (n) return { type: "osc", code: parseInt(L(n, 1), 10), data: L(n, 2) };
  }
  if (e.startsWith("\x1BP")) {
    let n = Ne.exec(e);
    if (n) return { type: "xtversion", name: L(n, 1) };
  }
  if (e.startsWith("\x1B_")) {
    let n = $e.exec(e);
    if (n) return { type: "kittyGraphics", id: parseInt(L(n, 1), 10), message: L(n, 2) };
  }
  return null;
}
function qe(e) {
  let n = gQo(e, { x10Mouse: !0 }).tokens[0]?.value ?? "";
  return n === Fuo || M.test(n) || D(n) !== null;
}
function z(e) {
  if (!e) return [];
  return e.split(";").map((n) => parseInt(n, 10));
}
var Vdr = {
  mode: "NORMAL",
  incomplete: "",
  pasteBuffer: "",
  pendingByteEvents: [],
  droppedMousePrefix: "",
  flushedEscapePrefix: "",
  win32HighSurrogate: "",
};
function ze(e, n) {
  let t = n.CLAUDE_CODE_BS_AS_CTRL_BACKSPACE;
  if (Le(t)) return !0;
  if (ui(t)) return !1;
  return e === "win32" && n.TERM_PROGRAM !== "mintty" && n.TERM !== "cygwin";
}
function Gki() {
  return ze("linux", process.env);
}
function oe() {
  let e = Af()?.keyDialect;
  return e !== void 0 ? e : X8n(s.TERM);
}
function Ve() {
  return oe() === "st";
}
function K() {
  return {
    x10Mouse: !0,
    escPrefixedKeyIsAlt: oe() === "rxvt",
    sizeLeavesOutReplies: Ou().newRendererEnabled === !0,
  };
}
function Ze(e, n) {
  let t = e.CLAUDE_CODE_ALTGR_AS_TEXT;
  if (Le(t)) return "force";
  if (ui(t)) return "off";
  return (n ?? !!e.WT_SESSION) ? "auto" : "off";
}
function je() {
  return Ze(process.env, Af()?.wtSession);
}
function ie(e) {
  return (e > 32 && e < 127) || (e >= 160 && e < 55296);
}
function Je(e) {
  return (e >= 48 && e <= 57) || (e >= 65 && e <= 90) || (e >= 97 && e <= 122);
}
function V(e, n, t) {
  return {
    kind: "key",
    name: String.fromCodePoint(n),
    fn: !1,
    ctrl: !1,
    meta: !1,
    shift: t,
    option: !1,
    super: !1,
    sequence: e,
    raw: e,
    col: void 0,
    row: void 0,
  };
}
function Z(e, n) {
  if (!(e.ctrl && e.meta) || e.super) return !1;
  if (!ie(n)) return !1;
  let t = je();
  if (t === "off") return !1;
  return t === "force" || !Je(n);
}
function Qe(e) {
  if (w.isBuffer(e))
    if (e[0] > 127 && e[1] === void 0) return ((e[0] -= 128), "\x1B" + String(e));
    else return String(e);
  else if (e !== void 0 && typeof e !== "string") return String(e);
  else if (!e) return "";
  else return e;
}
function v(e, n) {
  if (e.inPaste) e.pasteBuffer += String.fromCharCode(n.byte);
  else e.keys.push(T(n.seq));
}
function I(e) {
  let n = e.pending;
  e.pending = [];
  for (let t of n) v(e, t);
}
function N(e, n, t) {
  if (e.pending.length === 0) {
    if (t >= 194 && t <= 244) {
      e.pending = [{ seq: n, byte: t }];
      return;
    }
    v(e, { seq: n, byte: t });
    return;
  }
  if (t >= 128 && t <= 191) {
    e.pending = [...e.pending, { seq: n, byte: t }];
    let r = L(e.pending, 0).byte,
      o = r <= 223 ? 2 : r <= 239 ? 3 : 4;
    if (e.pending.length < o) return;
    let u = e.pending;
    e.pending = [];
    let f = w.from(u.map((c) => c.byte)).toString("utf8");
    if ([...f].length !== 1 || w.byteLength(f, "utf8") !== u.length) for (let c of u) v(e, c);
    else if (e.inPaste) e.pasteBuffer += f;
    else e.keys.push(T(f));
    return;
  }
  I(e), N(e, n, t);
}
function nwo(e, n = "") {
  let t = n === null,
    r = t ? "" : Qe(n),
    o = e.droppedMousePrefix,
    u = t ? e.flushedEscapePrefix : "",
    f;
  if (t && e.mode !== "IN_PASTE") {
    let a = e.incomplete;
    if (C(a)) f = { tokens: [], unfinished: a };
    else if (G.test(a)) (o = a), (f = { tokens: [], unfinished: "" });
    else {
      if (Ue.test(a)) u = a;
      f = { tokens: gns(a, K()), unfinished: "" };
    }
  } else if (t) f = { tokens: gns(e.incomplete, K()), unfinished: "" };
  else {
    let a = e.flushedEscapePrefix + r,
      l = a !== r && qe(a) ? a : r;
    f = gQo(e.incomplete + l, K());
  }
  let { tokens: p, unfinished: c } = f,
    i = {
      keys: [],
      inPaste:
        e.mode === "IN_PASTE" || p.find((a) => a.value === Fuo || a.value === $uo)?.value === $uo,
      pasteBuffer: e.pasteBuffer,
      pending: e.pendingByteEvents,
    },
    y = e.win32HighSurrogate;
  for (let a of p)
    if (a.type === "sequence")
      if (((o = ""), a.value === Fuo)) I(i), (i.inPaste = !0), (i.pasteBuffer = "");
      else if (a.value === $uo)
        I(i),
          i.keys.push({ kind: "paste", text: i.pasteBuffer }),
          (i.inPaste = !1),
          (i.pasteBuffer = "");
      else if (i.inPaste) {
        if (ne(a.value)) continue;
        let l = Q(a.value);
        if (l !== void 0) {
          N(i, a.value, l);
          continue;
        }
        if (!D(a.value) && !ee.test(a.value)) I(i);
        i.pasteBuffer += rn(a.value);
      } else {
        let l = q(a.value, y);
        if (l) {
          I(i), (y = l.highSurrogate);
          for (let E of l.sequences) i.keys.push(T(E));
          continue;
        }
        let m = Q(a.value);
        if (m !== void 0) {
          N(i, a.value, m);
          continue;
        }
        let d = D(a.value);
        if (d) {
          i.keys.push({ kind: "response", sequence: a.value, response: d });
          continue;
        }
        let h = te(a.value);
        if (h) {
          i.keys.push(h);
          continue;
        }
        if (a.value === Buo || (!ne(a.value) && !ee.test(a.value))) I(i);
        if (a.value === Uuo || a.value === Buo) {
          i.keys.push({ kind: "focus", focused: a.value === Uuo });
          continue;
        }
        i.keys.push(T(a.value));
      }
    else if (a.type === "text") {
      I(i);
      let l = a.value;
      if (!i.inPaste && o) {
        let m = o + l,
          d = Fe.exec(m);
        if (d) {
          if (((o = ""), (l = m.slice(d[0].length)), !l)) continue;
        } else if (B(m)) {
          o = m;
          continue;
        } else o = "";
      } else if (!i.inPaste && B(l)) {
        o = l;
        continue;
      }
      if (i.inPaste) i.pasteBuffer += l;
      else if (/^\[<\d+;-?\d+;-?\d+[Mm]$/.test(l) || /^\[M[\x60-\x7f][\x20-\uffff]{2}$/.test(l)) {
        let m = "\x1B" + l,
          d = te(m);
        i.keys.push(d ?? T(m));
      } else i.keys.push(T(l));
    }
  if (t) I(i);
  if (t && i.inPaste) {
    if (i.pasteBuffer) i.keys.push({ kind: "paste", text: i.pasteBuffer });
    (i.inPaste = !1), (i.pasteBuffer = "");
  }
  let P = {
    mode: i.inPaste ? "IN_PASTE" : "NORMAL",
    incomplete: c,
    pasteBuffer: i.pasteBuffer,
    pendingByteEvents: i.pending,
    droppedMousePrefix: o,
    flushedEscapePrefix: u,
    win32HighSurrogate: y,
  };
  return [i.keys, P];
}
var en = {
    OP: "f1",
    OQ: "f2",
    OR: "f3",
    OS: "f4",
    "[P": "f1",
    "[Q": "f2",
    "[S": "f4",
    Op: "0",
    Oq: "1",
    Or: "2",
    Os: "3",
    Ot: "4",
    Ou: "5",
    Ov: "6",
    Ow: "7",
    Ox: "8",
    Oy: "9",
    Oj: "*",
    Ok: "+",
    Ol: ",",
    Om: "-",
    On: ".",
    Oo: "/",
    OM: "return",
    "[11~": "f1",
    "[12~": "f2",
    "[13~": "f3",
    "[14~": "f4",
    "[[A": "f1",
    "[[B": "f2",
    "[[C": "f3",
    "[[D": "f4",
    "[[E": "f5",
    "[15~": "f5",
    "[17~": "f6",
    "[18~": "f7",
    "[19~": "f8",
    "[20~": "f9",
    "[21~": "f10",
    "[23~": "f11",
    "[24~": "f12",
    "[A": "up",
    "[B": "down",
    "[C": "right",
    "[D": "left",
    "[E": "clear",
    "[F": "end",
    "[H": "home",
    OA: "up",
    OB: "down",
    OC: "right",
    OD: "left",
    OE: "clear",
    OF: "end",
    OH: "home",
    "[1~": "home",
    "[2~": "insert",
    "[3~": "delete",
    "[4~": "end",
    "[5~": "pageup",
    "[6~": "pagedown",
    "[[5~": "pageup",
    "[[6~": "pagedown",
    "[7~": "home",
    "[8~": "end",
    "[a": "up",
    "[b": "down",
    "[c": "right",
    "[d": "left",
    "[e": "clear",
    "[2$": "insert",
    "[3$": "delete",
    "[5$": "pageup",
    "[6$": "pagedown",
    "[7$": "home",
    "[8$": "end",
    Oa: "up",
    Ob: "down",
    Oc: "right",
    Od: "left",
    Oe: "clear",
    "[2^": "insert",
    "[3^": "delete",
    "[5^": "pageup",
    "[6^": "pagedown",
    "[7^": "home",
    "[8^": "end",
    "[Z": "tab",
  },
  nn = (e) =>
    ["[a", "[b", "[c", "[d", "[e", "[2$", "[3$", "[5$", "[6$", "[7$", "[8$", "[Z"].includes(e),
  tn = (e) => ["Oa", "Ob", "Oc", "Od", "Oe", "[2^", "[3^", "[5^", "[6^", "[7^", "[8^"].includes(e);
function F(e) {
  let n = e - 1;
  return { shift: !!(n & 1), meta: !!(n & 2), ctrl: !!(n & 4), super: !!(n & 8) };
}
function j(e) {
  switch (e) {
    case 8:
      return "backspace";
    case 9:
      return "tab";
    case 13:
      return "return";
    case 27:
      return "escape";
    case 32:
      return "space";
    case 127:
      return "backspace";
    case 57399:
      return "0";
    case 57400:
      return "1";
    case 57401:
      return "2";
    case 57402:
      return "3";
    case 57403:
      return "4";
    case 57404:
      return "5";
    case 57405:
      return "6";
    case 57406:
      return "7";
    case 57407:
      return "8";
    case 57408:
      return "9";
    case 57409:
      return ".";
    case 57410:
      return "/";
    case 57411:
      return "*";
    case 57412:
      return "-";
    case 57413:
      return "+";
    case 57414:
      return "return";
    case 57415:
      return "=";
    case 57416:
      return ",";
    case 57417:
      return "left";
    case 57418:
      return "right";
    case 57419:
      return "up";
    case 57420:
      return "down";
    case 57421:
      return "pageup";
    case 57422:
      return "pagedown";
    case 57423:
      return "home";
    case 57424:
      return "end";
    case 57425:
      return "insert";
    case 57426:
      return "delete";
    default:
      if (e >= 32 && e <= 126) return String.fromCharCode(e).toLowerCase();
      if (e >= 160 && e < 55296) return String.fromCodePoint(e);
      return;
  }
}
function J(e, n) {
  if (!e.ctrl || e.shift || e.meta || e.super) return;
  switch (n) {
    case 91:
      return "escape";
    case 109:
    case 77:
      return "return";
    case 105:
    case 73:
      return "tab";
    case 104:
    case 72:
      return "backspace";
    default:
      return;
  }
}
function Q(e) {
  let n,
    t,
    r = k.exec(e);
  if (r) (n = parseInt(L(r, 1), 10)), (t = r[4] === void 0 ? void 0 : parseInt(r[4], 10));
  else if ((r = U.exec(e))) (t = parseInt(L(r, 1), 10)), (n = parseInt(L(r, 2), 10));
  if (n === void 0 || n < 128 || n > 255) return;
  if (t !== void 0 && t !== 1) return;
  return n;
}
function $Za(e) {
  let n = parseInt(k.exec(e)?.[2] ?? "", 10);
  return ie(n) ? String.fromCodePoint(n) : void 0;
}
function rn(e) {
  let n = k.exec(e),
    t = n ? parseInt(L(n, 1), 10) : void 0,
    r = n ? (n[4] ? parseInt(n[4], 10) : 1) : 1;
  if (t === void 0 && (n = U.exec(e))) (r = parseInt(L(n, 1), 10)), (t = parseInt(L(n, 2), 10));
  if (t !== void 0 && t <= 1114111) {
    if (r < 1) r = 1;
    if (F(r).ctrl)
      switch (t) {
        case 105:
        case 73:
          return "\t";
        case 106:
        case 74:
          return `
`;
        case 109:
        case 77:
          return "\r";
      }
    return String.fromCodePoint(t);
  }
  return e;
}
var sn = /^\x1b\[M[\x60-\x7f][\x20-\uffff]{2}$/,
  ee = /^\x1b\[M[\x20-\x7f][\x20-\uffff]{2}$/;
function ne(e) {
  return e === Uuo || e === Buo || M.test(e) || sn.test(e);
}
function UZa(e) {
  let n = e.kind === "key" && /^\x1b\[1;(\d+)R$/.exec(e.sequence ?? "");
  return n
    ? {
        kind: "response",
        sequence: n[0],
        response: { type: "cursorReport", row: 1, col: Number(n[1]) },
      }
    : void 0;
}
function te(e) {
  let n = M.exec(e);
  if (!n) return null;
  let t = parseInt(L(n, 1), 10);
  if ((t & 192) !== 0) return null;
  return {
    kind: "mouse",
    button: t,
    action: n[4] === "M" ? "press" : "release",
    col: parseInt(L(n, 2), 10),
    row: parseInt(L(n, 3), 10),
  };
}
function T(e = "") {
  let n = {
      kind: "key",
      name: "",
      fn: !1,
      ctrl: !1,
      meta: !1,
      shift: !1,
      option: !1,
      super: !1,
      sequence: e,
      raw: e,
      col: void 0,
      row: void 0,
    },
    t;
  if ((t = k.exec(e))) {
    let r = parseInt(L(t, 1), 10),
      o = t[4] ? parseInt(t[4], 10) : 1,
      u = F(o);
    if (Z(u, r)) return V(e, r, u.shift);
    let f = t[3] ? parseInt(t[3], 10) : void 0,
      p = f !== void 0 && (u.ctrl ? r > 127 : u.meta && r >= 880 && f >= 97 && f <= 122) ? f : r,
      c = J(u, p);
    return {
      kind: "key",
      name: c ?? j(p),
      fn: !1,
      ctrl: c === void 0 && u.ctrl,
      meta: u.meta,
      shift: u.shift,
      option: !1,
      super: u.super,
      sequence: e,
      raw: e,
      col: void 0,
      row: void 0,
    };
  }
  if ((t = U.exec(e))) {
    let r = F(parseInt(L(t, 1), 10)),
      o = parseInt(L(t, 2), 10);
    if (Z(r, o)) return V(e, o, r.shift);
    let u = J(r, o);
    return {
      kind: "key",
      name: u ?? j(o),
      fn: !1,
      ctrl: u === void 0 && r.ctrl,
      meta: r.meta,
      shift: r.shift,
      option: !1,
      super: r.super,
      sequence: e,
      raw: e,
      col: void 0,
      row: void 0,
    };
  }
  if ((t = M.exec(e))) {
    let r = parseInt(L(t, 1), 10),
      o = parseInt(L(t, 2), 10),
      u = parseInt(L(t, 3), 10);
    return re(e, r, o, u) ?? A(e, "mouse", !1);
  }
  if (e.length === 6 && e.startsWith("\x1B[M")) {
    let r = e.charCodeAt(3) - 32,
      o = e.charCodeAt(4) - 32,
      u = e.charCodeAt(5) - 32;
    return re(e, r, o, u) ?? A(e, "mouse", !1);
  }
  if (e === "\r" || e === "\x1B\r")
    (n.raw = void 0), (n.name = "return"), (n.meta = e.length === 2);
  else if (
    e ===
      `
` ||
    e ===
      `\x1B
`
  )
    (n.name = "enter"), (n.meta = e.length === 2);
  else if (e === "\t" || e === "\x1B\t") (n.name = "tab"), (n.meta = e.length === 2);
  else if (e === "\b" || e === "\x1B\b") {
    if (((n.name = "backspace"), (n.meta = e.charAt(0) === "\x1B"), Gki())) n.ctrl = !0;
  } else if (e === "\x7F" || e === "\x1B\x7F")
    (n.name = "backspace"), (n.meta = e.charAt(0) === "\x1B");
  else if (e === "\x1B" || e === "\x1B\x1B") (n.name = "escape"), (n.meta = e.length === 2);
  else if (e === " " || e === "\x1B ") (n.name = "space"), (n.meta = e.length === 2);
  else if (e === "\x1C") (n.name = "\\"), (n.ctrl = !0);
  else if (e === "\x1D") (n.name = "]"), (n.ctrl = !0);
  else if (e === "\x1E") (n.name = "^"), (n.ctrl = !0);
  else if (e === "\x1F") (n.name = "_"), (n.ctrl = !0);
  else if (e <= "\x1A" && e.length === 1)
    (n.name = String.fromCharCode(e.charCodeAt(0) + 97 - 1)), (n.ctrl = !0);
  else if (e.length === 1 && e >= "0" && e <= "9") n.name = "number";
  else if (e.length === 1 && e >= "a" && e <= "z") n.name = e;
  else if (e.length === 1 && e >= "A" && e <= "Z") (n.name = e.toLowerCase()), (n.shift = !0);
  else if ((t = Ie.exec(e)))
    (n.meta = !0), (n.shift = /^[A-Z]$/.test(L(t, 1))), (n.name = L(t, 1).toLowerCase());
  else if ((t = Te.exec(e))) {
    let r = [...e];
    if (r[0] === "\x1B" && r[1] === "\x1B") n.option = !0;
    let o = [t[1], t[2], t[4], t[6]].filter(Boolean).join(""),
      u = Number(t[3] ?? t[5] ?? 1) - 1;
    (n.ctrl = !!(u & 4)),
      (n.meta = !!(u & 2)),
      (n.super = !!(u & 8)),
      (n.shift = !!(u & 1)),
      (n.name = o === "[P" && u === 0 && Ve() ? "delete" : en[o]),
      (n.shift = nn(o) || n.shift || (o === "OM" && (Af()?.terminal ?? s.terminal) === "konsole")),
      (n.ctrl = tn(o) || n.ctrl);
  }
  if (n.raw === "\x1Bb") (n.meta = !0), (n.name = "left");
  else if (n.raw === "\x1Bf") (n.meta = !0), (n.name = "right");
  switch (e) {
    case "\x1B[1~":
      return A(e, "home", !1);
    case "\x1B[4~":
      return A(e, "end", !1);
    case "\x1B[5~":
      return A(e, "pageup", !1);
    case "\x1B[6~":
      return A(e, "pagedown", !1);
    case "\x1B[1;5D":
      return A(e, "left", !0);
    case "\x1B[1;5C":
      return A(e, "right", !0);
  }
  return n;
}
function re(e, n, t, r) {
  let o = n & 67;
  if (o !== 64 && o !== 65) return null;
  return {
    kind: "key",
    name: o === 64 ? "wheelup" : "wheeldown",
    fn: !1,
    ctrl: (n & 16) !== 0,
    meta: (n & 8) !== 0,
    shift: (n & 4) !== 0,
    option: !1,
    super: !1,
    sequence: e,
    raw: e,
    col: t,
    row: r,
  };
}
function A(e, n, t) {
  return {
    kind: "key",
    name: n,
    fn: !1,
    ctrl: t,
    meta: !1,
    shift: !1,
    option: !1,
    super: !1,
    sequence: e,
    raw: e,
    col: void 0,
    row: void 0,
  };
}
function kee() {
  return (Ou().nativeCursorEnabled ??= Vki());
}
function Vki() {
  if (s.CLAUDE_CODE_ACCESSIBILITY) return !0;
  if (fh()) return !0;
  if (s.CLAUDE_CODE_NATIVE_CURSOR) return !0;
  return S("tengu_native_cursor", !1);
}
var VQe = 50,
  owo = 2000,
  H = 2000;
function BZa(e) {
  return {
    parse: Vdr,
    lastInputAt: e,
    byteRunDeadlineAt: null,
    mousePrefixDropAt: null,
    droppedPrefixDropAt: null,
    heldReadLate: !1,
  };
}
function qdr(e) {
  return /^\x1b(?![[\]\\_]|O.|P[^a-z ])\P{Cc}/u.test(e);
}
function jZa(e) {
  if (!qdr(e)) return [];
  return [bk, e.slice(1)].flatMap((n) => {
    let [t, r] = nwo(Vdr, n);
    return t.concat(nwo(r, null)[0]);
  });
}
function fms(e) {
  let { parse: n } = e;
  return n.incomplete !== "" || n.mode === "IN_PASTE" || n.pendingByteEvents.length > 0;
}
function zki(e, n, t, r = !1) {
  let { parse: o, droppedPrefixDropAt: u } = e;
  if (u !== null && t >= u && (o.droppedMousePrefix || o.flushedEscapePrefix))
    (o = { ...o, droppedMousePrefix: "", flushedEscapePrefix: "" }), (u = null);
  let f = o,
    [p, c] = nwo(o, n),
    i = c.mode === "IN_PASTE",
    y = n !== null && r,
    P = y || e.heldReadLate || (n !== null && f.incomplete === bk && t - e.lastInputAt >= VQe),
    a = n === null ? e.heldReadLate : y,
    l =
      P || a
        ? p.map((R, g) => (R.kind === "key" && (g === 0 ? P : a) ? { ...R, readLate: !0 } : R))
        : p,
    m = e.byteRunDeadlineAt;
  if (c.pendingByteEvents.length === 0) m = null;
  else if (f.pendingByteEvents !== c.pendingByteEvents || m === null) m = t + VQe;
  let d = e.mousePrefixDropAt;
  if (!i && C(c.incomplete)) {
    if (!(d !== null && l.length === 0 && C(f.incomplete) && c.incomplete.startsWith(f.incomplete)))
      d = t + H;
  } else d = null;
  if (c.droppedMousePrefix || c.flushedEscapePrefix) {
    if (!f.droppedMousePrefix && !f.flushedEscapePrefix) u = t + H;
  } else u = null;
  let h = c.incomplete || i ? (i ? owo : d !== null ? Math.max(0, d - t) : VQe) : null,
    E = m === null || i ? null : Math.max(0, m - t),
    x = h === null ? E : E === null ? h : Math.min(h, E);
  return {
    keys: l,
    reader: {
      parse: c,
      lastInputAt: n === null ? e.lastInputAt : t,
      byteRunDeadlineAt: m,
      mousePrefixDropAt: d,
      droppedPrefixDropAt: u,
      heldReadLate: c.incomplete !== "" && (p.length === 0 ? P : a),
    },
    wakeAt: x === null ? null : t + x,
  };
}
function Kki(e, n) {
  if (!fms(e)) return { keys: [], reader: e, wakeAt: null };
  let t = e;
  if (
    t.mousePrefixDropAt !== null &&
    n >= t.mousePrefixDropAt &&
    t.parse.mode !== "IN_PASTE" &&
    C(t.parse.incomplete)
  )
    t = { ...t, parse: se(t.parse), mousePrefixDropAt: null, droppedPrefixDropAt: n + H };
  if (t.parse.incomplete) {
    let o = (t.parse.mode === "IN_PASTE" ? owo : VQe) - (n - t.lastInputAt);
    if (o > 0) return { keys: [], reader: t, wakeAt: n + o };
  }
  return zki(t, null, n);
}
import { closeSync as on, constants as ae, openSync as an, readSync as un } from "fs";
var xjn = 250,
  WZa = 1750;
function $xt(e = process.stdin, n = 0, t = xjn) {
  if (!e.isTTY) return;
  let r = [];
  try {
    let p;
    while ((p = e.read()) !== null) r.push(typeof p === "string" ? Buffer.from(p, "utf8") : p);
  } catch {}
  let o = e,
    u = o.isRaw === !0,
    f = -1;
  try {
    if (!u) o.setRawMode?.(!0);
    f = an("/dev/tty", ae.O_RDONLY | ae.O_NONBLOCK);
    let p = Buffer.alloc(1024),
      c = n > 0 ? performance.now() + t : 0;
    for (let i = 0; i < 64; ) {
      let y = fn(f, p);
      if (y > 0) {
        r.push(Buffer.from(p.subarray(0, y))), i++;
        continue;
      }
      if (y < 0 || performance.now() >= c || cn(Buffer.concat(r)) >= n) break;
      Bun.sleepSync(2);
    }
  } catch {
  } finally {
    if (f >= 0)
      try {
        on(f);
      } catch {}
    if (!u)
      try {
        o.setRawMode?.(!1);
      } catch {}
  }
  return r.length ? Buffer.concat(r) : void 0;
}
function fn(e, n) {
  try {
    return un(e, n, 0, n.length, null);
  } catch (t) {
    return b(t) === "EAGAIN" ? 0 : -1;
  }
}
function cn(e) {
  return e.toString("latin1").match(/\x1b\[\?[\d;]*c/g)?.length ?? 0;
}
export { Vdr, Gki, nwo, $Za, UZa, VQe, owo, BZa, qdr, jZa, fms, zki, Kki, xjn, WZa, $xt, kee, Vki };
