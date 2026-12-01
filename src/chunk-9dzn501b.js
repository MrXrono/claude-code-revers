// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Fp, oU } from "/$bunfs/root/chunk-y3ygk339.js";
import { SPn } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Fce } from "/$bunfs/root/chunk-rm6a714h.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { basename as i } from "path";
var m = "bot_protected_tengu_tidy_meteor";
async function EMi() {
  if (E() === "windows" || !X(m, { safe: !0 })) return Fp();
  let t = await SPn(),
    r = Fce();
  try {
    oU(r);
  } catch (e) {
    throw Error("", {
      cause:
        t ??
        b(e) ??
        `Folder ${i(r)} in your temp folder can't be used. Remove it, or restart with CLAUDE_CODE_TMPDIR set to a folder only you can write.`,
    });
  }
  return r;
}
export { EMi };
