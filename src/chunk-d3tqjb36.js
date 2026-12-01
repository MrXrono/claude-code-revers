// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
var l = ["\xB7", "\u2722", "\u2733", "\u2736", "\u273B", "\u273B"],
  d = ["\xB7", "\u2722", "\u2733", "\u2736", "\u273B", "\u273D"],
  p = ["\xB7", "\u2722", "*", "\u2736", "\u273B", "\u273D"],
  g = [...l, ...l.toReversed()],
  y = [...d, ...d.toReversed()],
  T = [...p, ...p.toReversed()];
function HSo() {
  if (s.TERM === "xterm-ghostty") return l;
  return p;
}
function lpt() {
  if (s.TERM === "xterm-ghostty") return g;
  return T;
}
var f = 8;
function ppe(r) {
  return Math.round(r * f) / f;
}
function xZa(r) {
  return ppe(r / 360) * 360;
}
function iKt(r, e) {
  return (1 - Math.cos((2 * Math.PI * r) / e)) / 2;
}
function MF(r, e, i) {
  return {
    r: Math.round(r.r + (e.r - r.r) * i),
    g: Math.round(r.g + (e.g - r.g) * i),
    b: Math.round(r.b + (e.b - r.b) * i),
  };
}
function JH(r) {
  return `rgb(${r.r},${r.g},${r.b})`;
}
function PZa(r) {
  let e = ((r % 360) + 360) % 360,
    i = 0.7,
    m = 0.6,
    t = (1 - Math.abs(0.19999999999999996)) * 0.7,
    n = t * (1 - Math.abs(((e / 60) % 2) - 1)),
    R = 0.6 - t / 2,
    o = 0,
    u = 0,
    a = 0;
  if (e < 60) (o = t), (u = n);
  else if (e < 120) (o = n), (u = t);
  else if (e < 180) (u = t), (a = n);
  else if (e < 240) (u = n), (a = t);
  else if (e < 300) (o = n), (a = t);
  else (o = t), (a = n);
  return {
    r: Math.round((o + R) * 255),
    g: Math.round((u + R) * 255),
    b: Math.round((a + R) * 255),
  };
}
function f8(r) {
  let e = r.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
  return e?.[1] !== void 0 && e[2] !== void 0 && e[3] !== void 0
    ? { r: parseInt(e[1], 10), g: parseInt(e[2], 10), b: parseInt(e[3], 10) }
    : null;
}
export { HSo, lpt, ppe, xZa, iKt, MF, JH, PZa, f8 };
