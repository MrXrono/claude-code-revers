// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { pKe, TLn, TLa } from "/$bunfs/root/chunk-nj56fbjs.js";
import { FXe } from "/$bunfs/root/chunk-dp4gr656.js";
import { szo, zxe } from "/$bunfs/root/chunk-x3pc8vx6.js";
import { $p } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Zsn } from "/$bunfs/root/chunk-k6z046gp.js";
var ew = "main";
function F0t(n, e) {
  return `<${FXe} from="${$p(n)}">
${oTn(e)}
</${FXe}>`;
}
function oTn(n) {
  return Zsn(n);
}
function oBr({ from: n, senderTaskId: e, notes: o, report: s, flagged: t }) {
  let i = o.filter(Boolean).join(`
`),
    a = TLn(s),
    d =
      i === ""
        ? a
        : `${pKe(i)}
${a}`,
    g = oTn(d),
    r = TLa(g);
  return {
    value: F0t(n, d),
    origin: {
      kind: "peer",
      from: n,
      senderTaskId: e,
      body: g,
      handback: !0,
      ...(t && { flagged: !0 }),
      ...(r?.note !== void 0 && { handbackNote: r.note }),
      ...(r !== void 0 && { handbackReportText: r.report }),
    },
  };
}
var p = new RegExp(
  `^((?:${zxe.map(Wo).join("|")})?(?:<${FXe} [^>\\n]*>\\n)?)([^]*?)((?:\\n</${FXe}>)?(?:${szo.map(Wo).join("|")})?)$`,
);
function tsa(n) {
  let [, e = "", o = "", s = ""] = p.exec(n) ?? [],
    t = TLa(o);
  return t && { open: e, ...t, close: s };
}
export { ew, F0t, oTn, oBr, tsa };
