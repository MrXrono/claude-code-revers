// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { $Pa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ne, cA } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { npa, opa } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Lfa } from "/$bunfs/root/chunk-hhwe9pcj.js";
import { hostname as s } from "os";
var d = 16;
async function tZe(e, r) {
  if (!npa()) return e;
  let n = null;
  try {
    n = await $Pa(r);
  } catch {
    i(
      Error(
        "[bridge] Could not read or create the machine id for the machine-id session tag; going on without it",
      ),
    );
  }
  if (n === null) return (a("bridge_session_machine_tags", "no_machine_id"), e);
  c("bridge_session_machine_tags");
  let t = e ?? [];
  return t.length >= d || t.some((o) => o.startsWith(Lfa)) ? e : [...t, Lfa + n];
}
var h = 128;
function Htl() {
  if (!opa()) return;
  try {
    let e = ne(cA(s()), h).trim();
    return (c("bridge_session_machine_name"), { machine_name: e || null });
  } catch {
    return (
      i(Error("[bridge] Could not read the host name to report it")),
      m("bridge_session_machine_name", "build_failed"),
      { machine_name: null }
    );
  }
}
export { tZe, Htl };
