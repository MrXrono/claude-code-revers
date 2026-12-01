// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { die, pD } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { efo } from "/$bunfs/root/chunk-92yg74mg.js";
import { Mg, Kx } from "/$bunfs/root/chunk-xs6bnakv.js";
function ybs() {
  let o = [Kx(), Mg()].flatMap(efo).filter((e) => die(e) && pD(e) !== void 0);
  return [...new Map(o.toReversed().map((e) => [Ft(e), e])).values()].toReversed();
}
export { ybs };
