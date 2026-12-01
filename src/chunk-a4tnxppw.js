// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Un, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Zm, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
var m = "/claudeai-rpc/anthropic.claudeai.firstweek.v1.FirstWeekService",
  _ = 2000,
  y = "/v1/privacy-consents",
  d = "cookies.analytics",
  b = Date.UTC(2026, 9, 19, 22),
  k = Date.UTC(2026, 9, 23),
  E = f(() =>
    u({
      organizationEligible: M().default(!1),
      newToClaudeCode: M().default(!1),
      engineer: M().default(!1),
    }),
  ),
  P = f(() =>
    u({
      consent_type: x(d),
      consent_decision: o().nullish(),
      user_decision: o().nullish(),
      user_decided_at: o().nullish(),
    }),
  ),
  S = f(() => u({ consents: I(u({ consent_type: o() })).default([]) })),
  T = f(() => u({ requires_explicit_consent: M() }));
async function C(s, i, n) {
  try {
    let e = await Qt.post(`${m}/${s}`, i, {
      ...n,
      auth: "teleport-org",
      headers: { "connect-protocol-version": "1" },
      validateStatus: () => !0,
      isBackground: !0,
    });
    if (e.ok && e.status === 200) return e.data;
    t(`firstWeek: ${s} gave no answer (${e.ok ? `HTTP ${e.status}` : e.reason})`);
  } catch {
    t(`firstWeek: ${s} did not reach the server`);
  }
  return;
}
async function hpl(s, i) {
  return E().safeParse(await C("GetEligibility", { organizationUuid: s }, { ...i, timeout: _ }))
    .data;
}
async function Dyr(s) {
  let i = {
    ...s,
    auth: "teleport-org",
    timeout: _,
    maxRedirects: 0,
    validateStatus: () => !0,
    isBackground: !0,
  };
  try {
    let n = await Qt.post(`${y}/check`, { consent_type: d }, i),
      e = P().safeParse(n.ok && n.status === 200 ? n.data : void 0).data;
    if (e === void 0) {
      t(
        `Could not read the analytics choice: the consent service gave no usable answer (${n.ok ? `HTTP ${n.status}` : n.reason})`,
      );
      return;
    }
    let a = e.consent_decision ?? "CONSENT_DECISION_UNSPECIFIED";
    if (a === "CONSENT_DECISION_OPT_IN") {
      let r = Date.parse(e.user_decided_at ?? "");
      return e.user_decision === a && (r < b || r >= k) ? "allows" : "in-doubt";
    }
    if (a !== "CONSENT_DECISION_UNSPECIFIED") return "refuses";
    let [g, h] = await Promise.all(
        ["?prefix=cookies.", "/status"].map(async (r) => {
          let l = await Qt.get(`${y}${r}`, i);
          return l.ok && l.status === 200 ? l.data : void 0;
        }),
      ),
      c = S().safeParse(g).data,
      p = T().safeParse(h).data;
    if (c === void 0 || p === void 0 || c.consents.some((r) => r.consent_type === d)) return;
    return c.consents.length > 0 || p.requires_explicit_consent ? "refuses" : "allows";
  } catch {
    return;
  }
}
function nqt() {
  return Zm() || !Un() || !_l() || Zn();
}
export { nqt, hpl, Dyr };
