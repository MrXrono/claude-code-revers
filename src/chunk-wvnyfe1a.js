// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { wfe } from "/$bunfs/root/chunk-h74qjyr6.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import n from "path";
function SKo() {
  let r = [process.execPath],
    o = process.argv[1];
  if (!rg() && o) r.push(o);
  return r;
}
var a = "--eval-artifacts-server",
  wKo = ["publish_version", "edit_version", "publish_files", "create_from_type"],
  dod = [
    "guide",
    "get_artifact",
    "read_artifact",
    "list_artifacts",
    "list_files",
    "read_file",
    "list_types",
  ];
function bKo(r) {
  return r.map((o) => go(xs, o));
}
var p = /[*?[{]/;
function cod(r, o) {
  let e = (o.alwaysAllowRules.cliArg ?? []).flatMap((t) => {
    let { toolName: i, ruleContent: s } = dr(t);
    return i === xe && s?.startsWith("//") === !0 ? [s.slice(1).replace(/\/\*\*$/, "")] : [];
  });
  return [
    r,
    ...e
      .filter((t) => !p.test(t))
      .map((t) => n.posix.normalize(t).replace(/\/+$/, ""))
      .filter((t) => t !== "" && t !== ".")
      .map((t) => (E() === "windows" ? wfe(t) : t)),
  ];
}
function uod(r, o) {
  let [e = process.execPath, ...t] = SKo();
  return { type: "stdio", command: e, args: [...t, a, r, ...o], env: {} };
}
export { SKo, wKo, dod, bKo, cod, uod };
