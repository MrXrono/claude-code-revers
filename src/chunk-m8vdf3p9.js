// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ao, Hi, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ho, iP, C_e, aP } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { tm, e_, hU } from "/$bunfs/root/chunk-fec5znh0.js";
import { oU, my } from "/$bunfs/root/chunk-y3ygk339.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { randomBytes as u } from "crypto";
import { constants as l } from "fs";
import { mkdir as h, unlink as y, writeFile as d } from "fs/promises";
import { basename as m, dirname as w, join as n, relative as g } from "path";
var E = "tengu_mossy_knuth";
async function Bko(i, r, e, o) {
  let t = my();
  if (!X(E, { safe: !0 })) {
    let s = o ? n(t, o) : t;
    await h(s, { recursive: !0, mode: 448 });
    let c = n(s, `${i}${Date.now()}${r}`);
    return (await d(c, e), c);
  }
  await h(t, { recursive: !0, mode: 448 }), oU(t);
  let a = n(Ao(re(), w(t)).resolvedPath, m(t), `${i}${u(8).toString("hex")}${r}`);
  return (await jko(a, e), a);
}
var f = l.O_WRONLY | l.O_CREAT | l.O_EXCL | Ho | iP;
async function jko(i, r) {
  let e = await e_(i, [i], { leaf: "replace" });
  try {
    await e.recheckBeforeWrite(), await aP(e.ioPath), await d(e.ioPath, r, { mode: 384, flag: f });
  } catch (o) {
    hU(o, e, i);
  } finally {
    await e.close();
  }
}
async function p(i, r, e, o) {
  let t = await e_(i, r, { leaf: "replace" });
  try {
    if (e && !t.ioPath.startsWith("/proc/") && !t.heldDirectory?.at)
      throw new tm(
        `Refusing to copy to ${i}: this system can't stop a sandboxed command redirecting the copy. Continue in this session instead.`,
      );
    await t.recheckBeforeWrite(), await o(t);
  } catch (a) {
    hU(a, t, i);
  } finally {
    await t.close();
  }
}
var P = { exclusive: !0, nonBlocking: !0, oneName: !0, createFlags: f };
async function Pll(i, r, e) {
  let o = m(r);
  await p(
    r,
    Hi(w(r)).spellings.map((t) => n(t, o)),
    e,
    async (t) => {
      await aP(t.ioPath),
        await C_e(n(w(t.ioPath), m(i)), t.ioPath, { ...P, sourceNoFollow: iP || void 0 });
    },
  );
}
async function Oll(i, r, e, o) {
  let t = n(Ao(re(), e).resolvedPath, g(e, r));
  await p(t, [t], o, async (a) => {
    let s = a.heldDirectory?.at;
    try {
      await (s ? s.unlink(m(t)) : y(a.ioPath));
    } catch (c) {
      if (!q(c)) throw c;
    }
    await aP(a.ioPath), await C_e(i, a.ioPath, P);
  });
}
export { Bko, jko, Pll, Oll };
