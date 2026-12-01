// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pr, ye, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { Las, GTe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { S, eDn, mT } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { qR } from "/$bunfs/root/chunk-xs6bnakv.js";
import { D4t } from "/$bunfs/root/chunk-8bcv5fgd.js";
import { homedir as o } from "os";
function n(t) {
  let r = Pr(),
    e = eDn(t);
  return !GTe(r, o()) && GTe(r, t) && (e === null || GTe(e.root, r));
}
function i(t) {
  return [qR(t), eDn(t)?.root].find((r) => !!r && r !== t);
}
function UDd(t, r = !0) {
  if (s.CLAUDE_CODE_SANDBOXED || !S("bot_protected_tengu_slate_orchard", !0)) return;
  if (!r) return { path: t };
  let e = Las(t) ?? t;
  return D4t(t).verdict !== "untrusted" || mT(e) || n(e) ? void 0 : { path: e, repository: i(e) };
}
function CAs(t, r = !0) {
  return ye() || (jn() && !S("tengu_snuggly_crescent", !0)) ? void 0 : UDd(t, r);
}
export { UDd, CAs };
