// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { ac } from "/$bunfs/root/chunk-c0s22hs4.js";
import { td } from "/$bunfs/root/chunk-4c2bzs43.js";
import { nl } from "/$bunfs/root/chunk-4011cz61.js";
import { mt, Bke, GA } from "/$bunfs/root/chunk-n8pccja5.js";
import { gOn, ndd } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Zsd } from "/$bunfs/root/chunk-w7t30t52.js";
import { Kbe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { DSt } from "/$bunfs/root/chunk-annz7vqe.js";
import { J$r, cUo } from "/$bunfs/root/chunk-nyc5fwzc.js";
import { Tmr, zko } from "/$bunfs/root/chunk-2tr1dsf8.js";
import { $rt, yAn } from "/$bunfs/root/chunk-36ykkac0.js";
import { cB, Q6l, Z6l, e5l } from "/$bunfs/root/chunk-n78ecyxc.js";
import { kL } from "/$bunfs/root/chunk-erpdbkdk.js";
import { Of } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { gu, yM, Lrs, Mo, dp } from "/$bunfs/root/chunk-n6wq2tta.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
function R_s(o, t = o) {
  let n =
    !Of() && Kbe() && t.some((e) => e.mcpInfo?.serverName === cB && e.mcpInfo.toolName === Ee);
  return e5l(Z6l(o)).filter(
    (e) => !n || e.mcpInfo?.serverName !== cB || e.mcpInfo.toolName !== Q6l,
  );
}
var c = new Set([ac, nl]);
function dxi(o, t) {
  if (t.length === 0) return o;
  let n = t.map((i) => [i, Mo(i)]),
    e = o.filter((i) => !n.some(([m, r]) => dp(i, m, r)));
  return e.length === o.length ? o : e;
}
function f(o) {
  return o.mcpInfo?.cliOwned === !0 && o.mcpInfo.serverName === td;
}
var a = import.meta.require("/$bunfs/root/chunk-99cz8a69.js");
function Emr() {
  return (process.env.CLAUDE_CODE_COORDINATOR_EXTRA_TOOLS ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
}
function cxi(o, t = Emr()) {
  if ($rt(o) || gOn.includes(o.name)) return !0;
  let n = Mo(o.name);
  return t.some((e) => e.startsWith(n));
}
function AGn(o, t = () => !1) {
  let n = s.CLAUDE_CODE_BRIEF,
    e = new Set(Emr()),
    i = cUo(),
    m = o.some(yAn);
  return o.filter(
    (r) =>
      J$r.has(r.name) ||
      (i && mt(r, Ee) && !gu(r)) ||
      ndd(r.name) ||
      f(r) ||
      yAn(r) ||
      (n && c.has(r.name)) ||
      GA(r, e) ||
      (!m && t(r)),
  );
}
function Wko(o, t, n, e, i) {
  let [m, r] = jl(
      R_s(
        rm(DSt(Lrs([...o, ...t], e)), (l) => l.name),
        e,
      ),
      (l) => (gu(l) && !yM(l)) || kL(l),
    ),
    p = [...zko(r).sort(Bke), ...Tmr(m).sort(Bke)];
  if (a.isCoordinatorMode()) return AGn(p, i);
  return p;
}
function Gko(o, t) {
  let n = o.length === 1 ? o[0] : void 0;
  if (n && Zsd(t, n)) return [];
  return o;
}
export { R_s, dxi, Emr, cxi, AGn, Wko, Gko };
