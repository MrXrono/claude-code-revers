// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ehn } from "/$bunfs/root/chunk-n8aeyxmv.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Iea, Mea, OJ, kFr, Hot } from "/$bunfs/root/chunk-nmxv13n0.js";
var u = Math.ceil(Ehn / Iea);
async function vhn(e, a) {
  let r = [],
    i = new Map(),
    s = null,
    c = !1,
    o;
  for (let n = 0; n < u; n++) {
    let l = await kFr(s, e, a, n === 0 ? !0 : void 0);
    if (n === 0) o = l.createRefusal;
    for (let t of l.channels)
      if (GNi(t))
        r.push({ id: t.id, name: Ya(Xt(t.name, 80)), lastMessageAtMs: t.lastMessageAtMs }),
          i.set(t.id, Hot(t.name));
    if (((s = l.nextCursor), s === null)) break;
    c = n === u - 1;
  }
  return {
    projects: f(r).slice(0, Ehn),
    truncated: c,
    typedNames: i,
    ...(o !== void 0 && { createRefusal: o }),
  };
}
var $4e = "projects_unavailable";
function GNi(e) {
  return e.callerOwns !== !1 && Mea(e) === null && OJ.test(e.id);
}
function f(e) {
  return e.toSorted((a, r) => (r.lastMessageAtMs ?? -1) - (a.lastMessageAtMs ?? -1));
}
export { vhn, $4e, GNi };
