// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { AGe } from "/$bunfs/root/chunk-kt1h1mw5.js";
import { eP, yV } from "/$bunfs/root/chunk-km97xqf9.js";
import { basename as l, resolve as u } from "path";
var o = 100,
  f = 900,
  h = 300;
function mHe(t) {
  return y(t).replace(
    /[^\x20-\x7e]/g,
    (n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
function TAn(t) {
  let n = mHe(t);
  if (n.length <= h) return n;
  let e = [...t],
    r = e.length,
    i = 5;
  while (r > 0) {
    if (((i += mHe(e[r - 1]).length - 2), i > h)) break;
    r--;
  }
  return mHe(`...${e.slice(r).join("")}`);
}
function MYl(t) {
  let n = [],
    e = 0;
  for (let { path: i, name: a, size: c } of t) {
    let g = `${TAn(i)}${l(i) === a ? "" : `, the file ${TAn(a)}`} (${c} bytes)`;
    if (((e += g.length + 2), e > f)) break;
    n.push(g);
  }
  let r = t.length - n.length;
  return `Attaches ${t.length} ${P(t.length, "file")}: ${n.join("; ")}${r > 0 ? `; and ${r} more` : ""}`;
}
function DYl(t) {
  if (t === "") return;
  let n = t
    .slice(1)
    .split("/")
    .map((e) => e.replaceAll("~1", "/").replaceAll("~0", "~"))
    .map((e, r) => (r === 0 ? e : /^\d+$/.test(e) ? `[${e}]` : `.${e}`))
    .join("");
  return uxe(n);
}
function uxe(t) {
  return mHe(t.length > o ? `${ne(t, o)}...` : t);
}
function p(t) {
  return t.replace(
    /[^\x20-\x7e]|[<>]/g,
    (n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
function AAn(t) {
  return p(y(t));
}
function fxe(t) {
  let n = AAn(t);
  if (n.length <= h) return n;
  let e = [...t],
    r = e.length,
    i = 5;
  while (r > 0) {
    if (((i += AAn(e[r - 1]).length - 2), i > h)) break;
    r--;
  }
  return AAn(`...${e.slice(r).join("")}`);
}
function Ite(t) {
  return AAn(t.length > o ? `${ne(t, o)}...` : t);
}
var d = /^[A-Za-z0-9_.-]+$/;
function hHe(t) {
  return t.length <= o && d.test(t) ? t : Ite(t);
}
function CAn(t) {
  return u(Ca(t) ?? t);
}
function LYl(t, n) {
  let e = CAn(t);
  return n !== e && !(s.CLAUDE_CODE_REMOTE === !0 && AGe(e, n, { product: eP, attach: yV }));
}
function HYl(t, n, e) {
  let r =
    n !== void 0 &&
    n.length <= 1000 &&
    !n.endsWith("\\") &&
    /^[\x20\x21\x23-\x3b\x3d\x3f-\x7e]+$/.test(n)
      ? n
      : void 0;
  return `Cannot send ${t}: it resolves to another path${r === void 0 ? ", through a link or a name that is stored otherwise" : `, "${r}"`}. A file is sent only by the path it resolves to, so that the path a person approves names the file that is sent. If that is the file you mean, call again with ${r === void 0 ? "the path it resolves to" : "that path"}. ${e}`;
}
export { mHe, TAn, MYl, DYl, uxe, AAn, fxe, Ite, hHe, CAn, LYl, HYl };
