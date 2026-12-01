// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { e2 } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Sv } from "/$bunfs/root/chunk-qeqysmdn.js";
import { gce } from "/$bunfs/root/chunk-bt4xbhzm.js";
import { m0e } from "/$bunfs/root/chunk-5j7qx0vc.js";
import { qYe } from "/$bunfs/root/chunk-y5anenxk.js";
var Uko = 48;
function FWd(t) {
  if (!qYe()) return null;
  let n = t.get(gce);
  return { subscribe: (e) => n.onRunningScriptsChange(e), getSnapshot: () => n.runningScripts(Sv) };
}
function $Wd(t) {
  if (!qYe()) return null;
  let n = t.get(gce);
  return { subscribe: (e) => n.onScriptTicksChange(e2(e)), getSnapshot: () => n.scriptTicks(Sv) };
}
function nxi(t, n) {
  if (!pe()) return null;
  let e = [...t.values()].sort((r, u) => i(r) - i(u) || r.evalId - u.evalId),
    c = e[0] === void 0 ? 0 : i(e[0]),
    o = e
      .map((r) => ({ phase: i(r), text: m0e(r.description, n) }))
      .filter(({ text: r }) => r !== ""),
    s = o[0];
  if (s === void 0 || s.phase !== c) return null;
  let p = Ot(s.text, Uko);
  return o.length === 1 ? p : `${p} +${o.length - 1} more`;
}
function oxi(t) {
  if (!pe()) return !1;
  return [...t.values()].some((n) => i(n) === 0);
}
function i(t) {
  return t.late ? 2 : t.startedAt === void 0 ? 1 : 0;
}
export { Uko, FWd, $Wd, nxi, oxi };
