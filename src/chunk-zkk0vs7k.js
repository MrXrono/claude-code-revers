// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { D_e } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { rA, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ph } from "/$bunfs/root/chunk-16659z4r.js";
import { rEd } from "/$bunfs/root/chunk-td9w3nc8.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ge, _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kLn } from "/$bunfs/root/chunk-cz4zzs6g.js";
function Yqd(r) {
  if (Ph()) return "nested session";
  if (kLn() && KJs()) return "a project's settings set environment variables";
  if (rA() !== !1 && !Qw()) return "server-managed settings not loaded";
  let e = rs();
  if (!e.includes("userSettings")) return "user settings not read";
  if (_m().errors.some((t) => t.severity !== "warning" || t.path === "env" || t.path === ""))
    return "settings not readable";
  return [r, ...e.map((t) => ge(t)?.env)].some((t) => Object.entries(t ?? {}).some(n))
    ? "turned off in settings"
    : null;
}
function KJs() {
  return rEd().some(({ name: r, value: e }) => r.toUpperCase().startsWith("AWS_") || !D_e(r, e));
}
function n([r, e]) {
  switch (r.toUpperCase()) {
    case "DISABLE_AUTOUPDATER":
    case "DISABLE_UPDATES":
      return Le(e);
    case "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC":
      return e !== "";
    default:
      return !1;
  }
}
export { Yqd, KJs };
