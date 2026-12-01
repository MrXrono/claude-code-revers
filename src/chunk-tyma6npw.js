// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { KJs } from "/$bunfs/root/chunk-zkk0vs7k.js";
import { N3t } from "/$bunfs/root/chunk-80fdvzwc.js";
function UAi() {
  return N3t() && KJs();
}
function hsl() {
  try {
    return UAi()
      ? [
          {
            plugin: "autoupdate",
            type: "autoupdate-held-project-env",
            message:
              "No further plugin auto-update in this session: a project's settings set environment variables",
          },
        ]
      : [];
  } catch (t) {
    return (i(t), []);
  }
}
export { UAi, hsl };
