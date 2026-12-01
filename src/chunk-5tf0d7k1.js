// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, ce, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { _f } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { fF } from "/$bunfs/root/chunk-km97xqf9.js";
import { JZn, QZn, pd, l2r } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { bne } from "/$bunfs/root/chunk-6n9e6neq.js";
import { kYl } from "/$bunfs/root/chunk-mhwf42g5.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k, Kb } from "/$bunfs/root/chunk-grpz3ary.js";
var _ = ["announced", "inline"];
function P1o() {
  return _f();
}
var x = f(() =>
  u({
    systemPrompt: I(o()),
    tools: I(
      u({ name: o(), description: o(), schema: Te(o(), ce()).optional(), server: o().optional() }),
    ).optional(),
    cliPrefix: o().optional(),
    reminderFold: M()
      .optional()
      .catch(void 0),
    systemTurns: M()
      .optional()
      .catch(void 0),
    toolChangeHeader: M()
      .optional()
      .catch(void 0),
    inlineTools: M()
      .optional()
      .catch(void 0),
    keptReminders: M()
      .optional()
      .catch(void 0),
    toolResultSafeguards: M()
      .optional()
      .catch(void 0),
    systemTurnsAnsweredBy: o()
      .optional()
      .catch(void 0),
    effortAfterText: M()
      .optional()
      .catch(void 0),
    leadingTools: I(o())
      .optional()
      .catch(void 0),
    echoWireToolInputs: M()
      .optional()
      .catch(void 0),
    contextRendering: j(_)
      .optional()
      .catch(void 0),
  }),
);
function Ijr(e) {
  return {
    ...(e?.systemTurns !== void 0 && { systemTurns: e.systemTurns }),
    ...(e?.toolChangeHeader !== void 0 && { toolChangeHeader: e.toolChangeHeader }),
    ...(e?.inlineTools !== void 0 && { inlineTools: e.inlineTools }),
    ...(e?.keptReminders !== void 0 && { keptReminders: e.keptReminders }),
    ...(e?.toolResultSafeguards !== void 0 && { toolResultSafeguards: e.toolResultSafeguards }),
    ...(e?.systemTurnsAnsweredBy !== void 0 && { systemTurnsAnsweredBy: e.systemTurnsAnsweredBy }),
    ...(e?.effortAfterText !== void 0 && { effortAfterText: e.effortAfterText }),
    ...(e?.leadingTools !== void 0 && { leadingTools: e.leadingTools }),
  };
}
function pYl(e) {
  return e?.systemTurnsAnsweredBy === void 0 ? e : { ...e, systemTurnsAnsweredBy: void 0 };
}
var A = new Set([
  "prompt_snapshot",
  "prompt_render_point",
  "deferred_tools_record",
  "tool_offer_record",
]);
function mYl(e) {
  return e.filter((n) => n.type !== "attachment" || !A.has(n.attachment.type));
}
function kHt(e) {
  return e.type === "attachment" && e.attachment.type === "prompt_snapshot";
}
function w(e) {
  return e.type === "attachment" && e.attachment.type === "prompt_render_point";
}
var P = new WeakMap();
function ok(e) {
  let n = wp(e, "prompt_snapshot").findLast(kHt)?.attachment;
  if (n === void 0) return;
  let d = P.get(n);
  if (d) return d;
  let t = x().safeParse(n).data;
  if (!t) return;
  let r = t.tools ?? [],
    a = pd(t.systemPrompt),
    p = {
      record: n,
      systemPrompt: a,
      systemPromptHash: Mjr(a),
      toolDescriptions: new Map(r.map((c) => [c.name, c.description])),
      toolEntries: new Map(
        r.flatMap((c) => (c.schema !== void 0 && kYl(c.schema) ? [[c.name, c.schema]] : [])),
      ),
      toolServers: new Map(r.flatMap((c) => (c.server === void 0 ? [] : [[c.name, c.server]]))),
      cliPrefix: t.cliPrefix !== void 0 && l2r(t.cliPrefix) ? t.cliPrefix : void 0,
      reminderFold: t.reminderFold,
      wireShape: Ijr(t),
      echoWireToolInputs: t.echoWireToolInputs,
      contextRendering: t.contextRendering,
    };
  return (P.set(n, p), p);
}
function Qde(e, n) {
  return cxe(n) && !Y2s(e) ? ok(e) : void 0;
}
function eD(e, n) {
  return cxe(n) ? ok(e) : void 0;
}
function q2s(e, n) {
  return [...e.toolDescriptions].flatMap(([d, t]) => {
    if (n?.has(d)) return [];
    let r = e.toolEntries.get(d),
      a = e.toolServers.get(d);
    return [
      { name: d, description: t, ...(r && { schema: r }), ...(a !== void 0 && { server: a }) },
    ];
  });
}
function hYl() {
  return { type: "prompt_render_point", cause: "set_model_system_prompt" };
}
function Y2s(e) {
  if (wp(e, "prompt_render_point").length === 0) return !1;
  let n = wp(e);
  return n.findLastIndex(w) > n.findLastIndex(kHt);
}
var C =
  /\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{2}, \d{4}\b/g;
function S(e) {
  return e.replace(C, "Thursday, January 01, 1970");
}
function X2s(e, n, d = !1) {
  try {
    let t = ok(e),
      r = typeof n === "string" ? QZn(n) : n;
    if (t === void 0 || r === void 0 || r.length === 0) return !1;
    if (r.every((p) => t.systemPrompt.includes(p))) return !0;
    if (!d) return !1;
    let a = t.systemPrompt.map(S);
    return r.every((p) => a.includes(S(p)));
  } catch (t) {
    return (i(t), !1);
  }
}
var E = ["above_static_line", "between_lines", "below_boundary"];
function gYl(e, n, d = !1) {
  let t = ok(e);
  if (t === void 0) return { changed_part_kind: "other" };
  let r = typeof n === "string" ? QZn(n) : (n ?? []),
    a = r.indexOf(fF),
    p = t.systemPrompt.indexOf(fF);
  if (a === -1 || p === -1) return { changed_part_kind: "whole" };
  let c = T(r, a, d),
    g = T(t.systemPrompt, p, d),
    [y, ...l] = E.filter((h) => c[h] !== g[h]);
  if (y === void 0) return { changed_part_kind: "other" };
  if (l.length > 0)
    return {
      changed_part_kind:
        c.above_static_line === g.above_static_line ? "both_lower_parts" : "several",
    };
  let m = c[y].length - g[y].length;
  return m === 0
    ? { changed_part_kind: y, length_change_kind: "same_length" }
    : {
        changed_part_kind: y,
        length_change_kind: m > 0 ? "longer" : "shorter",
        length_change: Math.abs(m),
      };
}
function kla(e) {
  return wp(e, "prompt_snapshot")
    .filter(kHt)
    .map((n) => n.uuid);
}
var O = "user_memory";
function R(e, n) {
  let d = `</${n}>`,
    t = [`<${n}>`, `<${n} `].map((p) => e?.indexOf(p) ?? -1).filter((p) => p !== -1),
    r = t.length === 0 ? -1 : Math.min(...t),
    a = e?.lastIndexOf(d) ?? -1;
  return r === -1 || a < r ? void 0 : e?.slice(r, a + d.length);
}
function yYl(e, n, d) {
  try {
    let t = ok(e);
    if (t === void 0 || Y2s(e)) return;
    let r = t.systemPrompt.at(-1);
    for (let a of d) {
      let p = R(n, a),
        c = R(r, a);
      if (a === O && p !== void 0 && c !== void 0) continue;
      if (p !== c) return c === void 0 ? "appeared" : p === void 0 ? "vanished" : "changed";
    }
    return;
  } catch (t) {
    i(t);
    return;
  }
}
function cxe(e) {
  if (e.systemPromptSnapshot === !1) return !1;
  return (
    e.systemPromptSnapshot === !0 ||
    s.CLAUDE_CODE_SESSION_KIND === "bg" ||
    s.CLAUDE_CODE_REMOTE ||
    !bne()
  );
}
function Mjr(e) {
  return po(e.join("\x00"));
}
function D(e) {
  return e.type === "attachment" && e.attachment.type === "deferred_tools_record";
}
function uB(e) {
  let n = new Map(),
    d = new Set(),
    t = new Set(),
    r = new Map();
  try {
    for (let a of wp(e, "deferred_tools_record")) {
      if (!D(a)) continue;
      let {
        entries: p,
        nameOnlyAnnouncements: c,
        strippedReferences: g,
        toolInputCopies: y,
      } = a.attachment;
      if (!Kb(p) || !b(c) || !b(g)) continue;
      for (let l of p)
        if (k(l)) {
          let m = l.name;
          if (typeof m === "string") n.set(m, l);
        }
      for (let l of c ?? []) d.add(l);
      for (let l of g ?? []) t.add(l);
      for (let l of Kb(y) ? y : [])
        if (k(l)) {
          let { id: m, copy: h } = l;
          if (typeof m === "string" && (h === "wire" || h === "displayed")) r.set(m, h);
        }
    }
  } catch (a) {
    i(a), n.clear(), d.clear(), t.clear(), r.clear();
  }
  return { entries: n, nameOnlyAnnouncements: d, strippedReferences: t, toolInputCopies: r };
}
function T(e, n, d) {
  let t = n === 0 ? "" : (e[0] ?? ""),
    r = QZn(t, JZn),
    a = r.indexOf(JZn),
    p = {
      above_static_line: a === 0 ? "" : (r[0] ?? ""),
      between_lines: a === -1 ? "" : (r[a + 1] ?? ""),
      below_boundary: e[n + 1] ?? "",
    };
  return d ? qn(p, S) : p;
}
function b(e) {
  return e === void 0 || (Kb(e) && e.every((n) => typeof n === "string"));
}
export { P1o, Ijr, pYl, mYl, kHt, ok, Qde, eD, q2s, hYl, Y2s, X2s, gYl, kla, yYl, cxe, Mjr, uB };
