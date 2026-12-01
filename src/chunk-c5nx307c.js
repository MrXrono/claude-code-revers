// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { XR } from "/$bunfs/root/chunk-fzmgw72k.js";
import { Lt, li } from "/$bunfs/root/chunk-km97xqf9.js";
import { $Ie } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var p = 64,
  f = 200,
  c = "models.list (only a model name that can't be used with this provider)",
  M = "models.list (only a display name, too long or with hidden characters)";
function bLa(e, s, r) {
  if (e === void 0 || e.length === 0) return { leftOut: [] };
  if (e.length > f)
    return { leftOut: [`models.list (more than ${f} models, so no model limit applies)`] };
  let o = new Set(),
    d = new Set(),
    i = new Map();
  for (let { name: t, labelOverride: n, supports1m: a, prefer1m: g } of e) {
    if (!$Ie.test(t) || !r(t)) {
      o.add(c);
      continue;
    }
    d.add(t);
    let l = n === void 0 || n.length > p || XR(n) ? void 0 : n;
    if (l !== n) o.add(M);
    let u = a === !0 && (g === !0 || s);
    if (!u && !i.has(t)) i.set(t, l);
    if (a === !0 && !i.has(`${t}[1m]`))
      i.set(`${t}[1m]`, u || l === void 0 ? l : `${l} (1M context)`);
  }
  if (i.size === 0) return { leftOut: ["models.list"] };
  return {
    settings: {
      availableModels: [...d],
      availableModelsMatch: "exact",
      modelPicker: {
        replaceBuiltInOptions: !0,
        options: [...i].map(([t, n]) => ({ model: t, ...(n !== void 0 && { label: n }) })),
      },
    },
    leftOut: [...o],
  };
}
var m = new W(() => new Map());
function kLa(e, s) {
  let r = m.of(F().host),
    o = r.get(e);
  if (o === void 0) return (r.set(e, s ?? null), { held: s ?? null, changed: !1 });
  return { held: o, changed: !Lt(o, s ?? null) };
}
function $6d() {
  let e = li();
  return e === null ? null : (m.of(F().host).get(e) ?? null);
}
export { bLa, kLa, $6d };
