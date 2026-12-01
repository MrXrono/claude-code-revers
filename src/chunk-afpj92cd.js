// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { cU, QEe } from "/$bunfs/root/chunk-km97xqf9.js";
import * as i from "fs/promises";
function ZVo() {
  let e = s.CLAUDE_CODE_ENVIRONMENT_KIND;
  if (e === "byoc" || e === "anthropic_cloud") return e;
  return null;
}
function _4(e, r) {
  return Boolean(e) && (!r || r === "anthropic_cloud");
}
async function ksd() {
  if (!_4(s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND)) return;
  try {
    let e = [cU(), QEe()];
    await Promise.all(
      e.map((r) =>
        i.mkdir(r).catch((o) => {
          let n = b(o);
          if (n !== "EEXIST" && n !== "ENOENT")
            J("warn", "user_data_roots_mkdir_failed", { code: n ?? "unknown" });
        }),
      ),
    );
  } catch (e) {
    t(`uploads and outputs directories not created: ${d(e)}`, { level: "error" });
  }
}
export { ZVo, _4, ksd };
