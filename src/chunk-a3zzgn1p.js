// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { DV } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { pKe, TLn } from "/$bunfs/root/chunk-nj56fbjs.js";
import { ic, U3r, j3r, W3r, z3r, K3r, Hro, Nro } from "/$bunfs/root/chunk-e94tej22.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { createHash as x } from "crypto";
var c = se(new Map(), (e) => e.clear());
function qQt(e) {
  let n = c.get(e.sender),
    t =
      n?.recipient === e.recipient
        ? { ...(n.isReplaceable === void 0 && n), ...e, flagged: e.flagged || n.flagged }
        : { ...e };
  return (c.set(e.sender, t), t);
}
function znd(e) {
  let n = c.get(e);
  if (n !== void 0) (n.laterReportRefused = !0), (n.refusedThisPass = !0);
}
function Knd(e, n) {
  let t = c.get(e);
  if (t !== void 0) (t.ranAgain = { canMessage: n }), (t.refusedThisPass = !1);
}
function fSa(e, n) {
  let t = pKo(e, n);
  if (t !== void 0) t.askedSince = !0;
}
function pKo(e, n) {
  let t = c.get(e);
  return t?.recipient === n ? t : void 0;
}
function B3s(e, n) {
  let t = pKo(e, n);
  return t !== void 0 && t.isReplaceable === void 0;
}
function Vnd(e) {
  let n = c.get(e);
  if (n?.consumed !== void 0) n.isReplaceable = !0;
}
function mKo(e) {
  return c.has(e);
}
function kFt(e) {
  return c.get(e);
}
function c8e(e) {
  c.delete(e);
}
var l = se(new Map(), (e) => e.clear());
function qnd(e, n, t) {
  l.set(e, {
    contract: n,
    ...(!n && t !== void 0 && { miss: t }),
    flagged: l.get(e)?.flagged === !0,
  });
}
function mke(e) {
  l.set(e, { ...l.get(e), flagged: !0 }), yNe(e);
}
var b = se(new Set(), (e) => e.clear());
function $to(e, n) {
  if (!pe()) return;
  if (n.warning !== null || (n.judged && n.unfinished)) b.add(e);
}
function pSa(e) {
  return b.has(e);
}
function hKo(e) {
  return l.get(e)?.flagged === !0;
}
var p = se(new Map(), (e) => e.clear());
function yNe(e) {
  return (
    p.set(e, (p.get(e) ?? 0) + 1),
    () => {
      p.set(e, (p.get(e) ?? 1) - 1);
    }
  );
}
function ZVr(e) {
  return (p.get(e) ?? 0) > 0;
}
function _Ne(e) {
  return l.get(e)?.contract;
}
var m = se(new Map(), (e) => e.clear());
function Ynd(e, n) {
  m.set(e, n);
}
function Xnd(e) {
  return m.get(e);
}
function eqr(e) {
  let n = l.get(e);
  return n?.contract === !0 ? "armed" : n?.miss;
}
function Uxn() {
  if (s.CLAUDE_CODE_DISABLE_SUBAGENT_HANDBACK) return !1;
  let e = Nr.CLAUDE_CODE_SENDMESSAGE_HANDBACK;
  if (e !== void 0) return e;
  return S("tengu_lively_waffle", !0);
}
function gKo(e) {
  return e.mode === "auto" && !s.CLAUDE_CODE_EVAL_CONFINED && Uxn();
}
var k = `Your final report is delivered through ${ic}`;
function Jnd(e) {
  return (
    `${k}: when your work is complete, call ${ic}({message: <your full report>}). The call ends your run, so make it your last step. Only a ${ic} call reaches your caller as your result; plain text you write at the end is not delivered.` +
    (e ? ` Do not also send the report with ${vn}: your caller would get it twice.` : "")
  );
}
var _ = `${ic} is not available in this run`;
function Qnd() {
  return `${_}: an earlier instruction to report through it no longer applies. Write your final report as plain text; it will be delivered.`;
}
var Znd = 3,
  A = `<system-reminder>
${k}`;
function f(e, n) {
  return (
    e.type === "user" &&
    e.isMeta === !0 &&
    typeof e.message.content === "string" &&
    e.message.content.startsWith(n)
  );
}
function eod(e) {
  for (let n = e.length - 1; n >= 0; n--) {
    let t = e[n];
    if (
      f(
        t,
        `<system-reminder>
${U3r}`,
      )
    )
      return "script";
    if (f(t, A)) return "reminder";
    if (
      f(
        t,
        `<system-reminder>
${_}`,
      )
    )
      return "countermand";
  }
  return;
}
function tod(e) {
  return c4(e)?.handbackContract;
}
function c4(e) {
  return e?.type === "local_agent" ? e : void 0;
}
function nod({ contract: e, registered: n, callerInbox: t, resumerInbox: d, inboxReadable: r }) {
  let o =
    n.recipient !== void 0 && r(n.recipient) ? n.recipient : n.recipient === void 0 && r(t) ? t : d;
  return {
    handbackContract: e ? !0 : void 0,
    handbackRecipient: e ? o : n.recipient,
    handbackBounces: 0,
  };
}
function mze(e, n) {
  let t = c4(e);
  if (t?.handbackContract !== !0) return;
  let { handbackRecipient: d } = t;
  if (d === void 0) return;
  let r = pKo(n, d);
  if (r === void 0) return [];
  return r.consumed === void 0 ? [{ ...r, report: t.handbackReport }] : [r];
}
function ood(e, n) {
  let t = DV(n);
  return e
    ? `This agent's report was delivered to you as a message from "${t}" (its ${ic} call), under a SECURITY WARNING from auto mode \u2014 the warning above the report says why. Read it there; it is not repeated here.
`
    : `This agent's report was delivered to you as a message from "${t}" (its ${ic} call). Read it there; it is not repeated here.
`;
}
function rod(e) {
  return `${z3r}${e ? K3r : ""}
`;
}
function sod(e) {
  return `${Hro}${e === void 0 ? "" : Nro[e]}
`;
}
var tqr = `This agent has not reported yet: it is waiting on its own background work and will deliver its report through ${ic} when that finishes.
`;
function iod(e) {
  return `${j3r} Its unsent text is not shown.${e ? W3r : ""}
`;
}
function hke() {
  let e = Nr.CLAUDE_CODE_HANDBACK_PROVENANCE;
  if (e !== void 0) return e;
  return S("tengu_melodic_wolf", !0);
}
function SNe(e) {
  let n = x("sha256");
  n.update(String(e.length));
  for (let t of e) n.update(":" + t.text.length + ":"), n.update(t.text);
  return n.digest("hex").slice(0, 16);
}
function Bxn(e, n, t, d) {
  let r = e.length,
    o = n ?? 0,
    i = t ?? 0;
  if (
    !(
      Number.isInteger(o) &&
      Number.isInteger(i) &&
      o >= 0 &&
      i >= 0 &&
      o + i <= r &&
      (o + i === 0 || (d !== void 0 && d === SNe(e)))
    )
  ) {
    if (o + i !== 0) a("melodic_wolf", "sections_degraded", { hashMismatch: d !== SNe(e) });
    return { notes: [], body: e.slice(), tail: [] };
  }
  return { notes: e.slice(0, o), body: e.slice(o, r - i), tail: e.slice(r - i) };
}
function nqr(e, n, t, d) {
  let { notes: r, body: o, tail: i } = Bxn(e, n, t, d);
  if (o.length === 0 && r.length + i.length > 0 && Uxn())
    return [
      {
        type: "text",
        text: [...r, ...i]
          .map((u) => pKe(u.text))
          .join(`
`),
      },
    ];
  let g =
    o
      .map((u) => u.text)
      .join(`
`) || "(no text output)";
  return [
    {
      type: "text",
      text: [...r.map((u) => pKe(u.text)), ...i.map((u) => pKe(u.text)), TLn(g)].join(`
`),
    },
  ];
}
export {
  qQt,
  znd,
  Knd,
  fSa,
  pKo,
  B3s,
  Vnd,
  mKo,
  kFt,
  c8e,
  qnd,
  mke,
  $to,
  pSa,
  hKo,
  yNe,
  ZVr,
  _Ne,
  Ynd,
  Xnd,
  eqr,
  Uxn,
  gKo,
  Jnd,
  Qnd,
  Znd,
  eod,
  tod,
  c4,
  nod,
  mze,
  ood,
  rod,
  sod,
  tqr,
  iod,
  hke,
  SNe,
  Bxn,
  nqr,
};
