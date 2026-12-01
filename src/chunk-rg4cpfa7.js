// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var o = 0xffffffffffffffffn;
function Ni(i) {
  let n = BigInt(i);
  return n === 0n || n === -1n || n === o || n === 1n << 64n;
}
function ozt(i, n) {
  return !Ni(i.ino) && i.dev === n.dev && i.ino === n.ino;
}
function kI(i, n) {
  return !Ni(i.ino) && !Ni(n.ino) && i.ino !== n.ino && !0;
}
export { Ni, ozt, kI };
