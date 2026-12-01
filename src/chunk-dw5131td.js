// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $7i, Jre, B5, QF, T8n, ULr, BLr, Gbn, A8n } from "/$bunfs/root/chunk-hgve582x.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ln } from "/$bunfs/root/chunk-xdmk0evh.js";
import { uf } from "/$bunfs/root/chunk-rx607c1h.js";
import { m7 } from "/$bunfs/root/chunk-51v8sggp.js";
import { qg } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function Bzt(u) {
  let { address: n, value: o, isCarried: i, isBase: r } = u,
    { plugin: e, ...t } = n,
    s = {
      ...t,
      ...(o !== void 0 && { value: o }),
      ...(i && { isCarried: i }),
      ...(r && { isBase: r }),
    },
    a = { plugin: e, name: $7i, data: s };
  return { ...uf("", "info"), pluginRow: a };
}
function Sft(u) {
  let n = new Map(),
    o = u.filter(Jre).map((e) => ({ ...Object(e).pluginRow, uuid: e.uuid })),
    i = new Map(o.flatMap((e, t) => (e.data === void 0 ? [[e.plugin, t]] : [])));
  for (let [e, { plugin: t, data: s, uuid: a }] of o.entries()) {
    let { key: p, id: d, ...c } = k(s) ? s : {},
      f = e < (i.get(t) ?? 0) ? void 0 : c.value;
    if (T8n({ plugin: t, key: p, id: d }) === void 0) {
      let l = { plugin: t, key: String(p) },
        m = typeof d === "string" ? { ...l, id: d } : l,
        g = c.isBase === !0,
        w = c.isCarried === !0;
      if (!g || n.get(QF(m))?.isBase !== !1) {
        let M = { address: m, uuid: a, value: f, isCarried: w, isBase: g };
        n.set(QF(m), M);
      }
    }
  }
  let r = new Map();
  for (let e of n.values()) {
    let [t, s] = r.get(e.address.plugin) ?? [0, 0],
      a = { ...e.address, value: e.value },
      p = A8n(a) ? 1 / 0 : s + Gbn(a);
    if (t < ULr && p <= BLr) r.set(e.address.plugin, [t + 1, p]);
    else e.value = void 0;
  }
  return n;
}
function Zyi(u) {
  let n = (s) => {
      let a = u.findIndex((p) => Ln(p) || s(p));
      return u.slice(0, a === -1 ? void 0 : a).filter(Jre);
    },
    o = n((s) => s.type === "user" && !!s.isCompactSummary),
    i = o.filter((s) => Object(m7(s)?.data).isBase),
    r = new Set(),
    e = o.filter((s) => {
      let { plugin: a, data: p } = Object(m7(s)),
        { key: d, id: c, isBase: f } = Object(p),
        l = y([a, d, c]);
      return !f && !r.has(l) && r.add(l);
    }),
    t = new Map([
      ...[...Sft(e)].filter(([, s]) => s.isCarried),
      ...Sft(n((s) => ["user", "assistant"].includes(s.type))),
    ]);
  return [...Sft(i).values(), ...[...t.values()].filter((s) => !s.isBase)].map(Bzt);
}
function mir(u, n) {
  let o = new Set(),
    i = new Set(),
    r = "";
  for (let e of n.size > 0 ? u : [])
    if (e.type === "user" || e.type === "assistant") {
      let t = B5(e.message.content, "tool_result");
      i.forEach((s) => t && o.add(s)), i.clear(), (r = qg(e) ? e.timestamp : "");
    } else (e.timestamp < r ? o : i).add(e.uuid);
  return [...n.values()].filter((e) => o.has(e.uuid)).map(Bzt);
}
export { Bzt, Sft, Zyi, mir };
