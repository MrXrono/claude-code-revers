// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zTe, vX, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { A$a } from "/$bunfs/root/chunk-abt44fpx.js";
function Jq(e, r) {
  let n = o(r);
  try {
    if (r instanceof Error) {
      let t = A$a(r);
      if (t.length > 0)
        e.stack = [`${e.name}: ${e.message}`, ...t].join(`
`);
    }
  } catch {}
  i(vX(e, { telemetryMessage: e.telemetryMessage, ...(n !== void 0 && { code: n }) }));
}
function o(e) {
  try {
    return Zo(e);
  } catch {
    return;
  }
}
function i$(e) {
  let r = zTe(e);
  if (r !== "a value that is not a built-in error") return r;
  try {
    return e instanceof Error ? "an error of another class" : "a value that is not an Error";
  } catch {
    return "a value whose class cannot be read";
  }
}
function Uhe(e) {
  return `${i$(e)}, error code ${o(e) ?? "none"}`;
}
export { Jq, i$, Uhe };
