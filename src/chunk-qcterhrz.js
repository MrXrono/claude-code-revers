// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { basename as t, join as o } from "path";
var T6t = "bundles",
  VAr = 3600000,
  UPo = o("claude.app", "Contents", "MacOS", "claude"),
  n = String.raw`(\d[A-Za-z0-9._+-]*)@[0-9a-f]{12}\.[0-9a-f]{8}`,
  Hqn = new RegExp(`^${n}$`),
  A6t = ".unlinked-",
  r = new RegExp(
    String.raw`[\\/]versions[\\/]bundles[\\/]${n}[\\/]claude\.app[\\/]Contents[\\/]MacOS[\\/]claude$`,
  );
function cwe(e) {
  return r.exec(e)?.[1];
}
function Nqn(e) {
  return cwe(e) ?? t(e);
}
function C6t(e) {
  return e.uid === process.getuid?.() && (e.mode & 18) === 0;
}
export { T6t, VAr, UPo, Hqn, A6t, cwe, Nqn, C6t };
