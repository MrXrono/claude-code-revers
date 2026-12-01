// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { HV, MJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { J1 } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { yi, GL, $r, vue, bo } from "/$bunfs/root/chunk-146dcaqz.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function kgl(a) {
  let e = a.trim(),
    t = yi(),
    r = GL(e);
  if (r !== null) return { slug: r, url: bo({ slug: r, env: t }) };
  let o = e.toLowerCase();
  if ($r.test(o)) return { slug: o, url: bo({ slug: o, env: t }) };
  let n = vue(e);
  if (n === null)
    return { error: "Error: --watch-artifact expects an artifact id or a claude.ai artifact URL" };
  if (n.env !== t)
    return {
      error: `Error: --watch-artifact got a ${n.env} artifact URL, but this session is signed in to ${t}`,
    };
  return { slug: n.slug, url: bo(n) };
}
var s = null;
function vgl(a) {
  s = a;
}
function Egl() {
  let a = s;
  return ((s = null), a);
}
function Tgl() {
  return s;
}
function yAo(a) {
  let e = [];
  for (let t = 0; t < a.length; t++) {
    let r = L(a, t);
    if (r === "--watch-artifact" || r === "--watch-artifact-no-autoreact") {
      t++;
      continue;
    }
    if (r.startsWith("--watch-artifact=") || r.startsWith("--watch-artifact-no-autoreact="))
      continue;
    e.push(r);
  }
  return e;
}
function yvs(a, e) {
  a = a.toLowerCase();
  let t = ["--watch-artifact", "--watch-artifact-no-autoreact"],
    r = HV(),
    o = [],
    n = !1;
  for (let i = 0; i < r.length; i++) {
    let c = L(r, i);
    if (
      t.some((u) => (c === u && r[i + 1]?.toLowerCase() === a) || c.toLowerCase() === `${u}=${a}`)
    ) {
      if (c.indexOf("=") === -1) i++;
      n = !0;
      continue;
    }
    o.push(c);
  }
  if (n) MJe(o), J1("--watch-artifact", ["--watch-artifact-no-autoreact"], null, void 0, e);
}
function Agl(a) {
  let e = HV(),
    t;
  for (let [r, o] of e.entries())
    if (o === "--watch-artifact" && e[r + 1] !== void 0) t = L(e, r + 1).toLowerCase();
    else if (o.startsWith("--watch-artifact=")) t = o.slice(17).toLowerCase();
  if (t === void 0) return !1;
  return (
    MJe([...yAo(HV()), "--watch-artifact-no-autoreact", t]),
    J1("--watch-artifact-no-autoreact", ["--watch-artifact"], t, void 0, a),
    !0
  );
}
export { kgl, vgl, Egl, Tgl, yAo, yvs, Agl };
