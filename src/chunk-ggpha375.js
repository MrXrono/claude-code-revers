// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K2e, I7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Pp } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
class i {
  derive;
  kept = new WeakMap();
  latest;
  constructor(t) {
    this.derive = t;
    se(this, (n) => {
      (n.kept = new WeakMap()), (n.latest = void 0);
    });
  }
  of(t) {
    let n = K2e(),
      a = I7e(),
      e = this.kept.get(t);
    for (let s of e === this.latest ? [e] : [e, this.latest]) {
      let r = s?.deref();
      if (s !== void 0 && r?.writeEpoch === n && r.generation === a && Pp(r.readFrom, t)) {
        if (s !== e) this.kept.set(t, s);
        return r.value;
      }
    }
    let o = this.derive(t);
    return (
      (this.latest = new WeakRef({ readFrom: t.slice(), writeEpoch: n, generation: a, value: o })),
      this.kept.set(t, this.latest),
      o
    );
  }
}
var p = new i((t) => {
  let n = [],
    a = new Map();
  for (let e of t) {
    if (e?.type !== "attachment") continue;
    if ((n.push(e), !k(e.attachment))) {
      a = void 0;
      continue;
    }
    let o = a?.get(e.attachment.type);
    if (o === void 0) a?.set(e.attachment.type, [e]);
    else o.push(e);
  }
  return { rows: n, byType: a };
});
function wp(t, n) {
  let { rows: a, byType: e } = p.of(t);
  return n === void 0 || e === void 0 ? a : (e.get(n) ?? []);
}
export { wp };
