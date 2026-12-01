// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { c3o, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { oge } from "/$bunfs/root/chunk-vdhp21md.js";
import { Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { mVn, qbl } from "/$bunfs/root/chunk-gqj5gy6w.js";
import { randomUUID as c } from "crypto";
var f = "<!-- dataviz-callout -->",
  u = "tengu_tingly_petal",
  g = 16,
  e = () => "",
  o;
function Ffl(t) {
  e = t;
}
async function fEo(t, i = c()) {
  if (t !== void 0 && c3o(t) && S(u, !1) === !0) {
    let { CONTRACT_MD: s, dealDesignGuide: d } = await import("/$bunfs/root/chunk-411ybtrr.js"),
      l = oge()
        ? `Thumbnail (optional): ${mVn}

`
        : "",
      r = `${s}
${l}${d(i)}`,
      { drawnDesignBodies: n } = le();
    n.set(i, r);
    for (let m of [...n.keys()].slice(0, -g)) n.delete(m);
    return r;
  }
  let { SKILL_MD: a } = await import("/$bunfs/root/chunk-38fq0p39.js");
  return (
    (o = qbl(
      Jd(a)
        .content.trimStart()
        .replace(f, () => e()),
    )),
    o
  );
}
function $fl(t) {
  return le().drawnDesignBodies.get(t ?? "") ?? o;
}
export { Ffl, fEo, $fl };
