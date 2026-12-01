// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-damdrea3.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import { VY, pTe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import { Ay } from "/$bunfs/root/chunk-7hpxhn2g.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { join as s } from "path";
var a = [
  "environment",
  "pool",
  "project",
  "onBranch",
  "noMonorepo",
  "shared",
  "sharedWith",
  "teleport",
  "attachServe",
  "persistentVolume",
  "persistentVolumeFrom",
  "addRepo",
  "correlationId",
  "metadata",
  "forwardHomeSettings",
  "fromPr",
  "forkSession",
  "sessionId",
  "worktree",
];
function u(e, i) {
  let n = e.cloud ?? e.remote;
  if (n === void 0 || e.continue || i !== void 0 || a.some((d) => e[d] !== void 0)) return;
  let o = typeof n === "string" && n.trim() !== "" ? n.trim() : void 0,
    t = typeof e.resume === "string" ? e.resume.trim() : void 0,
    r =
      o === void 0
        ? t
        : t === void 0 && e.resume === void 0
          ? o
          : t?.toLowerCase() === o.toLowerCase()
            ? o
            : void 0;
  return ct(r?.toLowerCase()) ?? void 0;
}
function k(e) {
  return e.nonInteractive || e.options.print || e.hasOtherBackend || !e.stdinIsTTY
    ? void 0
    : u(e.options, e.prompt);
}
async function g(e, i) {
  let n = await pTe(s(Ay(ke()), `${e}.jsonl`)),
    o = n === null ? void 0 : VY(n.tail, "permission-mode", "permissionMode");
  return o === "plan" ? "plan" : void 0;
}
export { k as localSessionMoveCandidate, g as savedPlanMode };
