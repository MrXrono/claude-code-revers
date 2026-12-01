// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
class LTt extends RegExp {
  #e;
  constructor(e, r) {
    super("");
    this.#e = { source: e, flags: r };
  }
  static partsOf(e) {
    return #e in e ? e.#e : void 0;
  }
  get source() {
    return this.#e.source;
  }
  get flags() {
    return this.#e.flags;
  }
}
function jsn() {
  let { parse: e } = import.meta.require("/$bunfs/root/chunk-v4qdr15h.js");
  return { parse: (r, t) => e(r, { ...t, buildRegExp: (s, n) => new LTt(s, n) }) };
}
export { LTt, jsn };
