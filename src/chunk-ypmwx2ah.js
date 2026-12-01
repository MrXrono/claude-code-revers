// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { tj } from "/$bunfs/root/chunk-0q7vaejr.js";
var IOt = () =>
  Z().loadedModules.some(
    (o) =>
      !tj(o.args.pluginStorageId) &&
      $l(o) &&
      (o.hooks("prompt.submit") || o.hooks("classic.UserPromptSubmit")),
  );
export { IOt };
