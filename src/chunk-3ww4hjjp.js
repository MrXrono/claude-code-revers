// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qo, hl, Ab } from "/$bunfs/root/chunk-8e8ebty4.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { yIn, gAa } from "/$bunfs/root/chunk-ebg7hwkt.js";
import { Rk } from "/$bunfs/root/chunk-fec5znh0.js";
import { isAbsolute as n, resolve as c } from "path";
import { pathToFileURL as a } from "url";
function W5(r) {
  if (!Rk(r)) return null;
  try {
    let e = Ab(r),
      t = Ab(c(e));
    if (hl(e) || Qo(t) || yIn(e) || yIn(t)) return null;
    let s = a(e);
    return s.hostname !== "" || gAa(s.href) ? null : s.href;
  } catch {
    return null;
  }
}
function f0r(r) {
  let e = /^file:/i.test(r);
  if (!e) {
    if (!(r.startsWith("/") && !Qo(r))) return r;
  }
  let t = e ? r.slice(5) : r;
  if (t.startsWith("//")) {
    if (((t = t.slice(2)), t === "localhost")) t = "/";
    else if (t.startsWith("localhost/")) t = t.slice(9);
  }
  let s = t.search(/[#?]/),
    u = s === -1 ? "" : t.slice(s),
    l = s === -1 ? t : t.slice(0, s);
  if (l === "") return null;
  try {
    l = decodeURIComponent(l);
  } catch {}
  if (((l = h(l)), !Rk(l))) return null;
  let f = n(l) ? l : c(fe(), l),
    i = W5(f);
  if (i === null) return null;
  let o = i + u;
  return gAa(o) ? null : o;
}
function h(r, e = n) {
  if (/^\/[A-Za-z]:(?=[\\/]|$)/.test(r) && e(r.slice(1))) return r.slice(1);
  return r;
}
export { W5, f0r };
