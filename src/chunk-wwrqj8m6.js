// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Pc, cy, R2e, mm, GB, pT, _ao, iPa, k_, Rd, In, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Zn, Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Jkd, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { frn } from "/$bunfs/root/chunk-tgngjq0q.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Jk, lh } from "/$bunfs/root/chunk-88t0xg7c.js";
import { Ww } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { Y7e } from "/$bunfs/root/chunk-a75vhypm.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var ej = !0;
var i = () =>
  Zn() ||
  Pc() ||
  Boolean(s.ANTHROPIC_API_KEY) ||
  Boolean(hr()?.env?.ANTHROPIC_API_KEY) ||
  R2e() !== null ||
  Boolean(cy()) ||
  mm() ||
  frn() ||
  !GB({ envBearerFallbackFor: _ao() }).error;
async function n() {
  if (i()) return !1;
  let [o, r] = await Promise.all([
    Y7e(Vo(), (a) => a.claudeAiOauth !== void 0),
    E() !== "macos" || Jkd(),
  ]);
  return r && o.every((a) => a.value === !1);
}
var e = se({ isLifted: !1, lifting: void 0 }, (o) => {
  (o.isLifted = !1), (o.lifting = void 0);
});
function f() {
  return (
    (e.lifting ??= n().then(
      (o) => {
        e.isLifted = o;
      },
      (o) => {
        t(`credential stores not read strictly: ${d(o)}`);
      },
    )),
    e.lifting
  );
}
var LNo = se({ isFollowed: !1 }, (o) => {
  o.isFollowed = !1;
});
var m = new Set(["disk", "payload"]);
async function p8t() {
  let o = In(pT, ej);
  return !LNo.isFollowed && Rd() && o.value !== ej && m.has(o.source) ? f() : void 0;
}
var l = () => !e.isLifted || i();
function qBs() {
  try {
    return iPa() || l();
  } catch (o) {
    return (t(`GrowthBook: credential sources not read (${H(o).name})`), !0);
  }
}
var p = () => !LNo.isFollowed && Rd() && m.has(In(pT, ej).source) && !qBs();
function Bkn() {
  let o = S(pT, ej),
    r = o !== ej,
    a = r && (k_() || p());
  if (r) p8t();
  return a ? ej : o;
}
var DA = () => Ww() === void 0 && Bkn();
var HNo = () => DA() && !or("hooks") && !Ds();
var C9n = () => HNo() && !lh() && !Jk();
export { ej, LNo, p8t, qBs, Bkn, DA, HNo, C9n };
