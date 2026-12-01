// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { Gg } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { _eo } from "/$bunfs/root/chunk-xej8keg9.js";
import { sep as s } from "path";
function ekn(t) {
  if (K()) return null;
  let n = `${_eo()}${s}`,
    r = ".output";
  if (t.startsWith(n) && t.endsWith(r)) {
    let e = t.slice(n.length, -r.length);
    if (e.length > 0 && e.length <= 20 && /^[a-zA-Z0-9_-]+$/.test(e)) return e;
  }
  return null;
}
function oUl(t) {
  if (t?.file_path?.startsWith(Gg())) return "Reading Plan";
  if (t?.file_path && ekn(t.file_path)) return "Read agent output";
  return "Read";
}
function fXi(t) {
  if (!t?.file_path) return null;
  let n = ekn(t.file_path);
  if (n) return n;
  return jr(t.file_path);
}
function i0r(t) {
  return typeof t.content === "string" &&
    t.content.endsWith(`
`) &&
    typeof t.startLine === "number" &&
    typeof t.totalLines === "number" &&
    Math.max(1, t.startLine) + t.numLines > t.totalLines
    ? t.numLines - 1
    : t.numLines;
}
function nUl(t) {
  return t.numLines === 0 || (t.content === "" && t.startLine > 1 && t.startLine === t.totalLines);
}
export { i0r, nUl, ekn, oUl, fXi };
