// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { TD } from "/$bunfs/root/chunk-jcvt2azr.js";
var n = !1;
function f6e() {
  let o = s.platform,
    r = "x64";
  if (!r) {
    let e = Error("Unsupported architecture: x64");
    throw (t("Native installer does not support architecture: x64", { level: "error" }), e);
  }
  if (n) r = "arm64";
  if (o === "linux") {
    if (TD.isAndroidEnvironment()) return `linux-${r}-android`;
    if (TD.isMuslEnvironment()) return `linux-${r}-musl`;
  }
  return `${o}-${r}`;
}
export { f6e };
