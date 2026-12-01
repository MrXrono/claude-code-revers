// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { er } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { wg } from "/$bunfs/root/chunk-a9ebx05n.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { ic } from "/$bunfs/root/chunk-e94tej22.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function O(e) {
  return Z().toolOfferMarks.get(e?.agentId) ?? 0;
}
function $Nd(e) {
  Z().toolOfferMarks.set(e, O({ agentId: e }) + 1);
}
var aGe = pl();
function KRe(e) {
  return aGe.get()?.isHooked(e) === !0;
}
function WBr(e) {
  aGe.get()?.logFailure(e);
}
function g(e, t) {
  return aGe.get()?.isAskedAbout(t) === !0 && (t.name !== e.unasked || t.mcpInfo !== void 0);
}
function T(e) {
  return aGe.get()?.staysListed(e) === !0;
}
function ESt(e) {
  return e.underlyingV1ToolName ?? e.name;
}
function Lzs(e) {
  return e.stickyBetas === void 0 && e.agentId === void 0;
}
function w(e, t = !1, o = !0) {
  let n = new Map(),
    s = new Set();
  for (let r of e)
    if (o && r.type === "system" && r.subtype === "compact_boundary") n.clear(), s.clear();
    else if (r.type === "attachment" && r.attachment?.type === "tool_offer_record") {
      let { offered: a, hidden: i } = r.attachment;
      for (let [u, c] of [
        [a, !0],
        [i, !1],
      ])
        for (let f of Array.isArray(u) ? u : []) if ((n.set(f, c), t && !c)) s.add(f);
    }
  for (let r of s)
    if (!o) n.set(r, !1);
    else if (n.get(r) === !0) n.delete(r);
  return n;
}
function h(e) {
  let t = e.findLast(
    (o) => o.type === "assistant" || (o.type === "system" && o.subtype === "compact_boundary"),
  );
  return t && t.type === "assistant";
}
function Xsa(e) {
  if (!KRe()) return [];
  let t = e.findLast((o) => o.type === "attachment" && o.attachment?.type === "tool_offer_record")
    ?.attachment.withheld;
  return Array.isArray(t) ? t : [];
}
function w7t(e, t, o, n) {
  if (!KRe()) return;
  let s = o !== void 0 && e?.asker !== void 0 && e.asker.agentId === o.agentId ? e : void 0,
    r = new Map(e?.answers ?? w(t, !0, o !== void 0)),
    a = r.size === 0 && h(t) === void 0;
  return {
    answers: r,
    asking: new Map(),
    unanswered: new Set(),
    asker: o,
    unasked: n,
    isBorrowed: !1,
    askedAt: s?.askedAt ?? (a ? O(o) : 0),
    waiting: s?.waiting ?? new Map(),
    stale: e?.stale ?? new Map(),
    disputed: new Set(
      e === void 0 && o !== void 0 ? [...w(t).keys()].filter((i) => !r.has(i)) : s?.disputed,
    ),
  };
}
function UNd(e, t, o, n = !1) {
  if (o === "list" && e?.asker !== void 0) return { ...e, isBorrowed: !0 };
  let s = w7t(e, t, void 0);
  return s === void 0 || o === "nothing"
    ? s
    : { ...s, askerAtCall: e?.asker ?? e?.askerAtCall ?? (n ? {} : void 0) };
}
function VRe(e, t) {
  if (!KRe()) return;
  if (!Lzs(e)) return e.stickyBetas?.toolOffers;
  let o = er();
  if (t !== void 0) o.toolOffers ??= w7t(void 0, t, {});
  return o.toolOffers;
}
var x = new WeakMap();
function HBo(e, t) {
  let o = ESt(t);
  return !g(e, t) || T(t) || (e.answers.get(o) ?? e.stale.get(o) ?? e.asker === void 0);
}
function aK(e, t) {
  let o = VRe(e);
  if (o === void 0) return t;
  let n = x.get(o) ?? new WeakMap(),
    s = n.get(t);
  if (s?.answered === o.answers.size) return s.shown;
  try {
    let r = t.filter((i) => HBo(o, i)),
      a = r.length === t.length ? t : r;
    return (n.set(t, { answered: o.answers.size, shown: a }), x.set(o, n), a);
  } catch (r) {
    return (aGe.get()?.logFailure(r), t);
  }
}
function Ob(e) {
  return aK(e, e.options.tools);
}
function Jsa(e) {
  return VRe(e)?.answers.get(vr) === !1;
}
function Hzs(e) {
  let t = Ob(e);
  return t === e.options.tools ? void 0 : e.options.tools.filter((o) => !t.includes(o));
}
function dJn(e, t) {
  let o = VRe(e) ?? (Lzs(e) ? w7t(void 0, e.messages ?? [], void 0) : void 0);
  return o === void 0 ? t : aK({ stickyBetas: { toolOffers: { ...o, asker: void 0 } } }, t);
}
function BP(e) {
  return dJn(e, e.options.tools);
}
function BNd(e) {
  if (!KRe()) return !0;
  let t = VRe({});
  return t !== void 0 && t.asking.size === 0 && t.unanswered.size === 0 && aK({}, e) === e;
}
function _6l(e) {
  let { tools: t, mcpClients: o } = e.options,
    n = aK(e, t);
  return n === t
    ? o
    : o.filter(
        ({ name: s }) =>
          n.some((r) => r.mcpInfo?.serverName === s) || !t.some((r) => r.mcpInfo?.serverName === s),
      );
}
var WJ = se(ko(), (e) => e.set(void 0));
var Rhe = se(ko(), (e) => e.set(void 0));
var Tte = () => (Rhe.get() ? WJ.get() : void 0);
function pse(e, t) {
  let o = aGe.get(),
    n = [];
  try {
    let s = wg(e) === void 0 ? VRe(e, e.messages) : void 0;
    if (s?.asker === void 0 || o === null) return;
    let { answers: r, asking: a, unanswered: i, asker: u } = s,
      c = e.stickyBetas ?? er();
    i.clear();
    for (let f of [...t, ...o.toolsIn(c.turnDeniedTools)]) {
      let d = ESt(f);
      if (r.has(d) || !g(s, f)) continue;
      let m = a.get(d)?.catch(() => o.ask(f, u, e, "list")) ?? o.ask(f, u, e, "list");
      if (m === !0) {
        r.set(d, !0);
        continue;
      }
      a.set(d, m),
        n.push(
          m
            .then((y) => {
              r.set(d, y), i.delete(d);
            })
            .catch((y) => {
              i.add(d), o.logFailure(y, e);
            })
            .finally(() => a.get(d) === m && a.delete(d)),
        );
    }
  } catch (s) {
    o?.logFailure(s);
  }
  return n.length === 0
    ? void 0
    : gn(Promise.all(n), e.abortController.signal, () => new Ie()).then(
        () => {},
        () => {},
      );
}
async function TSt(e) {
  if (Tte() === void 0) await pse(e, e.options.tools);
  return BP(e);
}
function Qsa(e) {
  return `A plugin did not offer ${e} for this call, so it was not run.`;
}
async function R(e, t, o) {
  if (!t.answers.has(ESt(o))) await pse(e, [o]);
  if (!HBo(t, o)) return "hidden";
  let n = t.asker ?? t.askerAtCall;
  if (n === void 0) return "offered";
  let s = aGe.get();
  try {
    return (await s?.ask(o, n, e, "call")) === !1 ? "refused" : "offered";
  } catch (r) {
    return (s?.logFailure(r, e), "refused");
  }
}
function Zsa(e, t) {
  try {
    let o = VRe(e, e.messages);
    return o === void 0 || !g(o, t) || T(t) ? void 0 : R(e, o, t);
  } catch (o) {
    aGe.get()?.logFailure(o);
    return;
  }
}
function eia(e, t) {
  let o = VRe(e);
  if (o?.asker === void 0 || o.isBorrowed) return;
  let { agentId: n, subagentType: s } = o.asker,
    r = w(t),
    a = [...new Map([...o.stale, ...o.answers])].filter(
      ([f, d]) =>
        r.get(f) !== d &&
        (!d || r.has(f) || KRe({ tool: f, for: "list", agentId: n, subagentType: s })),
    ),
    i = new Set(aK(e, e.options.tools)),
    u = e.options.tools.flatMap((f) => (i.has(f) ? [] : f.name)),
    c = new Set(Xsa(t));
  return a.length === 0 && u.length === c.size && u.every((f) => c.has(f))
    ? void 0
    : {
        type: "tool_offer_record",
        offered: a.flatMap(([f, d]) => (d ? f : [])),
        hidden: a.flatMap(([f, d]) => (d ? [] : f)),
        withheld: u,
      };
}
function b(e) {
  return e.stickyBetas ?? er();
}
function A(e) {
  return h(e.messages) ?? b(e).declaredToolsDecided;
}
async function I(e, t, o, n) {
  let s = new Map(n.map((r) => [ESt(r), r]));
  return new Map(
    await gn(
      Promise.all(
        [...s].map(async ([r, a]) => {
          let i;
          try {
            let u = await e.ask(a, o, t, "list", (c) => {
              i = c;
            });
            return [r, { isOffered: u, breaker: i }];
          } catch (u) {
            return (e.logFailure(u, t), [r, void 0]);
          }
        }),
      ),
      t.abortController.signal,
      () => new Ie(),
    ),
  );
}
async function C(e, t, o, n, s) {
  let r = O(o.asker),
    a = [...t.options.tools, ...e.toolsIn(b(t).turnDeniedTools)].filter(
      (l) => g(o, l) && (l.name !== ic || l.mcpInfo !== void 0),
    ),
    i = n && (await I(e, t, n, a));
  if (VRe(t) !== o) return;
  let u = ([l]) => i === void 0 || i.has(l) || l === ic,
    c = [...o.answers].filter(u),
    f = A(t),
    d = new Map([...o.waiting].filter(u)),
    m = new Map();
  for (let [l, p] of i ?? []) {
    let k = o.answers.get(l);
    if (p === void 0) continue;
    if ((d.delete(l), p.breaker !== void 0 || k === void 0)) m.set(l, p);
    else if (p.isOffered !== k) d.set(l, p.isOffered);
  }
  if (s || !f) {
    for (let [l, p] of d) m.set(l, { isOffered: p, breaker: void 0 });
    d.clear();
  }
  let y = [...m].flatMap(([l, { isOffered: p }]) => (o.answers.get(l) === p ? [] : [[l, p]])),
    L = new Map([...c, ...y]);
  b(t).toolOffers = {
    ...o,
    ...((y.length > 0 || c.length < o.answers.size) && {
      answers: L,
      asking: new Map(),
      unanswered: new Set(),
    }),
    askedAt: i === void 0 || [...i.values()].includes(void 0) ? o.askedAt : r,
    waiting: d,
    stale: new Map([...new Map([...o.stale, ...o.answers])].filter(([l, p]) => !p && !L.has(l))),
  };
  let S = a.flatMap((l) => {
    let p = ESt(l),
      k = m.get(p),
      M = o.answers.get(p) !== !1;
    return k === void 0 || (k.breaker === void 0 && f) || (k.isOffered && M) || T(l)
      ? []
      : { tool: l, wasShown: M, ...k };
  });
  if (S.length > 0) e.moveToolBlock(t, S, f);
}
async function N(e, t, o, n) {
  if ((await pse(t, t.options.tools), t.abortController.signal.aborted || VRe(t) !== o)) return;
  let s = t.options.tools.flatMap((r) =>
    o.disputed.has(ESt(r)) && !HBo(o, r)
      ? { tool: r, isOffered: !1, wasShown: !0, breaker: void 0 }
      : [],
  );
  if ((o.disputed.clear(), s.length > 0 && !n)) e.moveToolBlock(t, s, A(t));
  await GBr(t, t.messages, n);
}
function GBr(e, t, o = !1) {
  try {
    let n = aGe.get(),
      s = wg(e) === void 0,
      r = VRe(e, s ? e.messages : void 0);
    if (
      n !== null &&
      t !== void 0 &&
      r?.asker !== void 0 &&
      !r.isBorrowed &&
      e.toolUseId === void 0
    ) {
      if (s && r.disputed.size > 0)
        return N(n, { ...e, messages: t }, r, o).catch((i) => n.logFailure(i, e));
      let a = s && O(r.asker) > r.askedAt;
      if (a || (r.waiting.size > 0 && (o || !A({ ...e, messages: t }))))
        return C(n, { ...e, messages: t }, r, a ? r.asker : void 0, o)
          .catch((i) => n.logFailure(i, e))
          .then(() => pse(e, e.options.tools));
    }
  } catch (n) {
    WBr(n);
  }
  return pse(e, e.options.tools);
}
export {
  Rhe,
  WJ,
  $Nd,
  aGe,
  KRe,
  WBr,
  ESt,
  Lzs,
  Xsa,
  w7t,
  UNd,
  VRe,
  HBo,
  aK,
  Ob,
  Jsa,
  Hzs,
  dJn,
  BP,
  BNd,
  _6l,
  Tte,
  pse,
  TSt,
  Qsa,
  Zsa,
  eia,
  GBr,
};
