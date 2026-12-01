// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ykn } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { fTs, d4t } from "/$bunfs/root/chunk-rxwjexqa.js";
var jfs = (t) => (e) => {
    if (!Ykn(e)) return { error: Error("Theme takes the name of a theme") };
    t(e);
    return;
  },
  Wfs = (t, e, r) => d4t(fTs(e), t, jfs(e.setTheme), r);
export { jfs, Wfs };
