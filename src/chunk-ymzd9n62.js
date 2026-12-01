// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { il, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { randomUUID as a } from "crypto";
var ixi = "repl-error-";
function TGn(e, { clientsDrawCalls: t, shownOnCall: s, stoppedBy: o, withheldScriptToolUseId: r }) {
  let n = `${ixi}${a()}`,
    i = t && { visibleToRemoteClients: !0 };
  return [
    {
      ...il({ content: [{ type: "tool_use", id: n, name: fr, input: {} }], isVirtual: !0 }),
      ...i,
      ...(s && { scriptErrorCopy: !0 }),
    },
    {
      ...Be({
        content: [{ type: "tool_result", tool_use_id: n, content: e, is_error: !0 }],
        toolUseResult: {
          error: e,
          ...(o !== void 0 && { stoppedBy: o }),
          ...(s && { shownOnCall: !0 }),
        },
        isVirtual: !0,
      }),
      turnCompanion: !0,
      ...i,
      ...(t && { remoteToolResult: { kind: "stored", text: e } }),
      ...(r !== void 0 && { withheldScriptToolUseId: r }),
    },
  ];
}
export { ixi, TGn };
