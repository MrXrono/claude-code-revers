// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { f_ } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { d7, BPe } from "/$bunfs/root/chunk-nctk1ycw.js";
import { Mz } from "/$bunfs/root/chunk-dj981q8k.js";
import { Z8 } from "/$bunfs/root/chunk-z9eszr5k.js";
import { GRe, sK } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Ug, Mi, Pb } from "/$bunfs/root/chunk-va6jkwmn.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var VBl = "tengu_vast_wave";
function u1s(o, e) {
  try {
    if (
      !X(VBl, { safe: !1 }) ||
      s.CLAUDE_CODE_DISABLE_LONE_SEC_DEFAULT_SHORTCUT ||
      (e !== void 0 && e.length > 0) ||
      Z().hooksRespawns.size > 0 ||
      Mz() ||
      Z().loadedModules.some((l) => l.tier === "user")
    )
      return;
    let t = f_("tool.check"),
      n = t.filter((l) => !Ug(l));
    return n.length < t.length &&
      t.every((l) => l.status().kind === "live") &&
      n.every(bd) &&
      !Mi("tool.check", o, n)
      ? t
      : void 0;
  } catch (r) {
    if (!$e(r)) i(r);
    return;
  }
}
var jk = (o, e) => sK(`classic.${o}`, e, Pb(`classic.${o}`));
function zNo(o, e) {
  if (s.CLAUDE_CODE_DISABLE_EMPTY_CLASSIC_DISPATCH_SKIP || Z().hooksRespawns.size > 0 || Mz())
    return !1;
  let r = f_(`classic.${o}`),
    t = r.filter((n) => !Ug(n));
  return (
    (t.length < r.length || Z().isGuardSeatEmpty !== void 0) &&
    (t.length === 0 || !GRe(`classic.${o}`, e, t))
  );
}
var sQi = Object.freeze(["allowManagedModsOnly"]);
function d1s() {
  let o = ge("policySettings")?.pluginConfigs?.[d7]?.options ?? {};
  return Ps(sQi.map((e) => [e, o[e] ?? null]));
}
var p = new Set([
  "agent.call",
  "fs.list",
  "fs.stat",
  "fs.write",
  "process.run",
  "process.spawn",
  "prompt.submit",
  "tool.call",
  "tool.run",
]);
function c1s(o) {
  if (!p.has(o)) return !1;
  let { hooksRespawns: e, moduleSeats: r } = Z();
  return !(
    s.CLAUDE_CODE_DISABLE_LONE_SEC_DEFAULT_SHORTCUT ||
    e.size > 0 ||
    Mz() ||
    [...r.values()].includes("user")
  );
}
function KNo(o) {
  return o.tier === "builtin" || BPe(o.args.pluginStorageId);
}
var VNo = (o) => o.hooks("http.fetch") && !KNo(o);
function qNo() {
  let { loadedModules: o } = Z();
  if (Z8.get() !== void 0) return o.filter(bd);
  return o.some(Ug) ? o.filter((e) => !VNo(e)) : o;
}
export { jk, zNo, sQi, d1s, c1s, VBl, u1s, KNo, VNo, qNo };
