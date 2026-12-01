// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nn } from "/$bunfs/root/chunk-etf87tq1.js";
var a = "/$bunfs/root/classifiers-c9153b26.md.zst";
var B = nn(a, import.meta.dirname);
var t = "/$bunfs/root/explain-7f1c912c.md.zst";
var e = nn(t, import.meta.dirname);
var r = "/$bunfs/root/tune-b3a6ad1b.md.zst";
var p = nn(r, import.meta.dirname);
var m = "/$bunfs/root/SKILL-26cc7793.md.zst";
var d = nn(m, import.meta.dirname);
var z = d,
  v = {
    "SKILL.md": d,
    "references/classifiers.md": B,
    "references/explain.md": e,
    "references/tune.md": p,
  };
export { v as SKILL_FILES, z as SKILL_MD };
