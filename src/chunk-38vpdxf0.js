// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Krn } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var o = Krn("computerUseMcpState", void 0);
class qfn {
  #e;
  constructor(e) {
    this.#e = e;
  }
  static over(e) {
    return new qfn(o(e.getState, e.setState));
  }
  get() {
    return this.#e.get();
  }
  update(e) {
    this.#e.set(e);
  }
}
class t {
  owner = void 0;
  acquire(e) {
    if (this.owner) return () => {};
    return (
      (this.owner = e),
      () => {
        if (this.owner === e) this.owner = void 0;
      }
    );
  }
}
var YWn = new Ue(() => new t());
function Bsl(e) {
  return YWn.of(e).owner;
}
export { qfn, YWn, Bsl };
