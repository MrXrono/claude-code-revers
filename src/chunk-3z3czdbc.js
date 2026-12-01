// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { Cat, ove } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { uI, xns } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { readdir as a, stat as c } from "fs/promises";
import { join as s, sep as p } from "path";
function kPe() {
  if (!rg()) return !1;
  let r = Cat() + p;
  return process.execPath.startsWith(r);
}
function Mp(r = {}) {
  return e7($ke(r));
}
function $ke(r = {}) {
  if (!r.pinToCurrentBinary && kPe()) {
    let t = UNe();
    return { cmd: t, prefixArgs: [], target: t };
  }
  if (rg()) return { cmd: process.execPath, prefixArgs: [], target: process.execPath };
  let e = process.argv[1];
  if (!e) return { cmd: process.execPath, prefixArgs: [], target: process.execPath };
  return { cmd: process.execPath, prefixArgs: [e], target: e };
}
function UNe() {
  return s(ove(), "claude");
}
function e7(r) {
  let e = S_();
  if (e.length === 0 || r.cmd === e[0]) return r;
  return { cmd: e[0], prefixArgs: [...e.slice(1), r.cmd, ...r.prefixArgs], target: r.target };
}
async function Too() {
  let r = Cat(),
    e;
  try {
    e = await a(r);
  } catch {
    return null;
  }
  let t = e.filter((n) => !/\.tmp\.\d+\.\d+(\.\d+)?$/.test(n) && uI(n)).sort(xns);
  for (let n of t) {
    let o = s(r, n);
    try {
      let i = await c(o);
      if (i.isFile() && i.size > 0) return o;
    } catch {}
  }
  return null;
}
export { kPe, Mp, $ke, UNe, e7, Too };
