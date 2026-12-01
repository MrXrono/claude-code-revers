// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { A9, pB, EGe } from "/$bunfs/root/chunk-p5r3sb8n.js";
import { EL } from "/$bunfs/root/chunk-e4ds40ak.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Qy } from "/$bunfs/root/chunk-hftd0jk1.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function Amt(e) {
  return EL(e) ? e.message : "a value that is not a Claude Code error, so it is not shown";
}
var k = 1e4;
function C(e) {
  return e.length > 1000 && /^[A-Za-z0-9+/=]+$/.test(e.slice(0, 256));
}
function R(e) {
  let n = 0,
    i = 0,
    o = [e];
  while (o.length > 0) {
    if (++i > k) return 1 / 0;
    let r = o.pop();
    if (typeof r === "string") {
      if (!C(r)) n += r.length;
    } else if (r !== null && typeof r === "object") {
      let s = Array.isArray(r) ? r : Object.values(r);
      if (i + o.length + s.length > k) return 1 / 0;
      for (let u of s) o.push(u);
    }
  }
  return n;
}
function p(e) {
  return `Output too large to show here${Number.isFinite(e) ? ` (about ${wn(e)})` : ""}. The whole output is in the Claude Code session on the computer running it.`;
}
function b(e, n) {
  let { preview: i, hasMore: o } = EGe(e, pB),
    r = ne(e, i.length),
    s = n ? " The whole output is in the Claude Code session on the computer running it." : "";
  return `Output too large to show here (${wn(Buffer.byteLength(e, "utf8"))}).${s} First ${wn(pB)}:
${r}${
  o
    ? `
...`
    : ""
}`;
}
function x(e, n, i) {
  if (n === "") return;
  let o = A9(
      e.name,
      e.maxResultSizeChars,
      e.persistenceThresholdCeiling,
      e.skipAggregateToolResultBudget === !0,
    ),
    r = Number.isFinite(o) ? o : Qy;
  return n.length <= r ? n : b(n, i);
}
function K0i(e, n) {
  if (e === Ee || e === kt) return;
  return n !== null && typeof n === "object" && "result" in n && typeof n.result === "string"
    ? n.result
    : void 0;
}
function T(e, n) {
  if (
    (e !== Ee && e !== kt) ||
    n === null ||
    typeof n !== "object" ||
    !("persistedOutputPath" in n) ||
    typeof n.persistedOutputPath !== "string" ||
    n.persistedOutputPath === ""
  )
    return;
  return "persistedOutputSize" in n && typeof n.persistedOutputSize === "number"
    ? n.persistedOutputSize
    : 1 / 0;
}
function Vhl(e, n, i) {
  if (n.servedText !== void 0) return { kind: "built", toolName: e.name, from: "servedText" };
  let o = T(e.name, i);
  if (o === void 0)
    return {
      kind: "built",
      toolName: e.name,
      from: n.mcpContent === !0 ? "mcpContent" : "toolOutput",
    };
  let r =
    n.resultBeforeReadBack === void 0
      ? p(o)
      : w(e, n.resultBeforeReadBack, n.toolUseId, n.mcpContent === !0, !0);
  return r === void 0 ? void 0 : { kind: "stored", text: r };
}
function lAo(e, n, i, o, r) {
  if (n === "servedText") {
    let u = K0i(e.name, i);
    return u === void 0 ? void 0 : x(e, u, r);
  }
  let s = T(e.name, i);
  if (s !== void 0) return p(s);
  return w(e, i, o, n === "mcpContent", r);
}
function w(e, n, i, o, r) {
  try {
    let s = A9(
        e.name,
        e.maxResultSizeChars,
        e.persistenceThresholdCeiling,
        e.skipAggregateToolResultBudget === !0,
      ),
      u = Number.isFinite(s),
      d = u ? s : Qy;
    if (!u) {
      let f = R(n);
      if (f > d * 10) return p(f);
    }
    let l = e.mapToolResultToToolResultBlockParam(n, i)?.content,
      m = Array.isArray(l) && (e.isMcp !== !0 || o),
      c =
        typeof l === "string"
          ? l
          : m
            ? l
                .filter((f) => f?.type === "text" && typeof f.text === "string")
                .map((f) => f.text)
                .join(`
`)
            : l !== void 0 && l !== null
              ? y(l)
              : "";
    if (c === "") return;
    return c.length <= d ? c : b(c, r);
  } catch (s) {
    t(
      `Could not build the Remote Control result text for a script's ${e.name} call; the Remote Control apps will show an empty result: ${Amt(s)}`,
      { level: "error" },
    );
    return;
  }
}
var h = 1e4,
  g = 50000,
  a = 1e4;
function Pqt(e, n, i) {
  let o = 0,
    r = 0,
    s = [e];
  while (s.length > 0 && o <= n && r <= i) {
    let u = s.pop();
    if ((r++, typeof u === "string")) o += u.length;
    else if (Array.isArray(u)) {
      for (let d of u) if ((s.push(d), r + s.length > i)) return { chars: o, values: r + s.length };
    } else if (De(u))
      for (let d in u) {
        if (!Object.hasOwn(u, d)) continue;
        if (((o += d.length), s.push(u[d]), r + s.length > i || o > n))
          return { chars: o, values: r + s.length };
      }
  }
  return { chars: o, values: r };
}
function qhl(e, n) {
  if (e.isMcp === !0 || T(e.name, n) !== void 0) return;
  let i = e.stripForCreation
      ? e.stripForCreation(n)
      : e.stripToolUseResultAtCreation && e.stripForStorage
        ? e.stripForStorage(n, !1)
        : n,
    o = Pqt(i, g, a);
  return o.chars <= g && o.values <= a ? i : void 0;
}
function Yhl(e) {
  if (typeof e === "string") {
    if (e.length <= h) return;
    let u = ne(e, h);
    return `${u}
\u2026[${e.length - u.length} more characters, not sent to Remote Control]`;
  }
  if (Array.isArray(e)) {
    let u = Pqt(e, g, a);
    return u.chars > g || u.values > a ? "[too large to send to Remote Control]" : void 0;
  }
  if (!De(e)) return;
  let n = !1,
    i = 0,
    o = 0,
    r = {},
    s = Object.keys(e);
  for (let [u, d] of s.entries()) {
    let l = e[d],
      m = l;
    if (typeof l === "string" && l.length > h) {
      let f = ne(l, h);
      m = `${f}
\u2026[${l.length - f.length} more characters, not sent to Remote Control]`;
    } else if (l !== null && typeof l === "object") {
      let f = Pqt(l, h, a);
      if (f.chars > h || f.values > a) m = "[too large to send to Remote Control]";
    }
    let c = Pqt(m, g, a);
    if (i + c.chars + d.length > g || o + c.values + 1 > a) {
      let f = s.length - u;
      return ((r["[not sent to Remote Control]"] = `${f} more ${f === 1 ? "field" : "fields"}`), r);
    }
    if (((i += c.chars + d.length), (o += c.values + 1), m !== l)) n = !0;
    r[d] = m;
  }
  return n ? r : void 0;
}
export { Amt, K0i, Vhl, lAo, Pqt, qhl, Yhl };
