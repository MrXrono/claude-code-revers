// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { FAt, WVe } from "/$bunfs/root/chunk-w4a9fxt3.js";
var a = 97,
  g = 122,
  m = 62,
  h = 10,
  R = /\s/;
function D(n) {
  return (n >= a && n <= g) || (n >= 65 && n <= 90) || (n >= 48 && n <= 57) || n === 95 || n === 45;
}
function T(n, t) {
  let e = t;
  while (e < n.length && D(n.charCodeAt(e))) e++;
  return e;
}
function O(n) {
  let t = new Map(),
    e = n.indexOf("</");
  while (e !== -1) {
    let r = n.charCodeAt(e + 2);
    if (r < a || r > g) {
      e = n.indexOf("</", e + 2);
      continue;
    }
    let i = T(n, e + 3);
    if (n.charCodeAt(i) === m) {
      let c = n.slice(e + 2, i),
        s = t.get(c);
      if (s) s.push(e);
      else t.set(c, [e]);
    }
    e = n.indexOf("</", i);
  }
  return t;
}
function S(n) {
  if (!n.includes("</")) return n;
  let t = O(n);
  if (t.size === 0) return n;
  let e = new Map(),
    r = [],
    i = 0,
    c = -1,
    s = n.indexOf("<");
  while (s !== -1) {
    let p = n.charCodeAt(s + 1);
    if (p < a || p > g) {
      s = n.indexOf("<", s + 1);
      continue;
    }
    let o = T(n, s + 2),
      l = -1;
    if (o < n.length) {
      if (n.charCodeAt(o) === m) l = o + 1;
      else if (R.test(n.charAt(o))) {
        if (c < o) {
          if (((c = n.indexOf(">", o)), c === -1)) break;
        }
        l = c + 1;
      }
    }
    if (l !== -1) {
      let f = n.slice(s + 1, o),
        d = t.get(f);
      if (d) {
        let E = e.get(f) ?? 0;
        while (E < d.length && d[E] < l) E++;
        if ((e.set(f, E), E < d.length)) {
          let u = d[E] + f.length + 3;
          if (n.charCodeAt(u) === h) u++;
          r.push(n.slice(i, s)), (i = u), (s = n.indexOf("<", u));
          continue;
        }
      }
    }
    s = n.indexOf("<", o);
  }
  if (i === 0) return n;
  return (r.push(n.slice(i)), r.join(""));
}
function N(n) {
  return S(WVe(n));
}
function a5o(n) {
  return pUt(n) || n;
}
function pUt(n) {
  return N(n).trim();
}
function NJs(n) {
  return pUt(
    FAt(n)
      .flatMap((t) => (t.kind === "text" ? [t.text] : []))
      .join(`
`),
  );
}
var G_ = "<system-reminder>",
  UR = "</system-reminder>",
  jso = '<system-reminder id="',
  WCa = '</system-reminder id="',
  mUt = '">',
  xfd = 16,
  A = /^[0-9a-f]{16,32}$/,
  I = 32;
function Vkt(n) {
  return typeof n === "string" && A.test(n);
}
function qkt(n) {
  if (!n.startsWith(jso)) return;
  let t = jso.length,
    e = n.slice(t, t + I + mUt.length + 1),
    r = e.indexOf(mUt),
    i = r === -1 ? void 0 : e.slice(0, r);
  return Vkt(i) &&
    e.startsWith(
      `${mUt}
`,
      r,
    )
    ? i
    : void 0;
}
function v8r(n) {
  return qkt(n) !== void 0;
}
var _ = G_.slice(0, -1);
function GCa(n) {
  return n.startsWith(_) && /[\s\x1c-\x1f\x85]/.test(n.charAt(_.length));
}
function hUt(n) {
  return GCa(n) ? `&lt;${n.slice(1)}` : n;
}
function BIn(n) {
  let t = n,
    e = t.indexOf(G_);
  while (e >= 0) {
    let r = t.indexOf(UR, e);
    if (r < 0) break;
    (t = t.slice(0, e) + t.slice(r + UR.length)), (e = t.indexOf(G_));
  }
  return t;
}
var C = /<(ide_opened_file|ide_selection)(?:\s[^>]*)?>[\s\S]*?<\/\1>\n?/g;
function Wso(n) {
  return n.replace(C, "").trim();
}
export { a5o, pUt, NJs, G_, UR, jso, WCa, mUt, xfd, Vkt, qkt, v8r, GCa, hUt, BIn, Wso };
