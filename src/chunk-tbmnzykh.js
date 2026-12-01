// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
function kpr() {
  try {
    return Z().loadedModules.some(
      (r) =>
        !bd(r) && (r.hooks("classic.UserPromptSubmit") || r.hooks("classic.UserPromptExpansion")),
    );
  } catch (r) {
    return (i(H(r)), !0);
  }
}
export { kpr };
