// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lr, cd, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { cXe, Ec, lo, Ti, KKe, g$a, qsi, y$a } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { tP } from "/$bunfs/root/chunk-km97xqf9.js";
import { hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ay } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { een } from "/$bunfs/root/chunk-fxfwt07w.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { dirname as N } from "path";
var i = "anthropics",
  a = "anthropic",
  v = `github.com/${i}/${a}`;
function w(o) {
  return KKe(o) === v;
}
function O(o) {
  let e = "elsewhere";
  for (let r = lo(o); r !== null; ) {
    let t = Ti(r);
    if (t !== null && w(t)) return "monorepo";
    if (t !== null && g$a(t)) e = "undetermined";
    let s = N(r),
      p = s === r ? null : lo(s);
    if (p !== null && p.length >= r.length) {
      e = "undetermined";
      break;
    }
    r = p;
  }
  let n = R(o).verdict;
  return n === "elsewhere" ? e : n;
}
function R(o) {
  return { verdict: "elsewhere" };
}
function Mid(o) {
  return cXe(Ec().monorepoVerdictByDir, o, O);
}
function y(o) {
  return o.replace(/(?:%[0-9a-f]{2})+/gi, (e) => {
    try {
      return decodeURIComponent(e);
    } catch {
      return e.replace(/%(..)/g, (n, r) => String.fromCharCode(parseInt(r, 16)));
    }
  });
}
var E = new RegExp(`${i}[^]*${a}`),
  M = new RegExp(`^${a}(?:\\.git)*$`);
function c(o) {
  let e = y(o).toLowerCase(),
    n = e.split(/[^a-z0-9._-]+/).filter((r) => r !== "" && r !== ".");
  return n.includes("..") ? E.test(e) : n.some((r, t) => r === i && M.test(n[t + 1] ?? ""));
}
function u(o) {
  let e = [],
    n = !1;
  return (
    een(
      o,
      {
        entry: (r, t, s) => {
          if (/^(?:push)?insteadof$/.test(t)) n = !0;
          if (s !== void 0) e.push(s);
        },
        malformed: () => {
          n = !0;
        },
      },
      { maxLines: 1 / 0 },
    ),
    { values: e, provesNothing: n }
  );
}
function d(o) {
  return (
    u(o).values.some(c) ||
    o
      .split(`
`)
      .some((e) => c(e) || (e.includes("\\") && c(e.replace(/\\(.)/g, "$1"))))
  );
}
var T = 1048576;
function b(o) {
  let e = qsi(o, T);
  if (e.ok) return d(e.text) ? "names" : null;
  return e.cause === "oversize" || e.cause === "nul_byte" || e.cause === "not_a_file"
    ? "unfit"
    : null;
}
function Did(o) {
  return b(o) !== null;
}
function A(o) {
  let e = y$a(o);
  return e !== null && !u(e).provesNothing && !d(e);
}
function Lid(o) {
  return cXe(Ec().monorepoRuledOutByRoot, o, A);
}
function b6r(o) {
  return !1;
}
function Hid() {
  return;
}
function Nid(o, e) {
  return !1;
}
function Fid(o) {
  return !1;
}
function QZt(o) {
  return Gr(o.host) && o.owner.toLowerCase() === i && o.name.toLowerCase() === a;
}
import { homedir as P } from "os";
import { dirname as f, join as S, resolve as x } from "path";
var l = se(new Map(), (o) => o.clear());
function k6r(o) {
  let e = Qe(cn(o)).slice(0, 16);
  return S(`${Ay(o)}.${e}`, tP);
}
function m(o) {
  return K() ? void 0 : k6r(ZZt(o));
}
function ZZt(o) {
  let e = Ti(o);
  return e === null || k(e) ? o : e;
}
function $id(o) {
  let e = m(o);
  return e === void 0 ? [] : [f(e), f(k6r(o))];
}
function Dka() {
  return cd() ?? lr();
}
function FNe() {
  let o = Dka();
  return o === null ? void 0 : hm() ? k6r(lr() ?? o) : m(o);
}
function k(o) {
  let e;
  try {
    e = P();
  } catch {
    return !1;
  }
  if (e === "") return !1;
  if (o === cn(x(e))) return !0;
  let n = l.get(e);
  if (n === void 0) (n = cn(Ao(re(), e).resolvedPath)), l.set(e, n);
  return o === n;
}
export { Mid, Did, Lid, b6r, Hid, Nid, Fid, QZt, k6r, ZZt, $id, Dka, FNe };
