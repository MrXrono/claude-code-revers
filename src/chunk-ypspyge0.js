// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zr, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
var aU = (o) => o.endsWith(`@${Zr}`);
function PEe(o, e) {
  let t = Ft(o);
  return [...(e ?? [])].some((r) => !aU(r) && Ft(r) === t);
}
export { aU, PEe };
