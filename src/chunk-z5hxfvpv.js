// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Yl, lfe } from "/$bunfs/root/chunk-hh04f5zh.js";
import { xh } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Jt, Ju } from "/$bunfs/root/chunk-146dcaqz.js";
import { qC } from "/$bunfs/root/chunk-s65x7fs6.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { gke, sqr } from "/$bunfs/root/chunk-zpb0rbm9.js";
import { SL, _St } from "/$bunfs/root/chunk-y6p8k00y.js";
import { sK } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Pb, jq, X0e } from "/$bunfs/root/chunk-va6jkwmn.js";
var p = [Jt, Ju].flatMap((o) => [o, ...lfe(o)]);
function l(o, r) {
  let s = [
      ...Object.entries(o.options.toolAliases ?? {}),
      ...Object.entries(Y(o).toolAliases ?? {}),
    ],
    e = s.flatMap(([n, i]) => [...(r.includes(i) ? [n] : []), ...(r.includes(n) ? [i] : [])]),
    t = s.flatMap(([n, i]) => (e.includes(i) ? [n] : []));
  return [...r, ...e, ...t];
}
function a(o) {
  return o.hooks.some((r) => !_St({ hook: r }));
}
function u(o, r, s = !0) {
  if (!o || o === "*") return !0;
  if (/^[a-zA-Z0-9_|, -]+$/.test(o))
    return o
      .split(/[|,]/)
      .map((e) => e.trim())
      .some((e) => r.includes(e) || r.includes(Yl(e)));
  try {
    let e = sqr(o);
    return r.some((t) => e.test(t));
  } catch (e) {
    return s || e instanceof gke;
  }
}
function d(o, r, s = () => !1) {
  let e = Pb("tool.call").filter((n) => !s(n)),
    t = Pb("tool.check");
  return (
    sK("classic.PreToolUse", { tool: o.map(xh) }, Pb("classic.PreToolUse")) ||
    o.some((n) => jq(n, e) || X0e(r ? { tool: n } : SL({ name: n }), t))
  );
}
function IVn(o, r) {
  try {
    let s = r.flatMap((t) => [t, ...lfe(t)]),
      e = l(o, s);
    return d(e, e.length > s.length, bd);
  } catch {
    return !0;
  }
}
function Pet(o, r) {
  try {
    let s = r === void 0 ? p : [...p, r, ...lfe(r)],
      e = l(o, s);
    if (d(e, e.length > s.length)) return !0;
    if (o.sessionHooksRegistry.has(o.agentId ?? o.session.id, "PreToolUse")) return !0;
    return qC("PreToolUse").some((t) => u(t.matcher, e) && a(t));
  } catch {
    return !0;
  }
}
function n1i(o, r, s) {
  try {
    let e = l(o, [r, ...lfe(r)]);
    return (
      IVn(o, [r]) ||
      qC("PreToolUse").some((t) => u(t.matcher, e) && a(t) && !("pluginId" in t && s(t.pluginId)))
    );
  } catch {
    return !0;
  }
}
var c = [st, Bt].flatMap((o) => [o, ...lfe(o)]);
function uxo() {
  return d(c, !1, bd) || qC("PreToolUse").some((o) => u(o.matcher, c, !1) && a(o));
}
export { IVn, Pet, n1i, uxo };
