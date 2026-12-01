// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { zw } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { Vrt } from "/$bunfs/root/chunk-0bp1fm5g.js";
function Cdn() {
  return zw() || Vrt();
}
function U8a(e) {
  switch (e.kind) {
    case "elsewhere":
      return "elsewhere";
    case "nowhere":
      return e.hasOwnSessionRecord ? "here_only" : "nowhere";
    case "unknown":
      return e.why === "not_looked" ? "not_looked" : "unknown";
  }
}
function Prr(e, o) {
  l("tengu_remote_attach_record_lookup", { outcome: p(e), entry_point: p(o) });
}
export { Cdn, U8a, Prr };
