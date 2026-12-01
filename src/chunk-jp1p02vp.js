// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { T, u } from "/$bunfs/root/chunk-43ad939j.js";
import { sue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { She } from "/$bunfs/root/chunk-m8g0ky5e.js";
var o = 60000,
  r = 1800000,
  t = 2592000000,
  i = f(() =>
    u({
      recurringFrac: T().min(0).max(1),
      recurringCapMs: T().int().min(0).max(r),
      oneShotMaxMs: T().int().min(0).max(r),
      oneShotFloorMs: T().int().min(0).max(r),
      oneShotMinuteMod: T().int().min(1).max(60),
      recurringMaxAgeMs: T().int().min(0).max(t).default(She.recurringMaxAgeMs),
      cacheLeadMs: T().int().min(0).max(60000).default(She.cacheLeadMs),
    }).refine((n) => n.oneShotFloorMs <= n.oneShotMaxMs),
  );
function w2() {
  let n = sue("tengu_kairos_cron_config", She, o),
    e = i().safeParse(n);
  return e.success ? e.data : She;
}
export { w2 };
