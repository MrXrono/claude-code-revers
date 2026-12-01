// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dX, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var Cmr = f(() =>
    u({
      disk: dX(),
      launch: dX(),
      restore: j(["restored", "not_restored"])
        .optional()
        .catch(void 0),
    }),
  ),
  Rmr = new W(() => ({ ids: void 0 }));
export { Cmr, Rmr };
