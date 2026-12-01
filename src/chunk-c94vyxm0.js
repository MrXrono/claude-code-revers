// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
import { Dv } from "/$bunfs/root/chunk-yjbr952y.js";
var s = Is({
  kind: "permission_workflow",
  payload: f(() =>
    Dv(
      (o) =>
        typeof o === "object" &&
        o !== null &&
        "requestId" in o &&
        "toolName" in o &&
        "permissionResult" in o &&
        "script" in o,
    ),
  ),
  result: f(() => Dv((o) => typeof o === "object" && o !== null && "behavior" in o)),
  default: { behavior: "cancelled" },
});
export { s as workflowPermissionDialog };
