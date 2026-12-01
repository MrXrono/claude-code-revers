// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { cn, M_ } from "/$bunfs/root/chunk-8e8ebty4.js";
import { RMe } from "/$bunfs/root/chunk-e00a632f.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { homedir as R } from "os";
import { basename as O, dirname as D, join as i, resolve as s } from "path";
var g = /^[a-z]{2,}(?:-[a-z0-9]+){0,4}$/i;
function E5a(e) {
  return !!e && g.test(e);
}
function UTe(e) {
  return E5a(e) ? e : void 0;
}
var m = /^[+-]?(\d+(\.\d*)?|\.\d+)[eE][+-]?\d+$/,
  E = /^[+-]?\d{1,3}([_,\u00A0\u202F ])\d{3}(?:\1\d{3})*$/,
  c = /[_,\u00A0\u202F ]/g;
function T5a(e) {
  if (e.length <= 32) {
    if (m.test(e)) {
      let n = Number(e);
      return Number.isInteger(n) ? n : NaN;
    }
    if (E.test(e)) return parseInt(e.replace(c, ""), 10);
  }
  return;
}
function oy(e) {
  let n = String(e).trim();
  return T5a(n) ?? parseInt(n, 10);
}
function Wfe(e) {
  let n = Number(e);
  if (!Number.isNaN(n)) return n;
  let r = String(e).trim();
  return r.length <= 32 && E.test(r) ? parseInt(r.replace(c, ""), 10) : NaN;
}
var Zpi = /^[a-z]+-\d/;
function qJe(e, n) {
  let r = /[-_]\d$/.test(n);
  for (let t = e.indexOf(n); t !== -1; t = e.indexOf(n, t + 1))
    if (!r || !/^\d{3}/.test(e.slice(t + n.length))) return !0;
  return !1;
}
function BTe(e, n) {
  let r = e.toLowerCase();
  for (let t of n) if (typeof t === "string" && t.length > 0 && qJe(r, t.toLowerCase())) return !0;
  return !1;
}
var Xut = [
  ["claude-3-5-sonnet", "VERTEX_REGION_CLAUDE_3_5_SONNET"],
  ["claude-3-7-sonnet", "VERTEX_REGION_CLAUDE_3_7_SONNET"],
  ["claude-sonnet-4-5", "VERTEX_REGION_CLAUDE_4_5_SONNET"],
  ["claude-sonnet-4-6", "VERTEX_REGION_CLAUDE_4_6_SONNET"],
  ["claude-sonnet-5-5", "VERTEX_REGION_CLAUDE_5_5_SONNET"],
  ["claude-3-5-haiku", "VERTEX_REGION_CLAUDE_3_5_HAIKU"],
  ["claude-fable-5-1", "VERTEX_REGION_CLAUDE_FABLE_5_1"],
  ["claude-fable-5-2", "VERTEX_REGION_CLAUDE_FABLE_5_2"],
  ["claude-haiku-4-5", "VERTEX_REGION_CLAUDE_HAIKU_4_5"],
  ["claude-haiku-5-5", "VERTEX_REGION_CLAUDE_HAIKU_5_5"],
  ["claude-opus-4-1", "VERTEX_REGION_CLAUDE_4_1_OPUS"],
  ["claude-opus-4-5", "VERTEX_REGION_CLAUDE_4_5_OPUS"],
  ["claude-opus-4-6", "VERTEX_REGION_CLAUDE_4_6_OPUS"],
  ["claude-opus-4-7", "VERTEX_REGION_CLAUDE_4_7_OPUS"],
  ["claude-opus-4-8", "VERTEX_REGION_CLAUDE_4_8_OPUS"],
  ["claude-opus-5-5", "VERTEX_REGION_CLAUDE_5_5_OPUS"],
  ["claude-sonnet-4", "VERTEX_REGION_CLAUDE_4_0_SONNET"],
  ["claude-sonnet-5", "VERTEX_REGION_CLAUDE_5_SONNET"],
  ["claude-fable-5", "VERTEX_REGION_CLAUDE_FABLE_5"],
  ["claude-opus-4", "VERTEX_REGION_CLAUDE_4_0_OPUS"],
  ["claude-opus-5", "VERTEX_REGION_CLAUDE_5_OPUS"],
];
function EMe() {
  return process.env.CLAUDE_CONFIG_DIR;
}
function xOd(e) {
  let n = process.env;
  return e.flatMap((r) => {
    let t = n[r];
    return t ? [[r, t]] : [];
  });
}
function Aas(e) {
  return process.env[e];
}
function Gfe(e) {
  let n = e === "CLAUDE_CONFIG_DIR" ? EMe() : process.env[e];
  if (n === void 0) return;
  let r = String(n).trim();
  return r ? r : void 0;
}
function emi(e) {
  return Le(process.env[e]);
}
function _(e, n) {
  let r = se(new Map(), (o) => o.clear());
  function t() {
    let o = n(),
      u = r.get(o);
    if (u) return u.value;
    let a = e();
    return (r.set(o, { value: a }), a);
  }
  return Object.assign(t, { cache: r });
}
var ot = _(() => (EMe() ?? i(R(), ".claude")).normalize("NFC"), EMe);
function La() {
  return RMe() ? null : ot();
}
function K_e(e) {
  let n = La();
  return n === null || e === null ? n === e : s(n) === s(e);
}
function JGt() {
  return i(ot(), "teams");
}
function p() {
  return process.env.CLAUDE_CODE_PROJECT_DIR_NAME;
}
var A = /^[A-Za-z0-9_-]{1,64}$/,
  T = /^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])$/i;
function A5a(e) {
  if (!e || !A.test(e) || T.test(e)) return;
  return e;
}
function C() {
  return `${RMe()}\x00${EMe() ?? ""}\x00${p() ?? ""}`;
}
var Jut = _(() => (EMe() || RMe() ? A5a(p()) : void 0), C);
function TMe(e) {
  let n = La();
  if (n === null) return !1;
  if (s(e) === s(n)) return !0;
  return d(e) === d(n);
}
function d(e) {
  let n = s(e),
    r = D(n),
    t = M_(r) ?? r;
  return cn(i(t, O(n)));
}
function Vmo(e) {
  let n = process.env.NODE_OPTIONS;
  if (!n) return !1;
  return n.split(/\s+/).includes(e);
}
function tmi(e, n) {
  if (e === void 0) return n;
  let r = oy(e);
  return Number.isNaN(r) ? n : r;
}
function POd(e) {
  if (e !== void 0) return e;
  let n = process.env.CLAUDE_CODE_MAX_TURNS?.trim();
  if (!n) return;
  let r = Wfe(n);
  if (!Number.isInteger(r) || r <= 0)
    throw Error(`CLAUDE_CODE_MAX_TURNS must be a positive integer; got "${n}"`);
  return r;
}
function OOd(e) {
  let n = Number(e);
  return isNaN(n) || n <= 0 ? void 0 : n;
}
function Zln(e, n = process.argv) {
  let r = n.indexOf(e);
  if (r === -1) return !1;
  let t = n.indexOf("--");
  return t === -1 || r < t;
}
function Zn() {
  return Le(process.env.CLAUDE_CODE_SIMPLE) || Zln("--bare");
}
function Ds() {
  return Le(process.env.CLAUDE_CODE_SAFE_MODE) || Zln("--safe-mode") || !1;
}
function BUe() {
  return Le(process.env.CLAUDE_CODE_RESTRICTED);
}
function f(e) {
  return process.env.CLAUDE_CODE_SESSION_KIND === "bg"
    ? "run /stop, then claude --resume from your shell"
    : `restart without ${e}`;
}
function DE() {
  return Zln("--safe-mode") ? f("--safe-mode") : "unset CLAUDE_CODE_SAFE_MODE";
}
function edn() {
  return Zln("--bare") ? f("--bare") : "unset CLAUDE_CODE_SIMPLE";
}
function tdn() {
  return Le(process.env.CLAUDE_CODE_SUPERVISED);
}
function IOd(e) {
  let n = {};
  if (e)
    for (let r of e) {
      let [t, ...o] = r.split("=");
      if (!t || o.length === 0)
        throw Error(
          `Invalid environment variable format: ${r}, environment variables should be added as: -e KEY1=value1 -e KEY2=value2`,
        );
      n[t] = o.join("=");
    }
  return n;
}
function B$n() {
  return UTe(process.env.CLOUD_ML_REGION?.trim()) || "us-east5";
}
function j$n(e) {
  switch (e) {
    case "global":
      return "https://aiplatform.googleapis.com";
    case "us":
    case "eu":
      return `https://aiplatform.${e}.rep.googleapis.com`;
    default:
      return `https://${e}-aiplatform.googleapis.com`;
  }
}
function qmo() {
  return Le(process.env.CLAUDE_BASH_MAINTAIN_PROJECT_WORKING_DIR);
}
function Xz() {
  if (Le(process.env.CLAUDE_CODE_DISABLE_FEATURE_FLAGS)) return "CLAUDE_CODE_DISABLE_FEATURE_FLAGS";
  if (Le(process.env.DISABLE_GROWTHBOOK)) return "DISABLE_GROWTHBOOK";
  return null;
}
function _P() {
  return !1;
}
function UV() {
  return !1;
}
function MOd() {
  return { namespace: void 0, cluster: void 0 };
}
function AMe(e) {
  let n = l(e);
  if (n) return UTe(process.env[n[1]]?.trim()) || B$n();
  return B$n();
}
function l(e) {
  return e ? Xut.find(([n]) => e.startsWith(n) && qJe(e, n)) : void 0;
}
function DOd() {
  return [B$n(), ...Xut.flatMap(([, e]) => UTe(process.env[e]?.trim()) || [])].map((e) =>
    e.toLowerCase(),
  );
}
function LOd(e) {
  return l(e)?.[1] ?? "CLOUD_ML_REGION";
}
export {
  E5a,
  UTe,
  T5a,
  oy,
  Wfe,
  Zpi,
  qJe,
  BTe,
  Xut,
  EMe,
  xOd,
  Aas,
  Gfe,
  emi,
  ot,
  La,
  K_e,
  JGt,
  A5a,
  Jut,
  TMe,
  Vmo,
  tmi,
  POd,
  OOd,
  Zln,
  Zn,
  Ds,
  BUe,
  DE,
  edn,
  tdn,
  IOd,
  B$n,
  j$n,
  qmo,
  Xz,
  _P,
  UV,
  MOd,
  AMe,
  DOd,
  LOd,
};
