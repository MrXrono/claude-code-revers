// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w6a, b6a } from "/$bunfs/root/chunk-j1694q4f.js";
import { bu } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { RZa, sKt, Mxt, Pun, zl, Adr } from "/$bunfs/root/chunk-hcewqach.js";
import { Art } from "/$bunfs/root/chunk-s10z1ywp.js";
import { Z$ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { IXe } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Vil } from "/$bunfs/root/chunk-85ahdjc2.js";
import { be, Se, D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { dd, X7, AW, MIe } from "/$bunfs/root/chunk-789n3rpq.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
V();
function ct(t) {
  let { watchLoop: e } = Se(bu);
  D(() => (t ? e() : void 0), [t, e]);
}
function le(t, e) {
  if (e?.offset === t.offset && e.text === t.text) return e.column;
  let r = t.startOfLogicalLine().offset,
    n = an(t.text, r, t.offset);
  return t.text[t.offset] === "\t" ? n + Ue("\t", n) - 1 : n;
}
function an(t, e, r) {
  let n = 0;
  for (let { segment: s } of dd().segment(t.slice(e, r))) n += Ue(s, n);
  return n;
}
function fe(t, e, r, n) {
  let s = 0;
  for (let { segment: o, index: i } of dd().segment(t.slice(e, r)))
    if (((s += Ue(o, s)), s > n)) return e + i;
  return r;
}
function Ue(t, e) {
  return t === "\t" ? IXe - (e % IXe) : ie(t);
}
var un = {
  "(": ["(", ")"],
  ")": ["(", ")"],
  b: ["(", ")"],
  "[": ["[", "]"],
  "]": ["[", "]"],
  "{": ["{", "}"],
  "}": ["{", "}"],
  B: ["{", "}"],
  "<": ["<", ">"],
  ">": ["<", ">"],
  '"': ['"', '"'],
  "'": ["'", "'"],
  "`": ["`", "`"],
};
function ae(t, e, r, n) {
  if (r === "w") return _e(t, e, n, sKt);
  if (r === "W") return _e(t, e, n, (o) => !Mxt(o));
  let s = un[r];
  if (s) {
    let [o, i] = s;
    return o === i ? ln(t, e, o, n) : fn(t, e, o, i, n);
  }
  return null;
}
function _e(t, e, r, n, s = !1) {
  let o = !s && e >= 0 && e < t.length && !t.includes("\r"),
    i = o
      ? t.indexOf(
          `
`,
          e,
        )
      : -1,
    u = o
      ? Math.max(
          0,
          t.lastIndexOf(
            `
`,
            e - 1,
          ),
        )
      : 0,
    f = i === -1 ? t.length : i + 1,
    p = [];
  for (let { segment: v, index: F } of dd().segment(t.slice(u, f)))
    p.push({ segment: v, index: u + F });
  if (p.length === 0) return null;
  let m = p.length - 1;
  for (let [v, F] of p.entries()) {
    let q = v + 1 < p.length ? L(p, v + 1).index : f;
    if (e >= F.index && e < q) {
      m = v;
      break;
    }
  }
  let h = (v) => p[v]?.segment ?? "",
    x = (v) => (v < p.length ? L(p, v).index : f),
    w = (v) =>
      h(v) !==
        `
` && Mxt(h(v)),
    M = (v) => n(h(v)),
    y = (v) => Pun(h(v)),
    k = m,
    R = m;
  if (M(m)) {
    while (k > 0 && M(k - 1)) k--;
    while (R < p.length && M(R)) R++;
  } else if (Mxt(h(m))) {
    if (!r && f - u < t.length) return _e(t, e, r, n, !0);
    let v = (Z) => Mxt(h(Z)),
      F = e >= t.length,
      q = r && !F ? w : v;
    while (R < p.length && q(R)) R++;
    let Oe = !r && R === p.length,
      Q = F || Oe ? v : w;
    while (k > 0 && Q(k - 1)) k--;
    return { start: x(k), end: x(R) };
  } else if (y(m)) {
    while (k > 0 && y(k - 1)) k--;
    while (R < p.length && y(R)) R++;
  }
  if (!r)
    if (R < p.length && w(R)) while (R < p.length && w(R)) R++;
    else {
      let v = k;
      while (v > 0 && w(v - 1)) v--;
      if (
        v > 0 &&
        h(v - 1) !==
          `
`
      )
        k = v;
    }
  return { start: x(k), end: x(R) };
}
function ln(t, e, r, n) {
  let s =
      t.lastIndexOf(
        `
`,
        e - 1,
      ) + 1,
    o = t.indexOf(
      `
`,
      e,
    ),
    i = o === -1 ? t.length : o,
    u = t.slice(s, i),
    f = e - s,
    p = [];
  for (let m = 0; m < u.length; m++) if (u[m] === r) p.push(m);
  for (let m = 0; m < p.length - 1; m += 2) {
    let h = p[m],
      x = p[m + 1];
    if (h <= f && f <= x)
      return n ? { start: s + h + 1, end: s + x } : { start: s + h, end: s + x + 1 };
  }
  return null;
}
function fn(t, e, r, n, s) {
  let o = 0,
    i = -1;
  for (let f = e; f >= 0; f--)
    if (t[f] === n && f !== e) o++;
    else if (t[f] === r) {
      if (o === 0) {
        i = f;
        break;
      }
      o--;
    }
  if (i === -1) return null;
  o = 0;
  let u = -1;
  for (let f = i + 1; f < t.length; f++)
    if (t[f] === r) o++;
    else if (t[f] === n) {
      if (o === 0) {
        u = f;
        break;
      }
      o--;
    }
  if (u === -1) return null;
  return s ? { start: i + 1, end: u } : { start: i, end: u + 1 };
}
var Ge = new Map([
    ["d", "delete"],
    ["c", "change"],
    ["y", "yank"],
  ]),
  X = "\b",
  dt = new Set(["h", "l", " ", "\b", "j", "k", "w", "b", "e", "W", "B", "E", "0", "^", "$", "%"]),
  xe = new Set(["h", "l", " ", "\b"]),
  Ce = new Map([
    ["f", "f"],
    ["F", "F"],
    ["t", "t"],
    ["T", "T"],
  ]),
  He = new Map([
    ["i", "inner"],
    ["a", "around"],
  ]),
  $e = new Set(["w", "W", '"', "'", "`", "(", ")", "b", "[", "]", "{", "}", "B", "<", ">"]),
  pt = 1e4;
function mt() {
  return { mode: "INSERT", insertedText: "" };
}
function gt() {
  return { lastFind: null, register: "", registerIsLinewise: !1 };
}
function Y(t, e, r) {
  if (t === "%" && r !== 1) return e;
  let n = e;
  for (let s = 0; s < r; s++) {
    let o = cn(t, n);
    if (o.equals(n)) break;
    n = o;
  }
  return n;
}
function cn(t, e) {
  switch (t) {
    case "h":
      return e.offset === e.startOfLogicalLine().offset ? e : e.left();
    case "l":
      return e.offset === e.endOfLogicalLine().offset ? e : e.right();
    case " ":
      return e.right();
    case X:
      return e.left();
    case "j":
      return e.downLogicalLine();
    case "k":
      return e.upLogicalLine();
    case "gj":
      return e.down();
    case "gk":
      return e.up();
    case "w":
      return e.nextVimWord();
    case "b":
      return e.prevVimWord();
    case "e":
      return e.endOfVimWord();
    case "W":
      return e.nextWORD();
    case "B":
      return e.prevWORD();
    case "E":
      return e.endOfWORD();
    case "0":
      return e.startOfLogicalLine();
    case "^":
      return e.firstNonBlankInLogicalLine();
    case "$":
      return e.lastCharInLogicalLine();
    case "G":
      return e.startOfLastLine();
    case "%": {
      let r = dn(RZa(e.text), e.offset);
      return r === null ? e : new zl(e.measuredText, r);
    }
    default:
      return e;
  }
}
function dn(t, e) {
  let r = t.indexOf(
      `
`,
      e,
    ),
    n = r === -1 ? t.length : r,
    s = t.slice(e, n).search(/[()[\]{}]/);
  if (s === -1) return null;
  let o = e + s,
    i = ae(t, o, t[o], !1);
  if (!i) return null;
  return i.start === o ? i.end - 1 : i.start;
}
function ze(t) {
  return "eE$%".includes(t);
}
function Ot(t) {
  return "jkG".includes(t) || t === "gg";
}
function re(t, e, r, n) {
  if (e === "gj" || e === "gk") {
    let i = pe(e, r, n);
    if (i.rowsRunOut) {
      n.setOffset(pSe(n.cursor, i.offset));
      return;
    }
  }
  let s = Y(e, n.cursor, r);
  if (Ot(e)) {
    let i = K(n.text, n.cursor.offset),
      u = K(n.text, s.offset);
    if (u !== i) {
      let f = se(n.text, s.offset),
        p = n.text.indexOf(
          `
`,
          f,
        ),
        m = p === -1 ? n.text.length : p,
        h = fe(n.text, f, m, le(n.cursor, n.wantedColumn)),
        x = h === m && m > f && pSe(n.cursor, m) === m ? n.cursor.measuredText.prevOffset(m) : h,
        w = e === "k" ? Ee(n.cursor, x, f) : Math.min(n.cursor.offset, s.offset);
      ce(t, i, u, n, w), z(n, { type: "operator", op: t, motion: e, count: r });
    }
    return;
  }
  if (e === "%" && s.equals(n.cursor)) return;
  if (s.equals(n.cursor) && !ze(e)) {
    let i = (e === "w" || e === "W") && r > 0;
    if (e === "0" || e === "^" || i || xe.has(e)) {
      if (t === "yank") n.setRegister("", !1);
      else if (t === "change") n.enterInsert(n.cursor.offset);
      z(n, { type: "operator", op: t, motion: e, count: r });
    }
    return;
  }
  let o = pn(n.cursor, s, e, t, r);
  if (o.from === o.to && !(o.linewise && e === " ")) {
    if (t === "change" || t === "yank") n.setRegister("", !1);
    if (t === "change")
      n.enterInsert(o.from), z(n, { type: "operator", op: t, motion: e, count: r });
    return;
  }
  if (o.linewise && t !== "change")
    ce(t, K(n.text, o.from), K(n.text, Math.max(o.from, o.to - 1)), n, n.cursor.offset);
  else ke(t, o.from, o.to, n, o.linewise);
  z(n, { type: "operator", op: t, motion: e, count: r });
}
function Te(t, e, r, n, s) {
  let o = s.cursor.findCharacter(r, e, n);
  if (o === null) return;
  let i = new zl(s.cursor.measuredText, o),
    u = mn(s.cursor, i, e);
  ke(t, u.from, u.to, s),
    s.setLastFind(e, r),
    z(s, { type: "operatorFind", op: t, find: e, char: r, count: n });
}
function Ie(t, e, r, n, s) {
  let o = ae(s.text, s.cursor.offset, r, e === "inner");
  if (!o) return;
  ke(t, o.start, o.end, s);
  let { start: i } = o,
    u =
      e === "inner" &&
      n === 1 &&
      i > 0 &&
      "([{<".includes(s.text[i - 1] ?? " ") &&
      s.text[i] ===
        `
`;
  if (t === "yank" && u) s.setOffset(i + 1);
  z(s, { type: "operatorTextObj", op: t, objType: r, scope: e, count: n });
}
function oe(t, e, r) {
  if (e < 1) return;
  let n = K(r.text, r.cursor.offset);
  if (
    e > 1 &&
    !r.cursor.text.includes(
      `
`,
      r.cursor.offset,
    )
  )
    return;
  let { offset: s } = r.cursor,
    o =
      r.text[s] ===
      `
`
        ? r.cursor.placeholderEndingAt(s)
        : null,
    i = o !== null && Art(r.text.slice(o.start, o.end));
  ce(t, n, n + e - 1, r, i ? r.cursor.startOfLogicalLine().offset : s),
    z(r, { type: "operator", op: t, motion: t[0], count: e });
}
function Re(t, e) {
  let r = e.cursor.offset;
  if (r >= e.text.length) return;
  let n = ht(e, t);
  if (n === r) return;
  let s = e.text.slice(r, n),
    o = e.text.slice(0, r) + e.text.slice(n);
  e.setRegister(s, !1),
    e.setText(o),
    e.setOffset(kBe(o, r)),
    e.recordChange({ type: "x", count: t });
}
function ve(t, e) {
  let r = e.cursor.offset,
    n = ht(e, t);
  if (n > r) e.setRegister(e.text.slice(r, n), !1), e.setText(e.text.slice(0, r) + e.text.slice(n));
  e.enterInsert(r), e.recordChange({ type: "substitute", count: t });
}
function we(t, e, r) {
  let n = r.cursor.offset,
    s = r.text,
    o = n;
  for (let i = 0; i < e; i++) {
    if (
      o >= s.length ||
      s[o] ===
        `
`
    )
      return;
    o += X7(s.slice(o)).length || 1;
  }
  r.setText(s.slice(0, n) + t.repeat(e) + s.slice(o)),
    r.setOffset(n + t.length * (e - 1)),
    r.recordChange({ type: "replace", char: t, count: e });
}
function Le(t, e) {
  let r = e.cursor.measuredText.columns,
    n = e.text,
    s = e.cursor.offset,
    o = 0;
  while (
    s < n.length &&
    n[s] !==
      `
` &&
    o < t
  ) {
    let u = X7(n.slice(s)),
      f = u.length,
      p = (u === u.toUpperCase() ? u.toLowerCase() : u.toUpperCase()).normalize("NFC");
    (n = n.slice(0, s) + p + n.slice(s + f)), (s += p.length), o++;
  }
  if (o === 0) return;
  let i = zl.fromText(n, r);
  e.setText(n), e.setOffset(pSe(i, s)), e.recordChange({ type: "toggleCase", count: t });
}
function Xe(t, e) {
  let r = e.text.split(`
`),
    n = K(e.cursor.text, e.cursor.offset);
  if (n >= r.length - 1) {
    if (t >= 3)
      e.setOffset(se(e.cursor.text, e.cursor.offset)), e.recordChange({ type: "join", count: 2 });
    return;
  }
  let s = Math.min(Math.max(t, 2) - 1, r.length - n - 1);
  bt(r, n, s, e);
}
function bt(t, e, r, n) {
  let s = L(t, e),
    o = s.length,
    i = s;
  for (let p = 1; p <= r; p++) {
    o = s.length;
    let m = L(t, e + p).replace(/^[ \t\r]+/, "");
    if (m.length > 0 && s.length > 0 && !m.startsWith(")") && !/[ \t]$/.test(i)) s += " ";
    (s += m), (i = m);
  }
  let u = [...t.slice(0, e), s, ...t.slice(e + r + 1)],
    f = u.join(`
`);
  n.setText(f), n.setOffset(kBe(f, te(u, e) + o)), n.recordChange({ type: "join", count: r + 1 });
}
function Ve(t, e, r) {
  let n = r.getRegister();
  if (!n) return;
  r.recordChange({ type: "paste", after: t, count: e });
  let s = r.getRegisterIsLinewise(),
    o =
      s &&
      n.endsWith(`
`)
        ? n.slice(0, -1)
        : n;
  if (s) {
    let i = r.text,
      u = i.split(`
`),
      f = K(r.cursor.text, r.cursor.offset),
      p = t ? f + 1 : f,
      m = o.split(`
`),
      h = [];
    for (let R = 0; R < e; R++) h.push(...m);
    let x = [...u.slice(0, p), ...h, ...u.slice(p)],
      w = x.join(`
`),
      M = te(x, p),
      y = zl.fromText(m[0] ?? "", r.cursor.measuredText.columns),
      k = We(y);
    r.setText(w, { previous: { value: i, cursorOffset: M } }),
      r.setOffset(M + (y.placeholderStartingAt(k) ? 0 : k));
  } else {
    let i = o.repeat(e),
      u = r.cursor.offset,
      f =
        r.text[u] ===
          `
` &&
        (u === 0 ||
          r.text[u - 1] ===
            `
`),
      p = t && u < r.text.length && !f ? r.cursor.measuredText.nextOffset(u) : u,
      m = r.text.slice(0, p) + i + r.text.slice(p),
      h = i.includes(`
`)
        ? kBe(m, p)
        : p + i.length - (AW(i).length || 1);
    r.setText(m, { previous: { value: r.text, cursorOffset: p } }), r.setOffset(h);
  }
}
function Me(t, e, r) {
  let s = r.text.split(`
`),
    o = K(r.cursor.text, r.cursor.offset);
  if (e > 1 && o === s.length - 1) return;
  let i = Math.min(e, s.length - o);
  Ye(s, o, o + i - 1, t);
  let u = s.join(`
`),
    f = ge(s[o] ?? "");
  r.setText(u), r.setOffset(te(s, o) + f), r.recordChange({ type: "indent", dir: t, count: e });
}
function de(t, e) {
  let r = e.text,
    n = r.split(`
`),
    s = K(e.cursor.text, e.cursor.offset),
    o = t === "below" ? s + 1 : s,
    i = [...n.slice(0, o), "", ...n.slice(o)],
    u = i.join(`
`),
    f = te(i, o);
  e.setText(u, { previous: { value: r, cursorOffset: f } }),
    e.enterInsert(f),
    e.recordChange({ type: "openLine", direction: t });
}
function z(t, e) {
  if (e.op !== "yank") t.recordChange(e);
}
function ht(t, e) {
  let r = t.cursor;
  for (let n = 0; n < e && !r.isAtEnd(); n++) {
    if (
      t.text[r.offset] ===
      `
`
    )
      break;
    r = r.right();
  }
  return r.offset;
}
function te(t, e) {
  return (
    t.slice(0, e).join(`
`).length + (e > 0 ? 1 : 0)
  );
}
function pn(t, e, r, n, s) {
  let o = Math.min(t.offset, e.offset),
    i = Math.max(t.offset, e.offset),
    u = !1,
    f = r === "w" || r === "W",
    p = f && n === "change",
    m = f && n !== "change",
    h = t.text[t.offset],
    x =
      (h === " " ||
        h === "\t" ||
        h ===
          `
`) &&
      t.snapOutOfPlaceholder(t.offset, "start") === t.offset;
  if (p && x) {
    if (
      ((i = yt(t, r, s, i)),
      i > o &&
        t.text[i - 1] ===
          `
`)
    ) {
      i -= 1;
      let y = t.startOfLogicalLine().offset;
      if (/^[ \t]*$/.test(t.text.slice(y, o))) (o = y), (u = !0);
    }
  } else if (p) {
    let y = t;
    for (let q = 0; q < s - 1; q++)
      do y = r === "w" ? y.nextVimWord() : y.nextWORD();
      while (t.isOnEmptyLine(y.offset));
    let k = r === "w" ? y.endOfVimWord() : y.endOfWORD(),
      R = t.measuredText.nextOffset(y.offset),
      v = r === "w" ? y.nextVimWord() : y.nextWORD();
    if (
      (R >= t.text.length || Mxt(t.text[R] ?? "") || v.offset === R) &&
      !Mxt(t.text[t.offset] ?? "") &&
      !Mxt(t.text[y.offset] ?? "")
    )
      k = y;
    i = t.measuredText.nextOffset(k.offset);
  } else if (
    ze(r) &&
    (r === "%" || t.offset <= e.offset) &&
    t.text[i] !==
      `
`
  )
    i = t.measuredText.nextOffset(i);
  else if (m) i = yt(t, r, s, i);
  let w = se(t.text, o),
    M = /^[ \t]*$/.test(t.text.slice(w, o));
  if (
    (r === " " || m) &&
    i > o &&
    t.text[i - 1] ===
      `
`
  )
    (u = M), (o = u ? w : o), (i = u && n !== "change" ? i : i - 1);
  else if (
    m &&
    n === "delete" &&
    M &&
    t.text.slice(o, i).includes(`
`) &&
    /^[ \t]*(\n|$)/.test(t.text.slice(i))
  )
    (o = w), (u = !0);
  return (
    (o = t.snapOutOfPlaceholder(o, "start")),
    (i = t.snapOutOfPlaceholder(i, "end")),
    { from: o, to: i, linewise: u }
  );
}
function yt(t, e, r, n) {
  let s = Y(e, t, r - 1),
    o = s.endOfLogicalLine().offset;
  if (n <= o) return n;
  return o > s.offset ? o : o + 1;
}
function mn(t, e, r) {
  let n = Math.max(t.offset, e.offset),
    s = t.snapOutOfPlaceholder(Math.min(t.offset, e.offset), "start"),
    o = t.snapOutOfPlaceholder(t.measuredText.nextOffset(n), "end");
  return { from: s, to: o };
}
function ke(t, e, r, n, s = !1) {
  let o = n.text.slice(e, r);
  if (
    s &&
    !o.endsWith(`
`)
  )
    o =
      o +
      `
`;
  if (o || t !== "delete") n.setRegister(o, s);
  if (t === "yank") n.setOffset(pSe(n.cursor, e));
  else if (t === "delete") {
    let i = n.text.slice(0, e) + n.text.slice(r);
    n.setText(i), n.setOffset(kBe(i, e));
  } else if (t === "change") {
    let i = n.text.slice(0, e) + n.text.slice(r);
    n.setText(i), n.enterInsert(e);
  }
}
function kBe(t, e) {
  if (
    t[e] ===
      `
` &&
    e > 0 &&
    t[e - 1] !==
      `
`
  )
    return e - (AW(t.slice(0, e)).length || 1);
  if (
    e >= t.length &&
    !t.endsWith(`
`)
  )
    return Math.max(0, t.length - (AW(t).length || 1));
  return e;
}
function Ee(t, e, r) {
  let n = Je(t, e),
    s = e;
  while (n && n.start > r) (s = t.measuredText.prevOffset(n.start)), (n = Je(t, s));
  if (!n) return s;
  let o = n.end;
  while ((n = Je(t, o))) o = n.end;
  return o;
}
function Je(t, e) {
  let r = t.snapOutOfPlaceholder(e, "start");
  return t.placeholderStartingAt(r);
}
function pSe(t, e, r = t.text) {
  let n = kBe(r, e);
  return t.snapOutOfPlaceholder(n, "start") === n ? n : e;
}
function pe(t, e, r) {
  let { cursor: n } = r,
    s = Y(t, n, e),
    o = n.measuredText.getWrappedLines(),
    i = n.getPosition().line,
    f = (t === "gj" ? o.length - 1 - i : i) < e,
    p = o[i],
    m = o[s.getPosition().line],
    h = p?.startOffset === 0 || p?.isPrecededByNewline,
    x = m?.startOffset === 0 || m?.isPrecededByNewline;
  if (s.equals(n) || !h || !x || !m) return { offset: s.offset, column: null, rowsRunOut: f };
  let w = le(n, r.wantedColumn),
    M = m.startOffset + m.text.length,
    y = fe(n.text, m.startOffset, M, w),
    k = Ee(n, y, m.startOffset),
    R = !m.endsWithNewline && M < n.text.length;
  return { offset: k === M && R ? n.measuredText.prevOffset(M) : k, column: w, rowsRunOut: f };
}
function se(t, e) {
  if (e === 0) return 0;
  let r = t.lastIndexOf(
    `
`,
    e - 1,
  );
  return r === -1 ? 0 : r + 1;
}
function Ae(t, e) {
  if (e) {
    let r = It(
      t,
      `
`,
    );
    return t.endsWith(`
`)
      ? r
      : r + 1;
  }
  return MIe(t);
}
function me(t, e, r) {
  let n = t.text;
  if (r) {
    let i = se(n, t.cursor.offset),
      u = i;
    for (let f = 0; f < e; f++) {
      let p = n.indexOf(
        `
`,
        u,
      );
      if (p === -1) {
        u = n.length;
        break;
      }
      u = p + 1;
    }
    return { from: i, to: u };
  }
  let s = t.cursor.offset,
    o = s;
  for (let i = 0; i < e && o < n.length; i++) o = t.cursor.measuredText.nextOffset(o);
  return { from: s, to: o };
}
function je(t, e, r) {
  let n = Math.min(t, e.cursor.offset),
    s = Math.max(t, e.cursor.offset);
  if (!r) return { from: n, to: e.cursor.measuredText.nextOffset(s) };
  let o = e.text,
    i = se(o, n),
    u = o.indexOf(
      `
`,
      s,
    ),
    f = u === -1 ? o.length : u + 1;
  return { from: i, to: f };
}
function Ye(t, e, r, n) {
  for (let o = e; o <= r; o++) {
    let i = t[o] ?? "";
    if (i === "") continue;
    if (n === ">") t[o] = "  " + i;
    else if (i.startsWith("  ")) t[o] = i.slice(2);
    else if (i.startsWith("\t")) t[o] = i.slice(1);
    else {
      let u = 0;
      while (u < i.length && u < 2 && /\s/.test(i.charAt(u))) u++;
      t[o] = i.slice(u);
    }
  }
}
function xt(t, e, r) {
  let n = Math.min(t, e.cursor.offset),
    s = Math.max(t, e.cursor.offset),
    o = e.text,
    i = It(
      o.slice(0, n),
      `
`,
    ),
    u =
      It(
        o.slice(n, s),
        `
`,
      ) + 1,
    f = o.split(`
`);
  if (i >= f.length - 1) {
    e.setOffset(r ? se(e.cursor.text, n) : kBe(e.cursor.text, n)),
      e.recordChange({ type: "join", count: 2 });
    return;
  }
  let p = Math.max(1, Math.min(u - 1, f.length - i - 1));
  bt(f, i, p, e);
}
function Ct(t, e) {
  let r = e.text.split(`
`);
  if (K(e.cursor.text, e.cursor.offset) < r.length - 1) Xe(t, e);
}
function Tt(t, e, r, n) {
  let s = Math.min(r, n.cursor.offset),
    o = Math.max(r, n.cursor.offset),
    i = n.text,
    u = It(
      i.slice(0, s),
      `
`,
    ),
    f =
      u +
      It(
        i.slice(s, o),
        `
`,
      ),
    p = i.split(`
`);
  for (let x = 0; x < e; x++) Ye(p, u, f, t);
  let m = p.join(`
`),
    h = ge(p[u] ?? "");
  n.setText(m),
    n.setOffset(te(p, u) + h),
    n.recordChange({ type: "visualIndent", dir: t, count: e, lines: f - u + 1 });
}
function Rt(t, e, r, n) {
  let s = n.text,
    o = s.split(`
`),
    i = It(
      s.slice(0, n.cursor.offset),
      `
`,
    ),
    u = Math.min(i + r - 1, o.length - 1);
  for (let m = 0; m < e; m++) Ye(o, i, u, t);
  let f = o.join(`
`),
    p = ge(o[i] ?? "");
  n.setText(f), n.setOffset(te(o, i) + p);
}
function vt(t, e, r, n, s, o = !1) {
  if (s && t === "change") {
    let i = n.text.slice(e, r),
      u = i;
    if (
      !u.endsWith(`
`)
    )
      u += `
`;
    n.setRegister(u, !0);
    let f = n.text.slice(0, e),
      p = n.text.slice(r),
      m =
        p !== "" ||
        (i.endsWith(`
`) &&
          !o);
    n.setText(
      f +
        (m
          ? `
`
          : "") +
        p,
    ),
      n.enterInsert(e);
    return;
  }
  if (s && t === "delete") {
    let i = n.text.slice(e, r);
    if (
      !i.endsWith(`
`)
    )
      i += `
`;
    n.setRegister(i, !0);
    let u = e;
    if (
      r === n.text.length &&
      e > 0 &&
      n.text[e - 1] ===
        `
`
    )
      u -= 1;
    let f = r < n.text.length,
      p = n.text.slice(0, u) + n.text.slice(r);
    n.setText(p);
    let m = f ? e : se(p, p.length),
      h = p.indexOf(
        `
`,
        m,
      ),
      x = h === -1 ? p.length : h,
      w = zl.fromText(p.slice(m, x), n.cursor.measuredText.columns + 1),
      M = Pt(w, f),
      y = !f && w.placeholderStartingAt(M) !== null;
    n.setOffset(y ? kBe(p, p.length) : m + M);
    return;
  }
  ke(t, e, r, n, s);
}
function wt(t, e, r, n) {
  let { from: s, to: o } = je(e, r, n),
    i = Ae(r.text.slice(s, o), n);
  vt(t, s, o, r, n, Bt(e, r, n)), z(r, { type: "visualOp", op: t, span: i, linewise: n });
}
function Lt(t, e, r, n) {
  let { from: s, to: o } = me(n, e, r);
  if (s === o && !(r && n.text.length > 0)) return;
  vt(t, s, o, n, r);
}
function St(t, e, r) {
  let { from: n, to: s } = me(r, t, e);
  if (n === s && !e) return;
  let o = r.text.slice(n, s),
    i = o;
  if (
    e &&
    !i.endsWith(`
`)
  )
    i += `
`;
  r.setRegister(i, e);
  let u = r.text.slice(s),
    f =
      e &&
      (u !== "" ||
        o.endsWith(`
`))
        ? `
` + u
        : u;
  r.setText(r.text.slice(0, n) + f), r.enterInsert(n);
}
function Vt(t, e, r, n) {
  let s = n.text.slice(e, r),
    o = "";
  for (let { segment: f } of dd().segment(s))
    o +=
      f ===
      `
`
        ? `
`
        : t;
  let i = n.text.slice(0, e) + o + n.text.slice(r),
    u = n.cursor;
  n.setText(i), n.setOffset(pSe(u, e, i));
}
function Mt(t, e, r, n) {
  let { from: s, to: o } = je(e, r, n),
    i = Ae(r.text.slice(s, o), n);
  Vt(t, s, o, r), r.recordChange({ type: "visualReplace", char: t, span: i, linewise: n });
}
function kt(t, e, r, n) {
  let { from: s, to: o } = me(n, e, r);
  if (s === o) return;
  Vt(t, s, o, n);
}
function Et(t, e, r, n) {
  let s = n.text.slice(e, r),
    o = "";
  for (let { segment: f } of dd().segment(s))
    if (t === "upper") o += f.toUpperCase();
    else if (t === "lower") o += f.toLowerCase();
    else o += f === f.toUpperCase() ? f.toLowerCase() : f.toUpperCase();
  let i = n.text.slice(0, e) + o + n.text.slice(r),
    u = n.cursor;
  n.setText(i), n.setOffset(pSe(u, e, i));
}
function At(t, e, r, n) {
  let { from: s, to: o } = je(e, r, n),
    i = Ae(r.text.slice(s, o), n);
  Et(t, s, o, r), r.recordChange({ type: "visualCase", caseOp: t, span: i, linewise: n });
}
function jt(t, e, r, n) {
  let { from: s, to: o } = me(n, e, r);
  if (s === o) return;
  Et(t, s, o, n);
}
function Nt(t, e, r) {
  let n = e.getRegister();
  if (!n) return;
  let s = e.getRegisterIsLinewise(),
    { from: o, to: i } = je(t, e, r),
    u = e.text.slice(o, i),
    f = Ae(u, r);
  Wt(n, s, o, i, e, r, Bt(t, e, r)),
    e.recordChange({
      type: "visualPaste",
      content: n,
      registerLinewise: s,
      selectionEndsLine: u.endsWith(`
`),
      selectionOnOneLine: !u.slice(0, -1).includes(`
`),
      span: f,
      linewise: r,
    });
}
function Ft(t, e, r, n, s, o, i) {
  let { from: u, to: f } = me(i, s, o);
  if (u === f && !o) return;
  Wt(
    t,
    e,
    u,
    !o && n ? Math.min(f, i.cursor.endOfLogicalLine().offset + (r ? 1 : 0)) : f,
    i,
    o,
    !1,
  );
}
function Wt(t, e, r, n, s, o, i) {
  let u = s.text.slice(r, n),
    f = e ? t.replace(/\n$/, "") : t,
    p =
      u.endsWith(`
`) && !i,
    m = t,
    h = r;
  if (o)
    m = p
      ? f +
        `
`
      : f;
  else if (e)
    (m = s.text
      ? `
` +
        f +
        `
`
      : `
` + f),
      (h = r + 1);
  let x = u;
  if (o && !p)
    x += `
`;
  if (x) s.setRegister(x, o);
  let w = s.text.slice(0, r) + m + s.text.slice(n);
  if ((s.setText(w), o || e)) {
    let M = zl.fromText(w, s.cursor.measuredText.columns, h),
      y = We(M);
    s.setOffset(M.placeholderStartingAt(y) ? h : y);
  } else if (
    m.includes(`
`)
  )
    s.setOffset(pSe(s.cursor, r, w));
  else {
    let M = AW(m);
    s.setOffset(Math.max(r, r + m.length - (M.length || 1)));
  }
}
function Ne(t, e, r) {
  let n = e === 0 ? r.cursor.startOfLastLine() : r.cursor.goToLine(e);
  ce(t, K(r.text, r.cursor.offset), K(r.text, n.offset), r, Math.min(r.cursor.offset, We(n))),
    z(r, { type: "operator", op: t, motion: "G", count: e });
}
function Fe(t, e, r) {
  let n = e === 1 ? r.cursor.startOfFirstLine() : r.cursor.goToLine(e);
  ce(t, K(r.text, r.cursor.offset), K(r.text, n.offset), r, Math.min(r.cursor.offset, We(n))),
    z(r, { type: "operator", op: t, motion: "gg", count: e });
}
function ce(t, e, r, n, s) {
  let o = n.text.split(`
`),
    i = Math.min(e, r),
    u = Math.min(Math.max(e, r) + 1, o.length),
    f = o.slice(0, i),
    p = o.slice(u),
    m = te(o, i),
    h = o
      .slice(i, u)
      .map(
        (x) =>
          x +
          `
`,
      )
      .join("");
  if ((n.setRegister(h, !0), t === "yank")) {
    let x = kBe(n.text, s);
    n.setOffset(s === n.text.length ? Dt(n.cursor, x) : n.cursor.snapOutOfPlaceholder(x, "start"));
  } else if (t === "delete") {
    let x = [...f, ...p];
    n.setText(
      x.join(`
`),
    );
    let w = Math.max(0, Math.min(i, x.length - 1)),
      M = zl.fromText(x[w] ?? "", n.cursor.measuredText.columns + 1);
    n.setOffset(te(x, w) + Pt(M, p.length > 0));
  } else if (t === "change")
    n.setText(
      [...f, "", ...p].join(`
`),
    ),
      n.enterInsert(m);
}
function K(t, e) {
  return It(
    t.slice(0, e),
    `
`,
  );
}
function ge(t) {
  let e = 0;
  for (let { segment: r, index: n } of dd().segment(t))
    if (((e = n), r !== " " && r !== "\t")) break;
  return e;
}
function Pt(t, e) {
  let r = ge(t.text);
  if (t.placeholderStartingAt(r) === null) return r;
  if (r > 0 || e) return 0;
  let n = kBe(t.text, t.text.length);
  return Dt(t, n);
}
function Dt(t, e) {
  let r = t.snapOutOfPlaceholder(e, "start");
  if (r === e) return e;
  let n = t.snapOutOfPlaceholder(e, "end");
  return Art(t.text.slice(r, n)) ? n : r;
}
function We(t) {
  let e = t.startOfLogicalLine().offset,
    r = t.endOfLogicalLine().offset;
  return e + ge(t.text.slice(e, r));
}
function Bt(t, e, r) {
  return (
    r &&
    e.text.endsWith(`
`) &&
    Math.max(t, e.cursor.offset) >= e.text.length
  );
}
var Kt = 1000;
function gn(t) {
  let e = new Map();
  for (let [r, n] of Object.entries(t)) {
    if (typeof n !== "string" || n.toLowerCase() !== "<esc>") continue;
    let s = r.normalize("NFC");
    if (!/^[^\p{C}\p{Z}]{2}$/u.test(s) || MIe(s) !== 2) continue;
    e.set(s, "<Esc>");
  }
  return e;
}
function ESo() {
  return gn(Z$("vimInsertModeRemaps")[0] ?? {});
}
function qe(t, e, r) {
  switch (t.type) {
    case "idle":
      return On(e, r);
    case "count":
      return yn(t, e, r);
    case "operator":
      return bn(t, e, r);
    case "operatorCount":
      return hn(t, e, r);
    case "operatorFind":
      return xn(t, e, r);
    case "operatorTextObj":
      return Cn(t, e, r);
    case "find":
      return Tn(t, e, r);
    case "g":
      return In(t, e, r);
    case "operatorG":
      return Rn(t, e, r);
    case "replace":
      return vn(t, e, r);
    case "indent":
      return wn(t, e, r);
  }
}
function Ut(t, e, r, n) {
  let s = Ge.get(t);
  if (s) return { next: { type: "operator", op: s, count: e, countTyped: r } };
  if (t === "G")
    return (
      n.setOffset(
        r
          ? n.cursor.goToLine(e).offset
          : n.text.lastIndexOf(`
`) + 1,
      ),
      { next: { type: "idle" } }
    );
  if (t === "j" || t === "k") {
    let { offset: i, column: u } = Jt(t === "j", e, n),
      { text: f } = n.cursor;
    if (i === null)
      return { next: { type: "idle" }, wanted: { column: u, offset: n.cursor.offset, text: f } };
    let p = pSe(n.cursor, i);
    return (n.setOffset(p), { next: { type: "idle" }, wanted: { column: u, offset: p, text: f } });
  }
  if (t === "$") {
    let i = n.cursor.lastCharInLogicalLine().offset,
      u = { column: 1 / 0, offset: i, text: n.cursor.text };
    return (n.setOffset(i), { next: { type: "idle" }, wanted: u });
  }
  if (Qe(t, r)) {
    let i = t === " " || t === X ? An(t, n.cursor, e) : Y(t, n.cursor, e),
      u = pSe(i, i.offset);
    if (u === n.cursor.offset && zt(t)) return { next: { type: "idle" } };
    return (n.setOffset(u), { next: { type: "idle" }, wanted: null });
  }
  let o = Ce.get(t);
  if (o) return { next: { type: "find", find: o, count: e } };
  if (t === ".") return (n.onDotRepeat?.(r ? e : void 0), { next: { type: "idle" } });
  switch (t) {
    case "g":
      return { next: { type: "g", count: e } };
    case "r":
      return { next: { type: "replace", count: e } };
    case ">":
    case "<":
      return { next: { type: "indent", dir: t, count: e } };
    case "~":
      Le(e, n);
      break;
    case "x":
      return (Re(e, n), { next: { type: "idle" }, wanted: null });
    case "s":
      ve(e, n);
      break;
    case "S":
      oe("change", e, n);
      break;
    case "J":
      Xe(e, n);
      break;
    case "p":
    case "P": {
      let i = n.getRegister() === "";
      return (
        Ve(t === "p", e, n),
        i ? { next: { type: "idle" } } : { next: { type: "idle" }, wanted: null }
      );
    }
    case "D":
      return (re("delete", "$", 1, n), { next: { type: "idle" }, wanted: null });
    case "C":
      re("change", "$", 1, n);
      break;
    case "Y":
      oe("yank", e, n);
      break;
    case ";":
    case ",":
      Gt(t === ",", e, n);
      break;
    case "u":
      return (n.onUndo?.(), { next: { type: "idle" }, wanted: null });
    case "i":
    case "I":
    case "a":
    case "A":
      En(t, n);
      break;
    case "o":
      de("below", n);
      break;
    case "O":
      de("above", n);
      break;
  }
  return { next: { type: "idle" } };
}
function _t(t, e, r, n, s) {
  let o = He.get(n);
  if (o) return { next: { type: "operatorTextObj", op: t, count: e, scope: o } };
  let i = Ce.get(n);
  if (i) return { next: { type: "operatorFind", op: t, count: e, find: i } };
  if (Qe(n, r))
    return (
      re(t, n, e, s),
      n === "j" || n === "k" || n === "%"
        ? { next: { type: "idle" } }
        : { next: { type: "idle" }, wanted: null }
    );
  if (n === "G") return (Ne(t, r ? e : 0, s), { next: { type: "idle" } });
  if (n === "g") return { next: { type: "operatorG", op: t, count: e } };
  return null;
}
function On(t, e) {
  if (/[1-9]/.test(t)) return { next: { type: "count", count: parseInt(t, 10) } };
  if (t === "0")
    return (e.setOffset(e.cursor.startOfLogicalLine().offset), { next: { type: "idle" } });
  return Ut(t, 1, !1, e);
}
function yn(t, e, r) {
  if (/[0-9]/.test(e)) return { next: { type: "count", count: Ze(t.count, e) } };
  return Ut(e, t.count, !0, r);
}
function bn(t, e, r) {
  if (e === t.op[0]) return (oe(t.op, t.count, r), { next: { type: "idle" } });
  if (/[1-9]/.test(e))
    return {
      next: { type: "operatorCount", op: t.op, count: t.count, motionCount: parseInt(e, 10) },
    };
  let n = t.countTyped ?? !1,
    s = _t(t.op, t.count, n, e, r);
  if (s) return s;
  return { next: { type: "idle" } };
}
function hn(t, e, r) {
  if (/[0-9]/.test(e)) return { next: { ...t, motionCount: Ze(t.motionCount, e) } };
  let n = t.count * t.motionCount;
  if (e === t.op[0]) return (oe(t.op, n, r), { next: { type: "idle" } });
  let s = _t(t.op, n, !0, e, r);
  if (s) return s;
  return { next: { type: "idle" } };
}
function xn(t, e, r) {
  if (e !== "") r.setLastFind(t.find, e);
  return (Te(t.op, t.find, e, t.count, r), { next: { type: "idle" } });
}
function Cn(t, e, r) {
  if ($e.has(e)) Ie(t.op, t.scope, e, t.count, r);
  return { next: { type: "idle" } };
}
function Tn(t, e, r) {
  if (e !== "") r.setLastFind(t.find, e);
  let n = r.cursor.findCharacter(e, t.find, t.count);
  if (n !== null) r.setOffset(n);
  return { next: { type: "idle" } };
}
function In(t, e, r) {
  if (e === "j" || e === "k") return Xt(pe(`g${e}`, t.count, r), r);
  if (e === "g")
    if (t.count > 1) {
      let n = r.text.split(`
`),
        s = Math.min(t.count - 1, n.length - 1),
        o = 0;
      for (let i = 0; i < s; i++) o += (n[i]?.length ?? 0) + 1;
      r.setOffset(o);
    } else r.setOffset(r.cursor.startOfFirstLine().offset);
  return { next: { type: "idle" } };
}
function Rn(t, e, r) {
  if (e === "j" || e === "k") {
    let n = pe(`g${e}`, t.count, r);
    if (n.rowsRunOut) return Xt(n, r);
    return (re(t.op, `g${e}`, t.count, r), { next: { type: "idle" } });
  }
  if (e === "g") Fe(t.op, t.count, r);
  return { next: { type: "idle" } };
}
function vn(t, e, r) {
  if (e === "") return { next: { type: "idle" } };
  return (we(e, t.count, r), { next: { type: "idle" } });
}
function wn(t, e, r) {
  if (e === t.dir) Me(t.dir, t.count, r);
  return { next: { type: "idle" } };
}
function Gt(t, e, r) {
  let n = r.getLastFind();
  if (!n) return;
  let s = n.type;
  if (t) s = { f: "F", F: "f", t: "T", T: "t" }[s];
  let o = r.cursor.findCharacter(n.char, s, e);
  if (o !== null) r.setOffset(o);
}
function Ht(t, e, r) {
  switch (t.type) {
    case "idle":
      return Ln(e, r);
    case "count":
      return Sn(t, e, r);
    case "find":
      return Vn(t, e, r);
    case "g":
      return Mn(t, e, r);
    case "replace":
      if (e === "") return { next: { type: "idle" } };
      return { exit: "replace", char: e };
    case "textObject":
      return kn(t, e, r);
  }
}
function $t(t, e, r, n) {
  let s = Ge.get(t);
  if (s) return { exit: "operator", op: s };
  if (t === "G")
    return (
      n.setOffset(
        r
          ? n.cursor.goToLine(e).offset
          : n.text.lastIndexOf(`
`) + 1,
      ),
      { next: { type: "idle" } }
    );
  switch (t) {
    case "x":
      return { exit: "operator", op: "delete" };
    case "s":
      return { exit: "operator", op: "change" };
    case "X":
    case "D":
      return { exit: "operator", op: "delete", forceLinewise: !0 };
    case "C":
    case "S":
    case "R":
      return { exit: "operator", op: "change", forceLinewise: !0 };
    case "Y":
      return { exit: "operator", op: "yank", forceLinewise: !0 };
    case "r":
      return { next: { type: "replace" } };
    case "~":
      return { exit: "case", op: "toggle" };
    case "u":
      return { exit: "case", op: "lower" };
    case "U":
      return { exit: "case", op: "upper" };
    case "p":
    case "P":
      return { exit: "paste" };
    case ">":
    case "<":
      return { exit: "indent", dir: t, count: e };
    case "v":
    case "V":
      return { exit: "toggleKind", key: t };
    case "o":
      return { exit: "swap" };
    case "J":
      return { exit: "join" };
    case "$": {
      let u = n.cursor.endOfLogicalLine().offset,
        f = { column: 1 / 0, offset: u, text: n.cursor.text };
      return (n.setOffset(u), { next: { type: "idle" }, wanted: f });
    }
    case "g":
      return { next: { type: "g", count: e } };
    case ";":
    case ",":
      return (Gt(t === ",", e, n), { next: { type: "idle" } });
  }
  let o = He.get(t);
  if (o) return { next: { type: "textObject", scope: o, count: e } };
  if (t === "j" || t === "k") {
    let u = Jt(t === "j", e, n),
      f = u.offset ?? n.cursor.offset,
      p = { column: u.column, offset: f, text: n.cursor.text };
    return (n.setOffset(f), { next: { type: "idle" }, wanted: p });
  }
  if (Qe(t, r)) {
    let { offset: u } = Y(t, n.cursor, e);
    if (u === n.cursor.offset && zt(t)) return { next: { type: "idle" } };
    return (n.setOffset(u), { next: { type: "idle" } });
  }
  let i = Ce.get(t);
  if (i) return { next: { type: "find", find: i, count: e } };
  return null;
}
function Ln(t, e) {
  if (/[1-9]/.test(t)) return { next: { type: "count", count: parseInt(t, 10) } };
  if (t === "0")
    return (e.setOffset(e.cursor.startOfLogicalLine().offset), { next: { type: "idle" } });
  return $t(t, 1, !1, e) ?? { next: { type: "idle" } };
}
function Sn(t, e, r) {
  if (/[0-9]/.test(e)) return { next: { type: "count", count: Ze(t.count, e) } };
  return $t(e, t.count, !0, r) ?? { next: { type: "idle" } };
}
function Vn(t, e, r) {
  if (e !== "") r.setLastFind(t.find, e);
  let n = r.cursor.findCharacter(e, t.find, t.count);
  if (n !== null) r.setOffset(n);
  return { next: { type: "idle" } };
}
function Mn(t, e, r) {
  if (e === "j" || e === "k") {
    let { offset: n, column: s } = pe(`g${e}`, t.count, r),
      o = s === null ? null : { column: s, offset: n, text: r.cursor.text };
    return (r.setOffset(n), { next: { type: "idle" }, wanted: o });
  }
  if (e === "g") {
    let n = t.count > 1 ? r.cursor.goToLine(t.count) : r.cursor.startOfFirstLine();
    r.setOffset(n.offset);
  }
  return { next: { type: "idle" } };
}
function kn(t, e, r) {
  if ($e.has(e)) {
    let n = ae(r.text, r.cursor.offset, e, t.scope === "inner");
    if (n) return { exit: "selectRange", start: n.start, end: n.end };
  }
  return { next: { type: "idle" } };
}
function Qe(t, e) {
  return dt.has(t) && !(t === "%" && e);
}
function zt(t) {
  return xe.has(t) || t === "%";
}
function Ze(t, e) {
  return Math.min(t * 10 + parseInt(e, 10), pt);
}
function et(t, e) {
  switch (t) {
    case "i":
      return e.offset;
    case "I":
      return e.firstNonBlankInLogicalLine().offset;
    case "a":
      return e.isAtEnd() ||
        e.text[e.offset] ===
          `
`
        ? e.offset
        : e.right().offset;
    case "A":
      return e.endOfLogicalLine().offset;
  }
}
function En(t, e) {
  e.enterInsert(et(t, e.cursor)), e.recordChange({ type: "insertCommand", key: t });
}
function An(t, e, r) {
  let n = e;
  for (let s = 0; s < r; s++) {
    let o = Y(t, n, 1),
      { text: i, offset: u } = o;
    if (
      i[u] ===
        `
` &&
      u > 0 &&
      i[u - 1] !==
        `
`
    )
      o = t === X ? new zl(o.measuredText, pSe(o, u)) : Y(t, o, 1);
    if (o.equals(n)) break;
    n = o;
  }
  return n;
}
function Jt(t, e, r) {
  let { cursor: n } = r,
    s = n.text,
    o = n.startOfLogicalLine().offset,
    i = le(n, r.wantedColumn),
    u = o;
  for (let h = 0; h < e; h++)
    if (t) {
      let x = s.indexOf(
        `
`,
        u,
      );
      if (x === -1) break;
      u = x + 1;
    } else if (u === 0) break;
    else
      u =
        u === 1
          ? 0
          : s.lastIndexOf(
              `
`,
              u - 2,
            ) + 1;
  if (u === o) return { offset: null, column: i };
  let f = s.indexOf(
      `
`,
      u,
    ),
    p = f === -1 ? s.length : f,
    m = fe(s, u, p, i);
  return { offset: Ee(n, m, u), column: i };
}
function Xt(t, e) {
  let r = pSe(e.cursor, t.offset);
  if (r === e.cursor.offset) return { next: { type: "idle" } };
  let n = t.column === null ? null : { column: t.column, offset: r, text: e.cursor.text };
  return (e.setOffset(r), { next: { type: "idle" }, wanted: n });
}
var jn = /^\x1b(?![[\]P_\\])[\x21-\x7e]$/,
  st = new Set([
    "backspace",
    "delete",
    "tab",
    "home",
    "end",
    "pageup",
    "pagedown",
    "insert",
    "clear",
    "enter",
    "center",
    "undefined",
    "mouse",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "f10",
    "f11",
    "f12",
  ]);
function tt(t, e) {
  return (e || t.name === "") && !st.has(t.name);
}
function nt(t) {
  if (!t) return !1;
  switch (t.type) {
    case "insertCommand":
    case "openLine":
    case "substitute":
      return !0;
    case "operator":
    case "operatorFind":
    case "operatorTextObj":
    case "visualOp":
      return t.op === "change";
    default:
      return !1;
  }
}
function Nn(t) {
  switch (t.type) {
    case "x":
    case "substitute":
    case "paste":
    case "operatorTextObj":
      return !0;
    case "operator":
      return !["h", "l", " ", X, "gj", "gk", "%"].includes(t.motion);
    default:
      return !1;
  }
}
function rt(t, e) {
  return {
    ...t,
    setText: (r, n) => {
      e(), t.setText(r, n);
    },
    setOffset: (r) => {
      e(), t.setOffset(r);
    },
    enterInsert: (r) => {
      e(), t.enterInsert(r);
    },
    setRegister: (r, n) => {
      e(), t.setRegister(r, n);
    },
  };
}
function Yt(t, e) {
  let r = pSe(t, t.offset);
  if (r !== t.offset) e.setOffset(r);
  return r;
}
function ot(t, e, r) {
  if (t.wanted !== void 0) return t.wanted ?? void 0;
  return e ? void 0 : r;
}
function ski(t) {
  let {
      value: e,
      onChange: r,
      columns: n,
      measuredBuffer: s,
      disableEscapeDoublePress: o,
      onModeChange: i,
      onUndo: u,
      onOpenHistorySearch: f,
      onToggleHelp: p,
      onHistoryUp: m,
      onHistoryDown: h,
      inputFilter: x,
      getInputMode: w,
      isActive: M,
    } = t,
    y = O(mt()),
    [k, R] = _("INSERT"),
    [v, F] = _(null),
    [q, Oe] = _(!1);
  ct(M && k === "INSERT");
  let Q = O(null),
    Z = O(Fn()),
    ee = O(null),
    ye = O(null),
    Pe = O(null);
  function qt(a, d) {
    let l = y.current;
    if (l.mode === "INSERT" && !d.ctrl && !d.meta && tt(d, [...d.key].length === 1))
      y.current = { mode: "INSERT", insertedText: l.insertedText + a.normalize("NFC") };
  }
  let Qt = be((a, d = "") => {
    let l = y.current;
    if (l.mode !== "INSERT") return;
    let g =
      d !== "" && l.insertedText.endsWith(d) ? l.insertedText.slice(0, -d.length) : l.insertedText;
    y.current = { mode: "INSERT", insertedText: g + a };
  }, []);
  function it(a, d, l, g) {
    for (let b of a.keys())
      if (b.startsWith(d)) {
        Q.current = { char: d, at: Date.now(), offsetAfter: l, recorded: g };
        return;
      }
  }
  let Zt = be(() => {
      Q.current = null;
    }, []),
    en = be(() => {
      let a = y.current;
      if (a.mode !== "INSERT") y.current = { ...a, wanted: void 0 };
    }, []),
    De = be(
      (a, d) => {
        if (d !== void 0) a.setOffset(d);
        (Q.current = null),
          (ye.current = null),
          (Pe.current = null),
          (y.current = { mode: "INSERT", insertedText: "" }),
          R("INSERT"),
          F(null),
          i?.("INSERT");
      },
      [i],
    ),
    U = be(
      (a, d) => {
        let l = y.current;
        if (l.mode === "INSERT") {
          let g = ee.current,
            b = g === ye.current;
          if (g?.type === "visualOp" && g.op === "change" && b)
            ee.current = {
              type: "visualChange",
              span: g.span,
              linewise: g.linewise,
              text: l.insertedText ?? "",
            };
          else if (
            nt(g) &&
            g.type !== "visualOp" &&
            b &&
            (l.insertedText || (d?.buffer ? d.buffer.text : e.normalize("NFC")) === Pe.current)
          )
            ee.current = { ...g, insertedText: l.insertedText };
          else if (l.insertedText || (d?.claimEmptyInsert && !nt(g)))
            ee.current = { type: "insert", text: l.insertedText };
          let T = d?.buffer ? d.buffer.offset : a.offset,
            A = d?.buffer ? d.buffer.text : e.normalize("NFC");
          if (
            T > 0 &&
            A[T - 1] !==
              `
`
          ) {
            let E = T > A.length ? 1 : AW(A.slice(0, T)).length;
            a.setOffset(T - E);
          } else if (d?.buffer) a.setOffset(T);
        }
        (y.current = { mode: "NORMAL", command: { type: "idle" } }),
          R("NORMAL"),
          F(null),
          i?.("NORMAL");
      },
      [i, e],
    ),
    Be = be(
      (a, d, l) => {
        y.current = { mode: "VISUAL", kind: d, anchor: a, command: { type: "idle" }, wanted: l };
        let g = d === "line" ? "VISUAL LINE" : "VISUAL";
        R(g), F(a), i?.(g);
      },
      [i],
    );
  function ue(a, d, l = !1) {
    let g;
    return {
      cursor: a,
      text: a.text,
      setText: (b, T) => {
        (g = b), r(b, T);
      },
      setOffset: (b) => d.setOffset(b),
      enterInsert: (b) => {
        De(d, b), (Pe.current = g ?? a.text);
      },
      getRegister: () => Z.current.register,
      getRegisterIsLinewise: () => Z.current.registerIsLinewise,
      setRegister: (b, T) => {
        (Z.current.register = b), (Z.current.registerIsLinewise = T);
      },
      getLastFind: () => Z.current.lastFind,
      setLastFind: (b, T) => {
        Z.current.lastFind = { type: b, char: T };
      },
      recordChange: l
        ? () => {}
        : (b) => {
            if (((ee.current = b), nt(b) && y.current.mode === "INSERT")) ye.current = b;
          },
    };
  }
  function at(a, d, l) {
    let g = a.text;
    return {
      ...a,
      setText: (b, T) => {
        let A = { value: g, cursorOffset: a.cursor.offset };
        (g = b), a.setText(b, T ?? { previous: A });
      },
      enterInsert: (b) => {
        let T = g.slice(0, b) + d + g.slice(b),
          A = { value: g, cursorOffset: b },
          E = he(T, l, A) ? d.slice(1) : d;
        a.setText(T, { previous: A });
        let j = g.slice(0, b),
          I = (j + E).normalize("NFC"),
          G = I.startsWith(j) ? AW(I.slice(j.length)) : "",
          S = G && !/^[\p{Mn}\p{Me}]/u.test(G) ? G : AW(I),
          N = I.endsWith(`
`)
            ? I.length
            : I.length - S.length,
          P =
            b > 0 &&
            j[b - 1] !==
              `
`
              ? b - AW(j).length
              : b;
        a.setOffset(E ? N : P);
      },
    };
  }
  function he(a, d, l) {
    return (
      w !== void 0 &&
      Vil({
        nextValue: a,
        value: l?.value ?? e,
        cursorOffset: l?.cursorOffset ?? d.offset,
        mode: w(),
      })
    );
  }
  function ut(a, d, l, g) {
    if (a.type === "insertCommand") {
      if (a.insertedText === void 0) return;
      let b = et(a.key, d);
      (d = new zl(d.measuredText, b)), (a = { type: "insert", text: a.insertedText });
    }
    if ("insertedText" in a && a.insertedText !== void 0) l = at(l, a.insertedText, g);
    switch (a.type) {
      case "insert":
        if (a.text) {
          let b = d.insert(a.text),
            T = he(b.text, g);
          l.setText(b.text);
          let A = T ? b.text.slice(1) : b.text,
            E = b.offset - (T ? 1 : 0);
          l.setOffset(
            A[E - 1] ===
              `
`
              ? E
              : E - AW(A.slice(0, E)).length,
          );
        }
        break;
      case "x":
        Re(a.count, l);
        break;
      case "substitute":
        ve(a.count, l);
        break;
      case "replace":
        we(a.char, a.count, l);
        break;
      case "toggleCase":
        Le(a.count, l);
        break;
      case "indent":
        Me(a.dir, a.count, l);
        break;
      case "join":
        Ct(a.count, l);
        break;
      case "openLine":
        de(a.direction, l);
        break;
      case "operator":
        if (a.motion === a.op[0]) oe(a.op, a.count, l);
        else if (a.motion === "gg") Fe(a.op, a.count, l);
        else if (a.motion === "G") Ne(a.op, a.count, l);
        else re(a.op, a.motion, a.count, l);
        break;
      case "operatorFind":
        Te(a.op, a.find, a.char, a.count, l);
        break;
      case "operatorTextObj":
        Ie(a.op, a.scope, a.objType, a.count, l);
        break;
      case "visualOp":
        Lt(a.op, a.span, a.linewise, l);
        break;
      case "visualReplace":
        kt(a.char, a.span, a.linewise, l);
        break;
      case "visualCase":
        jt(a.caseOp, a.span, a.linewise, l);
        break;
      case "visualPaste":
        Ft(
          a.content,
          a.registerLinewise,
          a.selectionEndsLine,
          a.selectionOnOneLine,
          a.span,
          a.linewise,
          l,
        );
        break;
      case "visualIndent":
        Rt(a.dir, a.count, a.lines, l);
        break;
      case "visualChange":
        St(a.span, a.linewise, at(l, a.text, g));
        break;
      case "paste":
        Ve(a.after, a.count, l);
        break;
    }
  }
  function lt(a) {
    let d = ee.current;
    if (d && a !== void 0 && "count" in d && Nn(d)) return { ...d, count: a };
    return d;
  }
  function ft(a, d, l) {
    let g = lt(l);
    if (!g) return;
    let b = zl.fromText(e, n, a.offset);
    ut(g, b, { ...ue(b, a, !0), wantedColumn: d }, a);
  }
  function tn(a, d) {
    let l = e.normalize("NFC"),
      g = d.offset,
      b = (E, j) => {
        let I = j?.previous;
        if (!he(E, d, I)) l = E;
        else if (E.length !== (I?.value ?? e).length + 1) l = E.slice(1);
        r(E, j);
      },
      T = (E, j) => {
        let I = lt(j);
        if (!I) return;
        let G = zl.fromText(l, n, g);
        ut(
          I,
          G,
          {
            ...ue(G, d, !0),
            text: l,
            setText: b,
            setOffset: (S) => {
              (g = S), d.setOffset(S);
            },
            enterInsert: (S) => {
              (g = S), De(d, S);
            },
            wantedColumn: E,
          },
          d,
        );
      },
      A = [...a];
    for (let [E, j] of A.entries()) {
      if (y.current.mode === "INSERT") {
        let C = A.slice(E).join(""),
          H = ESo();
        if (H.size > 0 && H.has(C.normalize("NFC"))) {
          c("vim_insert_remap"), U(d, { buffer: { text: l, offset: g }, claimEmptyInsert: !0 });
          return;
        }
        let W = zl.fromText(l, n, g).insert(C),
          ne = he(W.text, d),
          J = W.offset - (ne ? 1 : 0);
        r(W.text),
          d.setOffset(J),
          (y.current = { mode: "INSERT", insertedText: y.current.insertedText + C });
        let sn = ne ? C.slice(1) : C,
          Ke = AW(W.text.slice(0, W.offset));
        if (Ke && sn.endsWith(Ke)) it(H, Ke, J, !0);
        return;
      }
      let I = y.current;
      if (I.mode !== "NORMAL") return;
      if ((j === "v" || j === "V") && (I.command.type === "idle" || I.command.type === "count")) {
        Be(g, j === "V" ? "line" : "char", I.wanted);
        return;
      }
      let G = zl.fromText(l, n, g),
        S = !1,
        N = {
          ...ue(G, d, !1),
          text: l,
          setText: b,
          setOffset: (C) => {
            (g = C), d.setOffset(C);
          },
          enterInsert: (C) => {
            (g = C), De(d, C);
          },
          onDotRepeat: (C) => {
            (S ||= ee.current !== null), T(I.wanted, C);
          },
          wantedColumn: I.wanted,
        },
        P = rt(N, () => {
          S = !0;
        }),
        B = qe(I.command, j, P);
      if (y.current.mode === "NORMAL")
        y.current = { mode: "NORMAL", command: B.next, wanted: ot(B, S, I.wanted) };
    }
  }
  function nn(a, d) {
    rn(a, d);
    let l = y.current;
    Oe(l.mode !== "INSERT" && l.command.type !== "idle");
  }
  function rn(a, d) {
    let l = y.current;
    if (l.mode === "INSERT" && a.readLate && jn.test(a.sequence) && a.readAsEscapeThenKey()) {
      a.preventDefault();
      return;
    }
    let g =
        s?.text === e && s.columns === n - 1 ? new zl(s, d.offset) : zl.fromText(e, n, d.offset),
      b = () => x?.(a.key, a);
    if (!(a.name === "left" && !a.ctrl && !a.meta && !a.fn && !a.superKey && !a.shift))
      d.disarmLeftArrowConfirm?.();
    let T = Q.current;
    if (((Q.current = null), a.ctrl || a.meta)) {
      if (l.mode === "VISUAL") {
        b(), U(d), a.preventDefault();
        return;
      }
      d.handleKeyDown(a);
      return;
    }
    if (a.name === "escape") {
      if ((b(), l.mode === "NORMAL"))
        y.current = { mode: "NORMAL", command: { type: "idle" }, wanted: l.wanted };
      else if (l.mode === "VISUAL" && l.command.type !== "idle")
        y.current = { ...l, command: { type: "idle" } };
      else {
        if (l.mode === "VISUAL") Yt(g, d);
        U(d);
      }
      if (!o) a.preventDefault();
      return;
    }
    if (a.name === "return" && l.mode !== "VISUAL") {
      d.handleKeyDown(a);
      return;
    }
    if (l.mode === "INSERT") {
      if (a.name === "backspace" || a.name === "delete") {
        if (l.insertedText.length > 0)
          y.current = {
            mode: "INSERT",
            insertedText: l.insertedText.slice(0, -(AW(l.insertedText).length || 1)),
          };
      }
      let S = ESo();
      if (S.size > 0) {
        let N = a.key.normalize("NFC"),
          P = [...N].length,
          B = P === 1,
          C = tt(a, B);
        if (
          C &&
          P <= 2 &&
          T &&
          S.has(T.char + X7(N)) &&
          Date.now() - T.at <= Kt &&
          d.offset === T.offsetAfter &&
          g.text.startsWith(T.char, g.offset - T.char.length)
        ) {
          if ((b(), T.recorded && l.insertedText.endsWith(T.char)))
            y.current = { mode: "INSERT", insertedText: l.insertedText.slice(0, -T.char.length) };
          let ne = g.offset - T.char.length,
            J = g.text.slice(0, ne) + g.text.slice(g.offset);
          r(J),
            c("vim_insert_remap"),
            U(d, { buffer: { text: J, offset: ne }, claimEmptyInsert: !0 }),
            a.preventDefault();
          return;
        }
        if (C && !B && S.has(N)) {
          b(), c("vim_insert_remap"), U(d, { claimEmptyInsert: !0 }), a.preventDefault();
          return;
        }
        let W = C ? AW(N) : "";
        if (W) it(S, W, d.offset + N.length, tt(a, [...a.key].length === 1));
      }
      d.handleKeyDown(a);
      return;
    }
    if (l.mode === "VISUAL") {
      let S = !1,
        N = rt(
          {
            ...ue(g, d, !1),
            onUndo: u,
            onDotRepeat: () => ft(d, l.wanted),
            wantedColumn: l.wanted,
          },
          () => {
            S = !0;
          },
        ),
        P = l.command.type === "idle" || l.command.type === "count",
        B = a.key;
      if (a.name === "left") B = P ? "h" : "";
      else if (a.name === "right") B = P ? "l" : "";
      else if (a.name === "up") B = P ? "k" : "";
      else if (a.name === "down") B = P ? "j" : "";
      else if (a.name === "return")
        B = P
          ? "j"
          : `
`;
      else if (a.name === "backspace") B = P ? X : "";
      else if (a.name === "delete") B = P && l.command.type !== "count" ? "x" : "";
      else if (a.key === "" || st.has(a.name)) {
        a.preventDefault();
        return;
      } else if ([...a.key].length > 1) {
        a.preventDefault();
        return;
      }
      b();
      let C = Ht(l.command, B, N),
        H = l.kind === "line";
      if ("next" in C)
        y.current = {
          mode: "VISUAL",
          kind: l.kind,
          anchor: l.anchor,
          command: C.next,
          wanted: ot(C, S, l.wanted),
        };
      else
        switch (C.exit) {
          case "operator":
            if ((wt(C.op, l.anchor, N, H || C.forceLinewise === !0), y.current.mode === "VISUAL"))
              U(d);
            break;
          case "replace":
            Mt(C.char, l.anchor, N, H), U(d);
            break;
          case "case":
            At(C.op, l.anchor, N, H), U(d);
            break;
          case "paste":
            if (N.getRegister()) Nt(l.anchor, N, H), U(d);
            else y.current = { ...l, command: { type: "idle" } };
            break;
          case "join":
            xt(l.anchor, N, H), U(d);
            break;
          case "indent":
            Tt(C.dir, C.count, l.anchor, N), U(d);
            break;
          case "swap": {
            let W = g.offset;
            d.setOffset(l.anchor),
              (y.current = { mode: "VISUAL", kind: l.kind, anchor: W, command: { type: "idle" } }),
              F(W);
            break;
          }
          case "selectRange": {
            let W = C.end > C.start ? g.measuredText.prevOffset(C.end) : C.start;
            d.setOffset(W),
              (y.current = {
                mode: "VISUAL",
                kind: l.kind,
                anchor: C.start,
                command: { type: "idle" },
              }),
              F(C.start);
            break;
          }
          default: {
            let W = C.key === "V" ? "line" : "char";
            if (W === l.kind) {
              let ne = Yt(g, d);
              U(d);
              let { wanted: J } = l;
              if (J?.offset === g.offset && J.text === g.text)
                y.current = {
                  mode: "NORMAL",
                  command: { type: "idle" },
                  wanted: { ...J, offset: ne },
                };
            } else Be(l.anchor, W, l.wanted);
            break;
          }
        }
      a.preventDefault();
      return;
    }
    if (l.mode !== "NORMAL") return;
    if (
      l.command.type === "idle" &&
      !a.shift &&
      (a.name === "up" || a.name === "down" || (a.name === "left" && g.text === ""))
    ) {
      d.handleKeyDown(a);
      return;
    }
    if (l.command.type === "idle" && a.key === "?" && p) {
      p(), a.preventDefault();
      return;
    }
    if ((b(), l.command.type === "idle" && a.key === "/" && f)) {
      f(), a.preventDefault();
      return;
    }
    if (l.command.type === "idle") {
      if (a.key === "k") {
        let S = g.text.indexOf(`
`);
        if (S === -1 || g.offset <= S) {
          m?.(), a.preventDefault();
          return;
        }
      }
      if (a.key === "j") {
        let S = g.text.lastIndexOf(`
`);
        if (S === -1 || g.offset > S) {
          h?.(), a.preventDefault();
          return;
        }
      }
    }
    let A = !1,
      E = rt(
        {
          ...ue(g, d, !1),
          onUndo: u,
          onDotRepeat: (S) => {
            (A ||= ee.current !== null), ft(d, l.wanted, S);
          },
          wantedColumn: l.wanted,
        },
        () => {
          A = !0;
        },
      ),
      j =
        l.command.type === "idle" ||
        l.command.type === "count" ||
        l.command.type === "operator" ||
        l.command.type === "operatorCount",
      I = a.key;
    if (a.name === "left") I = "h";
    else if (a.name === "right") I = "l";
    else if (a.name === "up") I = "k";
    else if (a.name === "down") I = "j";
    else if (j && a.name === "backspace") I = X;
    else if (j && l.command.type !== "count" && a.name === "delete") I = "x";
    else if (a.key === "" || st.has(a.name)) return;
    else if ([...a.key].length > 1) {
      tn(a.key, d), a.preventDefault();
      return;
    }
    if ((I === "v" || I === "V") && (l.command.type === "idle" || l.command.type === "count")) {
      Be(g.offset, I === "V" ? "line" : "char", l.wanted);
      return;
    }
    let G = qe(l.command, I, E);
    if (y.current.mode === "NORMAL")
      y.current = { mode: "NORMAL", command: G.next, wanted: ot(G, A, l.wanted) };
    a.preventDefault();
  }
  let on = be(
    (a, d) => {
      if (((Q.current = null), (ye.current = null), a === "INSERT"))
        (y.current = { mode: "INSERT", insertedText: "" }), F(null);
      else if (a === "NORMAL") (y.current = { mode: "NORMAL", command: { type: "idle" } }), F(null);
      else {
        let l = a === "VISUAL LINE" ? "line" : "char",
          g = d.offset;
        (y.current = { mode: "VISUAL", kind: l, anchor: g, command: { type: "idle" } }), F(g);
      }
      R(a), Oe(!1), i?.(a);
    },
    [i],
  );
  return {
    handleKeyDown: nn,
    mode: k,
    setMode: on,
    visualAnchor: v,
    recordInsertedText: qt,
    recordInsert: Qt,
    cancelPendingRemap: Zt,
    forgetColumn: en,
    isCommandPending: q,
  };
}
function iki(t) {
  let { inputFilter: e } = t,
    r = O(null),
    n = ski({
      value: t.value,
      onChange: (o, i) => {
        if (o === "" && t.value !== "") r.current?.();
        t.onChange(o, i);
      },
      columns: t.columns,
      measuredBuffer: t.measuredBuffer,
      disableEscapeDoublePress: t.disableEscapeDoublePress,
      onModeChange: t.onModeChange,
      onUndo:
        t.onUndo &&
        (() => {
          r.current?.(), t.onUndo?.();
        }),
      onOpenHistorySearch: t.onOpenHistorySearch,
      onToggleHelp: t.onToggleHelp,
      onHistoryUp:
        t.onHistoryUp &&
        (() => {
          r.current?.(), t.onHistoryUp?.();
        }),
      onHistoryDown:
        t.onHistoryDown &&
        (() => {
          r.current?.(), t.onHistoryDown?.();
        }),
      inputFilter: e,
      getInputMode: t.getInputMode,
      isActive: t.focus !== !1,
    }),
    s = Adr({
      ...t,
      selectionAnchor: n.visualAnchor,
      selectionLinewise: n.mode === "VISUAL LINE",
      isCursorOnCharacter: n.mode !== "INSERT",
      inputFilter: (o, i) => {
        let u = e ? e(o, i) : o;
        if (
          o ===
            `
` &&
          (i.name === "return" || i.name === "enter" || (i.ctrl && i.name === "j"))
        ) {
          let f = i.name === "return" && t.multiline === !0 && t.disableBackslashReturn !== !0;
          n.recordInsert(u, f ? "\\" : "");
        } else n.recordInsertedText(u, i);
        return u;
      },
    });
  return (
    (r.current = s.noteKeystrokeEmptied ?? null),
    {
      ...s,
      handleKeyDown: (o) => n.handleKeyDown(o, s),
      recordInsert: n.recordInsert,
      mode: n.mode,
      setMode: (o) => n.setMode(o, s),
      cancelPendingRemap: n.cancelPendingRemap,
      forgetColumn: n.forgetColumn,
      isCommandPending: n.isCommandPending,
    }
  );
}
function Fn() {
  let t = w6a();
  if (t) return t;
  let e = gt();
  return (b6a(e), e);
}
export { kBe, pSe, ESo, ski, iki };
