// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { QBe } from "/$bunfs/root/chunk-s8b9mk40.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Bg, H7t } from "/$bunfs/root/chunk-px5mn7p7.js";
import { Fte } from "/$bunfs/root/chunk-phh1c2sn.js";
function DSs(e, a, s) {
  if (s.get(e)?.status !== "running") return;
  s.updateTranscript(e, (n) => ({ ...n, messages: H7t(n.messages, a) }));
}
function Hpn(e, a, s, n) {
  let o = s.get(e);
  if (!o || ns(o.status)) {
    t(`Dropping message for teammate task ${e}: task status is "${o?.status}"`);
    return;
  }
  let i = Be({ content: a, origin: n });
  s.update(e, (r) => ({
    ...r,
    pendingUserMessages: [...r.pendingUserMessages, { text: a, origin: n, shownAs: i.uuid }],
  })),
    s.updateTranscript(e, (r) => ({ ...r, messages: H7t(r.messages, i) }));
}
function JPi(e, a) {
  let s = a.get(e);
  if (!Bg(s) || !s.awaitingPlanApproval) return;
  a.update(e, (n) => ({ ...n, awaitingPlanApproval: !1, pendingPlanApproval: void 0 })),
    Hpn(e, "The person moved you out of plan mode. Continue your work.", a, {
      kind: "task-notification",
    });
}
function QPi(e, a, s) {
  let n = QBe(Fte(a, s), e);
  if (n?.status === "running") n.retryWake?.emit();
}
export { DSs, Hpn, JPi, QPi };
