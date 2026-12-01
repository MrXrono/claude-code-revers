// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var r = Is({
  kind: "computer_use_first_use",
  payload: f(() => u({})),
  result: f(() => j(["not_now", "turn_off", "turn_on", "cancelled"])),
  default: "cancelled",
});
export { r as computerUseFirstUseDialog };
