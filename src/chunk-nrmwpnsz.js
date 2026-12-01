// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { BIe } from "/$bunfs/root/chunk-km97xqf9.js";
import { oIe, ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { YP } from "/$bunfs/root/chunk-88t0xg7c.js";
import { cDs, AR } from "/$bunfs/root/chunk-80fdvzwc.js";
import { YFt } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { CQ } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { h7n } from "/$bunfs/root/chunk-nmxv13n0.js";
import { RS } from "/$bunfs/root/chunk-zm88j3pk.js";
function t() {
  return (
    cDs(void 0) ||
    h7n() ||
    s.CLAUDE_CHROME_CLASSIFIER_FLOOR === !0 ||
    CQ(ge("policySettings") ?? {})
  );
}
function f() {
  try {
    if (!t())
      return (
        AR("PermissionRequest") === "none" &&
        !RS() &&
        (Eo().settingsChangesUnfinished ?? 0) === 0 &&
        YFt()
      );
  } catch (o) {
    if (!$e(o)) i(o);
  }
  return ((BIe().lifts = void 0), !1);
}
function iol() {
  if (
    s.CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS &&
    !s.CLAUDE_CODE_CHILD_SESSION &&
    !oIe() &&
    !0 &&
    !t()
  )
    BIe().lifts = f;
}
function r() {
  if (!s.CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS || BIe().lifts === void 0) return [];
  try {
    return (YP()?.PreToolUse ?? []).map((o) => y(o));
  } catch (o) {
    return (i(o), (BIe().lifts = void 0), []);
  }
}
function aol(o) {
  let e = r();
  o();
  let n = new Set(e.length > 0 ? r() : []);
  if (e.some((m) => !n.has(m))) BIe().lifts = void 0;
}
function Uhs(o) {
  return BIe().lifts !== void 0 &&
    (o.mode === "bypassPermissions" || o.isBypassPermissionsModeAvailable)
    ? "CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS is set. In bypass permissions mode, once managed settings and plugin hooks have loaded, Claude in Chrome actions in any Chrome connected to your account can run without auto mode's safety check, a permission prompt, or the Chrome extension's site permissions. If you didn't set it, check your shell profile."
    : void 0;
}
export { iol, aol, Uhs };
