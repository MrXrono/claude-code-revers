// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
var XEs = "[3P telemetry] OTEL diag error:";
class kFi {
  error(r, ...e) {
    if (s.CLAUDE_CODE_OTEL_DIAG_STDERR)
      process.stderr.write(`${XEs} ${Ys(r)}
`);
    t(`${XEs} ${r}`, { level: "error" });
  }
  warn(r, ...e) {
    t(`[3P telemetry] OTEL diag warn: ${r}`, { level: "warn" });
  }
  info(r, ...e) {
    return;
  }
  debug(r, ...e) {
    return;
  }
  verbose(r, ...e) {
    return;
  }
}
export { XEs, kFi };
