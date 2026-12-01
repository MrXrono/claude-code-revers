// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { x, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Xh } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { w8a, v8a } from "/$bunfs/root/chunk-4mtr6f4z.js";
var o = "anthropic/repoRulesReadHere",
  FYa = { [o]: { v: 1 } },
  s = f(() => u({ [o]: Ne({ v: x(1) }) })),
  n = { repoRules: void 0 };
function MMe(r, e) {
  if (!Oe(e) || !Object.hasOwn(e, o)) return n;
  return s().safeParse(e).success
    ? a(r)
    : {
        refused: {
          cause: "repo_rules_ask_malformed",
          message: `${r} was not run: its request asks this server to read the repository's permission rules in a form that this server does not know. Retrying won't help.`,
        },
      };
}
async function a(r) {
  try {
    return (await Xh(), { repoRules: w8a(v8a()) });
  } catch (e) {
    return (
      t(`The repo's permission rules could not be read: ${d(e)}`, { level: "error" }),
      {
        refused: {
          cause: "repo_rules_read_failed",
          message: `${r} was not run: this server could not read the repository's permission rules to judge it.`,
        },
      }
    );
  }
}
export { FYa, MMe };
