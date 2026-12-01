// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { yYo, Elt, Eao, oY, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Cu } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Um, ge, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
var sFe = [
  "theme",
  "editorMode",
  "verbose",
  "preferredNotifChannel",
  "autoCompactEnabled",
  "autoScrollEnabled",
  "fileCheckpointingEnabled",
  "showTurnDuration",
  "showMessageTimestamps",
  "terminalProgressBarEnabled",
  "todoFeatureEnabled",
  "teammateMode",
  "remoteControlAtStartup",
  "autoUploadSessions",
  "inputNeededNotifEnabled",
  "agentPushNotifEnabled",
];
function Kl(o, s, r) {
  let i = rs();
  for (let e = i.length - 1; e >= 0; e--) {
    let t = i[e],
      n = ge(t)?.[o];
    if (Cu(n, r ? [r] : []) === void 0) continue;
    if (t === "projectSettings" && i.includes("userSettings") && Um()) continue;
    return { value: n, source: t };
  }
  if (sFe.includes(o)) {
    let e = o,
      t = _e()[e];
    if (t !== void 0 && t !== oY[e]) {
      let n = yYo(e) ? Eao(e, t) : Elt(e, t);
      if (n !== void 0) return { value: n, source: "legacyGlobalConfig" };
    }
  }
  return { value: s, source: "default" };
}
function mD({ error: o }) {
  if (o) ir().saveFailed.emit();
}
function Uge(o, s, r) {
  pr("userSettings", { [o]: s }, void 0, r).then(mD);
}
export { sFe, Kl, mD, Uge };
