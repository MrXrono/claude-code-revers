// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bp, rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { r4 } from "/$bunfs/root/chunk-6qrk6a8t.js";
function Kmn() {
  return Zt()
    ? "bg"
    : pu()
      ? "teammate"
      : r4()
        ? "remote"
        : rl()
          ? "desktop"
          : Bp() === "claude-vscode"
            ? "vscode"
            : null;
}
export { Kmn };
