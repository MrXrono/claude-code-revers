// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ji } from "/$bunfs/root/chunk-02075ryk.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var t = "repl-ask-declined",
  $_s = new DOMException(t, "AbortError");
function gpn(e) {
  return e.aborted && ji(e.reason) === t;
}
class o {
  #e = 0;
  #t = ze();
  subscribe = (e) => this.#t.subscribe(e);
  getSnapshot = () => this.#e > 0;
  hold() {
    if ((this.#e++, this.#e === 1)) this.#t.emit();
    let e = !1;
    return () => {
      if (e) return;
      if (((e = !0), this.#e--, this.#e === 0)) this.#t.emit();
    };
  }
}
var kxi = new Ue(() => new o());
export { $_s, gpn, kxi };
