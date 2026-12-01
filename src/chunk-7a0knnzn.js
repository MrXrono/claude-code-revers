// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { SI } from "/$bunfs/root/chunk-8e8ebty4.js";
import { tm } from "/$bunfs/root/chunk-fec5znh0.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { iP, gU, Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Yn } from "/$bunfs/root/chunk-146dcaqz.js";
import { Xc } from "/$bunfs/root/chunk-psw496zp.js";
import { xg, aE } from "/$bunfs/root/chunk-brp3xhtz.js";
import { ize, W9, xVr } from "/$bunfs/root/chunk-r3xes2v1.js";
import { os, RL, $A, _Q } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { J8e, VNe } from "/$bunfs/root/chunk-rm6a714h.js";
import { constants as p } from "fs";
import { unlink as P, writeFile as R } from "fs/promises";
import { basename as h, dirname as _, join as m, normalize as v, sep as g } from "path";
function y(e) {
  let t = e.split("/"),
    r = E();
  if (r === "windows" && t.some((n) => /[<>"|*]/.test(n) || SI(n) || /[. ]$/.test(n)))
    return `path ${Xc(e)} cannot be a file name on Windows (reserved device name, trailing dot or space, or one of < > " | *)`;
  if ((r === "windows" || r === "wsl") && t.some((n) => /~\d/.test(n)))
    return `path ${Xc(e)} carries a NAME~1 short-name alias, which a Windows filesystem resolves to a differently named entry`;
  return;
}
function DDe(e) {
  let t = e,
    r = (o) => {
      let s = t[o];
      return typeof s === "string" ? s : void 0;
    },
    n = aE(t.paths),
    i = n === void 0 ? void 0 : n === xg ? [] : n.filter((o) => typeof o === "string");
  return { path: r("path"), paths: i, outDir: r("out_dir") };
}
function P4e(e, { outDirJudged: t = !1 } = {}) {
  let { path: r, outDir: n } = DDe(e);
  if (r === void 0)
    return { reason: "read_file requires `path` \u2014 a published path from a list_files result" };
  let i = xVr(r);
  if ("errMsg" in i) return { reason: i.errMsg };
  let o = i.key.split("/"),
    s = y(i.key);
  if (s !== void 0) return { reason: s };
  let d = E(),
    u = d === "windows" || d === "wsl",
    a,
    f = !1;
  try {
    if (n === void 0 || n === "") {
      let { url: l } = e,
        c = typeof l === "string" ? Yn(l) : null,
        w = c !== null ? FSe(c.slug) : null;
      (f = w !== null), (a = w ?? fe());
    } else a = Dt(n);
  } catch {
    return { reason: "out_dir cannot be resolved to a local directory" };
  }
  if (!t && d === "windows" && a.split(g).some((l) => l !== "" && /[. ]$/.test(l)))
    return {
      reason: `${n === void 0 || n === "" ? "the default save directory" : `out_dir ${Xc(n)}`} has a name ending in a dot or space, which Windows would save under a different name`,
    };
  if (!t && u && n !== void 0 && n.split(/[\\/]/).some((l) => /~\d/.test(l)))
    return {
      reason: `out_dir ${Xc(n)} names a directory by a NAME~1 short-name alias, which a Windows filesystem resolves to a differently named directory`,
    };
  return { dest: m(a, ...o), base: a, ...(f && { defaultDir: !0 }) };
}
var D = new WeakMap();
function JZe(e, t = {}) {
  let r = e,
    { paths: n, url: i, out_dir: o } = r,
    s = typeof n === "object" && n !== null ? n : void 0,
    d = [
      typeof i === "string" ? i : "",
      typeof o === "string" ? o : "",
      t.outDirJudged === !0 ? "judged" : "",
      fe(),
      (RL() ? $A() : null) ?? "",
    ].join("\x00"),
    u = s === void 0 ? void 0 : D.get(s);
  if (u !== void 0 && u.key === d) return u.value;
  let a = A(e, t);
  if (s !== void 0) D.set(s, { key: d, value: a });
  return a;
}
function A(e, t) {
  let { paths: r } = DDe(e);
  if (r === void 0 || r.length === 0)
    return { reason: "read_file requires `path`, or `paths` naming at least one published path" };
  if (r.length > ize)
    return { reason: `\`paths\` names ${r.length} paths; at most ${ize} can be read in one call` };
  let n = { ...e };
  delete n.paths;
  let i,
    o = [],
    s = new Map();
  for (let d of r) {
    let u = W9(d);
    if ("errMsg" in u) return { reason: u.errMsg };
    let a = P4e({ ...n, path: d }, t);
    if ("reason" in a) return a;
    let f = u.key,
      l = os(v(a.dest).normalize("NFC").toUpperCase().toLowerCase()),
      c = s.get(l);
    if (c !== void 0)
      return {
        reason:
          c === f
            ? `\`paths\` names ${Xc(d)} more than once`
            : `\`paths\` names ${Xc(c)} and ${Xc(d)}, which could save to the same file on a case-insensitive volume; read one of them on its own`,
      };
    s.set(l, f),
      (i ??= { base: a.base, ...(a.defaultDir && { defaultDir: a.defaultDir }) }),
      o.push({ path: f, dest: a.dest });
  }
  return { ...i, files: o };
}
var Kks = "artifact-files",
  k = ["claude-0", "a", "00000000-0000-0000-0000-000000000000", J8e];
function w0i(e) {
  let [t, r, n] = e.toLowerCase().split(g).slice(-3);
  return n === J8e && VNe(t, r) ? m(e, ...k, Kks) : m(e, Kks);
}
function FSe(e) {
  let t = RL() ? $A() : null;
  return t === null ? null : m(w0i(t), e);
}
function $Se(e) {
  return e.length > 0 && e.every((t) => t.length > 0 && t.every((r) => _Q(r)));
}
function Rqt(e) {
  let t = RL() ? $A() : null;
  return t !== null && os(v(e)).startsWith(os(t) + g);
}
async function kmt(e, t, r, n = {}) {
  let i = e.heldDirectory !== void 0 && iP !== 0 ? p.O_WRONLY | p.O_CREAT | p.O_EXCL | iP : "wx";
  await R(t, r, { ...n, flag: i }).catch((o) => {
    throw b(o) === "ELOOP"
      ? new tm(
          `Nothing was saved in ${_(t)}: part of that path is now a link. Check where it leads, then try again.`,
        )
      : o;
  });
}
function iOt(e) {
  return b(e) !== "EEXIST" && !(e instanceof tm);
}
function g1e(e) {
  let t = e?.heldDirectory?.at;
  return t === void 0
    ? []
    : [
        async (r, n) => {
          await t.rename(h(r), h(n));
        },
        async (r) => {
          await t.unlink(h(r));
        },
      ];
}
class Lpe extends Error {
  partial;
  renameError;
  removedEarlier;
  constructor(e, t, r) {
    super("the staged file could not be moved into place");
    this.partial = e;
    this.renameError = t;
    this.removedEarlier = r;
    this.name = "PartialKeptError";
  }
}
async function xqt(e, t, r, n = P) {
  let i = !0;
  try {
    await Pa(e, t, r);
    return;
  } catch (o) {
    let s = b(o);
    if (s === void 0 || !gU.has(s)) throw o;
    await n(t).catch((d) => {
      if (b(d) !== "ENOENT") throw o;
      i = !1;
    });
  }
  try {
    await Pa(e, t, r);
  } catch (o) {
    throw new Lpe(e, o, i);
  }
}
export { DDe, P4e, JZe, Kks, w0i, FSe, $Se, Rqt, kmt, iOt, g1e, Lpe, xqt };
