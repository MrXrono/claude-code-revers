// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { KBo } from "/$bunfs/root/chunk-xtzfcntk.js";
var Uvo = { name: "doctor", aliases: ["checkup"] };
function Cul(o) {
  return o === Uvo.name || Uvo.aliases.includes(o);
}
function MOi() {
  return s.DISABLE_DOCTOR_COMMAND;
}
function ggr() {
  return MOi() || KBo(Uvo) === "off";
}
export { Uvo, Cul, MOi, ggr };
