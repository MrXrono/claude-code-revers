// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xys, npn } from "/$bunfs/root/chunk-5ja6jx9m.js";
import { hko } from "/$bunfs/root/chunk-428pxq6g.js";
function mko(n, e) {
  let i = n && hko(n.name, e.command);
  if (i === void 0) return npn(n, e);
  return i
    .split(/( and |, )/)
    .map((o) => xys(o)?.running ?? o)
    .join("");
}
export { mko };
