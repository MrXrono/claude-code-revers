// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { ove } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { constants as p, statSync as m } from "fs";
import { access as h, stat as g } from "fs/promises";
import { isAbsolute as d, join as w } from "path";
var gD = "CLAUDE_CODE_PROCESS_WRAPPER",
  atn = 12000,
  c = { argv: [], error: null, platformIgnored: !1, record: "" };
class f {
  memoRaw = void 0;
  memoState = c;
  getState() {
    let e = NS(() => process.env[gD]);
    if (!e) return c;
    let r = e === this.memoRaw ? this.memoState.error : null;
    if (e === this.memoRaw && r === null) return this.memoState;
    if (
      ((this.memoRaw = e),
      (this.memoState = v(e)),
      this.memoState.error && this.memoState.error !== r)
    )
      t(
        `${gD} is set but can't be used \u2014 self-spawns that require it will refuse to start rather than run unwrapped: ${this.memoState.error}`,
        { level: "error" },
      );
    else if (this.memoState.platformIgnored)
      t(
        `${gD} is set but ignored on Windows \u2014 the launcher must exec into Claude Code, which Windows can't do; sessions run unwrapped`,
        { level: "warn" },
      );
    return this.memoState;
  }
}
var S = new W(() => new f());
function bYr() {
  return S.of(F().host).getState();
}
function S_() {
  return bYr().argv;
}
function w_() {
  return bYr().error;
}
async function G3() {
  if (w_() !== null) return !1;
  let e = S_();
  if (e.length === 0) return !0;
  let r = oAa(e)[0];
  return r === void 0 ? !0 : nAa(r);
}
async function nAa(e) {
  try {
    if (!(await g(e)).isFile()) return !1;
    return (await h(e, p.X_OK), !0);
  } catch {
    return !1;
  }
}
function oAa(e) {
  let r = e[0];
  return r !== void 0 && r.startsWith("/") ? [r] : [];
}
async function ltn() {
  let e = w_();
  if (e) return e;
  if (await G3()) return null;
  return `${gD}: launcher \`${S_()[0]}\` was deleted or is not executable \u2014 restore it (or fix the setting), then retry`;
}
function pie() {
  return bYr().record;
}
function v(e) {
  if (E() === "windows") return { argv: [], error: null, platformIgnored: !0, record: "" };
  let r;
  try {
    r = b(e);
  } catch (n) {
    return i(n instanceof Error ? n.message : String(n));
  }
  if (r.length === 0)
    return i(
      "the value is set but contains no launcher \u2014 unset the variable to run without one, or set it to the absolute path of your launcher",
    );
  let s = L(r, 0);
  if (s === process.execPath || s === w(ove(), "claude"))
    return i(
      `launcher \`${s}\` is Claude Code's own launch path \u2014 point ${gD} at your launcher, not at claude`,
    );
  if (!d(s)) return i("the launcher must be an absolute path, not a bare name resolved via PATH");
  try {
    let n = m(s);
    if (!n.isFile() || (n.mode & 73) === 0)
      return i(`launcher \`${s}\` is not an executable regular file`);
  } catch {
    return i(`launcher \`${s}\` does not exist or is not readable`);
  }
  return {
    argv: r,
    error: null,
    platformIgnored: !1,
    record: r.map((n) => (/[\s"]/.test(n) ? y(n) : n)).join(" "),
  };
}
function i(e) {
  return { argv: [], error: `${gD}: ${e}`, platformIgnored: !1, record: "" };
}
var P = ";|&$()`<>";
function b(e) {
  let r = e.trim();
  if (r === "") return [];
  if (r.startsWith("[")) {
    let o;
    try {
      o = te(r);
    } catch {
      throw Error("value starts with `[` but is not valid JSON");
    }
    if (!Array.isArray(o) || !o.every((a) => typeof a === "string"))
      throw Error("JSON form must be an array of strings");
    if (o.length > 0 && o.some((a) => a === "")) {
      if (o.every((a) => a === "")) return [];
      throw Error(
        "the JSON array contains an empty element \u2014 remove it, or fill in the value it was a placeholder for",
      );
    }
    return o;
  }
  let s = [],
    n = "",
    u = !1,
    l = !1;
  for (let o = 0; o < r.length; o++) {
    let a = r.charAt(o);
    if (l) {
      if (a === "\\" && (r[o + 1] === '"' || r[o + 1] === "\\")) n += r[++o];
      else if (a === '"') l = !1;
      else n += a;
      continue;
    }
    if (a === '"') {
      (l = !0), (u = !0);
      continue;
    }
    if (/\s/.test(a)) {
      if (u) s.push(n), (n = ""), (u = !1);
      continue;
    }
    if (P.includes(a))
      throw Error(
        "the value contains an unquoted shell metacharacter (one of ; | & $ ( ) ` < >) \u2014 it is an argv list, not a shell command",
      );
    (n += a), (u = !0);
  }
  if (l) throw Error("unterminated double quote");
  if (u) s.push(n);
  if (s.length > 0 && s.some((o) => o === "")) {
    if (s.every((o) => o === "")) return [];
    throw Error(
      'the value contains an empty `""` token \u2014 remove it, or fill in the value it was a placeholder for',
    );
  }
  return s;
}
export { gD, atn, bYr, S_, w_, G3, nAa, oAa, ltn, pie };
