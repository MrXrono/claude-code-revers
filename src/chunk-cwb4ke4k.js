// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cee } from "/$bunfs/root/chunk-j1694q4f.js";
import { Rs, Toe, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { cie, Vu } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Jwn, B2 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { bTn, jde } from "/$bunfs/root/chunk-ny8905g4.js";
import { basename as p, dirname as y } from "path";
function f(s, o, n) {
  let r = new Set();
  for (let [t, a] of o.dirsById) for (let u of a) if (Vu(B2(u)) === s) r.add(t);
  return {
    isListed: r.size > 0,
    copy: n.find((t) => t.bucket === o.bucket && t.pluginId !== void 0 && r.has(t.pluginId)),
  };
}
function l8a(...[s, o, n, ...r]) {
  return o.lastCompleteList !== null && n !== null && Hho(s, o, n, ...r) === "local_copy_wins"
    ? f(Vu(s), o.lastCompleteList, n).copy?.pluginName
    : void 0;
}
function Hho(s, { accountListing: o, lastCompleteList: n }, r, t, a) {
  try {
    if (!bTn()) return "sync_not_armed";
    if (!jde() || cee()) return "sync_off";
    if (o === "refused") return "listing_refused";
    if (n === null || r === null) return "unknown";
    let u = Vu(s),
      { isListed: m, copy: d } = f(u, n, r);
    if (!m) return "absent_from_listing";
    switch (d?.outcome) {
      case void 0: {
        let l = t.find((c) => {
          let e = Jwn(c);
          return e !== void 0 && p(y(e)) === n.bucket && Vu(B2(e)) === u;
        });
        switch (l?.type) {
          case void 0:
            return "no_copy_at_load";
          case "path-not-found":
            return l.errno === void 0 ? "no_copy_at_load" : "folder_load_failed";
          case "generic-error":
            return l.guardHookRefused ? "guard_hook_refused" : "folder_load_failed";
          default:
            return "folder_load_failed";
        }
      }
      case "held_back":
        return "held_back";
      case "not_loaded": {
        let l = Toe(d.pluginName, Rs);
        if (a.some((e) => e.type === "synced-plugin-shadowed" && e.source === l))
          return "local_copy_wins";
        if (d.managed) return "not_loaded";
        if (r.find((e) => Ft(e.pluginName) === Ft(d.pluginName)) !== d) return "same_name";
        if (t.some((e) => cie(e) && e.source === l)) return "dependency_unmet";
        return d.defaultOff ? "default_off" : "not_loaded";
      }
      case "loaded":
        return "unknown";
    }
  } catch (u) {
    return (J("warn", "plugins_sync_absence_unreadable"), i(u), "unknown");
  }
}
export { l8a, Hho };
