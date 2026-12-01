// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { sTe } from "/$bunfs/root/chunk-km97xqf9.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { mm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { vYt } from "/$bunfs/root/chunk-fhrecv9m.js";
import { cs, Tge } from "/$bunfs/root/chunk-qfz87zr9.js";
import { ef } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { jIt, lRr, oi, Uwe, $k } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Stn, ave, mso } from "/$bunfs/root/chunk-s0722ngg.js";
import { T2, Xh, Rqn, Ble, vAr } from "/$bunfs/root/chunk-5pwjqrpx.js";
async function nq(r) {
  let n = performance.now(),
    o = !1,
    e,
    a = Ble(),
    i = !1;
  if (vAr())
    t(
      "[mcp-policy-cold-start] waiting on remote managed-settings confirmation (managedMcpServers is withheld from the unverified cache)",
    ),
      (e = performance.now()),
      await Xh(),
      (o = !0),
      (i = !0);
  else if (!a && !ave());
  else if (r.hasDynamicMcpConfig || !r.pluginStateReliable || ye() || (await m(r.storageV5))) {
    if (a)
      t("[mcp-policy-cold-start] waiting on remote managed-settings load"),
        (e = performance.now()),
        await T2(),
        (o = !0);
    i = !0;
  } else t("[mcp-policy-cold-start] skipped \u2014 no MCP server source visible");
  if (e !== void 0 && Tge("mcp_policy_settings_wait_ms") === void 0) {
    let s = performance.now() - e,
      c = Rqn();
    cs("mcp_policy_settings_wait_ms", s, e);
    let d = c ? "timed_out" : Ble() || vAr() ? "load_failed" : "ok";
    J(d === "ok" ? "info" : "warn", "mcp_policy_settings_wait", {
      waited_ms: Math.round(s),
      timed_out: c,
      outcome: d,
      ...(sTe() && { stored_copy: "not_read" }),
    });
  }
  if (
    (Stn("settings", () => (!o ? "not_awaited" : Rqn() ? "timed_out" : "completed"), {
      since: o ? n : void 0,
    }),
    i && ave())
  ) {
    if (
      (t(
        "[mcp-policy-cold-start] waiting on the policy-limits verdict (compliance taints feed config ${VAR} expansion)",
      ),
      (await mso()) === "timed_out")
    )
      t(
        "[mcp-policy-cold-start] policy-limits verdict did not land within the cold-start budget; loading MCP configs without it",
      );
  }
}
async function m(r) {
  for (let n of Uwe) if (Object.keys($k(n, { expandVars: !1 }).servers).length > 0) return !0;
  if (vYt()) return !0;
  try {
    for (let { record: e } of lRr(jIt()))
      for (let [a, i] of Object.entries(e ?? {}))
        if ((i === !0 || Array.isArray(i)) && !ef(a)) return !0;
    let { enabled: n, errors: o } = await oi(r);
    if (o.length > 0) return !0;
    for (let e of n)
      if (!e.isBuiltin || (e.mcpServers !== void 0 && Object.keys(e.mcpServers).length > 0))
        return !0;
  } catch {
    return !0;
  }
  return mm();
}
export { nq };
