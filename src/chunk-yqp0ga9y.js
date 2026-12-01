// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import { N } from "/$bunfs/root/chunk-vqxrx826.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var e = {};
yo(e, {
  CLAUDE_CODE_EXPERIMENTAL_CODE_MODE: () => o,
  CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTART: () => E,
  CLAUDE_CODE_EXPERIMENTAL_CODE_MODE_RESTARTED_FROM: () => r,
});
var o = N.rawStr(),
  E = N.enum([
    "retried",
    "admin",
    "admin_unread",
    "credential_changed",
    "compliance",
    "credentials",
    "no_setup",
    "provider",
    "model",
    "gate",
  ]),
  r = N.str();
var d = { ...e };
export { d as codeModeShape };
