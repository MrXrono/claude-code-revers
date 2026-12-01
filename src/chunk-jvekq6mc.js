// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zn } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Mv, alo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { vl } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { mZ } from "/$bunfs/root/chunk-mv90kh52.js";
import { gen } from "/$bunfs/root/chunk-s65x7fs6.js";
import { rB, uvn, X9n, gFo, DQi, J9n, _Fo, Q9n, H1s, tbe } from "/$bunfs/root/chunk-7s42x0a7.js";
import { WRo } from "/$bunfs/root/chunk-hr4ce96a.js";
import { hxe } from "/$bunfs/root/chunk-p2nm2wdf.js";
import { HEo, Oyr } from "/$bunfs/root/chunk-3p323a2d.js";
import { Pyr, cpl } from "/$bunfs/root/chunk-ds1v15rc.js";
import { Ebs, Tyr } from "/$bunfs/root/chunk-z17vc8qt.js";
import { opl } from "/$bunfs/root/chunk-k72mjgs5.js";
import { DVn } from "/$bunfs/root/chunk-d1dd8k4z.js";
import { Q8, n$ } from "/$bunfs/root/chunk-eeesbz4w.js";
import { ihe } from "/$bunfs/root/chunk-0fsj24xh.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as Pe } from "crypto";
import { constants as Ee } from "fs";
import { open as De, realpath as U } from "fs/promises";
import { basename as me, dirname as ge, join as A } from "path";
async function Re(e) {
  let t = ge(e),
    n = [me(e)];
  for (let s = 0; s < 64; s++) {
    try {
      let o = await U(t);
      return A(o, ...n);
    } catch (o) {
      if (it(o, "code") !== "ENOENT") return;
    }
    let i = ge(t);
    if (i === t) return;
    n.unshift(me(t)), (t = i);
  }
  return;
}
var J = 2000000,
  byr = new Set(["100644", "100755", "100664"]),
  z = 1e7,
  _e = 20000000,
  Le = 1e4,
  Te = { perFileMs: 5000, totalMs: 1e4 },
  be = Ebs | (Ee.O_NOFOLLOW ?? 0);
function Pzn(e) {
  if (e.length === 0 || e.startsWith('"')) return !1;
  if (/[\u0000-\u001f\u007f\uFFFD]/.test(e)) return !1;
  if (e.startsWith("-") || e.startsWith(":") || e.includes(" => ") || e.includes("\\") || !Q9n(e))
    return !1;
  return e.split("/").every((t) => t !== "" && mZ(t) !== ".");
}
function x(e) {
  if (!H1s.test(e)) return e;
  let t = e.length > 1 && e.startsWith('"') && e.endsWith('"') && !e.includes('" => ');
  return opl(t ? tbe(e.slice(1, -1)) : e);
}
var ye = /^[0-9a-f]{40,64}$/;
function I(e) {
  return ["--literal-pathspecs", ...zn, ...e];
}
function G(e, t) {
  return { ...t, cwd: e, timeout: rB, preserveOutputOnError: !1 };
}
async function we(e, t, n, s) {
  let { stdout: i, code: o } = await dt(
    Wt(),
    I(["ls-tree", "-r", "-l", "-z", "--full-tree", t, "--", ...n]),
    { ...G(e, s), maxBuffer: 1e7 },
  );
  if (o !== 0) return null;
  let c = new Map();
  for (let a of i.split("\x00")) {
    if (!a) continue;
    let d = a.match(/^(\d{6}) (\S+) ([0-9a-f]{40,64}) +(\d+|-)\t(.+)$/s);
    if (!d) continue;
    let [, m = "", p, l = "", S, y] = d;
    if (y === void 0) continue;
    c.set(y, { mode: m, oid: l, size: p === "blob" && S !== "-" ? Number(S) : -1 });
  }
  return c;
}
async function Sbs(e, t, n) {
  let { stdout: s, code: i } = await dt(Wt(), I(["ls-files", "--stage", "-v", "-z", "--", ...t]), {
    ...G(e, n),
    maxBuffer: 1e7,
  });
  if (i !== 0) return null;
  let o = new Map();
  for (let c of s.split("\x00")) {
    let a = c.match(/^(\S) (\d{6}) ([0-9a-f]{40,64}) (\d)\t(.+)$/s);
    if (!a) continue;
    let [, d = "", , m = "", p, l = ""] = a;
    o.set(l, { entryIsNewSide: p === "0" && (d === "S" || /[a-z]/.test(d)), oid: m });
  }
  return o;
}
function ee(e, t) {
  let n = typeof e === "string" ? Buffer.from(e, "utf-8") : e;
  return Pe(t.length === 64 ? "sha256" : "sha1")
    .update(`blob ${n.length}\x00`)
    .update(n)
    .digest("hex");
}
function ve(e, t) {
  if (ee(e, t) === t) return e;
  if (
    !e.includes(`\r
`)
  )
    return null;
  let n = e.replaceAll(
    `\r
`,
    `
`,
  );
  return ee(n, t) === t ? n : null;
}
async function kyr(e, t, n) {
  if (!ye.test(t)) return null;
  let { stdout: s, code: i } = await dt(Wt(), I(["cat-file", "blob", t]), {
    ...G(e, n),
    maxBuffer: z + 65536,
    stripFinalNewline: !1,
    encoding: "latin1",
  });
  if (i !== 0) return null;
  let o = Buffer.from(s, "latin1");
  return ee(o, t) === t ? o.toString("utf-8") : null;
}
async function wbs(e, t, n) {
  let s;
  try {
    s = await De(e, be);
  } catch (i) {
    return it(i, "code") === "ENOENT" ? { kind: "missing" } : { kind: "restricted" };
  }
  try {
    let i = await s.stat({ bigint: !0 });
    if (!i.isFile()) return { kind: "not-regular-file" };
    if (i.nlink !== 1n || i.dev === 0n || i.ino === 0n) return { kind: "restricted" };
    let o;
    try {
      o = await U(e);
    } catch {
      return { kind: "restricted" };
    }
    let c = await alo(s, i, o);
    if (c === void 0) return { kind: "restricted" };
    if (
      ((o = c),
      n !== null &&
        (!hxe(o, n).allowed ||
          vl(o, n, "read", "ask") !== null ||
          n$(o, n.trustedNetworkDirectories) !== void 0 ||
          !(await Tyr(o, n))))
    )
      return { kind: "restricted" };
    if (o !== t) return { kind: "off-path" };
    let a = await Mv(s, z, i.size);
    if (a.overLimit) return { kind: "too-large" };
    return { kind: "ok", content: a.bytes.toString("utf-8") };
  } catch {
    return { kind: "restricted" };
  } finally {
    await s.close().catch(() => {});
  }
}
async function Q(e, t) {
  let n;
  try {
    n = await U(e);
  } catch (s) {
    n = it(s, "code") === "ENOENT" ? await Re(e) : void 0;
  }
  return n !== void 0 && n$(n, t.trustedNetworkDirectories) === void 0 && (await Tyr(n, t));
}
function V(e, t) {
  let n = Q8(e, e, t.trustedNetworkDirectories);
  return n.ok && n.pathsToCheck.every((s) => hxe(s, t).allowed && vl(s, t, "read", "ask") === null);
}
async function bbs(e, t, n) {
  let { stdout: s, code: i } = await dt(Wt(), I(["check-attr", "-z", "-a", "--", ...t]), {
    ...G(e, n),
    maxBuffer: 1e7,
  });
  if (i !== 0) return null;
  let o = new Map(t.map((a) => [a, { text: "unspecified", eol: "unspecified", converted: !1 }])),
    c = s.split("\x00");
  for (let a = 0; a + 2 < c.length; a += 3) {
    let d = c[a],
      m = c[a + 1],
      p = c[a + 2];
    if (d === void 0 || m === void 0 || p === void 0) continue;
    let l = o.get(d);
    if (!l) continue;
    if (m === "text") l.text = p;
    else if (m === "eol") l.eol = p;
    else if (m === "filter" || m === "working-tree-encoding") l.converted = !0;
  }
  return o;
}
async function kbs(e, t) {
  let { stdout: n, exitCode: s } = await dt(Wt(), I(["config", "--get", "core.autocrlf"]), G(e, t));
  if (s !== 0) return !1;
  let i = n.trim().toLowerCase();
  return i === "true" ? "true" : i === "input" ? "input" : !1;
}
function Fe(e) {
  return e.slice(0, 8000).includes("\x00");
}
function vyr(e, t, n, s) {
  if (!t || t.converted) return "unsupported";
  if (t.text === "unset") return e;
  let i;
  if (t.text === "set") i = !1;
  else if (t.text === "auto") i = !0;
  else if (t.text === "unspecified")
    if (n === "true" || n === "input") i = !0;
    else if (t.eol === "crlf" || t.eol === "lf") i = !0;
    else return e;
  else return e;
  if (
    !e.includes(`\r
`)
  )
    return e;
  if (
    i &&
    (Fe(e) ||
      s.includes(`\r
`))
  )
    return e;
  return e.replaceAll(
    `\r
`,
    `
`,
  );
}
function Eyr(e, t, n) {
  let s = ihe("a", "b", e, t, "", "", { context: 3, maxEditLength: Le, timeout: n });
  if (!s) return null;
  return s.hunks
    .map((i) => ({
      oldStart: i.oldStart,
      oldLines: i.oldLines,
      newStart: i.newStart,
      newLines: i.newLines,
      lines: i.lines.filter((o) => !o.startsWith("\\")),
    }))
    .filter((i) => i.lines.length > 0);
}
function ke(e, t, n, s) {
  let i = Date.now(),
    o = Math.min(e.perFileMs, e.msLeft),
    c = Eyr(t, n, o) ?? (s && t !== "" && n !== "" ? Eyr("", n, o) : null);
  if (((e.msLeft -= Date.now() - i), c === null)) return null;
  let a = vbs(c),
    d = a.reduce((m, p) => m + p.lines.reduce((l, S) => l + S.length + 1, 0), 0);
  if (d > uvn || d > e.charsLeft) return null;
  return (
    (e.charsLeft -= d), { hunks: a, isLineCapped: c.reduce((m, p) => m + p.lines.length, 0) > X9n }
  );
}
function vbs(e) {
  let t = X9n,
    n = [];
  for (let s of e) {
    if (t <= 0) break;
    let i = s.lines.slice(0, t);
    (t -= i.length), n.push({ ...s, lines: i });
  }
  return n;
}
async function kMi(e, t, n = Te, s = !1) {
  let i = await HEo();
  if (i === null) {
    let a = Pyr(e);
    if (a.listed === null) return { diff: null, noDiffReason: a.noDiffReason };
    let d = a.listed;
    return (
      (await cpl(e, t, d, (m) => Se(e, t, n, d, d, m))) ?? {
        diff: null,
        noDiffReason: "no-repository",
      }
    );
  }
  let o = i.nested ? i.root : null,
    c = o === null ? null : await WRo(o, e);
  if (o !== null && c === null) return { diff: null, noDiffReason: "repository-refused" };
  try {
    let a = await Se(e, t, n, i.root, o, c?.spawn, s);
    if (a.diff?.source.kind === "working-tree")
      for (let d of a.diff.perFileStats) d.uncommittedStatus = d.status;
    return a;
  } finally {
    await c?.dispose();
  }
}
async function Se(e, t, n, s, i, o, c = !1) {
  let a = i ?? void 0,
    d = o ?? {},
    m = "diff-failed",
    p = await gFo(e, void 0, "branch-point", a, o, (f) => {
      m = f;
    });
  if (p === null)
    return {
      diff: null,
      noDiffReason: m === "diff-failed" && a === void 0 && (await DQi()) ? "repository-refused" : m,
    };
  let l = i ?? (await _Fo());
  if (l === null || l !== s) return { diff: null, noDiffReason: "root-moved" };
  let S = J9n(p),
    y = new Map();
  for (let [f, r] of p.perFileStats) {
    let u = p.replacedRows?.get(f);
    if (u !== void 0 && !u[1].isBinary && Pzn(u[1].newPath ?? u[0])) {
      let h = r.previousPath;
      if (r.isBinary || h === void 0 || !Pzn(h) || !V(A(l, h), t) || !(await Q(A(l, h), t)))
        y.set(...u);
    }
    y.set(f, r);
  }
  let j = c && gen() ? p.headRows : void 0,
    H = new Map(),
    M = (f) => ({
      diff: {
        stats: p.stats,
        perFileStats: Array.from(y, ([r, u]) => ({ path: x(r), ...u })),
        omitted: p.omitted,
        hunks: f.hunks.map((r) => ({ ...r, path: x(r.path) })),
        lineCapped: f.lineCapped.map(x),
        ...(j && { uncommittedHunks: Array.from(H, ([r, u]) => ({ path: x(r), ...u })) }),
        skippedLarge: f.skippedLarge.map(x),
        restricted: f.restricted.map(x),
        source: p.source,
        rootId: Oyr(s),
      },
    }),
    C = { hunks: [], lineCapped: [], skippedLarge: [], restricted: [] },
    D = [];
  for (let [f, r] of y) {
    let u = r.newPath ?? f,
      h = r.previousPath ?? u,
      T = !r.isUntracked && (r.uncommittedStatus ?? "none") !== "none",
      g = T ? j?.get(f) : void 0;
    if (j && T) H.set(f, { added: g?.added ?? 0, removed: g?.removed ?? 0, hunks: [] });
    if (r.status === void 0 || r.isUntracked || r.isBinary || !Pzn(h) || !Pzn(u)) continue;
    let b = g?.isBinary === !1 && p.perFileStats.has(f),
      k = g?.status === "renamed" || g?.status === "copied" ? g.previousPath : u;
    D.push({
      key: f,
      oldPath: h,
      newPath: u,
      removed: r.status === "removed",
      headPath: b && (k === u || k === h) ? k : void 0,
    });
  }
  if (D.length === 0) return M(C);
  let te = S === "--cached";
  if (!te && S !== "HEAD" && !ye.test(S)) return M(C);
  let ne = D.map((f) => f.newPath),
    ie = D.flatMap((f) => f.headPath ?? []),
    [re, se, oe] = await Promise.all([
      te
        ? new Map()
        : we(
            l,
            S,
            D.map((f) => f.oldPath),
            d,
          ),
      Sbs(l, ne, d),
      ie.length === 0 ? new Map() : we(l, "HEAD", ie, d),
    ]);
  if (re === null || se === null) return M(C);
  let ae;
  try {
    ae = await U(l);
  } catch {
    return M(C);
  }
  let ue = await bbs(l, ne, d),
    de = await kbs(l, d),
    fe = [],
    R = [],
    _ = [],
    K = [],
    L = { charsLeft: J, msLeft: n.totalMs, perFileMs: n.perFileMs },
    X = [],
    le = 0;
  for (let f of D) {
    let { key: r, oldPath: u, newPath: h, removed: T } = f,
      g = oe === null ? void 0 : f.headPath;
    await new Promise((E) => setImmediate(E));
    let b = A(l, h),
      k = A(l, u),
      w = re.get(u),
      v = g === void 0 ? void 0 : oe?.get(g);
    if (g !== void 0 && v?.oid === w?.oid) H.delete(r), (g = void 0);
    if (!V(b, t) || (u !== h && !V(k, t))) {
      _.push(r);
      continue;
    }
    if (w && !byr.has(w.mode)) continue;
    let F = u !== h && p.replacedRows?.has(r) === !0,
      N = w !== void 0 && (w.size < 0 || w.size > z);
    if (N && !F) {
      R.push(r);
      continue;
    }
    let O = null,
      B = se.get(h);
    if (B === void 0 && !w) {
      _.push(r);
      continue;
    }
    let P = T || B === void 0 ? { kind: "missing" } : await wbs(b, A(ae, h), t);
    if (P.kind === "restricted") {
      _.push(r);
      continue;
    }
    if (P.kind === "not-regular-file" || P.kind === "off-path") continue;
    if (P.kind === "too-large") {
      R.push(r);
      continue;
    }
    let q = B?.entryIsNewSide && P.kind === "ok" ? ve(P.content, B.oid) : null;
    if (B?.entryIsNewSide && q === null) {
      let E = y.get(r);
      if (P.kind === "ok" && E?.uncommittedStatus === "none")
        y.set(r, { ...E, uncommittedStatus: void 0 });
      continue;
    }
    if (P.kind === "missing") {
      if (!w) continue;
      if (!(await Q(k, t))) {
        _.push(r);
        continue;
      }
      if (N) {
        R.push(r);
        continue;
      }
      if (g !== u) g = void 0;
    } else if (((O = P.content), (w || g === u) && u !== h && !(await Q(k, t)))) {
      _.push(r);
      continue;
    }
    if (L.msLeft <= 0) {
      R.push(r);
      continue;
    }
    let ce = w && !N ? await kyr(l, w.oid, d) : "";
    if (ce === null && !F) continue;
    let pe = ce ?? "",
      Z;
    if (O === null) Z = "";
    else {
      let E = vyr(O, ue?.get(h), de, pe);
      if (E === "unsupported") continue;
      Z = q ?? E;
    }
    let he = O?.length ?? 0;
    if (g !== void 0 && le + he <= _e)
      (le += he), X.push({ key: r, newPath: h, entry: v, worktreeContent: O, entryText: q });
    let W = ke(L, pe, Z, F);
    if (W === null) R.push(r);
    else if (W.hunks.length > 0) {
      if ((K.push({ path: r, hunks: W.hunks }), W.isLineCapped)) fe.push(r);
    }
  }
  let Y = X.length === 0 ? 0 : J - DVn(K, J);
  for (let { key: f, newPath: r, entry: u, worktreeContent: h, entryText: T } of X) {
    await new Promise((N) => setImmediate(N));
    let g = H.get(f);
    if (g === void 0 || L.msLeft <= 0 || (u && (!byr.has(u.mode) || u.size < 0 || u.size > z)))
      continue;
    let b = Date.now(),
      k = u ? await kyr(l, u.oid, d) : "";
    if (((L.msLeft -= Date.now() - b), k === null || L.msLeft <= 0)) continue;
    let w = h === null ? "" : vyr(h, ue?.get(r), de, k);
    if (w === "unsupported") continue;
    let v = ke(L, k, T ?? w, !1)?.hunks ?? null,
      F = DVn(v, Y);
    if (v !== null && F <= Y) (Y -= F), (g.hunks = v);
  }
  return M({ hunks: K, lineCapped: fe, skippedLarge: R, restricted: _ });
}
export { byr, Pzn, Sbs, kyr, wbs, bbs, kbs, vyr, Eyr, vbs, kMi };
