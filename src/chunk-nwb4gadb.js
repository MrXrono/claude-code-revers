// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { lP } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class s {
  closes = void 0;
}
var l = new W(() => new s());
function Zyr(e, n, { isSameLaunch: t }) {}
function e_r() {
  if (E() !== "windows" || !process.stdin.isTTY) return;
  try {
    process.stdin.setRawMode(!0), process.stdin.setRawMode(!1);
  } catch {}
}
function t_r(e) {
  {
    let n = (o) => o.toUpperCase() === lP;
    for (let o of Object.keys(e).filter(n)) delete e[o];
    let t = pm();
    for (let o of Object.keys(t).filter(n)) e[o] = t[o];
  }
}
export { Zyr, e_r, t_r };
