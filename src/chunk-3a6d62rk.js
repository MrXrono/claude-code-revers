// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { EQ } from "/$bunfs/root/chunk-s65x7fs6.js";
import { p3i, Lwe, F3t, d_ } from "/$bunfs/root/chunk-80fdvzwc.js";
async function xTi(r, o, a) {
  if (s.CLAUDE_CODE_SYNC_PLUGIN_INSTALL || !EQ())
    return (
      t(
        "plugin worktree hooks not registered ahead of the worktree: startup lists no plugins here",
      ),
      "skipped"
    );
  try {
    if (await F3t(r)) Lwe(), d_("registerWorktreeHooksAhead: seed marketplaces registered");
  } catch (e) {
    t(`seed marketplaces not registered ahead of the worktree: ${d(e)}`, { level: "warn" });
  }
  try {
    return (await p3i(r, o, a), "registered");
  } catch (e) {
    return (
      t(
        `plugin worktree hooks not registered ahead of the worktree (a plugin's WorktreeCreate or WorktreeRemove hook will not run): ${d(e)}`,
        { level: "warn" },
      ),
      "failed"
    );
  }
}
export { xTi };
