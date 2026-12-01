// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vd, hr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kio, nue, i7e, Snn, clt, ri } from "/$bunfs/root/chunk-jcvt2azr.js";
import { D7o, eIe, Rrn } from "/$bunfs/root/chunk-hw2hbqqy.js";
function r1e() {
  let e = i7e("proxyAuthHelper", (hr() || {}).proxyAuthHelper),
    r = eIe() !== e;
  if (
    (D7o({
      helper: e,
      fromProjectOrLocal:
        vd("projectSettings")?.proxyAuthHelper === e ||
        vd("localSettings")?.proxyAuthHelper === e ||
        nue("proxyAuthHelper"),
      trustAccepted: ri,
      subcommandRefuses: () => kio("proxyAuthHelper", e, ri),
      startHelper: clt,
      readAsHelperStarts: Snn,
    }),
    r)
  )
    Rrn();
}
export { r1e };
