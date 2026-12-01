// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
class e {
  #e = { credentialsPersisted: 0, loginCompleted: 0 };
  #t = ze();
  subscribe = (t) => this.#t.subscribe(t);
  getSnapshot = () => this.#e;
  credentialsPersisted() {
    (this.#e = { ...this.#e, credentialsPersisted: this.#e.credentialsPersisted + 1 }),
      this.#t.emit();
  }
  loginCompleted() {
    (this.#e = { ...this.#e, loginCompleted: this.#e.loginCompleted + 1 }), this.#t.emit();
  }
}
var xX = new Ue(() => new e());
export { xX };
