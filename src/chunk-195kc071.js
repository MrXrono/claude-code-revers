// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
function Vm(e, o, r = {}, u = "debug") {
  let n = e === void 0 ? "[remote-tools]" : `[remote-tools call=${e}]`,
    g = Object.entries(r)
      .flatMap(([l, i]) => (i === void 0 ? [] : [`${l}=${i}`]))
      .join(" ");
  t(g === "" ? `${n} ${o}` : `${n} ${o} ${g}`, { level: u });
}
function pCo(e) {
  return e === "outcome_of" ? "verbose" : "debug";
}
export { Vm, pCo };
