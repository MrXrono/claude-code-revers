// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wCe, wre, oDt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yc } from "/$bunfs/root/chunk-nmxv13n0.js";
function g(n) {
  return n.recurring === !0 && n.finalRunNotice === void 0;
}
function s(n, d, r) {
  let { plugin: o } = n,
    e = o !== void 0 && wCe();
  if (e) Yc(() => oDt(o));
  if (e && !g(n)) wre(d, void 0, n.agentId ? "stays" : r);
  return e;
}
var ecs = (n) => (d, r) => {
    let o = () => {
        if (r !== void 0) Yc(r);
      },
      e = () => {
        if (s(d, e, o)) return;
        n(d, o);
      },
      i = s(d, e, o);
    if (!i) n(d, () => {});
    return i && !g(d);
  },
  tcs = (n) => (d, r) => {
    let o = new Map();
    return (
      d.forEach((e) => {
        o.set(e.plugin, [...(o.get(e.plugin) ?? []), e]);
      }),
      [...o].flatMap(([e, i]) => {
        let u = e === void 0 ? {} : { plugin: e },
          t = () => Yc(() => r(i)),
          l = () => {
            if (s(u, l, t)) return;
            n(i, e, t);
          },
          f = s(u, l, t),
          a = !1,
          c = !1;
        if (!f)
          n(i, e, () => {
            if (((a = !0), c)) t();
          });
        return ((c = !0), f || !a ? i.map((p) => p.id) : []);
      })
    );
  };
export { ecs, tcs };
