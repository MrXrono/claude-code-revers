// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gRe, V5 } from "/$bunfs/root/chunk-b5wnjpke.js";
var eSo = {
  native: "copied to clipboard",
  "tmux-buffer": "copied to tmux buffer",
  osc52: "sent to your terminal's clipboard",
  none: "not copied to clipboard",
};
async function gxt(e) {
  let o = await V5(e);
  if (o) process.stdout.write(o);
  let t = gRe();
  return t === "osc52" && !o ? "none" : t;
}
export { eSo, gxt };
