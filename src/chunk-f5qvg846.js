// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nn } from "/$bunfs/root/chunk-etf87tq1.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var e = "/$bunfs/root/core.bash.async.d.ts-6ecbb55e.txt.zst";
var t = nn(e, import.meta.dirname);
var n = Gt("/$bunfs/root/core.bash.sync.d.ts-6rvmmj6c.txt");
var r = "/$bunfs/root/core.powershell.async.d.ts-550adb89.txt.zst";
var o = nn(r, import.meta.dirname);
var s = Gt("/$bunfs/root/core.powershell.sync.d.ts-nzdrax8t.txt");
var i = Gt("/$bunfs/root/team.async.d.ts-t0nj35ss.txt");
var a = Gt("/$bunfs/root/team.sync.d.ts-w4kr6kyy.txt");
var O = {
  core: { bash: { async: t, sync: n }, powershell: { async: o, sync: s } },
  team: { async: i, sync: a },
};
export { O as HELPER_DTS };
