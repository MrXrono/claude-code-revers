// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Lg, Hg } from "/$bunfs/root/chunk-16659z4r.js";
import { TQ, Jo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { JR } from "/$bunfs/root/chunk-02075ryk.js";
import { tr, Gi, Eu } from "/$bunfs/root/chunk-w7t30t52.js";
import { Lxo } from "/$bunfs/root/chunk-1yj78s1r.js";
import { ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var hEs = "afkTimeoutOfferedAt",
  T = 1000,
  gEs = 3600000,
  kNi = 2 * gEs,
  BAo = new Set(["default", "acceptEdits", "plan", "auto"]),
  Twr = ["title", "questions"],
  P = [...Twr, "metadata"],
  vNi =
    "The app reported that nobody answered this question, but Claude Code did not accept the report, so the question has no answer. Ask again if you still need the answer.";
function ENi(o, e, n) {
  return (
    tr(o, e) !== null ||
    Gi(o, e) !== null ||
    Eu(o, e, n, "deny") !== null ||
    Eu(o, e, n, "ask") !== null
  );
}
function Awr(o, e, n, r, s, d = () => !0) {
  let l = n.updatedInput;
  if (!jAo(o, n) || !k(l)) return { kind: "none" };
  let p = k(e?.metadata) ? e.metadata[hEs] : void 0;
  if (e === void 0 || typeof p !== "number" || !(Math.abs(s - p) <= kNi))
    return { kind: "refused", reason: "not_offered" };
  let f = r();
  if (!BAo.has(f.mode)) return { kind: "refused", reason: "wrong_mode" };
  let { afkTimeoutMs: a, answers: c = {}, ...y } = l;
  if (
    typeof a !== "number" ||
    !Number.isInteger(a) ||
    a < T ||
    !k(c) ||
    Object.keys(c).length > 0 ||
    !Object.keys(y).every((i) => P.includes(i)) ||
    (n.updatedPermissions !== void 0 &&
      !(Array.isArray(n.updatedPermissions) && n.updatedPermissions.length === 0))
  )
    return { kind: "refused", reason: "not_bare" };
  let C = Math.min(a, gEs),
    u = { answers: {}, afkTimeoutMs: C };
  for (let i of Twr) if (Object.hasOwn(e, i)) u[i] = e[i];
  if (ENi(f, o, u)) return { kind: "refused", reason: "rule" };
  return d() ? { kind: "admitted", input: Lxo(u, C) } : { kind: "refused", reason: "switched_off" };
}
function jAo(o, e) {
  return (
    e.behavior === "allow" && TNi(o) && k(e.updatedInput) && Boolean(e.updatedInput.afkTimeoutMs)
  );
}
function j2n(o, e) {
  return (
    m("ask_user_question_no_answer_offer", o),
    {
      behavior: "deny",
      message: vNi,
      ...(e !== void 0 && { toolUseID: e }),
      decisionReason: {
        type: "other",
        reason: "Claude Code did not accept a report that nobody answered",
      },
      decideLocation: "ask-path",
    }
  );
}
function TNi(o) {
  return o.name === Jo && o.isMcp !== !0;
}
var w = "tengu_hazel_sluice";
function wNi() {
  return (Lg() || Hg()) && TQ(w) === "on";
}
function bNi(o, e, n) {
  if (e.mcpInfo === void 0 || n.length === 0 || !wNi()) return;
  let r = ba(e);
  if (
    !n.some(
      (s) =>
        s.type === "addRules" &&
        s.behavior === "allow" &&
        s.destination === "session" &&
        s.rules.some((d) => d.toolName === r && d.ruleContent === void 0),
    )
  )
    return;
  o.setSessionToolPermissionContext((s) =>
    s.alwaysAllowRules.session?.includes(r) !== !0 || s.connectorCardAllows?.has(r) === !0
      ? s
      : { ...s, connectorCardAllows: new Set([...(s.connectorCardAllows ?? []), r]) },
  );
}
function Byl(o) {
  let e = Ewr(o.toolPermissionContext);
  return e === o.toolPermissionContext ? o : { ...o, toolPermissionContext: e };
}
function Ewr(o, e) {
  let n = o.connectorCardAllows;
  if (n === void 0 || (e !== void 0 && !n.has(e))) return o;
  let r = new Set(e === void 0 ? [] : n);
  if (e !== void 0) r.delete(e);
  return { ...o, connectorCardAllows: r.size === 0 ? void 0 : r };
}
function mhn(o, e, n) {
  if (
    (n.setSessionToolPermissionContext((r) => Ewr(r, o.interrupt || e === void 0 ? void 0 : ba(e))),
    e?.cardAnswered?.(!1),
    o.interrupt)
  )
    t(`SDK permission prompt deny+interrupt: tool=${e?.name} messageChars=${o.message.length}`),
      JR(n.abortController).abort();
}
export { wNi, bNi, Byl, Ewr, mhn, hEs, gEs, kNi, BAo, Twr, vNi, ENi, Awr, jAo, j2n, TNi };
