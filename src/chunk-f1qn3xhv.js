// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, ce, j, I, Te, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { jp, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { st } from "/$bunfs/root/chunk-1qref4py.js";
import { Bd, tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Og } from "/$bunfs/root/chunk-88t0xg7c.js";
import { u9e } from "/$bunfs/root/chunk-kbbmkpst.js";
import { c9e } from "/$bunfs/root/chunk-zrbddt86.js";
import { JFt, jVo } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { k4 } from "/$bunfs/root/chunk-w7t30t52.js";
import { YSe } from "/$bunfs/root/chunk-hykb0071.js";
import { abe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { LOs, HOs, Eme, Fk, z5n, X5i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ift, pzt } from "/$bunfs/root/chunk-f60ejsr2.js";
import { FYa, MMe } from "/$bunfs/root/chunk-39zhzpj4.js";
import { T8, _5 } from "/$bunfs/root/chunk-rw8y43fb.js";
import { Zor } from "/$bunfs/root/chunk-940nphcw.js";
import { xcs } from "/$bunfs/root/chunk-keckssv2.js";
import { qfe, dft } from "/$bunfs/root/chunk-314gh4b3.js";
import { V6 } from "/$bunfs/root/chunk-dfhe0va7.js";
import { JUe } from "/$bunfs/root/chunk-4dtcgfvr.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomUUID as N } from "crypto";
var B = f(() =>
    Ne({
      isAgents: M(),
      isNative: M().optional(),
      tool: o().max(64),
      input: Te(o(), ce()),
      rules: T8(),
    }),
  ),
  q = f(() =>
    Ne({
      op: j(X5i),
      there: o().max(131072),
      argv: I(o().max(131072)).max(262144).optional(),
      text: o().max(4194304).optional(),
      base64: o().max(4194304).optional(),
      takesName: M().optional(),
      isRaw: M().optional(),
      isFenced: M().optional(),
      folders: I(o().max(4096)).max(1024),
    }),
  );
async function z(a, n, l) {
  if ((await gn(ift(), l, Error), await pzt(n.session.host), Og())) return null;
  let d = ge("policySettings")?.permissions?.deny,
    s = Bd(),
    { originalCwd: c } = ci(n.session);
  a.forEach(jVo);
  for (let e of u9e()) {
    let t = await jp(c, () => YSe(e, s));
    if (t.resultType === "success") a.push(t.absolutePath);
  }
  return d;
}
async function T(a, n, l, d = {}) {
  let { there: s, folders: c, ...e } = q().parse(a),
    t = await z(c, n, l);
  if (t === null) return "unread";
  let m = Bd(),
    g = {
      ...JUe(JFt(m, c, "projectSettings")),
      alwaysDenyRules: { policySettings: t },
      blockReadsOutsideWorkingDirectories: e.isFenced || c9e(),
    },
    u = { ...qfe(), toolPermissionContext: g },
    h = { path: s, cwd: s, init: { cwd: s } },
    R = "unnamed",
    y = () => void (R = "clear"),
    w = await LOs(Object.assign(d, e, h), fe(), l, () => !0, {
      context: { ...n, getAppState: () => u },
      onNamed: y,
    });
  return !w ? R : w.facts.ceiling === "deny" ? "covered" : "unread";
}
var V = new W(() => ({ last: Promise.resolve(0) }));
async function ahi({ shown: a, ...n }, l, d, s) {
  let c = V.of(l.session.host),
    e = c.last.then(() =>
      jp(fe(), async () => {
        let m = {},
          g = T(n, l, d, m),
          u = await ue(g, 5000).catch(() => {
            return;
          });
        return [u && [a, "clear", "unnamed"].includes(u) && s(u === "clear" ? m : {})];
      }),
    );
  c.last = e.catch(() => {});
  let [t] = await e;
  return t || { summary: "moved", output: { failed: "RULES_MOVED" } };
}
async function cId(a, n, l, d = []) {
  if (a.direct !== void 0) return T(a.direct, n, l);
  if (_5(a.rules)) return "unread";
  let { isAgents: s, isNative: c, ...e } = B().parse(a);
  if (c !== void 0) {
    let r = await z(d, n, l),
      p = new Map(e.rules.additionalWorkingDirectories.$map),
      k = d.filter((i) => !p.has(i)),
      E = Zor(n.session, void 0),
      O = c ? { ...n, readFileState: E } : n,
      P = { policySettings: r ?? [] },
      _ = await Promise.all(
        [e.rules.alwaysDenyRules, P]
          .filter((i) => Object.values(i).flat().length > 0)
          .map((i) => ({ ...e.rules, alwaysDenyRules: i }))
          .map((i) => cId({ ...e, isAgents: s, rules: i }, O, l, k)),
      ),
      v = { policySettings: [...Object.values(e.rules.alwaysDenyRules).flat(), ...(r ?? [])] },
      U = { ...Bd(), alwaysDenyRules: v },
      b = [e.tool, xcs[e.tool]].flat(),
      F = b.includes(xe),
      H = [xe, st].filter((i) => !F || b.includes(i)).some((i) => k4(U, i, "deny").length > 0),
      L = r !== null && !H && _.every((i) => i === "clear");
    return _.includes("covered") ? "covered" : L ? "clear" : "unread";
  }
  let t = tn(n.options.tools, e.tool),
    m = t && dft(t, e.input),
    g = abe.managedRead.get(),
    u = await MMe(e.tool, s && FYa);
  if (!t || !m?.success || g === null || u.refused) return "unread";
  let h = await z5n(t, m.data, () => {
      return;
    }),
    y = ((r) => JFt(r, d, "projectSettings"))({
      ...JUe(
        V6(
          e.rules,
          { alwaysDenyRules: {}, alwaysAskRules: {} },
          ci(n.session).originalCwd,
          u.repoRules && qn(u.repoRules, ({ deny: r, ask: p }) => ({ deny: r, ask: p })),
        ),
      ),
      servedCall: void 0,
      ...(!s && { sandboxAutoAllowSuspended: void 0 }),
      blockReadsOutsideWorkingDirectories:
        e.rules.restrictions.blockReadsOutsideWorkingDirectories || c9e(),
      readBlockExemptPaths: void 0,
    }),
    w = h.ok ? h.observableInput : m.data,
    A = `toolu_${N()}`,
    S = { ...n, getAppState: () => ({ ...qfe(), toolPermissionContext: y }) };
  if (!s) {
    let r = { tool: t, input: w, context: S, toolUseID: A },
      { ceiling: p, isCeilingUnread: k } = await HOs({
        ...r,
        evaluate: () => Promise.reject(Error("a read evaluates no call")),
        readManagedDenyRules: () => g(r),
      });
    return p === "deny" ? "covered" : k ? "unread" : "clear";
  }
  let D = !1,
    x = await Fk(t, w, S, { crashIsObjection: !0, onChecked: (r) => void (D = Eme(r)) });
  if (x?.behavior === "deny") return "covered";
  let C = await t.validateInput?.(w, { ...S, toolUseId: A });
  if (C?.result === !1) return C.denyRule === void 0 ? "unread" : "covered";
  return [xe, st].some(
    (r) =>
      t.name !== Ee &&
      [t.name, ...(xcs[t.name] ?? [])].includes(r) &&
      ((r === xe && y.blockReadsOutsideWorkingDirectories) ||
        ["deny", "ask"].some((p) => k4(y, r, p).length > 0)),
  )
    ? "unread"
    : x || D
      ? "asks"
      : "clear";
}
export { ahi, cId };
