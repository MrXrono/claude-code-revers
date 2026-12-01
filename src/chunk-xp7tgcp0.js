// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { dfe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { GOs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { vfn, i5 } from "/$bunfs/root/chunk-nnr7kdgj.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
V();
function Zlr() {
  let r = xt().spinnerVerbs;
  if (r?.mode === "replace" && r.verbs.length > 0) return r.verbs;
  let o = [...i5().working.getSnapshot(), ...(r?.verbs ?? [])];
  return o.length > 0 ? o : [vfn.working];
}
var edr = "API error";
function _ps(r) {
  try {
    let o = W(r);
    if (o === null || o === "not_a_retry_status" || r === null || r.kind !== "retrying")
      return { status: o === null ? r : null, malformed: o };
    if (![r.attempt, r.maxRetries, r.deadline].every(Number.isFinite))
      return { status: null, malformed: "counters_are_not_numbers" };
    let s = r.error,
      f = typeof s === "object" && s !== null && "status" in s ? s.status : void 0;
    return {
      status: {
        ...r,
        error: { ...H, status: typeof f === "number" && Number.isFinite(f) ? f : void 0 },
      },
      malformed: o,
    };
  } catch {
    return { status: null, malformed: "unreadable" };
  }
}
function T(r) {
  i(new M(P[r]));
}
var C = { retrying: !0, stalled: !1, auto_mode_unavailable: !1, low_priority_waiting: !1 },
  H = {
    message: edr,
    status: void 0,
    requestId: void 0,
    formatted: edr,
    connection: null,
    isNetworkDown: !1,
    rateLimits: null,
    noResponse: null,
  },
  b = "Spinner ignored an API retry status it could not draw (session unaffected): ",
  c =
    "Spinner replaced the error details of an API retry status it could not draw (session unaffected): ",
  P = {
    not_a_retry_status: b + "it is not an object with a known kind",
    unreadable: b + "reading it threw",
    counters_are_not_numbers: b + "its error field is unusable and its counters are not numbers",
    error_is_nullish: c + "its error field is undefined or null",
    error_is_a_string: c + "its error field is a string",
    error_is_not_an_object: c + "its error field is a number, boolean, bigint, symbol or function",
    formatted_is_not_a_string: c + "error.formatted is set but is not a string",
    rate_limit_type_is_not_a_string:
      c + "error.rateLimits.rateLimitType is set but is not a string",
    error_is_an_error_instance: c + "error.formatted is undefined on an Error instance",
    error_has_no_keys: c + "error.formatted is undefined on an object with no keys",
    error_has_api_error_keys:
      c +
      "error.formatted is undefined on an object that has the headers or requestID key of an SDK APIError",
    error_has_snapshot_keys:
      c +
      "error.formatted is undefined on an object that has the connection or isNetworkDown key of an error snapshot",
    error_is_another_object: c + "error.formatted is undefined on another kind of object",
  };
class M extends A {
  constructor(r) {
    super(r);
    this.name = "MalformedRetryStatusError";
  }
}
function W(r) {
  if (r === null) return null;
  let o = typeof r === "object" && "kind" in r ? r.kind : void 0;
  if (!N(o)) return "not_a_retry_status";
  if (!C[o]) return null;
  let s = typeof r === "object" && "error" in r ? r.error : void 0;
  if (s === void 0 || s === null) return "error_is_nullish";
  if (typeof s === "string") return "error_is_a_string";
  if (typeof s !== "object") return "error_is_not_an_object";
  let f = "formatted" in s ? s.formatted : void 0;
  if (typeof f === "string") {
    let m = "rateLimits" in s ? s.rateLimits : void 0,
      u =
        (typeof m === "object" || typeof m === "function") && m !== null && "rateLimitType" in m
          ? m.rateLimitType
          : void 0;
    return u === void 0 || u === null || typeof u === "string"
      ? null
      : "rate_limit_type_is_not_a_string";
  }
  if (f !== void 0) return "formatted_is_not_a_string";
  return s instanceof Error
    ? "error_is_an_error_instance"
    : Object.keys(s).length === 0
      ? "error_has_no_keys"
      : "headers" in s || "requestID" in s
        ? "error_has_api_error_keys"
        : "connection" in s || "isNetworkDown" in s
          ? "error_has_snapshot_keys"
          : "error_is_another_object";
}
function N(r) {
  return typeof r === "string" && Object.hasOwn(C, r);
}
var eki = "The session is taking longer than usual to start",
  y = Object.freeze({
    mode: "responding",
    overrideMessage: null,
    overrideHeading: null,
    workerWait: null,
    overrideColor: null,
    overrideShimmerColor: null,
    isCompacting: !1,
    isResponseHeld: !1,
    compactingHintText: null,
    compactingStartTime: null,
    turnEffort: null,
    turnModel: null,
    sentEffort: null,
    retryStatus: null,
    thinkingStartedAt: null,
    outputLimitRecovery: null,
    defaultVerb: "",
  });
function tki({ onMalformedRetryStatus: r = T } = {}) {
  let o = Br({}),
    s = new Set(),
    f = [];
  function m() {
    return ((f = Zlr()), dfe(f) ?? "");
  }
  function u(e, l, { materialize: _ = !0 } = {}) {
    o.setState((S) => {
      let R = e in S;
      if (!R && !_) return S;
      let v = S[e] ?? { ...y, defaultVerb: m() },
        E = l(v);
      if (E === v && R) return S;
      return { ...S, [e]: E };
    });
  }
  function d(e) {
    function l(t, n) {
      let a = Date.now(),
        p = t === "requesting" ? (n ?? null) : null;
      u(e, (g) =>
        g.mode === t && g.outputLimitRecovery === p
          ? g
          : {
              ...g,
              mode: t,
              thinkingStartedAt: t === "thinking" ? a : null,
              outputLimitRecovery: p,
            },
      );
    }
    function _(t, n = null) {
      u(e, (a) =>
        a.overrideMessage === t &&
        a.overrideHeading?.words === n?.words &&
        a.overrideHeading?.detail === n?.detail
          ? a
          : { ...a, overrideMessage: t, overrideHeading: n },
      );
    }
    function S(t) {
      u(e, (n) => (n.workerWait === t ? n : { ...n, workerWait: t }));
    }
    function R(t, n) {
      u(e, (a) =>
        a.overrideColor === t && a.overrideShimmerColor === n
          ? a
          : { ...a, overrideColor: t, overrideShimmerColor: n },
      );
    }
    function v(t, n = null) {
      u(
        e,
        (a) =>
          a.turnEffort === t && a.turnModel === n ? a : { ...a, turnEffort: t, turnModel: n },
        { materialize: t !== null || n !== null },
      );
    }
    function E(t) {
      u(e, (n) => (n.sentEffort === t ? n : { ...n, sentEffort: t }));
    }
    function w(t) {
      let { status: n, malformed: a } = _ps(t);
      if (a !== null && !s.has(a)) {
        s.add(a);
        try {
          r(a);
        } catch {}
      }
      u(e, (p) => (p.retryStatus === n ? p : { ...p, retryStatus: n }), {
        materialize: n !== null,
      });
    }
    function k(t, n = null) {
      let a = Date.now();
      u(e, (p) => {
        if (p.isCompacting === t && p.compactingHintText === n) return p;
        let g = t ? (p.compactingStartTime ?? a) : null;
        return { ...p, isCompacting: t, compactingHintText: n, compactingStartTime: g };
      });
    }
    function x() {
      u(e, (t) =>
        t.overrideMessage === null &&
        t.overrideColor === null &&
        t.overrideShimmerColor === null &&
        !t.isCompacting &&
        t.compactingHintText === null &&
        t.compactingStartTime === null
          ? t
          : {
              ...t,
              overrideMessage: null,
              overrideHeading: null,
              overrideColor: null,
              overrideShimmerColor: null,
              isCompacting: !1,
              compactingHintText: null,
              compactingStartTime: null,
            },
      );
    }
    function O(t) {
      u(e, (n) => (n.isResponseHeld === t ? n : { ...n, isResponseHeld: t }));
    }
    function L() {
      let t = m();
      u(e, (n) => ({
        ...n,
        overrideMessage: null,
        overrideHeading: null,
        overrideColor: null,
        overrideShimmerColor: null,
        isCompacting: !1,
        isResponseHeld: !1,
        compactingHintText: null,
        compactingStartTime: null,
        turnEffort: null,
        turnModel: null,
        sentEffort: null,
        retryStatus: null,
        outputLimitRecovery: null,
        defaultVerb: t,
      }));
    }
    function j(t) {
      switch (t.type) {
        case "hooks_start":
          R("claudeBlue_FOR_SYSTEM_SPINNER", "claudeBlueShimmer_FOR_SYSTEM_SPINNER"),
            _(
              t.hookType === "pre_compact"
                ? "Running PreCompact hooks\u2026"
                : t.hookType === "post_compact"
                  ? "Running PostCompact hooks\u2026"
                  : GOs,
            );
          return;
        case "compact_start":
          _("Compacting conversation"), k(!0, t.hintText ?? null);
          return;
        case "compact_end":
          x();
          return;
      }
    }
    return {
      setMode: l,
      setMessage: _,
      setWorkerWait: S,
      setColors: R,
      setTurnEffort: v,
      setSentEffort: E,
      setRetryStatus: w,
      setCompacting: k,
      setResponseHeld: O,
      resetOverrides: L,
      applyCompactProgress: j,
    };
  }
  let h = {
    setMode: (e, l) => d(at()).setMode(e, l),
    setMessage: (e, l) => d(at()).setMessage(e, l),
    setWorkerWait: (e) => d(at()).setWorkerWait(e),
    setColors: (e, l) => d(at()).setColors(e, l),
    setTurnEffort: (e, l) => d(at()).setTurnEffort(e, l),
    setSentEffort: (e) => d(at()).setSentEffort(e),
    setRetryStatus: (e) => d(at()).setRetryStatus(e),
    setCompacting: (e, l) => d(at()).setCompacting(e, l),
    setResponseHeld: (e) => d(at()).setResponseHeld(e),
    resetOverrides: () => d(at()).resetOverrides(),
    applyCompactProgress: (e) => d(at()).applyCompactProgress(e),
  };
  return {
    getSnapshot: o.getSnapshot,
    getState: o.getState,
    setState: o.setState,
    subscribe: o.subscribe,
    get(e) {
      return o.getState()[e ?? at()] ?? y;
    },
    bind: d,
    main: h,
    evict(e) {
      o.setState((l) => {
        if (!(e in l)) return l;
        let { [e]: _, ...S } = l;
        return S;
      });
    },
    resampleVerbs() {
      if (Lt(f, Zlr())) return;
      for (let e of Object.keys(o.getState())) {
        let l = m();
        u(e, (_) => ({ ..._, defaultVerb: l }), { materialize: !1 });
      }
    },
    applyEvent(e) {
      switch (e.kind) {
        case "agent-mode":
          d(e.agentId).setMode(e.mode, e.outputLimitRecovery);
          return;
        case "agent-retry-status":
          d(e.agentId).setRetryStatus(e.retryStatus);
          return;
        case "agent-turn-effort":
          d(e.agentId).setTurnEffort(e.turnEffort, e.turnModel);
          return;
        case "main-message":
          h.setMessage(e.message);
          return;
        case "main-colors":
          h.setColors(e.color, e.shimmerColor);
          return;
        case "main-response-held":
          h.setResponseHeld(e.held);
          return;
      }
    },
  };
}
var _un = fn(null);
function Hqe() {
  let r = Se(_un);
  if (!r)
    throw ReferenceError(
      "useSpinnerStore cannot be called outside of a SpinnerStoreContext provider (mounted by <AppStateProvider />)",
    );
  return r;
}
function X1n(r) {
  let o = r ?? at();
  return He(Hqe(), (s) => s[o] ?? y);
}
function nki(r) {
  return He(Hqe(), (o) => (o[r] ?? y).thinkingStartedAt);
}
function oki(r) {
  return He(Hqe(), (o) => (o[r] ?? y).retryStatus);
}
function Axt(r) {
  let o = at();
  return He(Hqe(), (s) => (s[o] ?? y)[r]);
}
export { Zlr, edr, _ps, eki, tki, _un, Hqe, X1n, nki, oki, Axt };
