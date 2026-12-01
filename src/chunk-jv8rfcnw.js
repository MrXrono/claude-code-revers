// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { Zr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Wce } from "/$bunfs/root/chunk-gtkb116k.js";
import { bst } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Qai, Zai } from "/$bunfs/root/chunk-551rmmxf.js";
import { VIt, rMr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { yEo, JVt, Xgr, bzn, FPt, abs, kzn, lbs } from "/$bunfs/root/chunk-mn4zvx1f.js";
import { dmt, vEo, EEo } from "/$bunfs/root/chunk-ers98fkv.js";
import { a0e } from "/$bunfs/root/chunk-vrrchh5w.js";
import { dirname as u } from "path";
var vmr = ["claude-md-or-agents-md", "claude-md-and-agents-md"],
  d = [];
function BWd() {
  let e = IMd();
  return vmr.find((o) => o === e);
}
function IMd() {
  let e = `${a0e}@${Zr}`;
  if (!yEo() || (bst(e) ?? !0) !== !0) return;
  let { instructionFiles: o, projectInstructions: t } = Wce(e).options ?? {},
    n = EEo(o);
  return n === dmt ? (vEo(t) ?? n) : n;
}
async function axi(e, o, t, n) {
  let i = e.map(Qai),
    s = await Ill(i, o, t, n);
  return s ? Zai(s, e) : e;
}
async function lxi(e, o, t, n, i, s) {
  let r = { start: u(e), below: ke(), held: () => n },
    [m, a] = await Promise.all([rMr(bzn, a0e, r), rMr(FPt, a0e, r)]).catch(() => [d, d]),
    f = t === dmt ? Xgr(m, a) : m,
    c = o.map(Qai),
    p = f.length > 0 && (await Ill(c, t, i, s));
  if (!p) return [];
  return Zai(kzn(JVt(f), [...p, ...JVt(a)]), []);
}
async function Ill(e, o, t, n) {
  let i = ke();
  if (
    o === dmt &&
    (e.some((r) => abs(r, i)) ||
      (await l(FPt, t, n).then(
        (r) => r.length > 0,
        () => !0,
      )))
  )
    return;
  let s = await l(bzn, t, n).catch(() => d);
  return lbs(e, kzn(JVt(s), e));
}
function l(e, o, t) {
  if (t) VIt(o, t);
  return rMr(e, a0e, { session: o });
}
export { vmr, BWd, IMd, axi, lxi, Ill };
