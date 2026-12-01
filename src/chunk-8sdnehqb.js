// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { T4t } from "/$bunfs/root/chunk-a2y15mh2.js";
import { hOr, z4i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as p } from "crypto";
function X$i(e) {
  let o = z4i(e, hOr(e, e));
  return o === null ? e : [...e, n(o)];
}
function Rwl(e, o) {
  let r = s(e),
    a = C([...(r.ended ?? []), ...o]);
  return [...e, n(a.length > 0 ? { ...r, ended: a } : r)];
}
var sAs = (e) => n(s(e)),
  s = (e) => z4i(e, hOr(e, e)) ?? { type: "session_cron_carry", tasks: [] };
function xwl(e) {
  return T4t.subscribe(() => {
    try {
      e.append(sAs(e.getSnapshot()));
    } catch (o) {
      t(`[loop] cancel note not written: ${o instanceof Error ? o.name : "unknown"}`, {
        level: "error",
      });
    }
  });
}
var n = (e) => ({
  attachment: e,
  type: "attachment",
  uuid: p(),
  timestamp: new Date().toISOString(),
});
export { X$i, Rwl, sAs, xwl };
