// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
var jEn = 0,
  OUr = 1,
  OUo = 262144,
  n = 5,
  IUo = 1048576,
  oSt = 1e4;
function MUo(r) {
  let e = typeof r === "string" ? Buffer.from(r, "utf8") : r,
    t = Buffer.allocUnsafe(n + e.length);
  return (t.writeUInt32BE(e.length, 0), t.writeUInt8(jEn, 4), e.copy(t, n), t);
}
function HJ(r) {
  let e = Buffer.from(y(r), "utf8"),
    t = Buffer.allocUnsafe(n + e.length);
  return (t.writeUInt32BE(e.length, 0), t.writeUInt8(OUr, 4), e.copy(t, n), t);
}
function IUr(r, e) {
  let t = Buffer.alloc(0),
    o = !1;
  return (l) => {
    if (o) return;
    t = t.length === 0 ? l : Buffer.concat([t, l]);
    while (t.length >= n) {
      let f = t.readUInt32BE(0);
      if (f > IUo) {
        (o = !0), e(`frame too large (${f} > ${IUo})`);
        return;
      }
      let u = n + f;
      if (t.length < u) return;
      let i = t.readUInt8(4),
        s = t.subarray(n, u);
      if (((t = t.subarray(u)), i === jEn)) r({ kind: jEn, payload: Buffer.from(s) });
      else if (i === OUr) {
        let c;
        try {
          c = te(s.toString("utf8"));
        } catch {
          (o = !0), e("bad ctrl json");
          return;
        }
        r({ kind: OUr, ctrl: c });
      } else {
        (o = !0), e(`unknown frame kind ${i}`);
        return;
      }
    }
  };
}
export { jEn, OUr, OUo, IUo, oSt, MUo, HJ, IUr };
