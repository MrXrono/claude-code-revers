// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ur, en, ti } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Stn } from "/$bunfs/root/chunk-s0722ngg.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { uE } from "/$bunfs/root/chunk-gtkb116k.js";
import { Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { uIt } from "/$bunfs/root/chunk-qaek8bv7.js";
import { T2, Xh, Rqn, Ble } from "/$bunfs/root/chunk-5pwjqrpx.js";
var a = new Set(["list", "marketplace list", "validate", "tag", "test", "eval init"]);
function fbo(i) {
  let o = [];
  for (let e = i; e.parent !== null; e = e.parent) o.unshift(e.name());
  return o[0] === "plugin" && !a.has(o.slice(1).join(" "));
}
async function Efn() {
  if (uE() === "unanswered") await Xh();
  if (!Ble()) return !0;
  t("[plugin-policy-cold-start] waiting on remote managed-settings load");
  let i = performance.now();
  await T2();
  let o = !Yo() && uIt() === null,
    e = Rqn(),
    n = !o ? "stopped" : e ? "timed_out" : Ble() ? "load_failed" : "ok";
  if (
    (Stn("settings", e ? "timed_out" : "completed", { since: i }),
    J(n === "ok" ? "info" : "warn", "plugin_policy_settings_wait", {
      waited_ms: Math.round(performance.now() - i),
      outcome: n,
    }),
    n === "ok")
  )
    return (await Ur("plugin_policy_cold_start"), !0);
  if (
    (t(
      o
        ? `[plugin-policy-cold-start] going on, managed policy not confirmed: ${n}`
        : "[plugin-policy-cold-start] the command does not run: managed settings were not approved, or the process is exiting",
      { level: "warn" },
    ),
    n === "stopped")
  )
    await en("plugin_policy_cold_start", n);
  else await ti("plugin_policy_cold_start", n);
  return o;
}
export { fbo, Efn };
