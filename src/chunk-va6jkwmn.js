// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bd, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { WEe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { xh } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { eVe, cct, pJo, bEe } from "/$bunfs/root/chunk-551rmmxf.js";
import { Y0t } from "/$bunfs/root/chunk-hc9awj0a.js";
import { gIe } from "/$bunfs/root/chunk-dj981q8k.js";
function nJn(o, t, e, s) {
  let r = typeof e.tool === "string" ? { ...e, tool: xh(e.tool) } : e,
    m = bd(o) ? eVe : cct,
    n = (l, d, a) =>
      d instanceof pJo ? [l].flat(1 / 0).some((i) => bEe(i, d.fields, a, m)) : m(l, d, a);
  return [o.matcherFor(t)].flat(1 / 0).some((l) => bEe(l, r, s, n));
}
function Mi(o, t, e) {
  let s = t && gIe(o);
  return (e ?? Z().loadedModules).some(
    (r) => r.hooks(o) && $l(r) && (t === void 0 || nJn(r, o, t, s)),
  );
}
var Ug = (o) => o.name === WEe && bd(o);
var Pb = (o) => {
  let t =
    o.startsWith("classic.") ||
    o === "tool.describe" ||
    o === "tool.call" ||
    o === "tool.run" ||
    o === "tool.check";
  return Z().loadedModules.filter(
    (e) => !(t && Ug(e)) && !(o === "tool.check" && e.name === Y0t && bd(e)),
  );
};
var jq = (o, t = Pb("tool.call")) =>
  Mi("tool.call", { tool: o }, t) || Mi("tool.run", { tool: o }, t);
var c = "toolu_01AAAAAAAAAAAAAAAAAAAAAA",
  X0e = (o, t, e = c) =>
    Mi("tool.check", o, t) ||
    Mi(
      "tool.judge",
      { ...o, tool_use_id: e },
      t.flatMap((s) =>
        [s.matcherFor("tool.judge")].flat(1 / 0).map((r) => ({ ...s, matcherFor: () => r })),
      ),
    );
export { Ug, nJn, Mi, Pb, jq, X0e };
