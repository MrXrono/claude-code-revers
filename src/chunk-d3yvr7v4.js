// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Elo } from "/$bunfs/root/chunk-dg0fdt3g.js";
import { eV, RKe } from "/$bunfs/root/chunk-yaek9xww.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var STi = {};
yo(STi, {
  default: () => STi,
  endsInARowOf: () => fMd,
  unsettledBy: () => Whs,
  workerEndingOf: () => pMd,
});
function fMd(e) {
  let n = Number(e);
  return Number.isSafeInteger(n) && n > 0 ? n : 0;
}
var Whs = (e) => ({ reason: `Error: ${d(e)}`, kind: e instanceof Elo ? "passing" : "lasting" });
var o = 5,
  m = `It did not pass in ${o} tries`,
  p = "it is held for good, or refused to this process",
  t = "Start the daemon again once this is mended.",
  a = `${m}: ${p}. ${t}`;
function pMd(e, n) {
  let r = e.kind === "passing",
    s = r && n + 1 < o,
    i = r ? a : t;
  return s
    ? {
        code: RKe,
        said: `${e.reason}
`,
      }
    : {
        code: eV,
        said: `${e.reason}
${i}
`,
      };
}
export { fMd, Whs, pMd, STi };
