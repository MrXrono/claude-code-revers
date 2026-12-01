// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { jD } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { e_ } from "/$bunfs/root/chunk-fec5znh0.js";
import { my } from "/$bunfs/root/chunk-y3ygk339.js";
import { lstat as u, readdir as w, rmdir as g, unlink as y } from "fs/promises";
import { dirname as h, join as l } from "path";
var vRo = "images",
  TUi = /^(\d+)\.[a-z]+$/;
async function ibl(a, p) {
  let e = { removed: 0, errors: 0 },
    r = re(),
    n,
    i;
  try {
    (n = await r.realpath(p ?? my())), (i = await r.readdir(n));
  } catch {
    return e;
  }
  let o = B();
  for (let t of i) {
    if (!t.isDirectory()) continue;
    let s = l(n, t.name),
      c;
    try {
      c = await r.readdir(s);
    } catch {
      continue;
    }
    for (let m of c) {
      if (!m.isDirectory() || m.name === o || ct(m.name) === null) continue;
      let d = l(s, m.name, vRo);
      try {
        let f = await r.lstat(d);
        if (!f.isDirectory() || f.mtime >= a) continue;
        if (await I(d, a)) e.removed++;
      } catch (f) {
        if (!_n(f)) e.errors++;
      }
    }
  }
  return e;
}
async function I(a, p) {
  let e = await e_(a, [a], { leaf: "replace" });
  try {
    await e.recheckBeforeWrite();
    let r = await u(e.ioPath);
    if (!r.isDirectory() || r.mtime >= p) return !1;
    let n = l(a, "any"),
      i = await e_(n, [n], { leaf: "replace" });
    try {
      let o = h(i.ioPath);
      await i.recheckBeforeWrite();
      for (let t of await w(o)) {
        let s = t.lastIndexOf(".tmp."),
          c = s === -1 ? t : t.slice(0, s);
        if (!TUi.test(c) || (s !== -1 && !jD(t, c))) continue;
        await i.recheckBeforeWrite(), await y(l(o, t)).catch(() => {});
      }
    } finally {
      await i.close();
    }
    await e.recheckBeforeWrite();
    try {
      await g(e.ioPath);
    } catch (o) {
      let t = b(o);
      if (t === "ENOTEMPTY" || t === "EEXIST") return !1;
      throw o;
    }
    return !0;
  } finally {
    await e.close();
  }
}
export { vRo, TUi, ibl };
