// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t6 } from "/$bunfs/root/chunk-we8hdwty.js";
import { t, y, di, i$n } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { wU } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { Jct, Ep, Ak } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Lz, fM, ap, FS, Que } from "/$bunfs/root/chunk-dp4gr656.js";
import { z9o } from "/$bunfs/root/chunk-c0s22hs4.js";
import {
  Tue,
  Wlo,
  TDa,
  Glo,
  ADa,
  Gon,
  zlo,
  yEt,
  CDa,
  g1t,
  zon,
  y1t,
  O9o,
  ODa,
  roi,
} from "/$bunfs/root/chunk-d7efc7v9.js";
import { XPe, Pn, dh, tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { geo } from "/$bunfs/root/chunk-472q6bep.js";
import { eA } from "/$bunfs/root/chunk-ya42mwdb.js";
import { Sb, Tc, Krs, VRd, qRd } from "/$bunfs/root/chunk-955dbcg4.js";
var Ae = "allow_usage_transcript_scan",
  Le = "allow_skill_doctor_transcript_scan",
  ke = "allow_stats_transcript_scan",
  we = {
    policy: Ae,
    hipaaReason:
      "Not shown under your organization's policy: this breakdown is built by scanning the session transcripts saved on this machine.",
  },
  xe = {
    policy: Le,
    hipaaReason:
      "Not shown under your organization's policy: measured by scanning the session transcripts saved on this machine.",
  },
  Ne = {
    policy: ke,
    hipaaReason:
      "Not shown under your organization's policy: these stats are built by scanning the session transcripts saved on this machine.",
  };
function F(e) {
  if (Pn(e.policy)) return { allowed: !0 };
  if (tl(e.policy) === "org_denied" && t6().includes("hipaa"))
    return { allowed: !1, reason: e.hipaaReason };
  let { featureLabel: n, verb: o } = XPe(e.policy);
  return { allowed: !1, reason: dh(e.policy, n, o) ?? `${n} ${o} unavailable right now.` };
}
function uet() {
  return F(we);
}
function aCo() {
  return F(xe);
}
function ebr() {
  return F(Ne);
}
import { readdir as Y, stat as Ie } from "fs/promises";
import { extname as te, join as P, sep as q } from "path";
var F_l = 2.5;
function J() {
  return {
    lastRequest: void 0,
    lastContext: 0,
    carriedTokens: 0,
    firstPromptBytes: 0,
    startTokens: 0,
    pendingToolResultBytes: 0,
    largeToolResultTokens: 0,
  };
}
function H(e, n) {
  if (e.lastRequest === void 0) e.firstPromptBytes += n;
}
function lCo(e) {
  return e / 2.5 > 1e4;
}
function Z(e, n) {
  if (lCo(n)) e.pendingToolResultBytes += n;
}
function ee(e, n) {
  let o = n.cached + n.cacheCreate + n.uncached;
  if (n.uuid === e.lastRequest) e.carriedTokens = Math.max(e.carriedTokens, o + n.output);
  else {
    if (e.lastRequest === void 0) e.startTokens = o - Math.round(e.firstPromptBytes / 2.5);
    else if (o < e.lastContext)
      e.largeToolResultTokens = Math.max(0, e.largeToolResultTokens - (e.lastContext - o));
    else {
      let s = Math.min(o - e.carriedTokens, e.pendingToolResultBytes / 2.5);
      if (s > 1e4) e.largeToolResultTokens += s;
    }
    (e.startTokens = Math.min(e.startTokens, o)),
      (e.lastRequest = n.uuid),
      (e.lastContext = o),
      (e.carriedTokens = o + n.output),
      (e.pendingToolResultBytes = 0);
  }
  (n.largeToolResultTokens = e.largeToolResultTokens),
    (n.alwaysOnTokens = !n.isSubagent && e.startTokens > 40000 ? e.startTokens : 0);
}
var K = 604800000;
var D = 4,
  de = 4194304,
  Be = de,
  ne = 262144,
  ve = 1000,
  Pe = 8000,
  De = 134217728,
  Ue = 1e5,
  Fe = 150000,
  He = 3,
  Ke = 0.5,
  qe = 300000,
  Ge = 4,
  We = 8,
  Ye = `${q}subagents${q}${geo}${q}`,
  d = new TextEncoder(),
  $e = d.encode('"type":"assistant"'),
  je = d.encode('"usage":{'),
  pe = d.encode('"timestamp":"'),
  ze = d.encode('"sessionId":"'),
  Xe = d.encode('"model":"'),
  Ve = d.encode('"requestId":"'),
  $Es = d.encode('"id":"'),
  Qe = d.encode("msg_"),
  fe = d.encode('"uuid":"'),
  Je = d.encode('"input_tokens":'),
  Ze = d.encode('"output_tokens":'),
  et = d.encode('"cache_creation_input_tokens":'),
  tt = d.encode('"cache_read_input_tokens":'),
  nt = d.encode('"isSidechain":true'),
  ot = d.encode('"isSidechain": true'),
  st = d.encode('"effort":"max"'),
  rt = d.encode('"attribution'),
  it = d.encode('"attributionAgent":"'),
  ct = d.encode('"attributionSkill":"'),
  at = d.encode('"attributionPlugin":"'),
  ut = d.encode('"attributionMcpServer":"'),
  nFi = d.encode('"type":"user"'),
  G = d.encode('"isMeta":true'),
  lt = d.encode('"subtype":"scheduled_task_fire"'),
  dt = d.encode('"taskId":"'),
  W = d.encode('"scheduledTaskId":"'),
  pt = d.encode('"scheduledFireId":"'),
  oFi = d.encode('"type":"tool_result"'),
  rFi = d.encode('"toolUseResult":'),
  ft = d.encode('"turnCompanion":true'),
  mt = d.encode(`"text":"${eA.slice(0, -1)}`),
  oe = d.encode('"content":"['),
  _t = d.encode(" prior /loop wakeup"),
  Tt = d.encode('"isCompactSummary":true'),
  St = [d.encode('"subtype":"compact_boundary"'), ...[]],
  gt = d.encode('"type":"attachment"'),
  Rt = d.encode('"attachment":{"type":"file"'),
  Et = d.encode('"type":"queued_command"'),
  Ct = d.encode('"origin":{'),
  ht = d.encode('"origin":{"kind":"human"'),
  yt = d.encode('"promptSource":"'),
  bt = d.encode('"type":"system"'),
  Mt = d.encode('"subtype":"local_command"'),
  x = (e) => [d.encode(`"content":"<${e}>`), d.encode(`"text":"<${e}>`)],
  se = [...x("command-message"), ...x("command-name")],
  Ot = x(Que),
  re = [...x(ap), ...x(FS)],
  At = [...x(Lz), ...x(fM)],
  k = (e, n, o) => n.some((s) => Ak(e, s, 0, o) >= 0),
  Lt = [d.encode(`"content":${y(Tue).slice(0, -1)}`), d.encode(`"text":${y(Tue).slice(0, -1)}`)],
  me = (e, n = !1) => {
    let o = n ? y(e) : y(e).slice(0, -1);
    return [d.encode(`"content":${o}`), d.encode(`"text":${o}`)];
  },
  kt = [...TDa.map((e) => `${e}${Wlo}`), Glo, ADa, Gon, z9o, zlo, O9o, ODa]
    .filter((e) => e.length > 0)
    .flatMap((e) => me(e)),
  wt = [yEt, CDa, g1t, zon, y1t, ...roi].flatMap((e) => me(e, !0)),
  xt = d.encode('"cron":"'),
  Nt = d.encode('"prompt":"'),
  It = d.encode('"taskKind":"loop"'),
  Bt = d.encode('"content":"'),
  vt = d.encode('"text":"'),
  U = 34,
  Pt = d.encode('"'),
  _e = 92,
  Dt = 123,
  ie = 125,
  Ut = 91,
  Ft = 93,
  j = 48,
  Te = 57;
function Mle(e, n, o, s) {
  let r = Ak(e, n, o, s);
  if (r < 0) return;
  let c = r + n.length,
    a = Ak(e, Pt, c, e.length);
  return e.toString("utf8", c, a < 0 || a > s ? s : a);
}
function rKn(e, n, o, s, r) {
  let c = Ak(e, n, o, s);
  if (c < 0) return;
  let a = c + n.length,
    l = a,
    _ = Math.min(s, a + r);
  while (l < _ && e[l] !== U) {
    if (e[l] === _e) l++;
    l++;
  }
  let u = l >= _;
  if (l > _) l = _ - 1;
  if (u) l = Ht(e, a, l);
  let p = e.toString("utf8", a, l);
  if (u) p = p.replace(/(^|[^\\])((?:\\\\)*)\\u[0-9a-fA-F]{0,3}$/, "$1$2");
  try {
    let g = di(`"${p}"`);
    return typeof g === "string" ? g : void 0;
  } catch {
    return;
  }
}
function Ht(e, n, o) {
  let s = o;
  while (s > n && (e[s - 1] & 192) === 128) s--;
  if (s === n) return n;
  let r = e[s - 1],
    c = r >= 240 ? 4 : r >= 224 ? 3 : r >= 192 ? 2 : 1;
  return o - (s - 1) < c ? s - 1 : o;
}
function Kt(e, n, o) {
  let s = n;
  while (!0) {
    if (((s = Ak(e, $Es, s, o)), s < 0)) return;
    let r = s + $Es.length;
    if (Ak(e, Qe, r, r + 4) === r) {
      let c = r;
      while (c < o && e[c] !== U) c++;
      return e.toString("utf8", r, c);
    }
    s = r;
  }
}
function I(e, n, o, s) {
  let r = Ak(e, n, o, s);
  if (r < 0) return 0;
  let c = r + n.length,
    a = 0;
  while (c < s && e[c] >= j && e[c] <= Te) (a = a * 10 + (e[c] - j)), c++;
  return a;
}
function qt(e) {
  if (!e) return 3;
  let n = e.toLowerCase();
  if (n.includes("fable")) return 10;
  if (n.includes("opus")) return 5;
  if (n.includes("haiku")) return 1;
  return 3;
}
function sFi(e) {
  return (e.cached + e.uncached * 10 + e.cacheCreate * 12.5 + e.output * 50) * e.modelTier;
}
async function $_l(e, n) {
  let o = Date.now() - K,
    s = Date.now() - 86400000,
    r = ce(),
    c = ce();
  return (
    await Se(
      o,
      (a) => {
        if ((ue(c, a), a.ts >= s)) ue(r, a, s);
      },
      e,
      (a) => {
        if ((ae(c, a), a.ts >= s)) ae(r, a);
      },
      n,
    ),
    { day: le(r), week: le(c) }
  );
}
async function Se(e, n, o, s, r) {
  if (o) return Gt(o, e, n, s, r);
  let c = Ep(),
    a;
  try {
    a = await Y(c);
  } catch (S) {
    if (_n(S)) return;
    throw S;
  }
  let _ = (await Promise.all(a.map((S) => zt(P(c, S))))).flat(),
    u = Re(n, s),
    p = [],
    g = ge();
  for (let S = 0; S < _.length; S += D) {
    let R = _.slice(S, S + D),
      A = R.map(() => r && be(r()));
    (await Promise.all(R.map((w, L) => Xt(w, e, A[L], p, g)))).forEach((w, L) => {
      u(w), A[L]?.end(w);
    });
  }
}
function ge() {
  let e = ve;
  return () => {
    if (--e === 0) {
      e = Pe;
      try {
        if (typeof Bun < "u" && process.memoryUsage().heapUsed <= De) Bun.gc(!1);
      } catch {}
    }
  };
}
function Re(e, n) {
  let o = new Set(),
    s = (r) => {
      if (!r) return !0;
      if (o.has(r)) return !1;
      return (o.add(r), !0);
    };
  return (r) => {
    for (let c of r.records) if (s(c.uuid)) e(c);
    if (n) {
      for (let c of r.fires) if (s(c.uuid)) n(c);
    }
  };
}
async function Gt(e, n, o, s, r) {
  let c = [],
    a = Krs(),
    l = await Tc(
      (R) =>
        e.listEntries(
          { namespace: "transcript" },
          { skipScopeStats: !0, ...(R !== void 0 && { cursor: R }) },
        ),
      (R) => {
        for (let A of R) {
          let b = Jct(A, Hr);
          if (b !== void 0) c.push(b);
        }
      },
      { budget: a },
    );
  X("project", l, a);
  let u = (await Promise.all(c.map((R) => Wt(e, R, n, a)))).flat(),
    p = Re(o, s),
    g = ge();
  for (let R = 0; R < u.length; R += D) {
    let A = u.slice(R, R + D),
      b = A.map(() => r && be(r()));
    (await Promise.all(A.map((L, f) => Yt(e, L, n, b[f], g)))).forEach((L, f) => {
      p(L), b[f]?.end(L);
    });
  }
  let S = qRd(a);
  if (S > 0)
    t(
      `foldRecentRecords: ${S} more v5 listings were cut short after the scan's ${Sb}-page budget ran out`,
    );
}
async function Wt(e, n, o, s) {
  let r = [],
    c = [],
    a = await Tc(
      (p) =>
        e.listEntries(
          { namespace: "transcript", projectKey: n },
          { skipScopeStats: !0, ...(p !== void 0 && { cursor: p }) },
        ),
      (p) => {
        for (let g of p)
          if (g.kind === "key") Ce(r, g);
          else if (
            g.scope.namespace === "transcript" &&
            g.scope.sessionId !== void 0 &&
            Hr(g.scope.sessionId)
          )
            c.push(g.scope.sessionId);
      },
      { budget: s },
    );
  X("session", a, s);
  let l = new Map();
  for (let p of r)
    if (p.key.namespace === "transcript" && p.key.agentId === void 0 && p.key.journal !== !0)
      l.set(p.key.sessionId, p.mtimeMs);
  let _ = c.filter((p) => (l.get(p) ?? 1 / 0) >= o),
    u = await Promise.all(_.map((p) => Ee(e, n, p, s)));
  return r.concat(u.flat());
}
async function Ee(e, n, o, s, r) {
  let c = [],
    a = [],
    l = await Tc(
      (u) =>
        e.listEntries(
          {
            namespace: "transcript",
            projectKey: n,
            sessionId: o,
            ...(r !== void 0 && { agentRelPath: r }),
          },
          { skipScopeStats: !0, ...(u !== void 0 && { cursor: u }) },
        ),
      (u) => {
        for (let p of u)
          if (p.kind === "key") {
            if (
              p.key.namespace === "transcript" &&
              (p.key.agentId !== void 0 || p.key.journal === !0)
            )
              Ce(c, p);
          } else if (
            p.scope.namespace === "transcript" &&
            p.scope.agentRelPath !== void 0 &&
            p.scope.agentRelPath.length > (r?.length ?? 0)
          )
            a.push(p.scope.agentRelPath);
      },
      { budget: s },
    );
  X("subagent", l, s);
  let _ = await Promise.all(a.map((u) => Ee(e, n, o, s, u)));
  return c.concat(_.flat());
}
function X(e, n, o) {
  let s = VRd(n, o);
  if (n.status === "error") t(`foldRecentRecords: v5 ${e} listing failed: ${n.error.code}`);
  else if (s === "first-truncation")
    t(
      `foldRecentRecords: v5 ${e} listing cut short (the scan's ${Sb}-page budget is spent); keeping what was listed`,
    );
}
function Ce(e, n) {
  if (
    n.kind === "key" &&
    n.key.namespace === "transcript" &&
    n.size !== void 0 &&
    n.mtimeMs !== void 0
  )
    e.push({ key: n.key, size: n.size, mtimeMs: n.mtimeMs });
}
async function Yt(e, n, o, s, r) {
  let c = he();
  if (n.mtimeMs >= o)
    await $t(
      e,
      n,
      ye(c, o, n.key.namespace === "transcript" && n.key.agentRelPath?.[0] === geo, s, r),
    );
  return c;
}
async function $t(e, n, o) {
  let { key: s } = n,
    r = n.size <= de,
    c = 0,
    a = [],
    l = 0;
  while (!0) {
    let _ = await e.read([r ? s : { key: s, offset: c, length: Be }]);
    if (!_.ok) {
      t(`readRecordsFromStream: v5 read failed: ${_.error.code}`);
      return;
    }
    let u = _.value.items[0];
    if (!u.found) return;
    let p = Buffer.from(u.value.buffer, u.value.byteOffset, u.value.byteLength),
      g = 0;
    while (g < p.length) {
      let S = p.indexOf(10, g);
      if (S === -1) {
        a.push(Buffer.from(p.subarray(g))), (l += p.length - g);
        break;
      }
      if (l === 0) o(p.subarray(g, S));
      else o(Buffer.concat([...a, p.subarray(g, S)], l + (S - g))), (a = []), (l = 0);
      g = S + 1;
    }
    if (((c += u.value.byteLength), r || u.value.byteLength === 0 || c >= u.totalBytes)) break;
  }
  if (l > 0) o(a.length === 1 && a[0] !== void 0 ? a[0] : Buffer.concat(a, l));
}
function jt(e, n) {
  if (!n.attributionSkill) return;
  e.set(
    n.attributionSkill,
    (e.get(n.attributionSkill) ?? 0) + n.cached + n.cacheCreate + n.uncached + n.output,
  );
}
async function U_l(e) {
  let n = Date.now() - K,
    o = new Map();
  return (await Se(n, (s) => jt(o, s), e), o);
}
async function zt(e) {
  let n;
  try {
    n = await Y(e, { withFileTypes: !0 });
  } catch (c) {
    if (_n(c)) return [];
    throw c;
  }
  let o = [],
    s = [];
  for (let c of n)
    if (c.isFile() && te(c.name) === ".jsonl") o.push(P(e, c.name));
    else if (c.isDirectory()) s.push(c.name);
  let r = await Promise.all(
    s.map(async (c) => {
      let a = P(e, c, "subagents");
      try {
        return (await Y(a, { recursive: !0 }))
          .filter((_) => te(_) === ".jsonl")
          .map((_) => P(a, _));
      } catch (l) {
        if (_n(l)) return [];
        throw l;
      }
    }),
  );
  for (let c of r) for (let a of c) o.push(a);
  return o;
}
async function Xt(e, n, o, s, r) {
  let c = he();
  return (await Vt(e, n, ye(c, n, e.includes(Ye), o, r), s), c);
}
async function Vt(e, n, o, s) {
  let r;
  try {
    r = await Ie(e);
  } catch (a) {
    if (_n(a)) return;
    throw a;
  }
  if (!r.isFile() || r.mtimeMs < n) return;
  let c = r.size > ne ? ne : void 0;
  try {
    for await (let a of i$n(e, c, s)) o(a);
  } catch (a) {
    if (_n(a)) return;
    throw a;
  }
}
function he() {
  return { records: [], fires: [] };
}
function ye(e, n, o, s, r) {
  let c = Jt(e, n, o);
  return (a) => {
    let l = Ak(a, $e, 0, a.length) >= 0;
    c(a, l), s?.line(a, e, l), r?.();
  };
}
function be(e) {
  let n = !0,
    o = (s) => {
      if (!n) return;
      try {
        s();
      } catch (r) {
        (n = !1), i(r);
      }
    };
  return { line: (s, r, c) => o(() => e.line(s, r, c)), end: (s) => o(() => e.end(s)) };
}
var Qt = /<command-name>([^<]{1,200})<\/command-name>/,
  V = 200,
  z = 6 * V;
function Jt(e, n, o) {
  let s = 0,
    r = [],
    c = [],
    a = 0,
    l = J(),
    _ = !0,
    u,
    p = new Map(),
    g = () => {
      s++, (c = []), (a = 0), (_ = !1);
    },
    S = () => {
      s++, (c = []), (a = 0), (_ = !0), (b = void 0), (u = void 0);
    },
    R = () => {
      if (!u) return;
      if (((a = Math.max(0, a - 1)), u.run)) e.fires.pop(), c.pop();
      if (u.fire && u.fire.taskId === void 0) r.unshift(u.fire);
      u = void 0;
    },
    A = () => {
      if (u?.isCommandRecord) R(), S();
    },
    b,
    w = (f, M) => {
      let m = Mle(f, pt, 0, M);
      if (m !== void 0) {
        let C = r.findIndex((O) => O.uuid === m);
        return C < 0 ? void 0 : r.splice(C, 1)[0];
      }
      let T = Mle(f, W, 0, M);
      if (T !== void 0) {
        let C = r.findLastIndex((h) => h.taskId === T);
        if (C < 0) return;
        let O = r[C];
        return ((r = r.filter((h) => h.taskId !== T)), O);
      }
      if (!(Ak(f, Ct, 0, M) < 0 && (Ak(f, G, 0, M) >= 0 || k(f, se, M)))) {
        r = r.filter((C) => C.taskId !== void 0);
        return;
      }
      if (r[0]?.taskId === void 0) return r.shift();
      return;
    },
    L = (f, M) =>
      Ak(f, G, 0, M) >= 0 &&
      (kt.some((m) => Ak(f, m, 0, M) >= 0) || wt.some((m) => Ak(f, m, 0, M) >= 0));
  return (f, M) => {
    let m = f.length;
    if (M) {
      let T = on(f, 0, m, o);
      if (((_ = !0), (u = void 0), T)) {
        ee(l, T);
        let E = p.get(T.isSubagent);
        if (E?.cached === T.cached && E.cacheCreate === T.cacheCreate && E.uncached === T.uncached)
          T.recached = E.recached;
        else if (E)
          T.recached = Math.min(T.cacheCreate, Math.max(0, E.cached + E.cacheCreate - T.cached));
        p.set(T.isSubagent, T);
      }
      if (T && T.ts >= n) {
        if (a > 1 && c.length > 0) {
          let E = 1 / a;
          T.loopShares = c.map((C) => ({ ...C, share: E }));
        } else if (c[0]) (T.loop = c[0].loop), (T.loopFireTs = c[0].fireTs);
        e.records.push(T);
      }
      return;
    }
    if (Ak(f, nFi, 0, m) >= 0) {
      let T = Ak(f, oFi, 0, m);
      if (T < 0) H(l, m);
      else if (lCo(m - T)) {
        let Q = Ak(f, rFi, T, m);
        Z(l, (Q < 0 ? m : Q) - T);
      }
      if (
        T >= 0 ||
        Ak(f, ft, 0, m) >= 0 ||
        Ak(f, Tt, 0, m) >= 0 ||
        k(f, At, m) ||
        Zt(f, m) ||
        L(f, m)
      )
        return;
      if (Ak(f, mt, 0, m) >= 0) {
        S();
        return;
      }
      let E = Ak(f, G, 0, m) >= 0;
      if (E && k(f, Lt, m)) {
        if ((R(), a === 0)) S();
        return;
      }
      if (k(f, re, m)) {
        A();
        return;
      }
      let C = k(f, se, m);
      if (k(f, Ot, m) || (E && !C && Ak(f, yt, 0, m) < 0 && Ak(f, W, 0, m) < 0)) return;
      let O = Ak(f, ht, 0, m) >= 0 || (!E && !C && Ak(f, W, 0, m) < 0),
        h = w(f, m);
      if (h?.openBatch === s && !_ && a > 0) S();
      if (_ || O) g();
      if ((a++, (u = { fire: h, run: !1, isCommandRecord: C }), !h)) {
        b = void 0;
        return;
      }
      let N = h.loop ?? nn(f, m);
      if (!N) return;
      if (!N.isDynamic) b = void 0;
      if (h.ts < n) return;
      e.fires.push({ ts: h.ts, uuid: h.uuid, loop: N }),
        c.push({ loop: N, fireTs: h.ts }),
        (u.run = !0);
      return;
    }
    if (k(f, St, m)) {
      p.clear();
      return;
    }
    if (l.lastRequest === void 0 && Ak(f, Rt, 0, m) >= 0) {
      H(l, m);
      return;
    }
    if (Ak(f, bt, 0, m) >= 0 && Ak(f, Mt, 0, m) >= 0 && k(f, re, m)) {
      A();
      return;
    }
    if (Ak(f, gt, 0, m) >= 0 && Ak(f, Et, 0, m) >= 0) {
      S();
      return;
    }
    if (Ak(f, lt, 0, m) >= 0) {
      let T = Mle(f, pe, 0, m),
        E = T ? Date.parse(T) : NaN;
      if (Number.isNaN(E)) return;
      let C = rKn(f, Nt, 0, m, z),
        O = C ? wU(C, V) : void 0,
        h = Ak(f, It, 0, m) >= 0;
      if (O && h) (b ??= O), (O = b);
      r.push({
        ts: E,
        openBatch: a > 0 && !_ ? s : void 0,
        uuid: Mle(f, fe, 0, m) ?? "",
        taskId: Mle(f, dt, 0, m),
        loop: O ? { prompt: O, cron: tn(rKn(f, xt, 0, m, en)), isDynamic: h } : null,
      });
    }
  };
}
function Zt(e, n) {
  let o = Ak(e, oe, 0, n);
  if (o < 0) return !1;
  let s = o + oe.length,
    r = s;
  while (s < n && e[s] >= j && e[s] <= Te) s++;
  return s > r && Ak(e, _t, s, n) === s;
}
var Me = 64,
  en = 6 * Me;
function tn(e) {
  return e === void 0 ? void 0 : wU(e, Me);
}
function nn(e, n) {
  let o = rKn(e, Bt, 0, n, z) ?? rKn(e, vt, 0, n, z);
  if (!o) return null;
  let s = o.match(Qt)?.[1],
    r = wU(s ?? o, V);
  return r ? { prompt: r, cron: void 0, isDynamic: !1 } : null;
}
function on(e, n, o, s) {
  if (Ak(e, je, n, o) < 0) return;
  let r = Mle(e, pe, n, o),
    c = Mle(e, ze, n, o);
  if (!r || !c) return;
  let a = Date.parse(r);
  if (Number.isNaN(a)) return;
  let l = I(e, Je, n, o),
    _ = I(e, Ze, n, o),
    u = I(e, et, n, o),
    p = I(e, tt, n, o);
  if (l + _ + u + p === 0) return;
  let g = Ak(e, rt, n, o) >= 0,
    S = Mle(e, Xe, n, o);
  return {
    ts: a,
    sessionId: c,
    cached: p,
    cacheCreate: u,
    recached: 0,
    uncached: l,
    output: _,
    isSubagent: Ak(e, nt, n, o) >= 0 || Ak(e, ot, n, o) >= 0,
    isMaxEffort: sn(e.subarray(n, o), st),
    isWorkflow: s,
    alwaysOnTokens: 0,
    largeToolResultTokens: 0,
    modelTier: qt(S),
    model: S,
    uuid: Mle(e, Ve, n, o) ?? Kt(e, n, o) ?? Mle(e, fe, n, o) ?? "",
    ...(g && {
      attributionAgent: Mle(e, it, n, o),
      attributionSkill: Mle(e, ct, n, o),
      attributionPlugin: Mle(e, at, n, o),
      attributionMcpServer: Mle(e, ut, n, o),
    }),
  };
}
function sn(e, n) {
  let o = e.lastIndexOf(ie);
  for (let s = e.lastIndexOf(n); s >= 0; s = s === 0 ? -1 : e.lastIndexOf(n, s - 1)) {
    let r = 1,
      c = !1,
      a = s + n.length;
    for (; a < e.length && r > 0; a++) {
      let l = e[a];
      if (c) {
        if (l === _e) a++;
        else if (l === U) c = !1;
      } else if (l === U) c = !0;
      else if (l === Dt || l === Ut) r++;
      else if (l === ie || l === Ft) r--;
    }
    if (r === 0 && a - 1 === o) return !0;
  }
  return !1;
}
function ce() {
  return {
    totalCost: 0,
    requestCount: 0,
    cacheMissCost: 0,
    cacheMissCount: 0,
    longCtxCost: 0,
    longCtxCount: 0,
    maxEffortCost: 0,
    maxEffortCount: 0,
    workflowCost: 0,
    workflowCount: 0,
    alwaysOnCost: 0,
    alwaysOnCount: 0,
    largeToolResultCost: 0,
    largeToolResultCount: 0,
    sessions: new Map(),
    buckets: new Map(),
    byAgent: new Map(),
    bySkill: new Map(),
    byPlugin: new Map(),
    byMcpServer: new Map(),
    loops: new Map(),
  };
}
function Oe(e, n) {
  let o = e.loops.get(n.prompt);
  if (!o)
    (o = {
      prompt: n.prompt,
      cron: n.cron,
      isDynamic: n.isDynamic,
      runs: 0,
      tokens: 0,
      lastRunMs: 0,
    }),
      e.loops.set(n.prompt, o);
  return o;
}
function ae(e, n) {
  let o = Oe(e, n.loop);
  if ((o.runs++, n.ts >= o.lastRunMs))
    (o.lastRunMs = n.ts), (o.cron = n.loop.cron ?? o.cron), (o.isDynamic = n.loop.isDynamic);
}
function B(e, n, o) {
  if (n) e.set(n, (e.get(n) ?? 0) + o);
}
function ue(e, n, o = -1 / 0) {
  let s = sFi(n);
  if (((e.totalCost += s), e.requestCount++, n.attributionAgent))
    B(e.byAgent, n.attributionSkill ?? n.attributionAgent, s);
  else B(e.bySkill, n.attributionSkill, s);
  if (
    (B(e.byPlugin, n.attributionPlugin, s),
    B(e.byMcpServer, n.attributionMcpServer, s),
    n.loop || n.loopShares)
  ) {
    let u = n.cached + n.cacheCreate + n.uncached + n.output;
    for (let { loop: p, fireTs: g, share: S } of n.loopShares ?? [
      { loop: n.loop, fireTs: n.loopFireTs ?? n.ts, share: 1 },
    ])
      if (g >= o) Oe(e, p).tokens += u * S;
  }
  let r = n.cached + n.cacheCreate + n.uncached;
  if (n.uncached + n.recached > Ue) (e.cacheMissCost += s), e.cacheMissCount++;
  if (r > Fe) (e.longCtxCost += s), e.longCtxCount++;
  if (n.isMaxEffort) (e.maxEffortCost += s), e.maxEffortCount++;
  if (n.isWorkflow) (e.workflowCost += s), e.workflowCount++;
  let c = s - n.output * 50 * n.modelTier;
  if (n.alwaysOnTokens > 0)
    (e.alwaysOnCost += c * Math.min(1, n.alwaysOnTokens / r)), e.alwaysOnCount++;
  if (n.largeToolResultTokens > 0)
    (e.largeToolResultCost += c * Math.min(1, n.largeToolResultTokens / r)),
      e.largeToolResultCount++;
  let a = e.sessions.get(n.sessionId);
  if (!a)
    (a = { cost: 0, requests: 0, subCost: 0, subCount: 0, hours: new Set() }),
      e.sessions.set(n.sessionId, a);
  if (((a.cost += s), a.requests++, n.isSubagent)) (a.subCost += s), a.subCount++;
  a.hours.add(Math.floor(n.ts / 3600000));
  let l = Math.floor(n.ts / qe),
    _ = e.buckets.get(l);
  if (!_) (_ = { sids: new Set(), cost: 0, count: 0 }), e.buckets.set(l, _);
  _.sids.add(n.sessionId), (_.cost += s), _.count++;
}
function le(e) {
  let n = 0,
    o = 0,
    s = 0;
  for (let u of e.buckets.values())
    if (((s = Math.max(s, u.sids.size)), u.sids.size >= Ge)) (n += u.cost), (o += u.count);
  let r = 0,
    c = 0,
    a = 0,
    l = 0;
  for (let u of e.sessions.values()) {
    if (u.subCount >= He || (u.cost > 0 && u.subCost / u.cost > Ke)) (r += u.cost), c++;
    if (u.hours.size >= We) (a += u.cost), l++;
  }
  let _ = [
    { key: "cache_miss", cost: e.cacheMissCost, count: e.cacheMissCount },
    { key: "long_context", cost: e.longCtxCost, count: e.longCtxCount },
    { key: "subagent_heavy", cost: r, count: c },
    { key: "high_parallel", cost: n, count: o },
    { key: "cron", cost: a, count: l },
    { key: "max_effort", cost: e.maxEffortCost, count: e.maxEffortCount },
    { key: "workflow", cost: e.workflowCost, count: e.workflowCount },
    { key: "always_on_context", cost: e.alwaysOnCost, count: e.alwaysOnCount },
    { key: "large_tool_results", cost: e.largeToolResultCost, count: e.largeToolResultCount },
  ];
  return (
    _.sort((u, p) => p.cost - u.cost),
    {
      totalCost: e.totalCost,
      requestCount: e.requestCount,
      sessionCount: e.sessions.size,
      behaviors: _,
      agents: v(e.byAgent, e.totalCost),
      skills: v(e.bySkill, e.totalCost),
      plugins: v(e.byPlugin, e.totalCost),
      mcpServers: v(e.byMcpServer, e.totalCost),
      loops: [...e.loops.values()]
        .map((u) => ({ ...u, tokens: Math.round(u.tokens) }))
        .sort((u, p) => p.tokens - u.tokens),
      peakParallel: s,
    }
  );
}
function v(e, n) {
  if (e.size === 0 || n === 0) return [];
  return [...e.entries()]
    .sort((o, s) => s[1] - o[1])
    .map(([o, s]) => ({ name: o, pct: Math.round((s / n) * 100) }))
    .filter((o) => o.pct > 0);
}
export { uet, aCo, ebr, F_l, lCo, $Es, nFi, oFi, rFi, Mle, rKn, sFi, $_l, U_l };
