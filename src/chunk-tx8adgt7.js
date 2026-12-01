// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pC } from "/$bunfs/root/chunk-j1694q4f.js";
import { _ud, Gd } from "/$bunfs/root/chunk-yhn4vepf.js";
function B_r(t, r) {
  Gd("user_prompt", {
    prompt_length: String(r?.length ?? 0),
    ..._ud(r, t.origin),
    ...t.attributes,
  });
}
function Smt(t, r) {
  if (!t.subcommands) return;
  let e = r.trimStart(),
    o = e.search(/\s/),
    n = o === -1 ? e : e.slice(0, o),
    i = n ? t.subcommands[n.toLowerCase()] : void 0;
  if (i === void 0) return;
  let m = o === -1 ? "" : e.slice(o + 1).trim();
  if (t.subcommandsBareOnly && m !== "") return;
  return { targetName: i, consumedToken: n, remainingArgs: m };
}
function Eqt(t, r) {
  let e = pC();
  if (r === void 0) {
    B_r(t, t.text);
    return;
  }
  r({
    text: t.text,
    attributes: { ...(e && { "prompt.id": e }), ...t.attributes },
    origin: t.origin,
  });
}
export { Smt, B_r, Eqt };
