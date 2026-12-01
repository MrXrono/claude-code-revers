// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kc } from "/$bunfs/root/chunk-dp4gr656.js";
import { ol, Tu, qve } from "/$bunfs/root/chunk-amve48s7.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { SI } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, $o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, see } from "/$bunfs/root/chunk-09sg9z2y.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Zvt, Klt, CXr, FDn, I7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { LIe } from "/$bunfs/root/chunk-bsm28qf6.js";
import { oE, ost, zAn, RWr } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { Dke, LNe, aqo, Pj, BZt, aka } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { ea } from "/$bunfs/root/chunk-a6kafetf.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Qy, Jue, vAd, J$e, _Qo, MEe, Ect } from "/$bunfs/root/chunk-hftd0jk1.js";
import { To, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { O_ } from "/$bunfs/root/chunk-hyt2v425.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHmac as Se, randomBytes as j } from "crypto";
import { basename as Ee, dirname as q, join as ve } from "path";
var he = {
    kept_in_conversation: "tengu_mcp_drive_download_kept_in_conversation",
    saved_as_text: "tengu_mcp_drive_download_saved_as_text",
    cut_not_saved: "tengu_mcp_drive_download_cut_not_saved",
    save_failed: "tengu_mcp_drive_download_save_failed",
  },
  Re = { kept: 0, saved: 0, cut: 0, not_read: 0, retyped: 0 },
  aKs = 16,
  Mla = 5000,
  Dla = 300,
  Lla = 3,
  k = new Ue(() => ({ counts: { ...Re }, unsettled: new Map(), kept: [], callsSinceKept: 0 }));
function V(e, n) {
  l(he[e], { resultChars: n });
  let r = k.of(F());
  if (e === "kept_in_conversation")
    r.counts.kept++, r.kept.push(n), r.kept.splice(0, r.kept.length - aKs), (r.callsSinceKept = 0);
  else if (e === "saved_as_text") r.counts.saved++;
  else if (e === "cut_not_saved") r.counts.cut++;
}
function QJn(e, n, r) {
  if (e === void 0) return;
  let o =
    typeof r === "string"
      ? r.length
      : (r ?? []).reduce((u, d) => u + (d.type === "text" ? d.text.length : 0), 0);
  if (n !== "kept_in_conversation") {
    V(n, o);
    return;
  }
  let { unsettled: i } = k.of(F());
  i.set(e, o);
  for (let u of i.keys()) {
    if (i.size <= aKs) break;
    i.delete(u);
  }
}
function I(e, n) {
  let r = k.peek(F())?.unsettled,
    o = r?.get(e);
  if (o !== void 0) r?.delete(e), V(n, o);
}
function FYl(e) {
  l(
    e === "http body overflow"
      ? "tengu_mcp_drive_download_not_read_over_cap"
      : "tengu_mcp_drive_download_not_read_malformed",
    {},
  ),
    k.of(F()).counts.not_read++;
}
function $Yl(e) {
  let n = k.peek(F());
  if (n === void 0 || n.kept.length === 0) return;
  let r = n.kept.findLastIndex((o) => o >= Mla && e >= o * 0.9 && e <= o + Dla);
  if (r !== -1) {
    let [o] = n.kept.splice(r, 1);
    l("tengu_mcp_drive_download_retyped_likely", { resultChars: o }),
      n.counts.retyped++,
      (n.callsSinceKept = 0);
  } else if (++n.callsSinceKept >= Lla) n.kept.length = 0;
}
var ye = 0.02,
  Y = se({ switchedOff: !1 }, (e) => {
    e.switchedOff = !1;
  });
function lKs() {
  if (Y.switchedOff || s.CLAUDE_CODE_NORMALIZE_PREFIX_CACHE === !1) return;
  let e = S("tengu_wise_salamander", 0);
  if (typeof e === "number" && e > 0 && e <= 1) return e;
  return s.CLAUDE_CODE_NORMALIZE_PREFIX_CACHE === !0 ? ye : void 0;
}
function Z() {
  return lKs() !== void 0;
}
function Hla() {
  (Y.switchedOff = !0), Zvt();
}
class Krt {
  kept = new WeakMap();
  keeper() {
    return Z() ? (e, n) => this.keep(e, n) : (e, n) => n;
  }
  keep(e, n) {
    if (J(e, n)) return e;
    let r = Klt(e),
      o = I7e(),
      i = this.kept.get(e);
    if (i !== void 0 && i.stamp === r && i.generation === o && J(i.copy, n)) return i.copy;
    return (this.kept.set(e, { stamp: r, generation: o, copy: n }), CXr(n, FDn(e) ?? e), n);
  }
}
function J(e, n) {
  return D(e, n, "message", (r, o) => D(r, o, "content", Te));
}
function Te(e, n) {
  return (
    Array.isArray(e) &&
    Array.isArray(n) &&
    e.length === n.length &&
    e.every((r, o) => {
      let i = n[o];
      return r === i || (B(r) && B(i) && D(r, i));
    })
  );
}
function D(e, n, r, o) {
  let i = Reflect.ownKeys(e);
  return (
    i.length === Reflect.ownKeys(n).length &&
    i.every((u) => {
      if (!Object.hasOwn(n, u)) return !1;
      let d = Reflect.get(e, u),
        f = Reflect.get(n, u);
      return d === f || (u === r && o !== void 0 && B(d) && B(f) && o(d, f));
    })
  );
}
function B(e) {
  return typeof e === "object" && e !== null;
}
var T9 = "<persisted-output>",
  gHe = "</persisted-output>",
  Bjr = "<truncated-output>",
  Nla = "</truncated-output>",
  Fla = "[Old tool result content cleared]",
  Ce = "tengu_velvet_ibis";
function A9(e, n, r = Qy, o = !1) {
  if (!Number.isFinite(n)) return n;
  if (o) return Math.min(n, r);
  let u = S(Ce, {})?.[e];
  if (typeof u === "number" && Number.isFinite(u) && u > 0) return u;
  return Math.min(n, r);
}
var pB = 2000,
  L = "tool result was not saved";
function Q(e) {
  let n = e.charCodeAt(0);
  if (e.length === 1 && n >= 55296 && n <= 57343) return `%u${n.toString(16).toUpperCase()}`;
  return Array.from(
    Buffer.from(e),
    (r) => `%${r.toString(16).toUpperCase().padStart(2, "0")}`,
  ).join("");
}
function we(e) {
  let n = "";
  for (let r of String(e)) {
    let o = /^[A-Za-z0-9_-]$/.test(r) || (r === "." && n !== "");
    n += o ? r : Q(r);
  }
  if (n === "") return "%";
  return SI(n) ? Q(n.charAt(0)) + n.slice(1) : n;
}
function le(e, n) {
  return `${we(e)}.${n ? "json" : "txt"}`;
}
function ZJn(e, n, r) {
  return ve(e, le(n, r));
}
function UYl(e) {
  return e.endsWith(".txt") || e.endsWith(".json");
}
async function qq(e, n, r, o, i = _Qo, u) {
  let d = Array.isArray(e);
  if (d) {
    if (e.some((T) => !ea(T) || T.type !== "text"))
      return { error: "Cannot persist tool results containing non-text content" };
  }
  let f = oE();
  if (f !== void 0) {
    let m = Math.min(i, f.maxBytes),
      T,
      h,
      C;
    try {
      (T = d ? y(e, null, 2) : e), (h = see(T, m)), (C = Buffer.from(h));
    } catch {
      return { error: L };
    }
    let P = await ost(f, { leafName: le(n, d), data: C }, void 0, u);
    if (P === null) return { error: L };
    let { preview: M, hasMore: K } = EGe(h, pB);
    return {
      filepath: P.path,
      originalSize: T.length,
      isJson: d,
      preview: M,
      hasMore: K,
      truncatedAtBytes: h === T ? void 0 : m,
      carriedMarkers: ol(T),
    };
  }
  if (r === null) return { error: L };
  await Pj(r, o, S(aqo, !1) ? 448 : void 0);
  let g = ZJn(r, n, d),
    _,
    R;
  try {
    (_ = d ? y(e, null, 2) : e), (R = see(_, i));
  } catch (m) {
    let T = N(H(m));
    return (t(`Failed to persist tool result to ${g}: ${T}`, { level: "error" }), { error: T });
  }
  let w = R === _ ? void 0 : i,
    v = ae() && o !== void 0 ? LNe(q(g), Ee(g)) : void 0;
  if (ae() && o !== void 0 && v !== void 0) {
    let m = await o.write(v, R, {
      precondition: { type: "ifAbsent" },
      mode: 438 & ~process.umask(),
    });
    if (!m.ok && m.error.code !== "AlreadyExists") {
      let T = He(m.error, g);
      return (t(`Failed to persist tool result to ${g}: ${T}`, { level: "error" }), { error: T });
    }
    if (m.ok) t(`Persisted tool result to ${g} (${wn(R.length)})`);
  } else {
    let m = Xn();
    try {
      await BZt(q(g), m),
        await aka(g, m),
        await m.writeExclusive(g, R),
        t(`Persisted tool result to ${g} (${wn(R.length)})`);
    } catch (T) {
      if (b(T) !== "EEXIST")
        return (
          t(`Failed to persist tool result to ${g}: ${N(H(T))}`, { level: "error" }),
          { error: N(H(T)) }
        );
      let h;
      try {
        h = await m.lstat(g);
      } catch {
        return { error: "tool result path could not be checked; not persisted" };
      }
      if (h?.isSymbolicLink) return { error: "tool result path is a link; not persisted" };
      if (h?.isFile !== !0)
        return { error: "tool result path is not a regular file; not persisted" };
      if (h.nlink > 1) return { error: "tool result path has another name; not persisted" };
    }
  }
  let { preview: x, hasMore: A } = EGe(R, pB);
  return {
    filepath: g,
    originalSize: _.length,
    isJson: d,
    preview: x,
    hasMore: A,
    truncatedAtBytes: w,
    carriedMarkers: ol(_),
  };
}
function mxe(e) {
  return `${T9}
${xe(e)}${gHe}`;
}
function xe(e) {
  let n =
    Tu(
      e.carriedMarkers ?? [],
      `${e.preview}
${e.previewEnd ?? ""}`,
    ) +
    (e.truncatedAtBytes === void 0
      ? `Output too large (${wn(e.originalSize)}). Full output saved to: ${e.filepath}

`
      : `Output exceeded the ${wn(e.truncatedAtBytes)} persist limit; only the first ${wn(e.truncatedAtBytes)} were saved to: ${e.filepath}

`);
  if (e.previewEnd !== void 0) {
    let r = Math.max(
      0,
      e.originalSize - Buffer.byteLength(e.preview) - Buffer.byteLength(e.previewEnd),
    );
    return `${n}Preview (start and end):
${W(e.preview)}
[\u2026 ${wn(r)} omitted \u2026]
${W(e.previewEnd)}
`;
  }
  return n + ue(e);
}
function ue(e) {
  return `Preview (first ${wn(pB)}):
${W(e.preview)}${
  e.hasMore
    ? `
...
`
    : `
`
}`;
}
function BYl(e, n) {
  return n === xs && oE() === void 0 && e.preview.includes(Kc)
    ? `
${T9}
${ue(e)}${gHe}`
    : "";
}
var Ae = "1023 bytes",
  ee;
function Me(e) {
  return ((ee ??= LIe([{ tags: ["truncated-output"] }])), ee.neutralize(e));
}
function eQn(e, n, r = !1) {
  let o = z(e);
  if (o === null) return null;
  let i = r ? be : ke,
    u = wn(o.length),
    d = ol(o),
    f = Math.max(0, n - te(Tu(d, ""), i(u, Ae), "").length),
    g = Me(ne(o, f + 2)),
    _ = ne(g, EGe(g, f).preview.length);
  if (_.length === g.length) return null;
  return { message: te(Tu(d, _), i(u, wn(_.length)), _), originalSize: o.length };
}
function z(e) {
  if (Array.isArray(e) && e.some((n) => !ea(n) || n.type !== "text")) return null;
  return typeof e === "string"
    ? e
    : e
        .flatMap((n) =>
          ea(n) && n.type === "text" && "text" in n && typeof n.text === "string" ? [n.text] : [],
        )
        .join(`
`);
}
function ke(e, n) {
  return de(
    e,
    n,
    "If the tool can page or filter its results, call it again for the part you need.",
  );
}
function be(e, n) {
  return de(
    e,
    n,
    "This part is short because other tool calls in the same reply also gave results that were too large and could not be saved, and such results share one limit. To see more: if the tool can page or filter, ask for the part you need; or, if this call is safe to repeat, run it again with fewer calls in the same reply.",
  );
}
function de(e, n, r) {
  return `Output too large (${e}). It could not be saved, so only the first ${n} are shown; the rest was dropped. ${r}`;
}
function te(e, n, r) {
  return `${Bjr}
${e}${n}

${r}
${Nla}`;
}
function jYl(e, n, r, o) {
  let i = oE();
  if (
    i?.countLongText === void 0 ||
    o === void 0 ||
    e === void 0 ||
    i.servesTheModelsFiles?.(n) === !0 ||
    A9(go(n, r), Qy) !== Qy
  )
    return;
  let u = z(e);
  if (u !== null && !u.includes(Ect)) i.countLongText(u.length);
}
async function fXt(e, n, r, o, i, u) {
  return yHe(e.mapToolResultToToolResultBlockParam(n, r), e, o, i, u);
}
async function yHe(e, n, r, o, i) {
  let u = await Pe(
    e,
    n.name,
    r,
    A9(
      n.name,
      n.maxResultSizeChars,
      n.persistenceThresholdCeiling,
      n.skipAggregateToolResultBudget === !0,
    ),
    o,
    n.persistenceThresholdCeiling !== void 0,
    i,
  );
  return (I(e.tool_use_id, "kept_in_conversation"), u);
}
function jjr(e) {
  if (!e) return !0;
  if (typeof e === "string") return e.trim() === "";
  if (!Array.isArray(e)) return !1;
  if (e.length === 0) return !0;
  return e.every(
    (n) =>
      ea(n) &&
      n.type === "text" &&
      "text" in n &&
      (typeof n.text !== "string" || n.text.trim() === ""),
  );
}
async function Pe(e, n, r, o, i, u, d) {
  let f = e.content;
  if (jjr(f))
    return (
      l("tengu_tool_empty_result", { toolName: $o(n) }),
      { ...e, content: `(${n} completed with no output)` }
    );
  if (!f) return e;
  let g = o ?? vAd;
  if (!Ula(f, g)) return e;
  let _ = oE();
  if (!Ie(f) && _?.takesTextInline?.(Gjr(f)) === !0) return e;
  let R = To(n)?.serverName;
  if (
    !u &&
    g === Qy &&
    R !== void 0 &&
    _?.countLongText !== void 0 &&
    _.servesTheModelsFiles?.(R) !== !0
  ) {
    let x = z(f);
    if (x !== null && !x.includes(Ect)) _.countLongText(x.length);
  }
  let w = await qq(...ge(f, e.tool_use_id, n), r, i, void 0, { mayWriteLater: !0 });
  if (Yq(w)) {
    if (_ !== void 0) {
      let x = d === void 0 || d.chars === 0 ? g : Math.min(g, Math.max(pB, J$e - d.chars)),
        A = x < g,
        m = eQn(f, x, A);
      if (m === null) return e;
      if (d !== void 0)
        if (((d.chars += m.message.length), A))
          a("unsaved_tool_result_heads_sum", "head_shortened");
        else c("unsaved_tool_result_heads_sum");
      return (
        l("tengu_tool_result_persisted", {
          toolName: $o(n),
          originalSizeBytes: m.originalSize,
          persistedSizeBytes: m.message.length,
          estimatedOriginalTokens: Math.ceil(m.originalSize / Jue),
          estimatedPersistedTokens: Math.ceil(m.message.length / Jue),
          thresholdUsed: x,
          stored: !1,
        }),
        I(e.tool_use_id, "cut_not_saved"),
        { ...e, content: m.message }
      );
    }
    return e;
  }
  let v = mxe(w);
  return (
    l("tengu_tool_result_persisted", {
      toolName: $o(n),
      originalSizeBytes: w.originalSize,
      persistedSizeBytes: v.length,
      estimatedOriginalTokens: Math.ceil(w.originalSize / Jue),
      estimatedPersistedTokens: Math.ceil(v.length / Jue),
      thresholdUsed: g,
      truncatedAtCap: w.truncatedAtBytes !== void 0,
    }),
    I(e.tool_use_id, "saved_as_text"),
    { ...e, content: v }
  );
}
function EGe(e, n) {
  if (e.length <= n) return { preview: e, hasMore: !1 };
  let o = e.slice(0, n).lastIndexOf(`
`),
    i = o > n * 0.5 ? o : n;
  return { preview: ne(e, i), hasMore: !0 };
}
function Yq(e) {
  return "error" in e;
}
function Wjr() {
  return { seenIds: new Set(), replacements: new Map() };
}
function WYl(e) {
  return { seenIds: new Set(e.seenIds), replacements: new Map(e.replacements) };
}
function GYl(e, n) {
  if (!S("tengu_hawthorn_steeple", !1)) return;
  if (e) return dKs(e, n ?? []);
  return Wjr();
}
function ce(e) {
  if (typeof e !== "string") return !1;
  let n = qve(e);
  return n.startsWith(T9) || n === Fla;
}
function $la(e) {
  return !!e && !ce(e) && !(typeof e === "string" && e.startsWith(Bjr));
}
function zYl(e, n) {
  for (let r = e.length - 1; r >= 0; r--) {
    let o = e[r];
    if (o.type !== "user" || o.isVirtual || !Array.isArray(o.message.content)) continue;
    for (let i of o.message.content)
      if (i.type === "tool_result" && i.tool_use_id === n) return !i.is_error && $la(i.content);
  }
  return !1;
}
function Ula(e, n) {
  return !pe(e) && Gjr(e) > n;
}
function pe(e) {
  return Array.isArray(e) && e.some((n) => ea(n) && (n.type === "image" || n.type === "document"));
}
var Oe = 5000;
function Ie(e) {
  return (
    typeof e === "string"
      ? [e]
      : Array.isArray(e)
        ? e.map((r) =>
            ea(r) && r.type === "text" && "text" in r && typeof r.text === "string" ? r.text : "",
          )
        : []
  ).some((r) => {
    let o = 0;
    for (let i = 0; i < r.length; i++) {
      let u = r.charCodeAt(i);
      if (((o = u === 32 || (u >= 9 && u <= 13) ? 0 : o + 1), o >= Oe)) return !0;
    }
    return !1;
  });
}
function Gjr(e) {
  if (typeof e === "string") return e.length;
  if (!Array.isArray(e)) return 0;
  return e.reduce(
    (n, r) =>
      n +
      (ea(r) && r.type === "text" && "text" in r && typeof r.text === "string" ? r.text.length : 0),
    0,
  );
}
function re(e) {
  let n = new Map();
  for (let r of e) {
    if (r.type !== "assistant") continue;
    let o = r.message.content;
    if (!Array.isArray(o)) continue;
    for (let i of o) if (ea(i) && i.type === "tool_use") n.set(i.id, i.name);
  }
  return n;
}
function Be(e) {
  if (e.type !== "user" || !Array.isArray(e.message.content)) return [];
  return e.message.content.flatMap((n) => {
    if (!ea(n) || n.type !== "tool_result" || !n.content) return [];
    if (ce(n.content)) return [];
    if (pe(n.content)) return [];
    return [{ toolUseId: n.tool_use_id, content: n.content, size: Gjr(n.content) }];
  });
}
function fe(e) {
  let n = [],
    r = [],
    o = () => {
      if (r.length > 0) n.push(r);
      r = [];
    },
    i = new Set();
  for (let u of e)
    if (u.type === "user") r.push(...Be(u));
    else if (u.type === "assistant") {
      if (!i.has(u.message.id)) o(), i.add(u.message.id);
    }
  return (o(), n);
}
function Ne(e, n) {
  return e.reduce(
    (r, o) => {
      let i = n.replacements.get(o.toolUseId);
      if (i !== void 0) r.mustReapply.push({ ...o, replacement: i });
      else if (n.seenIds.has(o.toolUseId)) r.frozen.push(o);
      else r.fresh.push(o);
      return r;
    },
    { mustReapply: [], frozen: [], fresh: [] },
  );
}
function $e(e, n, r) {
  let o = [...e].sort((d, f) => f.size - d.size),
    i = [],
    u = n + e.reduce((d, f) => d + f.size, 0);
  for (let d of o) {
    if (u <= r) break;
    i.push(d), (u -= d.size);
  }
  return i;
}
function ze(e, n) {
  let r = Fe.keeper();
  return e.map((o) => {
    if (o.type !== "user" || !Array.isArray(o.message.content)) return o;
    let i = o.message.content;
    if (!i.some((d) => ea(d) && d.type === "tool_result" && n.has(d.tool_use_id))) return o;
    return r(o, {
      ...o,
      message: {
        ...o.message,
        content: i.map((d) => {
          if (!ea(d) || d.type !== "tool_result") return d;
          let f = n.get(d.tool_use_id);
          return f === void 0 ? d : { ...d, content: f };
        }),
      },
    });
  });
}
var Fe = new Krt();
function ge(e, n, r) {
  return typeof r === "string" && oE() === void 0 && To(r)?.serverName === xs
    ? [Bla(e) ?? e, RWr(`${zAn}${n}`, e)]
    : [e, n];
}
function Bla(e) {
  return Array.isArray(e) &&
    oE() === void 0 &&
    S("tengu_mcp_singleton_unwrap", !0) &&
    e.every(
      (n) =>
        ea(n) &&
        n.type === "text" &&
        "text" in n &&
        typeof n.text === "string" &&
        !("annotations" in n),
    )
    ? (z(e) ?? void 0)
    : void 0;
}
async function De(e, n, r, o) {
  let i = await qq(...ge(e.content, e.toolUseId, n), r, o);
  if (Yq(i)) return null;
  return {
    content: mxe(i),
    originalSize: i.originalSize,
    truncatedAtCap: i.truncatedAtBytes !== void 0,
  };
}
function KYl(e) {
  let n = new Set();
  for (let r of e)
    if (!Number.isFinite(r.maxResultSizeChars) || r.skipAggregateToolResultBudget === !0) {
      n.add(r.name);
      for (let o of r.aliases ?? []) n.add(o);
    }
  return n;
}
async function Le(e, n, r, o, i = new Set()) {
  let u = fe(e),
    d = i.size > 0 ? re(e) : void 0,
    f = (h) => d !== void 0 && i.has(d.get(h) ?? ""),
    g = J$e,
    _ = new Map(),
    R = [],
    w = 0,
    v = 0;
  for (let h of u) {
    let { mustReapply: C, frozen: P, fresh: M } = Ne(h, n);
    if ((C.forEach((E) => _.set(E.toolUseId, E.replacement)), (w += C.length), M.length === 0)) {
      h.forEach((E) => n.seenIds.add(E.toolUseId));
      continue;
    }
    M.filter((E) => f(E.toolUseId)).forEach((E) => n.seenIds.add(E.toolUseId));
    let G = M.filter((E) => !f(E.toolUseId)),
      X = P.reduce((E, O) => E + (f(O.toolUseId) ? 0 : O.size), 0),
      me = G.reduce((E, O) => E + O.size, 0),
      U = X + me > g ? $e(G, X, g) : [],
      _e = new Set(U.map((E) => E.toolUseId));
    if (
      (h.filter((E) => !_e.has(E.toolUseId)).forEach((E) => n.seenIds.add(E.toolUseId)),
      U.length === 0)
    )
      continue;
    v++, R.push(...U);
  }
  if (_.size === 0 && R.length === 0) return { messages: e, newlyReplaced: [] };
  let x = d ?? re(R.length > 0 ? e : []),
    A = await Promise.all(R.map(async (h) => [h, await De(h, x.get(h.toolUseId), r, o)])),
    m = [],
    T = 0;
  for (let [h, C] of A) {
    if ((n.seenIds.add(h.toolUseId), C === null)) continue;
    (T += h.size),
      _.set(h.toolUseId, C.content),
      n.replacements.set(h.toolUseId, C.content),
      m.push({ kind: "tool-result", toolUseId: h.toolUseId, replacement: C.content }),
      l("tengu_tool_result_persisted_message_budget", {
        originalSizeBytes: C.originalSize,
        persistedSizeBytes: C.content.length,
        estimatedOriginalTokens: Math.ceil(C.originalSize / Jue),
        estimatedPersistedTokens: Math.ceil(C.content.length / Jue),
        truncatedAtCap: C.truncatedAtCap,
      });
  }
  if (_.size === 0) return { messages: e, newlyReplaced: [] };
  if (m.length > 0)
    t(
      `Per-message budget: persisted ${m.length} tool results across ${v} over-budget message(s), shed ~${wn(T)}, ${w} re-applied`,
    ),
      l("tengu_message_level_tool_result_budget_enforced", {
        resultsPersisted: m.length,
        messagesOverBudget: v,
        replacedSizeBytes: T,
        reapplied: w,
      });
  return { messages: ze(e, _), newlyReplaced: m };
}
async function VYl(e, n, r, o, i, u) {
  if (!n) return e;
  let d = await Le(e, n, r, u, i);
  if (d.newlyReplaced.length > 0) o?.(d.newlyReplaced);
  return d.messages;
}
function dKs(e, n, r) {
  let o = Wjr(),
    i = new Set(
      fe(e)
        .flat()
        .map((u) => u.toolUseId),
    );
  for (let u of i) o.seenIds.add(u);
  for (let u of n)
    if (u.kind === "tool-result" && i.has(u.toolUseId))
      o.replacements.set(u.toolUseId, u.replacement);
  if (r) {
    for (let [u, d] of r) if (i.has(u) && !o.replacements.has(u)) o.replacements.set(u, d);
  }
  return o;
}
function zjr(e, n, r) {
  if (!e) return;
  return dKs(n, r, e.replacements);
}
function He(e, n) {
  let r = O_(e);
  if (r === void 0) return `storage write failed: ${e.code}`;
  let o = Error("storage write failed");
  return ((o.code = r), (o.path = n), N(o));
}
function N(e) {
  let n = e;
  if (n.code)
    switch (n.code) {
      case "ENOENT":
        return `Directory not found: ${n.path ?? "unknown path"}`;
      case "EACCES":
        return `Permission denied: ${n.path ?? "unknown path"}`;
      case "ENOSPC":
        return "No space left on device";
      case "EROFS":
        return "Read-only file system";
      case "EMFILE":
        return "Too many open files";
      case "EEXIST":
        return `File already exists: ${n.path ?? "unknown path"}`;
      default:
        return `${n.code}: ${n.message}`;
    }
  return e.message;
}
var oe = 4194304,
  je = j(16);
async function CHt(e, n, r, { threshold: o = MEe, maxPersistBytes: i = _Qo, storageV5: u } = {}) {
  if (e.length <= o) return e;
  let d = Se("sha256", je);
  d.update(`${n}\x00${r}\x00`);
  for (let v = 0; v < e.length; v += oe) d.update(e.slice(v, v + oe), "utf16le");
  let f = Dke(),
    g = Buffer.byteLength(e),
    _ = g <= i,
    R = await qq(
      e,
      `hook-${n}-${_ ? d.digest("hex").slice(0, 32) : j(16).toString("hex")}-${r}`,
      f,
      u,
      i,
    );
  if (
    _ &&
    !Yq(R) &&
    oE() === void 0 &&
    (
      await Xn()
        .lstat(R.filepath)
        .catch(() => {
          return;
        })
    )?.size !== g
  )
    R = await qq(e, `hook-${n}-${j(16).toString("hex")}-${r}`, f, u, i);
  if (Yq(R)) {
    if (oE() !== void 0) return eQn(e, o)?.message ?? e;
    l("tengu_hook_output_persisted", {
      source: p(r),
      originalSizeBytes: e.length,
      persistedSizeBytes: 0,
      truncatedFallback: !0,
    });
    let v = ne(e, o);
    return `${Tu(ol(e), v)}${v}

[Hook ${r} truncated at ${o} chars \u2014 persist-to-disk failed: ${R.error}]`;
  }
  let w = mxe(R);
  return (
    l("tengu_hook_output_persisted", {
      source: p(r),
      originalSizeBytes: R.originalSize,
      persistedSizeBytes: w.length,
      truncatedFallback: !1,
      truncatedAtCap: R.truncatedAtBytes !== void 0,
    }),
    w
  );
}
function tQn(e, n) {
  return n.startsWith(T9) && n.endsWith(gHe) && n !== e;
}
var ie;
function W(e) {
  return ((ie ??= LIe([{ tags: ["persisted-output"] }])), ie.neutralize(e));
}
export {
  aKs,
  Mla,
  Dla,
  Lla,
  QJn,
  FYl,
  $Yl,
  lKs,
  Hla,
  Krt,
  T9,
  gHe,
  Bjr,
  Nla,
  Fla,
  A9,
  pB,
  ZJn,
  UYl,
  qq,
  mxe,
  BYl,
  eQn,
  jYl,
  fXt,
  yHe,
  jjr,
  EGe,
  Yq,
  Wjr,
  WYl,
  GYl,
  $la,
  zYl,
  Ula,
  Gjr,
  Bla,
  KYl,
  VYl,
  dKs,
  zjr,
  CHt,
  tQn,
};
