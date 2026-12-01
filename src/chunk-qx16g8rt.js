// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ya, fl, kn, _o, $h, NL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
var LPt = "no stored login";
function Ggr() {
  try {
    if (fl().source !== "claude.ai" || !$h() || !ya()) return LPt;
    let o = kn(),
      n = _o();
    if (!o?.accountUuid || !o.organizationUuid || n === null) return;
    return `${o.accountUuid}:${o.organizationUuid}:${n}`;
  } catch (o) {
    t(
      `claude-platform: could not read who is signed in (${H(o).name}); the plugin is not offered`,
      { level: "error" },
    );
    return;
  }
}
function pEo() {
  try {
    let o = kn(),
      n = NL();
    return (
      o?.accountUuid !== void 0 &&
      o.organizationUuid !== void 0 &&
      n.accountUuid === o.accountUuid &&
      n.organizationUuid === o.organizationUuid
    );
  } catch (o) {
    return (
      t(
        `claude-platform: could not read the account Claude Code's flag client was built with (${H(o).name}); the plugin is not offered`,
        { level: "error" },
      ),
      !1
    );
  }
}
export { LPt, Ggr, pEo };
