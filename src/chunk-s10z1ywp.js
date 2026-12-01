// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { x_d, O7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Qk } from "/$bunfs/root/chunk-71f4rng9.js";
import { jaa } from "/$bunfs/root/chunk-se706vzb.js";
import { ds } from "/$bunfs/root/chunk-qtqktx6d.js";
var xSt = "\u2726 Team setup guide",
  s = String.raw`Pasted text|Image|\.\.\.Truncated text|${"\u2726 Team setup guide"}`,
  vTn = new RegExp(String.raw`\[(${s}) #(\d+)(?: \+\d+ lines)?(\.)*\]`, "g");
function Art(n) {
  return n.startsWith("[Image");
}
function ks(n, r) {
  let e = r.find((o) => o.name === n);
  if (e) return e;
  let t;
  for (let o of r) {
    if (ds(o) === n || o.aliases?.includes(n)) return o;
    if (t !== null && o.type === "prompt" && o.directoryListingName === n)
      t = t === void 0 || t.name === o.name ? (t ?? o) : null;
  }
  return t ?? void 0;
}
function ZBo(n) {
  let r = new Map();
  for (let e of n) if (!r.has(e.name)) r.set(e.name, e);
  for (let e of n) for (let t of [ds(e), ...(e.aliases ?? [])]) if (!r.has(t)) r.set(t, e);
  return r;
}
function hse(n, r) {
  return ks(n, r) !== void 0;
}
function z3e(n, r) {
  if (r.trim() === "") return !1;
  let { isSensitive: e } = n;
  return typeof e === "function" ? e(r) : e === !0;
}
function xhe(n, r, e) {
  let t = e ? e.plugin : n.registeredBy;
  return { command: ds(n), args: z3e(n, r) ? "***" : r, ...(t !== void 0 && { plugin: t }) };
}
var l = new RegExp(String.raw`\[(?:Pasted text|\.\.\.Truncated text|${xSt}) #\d+`),
  d = new RegExp(String.raw`^(\/[^\s[]+)\[(?=(?:${s}) #\d+)`);
var Aia = 65536,
  u = 2 * x_d;
function ETn(n, r, { pastedTexts: e = [] } = {}) {
  if (e.some(a)) return !0;
  let t = n.trim();
  if (t.startsWith("!")) {
    if (((t = t.slice(1).trimStart()), a(t))) return !0;
  }
  if (!t.startsWith("/")) return !1;
  let { name: o, args: i } = Qk(t.replace(d, "$1 [")),
    m = ks(o, r);
  if (!m?.isSensitive) return a(t.slice(1));
  return z3e(m, i) || (e.length > 0 && l.test(i));
}
function XRe(n, r) {
  if (r === void 0) return n;
  return n.filter((e) =>
    r.some(
      (t) =>
        e.name === t ||
        (e.loadedFrom === "syncedSkills"
          ? (e.aliases?.includes(t) ?? !1)
          : kJn(e) && e.name.endsWith(`:${t}`)),
    ),
  );
}
function kJn(n) {
  return (
    !jaa(n) &&
    !(
      n.type === "prompt" &&
      (n.source === "memoryStore" || n.source === "mcp" || n.allowlistedByFullNameOnly === !0)
    )
  );
}
function Cia(n, r) {
  if (n === "" || n.includes(":")) return { kind: "none" };
  let e = `:${n}`,
    t = r.filter(
      (i) => i.type === "prompt" && i.loadedFrom !== "syncedSkills" && i.name.endsWith(e),
    );
  if (t.length > 1) return { kind: "ambiguous", candidates: t };
  let o = t[0];
  if (o === void 0 || o.source !== "plugin") return { kind: "none" };
  return { kind: "unique", command: o };
}
function vJn(n, r) {
  let e = ks(n, r);
  if (!e)
    throw ReferenceError(
      `Command ${n} not found. Available commands: ${r
        .map((t) => {
          let o = ds(t);
          return t.aliases ? `${o} (aliases: ${t.aliases.join(", ")})` : o;
        })
        .sort((t, o) => t.localeCompare(o))
        .join(", ")}`,
    );
  return e;
}
function a(n) {
  if (n.length <= Aia) return O7e(n);
  let r = Aia - u;
  for (let e = 0; e < n.length; e += r) if (O7e(n.slice(e, e + Aia))) return !0;
  return !1;
}
export { xSt, vTn, Art, ks, ZBo, hse, z3e, xhe, Aia, ETn, XRe, kJn, Cia, vJn };
