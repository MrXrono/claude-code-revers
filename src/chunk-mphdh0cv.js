// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { MD, Ddt, S0n } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { S, OYo, L2e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { isDeepStrictEqual as u } from "util";
function R1i() {
  return s.CLAUDE_CODE_CCR_OWN_CONNECTION_POOL || S("tengu_reactive_quilt", !1);
}
async function gxo(e, n = {}) {
  if (n.proxy !== void 0 || J_() !== "hosted_worker" || !R1i()) return L2e(String(e), n, void 0);
  let o = MD(void 0).tls;
  if (u(n.tls, o)) return L2e(String(e), n, () => !0);
  let r = new Set([o?.ca ?? []].flat()),
    c = [n.tls?.ca ?? []].flat().filter((f) => r.has(f));
  if (c.length === 0)
    throw Error(
      "MCP request not sent: its list of trusted CA certificates has nothing in common with the one Claude Code uses now, most likely because Claude Code's TLS settings changed after the server connected. Reconnect the server to use the new settings.",
    );
  return fetch(String(e), { ...n, tls: { ...o, ca: c } });
}
function BCs(e, n) {
  let r = S("tengu_violin_pochette", !1) ? OYo("ccr", n, e) : void 0;
  return r ? r(e) : fetch(e, n);
}
function Gkl() {
  try {
    let e = Ddt("ccr");
    if (e && S0n("ccr", e))
      t(
        "[SessionsV2Client] Closed the idle connections to the session service, which may have died silently; the next request opens a new one",
      );
  } catch (e) {
    i(e);
  }
}
export { R1i, gxo, BCs, Gkl };
