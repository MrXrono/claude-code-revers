// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Om } from "/$bunfs/root/chunk-j1694q4f.js";
import { ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rgn } from "/$bunfs/root/chunk-p1wqrz4t.js";
function ool(o) {
  if (Zt()) return !1;
  if (Om() !== void 0 && o.every((r) => r.unattendedSafe)) return !1;
  return !0;
}
function Ept(o) {
  return o.filter((r) => !r.mcpErrorMetadata && !r.statusOnly && !r.startupFatal);
}
function _fn(o) {
  let r = [],
    i = [];
  for (let n of o) (n.statusOnly ? r : i).push(n);
  return { statusNotices: r, invalidEntries: i };
}
function Sfn(o) {
  for (let r of o)
    t(
      `Invalid setting skipped without dialog (automated session): ${ul(rgn(r.file))}: ${r.path}: ${r.message}`,
      { level: "error" },
    );
}
export { ool, Ept, _fn, Sfn };
