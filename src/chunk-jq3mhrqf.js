// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import {
  LW,
  Fae,
  mI,
  _za,
  Urs,
  uui,
  b_e,
  hUe,
  UAt,
  VY,
  $ae,
  mfe,
  GVe,
  Sza,
  wza,
  jrs,
  pTe,
  ppo,
  mpo,
  hTe,
  Ep,
  Wv,
  pui,
  ban,
  oMe,
  Grs,
  mui,
} from "/$bunfs/root/chunk-w4a9fxt3.js";
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Hke } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { ECt } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zrn } from "/$bunfs/root/chunk-vcyzgfr4.js";
import { e9n, k0r, cNo, v0r, uNo, T0r } from "/$bunfs/root/chunk-fasvk0an.js";
import { HO, CS, e$, qE } from "/$bunfs/root/chunk-k50fr7wn.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { Sb, Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readdir as j, stat as x } from "fs/promises";
import { basename as F, join as C } from "path";
var L = 5000,
  K = 2048;
function R(e, d, l, i, r) {
  let { head: n, tail: o, mtime: c, size: f } = d,
    t = b_e(n),
    a = t.indexOf(`
`),
    s = a >= 0 ? t.slice(0, a) : t;
  if (s.includes('"isSidechain":true') || s.includes('"isSidechain": true')) return null;
  let u =
      $ae(o, "custom-title") ||
      i ||
      $ae(n, "custom-title") ||
      $ae(o, "ai-title") ||
      $ae(n, "ai-title") ||
      void 0,
    m = Sza(n) || void 0,
    p = hUe(n, "timestamp"),
    w;
  if (p) {
    let y = Date.parse(p);
    if (!Number.isNaN(y)) w = y;
  }
  let S = u || GVe(o, "lastPrompt") || GVe(o, "summary") || m || wza(t);
  if (!S) return null;
  let h = UAt(o, "gitBranch") || hUe(n, "gitBranch") || void 0,
    g = VY(o, "relocated", "relocatedCwd") || hUe(n, "cwd") || l || void 0,
    P = $ae(o, "tag") || void 0;
  return {
    sessionId: e,
    summary: S,
    lastModified: c,
    fileSize: f,
    customTitle: u,
    firstPrompt: m,
    gitBranch: h,
    cwd: g,
    tag: P,
    createdAt: w,
    archived: k0r(r, d),
  };
}
function A(e) {
  let d = Hke(e);
  return d !== void 0 && Hr(d) ? d : void 0;
}
function T(e) {
  return { pagesLeft: Sb + e };
}
async function Nzn(e, d, l, i, r, n) {
  let o = ae() && i !== void 0 ? A(e) : void 0;
  if (i !== void 0 && o !== void 0) {
    let t = new Map();
    try {
      await Tc(
        (a) =>
          i.listEntries(
            { namespace: "transcript", projectKey: o },
            {
              skipScopeStats: !0,
              ...(d ? {} : { skipKeyStats: !0 }),
              ...(a !== void 0 && { cursor: a }),
            },
          ),
        (a) => {
          for (let s of a) {
            if (s.kind !== "key" || s.key.namespace !== "transcript") continue;
            let u = LW(s.key.sessionId);
            if (!u) continue;
            if (d && s.mtimeMs === void 0) continue;
            let m = d ? Math.trunc(s.mtimeMs ?? 0) : 0,
              p = t.get(u);
            if (p !== void 0) {
              if (m > p.mtime) p.mtime = m;
              continue;
            }
            t.set(u, {
              sessionId: u,
              filePath: C(e, `${s.key.sessionId}.jsonl`),
              mtime: m,
              projectPath: l,
              ownWorktrees: n,
            });
          }
        },
        r !== void 0 ? { budget: r } : void 0,
      );
    } catch {}
    return [...t.values()];
  }
  let c;
  try {
    c = await j(e);
  } catch {
    return [];
  }
  return (
    await Promise.all(
      c.map(async (t) => {
        if (!t.endsWith(".jsonl")) return null;
        let a = LW(t.slice(0, -6));
        if (!a) return null;
        let s = C(e, t);
        if (!d) return { sessionId: a, filePath: s, mtime: 0, projectPath: l, ownWorktrees: n };
        try {
          let u = await x(s);
          return {
            sessionId: a,
            filePath: s,
            mtime: u.mtime.getTime(),
            projectPath: l,
            ownWorktrees: n,
          };
        } catch {
          return null;
        }
      }),
    )
  ).filter((t) => t !== null);
}
async function M(e, d, l, i, r) {
  try {
    return await N(e, d, l, i, r);
  } catch (n) {
    if (!(n instanceof Urs)) throw n;
    return (i?.delete(e.filePath), null);
  }
}
async function N(e, d, l, i, r) {
  let n = await pTe(e.filePath, qE(CS(e.filePath, l)), i && { read: r }, (s) => new uui(s));
  if (!n) return (i?.delete(e.filePath), null);
  let o;
  if ("head" in n) {
    let s = !d && _za(b_e(n.head), b_e(n.tail));
    if (
      ((o = {
        statKey: n.statKey ?? "",
        includeProgrammatic: d,
        isHidden: s,
        continuedIn: s ? void 0 : cNo(n.tail),
        hasTitleInTail: !s && $ae(n.tail, "custom-title") !== void 0,
      }),
      i?.delete(e.filePath),
      n.statKey !== void 0 && i !== void 0 && i.size < L)
    )
      i.set(e.filePath, o);
  } else o = n;
  if (o.isHidden) return null;
  if (o.continuedIn !== void 0 && (await v0r(e.filePath, o.continuedIn, l))) return null;
  let [c, f] = await Promise.all([
      o.hasTitleInTail ? void 0 : T0r(e.filePath, e.sessionId, l),
      e9n(e.filePath, e.sessionId, l),
    ]),
    t = o.row;
  if ("head" in n) {
    let s = R(e.sessionId, n, e.projectPath, c, f);
    if (
      ((t = {
        projectPath: e.projectPath,
        sidecarTitle: c,
        archiveRecord: f,
        info:
          s && i
            ? { ...s, summary: OE(s.summary), firstPrompt: s.firstPrompt && OE(s.firstPrompt) }
            : s,
        recordedCwd: s ? (VY(n.tail, "relocated", "relocatedCwd") ?? mfe(n.head, "cwd")) : void 0,
      }),
      (o.row = t),
      i !== void 0 && [...Object.values(s ?? {}), c, t.recordedCwd].join("").length > K)
    )
      i.delete(e.filePath);
  } else if (
    t === void 0 ||
    t.projectPath !== e.projectPath ||
    t.sidecarTitle !== c ||
    t.archiveRecord?.archived !== f?.archived ||
    t.archiveRecord?.atMs !== f?.atMs
  )
    return M(e, d, l, i);
  if (!t.info) return null;
  let { recordedCwd: a } = t;
  if (
    a !== void 0 &&
    e.projectPath !== void 0 &&
    !mpo(a, e.ownWorktrees, hTe()) &&
    (await ppo(a, e.projectPath, hTe(), ECt, HO(l)))
  )
    return null;
  return { ...t.info, lastModified: e.mtime || t.info.lastModified };
}
var b = 32;
async function gpl(e, d, l) {
  let i = await Nzn(e, !1, void 0, l);
  for (let r = 0; r < i.length; r += b) {
    let o = (
      await Promise.all(
        i.slice(r, r + b).map(async (c) => {
          let f = await pTe(c.filePath, qE(CS(c.filePath, l)));
          return f !== null &&
            cNo(f.tail) === d &&
            (await uNo(c.filePath, f.head, f.tail, f.size, l))
            ? c.filePath
            : void 0;
        }),
      )
    ).find((c) => c !== void 0);
    if (o !== void 0) return o;
  }
  return;
}
function k(e, d) {
  if (d.mtime !== e.mtime) return d.mtime - e.mtime;
  return d.sessionId < e.sessionId ? -1 : d.sessionId > e.sessionId ? 1 : 0;
}
async function B(e, d, l, i, r) {
  e.sort(k);
  let n = [],
    o = d && d > 0 ? d : 1 / 0,
    c = 0,
    f = new Set();
  for (let t = 0; t < e.length && n.length < o; ) {
    let a = Math.min(t + b, e.length),
      s = e.slice(t, a),
      u = await Promise.all(s.map((m) => M(m, i, r)));
    for (let m = 0; m < u.length && n.length < o; m++) {
      t++;
      let p = u[m];
      if (!p) continue;
      if (f.has(p.sessionId)) continue;
      if ((f.add(p.sessionId), c < l)) {
        c++;
        continue;
      }
      n.push(p);
    }
  }
  return n;
}
async function D(e, d, l, i = (n) => n(), r) {
  let n = Hl(b, (t) =>
      i(() => {
        let a = r?.get(t.filePath);
        return M(t, d, l, r, a?.includeProgrammatic === d ? a : void 0);
      }),
    ),
    o = await Promise.all(e.map((t) => n(t)));
  if (r !== void 0) {
    let t = new Set(e.map((a) => a.filePath));
    for (let a of r.keys()) if (!t.has(a)) r.delete(a);
  }
  let c = new Map();
  for (let t of o) {
    if (!t) continue;
    let a = c.get(t.sessionId);
    if (!a || t.lastModified > a.lastModified) c.set(t.sessionId, t);
  }
  let f = [...c.values()];
  return (
    f.sort((t, a) =>
      a.lastModified !== t.lastModified
        ? a.lastModified - t.lastModified
        : a.sessionId < t.sessionId
          ? -1
          : a.sessionId > t.sessionId
            ? 1
            : 0,
    ),
    f
  );
}
async function v(e, d, l, i, r) {
  let o = r !== void 0 && r.hoverRestOn && e.length > 1 ? { ...r, source: jrs(r.source) } : r,
    c = [],
    f = new Set();
  for (let s of e)
    for (let u of await oMe(s, o, l)) {
      let m = u;
      if (!f.has(m)) f.add(m), c.push({ projectDir: u, projectPath: s });
    }
  let t = T(c.length),
    a = [];
  for (let { projectDir: s, projectPath: u } of c) a.push(...(await Nzn(s, d, u, i, t)));
  return a;
}
async function H(e, d, l, i, r) {
  let n = await Wv(e, HO(r)),
    o = qE(e$(r)),
    c = pui(e, n),
    f;
  if (d)
    try {
      f = await zrn(n);
    } catch {
      f = [];
    }
  else f = [];
  if (f.length <= 1) return v(c, l, i, r, o);
  let t = !1,
    a = f.map((h) => {
      let g = mI(h),
        P = t ? g.toLowerCase() : g;
      return { path: h, exactName: P, truncatedPrefix: g.length > Fae ? P.slice(0, Fae) : void 0 };
    });
  a.sort((h, g) => g.exactName.length - h.exactName.length);
  let s = o !== void 0 && o.hoverRestOn ? await Grs(o.source) : null,
    u = s;
  if (u === null) {
    let h;
    try {
      h = await j(i, { withFileTypes: !0 });
    } catch {
      return v(c, l, i, r, void 0);
    }
    u = h.filter((g) => g.isDirectory()).map((g) => g.name);
  }
  let m = [],
    p = new Set(),
    w = T(u.length + c.length),
    S = [...c, ...f];
  for (let h of c) {
    let g =
      o !== void 0 && o.hoverRestOn && s !== null ? await mui(h, s, t, o) : await oMe(h, void 0, i);
    for (let P of g) {
      let y = F(P),
        I = t ? y.toLowerCase() : y;
      if (p.has(I)) continue;
      p.add(I), m.push(...(await Nzn(P, l, h, r, w, S)));
    }
  }
  for (let h of u) {
    let g = t ? h.toLowerCase() : h;
    if (p.has(g)) continue;
    for (let { path: P, exactName: y, truncatedPrefix: I } of a)
      if (g === y || (I !== void 0 && g.startsWith(I + "-") && (await ban(C(i, h), P, t, o)))) {
        p.add(g), m.push(...(await Nzn(C(i, h), l, P, r, w, S)));
        break;
      }
  }
  return m;
}
async function E(e, d, l) {
  let i = e$(l),
    r = i !== void 0 ? await Grs(i) : null;
  if (r === null) {
    let c;
    try {
      c = await j(d, { withFileTypes: !0 });
    } catch {
      return [];
    }
    r = c.filter((f) => f.isDirectory()).map((f) => f.name);
  }
  let n = T(r.length);
  return (await Promise.all(r.map((c) => Nzn(C(d, c), e, void 0, l, n)))).flat();
}
async function ypl(e, d, l = Ep()) {
  let i = ae() ? d : void 0,
    { dir: r, limit: n, offset: o, includeWorktrees: c, includeProgrammatic: f } = e ?? {},
    t = o ?? 0,
    a = f ?? !0,
    s = (n !== void 0 && n > 0) || t > 0,
    u = r ? await H(r, c ?? !0, s, l, i) : await E(s, l, i),
    m = e?.onlySessionId,
    p = m === void 0 ? u : u.filter((w) => w.sessionId === m);
  if (!s) return D(p, a, i, e?.paceRead, m === void 0 ? e?.keptReads : void 0);
  return B(p, n, t, a, i);
}
export { Nzn, gpl, ypl };
