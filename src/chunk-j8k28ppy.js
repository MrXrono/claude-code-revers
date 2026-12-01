// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { La, K_e } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ae, ZOd } from "/$bunfs/root/chunk-6n1fz86k.js";
function Gka(e = w9s) {
  let o = s.CLAUDE_CODE_HOVER_REST;
  if (o === void 0) return;
  if (S9s(o) !== "pinned") return;
  return { backend: ae() ? e() : void 0, configHome: La() };
}
function zka(e) {
  let o = ae() ? e.backend : void 0;
  if (o === void 0) return;
  if (!K_e(e.configHome)) {
    let r = La();
    t(
      r !== null && e.configHome !== null
        ? `CLAUDE_CONFIG_DIR now names ${r}, not ${e.configHome} where the v5 storage backend was built at start-up; not handing it on, so this process keeps today's direct file access`
        : `The v5 storage backend is not used: the config home was ${e.configHome ?? "absent"} when it was built at start-up and is ${r ?? "absent"} now`,
      { level: "warn" },
    );
    return;
  }
  return o;
}
function S9s(e) {
  if (typeof e !== "boolean")
    t(`tengu_hover_rest served a ${typeof e}, not a boolean; treating it as off`, {
      level: "warn",
    });
  let o = ZOd(e);
  if (o === "conflict")
    t(
      `tengu_hover_rest read ${String(e)} at a second pin in this process; keeping the first decision`,
      { level: "warn" },
    );
  return o;
}
function w9s() {
  if (!ae()) return;
  return;
}
export { Gka, zka, S9s, w9s };
