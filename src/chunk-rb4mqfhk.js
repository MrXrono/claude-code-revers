// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { FW } from "/$bunfs/root/chunk-97d0q4ja.js";
import { Doe } from "/$bunfs/root/chunk-43b9tehq.js";
var r2a = new Set(["http", "https", "ws", "wss", "ftp"]);
function TTe(t) {
  t = t.replace(/^[\x00-\x20]+/, "").replace(/[\t\n\r]/g, "");
  let n = t.indexOf("://");
  if (n === -1) return !1;
  let r = t.slice(n + 3),
    s = t.slice(0, n).toLowerCase();
  if (r2a.has(s)) {
    let o = r.match(/^[/\\]+/)?.[0] ?? "";
    if (o.includes("\\")) return !0;
    r = r.slice(o.length);
  }
  let e = r.search(/[/?#]/);
  return (e === -1 ? r : r.slice(0, e)).includes("\\");
}
var cr = "github.com",
  s2a = [`git@${cr}:`, `ssh://git@${cr}/`],
  m = [`https://${cr}`, `https://${cr}/`, cr],
  x = `users.noreply.${cr}`,
  a = "https://api.github.com",
  u = /[:/\\?#@\s]/,
  Gae = /^(?!\.{1,2}$)[a-z0-9.-]+$/,
  P_e = /^(?!\.{1,2}$)[a-zA-Z0-9._-]+$/;
function p0(t) {
  let n = c(t.replace(/[\t\n\r]/g, "").toLowerCase());
  if (n === "" || u.test(n)) return n;
  try {
    let r = new URL(`https://${n}`);
    if (
      r.username !== "" ||
      r.password !== "" ||
      r.port !== "" ||
      r.pathname !== "/" ||
      r.search !== "" ||
      r.hash !== ""
    )
      return n;
    return c(r.hostname);
  } catch {
    return n;
  }
}
var Fan = FW(
  function (n) {
    let r = p0(n);
    while (r.startsWith("www.")) r = r.slice(4);
    return r;
  },
  (t) => t,
  50,
);
function Mpo(t, n) {
  return Fan(t) === n;
}
function Gr(t) {
  return Mpo(t, cr);
}
function O_e(t, n) {
  if (!t || !n) return !1;
  let r = p0(t);
  return r !== "" && r === p0(n);
}
function zae(t) {
  return Gr(t) ? a : `https://${t}/api/v3`;
}
function xss(t) {
  return Gr(t) ? `${a}/graphql` : `https://${t}/api/graphql`;
}
function i(t) {
  return /[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t);
}
function vfe(t) {
  if (Doe(t)) return !0;
  if (t.includes("://")) {
    if (TTe(t)) return !0;
    try {
      let e = new URL(t);
      if (e.protocol === "http:" || e.protocol === "https:") return !1;
      return i(e.hostname);
    } catch {
      return !0;
    }
  }
  let n = t.indexOf(":"),
    r = t.indexOf("@");
  if (n >= 0 && r > n) return !0;
  let s = t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];
  return s ? i(s) : !1;
}
function c(t) {
  let n = t.length;
  while (n > 0 && t[n - 1] === ".") n--;
  return t.slice(0, n);
}
export { r2a, TTe, cr, s2a, Gae, P_e, p0, Fan, Mpo, Gr, O_e, zae, xss, vfe };
