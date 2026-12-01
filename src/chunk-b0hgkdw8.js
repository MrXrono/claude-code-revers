// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { iD } from "/$bunfs/root/chunk-447wgs5b.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var S = "__artifactAsk",
  N = [
    "Claude wants to upload a file to this artifact.",
    "Claude wants to copy files from another artifact into this one.",
    "Claude wants to edit this artifact's data.",
  ],
  M = 64,
  lha = 3;
function U(e) {
  return e.length <= 2 ? e.join(" and ") : `${e.slice(0, -1).join(", ")}, and ${e.at(-1)}`;
}
var j = /"[^"]*"/g,
  v = "Let Claude read the comments on ";
function dha(e) {
  return `${v}${e ? `"${e}"` : "this artifact"}?`;
}
function I(e) {
  if (!e.startsWith(v)) return;
  for (let s of e.matchAll(new RegExp(`${j.source}|\\?(?=\\s)`, "g")))
    if (s[0] === "?") return s.index + 1;
  return;
}
function eit(e) {
  try {
    return e === void 0 ? void 0 : iD(e);
  } catch {
    return;
  }
}
function Czo(e, s, n) {
  let t = le().askCards.get(s);
  if (t === void 0 || t.reason !== n || eit(e) !== t.input) return;
  return t.card;
}
function cha(e, s = (n) => n) {
  let { request: n, script: t, text: r, documents: o, files: a, file: f, source: i } = e,
    c = [];
  if (k(n) && typeof n.method === "string" && typeof n.path === "string") {
    let d = k(n.query)
        ? new URLSearchParams(
            Object.entries(n.query).flatMap(([p, l]) => {
              let m = typeof l === "string" ? l : y(l);
              return m === void 0 ? [] : [[p, m]];
            }),
          ).toString()
        : "",
      u = s(d === "" ? n.path : `${n.path}?${d}`);
    if (/^[A-Za-z]{1,16}$/.test(n.method) && /^[^\s\p{Cc}]+$/u.test(u)) {
      if ((c.push(`${n.method.toUpperCase()} ${u}`), n.body !== void 0))
        c.push(`Request body \xB7 ${T(L(n.body))}`);
    }
  }
  for (let d of [t, r])
    if (typeof d === "string" && d.trim() !== "") {
      let [u = "", ...p] = F(d.trim());
      c.push(`${T(p.length + 1)} \xB7 ${u}`);
    }
  if (o !== void 0) c.push(`${o} ${P(o, "document")}`);
  if (a !== void 0) {
    let d = a.count - a.names.length,
      u = a.names.map((l) => `"${l}"`),
      p = U(d > 0 ? [...u, `${d} more`] : u);
    c.push(`${a.count} ${P(a.count, "file")} \xB7 ${p}`);
  }
  if (i !== void 0) c.push(`source: ${i}`);
  if (f !== void 0) c.push(`file: ${f}`);
  return c;
}
function L(e, s = new WeakSet()) {
  if (typeof e === "string") return F(e).length;
  if (typeof e !== "object" || e === null || s.has(e)) return 1;
  s.add(e);
  let n = Array.isArray(e) ? e : Object.values(e);
  return n.length === 0 ? 1 : n.reduce((t, r) => t + (typeof r === "string" ? 1 : L(r, s)), 2);
}
function F(e) {
  return e.split(/\r\n|[\r\n\u2028\u2029]/);
}
function T(e) {
  return `${e} ${e === 1 ? "line" : "lines"}`;
}
function K(e, s, n, t = le().askCardFacts.get(e)) {
  let r = le(),
    o = r.askClassCards.get(e),
    a = t?.target,
    f = t?.values ?? [],
    i = t?.audience ?? "";
  if (
    (r.askClassCards.delete(e),
    r.askCardFacts.delete(e),
    t === void 0 ||
      t.generic === !0 ||
      s.behavior !== "ask" ||
      (s.decisionReason?.type !== "safetyCheck" && s.decisionReason?.type !== "other") ||
      s.decisionReason.reason.trim() === "")
  )
    return;
  let c = s.decisionReason.reason,
    d = c.indexOf(`

`),
    u = d === -1 ? c : c.slice(0, d),
    p =
      d === -1
        ? []
        : c
            .slice(d + 2)
            .split(`
`)
            .filter((C) => C !== ""),
    l = s.updatedInput ?? n,
    m = k(l) ? l[S] : void 0,
    g;
  if (m === void 0) {
    let h = N.find((w) => u.startsWith(w))?.length ?? I(u),
      A = h === void 0 ? u : u.slice(0, h),
      x = h === void 0 ? "" : u.slice(h).trim(),
      b = a?.title ?? "",
      D = b !== "" ? `"${b}"` : a?.url,
      R = [],
      O = (w) => p.some((q) => q.endsWith(w));
    if (D !== void 0 && !A.includes(D) && !O(D)) R.push(D);
    let _ = a?.url;
    if (t?.foreign === !0 && _ !== void 0 && !A.includes(_) && !R.includes(_) && !O(_)) R.push(_);
    if (x !== "") R.push(x);
    let W = i === "" || u.replace(j, "").includes(i);
    g = { question: A, lines: R, values: [...p, ...(W ? f : [...f, i])] };
  } else if (o !== void 0 && o.reason === u && eit(m) === o.stamp) {
    let [C, ...h] = o.parts,
      A = i === "" || o.saysPublic;
    g = C === void 0 ? void 0 : { question: C, lines: h, values: A ? f : [...f, i] };
  }
  let E = eit(l);
  if (E !== void 0 && g !== void 0) ege(r.askCards, e, { input: E, card: g, reason: c });
  return g;
}
function uha(e, s) {
  let n = e.checkPermissions;
  return eKr(e, {
    async checkPermissions(t, r) {
      let o = await n.call(this, t, r),
        a = r.toolUseId,
        f = o.behavior === "ask" ? (o.updatedInput ?? t) : null;
      if (a !== void 0 && k(f)) {
        let i;
        try {
          i = s(f, r);
        } catch {
          i = { values: [], generic: !0 };
        }
        ege(le().askCardFacts, a, i);
      }
      return o;
    },
  });
}
function Rzo(e) {
  let s = e.checkPermissions;
  return eKr(e, {
    async checkPermissions(n, t) {
      let r = t.toolUseId;
      if (r !== void 0) {
        let d = le();
        d.askCards.delete(r), d.askClassCards.delete(r), d.askCardFacts.delete(r);
      }
      let o = await T6s(r, () => s.call(this, n, t)),
        a = r === void 0 ? void 0 : K(r, o, n);
      if (o.behavior !== "ask") return o;
      let { consentWordsOnRecord: f, ...i } = o,
        c = i.updatedInput ?? n;
      return i.localDisplayOnly === !0 &&
        k(c) &&
        eit(c[S]) !== void 0 &&
        a !== void 0 &&
        a.lines.length === 0 &&
        a.values.length === 0 &&
        i.decisionReason?.type === "safetyCheck" &&
        a.question === i.decisionReason.reason
        ? { ...i, consentWordsOnRecord: !0 }
        : i;
    },
  });
}
async function T6s(e, s) {
  let n = !1;
  try {
    let t = await s();
    return ((n = t.behavior === "deny"), t);
  } finally {
    let t = le();
    if (e !== void 0 && !n && !t.askClassPending.has(e)) t.askClassFirstWords.set(e, "");
  }
}
function ege(e, s, n) {
  if ((e.delete(s), e.set(s, n), e.size > M)) {
    let t = e.keys().next().value;
    if (t !== void 0) e.delete(t);
  }
}
function eKr(e, s) {
  return Object.defineProperties(
    Object.defineProperties({}, Object.getOwnPropertyDescriptors(e)),
    Object.getOwnPropertyDescriptors(s),
  );
}
export { lha, dha, eit, Czo, cha, uha, Rzo, T6s, ege, eKr };
