// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { P9s, O9s, I9s } from "/$bunfs/root/chunk-xzkd689e.js";
import { Fcr, eEi } from "/$bunfs/root/chunk-xeeqm9j6.js";
import { nfn } from "/$bunfs/root/chunk-20wt40bc.js";
import { statfs as f } from "fs/promises";
import { availableParallelism as u, totalmem as d } from "os";
var p = ["gcloud", "aws", "az", "gh", "brew", "apt", "sqlite3", "ffmpeg", "rg", "jq"],
  l = 2000,
  _ = 2n ** 30n;
function Hms() {
  try {
    return nfn() && Fcr("basic") !== "off";
  } catch (t) {
    return (i(H(t)), !1);
  }
}
async function Ojd(t) {
  try {
    if (!Hms()) return;
    let [e, r] = await Promise.all([
      eEi({ includeMcpServers: !1, signal: AbortSignal.timeout(l), alsoLookFor: p, maxTools: P9s }),
      ue(f(t, { bigint: !0 }), l).catch(() => {
        return;
      }),
    ]);
    if (e === void 0) {
      m("remote_tools_host_inventory", "unsupported_platform");
      return;
    }
    let n = r === void 0 ? -1n : r.bavail * r.bsize;
    if (!e.complete) a("remote_tools_host_inventory", "deadline");
    else if (n < 0n) a("remote_tools_host_inventory", "disk_unread");
    else c("remote_tools_host_inventory");
    let s = {
        ...(!e.complete && { incomplete: !0 }),
        cpus: u(),
        memory_gb: Math.round(d() / Number(_)),
        ...(n >= 0n && { disk_free_gb: Math.min(Number(n / _), O9s) }),
      },
      o = e.profile.tools;
    while (o.length > 0 && y({ tools: o, ...s }).length > I9s) o = o.slice(0, -1);
    return { tools: o, ...s };
  } catch (e) {
    i(H(e)), m("remote_tools_host_inventory", "error");
    return;
  }
}
export { Hms, Ojd };
