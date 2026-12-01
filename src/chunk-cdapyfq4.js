// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { yHr, tse, GNo } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { G5, Zre, NXi, FXi } from "/$bunfs/root/chunk-c0nahwyw.js";
function wet() {
  return Zre().cachedSystemTheme() ?? i() ?? "dark";
}
function tRo() {
  return Zre().cachedSystemTheme() ?? i();
}
function ckr() {
  return Zre().cachedSystemTheme();
}
function nRo(e) {
  Zre().setSystemTheme(e);
}
function OKn(e) {
  return Zre().onSystemThemeChange(e);
}
function oRo(e) {
  if (e === "auto") return wet();
  if (yHr(e)) return e;
  let t = G5(e);
  return (t && NXi(t)) || "dark";
}
function y4t(e) {
  let t = tse(oRo(e)),
    n = G5(e);
  if (!n) return t;
  return GNo(t, FXi(n)?.overrides);
}
function lwl(e) {
  let t = u(e);
  if (!t) return;
  return 0.2126 * t.r + 0.7152 * t.g + 0.0722 * t.b > 0.5 ? "light" : "dark";
}
function u(e) {
  let t = /^rgba?:([0-9a-f]{1,4})\/([0-9a-f]{1,4})\/([0-9a-f]{1,4})/i.exec(e);
  if (t?.[1] !== void 0 && t[2] !== void 0 && t[3] !== void 0)
    return { r: m(t[1]), g: m(t[2]), b: m(t[3]) };
  let n = /^#([0-9a-f]+)$/i.exec(e);
  if (n?.[1] !== void 0 && n[1].length % 3 === 0) {
    let r = n[1],
      o = r.length / 3;
    return { r: m(r.slice(0, o)), g: m(r.slice(o, 2 * o)), b: m(r.slice(2 * o)) };
  }
  return;
}
function m(e) {
  let t = 16 ** e.length - 1;
  return parseInt(e, 16) / t;
}
function i() {
  let e = s.COLORFGBG;
  if (!e) return;
  let n = e.split(";").at(-1);
  if (n === void 0 || n === "") return;
  let r = Number(n);
  if (!Number.isInteger(r) || r < 0 || r > 15) return;
  return r <= 6 || r === 8 ? "dark" : "light";
}
export { wet, tRo, ckr, nRo, OKn, oRo, y4t, lwl };
