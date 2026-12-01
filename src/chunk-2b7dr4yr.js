// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nse, gB } from "/$bunfs/root/chunk-2rwddpb1.js";
import { iNe } from "/$bunfs/root/chunk-acvzr534.js";
import { cu } from "/$bunfs/root/chunk-g094wmcq.js";
function t(e) {
  return iNe(e) && cu(e);
}
function s(e) {
  return e.mode === "poll-event" && e.pollEvent?.kind === Nse && cu(e);
}
function b5s(e) {
  e.setPassive?.(t, !0),
    gB(e.removeByFilter(s), "a stop ended the scripts this status line describes");
}
export { b5s };
