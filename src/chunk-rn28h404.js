// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { _E } from "/$bunfs/root/chunk-tgngjq0q.js";
import { QP, QO, iw, Rt, Qj, kn, Cd } from "/$bunfs/root/chunk-jcvt2azr.js";
function hZt(e) {
  return e
    ? `this session holds no gateway credential (${e})`
    : "this session holds no gateway credential";
}
function Pbt() {
  return Rt() || n();
}
function n() {
  if (_E() !== "env-quad") return !1;
  try {
    return QP() && Qj();
  } catch {
    return !1;
  }
}
function Eno() {
  return !Rt() && n();
}
function hPn() {
  let { info: e, storeBearerOnly: t } = Zqr();
  if (!t || e === void 0) return e;
  return QO() === "store" ? e : void 0;
}
function Zqr() {
  let e = kn();
  if (e !== void 0) return { info: e, storeBearerOnly: !1 };
  return Eno() ? { info: Cd(), storeBearerOnly: !0 } : { info: void 0, storeBearerOnly: !1 };
}
async function gZt(e) {
  let { info: t, storeBearerOnly: r } = Zqr();
  if (!r || t === void 0) return t;
  return (await iw(e)) === "store" ? t : void 0;
}
function BT(e) {
  return K()
    ? `This session could not reach Artifacts: ${e}`
    : `Not authenticated \u2014 run /login (${e})`;
}
export { hZt, Pbt, Eno, hPn, Zqr, gZt, BT };
