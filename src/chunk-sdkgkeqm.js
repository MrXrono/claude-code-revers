// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { m0e } from "/$bunfs/root/chunk-5j7qx0vc.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var t = [Ee, kt, wt, fm, is];
function hNr(i, r, o) {
  if (!t.includes(i) || !k(r) || typeof r.description !== "string") return "";
  return Ot(m0e(r.description.trim(), o), o);
}
export { hNr };
