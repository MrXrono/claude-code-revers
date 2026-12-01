// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ap } from "/$bunfs/root/chunk-dp4gr656.js";
import { y, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Btn } from "/$bunfs/root/chunk-51v8sggp.js";
import { zCr, YLe, R9i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { qga, pit, h2o } from "/$bunfs/root/chunk-t43v600v.js";
import { NWe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Oat, q$t, Y$t, pud, IYr } from "/$bunfs/root/chunk-yhn4vepf.js";
import { mit } from "/$bunfs/root/chunk-1vf0th0c.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function aPt(e) {
  return IYr(e) || !1;
}
var a = "[conversation summary withheld: it may include account memory]";
function HAe(e, r) {
  let o = NWe(e.map(Btn)).filter(
      (t) => !zCr(t) && !(t.type === "system" && "persist" in t && t.persist === !1),
    ),
    n = T(e, r),
    s = Y$t(r.host === void 0);
  return o.map((t) => (A(t, n) ? S(t) : r.staysOnThisComputer ? t : s(t)));
}
function T(e, { host: r }) {
  return aPt(r) || e.some(zCr);
}
function A(e, r) {
  if (!r || e.type !== "user") return !1;
  let o = e.message;
  return e.isCompactSummary === !0 || e.repeatsCompactSummary === !0 || h2o(o?.content);
}
function S(e) {
  let r = e.isCompactSummary === !0 ? a : `<${ap}>${a}</${ap}>`,
    { modelOnlyText: o, ...n } = e,
    s = { ...n };
  for (let t of [...Oat, ...q$t]) if (t !== "summarizeMetadata") delete s[t];
  return {
    ...s,
    message: {
      ...e.message,
      role: e.message?.role ?? "user",
      content: typeof e.message?.content === "string" ? r : [{ type: "text", text: r }],
    },
  };
}
function wZe(e, r) {
  let o = k(pud(e));
  if (!T([], r)) return { jsonl: o, hits: 0 };
  let n = 0;
  return {
    jsonl: o
      .split(`
`)
      .map((t) => {
        let i = 0;
        while (t.charCodeAt(i) === 0 || t.charCodeAt(i) === 65279) i++;
        let m = i > 0 ? t.slice(i) : t;
        if (m.trim() === "") return t;
        let p = B.some((c) => m.includes(c)),
          u;
        try {
          u = di(m);
        } catch {
          u = void 0;
        }
        if (!l(u)) return (n++, y({ type: "line-withheld", bytes: Buffer.byteLength(t) }));
        if (p && u.type === _) {
          let c = L(u);
          if (c !== void 0) return (n++, y(c));
          return t;
        }
        if (!p || u.type !== "user") return t;
        let d = l(u.message) ? u.message : void 0,
          g = d?.content;
        if (u.isCompactSummary !== !0 && u.repeatsCompactSummary !== !0 && !h2o(g)) return t;
        n++;
        let h = u.isCompactSummary === !0 ? a : `<${ap}>${a}</${ap}>`,
          f = { ...u };
        delete f.modelOnlyText;
        for (let c of [...Oat, ...q$t]) if (c !== "summarizeMetadata") delete f[c];
        return (
          (f.message = {
            role: "user",
            ...d,
            content: typeof g === "string" ? h : [{ type: "text", text: h }],
          }),
          y(f)
        );
      })
      .join(`
`),
    hits: n,
  };
}
function k(e) {
  return e
    .split(`
`)
    .map((r) => {
      if (!r.includes('"pluginRow"')) return r;
      try {
        let o = di(r),
          n = l(o) ? Btn(o) : o;
        return n === o ? r : y(n);
      } catch {
        return y({ type: "line-withheld", bytes: Buffer.byteLength(r) });
      }
    })
    .join(`
`);
}
var B = ['"isCompactSummary"', '"repeatsCompactSummary"', qga, pit],
  _ = "api-request-blob";
function L(e) {
  let r = l(e.message) ? e.message : void 0;
  if (r?.role !== "user") return;
  let { content: o } = r;
  if (typeof o === "string")
    return o.includes(pit) ? { ...e, message: { ...r, content: a } } : void 0;
  if (!Array.isArray(o)) return;
  let n = !1,
    s = o.map((t) => {
      if (mit(t) && t.text.includes(pit)) return ((n = !0), { ...t, text: a });
      return t;
    });
  return n ? { ...e, message: { ...r, content: s } } : void 0;
}
function l(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
function nko(e, r, o = []) {
  let n = {
    keys: C(
      e
        .filter((t) => t.trim() !== "")
        .flatMap(R9i)
        .filter((t) => !a.includes(t)),
    ).sort((t, i) => i.length - t.length),
    replaced: C(o.map((t) => t.trim()).filter((t) => t !== "" && !a.includes(t))).sort(
      (t, i) => i.length - t.length,
    ),
    hits: 0,
  };
  return {
    messages:
      n.keys.length === 0 && n.replaced.length === 0
        ? r
        : r.flatMap((t) => {
            if (t.role !== "user") return [t];
            let i = w(t.content, n);
            return i === void 0 ? [] : [{ ...t, content: i }];
          }),
    keys: n.keys.length + n.replaced.length,
    hits: n.hits,
  };
}
function w(e, r) {
  if (typeof e === "string") {
    let n = M(e, r);
    return x(n) ? void 0 : n;
  }
  let o = e.flatMap((n) => {
    if (R(n)) {
      let s = M(n.text, r);
      return x(s) ? [] : [{ ...n, text: s }];
    }
    if (I(n) && n.content !== void 0) return [{ ...n, content: w(n.content, r) ?? "" }];
    return [n];
  });
  return o.length === 0 ? void 0 : o;
}
function R(e) {
  return e.type === "text" && "text" in e && typeof e.text === "string";
}
function I(e) {
  return e.type === "tool_result";
}
function M(e, r) {
  let o = e;
  for (let n = 0; ; n++) {
    if (n > e.length) return a;
    let s = r.replaced.find((p) => o.includes(p)),
      t = r.keys.find((p) => o.includes(p)),
      i = s !== void 0 && (t === void 0 || s.length >= t.length) ? s : t;
    if (i === void 0) return o;
    let m = o.split(i);
    (r.hits += m.length - 1), (o = m.join(i === s ? a : ""));
  }
}
function x(e) {
  return YLe(e).trim() === "";
}
export { aPt, HAe, wZe, nko };
