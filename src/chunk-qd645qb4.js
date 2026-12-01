// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { bBr } from "/$bunfs/root/chunk-jx17vkaz.js";
function KKn(r) {
  return mn().CLAUDE_AI_ORIGIN + "/code/project/" + encodeURIComponent(r);
}
var i = "https://preview.claude.ai";
function Nkr(r) {
  let e = /^(chan_[A-Za-z0-9_-]+)(?:\/(cmsg_[A-Za-z0-9_-]+))?$/.exec(r.trim());
  if (e !== null) return { projectId: e[1] ?? "", threadId: e[2] ?? null };
  let t;
  try {
    t = new URL(r.trim());
  } catch {
    return null;
  }
  let o = /^\/code\/project\/(chan_[A-Za-z0-9_-]+)\/?$/.exec(t.pathname),
    n = t.searchParams.get("thread"),
    c = mn().CLAUDE_AI_ORIGIN;
  if (
    (t.origin !== c && !(c === bBr && t.origin === i)) ||
    o === null ||
    (n !== null && !/^cmsg_[A-Za-z0-9_-]+$/.test(n))
  )
    return null;
  return { projectId: o[1] ?? "", threadId: n };
}
export { KKn, Nkr };
