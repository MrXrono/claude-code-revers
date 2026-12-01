// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { W$e } from "/$bunfs/root/chunk-551rmmxf.js";
import { WJ } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var o = se(ko(), (e) => e.set(void 0));
function wZa() {
  let { loadedModules: e } = Z(),
    t = e.every(({ args: d }) => W$e.scan(d.modulePath) !== void 0);
  o.set(t ? e : void 0);
}
var bZa = () => WJ.get() === void 0 && o.get() === Z().loadedModules;
export { wZa, bZa };
