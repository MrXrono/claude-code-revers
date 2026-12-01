// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P, Xa, Wl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { _ln } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { DS } from "/$bunfs/root/chunk-a9ebx05n.js";
import { Y9r, S, Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { qz } from "/$bunfs/root/chunk-j1694q4f.js";
import { $e, Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { CJe, nee, dKa, zz, MV, uKa } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ui, Qx } from "/$bunfs/root/chunk-km97xqf9.js";
import { GY, $Ve } from "/$bunfs/root/chunk-dbp7h2th.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _z, Yie, XB } from "/$bunfs/root/chunk-146dcaqz.js";
import { VO } from "/$bunfs/root/chunk-n8pccja5.js";
import { D3, r7, Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Dx } from "/$bunfs/root/chunk-bjync58r.js";
import { pa, D0, CMl, uv, q6e, R5, N8, Mh } from "/$bunfs/root/chunk-80fdvzwc.js";
import { pf } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Pg } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { zq } from "/$bunfs/root/chunk-7vvr93pd.js";
import { VPi } from "/$bunfs/root/chunk-1g9xg07k.js";
import { YVt } from "/$bunfs/root/chunk-j9tnps9s.js";
import { t3, xEn } from "/$bunfs/root/chunk-h6e6qcxv.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
function Ipn(e, n, o, r, a) {
  return (
    r ||
    DS(o) ||
    (e.suppressesAlwaysAllowRule?.(n, !S("tengu_valiant_crayon", !1)) === !0 &&
      !(a ?? []).some(
        (s) =>
          (s.type === "addRules" || s.type === "replaceRules") &&
          s.behavior === "allow" &&
          s.rules.some((l) => l.ruleContent !== void 0),
      )) ||
    void 0
  );
}
function sgr(e, n, o, r, a) {
  return (
    (r.ruleUsuallyOffered === !0 &&
      r.suppressAlwaysAllowRule === !0 &&
      r.defaultToNo !== !0 &&
      r.hooksMayRefuse !== !0 &&
      r.oneTimeAnswersOnly !== !0 &&
      pa(r.decisionReason, (s) => !s.classifierApprovable) === void 0 &&
      Ipn(e, n, o, !1, a) === void 0) ||
    void 0
  );
}
function igr(e, n, o, r) {
  return r.metadata?.mcpSkill !== void 0 &&
    (r.matchedAskRule !== void 0 || Ipn(e, n, o, r.suppressAlwaysAllowRule, r.suggestions) === !0)
    ? void 0
    : r.suggestions;
}
function W(e) {
  return (
    pf(e) &&
    e.movedUnasked === !0 &&
    e.agentId === void 0 &&
    (e.endTime ?? Date.now()) - e.startTime <
      xEn({
        requestedTimeoutMs: e.foregroundTimeoutMs ?? t3(),
        isMainAgent: !0,
        canAutoBackground: e.autoBackgroundArmed !== !1,
      })
  );
}
function CSs(e) {
  return (
    W(e) &&
    e.status === "running" &&
    e.shellCommand?.status !== "completed" &&
    e.shellCommand?.status !== "killed"
  );
}
function HZe(e, n) {
  let o = 0;
  try {
    for (let r of Object.values(e.all())) {
      if (!W(r)) continue;
      if (CSs(r)) N8(r.id, e, { by: n }), VPi(r.id, r, n), o++;
      else Mh().makeTranscriptOnly((a) => a.taskId === r.id && a.passive !== !0);
    }
    if (o > 0) c("task_local_shell_moved_ended_at_stop", { count: o });
  } catch (r) {
    i(r), m("task_local_shell_moved_ended_at_stop", "threw");
  }
  return o;
}
function ngr(e, n) {
  if (e.agentId === void 0 && !Y9r(e)) HZe(e.taskRegistry, n);
}
import { randomInt as ae } from "crypto";
function qcl() {
  return S("tengu_harbor_permissions", !1);
}
function ne() {
  return Vt("tengu_quiet_elephant", !0);
}
var B = "abcdefghijkmnopqrstuvwxyz",
  re = [
    "fuck",
    "shit",
    "cunt",
    "cock",
    "dick",
    "twat",
    "piss",
    "crap",
    "bitch",
    "whore",
    "ass",
    "tit",
    "cum",
    "fag",
    "dyke",
    "nig",
    "kike",
    "rape",
    "nazi",
    "damn",
    "poo",
    "pee",
    "wank",
    "anus",
  ];
function V(e) {
  let n = 2166136261;
  for (let r = 0; r < e.length; r++) (n ^= e.charCodeAt(r)), (n = Math.imul(n, 16777619));
  n = n >>> 0;
  let o = "";
  for (let r = 0; r < 5; r++) (o += B[n % 25]), (n = Math.floor(n / 25));
  return o;
}
function Ycl(e) {
  if (!ne()) return le(e);
  let n = "";
  for (let o = 0; o <= 10; o++) {
    n = "";
    for (let r = 0; r < 5; r++) n += B[ae(B.length)];
    if (!re.some((r) => n.includes(r))) return n;
  }
  return n;
}
function le(e) {
  let n = V(e);
  for (let o = 0; o < 10; o++) {
    if (!re.some((r) => n.includes(r))) return n;
    n = V(`${e}:${o}`);
  }
  return n;
}
var ue = 3500,
  x = 2000,
  D = 1500,
  G = 15000,
  q = 30000;
function NZe(e) {
  return U(_(e).replace(/\s+/g, " ").trim());
}
function U(e) {
  let n = Array.from(e);
  if (n.length <= ue) return e;
  let o = n.length - x - D;
  return (
    n.slice(0, x).join("") +
    `
\u22EF ${o} ${P(o, "code point")} elided \u22EF
` +
    n.slice(n.length - D).join("")
  );
}
function _(e) {
  return Array.from(Wl(e), (n) => (XB(n.codePointAt(0) ?? 0) ? " " : n))
    .join("")
    .replace(_z, "\xB7")
    .replace(de, "\xB7")
    .replace(me, "\xB7")
    .replace(Yie, " ");
}
var de =
    /[\u2018\u2019\u201A\u201B\u00B4\u02B9\u02BB\u02BC\u02BD\u02BE\u02BF\u02C0\u02C8\u02CA\u02CB\u02F4\u0374\u0384\u055A\u055D\u05F3\u07F4\u07F5\u1FBD\u1FBF\u1FEF\u1FFD\u1FFE\u2032\u2035\u275B\u275C\u275F\uA78B\uA78C\uFF07\uFF40]/g,
  ce = new Set(["\u1433", "\u1438", "\u16B2", "\uD81B\uDF3F", "\u2039", "\u203A"]),
  me = new RegExp(`[${[..._ln.keys()].filter((e) => !ce.has(e)).join("")}]`, "gu");
function j(e) {
  return M(y(e)).replace(/\s/g, " ");
}
function L(e, n, o) {
  let r = e,
    a = j(e);
  if (n.has(a)) {
    let s = a,
      l = o.get(s) ?? 2;
    (r = `${e}#${l}`), (a = j(r));
    while (n.has(a)) l++, (r = `${e}#${l}`), (a = j(r));
    o.set(s, l + 1);
  }
  return (n.add(a), r);
}
var J = "(value hidden: it could not be masked. Check it in the terminal or refuse)";
function Q(e) {
  return e instanceof RangeError && e.message.startsWith("Maximum call stack size exceeded");
}
function Z(e) {
  try {
    return zz(e);
  } catch (n) {
    throw (CJe(n), n);
  }
}
function v(e) {
  if (Array.isArray(e)) return e.map(v);
  if (e !== null && typeof e === "object") {
    let n = Object.create(null),
      o = new Set(),
      r = new Map();
    for (let [a, s] of Object.entries(e)) n[L(zz(a), o, r)] = v(s);
    return n;
  }
  return e;
}
var fe = 32000,
  pe = 2000000;
function ee(e) {
  if (e === null || typeof e !== "object") return !1;
  let n = pe,
    o = [{ node: e, depth: 1 }];
  for (let r = o.pop(); r !== void 0; r = o.pop()) {
    let a = r.depth,
      s = r.node;
    if (a >= fe) return !0;
    if (typeof it(s, "toJSON") === "function") {
      if (((n -= 1), n < 0)) return !0;
      let d;
      try {
        d = s.toJSON();
      } catch {
        return !0;
      }
      if (d === null || typeof d !== "object") continue;
      s = d;
    }
    if (Array.isArray(s)) {
      if (((n -= s.length), n < 0)) return !0;
    }
    for (let d of Object.keys(s)) {
      if (((n -= 1), n < 0)) return !0;
      let A = it(s, d);
      if (A !== null && typeof A === "object") o.push({ node: A, depth: a + 1 });
    }
  }
  return !1;
}
function Xcl(e) {
  try {
    if (k(e)) {
      let a = [],
        s = 0,
        l = [],
        d = new Set(),
        A = new Map();
      for (let T of Object.keys(e)) {
        let p,
          R,
          g = !1;
        try {
          if (((p = e[T]), ee(p))) g = !0;
          else R = y(p);
        } catch {
          g = !0;
        }
        if (R === void 0) {
          if (!g) continue;
          let w = L(Z(T), d, A);
          t(
            "truncateForPreview: field serialization threw (depth) \u2014 rendering a loud unserializable marker",
            { level: "error" },
          );
          let E = _(y(w)).replace(/\s+/g, " "),
            I = Xa(E, 50),
            K = I.length < E.length ? I + "\u2026" : I;
          if (s >= G) {
            l.push(K);
            continue;
          }
          let z = `${K}: (value unserializable)`;
          (s += Array.from(z).length), a.push(z);
          continue;
        }
        let f = L(Z(T), d, A);
        if (s >= G) {
          let w = _(y(f)).replace(/\s+/g, " "),
            E = Xa(w, 50);
          l.push(E.length < w.length ? E + "\u2026" : E);
          continue;
        }
        let u,
          h = !1,
          F = !1;
        try {
          u = y(v(MV({ [T]: te(R) }, zz)[T]));
        } catch (w) {
          if (((h = !0), !Q(w))) (F = !0), CJe(w);
        }
        if (u === void 0)
          if (F)
            t(
              `truncateForPreview: redaction round-trip threw for field ${y(f)} \u2014 rendering a marker`,
              { level: "error" },
            );
          else if (h)
            t(
              `truncateForPreview: redaction round-trip threw for field ${y(f)} \u2014 rendering unredacted`,
              { level: "error" },
            );
          else
            t(
              `truncateForPreview: redaction round-trip yielded no text for field ${y(f)} \u2014 rendering unredacted`,
              { level: "error" },
            ),
              i(
                Error(
                  "truncateForPreview: redaction round-trip yielded no text for a field \u2014 rendering unredacted",
                ),
              );
        let O = u === void 0 ? R : u,
          b = `${M(y(f))}: ${F ? J : M(O)}`;
        (s += Array.from(b).length), a.push(b);
      }
      let C = "";
      if (l.length > 0) {
        let p = Math.floor(q / 10);
        if (l.length <= p) {
          let R = Math.max(8, Math.floor(q / l.length) - 2),
            g = l.map((f) => {
              let u = Xa(f, R);
              return u.length < f.length ? u + "\u2026" : u;
            });
          C = `
\u22EF ${l.length} ${P(l.length, "field")} elided: ${g.join(", ")} \u22EF
`;
        } else
          C = `
\u22EF ${l.length} ${P(l.length, "field")} elided (count exceeds the ${p}-name bound \u2014 refuse) \u22EF
`;
      }
      return `{ ${a.join(", ")} }${C}`;
    }
    let n;
    try {
      if (ee(e))
        return (
          t(
            "truncateForPreview: non-object input exceeds the serialization depth probe \u2014 rendering a loud unserializable marker",
            { level: "error" },
          ),
          "(value unserializable)"
        );
      n = y(e);
    } catch {
      return (
        t(
          "truncateForPreview: non-object input serialization threw \u2014 rendering a loud unserializable marker",
          { level: "error" },
        ),
        "(value unserializable)"
      );
    }
    if (n === void 0) return "(unserializable)";
    let o,
      r = !1;
    try {
      o = y(v(MV(te(n), zz)));
    } catch (a) {
      if (!Q(a))
        return (
          CJe(a),
          t("truncateForPreview: non-object redaction round-trip threw \u2014 rendering a marker", {
            level: "error",
          }),
          J
        );
      r = !0;
    }
    if (o === void 0) {
      if (r)
        t("truncateForPreview: non-object redaction round-trip threw \u2014 rendering unredacted", {
          level: "error",
        });
      else
        t(
          "truncateForPreview: non-object redaction round-trip failed \u2014 rendering unredacted",
          { level: "error" },
        ),
          i(
            Error(
              "truncateForPreview: non-object redaction round-trip failed \u2014 rendering unredacted",
            ),
          );
      o = n;
    }
    return U(_(o).replace(/\s{2,}/g, " "));
  } catch {
    return "(unserializable)";
  }
}
function M(e) {
  if (e.length <= 1e5) return U(_(e).replace(/\s{2,}/g, " "));
  let n = 0;
  for (let l of e) n++;
  let o = _(Xa(e.slice(0, x * 2 + 1), x)).replace(/\s{2,}/g, " "),
    r = Array.from(Wl(e.slice(-(D * 2 + 1)))),
    a = _(r.slice(-D).join("")).replace(/\s{2,}/g, " "),
    s = n - x - D;
  return (
    o +
    `
\u22EF ${s} ${P(s, "code point")} elided \u22EF
` +
    a
  );
}
function ezn(e, n) {
  return !!e?.experimental?.[n];
}
function Jcl(e, n, o) {
  return e.filter(
    (r) =>
      r.type === "connected" &&
      n(r.name) &&
      ezn(r.capabilities, "claude/channel") &&
      ezn(r.capabilities, "claude/channel/permission") &&
      o(r.name) &&
      r.protocolEra !== "modern",
  );
}
function Qcl(e) {
  let n = new Map(),
    o = new Set();
  return {
    isServerRegistered: e,
    onResponse(r, a) {
      let s = r.toLowerCase();
      if (ne()) {
        if (o.has(s))
          return (
            n.delete(s),
            t(
              "Channel permission relay: a request ID was drawn twice in one session; channel replies with that ID are ignored \u2014 answer in the terminal",
              { level: "warn" },
            ),
            () => {}
          );
        o.add(s);
      }
      return (
        n.set(s, a),
        () => {
          n.delete(s);
        }
      );
    },
    resolve(r, a, s) {
      let l = r.toLowerCase(),
        d = n.get(l);
      if (!d) return !1;
      return (n.delete(l), qz("remote"), d({ behavior: a, fromServer: s }), !0);
    },
  };
}
function N(e, n) {
  if (Array.isArray(e)) return e.map((s) => N(s, n));
  if (e === null || typeof e !== "object") return e;
  let o = Object.entries(e),
    r = uKa(
      o.map(([s]) => s),
      n,
    ),
    a = Object.create(null);
  for (let [s, [, l]] of o.entries()) a[r[s]] = N(l, n);
  return a;
}
function oe(e, n, o) {
  let r = (e.summaryRawKeys?.() ?? []).filter((l) => l in n),
    a = { ...N(MV(n, o), o), ...Object.fromEntries(r.map((l) => [l, n[l]])) },
    s = "";
  try {
    s = e.getToolUseSummary?.(a) ?? e.getActivityDescription?.(a) ?? "";
  } catch (l) {
    t(`a tool's summary threw: ${l}`, { level: "error" });
  }
  return { summary: s, readRawKeys: r.length > 0 };
}
function ogr(e, n) {
  return oe(e, n, zz).summary;
}
function RSs(e, n, o) {
  let { summary: r, readRawKeys: a } = oe(e, n, nee),
    s = dKa(a ? nee(r) : r);
  return dKa(o(s));
}
var se = new WeakMap();
function rgr(e, n) {
  se.set(n, e);
}
function Zcl(e) {
  let n = se.get(e);
  return (n && RSs(n, e, NZe)) || void 0;
}
var ge = "bot_protected_tengu_adaptive_axolotl";
function ZGn(e, n, o) {
  if (pa(e.decisionReason, GY) !== void 0 || YVt(o)) return !0;
  if (n.requiresUserInteraction?.()) return !0;
  if (e.forcedByCaller === !0 || e.personOnly === !0) return !0;
  return (e.firstDecisionReason?.type === "hook" || o.hookAskFloor === !0) && X(ge, { safe: !0 });
}
import { isDeepStrictEqual as ie } from "util";
var he = 3;
function Vcl(e) {
  let { promise: n, resolve: o } = Promise.withResolvers(),
    { ask: r, tool: a, input: s, toolUseContext: l, toolUseID: d, isWaiting: A } = e;
  if (
    !S("tengu_drifting_dream", !1) ||
    VO(l.session, a.name) !== void 0 ||
    e.forced ||
    l.hookAskFloor === !0 ||
    r.personOnly === !0 ||
    r.afterClassifierBlock === !0 ||
    r.transcriptTooLongForClassifier === !0 ||
    l.forRemoteExecution === !0 ||
    Dx(ba(a)) ||
    zq(a) ||
    ZGn(r, a, l)
  )
    return { allowed: n, stop: () => {} };
  let C = async (g) => {
      let f = async (u) => {
        let h = await R5(
          a,
          s,
          D3({ ...l, toolUseId: void 0, permissionRound: void 0 }, () => u),
        );
        return h.behavior === "allow" && tgr(h.decisionReason);
      };
      return (
        (await f(g.reduce((u, h) => Pg(u, h, { announce: !1 }), e.askedUnder))) &&
        !(await f(e.askedUnder))
      );
    },
    T = 0,
    p = (g) => {
      if (!A()) return;
      let f = ++T,
        u = e.updatesFromPanel();
      if (u?.length === 0) return;
      let h = Y(l);
      if (ro(Ui(Qx(a, r), h), h.servedCall === !0)) return;
      let F = r7(l),
        O = { ...l, permissionRound: void 0 };
      (e.answers.kind === "launcher"
        ? uv(a, s, O, e.assistantMessage, d)
        : q6e(a, s, O, e.assistantMessage, d, e.answers, void 0)
      )
        .then(async (b) => {
          let w =
            b.behavior === "allow" && tgr(b.decisionReason) && (u === void 0 || (await C(u)))
              ? b
              : void 0;
          if (!A() || f !== T) return;
          if (CMl()) {
            D0.emit();
            return;
          }
          if (!ie(r7(l), F)) {
            if (g < he) p(g + 1);
            return;
          }
          if (w !== void 0) R(), o(w);
        })
        .catch((b) => {
          if (!$e(b))
            i(
              Ze(
                H(b),
                "permissionRecheckSignal: the permission check failed for a waiting can_use_tool ask",
              ),
            );
        });
    },
    R = D0.subscribe(() => p(0));
  if (!ie(r7(l), e.askedUnder)) p(0);
  return { allowed: n, stop: R };
}
function tgr(e) {
  switch (e?.type) {
    case "rule":
      return !0;
    case "mode":
      return e.mode === "default" || e.mode === "acceptEdits" || e.mode === "bypassPermissions";
    case "subcommandResults": {
      let n = [...e.reasons.values()].filter(
        (o) =>
          o.behavior !== "allow" ||
          o.decisionReason?.type !== "other" ||
          o.decisionReason.reason !== $Ve,
      );
      return n.length > 0 && n.every((o) => o.behavior === "allow" && tgr(o.decisionReason));
    }
    default:
      return !1;
  }
}
export {
  ZGn,
  Vcl,
  tgr,
  CSs,
  HZe,
  ngr,
  qcl,
  Ycl,
  NZe,
  Xcl,
  ezn,
  Jcl,
  Qcl,
  ogr,
  RSs,
  rgr,
  Zcl,
  Ipn,
  sgr,
  igr,
};
