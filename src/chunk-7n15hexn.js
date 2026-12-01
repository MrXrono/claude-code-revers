// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, dX, T, M, x, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ufn, yEi, Ztl } from "/$bunfs/root/chunk-96n6yyae.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Mxd } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Na } from "/$bunfs/root/chunk-51v8sggp.js";
import { mg } from "/$bunfs/root/chunk-71f4rng9.js";
import { mi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { lPt } from "/$bunfs/root/chunk-06cfg9zv.js";
import { cu, vat } from "/$bunfs/root/chunk-g094wmcq.js";
import { unlinkSync as D } from "fs";
import { join as v } from "path";
var Q = "adopt.json.queued-prompts",
  k = 33554432,
  F = 256,
  B = 3600000;
function hBn() {
  return S("tengu_left_arrow_carries_queued", !0);
}
var H = f(() =>
    u({
      id: T().int(),
      type: j(["text", "image"]),
      content: o(),
      mediaType: o().optional(),
      filename: o().optional(),
      dimensions: u({
        originalWidth: T().optional(),
        originalHeight: T().optional(),
        displayWidth: T().optional(),
        displayHeight: T().optional(),
      }).optional(),
      unavailable: x(!0).optional(),
      inline: x(!0).optional(),
      slashNameOnly: x(!0).optional(),
    }),
  ),
  W = f(() =>
    u({
      value: o(),
      uuid: dX().optional(),
      pastes: u({
        preExpansionValue: o().optional(),
        pastedContents: Te(o(), H()),
        pasteTagged: x(!0).optional(),
      }).optional(),
      inputSource: j(["typed", "queued", "suggestion_accepted"]).optional(),
      suppressWorkflowKeyword: M().optional(),
      wait: x(!0).optional(),
      sentAtMs: T().optional(),
      perhapsDelivered: x(!0).optional(),
    }),
  ),
  O = f(() => u({ writtenAtMs: T(), prompts: I(W()).max(F) }));
function tyo(e) {
  return (
    cu(e) &&
    (e.mode === "prompt" || e.mode === "bash") &&
    Na(e.origin) &&
    e.verifiedSlackHumanTurn !== !0 &&
    e.isMeta !== !0 &&
    e.passive !== !0
  );
}
var N = new Set([
  "value",
  "uuid",
  "preExpansionValue",
  "pastedContents",
  "pasteTagged",
  "inputSource",
  "suppressWorkflowKeyword",
  "wait",
  "agentId",
  "mode",
  "priority",
  "raisedFrom",
  "origin",
  "skipSlashCommands",
  "timestamp",
  "sentAtMs",
  "submittedAtMs",
  "composerEnter",
  "historyEntry",
  "promptSubmitted",
  "ideSelection",
  "deliveryId",
  "attachmentSourceUuid",
]);
function b(e) {
  return (
    e.mode === "prompt" &&
    typeof e.value === "string" &&
    e.priority !== "later" &&
    !e.ideSelection?.text &&
    e.promptSubmitted?.stopped === void 0 &&
    !(mg(e.value) && !e.skipSlashCommands) &&
    Object.entries(e).every(([n, a]) => a === void 0 || N.has(n))
  );
}
function A(e, n) {
  let { promptSubmitted: a } = e,
    r = a !== void 0 && a.text !== e.value,
    d = Object.entries(e.pastedContents ?? {}).filter(([, m]) => !r || m.type === "image");
  return {
    value: r ? a.text : e.value,
    uuid: e.uuid,
    pastes:
      d.length > 0
        ? {
            preExpansionValue: r ? void 0 : e.preExpansionValue,
            pastedContents: Object.fromEntries(d),
            pasteTagged: r ? void 0 : e.pasteTagged,
          }
        : void 0,
    inputSource: e.inputSource,
    suppressWorkflowKeyword: e.suppressWorkflowKeyword,
    wait: e.wait,
    sentAtMs: vat([e]),
    perhapsDelivered: n,
  };
}
function V(e, n) {
  let a = O().safeParse({
    writtenAtMs: Date.now(),
    prompts: [...e.map((d) => A(d, !0)), ...n.map((d) => A(d))],
  });
  if (!a.success) return null;
  let r = y(a.data);
  return Buffer.byteLength(r) > k ? null : r;
}
function V7a(e, n = []) {
  let a = e.getCommandQueue().filter(tyo),
    r = (i) => i.uuid !== void 0 && e.isFoldInFlight(i.uuid),
    d = a.filter((i) => r(i) && b(i)),
    m = a.filter((i) => !r(i)),
    c = m.filter(b),
    C = new Set([...d, ...c].map((i) => i.uuid)),
    g = n.filter((i) => i.uuid === void 0 || !C.has(i.uuid)),
    _ = g.length + d.length + c.length > 0 ? V([...g, ...d], c) : "";
  return _ === null
    ? { leftEarlier: [], beingRead: [], carriable: [], stranded: m, fileContents: "" }
    : {
        leftEarlier: g,
        beingRead: d,
        carriable: c,
        stranded: m.filter((i) => !b(i)),
        fileContents: _,
      };
}
function q7a(e, n) {
  return (Ztl(e, n), lPt(v(e, Q), n));
}
function g_i(e) {
  return `Cannot open agents \u2014 ${e} queued ${P(e, "message")} can't move to the background. Press \u2190 again once Claude has read ${e === 1 ? "it" : "them"}.`;
}
function Y7a(e) {
  let n = /^Cannot open agents \u2014 (\d+) /.exec(e)?.[1];
  return n !== void 0 && e === g_i(Number(n));
}
var w = { take: () => [] };
async function X7a(e, n, a) {
  let r = s.CLAUDE_BG_CARRIED_PROMPTS_SHA256;
  if ((s.unset(ufn), !e || !hBn())) return w;
  let d = v(e, Q);
  try {
    let m = await kp(d, k);
    if (m === null) return w;
    let c = O().parse(te(m)),
      C = c.prompts.some((h) => h.perhapsDelivered) ? K(c.prompts, n) : c.prompts,
      g = await mi(e, a),
      _ =
        g !== null &&
        (g.cliVersion !== void 0 ||
          (g.resumeSessionId !== void 0 && g.resumeSessionId !== g.sessionId)),
      i = g === null,
      R = r === void 0 ? "unbound" : r === yEi(m) ? "bound" : "altered";
    return {
      take: () => {
        try {
          Mxd(d, d, D);
        } catch (E) {
          if (!q(E)) t(`[carried-prompts] not deleted, not sent: ${E}`, { level: "warn" });
          return [];
        }
        let h = Date.now() - c.writtenAtMs,
          z =
            R !== "bound"
              ? R
              : i
                ? "no_row"
                : _
                  ? "job_has_run"
                  : h > B
                    ? "too_old"
                    : h < -60000
                      ? "future_dated"
                      : "sent";
        return (
          l("tengu_carried_prompts_taken", {
            count: C.length,
            already_delivered: c.prompts.length - C.length,
            outcome: p(z),
            age_ms: h,
          }),
          z === "sent" ? C.map(L) : []
        );
      },
    };
  } catch (m) {
    return (
      t(`[carried-prompts] file unreadable, ignored: ${m}`, { level: "warn" }),
      l("tengu_carried_prompts_taken", { count: 0, outcome: p("unreadable") }),
      w
    );
  }
}
function K(e, n) {
  let a = new Set(
    n.map((r) =>
      r.type === "user"
        ? r.uuid
        : r.type === "attachment" && r.attachment.type === "queued_command"
          ? r.attachment.source_uuid
          : void 0,
    ),
  );
  return e.filter((r) => !(r.perhapsDelivered && r.uuid !== void 0 && a.has(r.uuid)));
}
function L(e) {
  return {
    value: e.value,
    uuid: e.uuid,
    ...e.pastes,
    inputSource: e.inputSource,
    suppressWorkflowKeyword: e.suppressWorkflowKeyword,
    wait: e.wait,
    sentAtMs: e.sentAtMs,
    agentId: at(),
    mode: "prompt",
    priority: "next",
    origin: { kind: "human" },
    skipSlashCommands: !0,
  };
}
export { hBn, tyo, V7a, q7a, g_i, Y7a, X7a };
