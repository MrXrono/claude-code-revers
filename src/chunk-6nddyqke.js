// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { oF } from "/$bunfs/root/chunk-146dcaqz.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function qc(t, e) {
  let o =
    typeof e === "object" && e !== null && "action" in e
      ? String(e.action)
      : typeof e === "object" && e !== null
        ? Object.keys(e).slice(0, 3).join(",")
        : String(e);
  throw new A(
    `Artifact ${t}: no arm for ${o} (routing table and handler disagree)`,
    "Artifact action routing table and handler disagree",
  );
}
var r = 500,
  Bhl = 4000;
function HF(t, e = r) {
  let o = Array.isArray(t) ? t.slice(0, e) : [],
    n = o.filter(k);
  return {
    rows: n,
    unreadable: o.length - n.length,
    pastCap: Array.isArray(t) ? t.length - o.length : 0,
  };
}
function Ree(t, e) {
  return oF(
    typeof t === "string" ? t : typeof t === "number" || typeof t === "boolean" ? String(t) : "",
    e,
  );
}
export { qc, Bhl, HF, Ree };
