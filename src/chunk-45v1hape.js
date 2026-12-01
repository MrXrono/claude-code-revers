// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var DEo = "No messages to compact",
  Cyr = "Compaction failed \xB7 conversation could not be reduced below the context limit",
  Ryr = "Compaction failed \xB7 attached media exceeds size limits",
  LEo = "Error during compaction: ",
  nmn = "Could not compact";
var rpl = `conversation too long \xB7 ${"/clear to start fresh"}`,
  xyr = `attached media too large \xB7 ${"/clear to start fresh"}`;
export { DEo, Cyr, Ryr, LEo, nmn, rpl, xyr };
