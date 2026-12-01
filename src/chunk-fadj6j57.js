// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ELe, L8, N2 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { x1e } from "/$bunfs/root/chunk-qyntn9ry.js";
import { fj } from "/$bunfs/root/chunk-rhesfy3k.js";
async function BOt() {
  fj(), N2(), ELe(), L8.emit();
  try {
    await x1e.rehome(), c("skill_directory_reload");
  } catch (r) {
    t(
      `directory change: re-targeting the skill watcher failed (continuing with the previous watch): ${r}`,
      { level: "error" },
    ),
      a("skill_directory_reload", "rehome_failed");
  }
}
export { BOt };
