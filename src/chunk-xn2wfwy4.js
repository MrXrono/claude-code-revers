// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lve, jj, NQ } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Die, ja, Lie, Qm, Pv, w7, x2e, B4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Aw, vye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { H9t } from "/$bunfs/root/chunk-m8g0ky5e.js";
function Xpt() {
  try {
    if (x2e() !== null && !Pv() && !Lie()) return null;
    if (Aw() || (vye() && !ja())) return H9t;
    let n = NQ();
    if (n?.kind === "org" || n?.kind === "wif") return lve(n);
    return (
      n === null
        ? ve() !== "firstParty" || jj() !== void 0 || w7() || (Qm() !== void 0 && !Die())
        : n.kind === "key"
          ? !Die()
          : n.kind === "token" && !n.unclassified && !n.storedLoginOrgless && !B4()
    )
      ? H9t
      : null;
  } catch {
    return null;
  }
}
export { Xpt };
