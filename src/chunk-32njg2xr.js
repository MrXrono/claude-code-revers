// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, q$n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
function Ose(o) {
  try {
    let r = o(),
      e = typeof r === "object" && r !== null && "default" in r ? r.default : r;
    if (typeof e !== "string") throw Error("a bundled text did not load as a string");
    return e;
  } catch (r) {
    let e = r instanceof Error ? r.cause : void 0;
    throw (
      t(`A bundled text could not be read: ${d(r)}; asset: ${q$n(r)}; cause: ${d(e)}`, {
        level: "error",
      }),
      r
    );
  }
}
export { Ose };
