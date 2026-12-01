// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { Y1t, iO } from "/$bunfs/root/chunk-hw2hbqqy.js";
var s = "tengu_kind_bumblebee";
function r() {
  return Ir(s, !0);
}
var fb = {
  async get(e, t) {
    return On.get(e, o(e, t));
  },
  async post(e, t, n) {
    return On.post(e, t, o(e, n));
  },
  async put(e, t, n) {
    return On.put(e, t, o(e, n));
  },
  async patch(e, t, n) {
    return On.patch(e, t, o(e, n));
  },
  async delete(e, t) {
    return On.delete(e, o(e, t));
  },
};
function o(e, t) {
  return Y1t() && r() ? { ...t, ...iO(e, t?.headers) } : t;
}
export { fb };
