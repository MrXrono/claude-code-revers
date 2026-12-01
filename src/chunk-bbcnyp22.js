// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { hGt } from "/$bunfs/root/chunk-mf6byc4a.js";
import { hee } from "/$bunfs/root/chunk-4ja1j94k.js";
var a = /^[a-z][a-z0-9+.-]*:\/\//i;
function Zoi(e) {
  return a.test(e);
}
var o = (e) => JSON.stringify(e),
  r = new Set(["api.anthropic.com", "api-staging.anthropic.com"]),
  i = new Set([...r, ...hGt.map((e) => new URL(e).hostname)]);
function H1t(e) {
  return r.has(e);
}
function Pbd(e) {
  let t = xD();
  if (!e) {
    if (t.status === "absent") return null;
    return t.status === "rejected"
      ? { code: t.code, reason: t.reason }
      : {
          code: "view_mismatch",
          reason: "the eager argv scan sees a --sdk-url value commander did not bind",
        };
  }
  if (t.status === "rejected") return { code: t.code, reason: t.reason };
  if (t.status === "absent" || t.url !== e)
    return {
      code: "view_mismatch",
      reason: "the --sdk-url value commander bound disagrees with the eager argv scan",
    };
  return null;
}
function p$e(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return { code: "unparseable", reason: `could not parse ${o(e)} as a URL` };
  }
  if (!Zoi(e)) return { code: "unparseable", reason: `${o(e)} must begin with https:// or wss://` };
  if (i.has(t.hostname)) {
    if (t.protocol !== "wss:" && t.protocol !== "https:")
      return {
        code: "bad_scheme",
        reason: `scheme ${o(t.protocol)} is not permitted for host ${o(t.hostname)}; only wss:// and https:// are accepted`,
      };
    return null;
  }
  return {
    code: "not_allowlisted",
    reason: `host ${o(t.hostname)} is not an approved Anthropic endpoint`,
  };
}
function xD() {
  let e = zJe();
  if (e !== void 0) return { status: "ok", url: e };
  let t = hee("--sdk-url"),
    n = t.filter(Boolean).at(-1);
  if (!n) return { status: "absent" };
  if (new Set(t).size > 1)
    return { status: "rejected", code: "conflicting", reason: "conflicting --sdk-url occurrences" };
  let s = p$e(n);
  if (s) return { status: "rejected", ...s };
  return { status: "ok", url: n };
}
function TEt(e) {
  if (e.protocol === "wss:") e.protocol = "https:";
  else if (e.protocol === "ws:") e.protocol = "http:";
  return e;
}
export { Zoi, H1t, Pbd, p$e, xD, TEt };
