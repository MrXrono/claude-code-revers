// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { st } from "/$bunfs/root/chunk-1qref4py.js";
import { HC, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { stripVTControlCharacters as i } from "util";
function Fht(t, e = 3) {
  let r = t.map((s) => ho(i(s)).trim()),
    o = r.slice(0, e).join(", "),
    n = r.length - e;
  return n > 0 ? `${o} (${n} more)` : o;
}
function xxs(t = Number.POSITIVE_INFINITY) {
  try {
    if (!Me.isSandboxingEnabled()) return;
    let e = Me.getDeniesDroppedForAnotherHost();
    if (e.length === 0) return;
    let r = `The sandbox would contact that computer before each command, so it leaves these entries out. An entry that the list calls a ${xe} rule or an ${st} rule still applies to the file tools. To have the sandbox block the paths, start Claude Code in a folder on that computer.`;
    return {
      issue: `Sandbox deny paths on another computer are not enforced, so sandboxed commands are not blocked from them: ${Fht(e, t)}`,
      fix: e.some((o) => o.endsWith(" from policySettings"))
        ? `${r} If an administrator manages the entries from policySettings, tell them that the sandbox does not enforce these.`
        : r,
    };
  } catch (e) {
    HC(e, "deniesOnAnotherHostNotDescribed");
    return;
  }
}
function jzi() {
  let t = xxs(3);
  if (t)
    process.stderr.write(`
\u26A0 ${t.issue}
  ${t.fix} \`claude doctor\` lists every entry.

`);
}
export { Fht, xxs, jzi };
