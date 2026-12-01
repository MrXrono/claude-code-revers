// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { HJn } from "/$bunfs/root/chunk-zj3ykcev.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { hF } from "/$bunfs/root/chunk-fec5znh0.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { rj } from "/$bunfs/root/chunk-0xf49qc0.js";
import { vse } from "/$bunfs/root/chunk-s47hvmxn.js";
import { p8l } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { mne, le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { cxo } from "/$bunfs/root/chunk-gg4bt52x.js";
import { pke, d8e, uze, rKo } from "/$bunfs/root/chunk-vdhp21md.js";
import { K9 } from "/$bunfs/root/chunk-mdyb8egw.js";
import { createHash as M } from "crypto";
import { readFile as U, stat as z, unlink as J } from "fs/promises";
function D4e(e, d, n) {
  return e.ver === d && (e.observers === void 0 || Object.hasOwn(e.observers, n));
}
function O(e, d, n) {
  return D4e(e.getArtifactReadObservation(d), n, e.agentId ?? "main") && !d8e(e.agentId, d, n);
}
function wvs(e) {
  return e.fileReadingLimits?.maxTokens ?? rj().maxTokens;
}
function R2n(e, d) {
  let n = wvs(d),
    t = [],
    o = 0,
    r = 0;
  while (r <= e.length) {
    let s = e.indexOf(
        `
`,
        r,
      ),
      g = s === -1 ? e.length : s;
    if ((o++, HJn(e.slice(r, g), "html") > n / 4)) t.push({ line: o, start: r, end: g });
    r = g + 1;
  }
  return {
    lines: o,
    unterminated: !e.endsWith(`
`),
    overlong: t,
  };
}
var T = 3,
  X = 8,
  Q = 32;
function kAo({ html: e, ver: d, shape: n, sent: t, recorded: o, lineCount: r = !0 }) {
  let s = (u) => u.toLocaleString("en-US"),
    g = n.unterminated ? n.lines : n.lines - 1,
    b = `version ${d}: ${s(Buffer.byteLength(e))} bytes${r ? `, ${s(g)} ${P(g, "line")}` : ""}`;
  if (n.overlong.length === 0)
    return `${b}, ${r ? "each" : "every line"} short enough to Read with offset/limit`;
  let p = (t !== void 0 && n.overlong.length <= Q ? t : void 0)?.replace(
      /\r\n/g,
      `
`,
    ),
    C;
  try {
    C = p === void 0 ? void 0 : rKo(p);
  } catch (u) {
    if (!(u instanceof uze)) throw u;
  }
  let x =
      p === void 0
        ? void 0
        : new Set([
            ...p.split(`
`),
            ...(C?.split(`
`) ?? []),
          ]),
    y = n.overlong.map((u) => {
      let B = e.slice(u.start, u.end).replace(/\r$/, ""),
        I = x === void 0 ? void 0 : x.has(B) ? "same" : "differs";
      return { line: u.line, chars: u.end - u.start, verdict: I };
    }),
    S = y.slice(0, T),
    R = y.slice(T),
    v = R.length,
    f = R.filter((u) => u.verdict === "differs"),
    H = v > 0 && R.every((u) => u.verdict === "same"),
    h = f.slice(0, X).map((u) => s(u.line)),
    m = f.length - h.length,
    w =
      f.length === 0
        ? H
          ? ", none differing from what you sent"
          : ""
        : `, of which ${P(f.length, "line")} ${h.join(", ")}${m > 0 ? ` and ${s(m)} more` : ""} ${f.length === 1 ? "differs" : "differ"} from what you sent`,
    L = (u) =>
      `line ${s(u.line)} (${s(u.chars)} characters${u.verdict === "differs" ? ", which differs from the content you sent" : u.verdict === "same" ? ", identical to a line you sent" : ""})`;
  return (
    `${b}; a single Read may not return ${S.map(L).join(", or ")}${v > 0 ? `, or ${s(v)} more such ${P(v, "line")}${w}` : ""}` +
    (o
      ? " \u2014 no whole Read of it is needed: Read the lines you need with offset/limit, and take those long lines from the saved file, never from your own copy"
      : "")
  );
}
async function Zmn(
  {
    filepath: e,
    persistId: d,
    html: n,
    slug: t,
    ver: o,
    confirmsResend: r,
    batch: s,
    heldSkipsRead: g,
  },
  b,
) {
  let l = b.agentId ?? "main",
    { lines: p, overlong: C } = R2n(n, b),
    x = C.length === 0,
    y = O(b, t, o),
    S = y && g ? "held" : "unverifiable",
    R = Dt(e),
    v;
  if (K()) vse("handover_read");
  else
    v = await hF(R).catch(() => {
      return;
    });
  if (v === void 0) return S === "held" ? "held" : "unexaminable";
  let f = M("sha256").update(n).digest("hex"),
    H = le().pendingHandoverReads,
    h = H.get(R),
    m = h !== void 0 && h.slug === t && h.ver === o && h.contentHash === f ? h : void 0;
  if (m !== void 0) m.mtimeMs = v;
  if (!x) return S;
  let w = y && g;
  if (m !== void 0) {
    if ((m.handedTo.add(l), w)) return (m.completedBy.add(l), "held");
    if (r) m.confirmsResendFor.set(l, s ?? "");
    else m.confirmsResendFor.delete(l);
    return (m.completedBy.delete(l), m.unrecordableBy.has(l) ? "unverifiable" : "pending");
  }
  let L = new Set();
  for (let [B, I] of H)
    if (I.slug === t) {
      for (let W of I.unrecordableBy) L.add(W);
      H.delete(B);
    }
  let u = !n.endsWith(`
`);
  return (
    H.set(R, {
      slug: t,
      ver: o,
      mtimeMs: v,
      totalLines: p,
      unterminated: u,
      contentHash: f,
      bytes: Buffer.byteLength(n),
      requiredLines: u ? p : p - 1,
      linesReturned: new Map(),
      linesPrepared: new Map(),
      completedBy: new Set(w ? [l] : []),
      handedTo: new Set([l]),
      unrecordableBy: L,
      persistId: d,
      confirmsResendFor: new Map(r ? [[l, s ?? ""]] : []),
    }),
    w ? "held" : L.has(l) ? "unverifiable" : "pending"
  );
}
async function USr(e, d, n) {
  for (let [t, o] of le().pendingHandoverReads)
    if (o.slug === e && o.ver === d) {
      let r = await hF(t).catch(() => {
        return;
      });
      return r !== void 0 && r !== o.mtimeMs
        ? { persistId: `${n}-${Date.now().toString(36)}`, editedCopy: t }
        : { persistId: o.persistId };
    }
  return { persistId: n };
}
async function Lqt(e, d) {
  let n = Dt(e),
    t = le().pendingHandoverReads,
    o = t.get(n);
  if (o === void 0) return;
  if (M("sha256").update(d).digest("hex") !== o.contentHash) {
    t.delete(n);
    return;
  }
  let r = await hF(n).catch(() => {
    return;
  });
  if (r !== void 0) o.mtimeMs = r;
}
function N(e, d, n) {
  for (let [t, o] of le().pendingHandoverReads)
    if (
      o.slug === d &&
      (n === void 0 || o.ver === n) &&
      o.handedTo.has(e) &&
      !o.completedBy.has(e) &&
      !o.unrecordableBy.has(e)
    )
      return [t, o];
  return;
}
function EHi(e, d, n) {
  return N(e ?? "main", d, n) !== void 0;
}
function _(e, d, n, t = !1) {
  let o = e.agentId ?? "main",
    r = N(o, d, n);
  if (r === void 0) return;
  let s = r[1];
  return G(s, e) || (!t && O(e, d, s.ver)) ? void 0 : r;
}
function bvs(e, d, n, { ignoreHold: t = !1 } = {}) {
  let o = _(e, d, n, t);
  return o === void 0 ? void 0 : k(o[0], o[1], e.agentId);
}
async function THi(e, d, n) {
  let t = _(e, d, n);
  if (t === void 0) return;
  let [o, r] = t,
    s;
  try {
    s = (await hF(o)) === r.mtimeMs ? "intact" : "changed";
  } catch (g) {
    s = q(g) ? "changed" : "unknown";
  }
  return { ...k(o, r, e.agentId), file: s };
}
function k(e, d, n) {
  return {
    path: e,
    slug: d.slug,
    ver: d.ver,
    lines: d.requiredLines,
    unterminated: d.unterminated,
    unread: D(d.linesReturned.get(n ?? "main") ?? [], d.requiredLines),
  };
}
function AHi(e, d, n) {
  let t = _(e, d, n);
  return t !== void 0 && V(t[1], e.agentId, e.agentId ?? "main") === void 0;
}
function CHi(e, d, n, t) {
  _(e, d, n)?.[1].confirmsResendFor.set(e.agentId ?? "main", t);
}
function kvs({ lines: e, unterminated: d, unread: n }) {
  let t = n.reduce((o, [r, s]) => o + s - r + 1, 0);
  return (
    `${e} ${P(e, "line")}` +
    (d
      ? `; the last has no trailing newline, so \`wc -l\` reports ${e - 1} \u2014 Read through line ${e} and leave the file as it is`
      : "") +
    (t > 0 && t < e
      ? `; you have not yet Read ${P(t, "line")} ${n.map(([o, r]) => (o === r ? `${o}` : `${o}-${r}`)).join(", ")}`
      : "")
  );
}
function Hqt(e, d, n, t) {
  let o = bvs(e, d, n, t);
  return o === void 0 ? "" : ` (${kvs(o)})`;
}
function D(e, d) {
  let n = [],
    t = 0;
  for (let [o, r] of F(e)) {
    if (o > t) n.push([t + 1, Math.min(o, d)]);
    if (((t = Math.max(t, r)), t >= d)) break;
  }
  if (t < d) n.push([t + 1, d]);
  return n;
}
async function RHi(e, d) {
  if ((le().pendingHandoverReads.delete(Dt(e)), p8l(d, e), K())) vse("handover_discard");
  else
    await J(e).then(
      () => cxo(e),
      () => {},
    );
}
var A = {
  artifactRead: void 0,
  remaining: void 0,
  commit: () => {
    return;
  },
};
async function rzd(e, d, n, t) {
  try {
    let o = le().pendingHandoverReads,
      r = o.get(e),
      s = d.agentId ?? "main";
    if (r === void 0 || n === void 0 || t.lineCount <= 0 || r.completedBy.has(s)) return A;
    if (Math.floor(t.mtimeMs) !== r.mtimeMs || t.totalLines !== r.totalLines)
      return (a("artifact_handover_read", "file_changed"), A);
    if (j(r, e, d)) return A;
    let g = [t.firstLine, t.firstLine + t.lineCount],
      b = await Z(e, r.bytes, r.contentHash);
    if (b === "changed") return (o.delete(e), a("artifact_handover_read", "file_changed"), A);
    if (b === "unreadable") a("artifact_handover_read", "file_unreadable");
    let l = b === "holds",
      p = (r.linesPrepared.get(s) ?? []).filter((f) => f.messageId === n),
      C = F([...(r.linesReturned.get(s) ?? []), ...p.map((f) => f.range), g]),
      x = E(C, r.requiredLines),
      y = { messageId: n, range: g };
    r.linesPrepared.set(s, [...p, y]);
    let S = () => {
        try {
          let f = r.linesPrepared.get(s) ?? [];
          if (o.get(e) !== r || r.completedBy.has(s) || !f.includes(y)) return;
          let H = f.filter((m) => m !== y);
          if (H.length > 0) r.linesPrepared.set(s, H);
          else r.linesPrepared.delete(s);
          let h = F([...(r.linesReturned.get(s) ?? []), g]);
          if (!l || !E(h, r.requiredLines)) {
            r.linesReturned.set(s, h);
            return;
          }
          return (
            r.linesReturned.delete(s),
            r.completedBy.add(s),
            Y(r, e, d, n, s) ? { slug: r.slug, ver: r.ver } : void 0
          );
        } catch (f) {
          i(f);
          return;
        }
      },
      R = !r.unrecordableBy.has(s),
      v = R && r.handedTo.has(s) && !O(d, r.slug, r.ver);
    return {
      artifactRead: x && l && R ? { slug: r.slug, ver: r.ver } : void 0,
      remaining: x || !v ? void 0 : { ...k(e, r, d.agentId), unread: D(C, r.requiredLines) },
      commit: S,
    };
  } catch (o) {
    return (i(o), A);
  }
}
function G(e, d) {
  let n = d.getArtifactReadObservation(e.slug).ver;
  return n !== void 0 && n !== e.ver && (K9(n, e.ver) ?? 0) > 0;
}
function j(e, d, n) {
  if (G(e, n))
    return (le().pendingHandoverReads.delete(d), a("artifact_handover_read", "superseded"), !0);
  return !1;
}
function F(e) {
  let d = e.map((t) => [t[0], t[1]]).sort((t, o) => t[0] - o[0]),
    n = [];
  for (let t of d) {
    let o = n.at(-1);
    if (o !== void 0 && t[0] <= o[1]) o[1] = Math.max(o[1], t[1]);
    else n.push(t);
  }
  return n;
}
function E(e, d) {
  let n = e[0];
  return n !== void 0 && n[0] <= 0 && n[1] >= d;
}
function V(e, d, n) {
  let t = le().refusedPublishBodies.get(mne(d, e.slug)),
    o = e.confirmsResendFor.get(n);
  return o !== void 0 && (t === void 0 || t.batch !== o) ? void 0 : t;
}
function Y(e, d, n, t, o) {
  if (j(e, d, n)) return !1;
  let r = V(e, n.agentId, o),
    s = r?.observedFrom;
  try {
    n.setArtifactReadVersion(e.slug, e.ver, pke(n.agentId, t));
  } finally {
    if (r !== void 0)
      if (s === void 0) delete r.observedFrom;
      else r.observedFrom = s;
  }
  if (D4e(n.getArtifactReadObservation(e.slug), e.ver, o)) return (c("artifact_handover_read"), !0);
  return (e.unrecordableBy.add(o), a("artifact_handover_read", "seed_not_persisted"), !1);
}
async function Z(e, d, n) {
  try {
    return (await z(e)).size === d &&
      M("sha256")
        .update(await U(e))
        .digest("hex") === n
      ? "holds"
      : "changed";
  } catch (t) {
    return q(t) ? "changed" : "unreadable";
  }
}
export { D4e, wvs, R2n, kAo, Zmn, USr, Lqt, EHi, bvs, THi, AHi, CHi, kvs, Hqt, RHi, rzd };
