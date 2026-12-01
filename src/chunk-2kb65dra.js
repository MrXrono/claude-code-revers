// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Ahd, zT, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Q6 } from "/$bunfs/root/chunk-gx05qfzj.js";
import { oh } from "/$bunfs/root/chunk-8tbfg51d.js";
import { cDo, KMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { D, oe, Ky, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function t() {
  let [o, e] = Ky((i) => i + 1, 0);
  return (D(() => Ahd(e), []), o);
}
function Zfs(o, e) {
  return cDo(o) ?? cDo(e) ?? zT();
}
function PU(o) {
  return on(Zfs(o.mainLoopModelForSession, o.mainLoopModel));
}
function G2t() {
  let o = Q((n) => n.mainLoopModel),
    e = Q((n) => n.mainLoopModelForSession),
    i = Q6(),
    s = t(),
    r = oh();
  return oe(() => KMt(e, o), [e, o, i, r, s]);
}
function yxt() {
  let o = Q((n) => n.mainLoopModel),
    e = Q((n) => n.mainLoopModelForSession),
    i = Q6(),
    s = t(),
    r = oh();
  return oe(() => Zfs(e, o), [e, o, i, r, s]);
}
function im() {
  let o = Q((n) => n.mainLoopModel),
    e = Q((n) => n.mainLoopModelForSession),
    i = Q6(),
    s = t(),
    r = oh();
  return oe(() => PU({ mainLoopModel: o, mainLoopModelForSession: e }), [e, o, i, r, s]);
}
export { Zfs, PU, G2t, yxt, im };
