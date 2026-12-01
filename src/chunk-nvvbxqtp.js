// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { b, q, dn, YD, cmi, ole, cho } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Jmo } from "/$bunfs/root/chunk-2k2hej3w.js";
import { Lw, wu, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, B, Pr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ut, t, y, di, gy, re, ACt, SGt } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ar, vGt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { RCt } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E, yGt } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Dt, wT } from "/$bunfs/root/chunk-h74qjyr6.js";
import { KAt, KZ, _fe } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ho, ETe, ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { fye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { o, T, ce, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { yan, lJe, fza, Frs, pza, mza, hza } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Zw } from "/$bunfs/root/chunk-dbp7h2th.js";
import { jb } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { o1 } from "/$bunfs/root/chunk-xs6bnakv.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Aon } from "/$bunfs/root/chunk-dkyakv15.js";
import { gPe, UVo, xZt, Ma, vl, OZt, ooo, Git, Z0 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { IL } from "/$bunfs/root/chunk-kbbmkpst.js";
import { RQ, c9e } from "/$bunfs/root/chunk-zrbddt86.js";
import { k4 } from "/$bunfs/root/chunk-w7t30t52.js";
import { xSt, vTn, ETn } from "/$bunfs/root/chunk-s10z1ywp.js";
import { lK } from "/$bunfs/root/chunk-zx1wm7kn.js";
import { q8n, p0r, nBs, vXi } from "/$bunfs/root/chunk-2ve8w7yg.js";
import { m8t } from "/$bunfs/root/chunk-65pdrrh1.js";
import { Q$o } from "/$bunfs/root/chunk-38hf6ar9.js";
import { wWr } from "/$bunfs/root/chunk-7snf7641.js";
import { L3r, iTa, Ven } from "/$bunfs/root/chunk-g094wmcq.js";
import { bUa } from "/$bunfs/root/chunk-3smsj43k.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { bM } from "/$bunfs/root/chunk-7j8074g4.js";
import { Rut, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { resolve as nn } from "path";
var V = (e) => Lw(e.replace(/^\/{2,}/, "/")) || (E() === "windows" && Oa(e));
import { isAbsolute as en } from "path";
var zot = 1000;
var Be = 50;
var We = 40;
var Qt = 32;
import { dirname as Zt, parse as $e } from "path";
async function fe(e, n) {
  return e.unresolved &&
    e.reason === "unexamined" &&
    wu(e.requested) &&
    Zt(e.stoppedAt) === $e(e.stoppedAt).root
    ? gn(
        re()
          .lstat($e(e.stoppedAt).root)
          .then(
            () => !0,
            (d) => !dn(d),
          ),
        n,
        () => Error("cut short"),
      ).catch(() => !0)
    : e.unresolved;
}
import { dirname as Vt, join as Ce } from "path";
async function Ge(e, n) {
  let r = await gy(e, n);
  return (await fe(r, n)) ? void 0 : r.unresolved ? e : r.landing;
}
var de = (e, n) => gn(e, n, () => Error("cut short"));
async function te(e) {
  try {
    return (await re().lstat(e)).isSymbolicLink();
  } catch (n) {
    if (
      !(
        !dn(n) &&
        (await re()
          .openDirNoFollow(e)
          .then(
            () => !0,
            () => !1,
          ))
      )
    )
      throw n;
    return !1;
  }
}
var Ae = (e) => e.split("/").filter((n) => n !== "" && n !== ".");
async function K$o(e, n) {
  if (E() === "windows") return Ge(e, n);
  let r = Ae(e),
    d = "/",
    l = 0;
  try {
    while (r.length > 0 && l <= We) {
      n.throwIfAborted();
      let [p = "", ...g] = r,
        h = p === "..",
        S = h ? Vt(d) : Ce(d, p);
      if (V(S)) return g.includes("..") ? void 0 : Ce(S, ...g);
      let P = !h && (await de(te(S), n)),
        w = P
          ? await de(re().readlink(S), n).catch(() => {
              return;
            })
          : "";
      if (w === void 0) return;
      let R = w.startsWith("/");
      (r = [...Ae(w), ...g]), (l += P ? 1 : 0), (d = R ? "/" : P ? d : S);
    }
    return l > We ? void 0 : d;
  } catch (p) {
    let [, ...g] = r;
    return dn(p) && !g.includes("..") ? Ce(d, ...r) : void 0;
  }
}
async function bEn(e, n) {
  let r = en(e) ? e : Dt(e),
    d = new Set([r]);
  for (let l of d) {
    let p = await gy(l, n);
    if (n.aborted || (await fe(p, n))) return;
    p.spellings.forEach((P) => d.add(P)), d.add(p.unresolved ? l : p.landing);
    let h = l === r && d.size > 1 && E() !== "windows" ? await K$o(r, n) : l;
    if (h === void 0 || d.size > Qt) return;
    d.add(h);
  }
  return Array.from(d);
}
async function ze(e, n, r) {
  let d = await bEn(e, r);
  return d?.length === n.length && d.every((l, p) => l === n[p]);
}
var Je = async (e, n, r) => (await K$o(e, r)) === nn(e) && ze(e, n, r);
import { constants as ve } from "fs";
import { open as rn } from "fs/promises";
async function ke(e, n) {
  let r = !V(e);
  if (r && (await te(e).catch(() => !0))) return;
  let l = await n(e);
  return r && (await te(e).catch(() => !0)) ? void 0 : l;
}
function Ke(e) {
  if (!["ELOOP", "ENOTDIR"].includes(b(e) ?? "")) throw e;
  return;
}
async function Ye(e, n, r) {
  if (!["linux", "wsl"].includes(E())) return ke(e, r);
  await using l = await rn(e, ve.O_RDONLY | ve.O_DIRECTORY | ve.O_NOFOLLOW | Ho).catch(Ke);
  if (l === void 0) return;
  let g = `/proc/self/fd/${l.fd}`,
    h = await KAt(l.fd).catch(() => null),
    S = h === void 0,
    P = typeof h === "string" && n.includes(h);
  return S ? ke(e, r) : P ? await r(g) : void 0;
}
var Xe = (e) =>
  function (r) {
    if (!e.aborted) throw r;
    return;
  };
async function O2l(e, n, r) {
  let d = AbortSignal.timeout(zot),
    l = await K$o(e, d);
  if (!(l !== void 0 && n.includes(l))) return;
  let g = await de(Ye(l, n, r), d).catch(Xe(d));
  return (await ze(e, n, d)) ? g : void 0;
}
async function qWs(e, n, r) {
  let d = E() === "macos";
  return _fe(wT(e), n, r, d ? await KZ(n) : void 0, "refused");
}
var YWs = (e, n, r) =>
  async function (l) {
    let p = await qWs(e, n, r).catch(() => {
      return;
    });
    if (p === void 0) return;
    try {
      let h = await p.handle.stat({ bigint: !0 }),
        S = h.isFile() ? await l(p, h) : void 0;
      return (Ni(h.ino) ? await Je(e, n, r) : wWr(h, await re().statBigint(p.canonicalPath)))
        ? S
        : void 0;
    } catch {
      return;
    } finally {
      await p.close().catch(() => {});
    }
  };
import { randomUUID as sn } from "crypto";
async function XWs(e, n, r) {
  let d = `attached-read-${sn()}`,
    l = wT(e),
    p = E() === "macos",
    g = p ? await KZ(n) : null;
  if ((r.session.writePermissionStash.stash(d, l, n, "read"), p))
    r.session.writePermissionStash.stashIdentity(d, l, g);
  return { ...r, toolUseId: d };
}
var JWs = (e, n) => e.some((r) => vl(r, n, "read", "deny", { isDirectory: !0 }) !== null);
var F$r = (e, n) => e.some((r) => OZt(r, n, "read") !== null) || Z0(e.at(0) ?? "", n, e);
import { setImmediate as ln } from "timers/promises";
function Bna() {
  let e = 0,
    n = Promise.resolve(),
    r = [];
  return async function () {
    if (e > 0 && e % Be === 0) (n = Promise.all([n, ...r]).then(() => ln())), (r = []);
    e += 1;
    let p = Promise.withResolvers();
    return ((r = [...r, p.promise]), await n, p.resolve);
  };
}
function jna(e) {
  let { isCaretCell: n, tintBeneath: r, start: d, end: l } = e;
  if (n !== !0) return [e];
  return r === void 0 ? [] : [{ ...r, start: d, end: l, shimmerColor: void 0 }];
}
var lj = Object.freeze([]);
var Wna = (e, n) => e.spans.reduce((r, d) => r - Math.max(0, Math.min(n, d.end) - d.start), n);
function QWs(e, n, r) {
  let d = e === void 0 ? { ...r, color: void 0, priority: 0 } : { ...e, ...r };
  if (n === void 0) return d;
  let l = m8t(n.color),
    p = m8t(n.backgroundColor);
  return {
    ...d,
    tintBeneath: d,
    ...(l !== void 0 && { color: l, shimmerColor: void 0 }),
    ...(p !== void 0 && { backgroundColor: p }),
    ...(n.dimColor !== void 0 && { dimColor: n.dimColor }),
    ...(n.bold !== void 0 && { bold: n.bold }),
    ...(n.italic !== void 0 && { italic: n.italic }),
    ...(n.underline !== void 0 && { underline: n.underline }),
    ...(n.strikethrough !== void 0 && { strikethrough: n.strikethrough }),
  };
}
function kEn(e, n, r) {
  return r === void 0 || r.start === r.end || r.end <= e.start || r.start >= e.end
    ? [e]
    : [
        ...(r.start > e.start ? [{ ...e, end: r.start }] : []),
        {
          ...e,
          start: Math.max(e.start, r.start),
          end: Math.min(e.end, r.end),
          isCaretCell: !0,
          tintBeneath: n,
        },
        ...(r.end < e.end ? [{ ...e, start: r.end }] : []),
      ];
}
function Gna(e, n, r) {
  let d = ar(n)
      .split(`
`)
      .map((g) => g.length),
    l = [],
    p = 0;
  for (let [g, h] of r.entries()) {
    let S = d[g] ?? 0;
    l.push({ textStart: h, renderedStart: p, length: S }), (p += S + 1);
  }
  return e
    .map((g) => ({ ...g, start: qe(l, g.start, !1), end: qe(l, g.end, !0) }))
    .filter((g) => g.end > g.start);
}
function qe(e, n, r) {
  let d = 0,
    l = e.length;
  while (d < l) {
    let g = (d + l) >>> 1,
      h = L(e, g).textStart;
    if (r ? h < n : h <= n) d = g + 1;
    else l = g;
  }
  let p = e[d - 1];
  return p ? p.renderedStart + Math.min(n - p.textStart, p.length) : 0;
}
function zna(e, n) {
  if (n.length === 0) return [{ text: e, start: 0 }];
  return new Ze(e).segment($$r(n));
}
function $$r(e) {
  let n = [...e].sort((l, p) => {
      if (l.start !== p.start) return l.start - p.start;
      return p.priority - l.priority;
    }),
    r = [],
    d = -1 / 0;
  for (let l of n) {
    if (l.start === l.end) continue;
    if (l.start >= d) r.push(l), (d = Math.max(d, l.end));
  }
  return r;
}
class Ze {
  text;
  tokens;
  visiblePos = 0;
  stringPos = 0;
  tokenIdx = 0;
  charIdx = 0;
  codes = [];
  constructor(e) {
    this.text = e;
    this.tokens = vXi(e);
  }
  segment(e) {
    let n = [];
    for (let d of e) {
      let l = this.segmentTo(d.start);
      if (l) n.push(l);
      let p = this.segmentTo(d.end);
      if (p) (p.highlight = d), n.push(p);
    }
    let r = this.segmentTo(1 / 0);
    if (r) n.push(r);
    return n;
  }
  segmentTo(e) {
    if (this.tokenIdx >= this.tokens.length || e <= this.visiblePos) return null;
    let n = this.visiblePos;
    while (this.tokenIdx < this.tokens.length) {
      let S = L(this.tokens, this.tokenIdx);
      if (S.type !== "ansi") break;
      this.codes.push(S), (this.stringPos += this.sourceLength(S)), this.tokenIdx++;
    }
    let r = this.stringPos,
      d = [...this.codes];
    while (this.visiblePos < e && this.tokenIdx < this.tokens.length) {
      let S = L(this.tokens, this.tokenIdx);
      if (S.type === "ansi")
        this.codes.push(S), (this.stringPos += this.sourceLength(S)), this.tokenIdx++;
      else {
        let P = e - this.visiblePos,
          w = S.value.length - this.charIdx,
          A = Math.min(P, w);
        if (
          ((this.stringPos += A),
          (this.visiblePos += A),
          (this.charIdx += A),
          this.charIdx >= S.value.length)
        )
          this.tokenIdx++, (this.charIdx = 0);
      }
    }
    if (this.stringPos === r) return null;
    let l = Qe(d),
      p = Qe(this.codes);
    this.codes = p;
    let g = q8n(l),
      h = q8n(nBs(p));
    return { text: g + this.text.substring(r, this.stringPos) + h, start: n };
  }
  sourceLength({ code: e }) {
    let n = this.text.charCodeAt(this.stringPos);
    return n === 27 || n === 155 ? e.length : e.length - 2;
  }
}
function Qe(e) {
  return p0r(e).filter((n) => n.code !== n.endCode);
}
function Kot(e, n) {
  let r = e.length === 0,
    d = e.map((l) => ({ ...l, start: l.start + n, end: l.end + n }));
  return r ? lj : d;
}
var R9t = (e, n, r) =>
  e.spans
    .filter((d) => (r === "after" ? d.run.start <= n : d.run.start < n))
    .reduce((d, l) => d + l.end - l.start, n);
var Kna = (e, n) =>
  $$r(e).flatMap((r) => {
    let d = R9t(n, r.start, "after"),
      l = R9t(n, r.end, "before"),
      p = [
        d,
        ...n.spans.filter((g) => g.start >= d && g.end <= l).flatMap((g) => [g.start, g.end]),
        l,
      ];
    return p.flatMap((g, h) => {
      let S = p[h + 1] ?? g;
      return h % 2 === 0 && S > g ? [{ ...r, start: g, end: S }] : [];
    });
  });
function V$o(e, n) {
  let r = 0,
    d = n.map((l) => {
      let p = l.start + r;
      return ((r += (l.virtualText ?? "").length), { start: p, end: l.start + r, run: l });
    });
  return {
    draft: e,
    text:
      n.map((l, p) => e.slice(n[p - 1]?.start ?? 0, l.start) + (l.virtualText ?? "")).join("") +
      e.slice(n.at(-1)?.start ?? 0),
    spans: d,
  };
}
var Vna = (e, n) =>
  e.spans.flatMap((r) => kEn(QWs(void 0, r.run, { start: r.start, end: r.end }), void 0, n));
var CG = ["exit", "quit", ":q", ":q!", ":wq", ":wq!"];
import { join as Tt } from "path";
function D2l(e, { matched: n, sentByPerson: r, takenUnknown: d = !1, candidates: l }) {
  return;
}
import { createHash as Ve } from "crypto";
import { constants as et } from "fs";
import { open as nt, stat as Tn } from "fs/promises";
function Got(e) {
  return { [Symbol.asyncDispose]: () => e.close().catch(() => {}) };
}
var T9t = { stale: 1e4, retries: { retries: 3, minTimeout: 50 } };
function Hna(e) {
  return e.split("\r").flatMap((n) => {
    if (!/[\u2028\u2029]/.test(n)) return [n];
    try {
      return (JSON.parse(n), [n]);
    } catch {
      return n.split(/[\u2028\u2029]/);
    }
  });
}
async function* Nna(e) {
  for await (let n of Q$o(e)) yield* Hna(n);
}
async function Fna(e, n, r, { fileMode: d = "default", beforeWrite: l } = {}) {
  let p = [],
    g = 0;
  try {
    let S = await nt(e, "r");
    await using P = Got(S);
    for await (let w of Nna(S))
      if (n(w)) g++;
      else if (r === "filter") p.push(w);
  } catch (S) {
    if (q(S)) return 0;
    throw S;
  }
  if (r !== "filter" || g === 0) return g;
  l?.();
  let h = d === "preserve" ? (await Tn(e)).mode & 511 : void 0;
  return (
    await ox(
      e,
      p.length
        ? `${p.join(`
`)}
`
        : "",
      { exactMode: h },
    ),
    g
  );
}
class tXn extends Error {}
var tt = 4194304;
async function $na(
  e,
  n,
  { start: r, end: d, tail: l, expect: p, verifiedHead: g, residueBytes: h = 0 },
) {
  let S = [],
    P = 0,
    w = (O) => {
      let U = O.endsWith("\r") ? O.slice(0, -1) : O;
      if (n(U)) P++;
      else S.push(U);
    },
    A = !0,
    R = !1,
    v = (O) => {
      A = !1;
      let U = O.toString("utf8"),
        J = U.endsWith("\r") ? U.slice(0, -1) : U;
      if (h <= 0 || O.length <= h || !n(J)) {
        w(U);
        return;
      }
      (R = !0), w(O.subarray(0, h).toString("utf8")), w(O.subarray(h).toString("utf8"));
    },
    _ = 0,
    k = Buffer.alloc(0),
    N = Ve("sha256"),
    H;
  try {
    H = await nt(e, et.O_RDONLY | et.O_NOFOLLOW | ETe);
  } catch (O) {
    let U = b(O);
    if (U === "ELOOP" || U === "ENXIO")
      throw new tXn("history.jsonl is not a regular file at open");
    throw O;
  }
  try {
    let O = await H.stat();
    if (
      !O.isFile() ||
      (p !== void 0 && ((p.ino !== 0 && O.ino !== p.ino) || O.birthtimeMs !== p.birthtimeMs))
    )
      throw new tXn("history.jsonl changed between its screen and the scan");
    if (g !== void 0) {
      let J = Ve("sha256"),
        M = 0;
      while (M < g.bytes) {
        let z = Buffer.alloc(Math.min(tt, g.bytes - M)),
          { bytesRead: Y } = await H.read(z, 0, z.length, M);
        if (Y === 0) break;
        J.update(z.subarray(0, Y)), (M += Y);
      }
      if (M !== g.bytes || J.digest("hex") !== g.digest)
        throw new tXn("history.jsonl was rewritten under the head an earlier scan judged");
    }
    let U = Math.max(0, d - r);
    while (_ < U) {
      let J = Buffer.alloc(Math.min(tt, U - _)),
        M = 0;
      while (M < J.length) {
        let { bytesRead: ee } = await H.read(J, M, J.length - M, r + _ + M);
        if (ee === 0) break;
        M += ee;
      }
      if (M === 0) break;
      _ += M;
      let z = k.length ? Buffer.concat([k, J.subarray(0, M)]) : J.subarray(0, M),
        Y = z.lastIndexOf(10);
      if (Y === -1) {
        k = z;
        continue;
      }
      N.update(z.subarray(0, Y + 1));
      let Me = 0;
      if (A) {
        let ee = z.indexOf(10);
        v(z.subarray(0, ee)), (Me = ee + 1);
      }
      let Ue = z.toString("utf8", Me, Y + 1).split(`
`);
      Ue.pop();
      for (let ee of Ue) w(ee);
      k = z.subarray(Y + 1);
    }
  } finally {
    await H.close();
  }
  let Z = k.length === 0,
    D = _ - k.length;
  if (l === "judge" && k.length > 0) {
    if ((N.update(k), A)) v(k);
    else w(k.toString("utf8"));
    D = _;
  }
  return { kept: S, dropped: P, consumed: r + D, digest: N.digest("hex"), terminated: Z, split: R };
}
var wn = /[\p{L}\p{N}_@#./\\]/u;
function _e(e, n, r, d, l, p, g) {
  if (!p) {
    let S = n - 1;
    while (S >= d && mza.test(e[S]))
      S = S <= g.openersTo && S >= g.openersFrom ? g.openersFrom - 1 : S - 1;
    if (n - 1 >= d && S < n - 1) (g.openersFrom = Math.max(S + 1, d)), (g.openersTo = n - 1);
    if (S >= d && wn.test(e[S])) return !1;
  }
  let h = r;
  while (h < l && hza.test(e[h])) h = h >= g.closersFrom && h < g.closersTo ? g.closersTo : h + 1;
  if (((h = Math.min(h, l)), h > r)) (g.closersFrom = r), (g.closersTo = h);
  return h >= l || /\s/.test(e[h]);
}
function rt() {
  return { openersFrom: 0, openersTo: -1, closersFrom: 0, closersTo: 0 };
}
function nXn(e, n, r = Ven(e)) {
  let d = He(e, n, r, !0, "anyCopy");
  return me([
    ...d.spans,
    ...He(e, n, r, !1, "anyCopy").spans,
    ...(d.skipped ? He(e, n, r, !0, "standingCopy").spans : []),
  ]);
}
function He(e, n, r, d, l) {
  let p = [],
    g = [],
    h = !1,
    S = C(n)
      .filter((P) => P !== "")
      .sort((P, w) => w.length - P.length);
  for (let P of S) {
    let w = r(P),
      A = [],
      R = [],
      v = rt(),
      _ = 0,
      k = 0,
      N = p[0]?.from ?? e.length,
      H = 0,
      Z = 0;
    for (;;) {
      let D = w(H);
      if (D === -1) break;
      let O = D + P.length;
      if (O > N || D < k) {
        while (_ < p.length && D >= L(p, _).from) (k = L(p, _).to), _++;
        if (((N = p[_]?.from ?? e.length), O <= k)) {
          H = k - P.length + 1;
          continue;
        }
        let U = D >= k && O <= N,
          J = !1;
        if (!U && _e(e, D, O, k, N, D === Z, v)) {
          let M = D < k ? w(k) : -1,
            z = M !== -1 && M < Math.min(O, N);
          if (z && l === "standingCopy") {
            let Y = k;
            while (Y < M && /\s/.test(e[Y])) Y++;
            z = Y === M && _e(e, M, M + P.length, k, N, M === k, rt());
          }
          if (z) h = !0;
          else R.push({ from: D, to: O }), (J = !0);
        }
        if (D >= k && O > N) (k = L(p, _).to), _++, (N = p[_]?.from ?? e.length), (H = O);
        else H = Math.max(D, k);
        Z = d && J ? Math.max(O, k) : k;
        continue;
      }
      if (_e(e, D, O, k, N, D === Z, v)) A.push({ from: D, to: O }), (Z = O);
      H = O;
    }
    if (d) {
      if (A.length > 0 || R.length > 0) p = me([...p, ...A, ...R]);
      continue;
    }
    if (A.length > 0) p = [...p, ...A].sort((D, O) => D.from - O.from);
    if (R.length > 0) g = me([...g, ...R]);
  }
  return { spans: g.length === 0 ? p : me([...p, ...g]), skipped: h };
}
function me(e) {
  let n = [];
  for (let r of e.sort((d, l) => d.from - l.from)) {
    let d = n.at(-1);
    if (d !== void 0 && r.from < d.to) d.to = Math.max(d.to, r.to);
    else n.push({ ...r });
  }
  return n;
}
function qna(e) {
  let n = [];
  for (let r of [...e].sort((d, l) => d.from - l.from)) {
    let d = n.at(-1);
    if (d !== void 0 && r.from <= d.to) d.to = Math.max(d.to, r.to);
    else n.push({ ...r });
  }
  return n;
}
function Rn(e, n) {
  let r = iTa(n);
  if (r.at(-1) === 0) return;
  let d = [];
  for (let l = 0, p = 0; l < e.length; l++) {
    while (p > 0 && e[l] !== n[p]) p = r[p - 1];
    if (e[l] === n[p]) p++;
    if (p === n.length) {
      let g = l + 1 - n.length,
        h = d.at(-1);
      if (h !== void 0 && g <= h.to) h.to = l + 1;
      else d.push({ from: g, to: l + 1 });
      p = r[p - 1];
    }
  }
  return d;
}
function L2l(e, n, r = Ven(e)) {
  let d = [],
    l;
  for (let p of C(n)) {
    if (p === "") continue;
    let g = r(p),
      h = p.includes("<") && g(0) !== -1 ? Rn((l ??= L3r(e)), L3r(p)) : void 0;
    if (h !== void 0) {
      for (let S of h) d.push(S);
      continue;
    }
    for (let S = g(0); S !== -1; S = g(S + p.length)) d.push({ from: S, to: S + p.length });
  }
  return qna(d);
}
function En(e) {
  let n = [];
  for (let [r, d] of [
    [lJe, !0],
    [Frs, !1],
  ])
    for (let l = e.indexOf(r); l !== -1; l = e.indexOf(r, l + 1)) {
      let p = l + r.length,
        g = e.slice(p, p + yan),
        h = p + yan;
      if (!pza(g)) continue;
      if (d) {
        if (e.startsWith(fza, h)) n.push({ at: l, end: h + fza.length, id: g, opens: d });
      } else if (
        e.startsWith('">', h) &&
        (l === 0 ||
          e[l - 1] ===
            `
`)
      )
        n.push({ at: l, end: h + 2, id: g, opens: d });
    }
  return n.sort((r, d) => r.at - d.at);
}
function H2l(e, n = [], r = []) {
  let d = En(e),
    l = (S) =>
      r.some(
        (P) =>
          P !== "" && e.slice(Math.max(0, S.at - P.length + 1), S.end + P.length - 1).includes(P),
      ),
    p = Array(d.length + 1).fill(d.length);
  for (let S = d.length - 1; S >= 0; S--) {
    let P = L(d, S);
    p[S] = Cn(n, P.at, P.end) === -1 && !l(P) ? S : p[S + 1];
  }
  let g = new Map();
  d.forEach((S, P) => {
    if (!S.opens) {
      let w = g.get(S.id);
      if (w === void 0) g.set(S.id, [P]);
      else w.push(P);
    }
  });
  let h = [];
  return (
    d.forEach((S, P) => {
      if (!S.opens) return;
      let w = g.get(S.id) ?? [],
        A = p[P + 1],
        R = 0,
        v = w.length;
      while (R < v) {
        let N = (R + v) >> 1;
        if (w[N] <= A) R = N + 1;
        else v = N;
      }
      let _ = w[R - 1];
      if (_ === void 0 || _ <= P || L(d, _).at < S.end) return;
      let k = d[_];
      h.push({
        from: S.at,
        to:
          e[k.end] ===
          `
`
            ? k.end + 1
            : k.end,
        bodyFrom: S.end,
        bodyTo: Math.max(S.end, k.at - 1),
      });
    }),
    h
  );
}
function Cn(e, n, r) {
  let d = 0,
    l = e.length;
  while (d < l) {
    let p = (d + l) >> 1;
    if (L(e, p).to <= n) d = p + 1;
    else l = p;
  }
  return d < e.length && L(e, d).from < r ? d : -1;
}
function N2l(e, n) {
  let r = [...n, ...e.map((l) => ({ ...l, bodyFrom: l.from, bodyTo: l.to }))].sort(
      (l, p) => l.from - p.from || p.to - l.to,
    ),
    d = [];
  for (let l of r) {
    let p = d.at(-1);
    if (p !== void 0 && l.from < p.to) {
      if (l.to > p.to) (p.to = l.to), (p.bodyTo = l.bodyTo);
    } else d.push({ ...l });
  }
  return d;
}
function F2l(e, n, r, d) {
  let l = [],
    p = 0,
    g = !0,
    h = (A) => {
      if (A === "") return;
      l.push(A), (g = !1);
      let R = 0;
      while (
        R < A.length &&
        A[A.length - 1 - R] ===
          `
`
      )
        R++;
      p = R === A.length ? p + R : R;
    },
    S = 0,
    P = !1,
    w = (A) => {
      let R = d(e.slice(S, A));
      if (R !== "")
        h(
          (P
            ? `
`
            : "") + R,
        );
    };
  for (let A of n) {
    let R = A.from;
    while (
      R > S &&
      e[R - 1] ===
        `
`
    )
      R--;
    w(R);
    let v = r(e.slice(A.bodyFrom, A.bodyTo));
    h(
      g || p === 0
        ? `

`
        : p === 1
          ? `
`
          : "",
    ),
      h(`${v.opener}${v.body}
${v.closer}`),
      (S = A.to);
    while (
      e[S] ===
      `
`
    )
      S++;
    P = !0;
  }
  return (w(e.length), l.join(""));
}
var x9t = (e) =>
  e.promptSubmitted === void 0 && (e.screeningPending === !0 || e.screeningOwed === !0);
var oXn = (e, n) => (n === e ? void 0 : n);
function it(e, n, r) {
  let { screened: d, unanswered: l } = r,
    p = e.historyEntry,
    g = d?.dropped === !0 || (l === "skipped" && d === void 0 && x9t(e));
  if (p === void 0 || g) return;
  let h = d === void 0 ? oXn(e.value, e.promptSubmitted?.text) : d.rewritten;
  return h === void 0 ? p : n(p, h);
}
import { createHash as kn } from "crypto";
import { join as le } from "path";
var at = "paste-cache",
  st = 1e7;
class dt {
  inFlight = new Map();
  retainedFailed = new Map();
  retainedFailedChars = 0;
  retainedCap = st;
  markInFlight(e, n) {
    this.inFlight.set(e, n);
  }
  settle(e) {
    this.inFlight.delete(e);
    let n = this.retainedFailed.get(e);
    if (n !== void 0) (this.retainedFailedChars -= n.length), this.retainedFailed.delete(e);
  }
  retainFailed(e, n) {
    this.inFlight.delete(e);
    let r = this.retainedFailed.get(e);
    if (r !== void 0) (this.retainedFailedChars -= r.length), this.retainedFailed.delete(e);
    if (n.length > this.retainedCap) return;
    this.retainedFailed.set(e, n), (this.retainedFailedChars += n.length);
    while (this.retainedFailedChars > this.retainedCap) {
      let d = RCt(this.retainedFailed.keys());
      (this.retainedFailedChars -= na(this.retainedFailed, d).length),
        this.retainedFailed.delete(d);
    }
  }
  get(e) {
    return this.inFlight.get(e) ?? this.retainedFailed.get(e);
  }
  clear() {
    this.inFlight.clear(),
      this.retainedFailed.clear(),
      (this.retainedFailedChars = 0),
      (this.retainedCap = st);
  }
}
var vn = new W(() => new dt());
function lt() {
  return vn.of(F().host);
}
function ge() {
  return le(ot(), at);
}
function ft(e) {
  return kn("sha256").update(e).digest("hex").slice(0, 16);
}
var _n = /^[0-9a-f]{16}$/;
function Ne(e) {
  if (!_n.test(e)) throw Error("invalid paste-content hash");
}
function Ie(e) {
  return (Ne(e), le(ge(), `${e}.txt`));
}
function pt(e) {
  return (Ne(e), ut.paste(e));
}
function ct(e, n, r) {
  let d = lt();
  return (d.markInFlight(e, n), Ln(e, n, r, d));
}
async function Ln(e, n, r, d) {
  try {
    if (fye(r)) {
      Ne(e),
        d.retainFailed(e, n),
        o1("paste", le(at, `${e}.txt`)),
        a("paste_store", "diskless_skipped");
      return;
    }
    let l = !K(),
      p = Xn();
    if (l) await p.mkdir(ge());
    if (ae() && r) {
      let h = await r.write(pt(e), n, { publishDiscipline: "inPlace", mode: 384 });
      if (!h.ok)
        throw (
          t(`Paste write refused: ${bn(h.error)}`),
          Error("paste write refused by the storage backend")
        );
    } else await p.write(Ie(e), n, 384);
    d.settle(e);
    let g = l ? `to ${Ie(e)}` : "in the storage backend";
    t(`Stored paste ${e} ${g}`), c("paste_store");
  } catch (l) {
    d.retainFailed(e, n),
      t(`Failed to store paste: ${l}`),
      a("paste_store", "paste_store_write_failed");
  }
}
async function mt(e, n) {
  let r = lt().get(e);
  if (r !== void 0) return r;
  try {
    if (n) {
      let l = await n.read([pt(e)]);
      if (!l.ok) return (t(`Failed to retrieve paste ${e}: ${bn(l.error)}`), null);
      let p = l.value.items[0];
      return p.found ? Buffer.from(p.value).toString("utf8") : null;
    }
    let d = Ie(e);
    return await Xn().read(d);
  } catch (d) {
    if (!q(d)) t(`Failed to retrieve paste ${e}: ${d}`);
    return null;
  }
}
async function P2l(e, n) {
  if (n !== void 0) return On(n, e.getTime());
  let r = Xn(),
    d = ge(),
    l;
  try {
    l = await r.list(d);
  } catch {
    return;
  }
  let p = e.getTime();
  for (let g of l) {
    if (!g.endsWith(".txt") && !g.includes(".txt.tmp.")) continue;
    let h = le(d, g);
    try {
      if ((await r.stat(h)).mtimeMs < p) await r.delete(h), t(`Cleaned up old paste: ${h}`);
    } catch {}
  }
}
async function On(e, n) {
  let r = [];
  if (
    (
      await Tc(
        (l) => e.listEntries({ namespace: "paste" }, l !== void 0 ? { cursor: l } : void 0),
        (l) => {
          for (let p of l)
            if (
              p.kind === "key" &&
              p.key.namespace === "paste" &&
              p.mtimeMs !== void 0 &&
              p.mtimeMs < n
            )
              r.push(p.key);
        },
      )
    ).status !== "error"
  ) {
    for (let l of r) if ((await e.delete(l)).ok) t(`Cleaned up old paste: ${l.id}`);
  }
  await Hn(ge(), n);
}
async function Hn(e, n) {
  let r = Xn(),
    d;
  try {
    d = await r.list(e);
  } catch {
    return;
  }
  for (let l of d) {
    if (!l.includes(".txt.tmp.")) continue;
    let p = le(e, l);
    try {
      if ((await r.stat(p)).mtimeMs < n)
        await r.delete(p), t(`Cleaned up old paste staging file: ${p}`);
    } catch {}
  }
}
var gt = { "`": "`", '"': '"', "<": ">", "{": "}", "[": "]", "(": ")", "'": "'" };
function he(e, n) {
  if (!/ultra/i.test(e) || !new RegExp(n, "i").test(e)) return [];
  if (e.startsWith("/")) return [];
  let r = [],
    d = null,
    l = 0,
    p = (P) => !!P && /[\p{L}\p{N}_]/u.test(P);
  for (let P = 0; P < e.length; P++) {
    let w = e.charAt(P);
    if (d) {
      if (d === "[" && w === "[") {
        l = P;
        continue;
      }
      if (w !== gt[d]) continue;
      if (d === "'" && p(e[P + 1])) continue;
      r.push({ start: l, end: P + 1 }), (d = null);
    } else if (
      (w === "<" && P + 1 < e.length && /[a-zA-Z/]/.test(e.charAt(P + 1))) ||
      (w === "'" && !p(e[P - 1])) ||
      (w !== "<" && w !== "'" && w in gt)
    )
      (d = w), (l = P);
  }
  let g = [],
    h = new RegExp(`\\b${n}\\b`, "gi"),
    S = e.matchAll(h);
  for (let P of S) {
    if (P.index === void 0) continue;
    let w = P.index,
      A = w + P[0].length;
    if (r.some((_) => w >= _.start && w < _.end)) continue;
    let R = e[w - 1],
      v = e[A];
    if (R === "/" || R === "\\" || R === "-") continue;
    if (v === "/" || v === "\\" || v === "-" || v === "?") continue;
    if (v === "." && p(e[A + 1])) continue;
    g.push({ word: P[0], start: w, end: A });
  }
  return g;
}
function Fe(e) {
  return he(e, "ultraplan");
}
function Lna(e) {
  return he(e, "ultrareview");
}
function I0e(e) {
  return he(e, "ultrathink");
}
function wEn(e) {
  return he(e, "ultracode");
}
function x2l(e) {
  return wEn(e).length > 0;
}
function M0e(e) {
  return e.replace(/(ultra)(code|plan|review|think)/gi, "$1-$2");
}
function H$r(e) {
  let [n] = Fe(e);
  if (!n) return e;
  let r = e.slice(0, n.start),
    d = e.slice(n.end);
  if (!(r + d).trim()) return "";
  return ((r = r.replace(/\b(a)n(\s+)$/i, "$1$2")), r + n.word.slice(5) + d);
}
var ht = 100;
var In = 10,
  Nn = 1e7,
  Fn = 1024,
  Dn = f(() =>
    u({
      id: T(),
      type: j(["text", "image"]),
      content: o().optional(),
      contentHash: o().optional(),
      mediaType: o().optional(),
      filename: o().optional(),
    }),
  ),
  jn = f(() =>
    u({
      content: o().min(1),
      slashNameOnly: x(!0)
        .optional()
        .catch(void 0),
    }),
  );
function wte(e) {
  return (e.match(/\r\n|\r|\n/g) || []).length;
}
function D0e(e, n, r = "Pasted text") {
  if (n === 0) return `[${r} #${e}]`;
  return `[${r} #${e} +${n} lines]`;
}
function ghe(e) {
  return `[Image #${e}]`;
}
function mf(e) {
  if (!e || !e.includes(" #")) return [];
  return [...e.matchAll(vTn)]
    .map((r) => ({ id: parseInt(r[2] || "0"), match: r[0], index: r.index }))
    .filter((r) => r.id > 0);
}
function q$o(e) {
  return Number.isInteger(e) && e > 0 && e < 4294967296;
}
function Y$o(e, n) {
  let r = mf(e);
  if (r.length === 0) return e;
  let d = "",
    l = 0;
  for (let g of r)
    (d += e.slice(l, g.index) + g.match.replace(`#${g.id}`, "#_")), (l = g.index + g.match.length);
  d += e.slice(l);
  let p = r.map((g) => {
    let h = n?.[g.id];
    if (!h) return `literal:${g.id}`;
    if (h.unavailable) return "dead";
    return h.contentHash !== void 0 ? `hash:${h.contentHash}` : `inline:${h.content ?? ""}`;
  });
  return `${d}\x00${p.join("\x01")}`;
}
function i9(e, n, r, d) {
  return Et(Rt(e, mf(e), n, !1, r), d, r, VWe(n));
}
var Mn = /^[\p{M}\u1161-\u1175\u11A8-\u11C2\u{16D67}\u{16D68}]+/u;
function _0t(e) {
  let n = e.normalize("NFC"),
    r = n.replace(Mn, "").trimStart();
  return C([e, n, r]).filter((d) => d !== "");
}
var yt = /\p{M}/u;
function U$r(e, n) {
  let r = n.length;
  while (r > 0) {
    let g = n.charCodeAt(r - 1),
      h = r > 1 && g >= 56320 && g <= 57343 ? 2 : 1;
    if (!yt.test(n.slice(r - h, r))) break;
    r -= h;
  }
  if (r === n.length || r === 0) return !1;
  let d = n.slice(0, r),
    l = Array.from(n.slice(r));
  if (!e.includes(l.at(-1))) return !1;
  let p = new Int32Array(d.length);
  for (let g = 1, h = 0; g < d.length; g++) {
    while (h > 0 && d.charCodeAt(g) !== d.charCodeAt(h)) h = p[h - 1];
    if (d.charCodeAt(g) === d.charCodeAt(h)) h++;
    p[g] = h;
  }
  for (let g = 0, h = 0; g < e.length; g++) {
    while (h > 0 && e.charCodeAt(g) !== d.charCodeAt(h)) h = p[h - 1];
    if (e.charCodeAt(g) === d.charCodeAt(h)) h++;
    if (h < d.length) continue;
    h = p[h - 1];
    let S = 0;
    for (let P = g + 1; P < e.length; ) {
      let w = String.fromCodePoint(e.codePointAt(P));
      if (!yt.test(w)) break;
      if (w === l[S]) S++;
      P += w.length;
    }
    if (S === l.length) return !0;
  }
  return !1;
}
function VWe(e, n = !1) {
  let r = new Set();
  for (let d of Object.values(e))
    if (d.type === "text" && d.inline && d.content !== "" && (n || !d.slashNameOnly))
      for (let l of _0t(d.content)) r.add(l);
  return [...r].sort((d, l) => l.length - d.length);
}
function rXn(e, n, r = !1) {
  if (n === void 0) return [];
  let d = VWe(n, r);
  if (d.length === 0) return [];
  let l = [],
    p = (h, S) => {
      let P = e.slice(h, S),
        w = new Uint8Array(P.length);
      for (let A of d) {
        let R = -1,
          v = w.indexOf(0);
        while (v !== -1) {
          if (((R = P.indexOf(A, Math.max(R + 1, v - A.length + 1))), R === -1)) break;
          let _ = R + A.length;
          if (v < R) v = w.indexOf(0, R);
          while (v !== -1 && v < _) {
            let k = v + 1;
            while (k < _ && w[k] === 0) k++;
            l.push([h + v, h + k]), w.fill(1, v, k), (v = w.indexOf(0, k));
          }
        }
      }
    },
    g = 0;
  for (let h of mf(e)) {
    if (n[h.id] === void 0) continue;
    p(g, h.index), (g = h.index + h.match.length);
  }
  return (p(g, e.length), l.sort((h, S) => h[0] - S[0]));
}
function B$r(e, n) {
  if (n === void 0) return e;
  let r = "",
    d = 0;
  for (let l of mf(e)) {
    let p = n[l.id];
    if (p?.type === "text" && !p.inline && l.match.startsWith("[...Truncated text"))
      (r += e.slice(d, l.index) + p.content), (d = l.index + l.match.length);
  }
  return r + e.slice(d);
}
function ZWs(e, n) {
  let r = VWe(n ?? {}),
    d = Fe(lK(e));
  if (r.length === 0 || d.length === 0) return d;
  if (r.some((p) => /ultraplan/i.test(p) && !e.includes(p))) return [];
  let l = rXn(e, n);
  return d.filter((p) => !Un(p.start, p.end, l));
}
function X$o(e, n) {
  return ZWs(e, n).length > 0;
}
function Un(e, n, r) {
  return r.some(([d, l]) => e < l && n > d);
}
function wt(e) {
  return e.startsWith("[Pasted text") || e.startsWith(`[${xSt}`);
}
function j$r(e, n) {
  return mf(e).flatMap((r) => {
    let d = n[r.id];
    return d?.type === "text" && d.unavailable !== !0 && wt(r.match) ? [d.content] : [];
  });
}
function Rt(e, n, r, d, l) {
  let p = [],
    g = e.length;
  for (let h = n.length - 1; h >= 0; h--) {
    let S = n[h];
    p.unshift({ text: e.slice(S.index + S.match.length, g), typed: !0 }), (g = S.index);
    let P = r[S.id];
    if (P?.unavailable === !0) {
      if (!d || S.match.startsWith("[Image")) p.unshift({ text: S.match, typed: !0 });
      continue;
    }
    if (P?.type !== "text") {
      p.unshift({ text: S.match, typed: !0 });
      continue;
    }
    if (!wt(S.match) || !l) {
      p.unshift({ text: P.content, typed: !0 });
      continue;
    }
    p.unshift({ text: l(P.content), typed: !1 });
  }
  return (p.unshift({ text: e.slice(0, g), typed: !0 }), p);
}
function Et(e, n, r, d = []) {
  if (!n && !r) return e.map((P) => P.text).join("");
  let l = n ?? ((P) => P),
    p = [],
    g = "",
    h = () => {
      if (g === "") return;
      if (r && d.length > 0)
        p.push(...Bn(g, d, r).map((P) => (P.typed ? { text: l(P.text), typed: !0 } : P)));
      else p.push({ text: l(g), typed: !0 });
      g = "";
    };
  for (let P of e) {
    if (P.typed) {
      g += P.text;
      continue;
    }
    h(), p.push(P);
  }
  h();
  let S = "";
  for (let [P, w] of p.entries()) {
    S += w.text;
    let A = p[P + 1]?.text ?? "";
    if (
      !w.typed &&
      A !== "" &&
      !A.startsWith(`
`)
    )
      S += `
`;
  }
  return S;
}
function Bn(e, n, r) {
  let d = [],
    l = 0;
  for (let p of nXn(e, n)) {
    if (p.from > l) d.push({ text: e.slice(l, p.from), typed: !0 });
    d.push({ text: r(e.slice(p.from, p.to)), typed: !1 }), (l = p.to);
  }
  if (l < e.length || d.length === 0) d.push({ text: e.slice(l), typed: !0 });
  return d;
}
function Wn(e, n) {
  let { stripped: r, removed: d } = At(e, n);
  return { input: r, removed: d };
}
function At(e, n, r, d) {
  let l = mf(e),
    p = [],
    g = "",
    h = 0;
  for (let P of l)
    if (!P.match.startsWith("[Image") && n[P.id]?.unavailable === !0)
      (g += e.slice(h, P.index)),
        (h = P.index + P.match.length),
        p.push({
          id: P.id,
          label: P.match.startsWith("[...Truncated text") ? "Truncated text" : "Pasted text",
        });
  g = p.length === 0 ? e : g + e.slice(h);
  let S = Et(Rt(e, l, n, !0, r), d, r, VWe(n));
  return { stripped: g, expanded: S, removed: p };
}
function S0t(e, n, r, d) {
  return At(e, n, r, d);
}
function xt(e, n) {
  if (!n) return [];
  let r = new Set(mf(e).map((d) => d.id));
  return Object.entries(n).filter(
    (d) => d[1].type === "text" && !d[1].unavailable && r.has(Number(d[0])),
  );
}
function St({ display: e, pastedContents: n }) {
  let r = Object.values(n ?? {}).filter(({ type: l, inline: p }) => l === "text" && p);
  if (r.length === 0) return [];
  let d = e.normalize("NFD");
  return r.flatMap(({ content: l, slashNameOnly: p }) =>
    _0t(l).some((g) => {
      let h = g.normalize("NFD");
      return e.includes(g) || d.includes(h) || U$r(d, h);
    })
      ? [{ content: l, slashNameOnly: p }]
      : [],
  );
}
function eGs(e) {
  let n = Ct(e),
    r = n.join(", ");
  return n.length === 1
    ? `${r} is no longer available and was removed from the prompt`
    : `${r} are no longer available and were removed from the prompt`;
}
function $2l(e) {
  let n = Ct(e);
  return `Not sent: ${n.join(", ")} ${n.length === 1 ? "is" : "are"} no longer available. Put that text back in place of its placeholder and send again.`;
}
function Ct(e) {
  return C(e.map((n) => `${n.label} #${n.id}`));
}
var P9t = 1e5;
function J$o(e, n) {
  let r = null;
  for (let l of mf(e)) {
    let p = n[l.id];
    if (p?.type !== "text" || p.unavailable) continue;
    if (!r || l.id > r.id) r = l;
  }
  if (!r) return null;
  let d = n[r.id].content;
  if (d.length > P9t) return null;
  return {
    expanded: e.slice(0, r.index) + d + e.slice(r.index + r.match.length),
    id: r.id,
    cursorOffset: r.index + d.length,
  };
}
var $n = 200,
  Gn = 262144;
async function* zn(e, n) {
  let r,
    d = n;
  for (;;) {
    let l = await e.readRecords(ut.history(), {
      order: "backward",
      ...(r === void 0 ? { limit: $n } : { maxBytes: Gn, fromSeq: r }),
    });
    if (!l.ok) {
      if (l.error.code === "NotFound") return;
      throw Error("history readRecords failed", { cause: l.error });
    }
    for (let g of l.value.items) {
      if (((d -= g.data.byteLength), d < 0)) return;
      let h = Buffer.from(g.data.buffer, g.data.byteOffset, g.data.byteLength).toString("utf8"),
        S = h.endsWith(`
`)
          ? h.slice(0, -1)
          : h;
      if (S) yield S;
    }
    let p = l.value.nextSeq;
    if (p === void 0) return;
    if (r !== void 0 && p >= r)
      throw Error("history readRecords cursor failed to advance", {
        cause: { fromSeq: r, nextSeq: p },
      });
    r = p;
  }
}
function Jn(e, n = 1 / 0, r) {
  return e
    ? zn(e, n)
    : SGt(Tt(ot(), "history.jsonl"), void 0, { strict: !1, maxBytes: n, holdingAnyOf: r });
}
var Kn = f(() =>
  u({
    display: o(),
    pastedContents: Te(o(), ce())
      .catch({})
      .transform((e) =>
        Object.fromEntries(
          Object.entries(e).flatMap(([n, r]) => {
            let d = Dn().safeParse(r);
            if (d.success) return [[n, d.data]];
            return (
              t(`Dropping a malformed paste record from a history line (${kt(d.error)})`), []
            );
          }),
        ),
      ),
    inlinePastes: I(jn()).optional(),
    timestamp: T(),
    project: o(),
    sessionId: o()
      .optional()
      .catch(void 0),
  }),
);
function kt(e) {
  return e.issues.map((n) => `${n.path.join(".") || "value"}: ${n.message}`).join("; ");
}
function Yn(e) {
  try {
    let n = di(e);
    if (
      Oe(n) &&
      typeof n.display === "string" &&
      typeof n.timestamp === "number" &&
      Number.isFinite(n.timestamp) &&
      typeof n.project === "string" &&
      typeof n.sessionId === "string" &&
      Oe(n.pastedContents) &&
      Object.keys(n.pastedContents).length === 0 &&
      n.inlinePastes === void 0
    ) {
      let { display: d, timestamp: l, project: p, sessionId: g } = n;
      return {
        entry: { display: d, pastedContents: {}, timestamp: l, project: p, sessionId: g },
        droppedPasteRecords: !1,
      };
    }
    let r = Kn().safeParse(n);
    if (r.success) return { entry: r.data, droppedPasteRecords: qn(n, r.data) };
    return (t(`Skipping malformed history line (${kt(r.error)})`), { rejection: "shape_rejected" });
  } catch (n) {
    return (t(`Failed to parse history line: ${n}`), { rejection: "parse_failed" });
  }
}
function qn(e, n) {
  if (typeof e !== "object" || e === null || !("pastedContents" in e)) return !1;
  let r = e.pastedContents;
  if (r === null) return !1;
  if (typeof r !== "object" || Array.isArray(r)) return !0;
  return Object.keys(r).length > Object.keys(n.pastedContents).length;
}
function Qn({ pastedContents: e, inlinePastes: n = [] }) {
  return [...Object.values(e), ...n].reduce((r, d) => r + (d.content?.length ?? 0), 0);
}
var Zn = 32768,
  Vn = 4194304;
function tGs(e, n) {
  let r = Object.entries(n).filter(([, l]) => !l.inline);
  if (r.length === 0) return e;
  let d = {};
  for (let [l, p] of r) d[Number(l)] = p.type === "text" ? { ...p, content: ne(p.content, Zn) } : p;
  return i9(e, d);
}
var er = new RegExp(`.{1,128}(?:${Jmo}|[\\u1161-\\u11FF\\u{16D67}\\u{16D68}]){0,30}`, "gsu"),
  tr =
    /[^\x00-\u02ff\u038e-\u03a1\u03a3-\u0482\u048a-\u052f\u05d0-\u05ea\u0620-\u064a\u1e00-\u1eff\u2002-\u2064\u2190-\u22ff\u2460-\u27bf\u3000-\u3029\u3041-\u3096\u309b-\u30ff\u4e00-\u9fff\uac00-\ud7a3\ud83c-\ud83e\udc00-\udfff\ufe0f\uff01-\uff9f]/;
function Yna(e) {
  let n = vGt(e) || !tr.test(e) ? e : e.replace(er, (r) => r.normalize("NFC"));
  return n === e ? void 0 : n;
}
function nGs(e, n) {
  let r = e.toLowerCase();
  return r.includes(n) || (!vGt(n) && Yna(r)?.includes(n) === !0);
}
var oGs = ["session", "project", "everywhere"];
function bt(e) {
  let { prev: n, next: r, project: d, sessionId: l } = e;
  if (!n || n.display !== r.display) return !1;
  if (n.project !== d || n.sessionId !== l) return !1;
  return (
    !(Object.keys(n.pastedContents).length > 0) &&
    !r.hasPastes &&
    Pt(n.inlinePastes) === Pt(r.inlinePastes)
  );
}
function Pt(e = []) {
  return y(e.map((n) => [n.content, n.slashNameOnly ?? !1]).sort());
}
class vt {
  getSensitiveCommands = null;
  pendingEntries = [];
  isWriting = !1;
  currentFlushPromise = null;
  exitFlushHandle = null;
  lastAddedEntry = null;
  lastStoredEntry = null;
  lastAssignedTimestamp = 0;
  storedEntryGeneration = 0;
  scanStartedThisTick;
  lastAddWasDeduped = !1;
  skippedKeys = new Set();
  pendingPasteWrites = new Set();
  pendingPasteContents = new Map();
  inFlightFlushEntries = null;
  reportedLostPasteHashes = new Set();
  clearedDrafts = [];
  immediateFlush = bM((e) => this.flushEntriesToDisk(e));
  async *readLogEntries(e, n) {
    let r = this.pendingEntries.slice(),
      d = new Set(r.map((S) => `${S.timestamp}\x00${S.sessionId ?? ""}`));
    for (let S = r.length - 1; S >= 0; S--) yield r[S];
    let l = !1,
      p = !1,
      g = !1,
      h = !1;
    try {
      for await (let P of Jn(e, 1 / 0, n)) {
        let w = Yn(P);
        if (!w.entry) {
          if (w.rejection === "parse_failed") l = !0;
          else p = !0;
          continue;
        }
        if (w.droppedPasteRecords) g = !0;
        let A = w.entry;
        if (this.skippedKeys.size > 0 || d.size > 0) {
          let R = `${A.timestamp}\x00${A.sessionId ?? ""}`;
          if (this.skippedKeys.has(R) || d.has(R)) continue;
        }
        (h = !0), yield A;
      }
      let S = l
        ? "history_load_parse_failed"
        : p
          ? "history_load_shape_rejected"
          : g
            ? "history_load_paste_record_dropped"
            : void 0;
      if (S) a("history_load", S, { parse_failed: l, shape_rejected: p, paste_record_dropped: g });
      else c("history_load");
    } catch (S) {
      if (b(S) === "ENOENT") {
        c("history_load");
        return;
      }
      if (h || r.length > 0) a("history_load", "history_load_read_interrupted");
      else m("history_load", "history_load_read_failed");
      throw S;
    }
  }
  async *scanProjectWindow(e, n) {
    let r = 0,
      d = De(e);
    for await (let l of this.readLogEntries(n, d))
      if (l.project === e) {
        if ((yield l, ++r >= ht)) return;
      }
  }
  readProjectWindow(e) {
    let n = Pr(),
      r = this.storedEntryGeneration,
      d = this.scanStartedThisTick;
    if (d === void 0 || d.project !== n || d.generation !== r || d.storageV5 !== e) {
      let l = {
        project: n,
        generation: r,
        storageV5: e,
        scan: new bUa(this.scanProjectWindow(n, e)),
      };
      (d = this.scanStartedThisTick = l),
        queueMicrotask(() => {
          if (this.scanStartedThisTick === l) this.scanStartedThisTick = void 0;
        });
    }
    return d.scan.read();
  }
  async *readEntries(e) {
    let n;
    for await (let r of this.readLogEntries(e)) {
      let d =
        Object.keys(r.pastedContents).length === 0 && r.inlinePastes === void 0
          ? { display: r.display, pastedContents: {} }
          : await this.toHistoryEntry(r, e);
      if (!n?.(d)) n = yield d;
    }
  }
  async *readTimestamped(e = "project", n) {
    let r = Pr(),
      d = B(),
      l = new Set(),
      p = 0,
      g = { session: De(d), project: De(r), everywhere: void 0 }[e];
    for await (let h of this.readLogEntries(n, g)) {
      if (e === "project" && h.project !== r) continue;
      if (e === "session" && h.sessionId !== d) continue;
      let S = Y$o(h.display, h.pastedContents);
      if (l.has(S)) continue;
      l.add(S);
      let P = h.display,
        w = h.display.length,
        A = Object.entries(h.pastedContents);
      if (A.length > 0 || h.inlinePastes !== void 0) {
        let R = {};
        if (p < Vn)
          for (let [v, _] of A) {
            let k = _.type === "text" ? await this.resolveStoredPastedContent(_, n) : null;
            if (k) R[Number(v)] = k;
          }
        if (((P = tGs(h.display, R)), P === h.display)) w += Qn(h);
        else (p += P.length), (w += P.length);
      }
      yield {
        display: h.display,
        expandedDisplay: P,
        timestamp: h.timestamp,
        textLength: w,
        resolve: () => this.toHistoryEntry(h, n),
      };
    }
  }
  async countForProject(e, n) {
    let r = Pr(),
      d = 0;
    try {
      for await (let p of this.readProjectWindow(n)) if (!e || e(p.display)) d++;
    } catch {
      return null;
    }
    let l = B();
    for (let { entry: p, project: g, sessionId: h } of this.clearedDrafts)
      if (g === r && h === l && (!e || e(p.display))) d++;
    return d;
  }
  async *readForProject(e, { withClearedDrafts: n = !1 } = {}) {
    let r = Pr(),
      d = B(),
      l = [],
      p = 0,
      g = n ? this.clearedDrafts.filter((S) => S.project === r && S.sessionId === d) : [],
      h = g.length - 1;
    for await (let S of this.readProjectWindow(e))
      if (S.sessionId === d) {
        for (; h >= 0 && g[h].timestamp >= S.timestamp; h--) yield g[h].entry;
        yield await this.toHistoryEntry(S, e), p++;
      } else l.push(S);
    for (; h >= 0; h--) yield g[h].entry;
    for (let S of l) {
      if (p >= ht) return;
      yield await this.toHistoryEntry(S, e), p++;
    }
  }
  async resolveStoredPastedContent(e, n) {
    if (e.content)
      return {
        id: e.id,
        type: e.type,
        content: e.content,
        mediaType: e.mediaType,
        filename: e.filename,
      };
    if (e.contentHash) {
      let r = await this.resolvePastedTextByHash(e.contentHash, n);
      if (r)
        return { id: e.id, type: e.type, content: r, mediaType: e.mediaType, filename: e.filename };
    }
    return null;
  }
  reportLostPasteContent(e) {
    let n = e ?? "missing-hash";
    if (this.reportedLostPasteHashes.has(n)) return;
    this.reportedLostPasteHashes.add(n), a("paste_store", "paste_store_content_lost");
  }
  async resolvePastedTextByHash(e, n) {
    return this.pendingPasteContents.get(e) ?? (await mt(e, n));
  }
  registerPastedTextForRecall(e, n) {
    let r = ft(e);
    this.pendingPasteContents.set(r, e);
    let d = ct(r, e, n);
    return (
      this.pendingPasteWrites.add(d),
      d
        .then(() => this.pendingPasteContents.delete(r))
        .finally(() => this.pendingPasteWrites.delete(d)),
      r
    );
  }
  async toHistoryEntry(e, n) {
    let r = {};
    for (let [d, l] of Object.entries(e.pastedContents)) {
      let p = await this.resolveStoredPastedContent(l, n);
      if (!p && l.type === "text") this.reportLostPasteContent(l.contentHash);
      r[Number(d)] = p ?? { id: l.id, type: l.type, content: "", unavailable: !0 };
    }
    return (
      e.inlinePastes?.forEach(({ content: d, slashNameOnly: l }, p) => {
        let g = -1 - p;
        r[g] = { id: g, type: "text", content: d, inline: !0, slashNameOnly: l };
      }),
      { display: e.display, pastedContents: r }
    );
  }
  async flushEntriesToDisk(e) {
    if (this.pendingEntries.length === 0) return !0;
    let n = this.pendingEntries.slice();
    this.inFlightFlushEntries = new Set(n);
    while (this.pendingPasteWrites.size > 0) await Promise.all(this.pendingPasteWrites);
    if (e)
      try {
        let d = await e.append(
          ut.history(),
          n.map((p) => ({
            data:
              y(p) +
              `
`,
          })),
        );
        if (!d.ok) {
          t(`Failed to write prompt history: ${d.error.code}`);
          let p =
            "telemetryCode" in d.error &&
            (d.error.telemetryCode === "LockContended" ||
              d.error.telemetryCode === "LockAcquireFailed");
          return (
            a("history_save", p ? "history_save_lock_failed" : "history_save_write_failed"), !1
          );
        }
        let l = new Set(n);
        return (
          (this.pendingEntries = this.pendingEntries.filter((p) => !l.has(p))),
          c("history_save"),
          !0
        );
      } catch (d) {
        return (
          t(`Failed to write prompt history: ${d}`),
          a("history_save", "history_save_write_failed"),
          !1
        );
      } finally {
        this.inFlightFlushEntries = null;
      }
    let r;
    try {
      let d = Tt(ot(), "history.jsonl");
      await Xn().append(d, "", 384),
        (r = await tc(d, {
          ...T9t,
          onCompromised: (g) => t(`History lock compromised: ${g}`, { level: "error" }),
        }));
      let l = n.map(
        (g) =>
          y(g) +
          `
`,
      );
      await Xn().append(d, l.join(""), 384);
      let p = new Set(n);
      return (
        (this.pendingEntries = this.pendingEntries.filter((g) => !p.has(g))), c("history_save"), !0
      );
    } catch (d) {
      if ((t(`Failed to write prompt history: ${d}`), r))
        a("history_save", "history_save_write_failed");
      else a("history_save", "history_save_lock_failed");
      return !1;
    } finally {
      if (((this.inFlightFlushEntries = null), r)) await r().catch(i);
    }
  }
  async flushWithRetries(e, n) {
    if (this.isWriting || this.pendingEntries.length === 0) return;
    if (e > 5) return;
    this.isWriting = !0;
    let r = !1;
    try {
      r = await this.immediateFlush(n);
    } finally {
      if (((this.isWriting = !1), this.pendingEntries.length > 0))
        await G(500), (this.currentFlushPromise = this.flushWithRetries(r ? 0 : e + 1, n));
    }
  }
  async addEntry(e, n, r, d = !0) {
    let l = typeof e === "string" ? { display: e, pastedContents: {} } : e,
      { input: p, removed: g } = Wn(l.display, l.pastedContents ?? {}),
      h = p.trim();
    if (g.length > 0 && h === "") return;
    if (g.length > 0 && l.display.trimStart().startsWith("!")) {
      if (d && r !== void 0 && r !== "bash") this.lastAddWasDeduped = !0;
      return;
    }
    if (g.length > 0 && l.display.trimStart().startsWith("/")) return;
    if (g.length > 0) {
      let N = l.display.trimStart();
      if (
        (h.startsWith("/") && !N.startsWith("/")) ||
        (h.startsWith("!") && !N.startsWith("!")) ||
        (h.startsWith("@") && !N.startsWith("@"))
      ) {
        if (d) this.lastAddWasDeduped = !0;
        return;
      }
    }
    if (g.length > 0) {
      let N = new Map();
      for (let D of mf(l.display)) N.set(D.id, (N.get(D.id) ?? 0) + 1);
      let H = new Map();
      for (let D of mf(p)) H.set(D.id, (H.get(D.id) ?? 0) + 1);
      let Z = !1;
      for (let [D, O] of H) {
        if (O <= (N.get(D) ?? 0)) continue;
        let U = l.pastedContents?.[D];
        if (U !== void 0 && U.type !== "image" && !U.unavailable) {
          Z = !0;
          break;
        }
      }
      if (Z) {
        if (d) this.lastAddWasDeduped = !0;
        return;
      }
    }
    let S = g.length > 0 ? { ...l, display: p } : l,
      P = Pr(),
      w = B(),
      A = xt(S.display, S.pastedContents),
      R = St(S);
    if (
      bt({
        prev: this.lastStoredEntry,
        next: { display: S.display, hasPastes: A.length > 0, inlinePastes: R },
        project: P,
        sessionId: w,
      })
    ) {
      if (d) this.lastAddWasDeduped = !0;
      return;
    }
    let v = {};
    for (let [N, H] of A)
      if (H.content.length <= Fn)
        v[Number(N)] = {
          id: H.id,
          type: H.type,
          content: H.content,
          mediaType: H.mediaType,
          filename: H.filename,
        };
      else
        v[Number(N)] = {
          id: H.id,
          type: H.type,
          contentHash: this.registerPastedTextForRecall(H.content, n),
          mediaType: H.mediaType,
          filename: H.filename,
        };
    let _ = Math.max(Date.now(), this.lastAssignedTimestamp + 1);
    this.lastAssignedTimestamp = _;
    let k = {
      ...S,
      pastedContents: v,
      inlinePastes: R.length > 0 ? R : void 0,
      timestamp: _,
      project: P,
      sessionId: w,
    };
    if (
      (this.pendingEntries.push(k),
      (this.lastStoredEntry = k),
      this.storedEntryGeneration++,
      this.dropClearedDraftCopies(S, P, w),
      d)
    )
      (this.lastAddedEntry = k), (this.lastAddWasDeduped = !1);
    (this.currentFlushPromise = this.flushWithRetries(0, n)), this.currentFlushPromise;
  }
  async flushOnExit(e) {
    let n = null;
    while (this.currentFlushPromise && this.currentFlushPromise !== n)
      (n = this.currentFlushPromise), await n;
    if (this.pendingEntries.length > 0) {
      if (!(await this.immediateFlush(e))) m("history_save", "history_save_exit_flush_failed");
    }
    while (this.pendingPasteWrites.size > 0) await Promise.all(this.pendingPasteWrites);
  }
  add(e, n, r) {
    if (Le(process.env.CLAUDE_CODE_SKIP_PROMPT_HISTORY) || Aon()) return;
    if (
      (typeof e !== "string" && e.isNotSaved) ||
      this.isSensitive(typeof e === "string" ? { display: e, pastedContents: {} } : e)
    ) {
      if (r?.armUndo !== !1) this.lastAddWasDeduped = !0;
      return;
    }
    this.registerExitFlush(n), this.addEntry(e, n, r?.submitMode, r?.armUndo).catch(i);
  }
  registerExitFlush(e) {
    if (this.exitFlushHandle) return;
    this.exitFlushHandle = Ut(() => this.flushOnExit(e));
  }
  registerSensitiveCommands(e) {
    this.getSensitiveCommands = e;
  }
  keepClearedDraft(e, n) {
    let r = Pr(),
      d = B();
    if (
      this.isSensitive(e) ||
      !1 ||
      bt({
        prev: this.lastStoredEntry,
        next: {
          display: e.display,
          hasPastes: Object.values(e.pastedContents).some((p) => !p.inline),
          inlinePastes: St(e),
        },
        project: r,
        sessionId: d,
      })
    )
      return;
    this.dropClearedDraftCopies(e, r, d),
      this.clearedDrafts.push({
        entry: e,
        timestamp: n,
        project: r,
        sessionId: d,
        length: Object.values(e.pastedContents).reduce(
          (p, g) => p + g.content.length,
          e.display.length,
        ),
      });
    let l = this.clearedDrafts.reduce((p, g) => p + g.length, 0);
    while (this.clearedDrafts.length > In || l > Nn) l -= this.clearedDrafts.shift().length;
    this.storedEntryGeneration++;
  }
  dropClearedDraftCopies({ display: e, pastedContents: n }, r, d) {
    if (this.clearedDrafts.length === 0) return;
    let l = Y$o(e, n);
    this.clearedDrafts = this.clearedDrafts.filter(
      (p) =>
        p.project !== r || p.sessionId !== d || Y$o(p.entry.display, p.entry.pastedContents) !== l,
    );
  }
  isSensitive({ display: e, pastedContents: n }) {
    return ETn(e, (this.getSensitiveCommands ?? Lt().get)(), {
      pastedTexts: xt(e, n).map(([, r]) => r.content),
    });
  }
  getGeneration() {
    return this.storedEntryGeneration;
  }
  clearPending() {
    (this.pendingEntries = []),
      (this.scanStartedThisTick = void 0),
      (this.clearedDrafts = []),
      (this.lastAddedEntry = null),
      (this.lastStoredEntry = null),
      (this.lastAddWasDeduped = !1),
      (this.getSensitiveCommands = () => []),
      this.skippedKeys.clear(),
      this.pendingPasteContents.clear(),
      this.exitFlushHandle?.(),
      (this.exitFlushHandle = null);
  }
  disarmUndo() {
    (this.lastAddedEntry = null), (this.lastAddWasDeduped = !1);
  }
  removeLast() {
    if (this.lastAddWasDeduped) {
      this.lastAddWasDeduped = !1;
      return;
    }
    if (!this.lastAddedEntry) return;
    let e = this.lastAddedEntry;
    if (((this.lastAddedEntry = null), this.lastStoredEntry === e)) this.lastStoredEntry = null;
    this.storedEntryGeneration++;
    let n = this.pendingEntries.lastIndexOf(e);
    if (n !== -1) {
      if ((this.pendingEntries.splice(n, 1), this.inFlightFlushEntries?.has(e)))
        this.skippedKeys.add(`${e.timestamp}\x00${e.sessionId ?? ""}`);
    } else this.skippedKeys.add(`${e.timestamp}\x00${e.sessionId ?? ""}`);
  }
}
var nr = new W(() => new vt());
function Q() {
  return nr.of(F().host);
}
class _t {
  get = () => [];
}
var rr = new W(() => new _t());
function Lt() {
  return rr.of(F().host);
}
function Xna(e) {
  return Q().readEntries(e);
}
function rGs(e) {
  if (e instanceof ACt) return !0;
  let n = e instanceof Error ? e.cause : void 0;
  if (Rut(n) && n.code === "Unavailable" && ole(n.telemetryCode) === void 0) return !0;
  let r = b(e) ?? YD(e);
  return cho(r) || cmi(r);
}
function U2l(e = "project", n) {
  return Q().readTimestamped(e, n);
}
function B2l(e, n) {
  return Q().countForProject(e, n);
}
function sGs(e, n) {
  return Q().readForProject(e, n);
}
function j2l(e) {
  return Q().flushOnExit(e);
}
function T3e(e, n, r) {
  Q().add(e, n, r);
}
function Ode(e, n, r) {
  let d = !1;
  for (let l of e)
    try {
      let p = it(l, r.placed, {
        screened: r.screened?.get(l),
        unanswered: r.unanswered ?? "skipped",
      });
      if (!p) continue;
      (d = !0), T3e(p, n, { submitMode: l.mode, armUndo: r.armUndo });
    } catch (p) {
      i(p);
    }
  if (!d && r.armUndo !== !1 && r.screened === void 0) Q().disarmUndo();
}
function vEn(e, n, r) {
  T3e(e, n, { submitMode: r, armUndo: !1 });
}
function W2l(e) {
  Q().registerExitFlush(e);
}
function G2l(e) {
  Lt().get = e;
}
function z2l(e, n) {
  Q().keepClearedDraft(e, n);
}
function EEn() {
  return Q().getGeneration();
}
function K2l() {
  Q().removeLast();
}
function De(e) {
  if (e.includes("\uFFFD")) return;
  let n = e
    .split("")
    .map((r) => (r.charCodeAt(0) >> 12).toString(16))
    .flatMap((r) => [r, r.toUpperCase()]);
  return [y(e), ...(e.includes("/") ? ["\\/"] : []), ...C(n).map((r) => `\\u${r}`)];
}
import { basename as md, join as ir } from "path";
var J_t = [];
function Una(e) {
  return J_t.map((n) => ir(e, n));
}
function N$r(e, n) {
  if (n.managedInstructionsOnly) return e.filter((r) => r.type === "Managed");
  return e;
}
var A9t = 30000;
import { isAbsolute as dr } from "path";
var Ot = (e) => e.folders.filter((n) => dr(n)).concat(xZt(e.context));
import { join as lr } from "path";
var ye = (e, n, r) =>
  n.some((d) => r.some((l) => Ma(e, lr(d, ...l), { caseFold: !1, uncShapeParity: !0 })));
function Ht(e, n) {
  let r = e.get(n);
  if (r !== void 0) return r;
  let l = UVo(n);
  return (e.set(n, l), l);
}
var It = [[]];
function Nt(e, n) {
  if (e === void 0) return "unsettled";
  let d = Ot(n),
    l = new Map();
  return e.some((g) => !d.some((h) => ye(g, Ht(l, h), It))) ? "outside" : void 0;
}
var Se = (e, n) =>
  async function (d, l) {
    let p = AbortSignal.timeout(n),
      g = await bEn(d, p),
      h = e(g),
      S =
        g !== void 0 &&
        h === void 0 &&
        (await ue(
          re()
            .stat(d)
            .catch(() => null),
          n,
        )),
      P =
        g !== void 0 &&
        S &&
        S.isFile() &&
        S.size <= l &&
        (await YWs(d, g, p)(async (A, R) => (R.size > l ? void 0 : A.handle.readFile()))),
      w = S === void 0 || (P === void 0 && p.aborted);
    return P
      ? { text: P.toString("utf8"), why: void 0 }
      : { text: void 0, why: w ? "unsettled" : h };
  };
var Ft = (e) => (ooo(e) && "denied") || (k4(e, xe, "deny").length > 0 && "unjudged") || void 0;
var jt = (e) =>
  ue(
    re()
      .lstat(e)
      .then(
        (n) => !n.isDirectory(),
        () => !1,
      ),
    zot,
  );
var oe = (e, n) =>
  async function (d, l) {
    let p = await e(d, l),
      g = p.why !== void 0 && (await jt(d)) !== !1;
    return (n(d, g ? p.why : void 0), p.text);
  };
function I2l(e, n) {
  let r = Ft(e.context),
    d = r !== void 0;
  if (!d && e.context.restricted !== !0 && !Zw(e.context)) return;
  let p = oe(d ? async () => ({ text: void 0, why: r }) : Se((g) => Nt(g, e), A9t), n);
  return { within: p, above: () => p };
}
var aj = (e) => Git(e) || e.restricted === !0 || Zw(e);
var be = (e, n, r) => ({
  ...e,
  isHeldOutside: (d, l) => e.isHeldOutside(d, l) && !ye(d, UVo(n), r),
});
var Mt = [
  ...J_t.map((e) => [e]),
  ["CLAUDE.md"],
  ["CLAUDE.local.md"],
  ["AGENTS.md"],
  [".claude", "CLAUDE.md"],
  [".claude", "AGENTS.md"],
  [".claude", "rules"],
];
function Bt(e, n) {
  let r = e !== void 0 && F$r(e, n.context),
    d = e !== void 0 && !r && e.some((l) => n.isHeldOutside(l, n.context));
  return (e === void 0 && "unsettled") || (r && "denied") || (d && "outside") || void 0;
}
var ie = (e, n) => Se((r) => Bt(r, e), n);
var M2l = (e, n) => ({ within: oe(ie(e, A9t), n), above: (r) => oe(ie(be(e, r, Mt), A9t), n) });
var C9t = (e) => {
  let n = new Map();
  for (let { ruleBehavior: d, ruleValue: l, source: p } of IL({ strictPersistedTrust: !0 })) {
    if (d !== "deny") continue;
    let g = An(l),
      h = n.get(p) ?? { holds: new Set(e.alwaysDenyRules[p]), gained: [] };
    if ((n.set(p, h), !h.holds.has(g))) h.holds.add(g), h.gained.push(g);
  }
  let r = Array.from(n).flatMap(([d, { gained: l }]) => {
    if (l.length === 0) return [];
    let p = e.alwaysDenyRules[d] ?? [];
    if (p.length === 0) return [[d, l]];
    return [[d, [...l.filter((g) => jb.test(g)), ...p, ...l.filter((g) => !jb.test(g))]]];
  });
  return {
    ...e,
    ...(c9e() && { blockReadsOutsideWorkingDirectories: !0 }),
    ...(RQ() && { blockFileToolReadsOutsideWorkingDirectories: !0 }),
    ...(r.length > 0 && { alwaysDenyRules: { ...e.alwaysDenyRules, ...Object.fromEntries(r) } }),
  };
};
import { platform as pr } from "os";
function O9t() {
  return (
    (pr() === "darwin" && s.terminal === "Apple_Terminal") ||
    s.terminal === "vscode" ||
    s.terminal === "cursor" ||
    s.terminal === "windsurf" ||
    s.terminal === "alacritty" ||
    s.terminal === "zed"
  );
}
var V2l = {
  shiftEnter: "Shift+Enter for newlines",
  scrolling: "Faster scrolling",
  gpuOff: "GPU acceleration off to prevent garbled text",
};
function TEn() {
  return s.terminal === "vscode" || s.terminal === "cursor" || s.terminal === "windsurf"
    ? ["shiftEnter", "scrolling", "gpuOff"]
    : ["shiftEnter"];
}
function Vot() {
  return (yGt() ?? 0) < 27;
}
function Jna() {
  return s.terminal === "Apple_Terminal" && !Vot();
}
var Pe = async (e, n) => !V(e) && (await gn(te(e), n, () => Error("cut short")).then(() => !1, dn));
import { join as we, parse as Wt, sep as cr } from "path";
async function $t(e, n) {
  let r = e
      .slice(Wt(e).root.length)
      .split(cr)
      .filter((p) => p !== ""),
    d = Wt(e).root,
    l = [d];
  for (let [p, g] of r.entries()) {
    if (!(l !== void 0 && !l.some(V))) return;
    if (await Pe(we(d, g), n)) {
      let S = we(...r.slice(p));
      return l?.map((P) => we(P, S));
    }
    (d = we(d, g)), (l = await bEn(d, n));
  }
  return;
}
var Re = async (e, n) => (await bEn(e, n)) ?? $t(e, n);
async function Gt(e, n, r) {
  let l =
    !e.split(/[\\/]/).includes("..") && !n.some(V) && (await Pe(Dt(e), r))
      ? await Re(Dt(e), r)
      : void 0;
  return l?.length === n.length && l.every((p, g) => p === n[g]);
}
var Qna =
  (e, n = zot) =>
  async (r, d) =>
    (await ie(e, n)(r, d)).text;
var je = (e, n) => (n === void 0 ? Qna(e, A9t) : oe(ie(e, A9t), n));
var W$r = (e, n) => F$r(e, n.context) || e.some((r) => n.isHeldOutside(r, n.context));
async function sXn(e, n, r) {
  let d = await bEn(e, r);
  return d === void 0 || W$r(d, n) ? void 0 : d;
}
var zt = [[".claude", "rules"]];
var q2l = (e, n) => ({
  within: je(e, n),
  above: (r) => je(be(e, r, zt), n),
  missing: (r) => n?.(r, void 0),
});
import { join as yr } from "path";
async function Jt(e, n, r) {
  let d = n.spellings.map((S) => yr(S, e.name)),
    [l] = d;
  if (l === void 0 || n.isDenied(l, n.context)) return !0;
  let h = !e.isFile() && !e.isDirectory() && aj(n.context) ? await sXn(l, n, r) : d;
  return h === void 0 || F$r(h, n.context) || (!e.isFile() && JWs(h, n.context));
}
var Kt = 1e4;
var Yt = 1000;
import { setImmediate as Sr } from "timers/promises";
async function Y2l(e, n, r) {
  let d = aj(n.context),
    l = [],
    p = Math.min(e.length, Kt),
    g = 0;
  while (g < p && l.length < Yt) {
    if (d && g > 0 && g % Be === 0) await Sr();
    let P = e[g],
      w = P === void 0 || (await Jt(P, n, r).catch(() => !0));
    if (d && r.aborted) break;
    if ((g++, P !== void 0 && !w)) l.push(P.name);
  }
  return g < e.length ? [...l, `\u2026 and ${e.length - g} more entries`] : l;
}
async function Xt(e, n) {
  let r = await YWs(Dt(e), n, AbortSignal.timeout(zot))((p) => p.handle.readFile()),
    l = r === void 0 && (await Gt(e, n, AbortSignal.timeout(zot))) ? "absent" : "refused";
  if (r === void 0) t(`Pasted path is not read where it lands: ${l}`, { level: "warn" });
  return r ?? l;
}
import { resolve as Tr } from "path";
var Ee = (e) => (e.split(/[\\/]/).includes("..") ? Dt(e) : e);
async function qt(e, n, r) {
  let d = Dt(e),
    l = n();
  if (l.length === 0 || l.some((v) => r(e, v) !== void 0)) return "refused";
  if (V(d) && !l.some(aj)) return "unexamined";
  let h = AbortSignal.timeout(zot),
    S = await Promise.all(C([d, Tr(Ee(e))]).map((v) => Re(v, h))),
    [P] = S,
    w = n(),
    A =
      !S.includes(void 0) &&
      w.length > 0 &&
      !w.some((v) =>
        [e, ...S.flatMap((_) => _ ?? [])].some(
          (_) => r(_, v) !== void 0 || gPe(_, v.trustedNetworkDirectories),
        ),
      ),
    R = w.some(aj) ? P : "unexamined";
  return A && R !== void 0 ? R : "refused";
}
async function pNd(e, n, r) {
  let d = await qt(e, n, r).catch(() => "refused");
  if (d === "refused")
    return (t("Pasted path is not read: the read is refused", { level: "warn" }), "refused");
  return d === "unexamined" ? re().readFileBytes(Ee(e)) : Xt(e, d).catch(() => "refused");
}
var mNd = (e) => C9t({ ...e, alwaysDenyRules: {} });
export {
  Lna,
  I0e,
  wEn,
  x2l,
  M0e,
  H$r,
  Got,
  T9t,
  Hna,
  Nna,
  Fna,
  tXn,
  $na,
  P2l,
  J_t,
  Una,
  N$r,
  A9t,
  zot,
  K$o,
  bEn,
  O2l,
  qWs,
  YWs,
  XWs,
  JWs,
  F$r,
  Bna,
  I2l,
  aj,
  M2l,
  C9t,
  jna,
  lj,
  Wna,
  QWs,
  kEn,
  Gna,
  zna,
  $$r,
  Kot,
  R9t,
  Kna,
  V$o,
  Vna,
  CG,
  D2l,
  nXn,
  qna,
  L2l,
  H2l,
  N2l,
  F2l,
  x9t,
  oXn,
  wte,
  D0e,
  ghe,
  mf,
  q$o,
  Y$o,
  i9,
  _0t,
  U$r,
  VWe,
  rXn,
  B$r,
  ZWs,
  X$o,
  j$r,
  S0t,
  eGs,
  $2l,
  P9t,
  J$o,
  tGs,
  Yna,
  nGs,
  oGs,
  Xna,
  rGs,
  U2l,
  B2l,
  sGs,
  j2l,
  T3e,
  Ode,
  vEn,
  W2l,
  G2l,
  z2l,
  EEn,
  K2l,
  O9t,
  V2l,
  TEn,
  Vot,
  Jna,
  W$r,
  sXn,
  Qna,
  q2l,
  Y2l,
  pNd,
  mNd,
};
