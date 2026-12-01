// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Z5, mhe, Lot, WWe, r9, gFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
async function VVt(m, r) {
  let [o, l] = await Promise.allSettled([r9(void 0, m, r), gFr(void 0, r)]),
    s = o.status === "rejected" ? d(o.reason) : null,
    i = o.status === "fulfilled" ? o.value : [],
    a = l.status === "fulfilled" ? l.value : [],
    t = [...i, ...a],
    e = WWe(),
    u = e.ignoredUntrustedPool ?? null;
  if (e.id !== void 0 && mhe(e.id) && !t.some((n) => Z5(n) === e.id))
    t.push({
      kind: "self_hosted_pool",
      pool_id: e.id,
      name: e.id,
      created_at: "",
      alive_runner_count: 0,
    });
  if (t.length === 0)
    return {
      availableTargets: [],
      selectedTarget: null,
      selectedTargetSource: null,
      environmentsError: s,
      ignoredUntrustedPool: u,
    };
  let c = Lot(i, (n) => n.kind !== "bridge") ?? a[0] ?? L(t, 0),
    g = null;
  if (e.id !== void 0) {
    let n = t.find((f) => Z5(f) === e.id);
    if (n) (c = n), (g = e.source ?? null);
  }
  return {
    availableTargets: t,
    selectedTarget: c,
    selectedTargetSource: g,
    environmentsError: s,
    ignoredUntrustedPool: u,
  };
}
export { VVt };
