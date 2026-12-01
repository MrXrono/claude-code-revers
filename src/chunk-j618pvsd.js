// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { k8e, EPn, iba } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var g = ["Memory", "auto memory"];
class x {
  latest;
  lastBuilt;
  logged = !1;
}
var y = new Ue(() => new x());
function p() {
  return Ct()
    .records(void 0)
    .flatMap(({ implicit: s, touched: e }) => (s === !0 && e?.kind === "memory" ? [e.id] : []));
}
function h(s, e, o) {
  let t = k8e();
  if (t === null || !EPn()) return !1;
  let n = p(),
    d = [...iba.of(s.host).values()],
    m = d.length === U(t, (r) => r.promptIndex !== void 0) && d.every((r) => n.includes(r)),
    u =
      e.lastBuilt !== void 0 &&
      e.lastBuilt.texts.includes(o.text) &&
      e.lastBuilt.memoryIds.every((r) => n.includes(r)),
    f = Ct().isIncomplete(void 0);
  return (m || u || f) && S("tengu_melodic_mitten", !0) !== !1;
}
function Hpl(s, e, o) {
  try {
    let t = y.of(s),
      n = o?.find((l) => g.includes(l.name)),
      d = n !== void 0 && h(s, t, n),
      m = p().length,
      u = performance.now(),
      f = e
        .then((l) => {
          if (((t.lastBuilt = { texts: Object.values(l), memoryIds: p() }), d && !t.logged))
            (t.logged = !0),
              c("memory_section_stand_in", {
                count: m,
                duration_ms: Math.round(performance.now() - u),
              });
          return l;
        })
        .catch((l) => {
          if (d) i(l), a("memory_section_stand_in", "build_failed");
          return;
        }),
      r = n ?? t.latest?.shown;
    if (r !== void 0) t.latest = { shown: r, build: f };
    return d ? Promise.resolve({ [n.name]: n.text }) : e;
  } catch (t) {
    return (i(t), e);
  }
}
function sDi(s, e) {
  let o = y.peek(s)?.latest;
  if (o === void 0 || e[o.shown.name] !== o.shown.text) return;
  return o.build.then((t) =>
    t === void 0
      ? e
      : Object.fromEntries(
          Object.entries(e).flatMap((n) => (n[0] === o.shown.name ? Object.entries(t) : [n])),
        ),
  );
}
export { Hpl, sDi };
