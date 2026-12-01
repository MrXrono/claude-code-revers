// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _u, ET } from "/$bunfs/root/chunk-j1694q4f.js";
import { J1 } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { by } from "/$bunfs/root/chunk-4ja1j94k.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
function dkr(e, n) {
  let o = by("--fast-mode");
  if (o !== "on" && o !== "off") return;
  ET({ ...(_u() ?? {}), fastMode: e }), Bo(), J1("--fast-mode", [], e ? "on" : "off", void 0, n);
}
export { dkr };
