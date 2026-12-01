// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { tNa, nNa, cvd } from "/$bunfs/root/chunk-3qwvswtn.js";
import { avd } from "/$bunfs/root/chunk-k7e28v9r.js";
async function Eoo(r, e = {}) {
  try {
    if (!Zn()) {
      if (!s.CLAUDE_CODE_OAUTH_TOKEN && e.backgroundAuthSnapshot !== "leave") await tNa(r);
      await nNa(r), await cvd(r);
    }
    await avd(r);
  } catch (o) {
    t(`Descriptor credential prime failed (non-fatal): ${d(o)}`, { level: "error" });
  }
}
export { Eoo };
