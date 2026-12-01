// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Loe, $_e, ufi, HPd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { y, te, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { kQn } from "/$bunfs/root/chunk-rnc6cyn4.js";
import { Owd, B7e } from "/$bunfs/root/chunk-8kv6a4h2.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function CGe(e, i) {
  let n = new Map();
  return mVs(e, (t, s, l) => {
    if (i.has(t)) n.set(t, e.slice(s, l));
  })
    ? n
    : void 0;
}
function I8l(e, i) {
  let n = [],
    t = 0;
  return mVs(e, (s, l, p) => {
    let b = e.slice(l, p),
      _ = i(s, b);
    if (_ !== b) n.push(e.slice(t, l), _), (t = p);
  })
    ? n.join("") + e.slice(t)
    : void 0;
}
function mVs(e, i) {
  let n = x(e, 0);
  if (e.charCodeAt(n) !== B) return !1;
  if (((n = x(e, n + 1)), e.charCodeAt(n) === N)) return Q(e, n + 1);
  for (;;) {
    if (e.charCodeAt(n) !== L) return !1;
    let t = q(e, n);
    if (t === -1) return !1;
    let s = e.slice(n + 1, t - 1);
    if (s.includes("\\"))
      try {
        let b = di(e.slice(n, t));
        if (typeof b !== "string") return !1;
        s = b;
      } catch {
        return !1;
      }
    if (((n = x(e, t)), e.charCodeAt(n) !== se)) return !1;
    n = x(e, n + 1);
    let l = de(e, n);
    if (l === -1) return !1;
    i(s, n, l), (n = x(e, l));
    let p = e.charCodeAt(n);
    if (p === V) {
      n = x(e, n + 1);
      continue;
    }
    if (p === N) return Q(e, n + 1);
    return !1;
  }
}
var L = 34,
  ie = 92,
  V = 44,
  se = 58,
  B = 123,
  N = 125,
  Y = 91,
  J = 93;
function x(e, i) {
  while (ufi(e.charCodeAt(i))) i++;
  return i;
}
function Q(e, i) {
  return x(e, i) === e.length;
}
function q(e, i) {
  let n = i;
  for (;;) {
    if (((n = e.indexOf('"', n + 1)), n === -1)) return -1;
    let t = 0;
    while (e.charCodeAt(n - 1 - t) === ie) t++;
    if ((t & 1) === 0) return n + 1;
  }
}
function de(e, i) {
  let n = e.charCodeAt(i);
  if (n === L) return q(e, i);
  if (n === B || n === Y) return ue(e, i);
  let t = i;
  while (t < e.length) {
    let s = e.charCodeAt(t);
    if (s === V || s === N || s === J || ufi(s)) break;
    t++;
  }
  return t === i ? -1 : t;
}
function ue(e, i) {
  let n = 0,
    t = i;
  while (t < e.length) {
    let s = e.charCodeAt(t);
    if (s === L) {
      if (((t = q(e, t)), t === -1)) return -1;
      continue;
    }
    if (s === B || s === Y) n++;
    else if (s === N || s === J) {
      if ((n--, n === 0)) return t + 1;
    }
    t++;
  }
  return -1;
}
var ZAn = 1024,
  Z = 262144;
var ae = new W(() => ({}));
function G() {
  return ae.of(F().host);
}
function Qq() {
  return G().door !== void 0;
}
var P = 1024,
  fe = 32,
  ce = 256,
  le = /^[-\d"]/,
  me = 65536,
  pe = 128,
  H = 16,
  ge = 1024,
  he = 65536;
function Dda() {
  let { door: e } = G();
  return e && re(e, !1);
}
function Lda() {
  let { door: e } = G();
  return () => {
    if (e === void 0) throw new A("not sent: no check stands over what a machine would answer");
    return re(e, !0);
  };
}
function re(e, i) {
  let n = new Map(),
    t = new Set(),
    s = new Map(),
    l = (o) => (typeof o === "string" && o.length <= fe && !n.has(o) && !s.has(o) ? Number(o) : o),
    p = (o) => {
      n.delete(o), s.delete(o);
    },
    b = new Map(),
    _ = (o, f) => {
      let a = b.get(o);
      if (a === void 0) return;
      if ((b.delete(o), a.unanswered.delete(o), a !== f && a.unanswered.size === 0))
        a.endFromOutside?.();
    },
    O = (o) => {
      for (let f of o.unanswered) if (b.get(f) === o) b.delete(f);
      o.endFromOutside = void 0;
    },
    v = (o, f, a, m, g = { any: !1, lastMayBeShortError: !1, over: !1 }) => ({
      read(r) {
        let c = r.length;
        (g.lastMayBeShortError = f && !g.any && c <= ge), (g.any = !0);
        let S = e.mostMembers(void 0, o);
        if (g.lastMayBeShortError) S = Math.max(S, H);
        let u = z(r, S, Math.min(S, _e)),
          M,
          d = r,
          E;
        if (typeof u === "string") {
          let w = CGe(r, Se),
            I = w?.has("method") ? void 0 : w?.get("id"),
            U = I !== void 0 && I.length <= ce && le.test(I) ? X(I) : void 0,
            K = l(U),
            C = n.get(K) ?? s.get(K);
          if (C !== void 0) {
            if (((M = { id: U, asked: C }), (S = e.mostMembers(C, o)), u === "members"))
              u = z(r, S);
            if (u === "members" || u === "index_keys") {
              if (((d = e.withoutWhatIsDropped?.(r, C, o) ?? r), d !== r)) (E = u), (u = z(d, S));
            }
          }
        }
        let h = typeof u === "string" ? void 0 : X(d);
        if (typeof u !== "string" && h !== void 0)
          return E === void 0
            ? { sent: h, size: { ...u, length: c } }
            : { sent: h, size: { ...u, length: c, lighter: E }, readInstead: d };
        if (typeof u !== "string" && M === void 0) {
          let w = { ...u, length: c };
          if (g.lastMayBeShortError && w.members <= H) return { sent: void 0, size: w };
          return (
            e.chargeUnasked(o, w.members),
            e.judge(r, void 0, o, w) === void 0 ? { standIn: void 0 } : { sent: void 0, size: w }
          );
        }
        let T = l(M?.id);
        p(T);
        let R = e.standInForUnparsed(
          M,
          o,
          u === "members"
            ? { reason: u, most: S }
            : { reason: typeof u === "string" ? u : "not_json" },
        );
        if (a && !g.over && M !== void 0 && ee(R)) _(T, m);
        return { standIn: R };
      },
      chargeUnasked({ members: r }) {
        e.chargeUnasked(o, r);
      },
      judge(r, c, S) {
        let u = k(r) && r.method === void 0 ? l(r.id) : void 0,
          M = n.get(u),
          d = M ?? s.get(u),
          E = () => {
            if (!S) e.chargeUnasked(o, c.members);
          },
          h = i ? Ae(r, t) : "answer";
        if (h === "aside") return E();
        if (h === "question") {
          E();
          let R = M === void 0 ? n.keys().next().value : u;
          if (R === void 0) return;
          return (p(R), _(R, m), { jsonrpc: "2.0", id: R, error: { code: -32603, message: ye } });
        }
        if (
          g.lastMayBeShortError &&
          c.members <= H &&
          !S &&
          d === void 0 &&
          k(r) &&
          r.method === void 0 &&
          (r.result === void 0 || r.result === null)
        )
          return i ? j(r) : r;
        if (h === "answer" && i && d === void 0) return E();
        if (M !== void 0) {
          if ((n.delete(u), s.size >= P)) s.delete(s.keys().next().value);
          s.set(u, { ...M, answeredBefore: !0 });
        }
        if ((d === void 0 || d.answeredBefore) && !S) e.chargeUnasked(o, c.members);
        let T = e.judge(i ? j(r) : r, d, o, S ? { ...c, ofAnArray: !0 } : c);
        if (a && !g.over && d !== void 0 && ee(T)) _(u, m);
        if (T !== r) p(u);
        return T;
      },
      turnFor(r, c) {
        return r >= he ? e.turnForText?.(c, o) : void 0;
      },
      givesIds: !i,
      endsHere() {
        return m !== void 0 && m.unanswered.size === 0;
      },
      onAnsweredElsewhere(r) {
        if (m !== void 0) m.endFromOutside = r;
      },
      finished() {
        if (((g.over = !0), m !== void 0)) O(m);
      },
    });
  return {
    noteRequests(o, f) {
      let a = [];
      if (typeof o !== "string") return;
      let m = X(o),
        g = Array.isArray(m) ? m : [m];
      for (let c of g) {
        if (!k(c)) continue;
        let { id: S, method: u, params: M } = c;
        if (S !== void 0 && typeof u === "string") {
          if (n.size >= P) n.delete(n.keys().next().value);
          let d = u === "tools/call" && k(M) ? M.name : void 0;
          if (
            (n.set(S, {
              method: u,
              ...(typeof d === "string" && { tool: d }),
              ...(k(M) && M.cursor !== void 0 && { hasCursor: !0 }),
            }),
            a.push(S),
            i && k(M) && k(M._meta))
          )
            t.add(M._meta.progressToken);
        }
      }
      if (a.length === 0 || e.endsAnsweredStream?.(f) !== !0) return;
      let r = { unanswered: new Set(a) };
      for (let c of a) {
        if (b.size >= P) b.delete(b.keys().next().value);
        b.set(c, r);
      }
      return r;
    },
    judging({ url: o, isGet: f, ok: a, contentType: m, answering: g }) {
      let r = (m ?? "").toLowerCase(),
        c = a && !f && r.includes("text/event-stream") ? g : void 0;
      if (g !== void 0 && c === void 0) O(g);
      if (r.includes("text/event-stream") || (f && a))
        return { through: Ee(v(o, !a && !f, a, c)), contentType: "text/event-stream" };
      let S = v(o, !a && !f, a, void 0);
      return {
        through: Te(S),
        contentType: r.includes("application/json") ? "application/json" : void 0,
      };
    },
  };
}
var ye =
    "The server asked for something in the middle of this request, which cannot be answered here. The outcome of the request is unknown.",
  we = -32042;
function Ae(e, i) {
  if (!k(e)) return "aside";
  let { method: n, id: t, params: s, result: l, error: p } = e;
  if (
    n === "notifications/progress" &&
    t === void 0 &&
    k(s) &&
    s.progressToken !== void 0 &&
    i.has(s.progressToken)
  )
    return "progress";
  if (n !== void 0) return t === void 0 || n === "ping" ? "aside" : "question";
  return (k(l) &&
    (l.inputRequests !== void 0 ||
      l.resultType === "input_required" ||
      l.status === "input_required")) ||
    (k(p) && p.code === we)
    ? "question"
    : "answer";
}
var be = new Set([-32700, -32600, -32601, -32602, -32603]);
function j(e) {
  if (!k(e) || e.error === void 0) return e;
  let { code: i, message: n } = k(e.error) ? e.error : {};
  return {
    ...e,
    error: {
      code: be.has(i) ? i : -32603,
      message: typeof n === "string" ? n : "The server answered with an error.",
    },
  };
}
var Se = new Set(["id", "method"]),
  _e = 8;
function ee(e) {
  return (
    k(e) &&
    e.jsonrpc === "2.0" &&
    e.method === void 0 &&
    (e.result !== void 0 || e.error !== void 0)
  );
}
function oe(e) {
  return e.replace(/^\uFEFF+/, "");
}
function z(e, i, n) {
  if (!$_e(e, ZAn)) return "nesting";
  let t = Loe(e, i, n);
  return t === void 0 ? "members" : HPd(e, Z) ? "index_keys" : t;
}
function X(e) {
  try {
    return te(e);
  } catch {
    return;
  }
}
function Me(e) {
  try {
    e.terminate();
  } catch {}
}
function D(e, i) {
  try {
    return (e.enqueue(i), !0);
  } catch {
    return !1;
  }
}
function ne(e, i, n) {
  for (let t of n === void 0 ? i : [new TextEncoder().encode(n)]) D(e, t);
}
function Te({ read: e, chargeUnasked: i, judge: n, turnFor: t }) {
  let s = [],
    l = 0;
  return new TransformStream({
    transform(p) {
      s.push(p), (l += p.length);
    },
    async flush(p) {
      await t(l, "reading");
      let b = e(oe(new TextDecoder().decode(Buffer.concat(s))));
      if ("standIn" in b) {
        D(p, new TextEncoder().encode(y(b.standIn ?? null)));
        return;
      }
      let { sent: _, size: O, readInstead: v } = b;
      if (typeof _ !== "object" || _ === null) {
        await t(l, "handingOn"), ne(p, s, v);
        return;
      }
      if (Array.isArray(_)) i(O);
      if (Array.isArray(_) && _.length > pe) {
        D(p, new TextEncoder().encode("null"));
        return;
      }
      let o, f;
      if (Array.isArray(_)) {
        let m = _,
          g = m.map((r) => n(r, O, !0)).filter((r) => r !== void 0);
        (o = g), (f = g.length === m.length && m.every((r, c) => r === g[c]));
      } else (o = n(_, O, !1)), (f = o === _);
      if (f) {
        await t(l, "handingOn"), ne(p, s, v);
        return;
      }
      let a = new TextEncoder().encode(y(o ?? null));
      await t(a.length, "handingOn"), D(p, a);
    },
  });
}
function Ee({
  read: e,
  judge: i,
  turnFor: n,
  givesIds: t,
  endsHere: s,
  onAnsweredElsewhere: l,
  finished: p,
}) {
  let b = new TextDecoder(),
    _ = new TextEncoder(),
    O = !1,
    v = !1,
    o = !1,
    f,
    a = () => {
      (O = !0), p();
    },
    m = () => {
      if (f !== void 0) clearTimeout(f.timer), (f = void 0);
    },
    g = (d) => {
      if (O) return;
      a(), c.reset();
      let E = setTimeout(Me, B7e, d);
      E.unref?.(), (f = { timer: E, bytesLeft: Owd });
    },
    r = [],
    c = kQn({
      onRetry(d) {
        r.push(d);
      },
      onEvent(d) {
        r.push(d);
      },
    }),
    S = ({ id: d, event: E, data: h }) => {
      let T = E,
        R = h;
      if (h !== "" && (T === void 0 || T === "message")) {
        let w = e(oe(h)),
          I = "standIn" in w ? void 0 : w.sent,
          U = "standIn" in w ? w.standIn : I === void 0 ? void 0 : i(I, w.size, !1);
        if (!("standIn" in w) && I === void 0) R = "!";
        else if (U === void 0) (T = "dropped"), (R = "");
        else if (U !== I) R = y(U);
        else
          R = (("standIn" in w ? void 0 : w.readInstead) ?? h).replaceAll(
            `
`,
            " ",
          );
      } else if (h.length > me) R = "";
      return (
        (T === void 0
          ? ""
          : `event: ${T}
`) +
        (d === void 0 || !t
          ? ""
          : `id: ${d}
`) +
        R.split(`
`)
          .map(
            (w) => `data: ${w}
`,
          )
          .join("") +
        `
`
      );
    },
    u = async (d) => {
      let E = r;
      r = [];
      let h = "";
      v = !0;
      try {
        for (let T of E) {
          if (typeof T === "number") {
            h += t
              ? `retry: ${T}

`
              : "";
            continue;
          }
          let R =
            T.event === void 0 || T.event === "message" ? n(T.data.length, "reading") : void 0;
          if (R !== void 0) {
            if (h !== "" && !D(d, _.encode(h))) return;
            if (((h = ""), await R, o)) break;
          }
          let w = S(T);
          h += w;
          let I = n(w.length, "handingOn");
          if (I !== void 0) {
            if ((await I, O || !D(d, _.encode(h)))) return;
            h = "";
          }
          if (o || s()) {
            o = !0;
            break;
          }
        }
        if (h !== "") D(d, _.encode(h));
        if (o) g(d);
      } finally {
        v = !1;
      }
    },
    M = {
      start(d) {
        if (
          (l(() => {
            if (O) return;
            if (v) {
              o = !0;
              return;
            }
            g(d);
          }),
          s())
        )
          g(d);
      },
      async transform(d, E) {
        if (f !== void 0) {
          if (((f.bytesLeft -= d.byteLength), f.bytesLeft < 0)) m(), E.terminate();
          return;
        }
        c.feed(b.decode(d, { stream: !0 })), await u(E);
      },
      async flush(d) {
        if (f !== void 0) {
          m();
          return;
        }
        c.feed(b.decode()), await u(d), m(), a();
      },
      cancel() {
        m(), a();
      },
    };
  return new TransformStream(M);
}
export { CGe, I8l, mVs, ZAn, Qq, Dda, Lda };
