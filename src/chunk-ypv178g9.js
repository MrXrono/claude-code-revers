// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Rt, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Z2, N_t, sB, phe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
var Ifs = "https://clau.de/chrome/permissions",
  m = { install: Z2, reconnect: N_t, permissions: Ifs };
async function _jd({ mcpClients: i, atStartup: a }) {
  let l = await phe().catch(
      (e) => (
        t(
          `[Claude in Chrome] Extension detection failed: ${e instanceof Error ? e.message : String(e)}`,
          { level: "error" },
        ),
        !1
      ),
    ),
    o = _e(),
    r = i.some((e) => e.name === Ta && e.type === "connected"),
    n = o.chromeExtension?.pairedDeviceName;
  return {
    allowed: sB(),
    subscriber: Rt(),
    wsl: s.isWslEnvironment(),
    installed: l,
    connected: r,
    ...(r && n && { paired_browser: n }),
    enabled_by_default: o.claudeInChromeDefaultEnabled ?? !1,
    at_startup: await a(o.claudeInChromeDefaultEnabled === !0),
    urls: { ...m },
  };
}
export { Ifs, _jd };
