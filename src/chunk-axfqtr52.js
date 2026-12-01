// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { TTe, cr, Fan, Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { kTe } from "/$bunfs/root/chunk-0ctd58ej.js";
import { Doe } from "/$bunfs/root/chunk-43b9tehq.js";
function XAt(r) {
  return r.replace(/:\d+$/, "");
}
var e = "gitlab.com",
  n = "bitbucket.org",
  Txd = { github: cr, gitlab: e, bitbucket: n },
  o = {
    "ssh.github.com": "github",
    "altssh.gitlab.com": "gitlab",
    "altssh.bitbucket.org": "bitbucket",
  };
function lA(r) {
  if (((r = XAt(r)), Gr(r))) return "github";
  let t = Fan(r),
    i = o[t];
  if (i) return i;
  if (t === e) return "gitlab";
  if (t === n) return "bitbucket";
  return "other";
}
function qZ(r) {
  let t = r.trim();
  if (TTe(t) || Doe(t) || kTe(t)) return null;
  if (t.includes("://"))
    try {
      return new URL(t).hostname || null;
    } catch {
      return null;
    }
  return /^(?:[^@:/]+@)?([^:/]+):/.exec(t)?.[1] ?? null;
}
function Ger(r) {
  let t = /^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(r);
  return t?.[1] !== void 0 && t[2] !== void 0 && t[3] !== void 0 && !Doe(r)
    ? { user: t[1], host: t[2], path: t[3] }
    : null;
}
export { XAt, Txd, lA, qZ, Ger };
