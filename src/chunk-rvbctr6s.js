// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { Er, ri, _g } from "/$bunfs/root/chunk-jcvt2azr.js";
import { li } from "/$bunfs/root/chunk-km97xqf9.js";
import { gXs, jTa, Uj, XTa } from "/$bunfs/root/chunk-abj28dzx.js";
import { kxs } from "/$bunfs/root/chunk-2r6zw9fg.js";
function v_s(o = ri) {
  if (K() || !o()) return;
  let e = null,
    t = [];
  if (li() !== null)
    (e = import.meta.require("/$bunfs/root/chunk-jrbhkt6j.js")), (t = e.providerBoundRoute());
  Uj(), jTa(), kxs(), e?.resetProviderBoundCachesIfMoved(t);
}
function HWd() {
  return Er(() => {
    if (!gXs() && XTa()) v_s(_g);
  });
}
export { v_s, HWd };
