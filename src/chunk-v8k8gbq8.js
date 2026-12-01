// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { Xy } from "/$bunfs/root/chunk-v2370tgk.js";
import { cOi } from "/$bunfs/root/chunk-ghb55vhx.js";
import { Mu } from "/$bunfs/root/chunk-13kvryr4.js";
import { A3 } from "/$bunfs/root/chunk-emxvxqz4.js";
function $Ss() {
  return [{ type: "text", text: cOi() }];
}
function uGd() {
  Mu({
    name: A3,
    description: `Reference for writing a ${Uc} tool script (script API and gotchas, resume, quality patterns, worked examples). Load before authoring a script for a workflow the user already opted into; it does not itself authorize running one.`,
    menuDescription: "Load the reference for writing Workflow tool scripts",
    userInvocable: !0,
    isEnabled: () => Xy(),
    isNameClosedToRepositories: () => Xy(),
    async getPromptForCommand() {
      return $Ss();
    },
  });
}
export { $Ss, uGd };
