// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
import { Dv } from "/$bunfs/root/chunk-yjbr952y.js";
var t = "Claude wants to send this session\u2019s work to a Claude Project",
  r = Is({
    kind: "permission_continue_in_projects",
    payload: f(() =>
      Dv(
        (e) =>
          typeof e === "object" &&
          e !== null &&
          "requestId" in e &&
          "toolName" in e &&
          "permissionResult" in e,
      ),
    ),
    result: f(() => Dv((e) => typeof e === "object" && e !== null && "behavior" in e)),
    default: { behavior: "cancelled" },
  });
export { t as CONTINUE_NOTIFICATION, r as projectContinuePermissionDialog };
