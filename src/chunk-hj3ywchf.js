// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
var Vmt = (n) => (Le(n) ? !0 : ui(n) ? !1 : void 0);
var LCo = (n) => n === !0 || n === "true";
function Dhn(n, e) {
  let i = n.trim(),
    t = Number(i);
  return i !== "" &&
    Number.isFinite(t) &&
    (e.min === void 0 || t >= e.min) &&
    (e.max === void 0 || t <= e.max)
    ? t
    : void 0;
}
function Lhn(n) {
  return `It takes a number${n.min !== void 0 || n.max !== void 0 ? ` between ${n.min ?? "-\u221E"} and ${n.max ?? "\u221E"}` : ""}.`;
}
export { Vmt, LCo, Dhn, Lhn };
