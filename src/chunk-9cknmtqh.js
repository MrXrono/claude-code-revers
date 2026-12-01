// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cf } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { bkt } from "/$bunfs/root/chunk-jwycx97d.js";
import { IS } from "/$bunfs/root/chunk-48jftcjh.js";
import { Lc } from "/$bunfs/root/chunk-km97xqf9.js";
function oet(e) {
  if (!e || Object.keys(e).length === 0) return !1;
  for (let n of Lc) {
    let o = e[n];
    if (!o || o.length === 0) continue;
    for (let r of o) if ((r.hooks?.length ?? 0) > 0) return !0;
  }
  return !1;
}
function Syl(e, n, o, r, l = !1, u = !1, p = !1, k, s) {
  if (!o || Object.keys(o).length === 0) return;
  bkt(o, k);
  let i = 0;
  for (let f of Lc) {
    let g = o[f];
    if (!g || g.length === 0) continue;
    let c = f;
    if (l && f === "Stop")
      (c = "SubagentStop"),
        t(`Converting Stop hook to SubagentStop for ${r} (subagents trigger SubagentStop)`);
    for (let m of g) {
      let S = m.matcher ?? "",
        a = m.hooks;
      if (!a || a.length === 0) continue;
      for (let h of a) e.add(n, c, S, h, { personal: u, checkout: p, skillRoot: s }), i++;
    }
  }
  if (i > 0) {
    if (s !== void 0) Cf()?.skillHooksRegistered(s, o);
    t(`Registered ${i} frontmatter hook(s) from ${r} for session ${n}`);
  }
}
function chn(e) {
  return IS() && e !== void 0 && kf.has(e);
}
export { oet, Syl, chn };
