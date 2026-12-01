// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ve } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ur } from "/$bunfs/root/chunk-a897rq0n.js";
async function a2t(o, r, n) {
  try {
    await Promise.all([
      Ve(
        (e) =>
          e.managedSettingsNoticeSeenOrg === o ? e : { ...e, managedSettingsNoticeSeenOrg: o },
        n,
      ),
      Ur("remote_managed_settings_login_notice", { surface: p(r) }),
    ]);
  } catch (e) {
    t(`managed settings notice: not recorded as shown: ${d(e)}`, { level: "error" });
  }
}
export { a2t };
