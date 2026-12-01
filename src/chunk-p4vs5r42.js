// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { e9r, xa, xv, QO, Bvt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o0 } from "/$bunfs/root/chunk-dp4gr656.js";
import { Tn, Ef } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { KBt, ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Jt, ph, gY } from "/$bunfs/root/chunk-146dcaqz.js";
import { w$ } from "/$bunfs/root/chunk-t357ka0x.js";
import { sn, bze, qp, Eke, kwa, vwa, eVo, tVo } from "/$bunfs/root/chunk-xqza341a.js";
import { Lb, fD, _On, fS, Y, CB, Qqo } from "/$bunfs/root/chunk-t7bdwc06.js";
import {
  iT,
  rZt,
  sPn,
  ENe,
  hge,
  Jod,
  _ze,
  Qod,
  nwa,
  sZt,
  iPn,
  IFt,
  iPe,
  TNe,
  zO,
  gge,
  Y9,
  Aj,
} from "/$bunfs/root/chunk-6n4d71ge.js";
import { xy, Av, yUt, Fb, Pne, Xge } from "/$bunfs/root/chunk-51v8sggp.js";
import { qxn, rPe, V9 } from "/$bunfs/root/chunk-vwzz30b6.js";
import { wbt } from "/$bunfs/root/chunk-2h34ry6c.js";
import { ynd } from "/$bunfs/root/chunk-r3xes2v1.js";
import { Kxe, Meo, Ib, mce, k3, $eo, L6s, tit, eke } from "/$bunfs/root/chunk-k5jpeyey.js";
import { eit, ege } from "/$bunfs/root/chunk-b0hgkdw8.js";
import { htd, NKr, ZRn, FKr, $Kr, UKr } from "/$bunfs/root/chunk-qbpkgq6k.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
function Aeo(e, n) {
  let s = sn(e);
  return bze(s, n.toolUseId)
    ? Ceo(s)
    : {
        owned: void 0,
        public: void 0,
        outsideOrg: Y9(s) || v(),
        outsideAudience: void 0,
        invitedByOtherOrg: s?.external === !0,
      };
}
function Ceo(e) {
  let n = e?.external === !0,
    s = e?.outsideAudience;
  if (e === void 0 || e.probeFailed === !0)
    return {
      owned: void 0,
      public: void 0,
      outsideOrg: Y9(e) || v(),
      outsideAudience: void 0,
      invitedByOtherOrg: n,
    };
  let t = e.mode === "unknown" ? void 0 : e.mode === "public",
    r = Y9(e);
  if (e.role === void 0)
    return {
      owned: t === !0 ? !1 : void 0,
      public: t,
      outsideOrg: r,
      outsideAudience: s,
      invitedByOtherOrg: n,
    };
  return {
    owned: e.role === "unknown" ? void 0 : e.role === "owner",
    public: t,
    outsideOrg: r,
    outsideAudience: s,
    invitedByOtherOrg: n,
    ...((e.role === "owner" || e.role === "writer") && { canWrite: !0 }),
  };
}
function v() {
  return w$() ? void 0 : !1;
}
function g6s(e, n) {
  let { outsideCommentReads: s, outsideCommentsHanded: t } = le().shareStatus;
  return s.has(e) || (t.has(e) && !htd(n, e));
}
function Jst(e) {
  return (
    ((e.startedInSessionUsersTurn !== !1 && xv(e.agentId, e.agentContext) !== void 0) ||
      Fb(e.messages).ownWordsJoinedByPlugin === !0) &&
    !Av(e.messages) &&
    Lb(e)
  );
}
function vzo(e) {
  return (
    xv(e.agentId, e.agentContext) !== void 0 ||
    !Pne(e.messages, (n, s) => {
      let t =
        s.type === "attachment" && s.attachment.type === "queued_command" ? s.attachment : void 0;
      return (
        !(
          t?.verifiedSlackHumanTurn === !0 ||
          (s.type === "user" && s.verifiedSlackHumanTurn === !0)
        ) &&
        t?.commandMode !== "task-notification" &&
        (n === void 0 || yUt(n))
      );
    })
  );
}
function oD(e, n, s) {
  let t = Aeo(n.slug, s),
    r = rZt(),
    i = {
      operation: e,
      owned: t.owned,
      public: t.public,
      outsideOrg: t.outsideOrg,
      outsideAudience: r ? t.outsideAudience : t.outsideAudience === !0,
      ...(r && g6s(n.slug, s.toolUseId) && { outsideCommentRead: !0 }),
      invitedByOtherOrg: t.invitedByOtherOrg,
      networkOff: xeo(n),
      turnStartedByHuman: Av(s.messages),
      ...(t.canWrite === !0 && { canWrite: !0 }),
    };
  if (e !== "write" || !("agentContext" in s) || !Jst(s)) return i;
  let d = iT({ ...i, turnStartedByHuman: !0 });
  return sPn(d) && _ze(d, n.slug) ? i : { ...i, owedPersonsTurnQuestion: !0 };
}
function Y2r(e, n) {
  return iT({ ...oD("write", e, n), turnStartedByHuman: !0 }).ask;
}
function _() {
  return X("tengu_vellum_godwit", { safe: !0 });
}
function X2r(e, n) {
  let { reservedMints: s, mcpTriedMints: t } = le();
  if (!_() || (s.has(e) && !t.has(e))) return 0;
  let r = n !== void 0 && B(e, n);
  return kwa(r ? e : void 0);
}
function B(e, n) {
  let s = sn(e);
  return (
    bze(s, n.toolUseId) &&
    qp(s) &&
    s?.outsideWriter === !1 &&
    s.outsidersMayHaveWritten !== !0 &&
    s.markReads !== !0
  );
}
function Reo(e, n, s) {
  let t = eVo(e.slug, n, X2r(e.slug, s));
  return t !== void 0 && Y2r(e, s) && _() ? t : void 0;
}
function tNe(e, n) {
  return (vwa(e.slug) || X2r(e.slug, n) > 0) && _() && (!bze(sn(e.slug), n.toolUseId) || Y2r(e, n));
}
function P(e) {
  return eit(
    hn(
      e,
      L6s.filter((n) => n !== mce),
    ),
  );
}
function y6s(e, n, s) {
  if (e.toolUseId === void 0) return;
  let t = le().publishCommentCards,
    r = t.get(e.toolUseId) ?? new Map(),
    i = P(n);
  if (r.has(i)) return;
  if (s !== null) a("artifact_publish", "outward_comment_card");
  r.set(i, s === null ? null : { ...s, askedIn: TNe(), noClassifier: !Zst(e) }),
    t.set(e.toolUseId, r);
}
function Zma(e, n) {
  if (n.toolUseId === void 0) return !1;
  let s = le().publishCommentCards,
    t = s.get(n.toolUseId);
  s.delete(n.toolUseId);
  let r = t?.get(P(e));
  if (
    r != null &&
    r.askedIn === TNe() &&
    !xa(n.agentContext) &&
    !CB(n) &&
    !fS(n) &&
    !eke(n) &&
    (tit(n) || (r.noClassifier && !Zst(n)))
  )
    tVo(r.slug, r.seq, r.sources);
  return [...(t?.values() ?? [])].some((i) => i !== null && !i.showsCreateNotice);
}
var K = new Set(["scheduled", "retry", "catch_up", "manual"]);
function T(e) {
  return (
    e?.kind === "task-notification" &&
    e.subkind === "scheduled-trigger" &&
    e.fireReason !== void 0 &&
    K.has(e.fireReason)
  );
}
function Qst(e) {
  if (Zst(e)) return !1;
  if (!T(Fb(e.messages).decider?.origin)) return !1;
  let n = le();
  if (!n.routineRunTainted && !Pne(e.messages, (s, t) => xy(t) || T(s))) {
    if (Qqo(e)) return !1;
    n.routineRunTainted = !0;
  }
  return !n.routineRunTainted;
}
function NRn() {
  if (Bvt() !== void 0) return !1;
  if (Tn()) return rPe() && x() && e9r();
  return !Ef() && zO() && ve() === "firstParty" && QO() === "env";
}
function F() {
  return qxn("POST", "/api/frame/deploy/direct");
}
function N(e) {
  return le().frameRelay.servedUntil.get(e) ?? 0;
}
function x() {
  let e = F();
  if (e === null || V9(e)) return !1;
  let n = le().routineRelayNotCarried;
  return n === null || N(e) > n.servedUntil;
}
function eha() {
  let e = F();
  le().routineRelayNotCarried = { servedUntil: e === null ? 0 : N(e) };
}
function Zst(e) {
  let { mode: n, modeBeforeRewrite: s } = Y(e);
  return ro(n) || (s !== void 0 && ro(s));
}
function ZJt(e, n) {
  if (Zst(e)) return !1;
  let { messages: s } = e,
    t = Fb(s).decider;
  if (t === null || s[t.index]?.type !== "user" || t.origin?.kind !== "task-notification")
    return !1;
  let r = t.index;
  for (; r > 0; r--) {
    let d = s[r - 1];
    if (
      d == null ||
      d.type === "assistant" ||
      (d.type === "user" && !Xge(d) && d.origin?.kind !== "task-notification")
    )
      break;
  }
  let i = s.slice(r);
  return (
    Pne(
      i,
      (d, u) =>
        u.type === "user" &&
        d?.kind === "task-notification" &&
        d.subkind === void 0 &&
        NKr(u.uuid) === n,
    ) && j(i, n)
  );
}
function j(e, n) {
  let s = e[0] === void 0 ? NaN : Date.parse(e[0].timestamp),
    t = UKr();
  if (t !== void 0 && !(Number.isFinite(s) && t < s)) return !1;
  if ($Kr(n, s)) return !1;
  let r = new Set();
  for (let i of e) {
    if (i?.type !== "assistant" || !Array.isArray(i.message.content)) continue;
    for (let d of i.message.content)
      if (d.type === "tool_use" && q(d.name, d.input)) {
        let u = FKr(d.id);
        if (u?.ownWordsOnly !== !0 || u.slug !== n) return !1;
        r.add(d.id);
      }
  }
  if (r.size === 0) return !1;
  return (
    !ZRn() ||
    !KBt(
      e.filter(
        (i) =>
          i.type !== "user" ||
          !Array.isArray(i.message.content) ||
          !i.message.content.every((d) => d.type === "tool_result" && r.has(d.tool_use_id)),
      ),
    )
  );
}
function q(e, n) {
  let s = e === ph ? wbt("comments", n) : e === Jt ? n : void 0;
  return typeof s === "object" && s !== null && "action" in s && s.action === "comments";
}
var jNt = !0;
function Qte(e, n) {
  return (e.ask && e.basis === "unattended") || (jNt && Y(n).mode === "plan");
}
var _6s = !0;
function Ise(e) {
  return _6s && Y(e).mode === "plan";
}
function WNt(e, n, s, t, r = () => iT(oD("read", n, e))) {
  return !s && t && !Ise(e) ? r() : null;
}
function E(e) {
  return zO() && fS(e);
}
function YYe(e, n, s) {
  let t = E(e) && !Av(e.messages);
  if (!t && !fD(e)) return null;
  let r = s.endsWith(".") ? s : `${s}.`;
  return {
    behavior: "deny",
    message: `${n}. This needs a yes to: ${r} ${t ? "No one can answer that prompt in this Cowork session, and this turn was not started by the user's own message \u2014 tell the user in chat; do not retry it on this turn." : "No one can answer that prompt from plan mode in this session \u2014 keep planning in the plan file and raise it with the user in chat; do not retry while plan mode is on."}`,
    decisionReason: {
      type: "safetyCheck",
      reason: t
        ? "Artifact call with a new-comments notice pending, on a turn the user's own message did not start, in a Cowork session that has no one to answer its prompt"
        : "Notification-triggered artifact call in plan mode has no one to answer its prompt",
      classifierApprovable: !1,
    },
  };
}
function Qwt(e, n, s) {
  if (!S6s(e, s)) return null;
  return {
    behavior: "deny",
    message: `${n}. Reading content of an artifact the user does not own, or whose ownership couldn't be confirmed, needs a person's yes, and no one can answer the prompt in this session \u2014 tell the user in chat instead of retrying.`,
    decisionReason: {
      type: "safetyCheck",
      reason:
        "Reading content of an artifact that is not confirmed to be the user's own requires a live human consent surface in this session",
      classifierApprovable: !1,
    },
  };
}
function S6s(e, n) {
  return fS(e) && (zO() || n);
}
function xeo(e) {
  return ynd(e?.env);
}
var D = "this artifact",
  H =
    "no one was asked first \u2014 nothing was returned; retry the same action so the user is asked",
  G =
    "no one can be asked about it in this session \u2014 nothing was returned; do not retry it here",
  z =
    "a PermissionRequest hook answered the permission prompt in the user's place; only the user's own approval allows this read \u2014 nothing was returned; do not retry it here, and tell the user their hook answered for them (to approve it themselves they would narrow the hook so it no longer answers this prompt)";
function FRn(e, n, s, t) {
  if (ee(n, s)) return !0;
  if (
    iPe(_On(n), t === "page" ? "artifactReadConsentSlugs" : "artifactAssetReadHumanConsentSlugs", s)
  )
    return !0;
  if (fS(n) || eke(n)) return !1;
  return Meo(e, n) || (!ro(Y(n).mode) && !J(e) && Kxe(e, n));
}
function M(e) {
  let n = e.toolUseId === void 0 ? void 0 : e.toolDecisions?.get(e.toolUseId);
  return n?.source === "hook" && n.decision !== "reject";
}
function Peo(e, n = !1, s) {
  let t = M(e),
    r = n ? !Lb(e) || (fS(e) && !ro(Y(e).mode)) : fS(e);
  if (!n)
    return `this turned out to be a public artifact from outside your organization, and ${r ? G : t ? z : H}`;
  let i = s === void 0 ? "nothing was copied" : "nothing was published",
    d =
      s === void 0
        ? "Retry the same action so that question is asked."
        : s.retryUrl !== void 0
          ? `Retry publishing with url: ${y(s.retryUrl)} so that question is asked.`
          : "Retry the same publish so that question is asked.";
  return r
    ? `the source artifact belongs to another organization and nobody can be asked about copying from it in this session, so ${i}. Don't retry it here.`
    : `the source artifact belongs to another organization and nobody was asked whether to copy from another organization's artifact, so ${i}. ${d}`;
}
function J2r(e, n, s) {
  return Aj(sn(n)) && (s || w6s(e, n));
}
function w6s(e, n) {
  return nwa(n) || iPe(_On(e), "artifactOutsideOrgConsentSlugs", n);
}
function J(e) {
  let n = Reflect.get(e, k3);
  return typeof n === "object" && n !== null && Reflect.get(n, "classifier") === !0;
}
var Q2r = "This artifact was created outside your organization.";
function b6s(e, n) {
  let s = gY(n),
    t = s ? `"${s}"` : D,
    r = s ? `"${s}"` : "This artifact";
  switch (e) {
    case "someone_else":
      return `${r} was made by someone else.`;
    case "outside_org":
      return `${r} was created outside your organization.`;
    case "maybe_someone_else":
      return `Someone else may have made ${t}.`;
    case "others_may_have_written":
      return `Other people may have written parts of ${t}.`;
    case "unknown":
      return `Claude couldn't check who made ${t}.`;
    case "cowritten":
      return `Other people can edit ${t}.`;
    case "from_type":
      return `${r} was made from someone else's artifact type.`;
  }
}
function Z2r(e, n, s) {
  return `${b6s(e, n)} Let Claude read it${s ? ` and ${s}` : ""}?`;
}
function tha(e) {
  return `Approving covers its files${e ? ", and copying them into other artifacts," : ""} for the rest of the conversation.`;
}
function k6s(e, n, s) {
  let t = Q(e, n, s);
  if (e.remember !== "artifact") return t;
  let r = gge() ? "task" : "conversation";
  return t.replace(/\?$/, ` for the rest of this ${r}?`);
}
function A(e) {
  return (
    e.class === "public_change" &&
    e.basis !== "unattended" &&
    e.about !== "someone_else" &&
    e.about !== "outside_audience" &&
    e.missing !== "public" &&
    e.missing !== "outsideAudience"
  );
}
function Q(e, n, s) {
  let t = gY(n),
    r = t ? `"${t}"` : D,
    i = t ? `"${t}"` : "This artifact";
  switch (e.class) {
    case "delete":
      return `Permanently delete ${t || s === void 0 ? r : s}?`;
    case "public_change":
      if (A(e)) return `${i} is public. Allow Claude to change it?`;
      if (e.basis === "unattended") return `Allow Claude to change ${r}?`;
      if (e.about === "outside_audience")
        return `${i} can be seen outside your organization. Allow Claude to change it?`;
      if (e.about === "someone_else")
        return e.missing === "owned"
          ? `Claude couldn't check who made ${r}. Allow Claude to change it?`
          : `${i} was made by someone else. Allow Claude to change it?`;
      return `Claude couldn't check who can see ${r}. Allow Claude to change it?`;
    case "access_change":
      return `Allow Claude to change who can open or comment on ${r}?`;
    case "standing_job":
      return `Allow Claude to keep replying to comments on ${r}?`;
    case "foreign_read":
      return Z2r(e.missing === "owned" ? "unknown" : "someone_else", n);
  }
}
function V(e) {
  return e.about === "outside_org" ? Q2r : void 0;
}
function w3(e) {
  return eQt(e.input, e.context, [e]);
}
function eQt(e, n, s) {
  if (n.toolUseId !== void 0)
    le().askClassPending.delete(n.toolUseId), le().askClassCards.delete(n.toolUseId);
  let t = [];
  for (let o of s)
    if (!o.ruling.ask) {
      if (o.ruling.foreignRead) Oeo(o.action, o.slug, o.ownerAccountId, o.ruling.attested);
    } else if (
      o.ruling.remember !== "artifact" ||
      !(o.consentHeld ?? _ze(o.ruling, o.slug, o.userOnly === !0)) ||
      o.heldYesDoesNotCover === !0
    )
      t.push({ ...o, ruling: o.ruling });
  if (t.length === 0) return { behavior: "allow", updatedInput: { ...e, [Ib]: !1 } };
  let r = (o) => o.ruling.answeredBy === "person" || o.userOnly === !0;
  t.sort((o, C) => Number(r(C)) - Number(r(o)));
  let i = t.some(r),
    d = t.map((o) => ({
      display: o.display,
      question: k6s(o.ruling, o.display.title, o.display.url),
      note: V(o.ruling),
      linked:
        o.ruling.class === "foreign_read" ||
        o.ruling.about === "someone_else" ||
        o.ruling.missing === "owned",
      reach: o.note,
    })),
    u = d.flatMap((o) => (o.reach === void 0 ? [o.question] : [o.question, o.reach])).join(" "),
    c = t.some((o) => gY(o.display.title) !== "" && Eke(sn(o.slug))) ? o0 : "";
  if (i ? fS(n) : fD(n) || (t.some((o) => o.ruling.class === "foreign_read") && E(n)))
    return {
      behavior: "deny",
      message: `${c}Nothing was done. This needs a yes to: ${d.map((o) => o.question).join(" ")} No one can answer in this session.`,
      decisionReason: {
        type: "safetyCheck",
        reason: `Artifact ${t.map((o) => o.ruling.class).join(", ")} ask has no one to answer it`,
        classifierApprovable: !1,
      },
    };
  let w = Lb(n),
    W = TNe(),
    k = t.map((o) => ({
      class: o.ruling.class,
      remember: o.ruling.remember,
      ...(o.ruling.endpoint && { endpoint: !0 }),
      slug: o.slug,
      url: o.display.url,
      ...(o.display.title !== void 0 && { title: o.display.title }),
      reachable: w,
      askedIn: W,
    }));
  sZt(
    n,
    t
      .filter((o) => "about" in o.ruling && o.ruling.about === "outside_org" && !o.ruling.endpoint)
      .map((o) => o.slug),
    w,
  );
  let R = k.length === 1 ? k[0] : k;
  if (n.toolUseId !== void 0) {
    let o = t.map((h, f) => `${h.slug} ${ENe(h.ruling)} ${d[f]?.question}`).join(" "),
      C = le().askClassFirstWords,
      I = (C.get(n.toolUseId) ?? o) === o;
    if (
      (C.set(n.toolUseId, I ? o : ""),
      ege(
        le().askClassPending,
        n.toolUseId,
        k.map((h, f) => {
          let b = {
              ...h,
              ...(!I && { remember: "this_call" }),
              ...(h.class === "public_change" && rZt() && { onlyAPersonsYesLasts: !0 }),
            },
            g = t[f]?.ruling;
          return g?.about === "outside_audience"
            ? { ...b, about: "outside_audience", consentKey: ENe(g) }
            : g?.missing === "outsideAudience"
              ? { ...b, missing: "outsideAudience", consentKey: ENe(g) }
              : g?.about === "someone_else"
                ? { ...b, consentKey: ENe(g) }
                : b;
        }),
      ),
      i)
    )
      ege(le().askClassPersonAsked, n.toolUseId, !0);
    else le().askClassPersonAsked.delete(n.toolUseId);
    if (ro(Y(n).mode)) le().askClassNoClassifier.delete(n.toolUseId);
    else ege(le().askClassNoClassifier, n.toolUseId, !0);
    let U = eit(R);
    if (U !== void 0) {
      let h = d.flatMap(({ display: f, question: b, note: g, linked: L, reach: S }) => [
        b,
        ...(g === void 0 ? [] : [g]),
        ...(b.includes(f.url) || (!L && gY(f.title)) ? [] : [f.url]),
        ...(S === void 0 ? [] : [S]),
      ]);
      ege(le().askClassCards, n.toolUseId, {
        stamp: U,
        parts: h,
        saysPublic: t.some((f) => A(f.ruling)),
        reason: u,
      });
    }
  }
  let O = i
    ? void 0
    : t.some((o) => o.ruling.about === "outside_audience")
      ? "outside_audience"
      : t.some((o) => A(o.ruling))
        ? "public"
        : void 0;
  return {
    behavior: "ask",
    message: `${c}${u}`,
    updatedInput: { ...e, [Ib]: !1, [$eo]: R },
    ...(t.some((o) => o.ruling.class === "delete" || o.ruling.class === "access_change") && {
      defaultToNo: !0,
    }),
    ...(t.some((o) => o.ruling.class === "access_change") && { personOnly: !0 }),
    suppressAlwaysAllowRule: !0,
    localDisplayOnly: !0,
    decisionReason: {
      type: "safetyCheck",
      reason: u,
      classifierApprovable: !i,
      ...(O !== void 0 && { denialNote: O }),
    },
  };
}
function Ezo(e) {
  if (e.toolUseId === void 0) return;
  let n = le(),
    s = n.askClassPending,
    t = s.get(e.toolUseId) ?? [];
  s.delete(e.toolUseId);
  let r = n.askClassPersonAsked.get(e.toolUseId);
  n.askClassPersonAsked.delete(e.toolUseId);
  let i = n.askClassNoClassifier.get(e.toolUseId);
  n.askClassNoClassifier.delete(e.toolUseId), n.askClassFirstWords.delete(e.toolUseId);
  let d = tit(e),
    u = !fS(e) && !eke(e) && (d || r === !0 || (i === !0 && !ro(Y(e).mode)));
  if (t[0]?.reachable !== !0 || t[0].askedIn !== TNe() || !Lb(e)) return;
  if ((ege(n.askClassTaken, e.toolUseId, t), u)) ege(n.askClassTakenByPerson, e.toolUseId, !0);
  if (xa(e.agentContext) || CB(e)) return;
  if (!u && xv(e.agentId, e.agentContext) !== void 0) return;
  for (let c of t)
    if (c.remember === "artifact" && (d || !c.endpoint) && (!c.onlyAPersonsYesLasts || u)) {
      if ((Jod(ENe(c), c.slug, u), !c.endpoint && iPn(e, c.slug) && (u || (r !== !0 && !M(e)))))
        Qod(c.slug);
    }
}
function nha(e, n, s) {
  return Z(e, n, s);
}
function Z(e, n, s) {
  let t = e.toolUseId === void 0 ? void 0 : le().askClassTaken.get(e.toolUseId);
  return (
    t !== void 0 &&
    t.some((r) => ENe(r) === n && r.slug === s && r.remember === "artifact") &&
    hge(n, s)
  );
}
function ee(e, n) {
  let s = le();
  return (
    (e.toolUseId !== void 0 &&
      s.askClassTakenByPerson.get(e.toolUseId) === !0 &&
      (s.askClassTaken.get(e.toolUseId)?.some((r) => ENe(r) === "foreign_read" && r.slug === n) ??
        !1)) ||
    tit(e) ||
    IFt("foreign_read", n)
  );
}
function oqd(e, n, s) {
  if (e.toolUseId === void 0) return;
  let t = le();
  ege(t.askClassPending, e.toolUseId, [
    {
      class: "foreign_read",
      remember: "this_call",
      slug: n,
      url: s,
      reachable: Lb(e),
      askedIn: TNe(),
    },
  ]),
    ege(t.askClassPersonAsked, e.toolUseId, !0),
    t.askClassFirstWords.set(e.toolUseId, "");
}
function Tzo(e, n) {
  l("tengu_artifact_routine_write_unasked", { db_op: p(e), artifact_id: Ce(n) });
}
function oha(e, n) {
  l("tengu_artifact_comment_write_unasked", { db_op: p(e), artifact_id: Ce(n) });
}
function rha(e) {
  l("tengu_artifact_comment_publish_unasked", { artifact_id: Ce(e) });
}
function sha(e) {
  le().commentRepublishedPaths.add(e);
}
function v6s(e) {
  le().routineRepublishedPaths.add(e);
}
function Azo(e) {
  if (e === void 0) return;
  let n = le();
  n.askClassPending.delete(e),
    n.askClassCards.delete(e),
    n.askClassPersonAsked.delete(e),
    n.askClassNoClassifier.delete(e),
    n.askNamedOtherOrg.delete(e);
}
function iha(e) {
  l("tengu_artifact_routine_publish_unasked", { artifact_id: Ce(e) });
}
function E6s() {
  return X("tengu_proud_honey", { safe: !1 });
}
function aha(e, n) {
  let s = p(n ?? "absent");
  if (
    (l("tengu_artifact_quiet_caps_publish_unasked", { artifact_id: Ce(e), mode: s }),
    n === "owner" || n === "empty")
  )
    return;
  m("artifact_publish", "quiet_caps_publish_not_owner_only", { mode: s }),
    (le().quietCapsCardKept = !0);
}
function Zwt(e, n, s) {
  let t = p(n ?? "absent");
  if (
    (l("tengu_artifact_routine_first_publish_unasked", {
      ...(e !== void 0 && { artifact_id: Ce(e) }),
      mode: t,
      ...(s?.fromType && { from_type: !0 }),
    }),
    n === "owner" || n === "refused_before_send")
  )
    return;
  if (n !== "stranded" && n !== "refused_shape" && n !== "unknown_outcome")
    m("artifact_publish", "routine_first_publish_not_owner_only", {
      mode: t,
      ...(s?.fromType && { from_type: !0 }),
    });
  le().routineRunTainted = !0;
}
function Oeo(e, n, s, t) {
  l("tengu_artifact_foreign_read_unasked", {
    action: p(e),
    artifact_id: Ce(n),
    ...(s !== void 0 && { owner_account_id: Ce(s) }),
    ...(t && { attested: !0 }),
  });
}
export {
  Aeo,
  Ceo,
  g6s,
  Jst,
  vzo,
  oD,
  Y2r,
  X2r,
  Reo,
  tNe,
  y6s,
  Zma,
  Qst,
  NRn,
  eha,
  Zst,
  ZJt,
  jNt,
  Qte,
  _6s,
  Ise,
  WNt,
  YYe,
  Qwt,
  S6s,
  xeo,
  FRn,
  Peo,
  J2r,
  w6s,
  Q2r,
  b6s,
  Z2r,
  tha,
  k6s,
  w3,
  eQt,
  Ezo,
  nha,
  oqd,
  Tzo,
  oha,
  rha,
  sha,
  v6s,
  Azo,
  iha,
  E6s,
  aha,
  Zwt,
  Oeo,
};
