// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, x, j, I, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { dw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Is } from "/$bunfs/root/chunk-14th3g85.js";
var Ehn = 200;
function eKn(e, t) {
  return e === null ? "no messages yet" : `active ${dw(new Date(e), { now: t })}`;
}
var n = f(() =>
    u({
      sends: j(["message", "brief"]),
      newProjectName: o(),
      projects: I(u({ id: o(), name: o(), lastMessageAtMs: T().nullable() })).max(Ehn),
      truncated: M(),
      listError: o().optional(),
    }),
  ),
  r = f(() =>
    jo("choice", [
      u({ choice: x("new") }),
      u({ choice: x("existing"), projectId: o() }),
      u({ choice: x("cancel") }),
    ]),
  ),
  zNi = Is({
    kind: "continue_in_projects_target",
    payload: n,
    result: r,
    default: { choice: "cancel" },
    hideWhile: [],
  });
export { Ehn, eKn, zNi };
