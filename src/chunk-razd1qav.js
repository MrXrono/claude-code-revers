// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Tf, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ee, VB } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe, xIe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
function K9s(e, n) {
  return e !== void 0 && Number.isInteger(e) && e >= 6 && e <= n ? e : 6;
}
var xPe = {
  first: 5,
  permissionRequestRenames: 6,
  readAllowLarge: 7,
  editOriginalFile: 8,
  containerSearchTools: 9,
  managedHookCall: 10,
  keptBackgroundCommands: 11,
  readCallsByToolUseId: 12,
  repoRulesReadHere: 13,
  repoRulesOnRenders: 14,
  repoRulesOnUploads: 15,
  whichCopyAsk: 16,
  runAnswersKept: 17,
  repoHooksListing: 18,
  readOutputDropsFileUnchanged: 19,
  shellDirectoryHeld: 20,
  pluginHttpHookCall: 21,
  hookConditionCall: 22,
  attachedComputerPermissionRequest: 23,
  httpHookFlagLists: 24,
  pluginHttpHookFlagLists: 25,
  startOnlyFilesOfCall: 26,
  stageFileConnectorChecksMade: 27,
  machineMcpTasks: 28,
  hookTranscript: 29,
  managedHttpHookCall: 30,
  shellDirectoryHeldOfAnyName: 31,
  hookTranscriptInMemory: 32,
  stageFileBrowserDownloads: 33,
  skillHookHttp: 34,
  pluginsUnreadMark: 35,
  readFileAnchorAndOffset: 36,
  cardDirectory: 37,
  attachedComputerWholeRequest: 38,
  fetchIntoProjectFolder: 39,
  projectFilesInMemory: 40,
  stageFileDesktopBrowserDownloads: 41,
};
function vva() {
  return xPe.machineMcpTasks;
}
var g = xPe.attachedComputerPermissionRequest,
  a = Math.max(...Object.values(xPe)),
  c = { [xe]: { [xIe]: xPe.readAllowLarge } };
function V9s(e, n) {
  return e === Ee && VB in n ? hn(n, [VB]) : n;
}
function Ald(e, n, o) {
  let r = V9s(e, o);
  return e === Ee && VB in n ? { ...r, [VB]: n[VB] } : r;
}
function Cld(e, n, o) {
  let r = c[e] ?? {},
    t = V9s(e, n),
    i = Object.keys(r).filter((s) => o < (r[s] ?? 0) && s in t);
  return i.length === 0 ? t : hn(t, i);
}
var Uqo = { version: a, min_version: K9s(void 0, a) },
  vQ = { version: Uqo.version, min_version: 1 },
  Rld = { ...vQ, version: xPe.machineMcpTasks - 1 },
  Hoo = f(() =>
    Ne({ version: Tf().min(1), min_version: Tf().min(1) }).refine(
      ({ version: e, min_version: n }) => n <= e,
    ),
  );
function iOn(e) {
  return Hoo().safeParse(e).data;
}
function akt(e, n) {
  if (n.version < e.min_version) return { kind: "peer_too_old" };
  return e.version < n.min_version
    ? { kind: "self_too_old" }
    : { kind: "agreed", version: Math.min(e.version, n.version) };
}
export { K9s, xPe, vva, V9s, Ald, Cld, Uqo, vQ, Rld, Hoo, iOn, akt };
