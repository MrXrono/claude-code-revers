// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ile } from "/$bunfs/root/chunk-af3e88xz.js";
var mis = "--attach-serve";
function t(e) {
  return e === mis || e.startsWith(`${mis}=`);
}
function TJe() {
  return process.argv.some(t);
}
function j2a(e) {
  if (TJe()) ile(e);
}
export { mis, TJe, j2a };
