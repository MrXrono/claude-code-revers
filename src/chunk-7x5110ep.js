// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { AsyncLocalStorage as t } from "async_hooks";
var uns = se(pl(), (e) => e.set(null)),
  SBa = pl(),
  ein = pl(),
  Luo = new t();
function Dli() {
  let [e, o] = [uns.get(), SBa.get()];
  return o === null ? e : { ...e, ...o };
}
export { uns, SBa, ein, Luo, Dli };
