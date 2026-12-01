// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie, bR } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, Sl, Cc } from "/$bunfs/root/chunk-09sg9z2y.js";
import { SRn } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { Lp } from "/$bunfs/root/chunk-jcvt2azr.js";
import { $u } from "/$bunfs/root/chunk-ya42mwdb.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var yrt = "modelFacingMessage";
var x = 20,
  H = 500,
  M = 64,
  j = 200,
  I = 24,
  PBo = 20,
  X = 4000,
  J = 4000,
  G = 7,
  q =
    /[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}\u034F\u115F\u1160\u17B4\u17B5\u180B-\u180F\u2065\u3164\uFE00-\uFE0F\uFFA0\uFFF0-\uFFF8\u{E0000}-\u{E0FFF}]/u;
function BJ(t) {
  if (t instanceof Ie) return t.message || $u;
  if (!(t instanceof Error)) return String(t);
  let { fullMessage: e, capped: n } = O(t),
    r =
      "truncationNote" in t && typeof t.truncationNote === "string" && t.truncationNote.length > 0
        ? t.truncationNote
        : void 0;
  return r !== void 0 && n !== e
    ? `${n}

${r}`
    : n;
}
function U4l(t) {
  let { fullMessage: e, capped: n } = O(t);
  return n !== e;
}
function O(t) {
  let n =
      OBo(t)
        .filter(Boolean)
        .join(`
`)
        .trim() || "Command failed with no output",
    r =
      "maxErrorChars" in t &&
      typeof t.maxErrorChars === "number" &&
      Number.isFinite(t.maxErrorChars) &&
      t.maxErrorChars > 0
        ? t.maxErrorChars
        : void 0;
  return { fullMessage: n, capped: Lp(n, r) };
}
function OBo(t) {
  if (t instanceof bR) return [`Exit code ${t.code}`, t.interrupted ? $u : "", t.stderr, t.stdout];
  let e = [SRn(t.message)];
  if ("stderr" in t && typeof t.stderr === "string") e.push(t.stderr);
  if ("stdout" in t && typeof t.stdout === "string") e.push(t.stdout);
  return e;
}
function T(t, e) {
  if (e || q.test(t)) return `\\u{${t.codePointAt(0)?.toString(16).toUpperCase()}}`;
  switch (t) {
    case "`":
      return "'";
    case "<":
      return "\u2039";
    case ">":
      return "\u203A";
    default:
      return t;
  }
}
function _7t(t) {
  let e = t.length - t.trimStart().length,
    n = t.trimEnd().length,
    r = "",
    o = "",
    h = 0,
    c = 0;
  for (let i of t) {
    if (((r += T(i, c < e || c >= n)), (c += i.length), r.length <= M - I)) (o = r), (h = c);
    if (r.length > M) break;
  }
  if (r.length <= M) return r;
  let l = "",
    p = t.length;
  for (let i of Array.from(Sl(t, I)).reverse()) {
    let d = p - i.length,
      f = T(i, d < e || d >= n) + l;
    if (f.length > I) break;
    (l = f), (p = d);
  }
  let g = p - h;
  return `${o}\u2026 [+${g} ${P(g, "char")}] \u2026${l}`;
}
function B4l(t) {
  let e = "",
    n = 0;
  for (let r of t) {
    let o = T(r, !1);
    if (e.length + o.length > j) break;
    (e += o), (n += r.length);
  }
  return { shown: e, taken: n };
}
function E(t) {
  if (t.length === 0) return "";
  return _7t(
    t.reduce((e, n, r) => {
      let o = String(n);
      if (typeof n === "number") return `${String(e)}[${o}]`;
      return r === 0 ? o : `${String(e)}.${o}`;
    }, ""),
  );
}
function F(t) {
  if (Array.isArray(t)) return t.every(F);
  if (!k(t)) return !0;
  return Object.entries(t).every(([e, n]) =>
    (e === "path" || e === "keys") && Array.isArray(n)
      ? n.every((r) => typeof r !== "string" || _7t(r) === r)
      : F(n),
  );
}
function U(t) {
  let e = t.message;
  return e.length <= J && F(t.issues) ? e : void 0;
}
function N(t, e) {
  return t.slice(0, e).map((n) => (typeof n === "string" ? _7t(n) : n));
}
function j4l(t) {
  let e = PBo;
  return (
    U(t) ??
    y(
      t.issues.slice(0, x).map((n) => {
        let r = { code: n.code, path: N(n.path, G) };
        if (n.code !== "unrecognized_keys") return r;
        let o = N(n.keys, e);
        return ((e -= o.length), { ...r, keys: o });
      }),
    )
  );
}
function gzs(t) {
  return t.code !== "invalid_type" && t.code !== "unrecognized_keys" && !L(t);
}
function L(t) {
  return t.code === "custom" && t.params?.[yrt] === !0;
}
function v(t) {
  return Math.max(
    0,
    ...t
      .filter((e) => e.path.length === 0)
      .map((e) => {
        switch (e.code) {
          case "invalid_type":
            return 2;
          case "invalid_value":
            return 1;
          case "invalid_union":
            return e.errors.length > 0 ? Math.min(...e.errors.map(v)) : 0;
          default:
            return 0;
        }
      }),
  );
}
function D(t) {
  if (t.code !== "invalid_union" || t.errors.length === 0) return [t];
  return t.errors
    .reduce((n, r) => {
      let o = v(r) - v(n);
      return o < 0 || (o === 0 && r.length < n.length) ? r : n;
    })
    .flatMap((n) => D({ ...n, path: [...t.path, ...n.path] }));
}
function yzs(t, e = "") {
  return `${t} was called with input that could not be parsed as JSON.
${e}Common causes: unescaped backslashes in file paths (use / or \\\\), unescaped control characters, or truncated output. Retry with valid JSON.`;
}
function yBr(t, e) {
  return `ToolJoinedLateError: ${t} did not run. It was not available when this call arrived, so its input could not be checked as it would run. This is not a judgment that the call is unsafe.${e ? " The copy of its input kept in this conversation is cut short." : ""} The tool is available now: write the call again in full.`;
}
function Osa(t, e) {
  return [!0, !1].some((n) => t === yBr(e, n));
}
function tJn(t, e) {
  return t
    ? `${t}

${e}`
    : e;
}
function dB(t, e) {
  let n = e.issues.every(gzs),
    r = n ? U(e) : void 0;
  if (r !== void 0) return r;
  let o = n ? e.issues.flatMap(D) : e.issues,
    h = o
      .filter((s) => s.code === "invalid_type" && (s.message ?? "").includes("received undefined"))
      .map((s) => s.path),
    c = o
      .filter((s) => s.code === "unrecognized_keys")
      .flatMap((s) => s.keys.map((a) => [...s.path, a])),
    l = o
      .filter((s) => s.code === "invalid_type")
      .filter((s) => !(s.message ?? "").includes("received undefined")),
    p = o.filter(L).map((s) => s.message),
    g = o.filter(gzs),
    i = h.length + c.length + l.length,
    d = i === PBo + 1 ? i : PBo,
    f = h.slice(0, d),
    C = l.slice(0, d - f.length),
    Z = c.slice(0, d - f.length - C.length),
    u = [
      ...f.map((s) => `The required parameter \`${E(s)}\` is missing`),
      ...Z.map((s) => `An unexpected parameter \`${E(s)}\` was provided`),
      ...C.map((s) => {
        let a = (s.message ?? "").match(/received (\w+)/),
          m = a ? a[1] : "unknown";
        return `The parameter \`${E(s.path)}\` type is expected as \`${s.expected}\` but provided as \`${m}\``;
      }),
    ],
    _ = i - u.length;
  if (_ > 0) u.push(`(${_} more ${P(_, "parameter")} not listed)`);
  u.push(
    ...g.slice(0, x).map((s) => {
      let a = E(s.path),
        m = a === "" ? "The input" : `The parameter \`${a}\``,
        w = Cc((s.message ?? "").replace(/^Invalid input(?:: |$)/, ""), H);
      if (w !== "") return `${m} is invalid: ${w}`;
      return s.code === "invalid_union"
        ? `${m} matches none of the accepted forms`
        : `${m} is invalid`;
    }),
  );
  let S = g.length - x;
  if (S > 0) u.push(`(${S} more ${P(S, "issue")} not listed)`);
  let b = X,
    R = p.filter((s, a) => ((b -= s.length), a === 0 || b >= 0));
  u.push(...R);
  let A = p.length - R.length;
  if (A > 0) u.push(`(${A} more ${P(A, "issue")} not listed)`);
  return `${t} failed due to the following ${u.length > 1 ? "issues" : "issue"}:
${u.join(`
`)}`;
}
export { yrt, PBo, BJ, U4l, OBo, _7t, B4l, j4l, gzs, yzs, yBr, Osa, tJn, dB };
