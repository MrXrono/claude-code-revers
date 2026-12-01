// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { $oe, Cas } from "/$bunfs/root/chunk-8e8ebty4.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ho, x_e } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Crd, Ice, Mce } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { kWt, Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { fAr } from "/$bunfs/root/chunk-7q4g00k4.js";
import { constants as d } from "fs";
import {
  link as L,
  lstat as l,
  mkdir as P,
  open as O,
  readlink as x,
  realpath as h,
  stat as D,
  unlink as C,
} from "fs/promises";
import { posix as M } from "path";
import { pipeline as k } from "stream/promises";
var { basename: g, dirname: f, join: m, relative: U, sep: G } = M,
  X = new Set(["claude.md", "claude.local.md", "agent.md"]),
  W = new Set([
    "head",
    "commondir",
    "node_modules",
    "site-packages",
    "dist-packages",
    "__pycache__",
  ]),
  Y = new Set(["config", "config.worktree"]),
  v = new Set(["sitecustomize", "usercustomize"]),
  NGi = /[^\P{ASCII}\w .()+,=@#%[\]-]/u,
  B = new RegExp(`^-|\\s-\\S|${NGi.source}`, "u"),
  FGi = /[\p{Cc}\p{Zl}\p{Zp}]|(?![\u200c\u200d])\p{Cf}|(?:^|\p{ASCII})[\u200c\u200d]/u,
  uAr = 255;
function gPo(e, t) {
  let n = Aa(e);
  if (n.startsWith(".")) return "dot_name";
  if (X.has(n) || fAr.has(n) || e === "ARCHITECTURE.md") return "instruction_file";
  if (W.has(n) || v.has(qe(n, ".")) || (t && (Ice.has(n) || Y.has(n)))) return "unsafe_name";
  if (Cas(e) || $oe.test(e) || B.test(e) || FGi.test(e)) return "odd_spelling";
  return;
}
function V1e(e) {
  let t = e.split(G);
  for (let [n, o] of t.entries()) {
    let r = gPo(o, n === t.length - 1);
    if (r !== void 0) return r;
  }
  return;
}
async function y(e) {
  try {
    return await h(e);
  } catch (t) {
    if (b(t) !== "ENOENT" || f(e) === e) throw t;
    return m(await y(f(e)), g(e));
  }
}
function _(e, t, n, o) {
  if (!kWt(e, t)) return "outside_home";
  let r = m(t, g(n));
  return (
    V1e(U(e, r)) ??
    (Mce(n, [n, r]).safe ? void 0 : "write_would_ask") ??
    (o === void 0 || o.includes(r) ? void 0 : "not_as_judged")
  );
}
var z = new Set(["EEXIST", "ENOTDIR", "ENOENT"]);
async function I(e) {
  try {
    return { outcome: (await l(e)).isFile() ? "already_present" : "path_occupied" };
  } catch (t) {
    if (b(t) === "ENOENT") return;
    throw t;
  }
}
async function Iht(e, t) {
  let n = m(e, t),
    o = await h(e);
  try {
    let r = V1e(t) ?? _(o, await y(f(n)), n, void 0);
    return r === void 0 ? await I(n) : { outcome: "refused_name", refusal: r };
  } catch (r) {
    if (b(r) === "ENOTDIR") return { outcome: "path_occupied" };
    throw r;
  }
}
async function yPo(e, t, n, o) {
  try {
    await L(e, n);
  } catch (u) {
    if (b(u) === "EEXIST") return;
    if (!Crd(u) && b(u) !== "EXDEV") throw u;
    return await J(t, n, o);
  }
  let [r, a] = await Promise.all([t.stat(), l(n)]);
  if (w(a, r)) return r;
  let c = await R(l(e));
  if (w(c, r)) return;
  for (let u of [c, await R(D(e))]) if (u !== void 0 && (await myn(n, u))) break;
  let s = Error("the source of a home file was exchanged while it was published");
  throw ((s.code = "HOME_SOURCE_EXCHANGED"), s);
}
function w(e, t) {
  return e?.ino === t.ino && e.dev === t.dev;
}
async function R(e) {
  try {
    return await e;
  } catch (t) {
    if (b(t) === "ENOENT") return;
    throw t;
  }
}
async function myn(e, t) {
  try {
    if (!w(await R(l(e)), t)) return !1;
    return (await C(e), !0);
  } catch (n) {
    if (b(n) !== "ENOENT") i(n);
    return !1;
  }
}
async function J(e, t, n) {
  let o;
  try {
    o = await O(t, d.O_WRONLY | d.O_CREAT | d.O_EXCL | Ho, n);
  } catch (a) {
    if (b(a) === "EEXIST") return;
    throw a;
  }
  let r;
  try {
    r = await o.stat();
    try {
      await o.chmod(n);
    } catch (a) {
      if (!x_e(a)) throw a;
    }
    return (
      await k(e.createReadStream({ start: 0, autoClose: !1 }), o.createWriteStream()),
      w(await l(t), r) ? r : void 0
    );
  } catch (a) {
    throw (
      await o.close().catch(() => {}), await (r === void 0 ? C(t).catch(() => {}) : myn(t, r)), a
    );
  }
}
async function Z(e, t) {
  if (E() !== "linux") return t(e, () => h(e));
  let n = await O(e, d.O_RDONLY | d.O_DIRECTORY | Ho);
  try {
    let o = `/proc/self/fd/${n.fd}`;
    return await t(o, () => x(o));
  } finally {
    await n.close();
  }
}
var A = 420;
async function hyn(e, t, n, o) {
  let r = m(t, n),
    a = await h(t),
    c;
  try {
    let s = V1e(n) ?? _(a, await y(f(r)), r, o);
    if (s !== void 0) return { outcome: "refused_name", refusal: s };
    c = await P(f(r), { recursive: !0 });
  } catch (s) {
    if (z.has(b(s))) return { outcome: "path_occupied" };
    throw s;
  }
  return await Z(f(r), async (s, u) => {
    let N = _(a, await u(), r, o);
    if (N !== void 0) return { outcome: "refused_name", refusal: N };
    let p = await O(e, Lr | Ho);
    try {
      if (!(await p.stat()).isFile()) {
        let H = Error("the source of a home file is not a regular file");
        throw ((H.code = "HOME_SOURCE_NOT_REGULAR"), H);
      }
      await p.chmod(A);
      let S = m(s, g(r)),
        T = await yPo(e, p, S, A);
      if (T === void 0) return (await I(S)) ?? { outcome: "path_occupied" };
      let F = _(a, await u(), r, o);
      if (F !== void 0) return (await myn(S, T), { outcome: "refused_name", refusal: F });
      return { outcome: "placed", ...(c !== void 0 && { madeDirectory: c }) };
    } finally {
      await p.close();
    }
  });
}
export { NGi, FGi, uAr, gPo, V1e, Iht, yPo, myn, hyn };
