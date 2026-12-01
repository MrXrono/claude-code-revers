// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { CPe } from "/$bunfs/root/chunk-xzkd689e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
var rDe = 86400000;
var d = 2147483647;
var Cvi = 2,
  c = 64,
  p = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/,
  l = f(() => T().int().min(0).max(d)),
  y = f(() =>
    u({
      side: j(["device", "cloud"]),
      generation: l(),
      tree: o().regex(p).nullable(),
      appliedGeneration: l(),
      mayHaveUnuploadedChanges: M(),
      shipping: l().nullable(),
      appliesOtherSide: M(),
      instanceId: o().regex(CPe),
      sequence: T().int().min(0).max(d),
    }),
  ),
  S = ["shipped", "shipping", "unchanged", "deferred", "kept_here", "failed", "not_running"],
  m = (e) =>
    o()
      .max(e)
      .regex(/^[a-z0-9_]+$/),
  s = f(() => m(c)),
  h = f(() =>
    u({
      v: x(Cvi),
      frame: y(),
      outcome: u({ kind: j(S), reason: s().optional() }),
      ask_id: o().regex(CPe).optional(),
    }),
  );
function Uel(e) {
  let n = h().safeParse(e);
  if (!n.success) return null;
  let { v: t, frame: r, outcome: a, ask_id: i } = n.data;
  if (r.side !== "device") return null;
  return {
    v: t,
    frame: r,
    outcome: { kind: a.kind, ...(a.reason !== void 0 && { reason: a.reason }) },
    ...(i !== void 0 && { askId: i }),
  };
}
function Bel(e) {
  let n = s().safeParse(e.outcome.reason);
  return {
    v: e.v,
    frame: e.frame,
    outcome: { kind: e.outcome.kind, ...(n.success && { reason: n.data }) },
    ...(e.askId !== void 0 && { ask_id: e.askId }),
  };
}
var g = { frame: null, heardAt: null, stale: !0 };
function Cwo() {
  let e = new Map(),
    n = (r) => `${r.source}:${r.name}`,
    t = (r) => {
      let a = e.get(n(r));
      return a !== void 0 && a.servingEpoch === r.description?.epoch ? a.value : void 0;
    };
  return {
    of: t,
    file(r, a) {
      let i = r.description?.epoch;
      if (i !== void 0) e.set(n(r), { servingEpoch: i, value: a(t(r)) });
    },
  };
}
function jel() {
  let e = Cwo(),
    n = 0;
  return {
    peer(t) {
      let r = e.of(t);
      return r === void 0 ? g : { frame: r.frame, heardAt: r.heardAt, stale: r.era < n };
    },
    heard(t, r, a) {
      e.file(t, (i) =>
        i === void 0 || i.frame.instanceId !== r.instanceId || r.sequence > i.frame.sequence
          ? { frame: r, heardAt: a, era: n }
          : i,
      );
    },
    invalidateAll() {
      n += 1;
    },
  };
}
var _ = /^(bash|powershell|bash\+powershell)(?::(core|desktop))?$/;
function Fel(e) {
  let n = [...(e.bash ? ["bash"] : []), ...(e.powershell ? ["powershell"] : [])];
  if (n.length === 0) return;
  let t = e.powershell?.edition;
  return `${n.join("+")}${t === void 0 ? "" : `:${t}`}`;
}
function ycr(e) {
  let n = e === void 0 ? null : _.exec(e);
  if (n === null) return;
  let t = n[2];
  if (n[1] === "bash") return t === void 0 ? { bash: !0, powershell: void 0 } : void 0;
  return { bash: n[1] === "bash+powershell", powershell: { edition: t } };
}
function $el(e, n) {
  return { bash: e.includes(Ee), powershell: e.includes(kt) ? { edition: n ?? void 0 } : void 0 };
}
export { Fel, ycr, $el, rDe, Cvi, Uel, Bel, Cwo, jel };
