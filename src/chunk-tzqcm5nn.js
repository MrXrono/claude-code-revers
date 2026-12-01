// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af, qCt, vqa, Tqa } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { uZ } from "/$bunfs/root/chunk-we8hdwty.js";
import { LXi, Ou } from "/$bunfs/root/chunk-8qtefhks.js";
import { r5 } from "/$bunfs/root/chunk-e02svrb3.js";
import { Se, D, St, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var m = { keep: "none" };
function n() {
  if (Ou().capabilities.now("programStatus")) return LXi;
  return s.CLAUDE_CODE_DISABLE_TERMINAL_TITLE ? m : vqa();
}
function u(t) {
  let { capabilities: e } = Ou(),
    r = [e.onSettle("programStatus", t), Tqa(t)];
  return () => r.forEach((o) => o());
}
function D1n() {
  return Pt(u, n);
}
function L1n(t, e) {
  let r = Se(r5);
  D1n(),
    St(() => t && Ou().programStatus.show({ root: t, main: e })),
    D(() => i(r)),
    D(() => () => i(r), [r]);
}
function i(t) {
  if (!t || jt()) return;
  let { programStatus: e } = Ou(),
    { hasReported: r } = e,
    o = Af() !== null && qCt(),
    a = e.update(n(), o, uZ());
  if (a !== "") {
    if ((t(a), !r)) c("terminal_program_status");
  }
}
export { D1n, L1n };
