// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var Yxo = "X-CCR-Mcp-Poller",
  eTl = "com.anthropic/mcp-poller",
  tTl = "polls",
  nTl = "mark",
  oTl = 30000,
  lWi = 60000,
  rTl = 900000,
  sTl = 691200000,
  iTl = f(() =>
    u({
      mcp_server_id: o(),
      server_task_id: o(),
      tool_use_id: o().nullish(),
      connector_pin: o().nullish(),
      give_up_reason: o()
        .nullish()
        .catch(void 0),
    }),
  );
export { Yxo, eTl, tTl, nTl, oTl, lWi, rTl, sTl, iTl };
