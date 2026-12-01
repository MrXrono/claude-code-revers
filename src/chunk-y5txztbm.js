// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gI, Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { e_ } from "/$bunfs/root/chunk-fec5znh0.js";
import { Mbe, TXt } from "/$bunfs/root/chunk-y7e82nq1.js";
import { Zl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { LR } from "/$bunfs/root/chunk-rm6a714h.js";
import { Dke, Pj, Lke } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { vRo, TUi } from "/$bunfs/root/chunk-pt97mxde.js";
import { createHash as p } from "crypto";
import { open as h, readdir as S, unlink as c } from "fs/promises";
import { join as l } from "path";
var I = 200,
  f = 64;
function m() {
  if (K() || Zl()) return null;
  try {
    return l(LR(), B(), vRo);
  } catch (e) {
    return (t(`Image store unavailable: ${e}`, { level: "warn" }), null);
  }
}
function lys() {
  return m() !== null;
}
async function Zfr() {
  let e = m();
  if (e === null) return 0;
  let n;
  try {
    n = await S(e);
  } catch (a) {
    if (!_n(a)) t(`Could not list stored images: ${a}`, { level: "warn" });
    return 0;
  }
  let r = 0;
  for (let a of n) {
    let i = Number(TUi.exec(a)?.[1]);
    if (Number.isSafeInteger(i) && i > r) r = i;
  }
  return r;
}
function g(e) {
  if (!Number.isSafeInteger(e.id) || e.id < 0 || typeof e.content !== "string" || e.content === "")
    return null;
  let n = m();
  if (n === null) return null;
  let r = TXt(e.content.slice(0, f));
  return l(n, `${e.id}.${Mbe[r]}`);
}
function Mpt(e, n) {
  if (e.type !== "image") return null;
  let r = g(e);
  if (r !== null) n((a) => u(a, e.id, r));
  return r;
}
async function Dpt(e, n) {
  let r = await d(e);
  if (r) n((a) => u(a, e.id, r));
  return r;
}
async function Xsl(e, n) {
  let r = new Map();
  for (let [a, i] of Object.entries(e))
    if (i.type === "image") {
      let o = await d(i);
      if (o) r.set(Number(a), o);
    }
  if (r.size > 0)
    n((a) => {
      let i = a;
      for (let [o, s] of r) i = u(i, o, s);
      return i;
    });
  return r;
}
async function Jsl(e) {
  let n = Dke();
  if (n === null || e.type !== "image" || typeof e.content !== "string" || e.content === "")
    return null;
  let r = Buffer.from(e.content, "base64"),
    a = p("sha256").update(r).digest("hex"),
    i = TXt(e.content.slice(0, f)),
    o = l(n, `image-${a}.${Mbe[i]}`);
  try {
    return (await Pj(n, void 0), await Lke(o, r, 384), o);
  } catch (s) {
    return (t(`Failed to save an image for a message: ${s}`, { level: "error" }), null);
  }
}
async function d(e) {
  if (e.type !== "image") return null;
  try {
    let n = g(e);
    if (n === null) return null;
    let r = await e_(n, [n], { createParents: !0, leaf: "replace" }),
      a = gI(r.ioPath),
      i = !1;
    try {
      let o = await h(a, "wx", 384);
      i = !0;
      try {
        await o.writeFile(e.content, { encoding: "base64" }), await o.datasync();
      } finally {
        await o.close();
      }
      await r.recheckBeforeWrite();
      try {
        await Pa(a, r.ioPath);
      } catch (s) {
        if (b(s) !== "EEXIST") throw s;
        await r.recheckBeforeWrite(),
          await c(r.ioPath).catch(() => {}),
          await r.recheckBeforeWrite(),
          await Pa(a, r.ioPath);
      }
      i = !1;
    } finally {
      if (i)
        try {
          await r.recheckBeforeWrite(), await c(a);
        } catch {}
      await r.close();
    }
    return (t(`Stored image ${e.id} to ${n}`), n);
  } catch (n) {
    return (t(`Failed to store image: ${n}`), null);
  }
}
function u(e, n, r) {
  if (e.get(n) === r) return e;
  let a = new Map(e);
  if (!a.has(n))
    while (a.size >= I) {
      let i = a.keys().next().value;
      if (i === void 0) break;
      a.delete(i);
    }
  return (a.set(n, r), a);
}
export { lys, Zfr, Mpt, Dpt, Xsl, Jsl };
