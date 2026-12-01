// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { gzipSync as r } from "zlib";
var i = "bot_protected_tengu_sparkling_pike",
  s = /^[\x20\x22\x23\x25-\x5b\x5d-\x7e]*$/,
  o = /^\/(?:.*\/)?(?:bash|zsh)$/;
function nzi(t) {
  return o.test(t);
}
function bAl(t, e) {
  let n = `cd ${t} && env ${e}`;
  return kAr(n) ? `cd ${t} && exec env ${e}` : n;
}
function kAl(t, e = t, n) {
  if (!kAr(e)) return [t];
  return [n !== void 0 && nzi(n) ? n : "/bin/sh", "-c", t];
}
function vAl(t) {
  if (!kAr(t)) return t;
  return `/bin/sh -c 'eval "\`printf %s ${r(t).toString("base64")} | /usr/bin/base64 --decode| /usr/bin/gunzip\`"'`;
}
function kAr(t) {
  return !s.test(t) && X(i, { safe: !0 });
}
export { nzi, bAl, kAl, vAl, kAr };
