// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var O7t = "\u3002\u3001\uFF1F\uFF01",
  Bde = String.raw`[\s${"\u3002\u3001\uFF1F\uFF01"}]`,
  _ =
    /@\[[^[\]\n]{1,200}\]\((?:claude-ref:[A-Za-z0-9:_.=;-]{0,161} "[^"\n]{1,200}"|https:\/\/docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/[\w-]{16,})\)/uy;
function lK(n) {
  if (!n.includes("@[")) return n;
  let o = [],
    i = -1,
    c = -1,
    r = 0,
    f = 0,
    l = -1,
    m = -1,
    h = -1,
    g = !1,
    a = -1,
    e = 0;
  while (e < n.length) {
    let s = n[e];
    if (
      s ===
      `
`
    ) {
      (l = f > 0 ? p(l, i) : -1), (i = -1), (h = -1), (a = -1), (c = -1), (r = 0), e++;
      continue;
    }
    let t = n[e + 1];
    if (
      s === "\\" &&
      (t === "(" || t === ")" || t === "\\" || t === "[" || (t === "]" && n[e + 2] !== "("))
    ) {
      if (t === "]" && l !== -1) d(o, l, e + 2, !0);
      if (t === "]" && a !== -1) d(o, a, e + 2, !0), (a = -1);
      e += 2;
      continue;
    }
    if (s === "@" && t === "[") {
      (m = p(m, e)), (_.lastIndex = e);
      let u = _.exec(n),
        N = p(l, i);
      if (u !== null && N === -1) {
        d(o, m, e + u[0].length, !0), (c = p(c, e)), (g = !0), (e += u[0].length);
        continue;
      }
      if (u !== null) {
        (e = O(n, e)), d(o, m, e, !1), (g = !0);
        continue;
      }
      if (i === -1 && l === -1) (i = m), (h = e);
      (a = e), f++, (e += 2);
      continue;
    }
    if (s === "[" && f > 0) f++;
    else if (s === "]" && f > 0) {
      if ((f--, l !== -1 && t !== "(")) d(o, l, e + 1, !0);
      if (a !== -1 && t !== "(" && !w(n, a + 2, e)) d(o, a, e + 1, !0);
      if (((a = -1), f === 0 && t !== "(")) {
        if (h !== -1 && !w(n, h + 2, e)) d(o, h, e + 1, !0);
        (i = -1), (l = -1), (h = -1);
      }
    }
    let b = s === "]" && n.startsWith("](claude-ref:", e);
    if (m !== -1 && (b || (s === "]" && n.startsWith("](https://docs.google.com/", e)))) {
      let u = n.indexOf(b ? '")' : ")", e);
      (e = O(n, u === -1 ? n.length : u)), d(o, m, e, !1), (g = !0);
      continue;
    }
    let A = s === ")" && r === 0;
    if ((s === "]" && t === "(") || (s === '"' && t === ")") || A) {
      let u = p(p(l, i), A ? -1 : c);
      if (u === -1 && g && s === '"') u = m;
      if (u !== -1) {
        let N = e;
        if (((e = O(n, e)), d(o, u, e, !1), n.slice(N, e).includes("](claude-ref:"))) g = !0;
        continue;
      }
    }
    if (s === "(") r++;
    else if (s === ")" && r > 0) r--;
    e++;
  }
  let k = "",
    E = 0;
  for (let { start: s, end: t, closed: b } of o) {
    let A = n.slice(s + 1, b ? t - 1 : t).replace(/[^\n]/g, " ");
    (k += n.slice(E, s) + "@" + A + (b ? n[t - 1] : "")), (E = t);
  }
  return k + n.slice(E);
}
function N6l(n) {
  let o = lK(n),
    i = "",
    c = 0;
  for (let r = n.indexOf('@"'); r !== -1; r = n.indexOf('@"', r + 2)) {
    let f = n.indexOf('"', r + 2);
    if (f === -1) break;
    let l = n.slice(r + 2, f).replace(/[^\n]/g, " ");
    (i += o.slice(c, r + 2) + l), (c = f);
  }
  return i + o.slice(c);
}
function d(n, o, i, c) {
  while ((n.at(-1)?.start ?? -1) >= o) n.pop();
  let r = n.at(-1);
  if (r !== void 0 && r.end > o) {
    if (i > r.end) (r.end = i), (r.closed = c);
    return;
  }
  n.push({ start: o, end: i, closed: c });
}
function w(n, o, i) {
  let c = n[i + 1];
  return !/\s/.test(n.slice(o, i)) && (c === "/" || (c === "." && STn(n, i + 2)));
}
function p(n, o) {
  return n === -1 ? o : o === -1 ? n : Math.min(n, o);
}
function O(n, o) {
  let i = n.indexOf(
    `
`,
    o,
  );
  return i === -1 ? n.length : i;
}
function STn(n, o) {
  let i = n.charCodeAt(o);
  return (i >= 48 && i <= 57) || (i >= 65 && i <= 90) || i === 95 || (i >= 97 && i <= 122);
}
export { O7t, Bde, lK, N6l, STn };
