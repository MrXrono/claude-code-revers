// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Qp } from "/$bunfs/root/chunk-1qref4py.js";
import { mE } from "/$bunfs/root/chunk-jcvt2azr.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { readFile as s } from "fs/promises";
class o {
  firedSites = new Set();
  fire(e) {
    if (this.firedSites.has(e)) return;
    this.firedSites.add(e), l("tengu_dead_probe_adopt_ticks_token", { site: p(e) });
  }
  reset() {
    this.firedSites.clear();
  }
}
var a = new W(() => new o());
function f() {
  return a.of(F().host);
}
function Xbi(e) {
  f().fire(e);
}
async function hSo(e) {
  try {
    let t = await s(`/proc/${e}/stat`, "utf-8"),
      r = t.lastIndexOf(")"),
      n = t.slice(r + 2).split(" "),
      i = Number(n[19]);
    return Number.isFinite(i) ? i : null;
  } catch {
    return null;
  }
}
async function mun(e, t, r) {
  if (r !== void 0) {
    if ((await Qp(e, { skipCache: !0 })) !== r) return;
  } else if (t !== void 0) {
    if ((Xbi("kill_gate"), (await hSo(e)) !== t)) return;
  } else return;
  await mE(e, "SIGTERM", { groupMembersByPidToo: !0 }).catch(() => {});
}
export { Xbi, hSo, mun };
