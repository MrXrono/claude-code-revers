// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var r = new WeakMap();
class tko {
  last = 0;
  add(e) {
    this.last++, r.set(e, { order: this, number: this.last });
  }
  skip() {
    this.last++;
  }
  endsAt(e) {
    return e.number === this.last;
  }
}
function Fil(e) {
  return r.get(e);
}
function $il(e, t) {
  let n = r.get(e);
  if (n) r.set(t, n);
}
function Uil(e, t) {
  return e?.order === t?.order && e?.number === (t && t.number + 1);
}
export { tko, Fil, $il, Uil };
