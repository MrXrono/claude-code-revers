// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zv, Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { randomUUID as u } from "crypto";
function uzr(n, e, o, s, r) {
  if ((zv(e, "sessionId"), !s)) return { url: `${n}/v1/sessions/${e}/events`, body: { events: o } };
  let i = Xu(e);
  return {
    url: `${n}/v1/code/sessions/${encodeURIComponent(i)}/events`,
    body: {
      events: o.map((t) => ({
        payload: typeof t.uuid === "string" && t.uuid ? t : { ...t, uuid: u() },
        ...(r && { device_attestation: r }),
      })),
    },
  };
}
export { uzr };
