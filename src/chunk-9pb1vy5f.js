// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ga } from "/$bunfs/root/chunk-8824gtc5.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { qo } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Dxt, wjn, eo, et } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { sy } from "/$bunfs/root/chunk-s9pwdrga.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, D, St, oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function NSo() {
  return sy();
}
function pt(t) {
  return t.mounts > 0;
}
function dpt(t, i) {
  let s = t.current?.key === i,
    l = t.queue.some((g) => g.key === i),
    k = t.pinned.some((g) => g.key === i);
  if (!s && !l && !k) return t;
  return {
    current: s ? null : t.current,
    queue: t.queue.filter((g) => g.key !== i),
    pinned: k ? t.pinned.filter((g) => g.key !== i) : t.pinned,
  };
}
function u2(t) {
  return t.diffPanelVisible || t.paneHoldsToasts;
}
function XMe(t, i) {
  return t !== null && (!i || t.exemptFromDiffPanelHold === !0);
}
function cpt(t, i) {
  return i && t !== null && ems(t)?.surface === "gauge";
}
function BQe() {
  return He(ga.headerGauge, pt);
}
var FSo = 8000;
function E() {
  return {
    clearTimer: { current: null },
    mountCount: { current: 0 },
    transcriptSink: { registered: null },
    saidInTranscript: new Map(),
    offerAsker: { registered: null },
    waitingOffers: new Map(),
    queuedAnswers: new WeakMap(),
    answerArrived: { current: !1 },
  };
}
var w = fn(null);
function Zps(t) {
  let l = v(3),
    { children: i } = t,
    [s] = _(E),
    k;
  if (l[0] !== i || l[1] !== s)
    (k = e(w.Provider, { value: s, children: i })), (l[0] = i), (l[1] = s), (l[2] = k);
  else k = l[2];
  return k;
}
function B({ presentationContext: t, isScreenReaderEnabled: i }) {
  return NSo() && !i && wjn(t) === "fullscreen";
}
function K(t, { transcriptSink: i, saidInTranscript: s }, l) {
  if (!1)
    switch (k.routeNotification(t.key)) {
      case "suppress":
      case "queue":
      case "transcript":
    }
  return t;
}
function ems(t) {
  return;
}
function OZa(t) {
  let i = Se(w);
  St(() => {
    if (i === null) return;
    return (
      (i.transcriptSink.registered = t),
      () => {
        if (i.transcriptSink.registered === t) i.transcriptSink.registered = null;
      }
    );
  }, [i, t]);
}
function tms() {
  let i = v(2),
    t = Se(w),
    s;
  if (i[0] !== t?.transcriptSink.registered)
    (s = (l) =>
      t?.transcriptSink.registered?.write({ text: l, level: "notice" }, void 0) !== void 0),
      (i[0] = t?.transcriptSink.registered),
      (i[1] = s);
  else s = i[1];
  return s;
}
function Tki(t) {
  let i = Se(w);
  St(() => {
    if (i === null) return;
    return (
      (i.offerAsker.registered = t),
      () => {
        if (i.offerAsker.registered === t) i.offerAsker.registered = null;
      }
    );
  }, [i, t]);
}
function O({ kind: t, offeredAs: i, pinned: s }) {
  return (t === "upsell" || (i ?? t) === "hint") && !s;
}
function W(t, { offerAsker: i }) {
  return O(t) && i.registered !== null
    ? i.registered({ kind: t.kind === "upsell" ? "upsell" : "hint", id: t.key })
    : !0;
}
function J(t, i, s, l, k, g) {
  let { clearTimer: c, mountCount: A } = l;
  function h() {
    let r = B({ presentationContext: k, isScreenReaderEnabled: g }),
      u = NSo() ? t.getState().notifications.queue.filter((o) => K(o, l, r) === "handled") : [],
      { queuedAnswers: f, answerArrived: S } = l,
      a = S.current;
    S.current = !1;
    let n = [];
    for (let o of t.getState().notifications.queue) {
      if (u.includes(o)) continue;
      if (!a && f.get(o) !== void 0) f.delete(o);
      let m = f.has(o) ? f.get(o) : W(o, l);
      if (m === !1) u.push(o), o.onOfferAnswer?.(!1);
      else if (m !== !0)
        n.push(o),
          f.set(o, void 0),
          m?.then((b) => {
            if ((f.set(o, b), A.current > 0)) (S.current = !0), h();
          });
    }
    i((o) => {
      let m =
          u.length === 0
            ? o
            : {
                ...o,
                notifications: {
                  ...o.notifications,
                  queue: o.notifications.queue.filter((d) => !u.includes(d)),
                },
              },
        b = u2(m)
          ? m.notifications.queue.filter((d) => d.exemptFromDiffPanelHold)
          : m.notifications.queue,
        { current: p } = m.notifications,
        y = (d) => [p, ...b].some((Q) => Q !== null && mt(Q, d)),
        x = b.some((d) => d.leadsLines) && !p?.leadsLines,
        T = b.filter(
          (d) => !d.displacesNothing || (!y(d) && (x ? d.leadsLines : !p?.displacesNothing)),
        ),
        L = it(T),
        N = L && n.includes(L) ? it(T.filter((d) => !O(d))) : L;
      if (!N) return m;
      let P =
        p !== null &&
        p.priority !== "immediate" &&
        ((N.priority === "immediate" && N.heldDuringDiffPanel === !0) ||
          (H(p) && !H(N)) ||
          (p.displacesNothing === !0 && (x || y(p))))
          ? p
          : null;
      if (p !== null && P === null) return m;
      let ot = N.key;
      return (
        c.current?.(),
        (c.current = s.setTimeout(() => {
          (c.current = null),
            i((d) => {
              if (d.notifications.current?.key !== ot) return d;
              return { ...d, notifications: { ...d.notifications, current: null } };
            }),
            h();
        }, N.timeoutMs ?? FSo)),
        {
          ...m,
          notifications: {
            ...m.notifications,
            queue: [
              ...(P !== null && G(P, N) ? [P] : []),
              ...m.notifications.queue.filter((d) => d !== N),
            ],
            current: N.heldDuringDiffPanel
              ? { ...N, heldDuringDiffPanel: void 0 }
              : N.displacesNothing
                ? { ...N, wasShown: !0 }
                : N,
          },
        }
      );
    });
  }
  function q(r, u = !1) {
    if (r.pinned) {
      i((n) => {
        if (n.notifications.pinned.some((o) => o.key === r.key)) return n;
        return {
          ...n,
          notifications: { ...n.notifications, pinned: [...n.notifications.pinned, r] },
        };
      });
      return;
    }
    let f =
        r.priority === "immediate" &&
        r.waitsItsTurn !== !0 &&
        !u2(t.getState()) &&
        !t.getState().notifications.queue.some((n) => n.key === r.key && n.waitsItsTurn && O(n)),
      { waitingOffers: S } = l;
    for (let [n, o] of S) {
      if (n === r.key) break;
      let m = r.priority === "immediate" && o.notification.priority === "immediate";
      if (r.invalidates?.includes(n) || (m && f && !o.notification.requeueOnPreempt)) S.delete(n);
      else if (m) o.notification = { ...o.notification, waitsItsTurn: !0 };
    }
    if (f) {
      if (c.current) c.current(), (c.current = null);
      (c.current = s.setTimeout(() => {
        (c.current = null),
          i((n) => {
            if (n.notifications.current?.key !== r.key) return n;
            return {
              ...n,
              notifications: {
                ...n.notifications,
                queue: n.notifications.queue.filter((o) => !r.invalidates?.includes(o.key)),
                current: null,
              },
            };
          }),
          h();
      }, r.timeoutMs ?? FSo)),
        i((n) => ({
          ...n,
          notifications: {
            ...n.notifications,
            current: r,
            queue: [
              ...(n.notifications.current ? [n.notifications.current] : []),
              ...n.notifications.queue,
            ].filter((o) => G(o, r)),
          },
        }));
      return;
    }
    let a = r.priority === "immediate" ? { ...r, heldDuringDiffPanel: !0 } : r;
    if (
      (i((n) => {
        if (a.fold && n.notifications.current?.key === a.key) {
          let y = a.fold(n.notifications.current, a);
          if (c.current) c.current(), (c.current = null);
          let x = y.key;
          return (
            (c.current = s.setTimeout(() => {
              (c.current = null),
                i((T) => {
                  if (T.notifications.current?.key !== x) return T;
                  return { ...T, notifications: { ...T.notifications, current: null } };
                }),
                h();
            }, y.timeoutMs ?? FSo)),
            { ...n, notifications: { ...n.notifications, current: y } }
          );
        }
        let o = a.fold ? n.notifications.queue.findIndex((y) => y.key === a.key) : -1;
        if (a.fold && o !== -1) {
          let y = a.fold(n.notifications.queue[o], a),
            x = [...n.notifications.queue];
          return ((x[o] = y), { ...n, notifications: { ...n.notifications, queue: x } });
        }
        if (
          !(
            !new Set(n.notifications.queue.map((y) => y.key)).has(a.key) &&
            n.notifications.current?.key !== a.key
          )
        )
          return n;
        let p =
          n.notifications.current !== null && a.invalidates?.includes(n.notifications.current.key);
        if (p && c.current) c.current(), (c.current = null);
        return {
          ...n,
          notifications: {
            ...n.notifications,
            current: p ? null : n.notifications.current,
            queue: [...n.notifications.queue.filter((y) => G(y, a)), a],
          },
        };
      }),
      u)
    )
      l.queuedAnswers.set(a, !0), (l.answerArrived.current = !0);
    h();
  }
  function I(r) {
    let u = NSo() ? K(r, l, B({ presentationContext: k, isScreenReaderEnabled: g })) : r;
    if (u === "handled") {
      r.onGoAhead?.();
      return;
    }
    let { waitingOffers: f } = l,
      S = f.get(u.key);
    f.delete(u.key);
    let a = W(u, l);
    if (typeof a === "boolean") {
      if (a) u.onGoAhead?.(), q(u);
      u.onOfferAnswer?.(a);
      return;
    }
    let { shownAtAdd: n } = S ?? { shownAtAdd: t.getState().notifications.current },
      o = { notification: u, shownAtAdd: n };
    f.set(u.key, o),
      a.then((m) => {
        if (f.get(u.key) !== o) return;
        let b = m && A.current > 0;
        if (b) {
          u.onGoAhead?.();
          let { current: p } = t.getState().notifications,
            y = p !== n && p?.priority === "immediate" && !O(p);
          q(y ? { ...o.notification, waitsItsTurn: !0 } : o.notification, !0);
        }
        if (f.get(u.key) === o) f.delete(u.key);
        u.onOfferAnswer?.(b);
      });
  }
  function M(r) {
    l.waitingOffers.delete(r),
      i((u) => {
        let f = dpt(u.notifications, r);
        if (f === u.notifications) return u;
        if (u.notifications.current?.key === r && c.current) c.current(), (c.current = null);
        return { ...u, notifications: f };
      }),
      h();
  }
  return { addNotification: I, removeNotification: M, processQueue: h };
}
function Oi() {
  let I = v(13),
    t = qo(),
    i = t.setState,
    s = eo(),
    l = Se(w),
    [k] = _(E),
    g = l ?? k,
    { clearTimer: c, mountCount: A } = g,
    h = Se(Dxt),
    q = et(),
    M;
  if (I[0] !== s || I[1] !== q || I[2] !== g || I[3] !== h || I[4] !== i || I[5] !== t)
    (M = J(t, i, s, g, h, q)),
      (I[0] = s),
      (I[1] = q),
      (I[2] = g),
      (I[3] = h),
      (I[4] = i),
      (I[5] = t),
      (I[6] = M);
  else M = I[6];
  let r = M,
    u;
  if (I[7] !== r || I[8] !== A || I[9] !== t || I[10] !== c)
    (u = () => {
      if (((A.current = A.current + 1), t.getState().notifications.queue.length > 0))
        r.processQueue();
      return () => {
        if (((A.current = A.current - 1), A.current === 0 && c.current))
          c.current(), (c.current = null);
      };
    }),
      (I[7] = r),
      (I[8] = A),
      (I[9] = t),
      (I[10] = c),
      (I[11] = u);
  else u = I[11];
  let f;
  if (I[12] === R) (f = []), (I[12] = f);
  else f = I[12];
  return (D(u, f), r);
}
var lKt = { immediate: 0, high: 1, medium: 2, low: 3 };
function G(t, i) {
  return (
    (t.priority !== "immediate" ||
      t.requeueOnPreempt === !0 ||
      t.heldDuringDiffPanel === !0 ||
      i.displacesNothing === !0) &&
    !i.invalidates?.includes(t.key)
  );
}
var dt = 3600000;
function H(t) {
  return t.priority !== "immediate" && (t.timeoutMs ?? FSo) >= dt;
}
function mt(t, i) {
  return (
    !t.displacesNothing &&
    (t.kind === "warning" ||
      [t, ...("segments" in t ? t.segments : [])].some(
        ({ color: s }) => s === "warning" || s === "error",
      ) ||
      H(t) ||
      lKt[t.priority] <= lKt[i.priority])
  );
}
function it(t) {
  if (t.length === 0) return;
  let i = t.filter((s) => !H(s));
  return (i.length > 0 ? i : t).reduce((s, l) => (lKt[l.priority] < lKt[s.priority] ? l : s));
}
export { NSo, dpt, u2, XMe, cpt, BQe, FSo, Zps, ems, OZa, tms, Tki, Oi, lKt };
