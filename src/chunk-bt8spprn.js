// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { N9t, mUo } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { Hpn } from "/$bunfs/root/chunk-1t8m81se.js";
import { QBe } from "/$bunfs/root/chunk-s8b9mk40.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
function Orr(e, o, a, r, n) {
  let i = QBe(o, a);
  if (i && !ns(i.status)) {
    if ((Hpn(i.id, e.prompt, r, { kind: "task-notification" }), e.finalRunNotice !== void 0))
      Hpn(i.id, e.finalRunNotice, r, { kind: "task-notification" });
    n();
    return;
  }
  t(`[ScheduledTasks] teammate ${o} gone, removing orphaned cron ${e.id}`),
    N9t([e.id]).catch((s) =>
      t(`[ScheduledTasks] failed to remove orphaned cron ${e.id}: ${mUo(s)}`, { level: "error" }),
    );
}
export { Orr };
