// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xRn, VJt } from "/$bunfs/root/chunk-6m6ae1r1.js";
import { o, T, x, I, Ck, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { clo, Tm } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { X_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _D } from "/$bunfs/root/chunk-51v8sggp.js";
import { FY, Cin, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { ea } from "/$bunfs/root/chunk-a6kafetf.js";
import { KXr, zve, kon, uSd, fSd } from "/$bunfs/root/chunk-zjnscmz0.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { xp, Qln, Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { createHash as W } from "crypto";
var $St = Symbol("pageTexts"),
  N = f(() =>
    u({
      type: x("message_pdf_reads"),
      reads: I(
        u({
          path: o(),
          pages: T().int().min(1),
          result: Ck([
            u({ type: x("text"), text: o() }),
            jo("type", [
              u({
                type: x("document"),
                source: u({ type: x("base64"), media_type: x("application/pdf"), data: o() }),
              }),
              u({ type: x("page_texts"), file_uuid: o() }),
            ]),
          ]),
        }),
      ),
    }),
  );
function Kde(e) {
  return F(e) ? e.reads : void 0;
}
function ejr(e) {
  return (Kde(e) ?? []).filter(({ result: [, t] }) => t.type === "document" || t[$St] !== void 0);
}
function yaa(e) {
  let t = Kde(e),
    r = t?.length === 1 ? t[0]?.result[1] : void 0;
  return r?.type === "page_texts" ? r : void 0;
}
function Vde(e) {
  return (Kde(e)?.length ?? 0) > 0;
}
function LJn(e) {
  return (
    e?.type === "assistant" &&
    e.isVirtual !== !0 &&
    typeof e.message?.model === "string" &&
    e.message.model !== "" &&
    e.message.model !== Ss &&
    R(e.message.content).some((t) => t === "more")
  );
}
function q5l(e) {
  return e?.type === "assistant" && R(e.message?.content).every((t) => t === "thought");
}
function R(e) {
  if (!Array.isArray(e)) return [C(e)];
  return e.map((t) => {
    if (typeof t !== "object" || t === null || !("type" in t) || typeof t.type !== "string")
      return "unreadable";
    if (t.type === "text") return C("text" in t ? t.text : void 0);
    return t.type === "thinking" || t.type === "redacted_thinking" ? "thought" : "more";
  });
}
function C(e) {
  if (typeof e !== "string") return "unreadable";
  return ["", xp, Qln].includes(e.trim()) ? "thought" : "more";
}
function mHt(e) {
  let t = new Set();
  if (wp(e, "message_pdf_reads").length === 0) return t;
  let r;
  for (let n = e.length - 1; n >= 0; n--) {
    let s = e[n];
    if (s === void 0) continue;
    if (r !== void 0 && LJn(s)) r = void 0;
    else if (s?.type === "attachment" && Kde(s.attachment) !== void 0) {
      if (r !== void 0 && r !== s) t.add(s);
      r = s;
    }
  }
  return t;
}
function F(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "type" in e &&
    e.type === "message_pdf_reads" &&
    N().safeParse(e).success
  );
}
var L = 16,
  p = [
    { ranges: [[128, 65535]], cost: [0.92, 0, 0.92, 0.6] },
    { ranges: [[0, 127]], cost: [0.4, 0.88, 0.95, 0.1], costBeforeOpus47: [0.36, 0.74, 0.78, 0.1] },
    { ranges: [[97, 122]], cost: [0.2, 0.46, 0.71], costBeforeOpus47: [0.06, 0.68, 0.6] },
    { ranges: [[65, 90]], cost: [0.74, 0.64, 0.92], costBeforeOpus47: [0.35, 0.28, 0.65] },
    { ranges: [[48, 57]], cost: [0.15, 1.47, 0.33] },
    {
      ranges: [
        [32, 32],
        [9, 9],
      ],
      cost: [0.05, 0],
    },
    {
      ranges: [
        [10, 10],
        [13, 13],
      ],
      cost: [0, 1.25],
    },
    {
      ranges: [
        [192, 879],
        [7680, 7935],
      ],
      cost: [1.6, 0],
    },
    { ranges: [[880, 1023]], cost: [0.74, 0] },
    { ranges: [[1024, 1327]], cost: [0.42, 0] },
    { ranges: [[1328, 2303]], cost: [0.72, 0] },
    { ranges: [[2304, 7679]], cost: [0.9, 0] },
    { ranges: [[12352, 12543]], cost: [0.77, 0] },
    { ranges: [[13312, 40959]], cost: [1.07, 0] },
    { ranges: [[44032, 55215]], cost: [1.31, 0] },
  ],
  U = 40,
  D = 18,
  z = Io(() => {
    let e = new Uint8Array(65536);
    for (let [t, { ranges: r }] of p.entries()) for (let [n, s] of r) e.fill(t, n, s + 1);
    return e;
  });
function g(e, t) {
  if (typeof e !== "string") return 0;
  let r = z(),
    n = new Uint32Array(p.length),
    s = new Uint32Array(p.length),
    i = new Uint32Array(p.length),
    a = new Uint32Array(p.length),
    m = -1,
    _ = 0;
  for (let d = 0; d < e.length; d++) {
    let c = r[e.charCodeAt(d)];
    if (c !== m) s[c]++, (m = c), (_ = d);
    if (d - _ < L) n[c]++;
    else if (e.charCodeAt(d) === e.charCodeAt(d - 1)) a[c]++;
    else i[c]++;
  }
  let A = 0;
  for (let [d, { cost: c, costBeforeOpus47: O = c }] of p.entries()) {
    let [S, w, E = S, j = E] = t === 4 ? O : c;
    A += n[d] * S + s[d] * w + i[d] * E + a[d] * j;
  }
  return Math.round(A);
}
function P(e, t, r) {
  let n = U + g(e, r);
  for (let [s, i] of Object.entries(t)) n += D + g(s + (typeof i === "string" ? i : y(i)), r);
  return n;
}
function b(e, t = 4) {
  return Math.round(e / t);
}
function Od(e, t) {
  if (typeof e !== "string") return 0;
  return typeof t === "object" ? g(e, t.byCharacterKind) : b(e.length, t);
}
var K = 2048,
  G = 16,
  l = new WeakMap();
function _aa(e, t) {
  if (t === void 0 || typeof e !== "object" || e === null) return;
  let r = t.get(e);
  if (r !== void 0) return r;
  let n = l.get(e);
  if (n !== void 0) {
    if (VJt(n.copy, e)) return (t.set(e, n.length), n.length);
    l.delete(e);
  }
  let s = y(e);
  if (typeof s !== "string") return;
  if ((t.set(e, s.length), s.length < K || !Oe(e) || "toJSON" in e)) return s.length;
  let i = Object.values(e);
  if (i.length <= G && i.every((a) => typeof a !== "object" || a === null)) {
    let a = xRn(e);
    if (VJt(a, e)) l.set(e, { copy: a, length: s.length });
  }
  return s.length;
}
function M(e) {
  switch (e) {
    case "json":
    case "jsonl":
    case "jsonc":
      return 2;
    default:
      return 4;
  }
}
function HJn(e, t) {
  return Od(e, M(t));
}
function NJn(e) {
  let t = k(e) ? B(e.taskDelivery) : [];
  if (t.length > 0) return t.length * h + Od(y(e, (r, n) => (t.includes(n) ? void 0 : n)));
  return tjr(e) || Od(y(e));
}
var h = 2000;
function B(e) {
  let t = clo(e),
    r = k(t) && k(t.result) ? t.result.content : void 0;
  return Array.isArray(r) ? r.filter((n) => k(n) && n.type === "image") : [];
}
function Saa(e) {
  return B(e).length * h;
}
var H = 3000;
function tjr(e, t) {
  return Tm(Kde(e) ?? [], ({ pages: r, result: [, n] }) =>
    n.type === "page_texts" ? Od(n[$St]?.() ?? "", t) : r * H,
  );
}
function qde(e, t, r) {
  if (!e) return 0;
  if (typeof e === "string") return Od(e, t);
  if (!Array.isArray(e)) return 0;
  let n = 0;
  for (let s of e) n += nxe(s, t, r);
  return n;
}
function h1o(e) {
  if (!Array.isArray(e)) return !1;
  return e.some((r) => {
    if (!ea(r)) return !1;
    if (r.type === "tool_result") return "content" in r && h1o(r.content);
    if (r.type !== "document") return !1;
    let n = "source" in r ? r.source : void 0;
    return !(ea(n) && (n.type === "text" || n.type === "content"));
  });
}
function nxe(e, t, r) {
  if (typeof e === "string") return Od(e, t);
  if (!ea(e)) return 0;
  let { type: n } = e;
  if (n === "text") return Od(e.text, t);
  if (n === "document" && "source" in e && typeof e.source === "object" && e.source !== null) {
    let i = e.source;
    if (i.type === "text") {
      let a = e.title?.split(".").pop()?.toLowerCase() ?? "",
        m = M(a);
      return Od(i.data, typeof t === "number" ? Math.min(t, m) : (t ?? m));
    }
    if (i.type === "content") {
      if (typeof i.content === "string") return Od(i.content, t);
      if (Array.isArray(i.content))
        return qde(
          i.content.filter((a) => typeof a === "object" && a !== null),
          t,
        );
    }
  }
  if (n === "image" || n === "document") return h;
  if (n === "tool_result") return qde(e.content, t, r);
  if (n === "thinking") return Od(e.thinking, t);
  if (n === "tool_use" && typeof t === "object" && k(e.input))
    return P(e.name, e.input, t.byCharacterKind);
  let s = typeof t === "object" ? t.byCharacterKind : t;
  if (n === "tool_use") {
    let i = typeof e.name === "string" ? _aa(e.input, r) : void 0;
    if (i !== void 0) return b(e.name.length + i, s);
    return Od(e.name + y(e.input ?? {}), s);
  }
  if (n === "redacted_thinking") return Od(e.data, s);
  return Od(y(e), s);
}
function g1o(e) {
  return e.kind === "card" || e.kind === "call";
}
function Y5l(e) {
  let t = g1o(e) ? void 0 : e[_D];
  return t?.text === e.text ? t : void 0;
}
function T2s(e, t) {
  return W("sha256").update(`${e.length}:${e}${t}`).digest("hex").slice(0, 32);
}
var A2s = "earliercard_";
function X5l(e) {
  return `${A2s}${e}`;
}
function waa(e) {
  return (
    e.type === "tool_result" && typeof e.tool_use_id === "string" && e.tool_use_id.startsWith(A2s)
  );
}
function baa(e) {
  return g1o(e) ? `${y(e.input)}${e.text}` : e.text;
}
function w9(e) {
  return e.isCompactSummary === !0 && Array.isArray(e.earlierMessages)
    ? e.earlierMessages.filter(
        (t) =>
          k(t) &&
          (t.kind === "user" ||
            t.kind === "reply" ||
            t.kind === "note" ||
            (t.kind === "card" && k(t.input)) ||
            (t.kind === "call" && k(t.input) && njr(t.name) && njr(t.id))) &&
          typeof t.text === "string" &&
          t.text.trim() !== "",
      )
    : [];
}
function njr(e) {
  return typeof e === "string" && /^[\w-]{1,128}$/.test(e);
}
function ojr(e) {
  return w9(e).flatMap((t) =>
    t.kind === "call"
      ? [
          { type: "tool_use", id: t.id, name: t.name, input: t.input },
          { type: "tool_result", tool_use_id: t.id, content: t.text },
        ]
      : [],
  );
}
function C2s(e, t) {
  return Tm(w9(e), (r) => Od(baa(r), t));
}
var X = new Set(["url", "github", "git", "npm"]);
function v(e) {
  if (
    e.isBuiltin === !0 ||
    e.officialMarketplaceSourceVouched === !0 ||
    e.communityMarketplaceSourceVouched === !0
  )
    return kon(e.source) ? e.source : zve;
  if (X_e(e.directoryManifestName ?? "")) return `${e.directoryManifestName}${fSd}`;
  if (e.serverPluginId !== void 0) return `${e.serverPluginId}${uSd}`;
  let t = e.marketplaceSource;
  return e.isOwnFetch === !0 &&
    t !== void 0 &&
    X.has(t.source) &&
    (!("url" in t) || /^(?:https?:|ssh:|git@)/i.test(t.url)) &&
    !Cin(t) &&
    !FY.has(Rr(e.source)?.toLowerCase() ?? "")
    ? KXr
    : zve;
}
function J5l(e) {
  let t = Ct().pluginIdsBySource;
  for (let r of e) {
    let n = v(r);
    t.set(r.source, (t.get(r.source) ?? n) === n ? n : zve);
  }
}
function pGe(e) {
  if (e === void 0) return;
  return J_() === "none" ? (Ct().pluginIdsBySource.get(e) ?? zve) : zve;
}
function W7t(e, t) {
  if (pGe(t) !== KXr) Ct().serversInDoubt.add(e);
}
function Q5l(e) {
  return Ct().serversInDoubt.has(e.serverName) ? zve : pGe(e.pluginSource);
}
export {
  $St,
  Kde,
  ejr,
  yaa,
  Vde,
  LJn,
  q5l,
  mHt,
  Od,
  _aa,
  HJn,
  NJn,
  Saa,
  tjr,
  qde,
  h1o,
  nxe,
  g1o,
  Y5l,
  T2s,
  A2s,
  X5l,
  waa,
  baa,
  w9,
  njr,
  ojr,
  C2s,
  J5l,
  pGe,
  W7t,
  Q5l,
};
