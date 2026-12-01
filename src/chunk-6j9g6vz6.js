// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Kte, $C, bst } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
var UAe = "cc-plugin-you-should-know";
var rbs = {
  id: "you-should-know-plugin",
  providerAgnostic: !0,
  advertisedCommand: "plugin",
  cooldownSessions: 10,
  maxLifetimeShows: 3,
  content: async (
    o,
  ) => `Want a side agent watching your back while Claude works? Turn on You should know:
${Ws("suggestion", o.theme)(`/plugin enable ${UAe}@${Zr}`)}`,
  isRelevant: async () =>
    Kte(UAe) && $C(UAe)?.defaultEnabled === !1 && bst(`${UAe}@${Zr}`) === void 0,
};
export { UAe, rbs };
