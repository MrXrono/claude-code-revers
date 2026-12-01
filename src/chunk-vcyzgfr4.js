// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { PV } from "/$bunfs/root/chunk-53yfcdkr.js";
import { kY } from "/$bunfs/root/chunk-bmr22ktw.js";
import { hTt } from "/$bunfs/root/chunk-8ssfjg98.js";
import { execFile as s } from "child_process";
import { promisify as l } from "util";
var n = !1;
function o() {
  return n;
}
var c = l(s);
async function zrn(i) {
  if (o()) return [];
  let t = PV("git");
  if (t === null || hTt(t, process.env)) return [];
  try {
    let { stdout: r } = await c(
      t,
      [
        "-c",
        "core.hooksPath=/dev/null",
        "-c",
        "core.fsmonitor=",
        "worktree",
        "list",
        "--porcelain",
      ],
      { cwd: i, env: { ...process.env, ...kY }, timeout: 5000, windowsHide: !0 },
    );
    if (!r) return [];
    return r
      .split(`
`)
      .filter((e) => e.startsWith("worktree "))
      .map((e) => cn(e.slice(9)));
  } catch {
    return [];
  }
}
export { zrn };
