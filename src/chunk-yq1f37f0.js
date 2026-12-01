// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { oEt } from "/$bunfs/root/chunk-t4e3ct0t.js";
var eKt = /[\x00-\x08\x0b-\x1f\x7f-\x9f]/,
  r = new RegExp(`(?!${oEt(";:")})${eKt.source}`, "g"),
  tKt = (e) =>
    e
      .replace(
        /\r\n?/g,
        `
`,
      )
      .replace(r, "");
export { eKt, tKt };
