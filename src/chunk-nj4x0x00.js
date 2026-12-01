// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { OOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { r4e } from "/$bunfs/root/chunk-zge2f9x4.js";
import { EWe } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { ako } from "/$bunfs/root/chunk-reqqz82z.js";
import { Zpl } from "/$bunfs/root/chunk-xhph73x6.js";
function cSe(e) {
  if (!OOe()) return;
  let o = e?.message ?? Zpl();
  if (r4e({ type: "detach-request", msg: o, broadcast: e?.broadcast })) {
    ako();
    return;
  }
  process.stdout.write(EWe(o)), ako();
}
export { cSe };
