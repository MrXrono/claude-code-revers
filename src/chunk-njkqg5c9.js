// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tg, Vn } from "/$bunfs/root/chunk-km97xqf9.js";
import { xQ, Ben } from "/$bunfs/root/chunk-gtkb116k.js";
import { Jht, DP, hc, sb, II } from "/$bunfs/root/chunk-80fdvzwc.js";
function d(e) {
  return e !== void 0 && tg(e)
    ? {
        kind: "unresolved",
        reason: "Its marketplace is a folder whose catalog could not be read, or lists it no more.",
      }
    : { kind: "copy" };
}
async function Qmi(e, o) {
  let [r, l] = await Promise.all([II(e, o), hc(o)]),
    n = l[Vn(e).marketplace ?? ""]?.source;
  if (r === null) return d(n);
  let { source: t } = r.entry,
    c = Jht(t, n);
  if (typeof t !== "string" || !c) return { kind: "copy" };
  let i = sb(r.marketplaceInstallLocation) === void 0 ? "workspace" : "system",
    a = await xQ(e, r.marketplaceInstallLocation, t, l, DP(), o, i);
  return a.kind === "ok"
    ? { kind: "folder", path: a.entryPath }
    : { kind: "unresolved", reason: Ben(a, r.marketplaceInstallLocation, t).message };
}
export { Qmi };
