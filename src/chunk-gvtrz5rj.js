// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Td, _R, up, BV } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { delimiter as a, isAbsolute as u, resolve as o } from "path";
var cbs = "CLAUDE_CODE_PLUGIN_DIRS",
  nMi =
    "Unset CLAUDE_CODE_PLUGIN_DIRS (in the environment, or in the settings `env` block that sets it) to run without those folders.";
function UPt() {
  let n = (s.CLAUDE_CODE_PLUGIN_DIRS ?? "")
      .split(a)
      .map((e) => up(e.trim()))
      .filter((e) => e !== ""),
    i = n.filter((e) => !l(e));
  if (i.length > 0)
    t(
      `${cbs}: skipped ${i.join(", ")}: a plugin folder here is an absolute local path or starts with ~`,
      { level: "warn" },
    );
  return n.filter(l).map((e) => o(e));
}
function oMi() {
  let n = UPt();
  if (s.CLAUDE_CODE_PLUGIN_DIRS !== void 0) s.set("CLAUDE_CODE_PLUGIN_DIRS", n.join(a));
  return n;
}
function dG(...n) {
  let i = new Map();
  for (let e of n.flat()) {
    let r = o(e);
    if (!i.has(r)) i.set(r, e);
  }
  return [...i.values()];
}
function TDe(n, i) {
  let e = new Set(i.map((r) => o(r)));
  return n.filter((r) => !e.has(o(r)));
}
function l(n) {
  return u(n) && !BV(n) && !Td(n) && !_R(n);
}
export { cbs, nMi, UPt, oMi, dG, TDe };
