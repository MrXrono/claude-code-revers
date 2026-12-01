// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ltt, cwn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Qk } from "/$bunfs/root/chunk-71f4rng9.js";
import { hse } from "/$bunfs/root/chunk-s10z1ywp.js";
function $To(o, n) {
  return n.filter((m) => cwn(m) === "builtin" || !hse(o, [m]));
}
function vqt(o, n, m) {
  return ltt(n) ? $To(Qk(o.trim()).name, m) : m;
}
export { $To, vqt };
