// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { wO } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { a0, vf } from "/$bunfs/root/chunk-km97xqf9.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { e$n } from "/$bunfs/root/chunk-0y35wvft.js";
import { lstat as d, open as f, realpath as u } from "fs/promises";
import * as a from "path";
async function bK(e) {
  return (await d(e).catch(() => null))?.isDirectory() === !0 && !(await e$n(e));
}
async function qk(e, t) {
  let r = e;
  for (let n of a.relative(e, t).split(a.sep).filter(Boolean)) {
    r = a.join(r, n);
    let s;
    try {
      s = await d(r);
    } catch (c) {
      let l = b(c);
      return l === "ENOENT" || l === "ENOTDIR" ? "absent" : "refused";
    }
    if (!s.isDirectory()) return s.isSymbolicLink() ? "refused" : "not-a-directory";
    if (await e$n(r)) return "refused";
  }
  let [o, i] = await Promise.all([u(e).catch(() => null), u(t).catch(() => null)]);
  if (o === null || i === null) return "refused";
  return Bs(o, i, !0) ? "ok" : "refused";
}
async function z0(e) {
  let t = await QJ(e);
  return t.kind === "ok" ? t.content : void 0;
}
async function QJ(e, t = a0) {
  let r = await ima(e, t);
  return r.kind === "ok" ? { kind: "ok", content: r.bytes.toString("utf-8") } : r;
}
async function ima(e, t) {
  let r;
  try {
    r = await d(e);
  } catch (i) {
    let n = b(i);
    if (n === "ENOENT" || n === "ENOTDIR") return { kind: "absent", code: n };
    throw i;
  }
  if (!r.isFile()) return { kind: "refused" };
  let o;
  try {
    if (((o = await f(e, vf())), !(await o.stat()).isFile())) return { kind: "refused" };
    let n = await wO(o, t + 1, "file");
    return n.length > t ? { kind: "too-large" } : { kind: "ok", bytes: n };
  } finally {
    await o?.close().catch(() => {
      return;
    });
  }
}
export { bK, qk, z0, QJ, ima };
