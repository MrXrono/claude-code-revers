// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function Cfe(n) {
  let t = 0;
  for (let r = 0; r < n.length; r++) t = ((t << 5) - t + n.charCodeAt(r)) | 0;
  return t;
}
function y0(n) {
  return Bun.hash(n).toString();
}
function wCt(n, t) {
  return Bun.hash(t, Bun.hash(n)).toString();
}
export { Cfe, y0, wCt };
