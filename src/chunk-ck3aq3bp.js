// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bCs } from "/$bunfs/root/chunk-8sd355dd.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { KMi } from "/$bunfs/root/chunk-fpre9bxd.js";
function EGd(e) {
  let r = ta(),
    d = r.lastSentPreferredDeviceId,
    i =
      r.browserHints !== void 0 &&
      r.browserHints.preferredDeviceId === void 0 &&
      d !== void 0 &&
      e.preferredDeviceId === d;
  (r.lastSentPreferredDeviceId = e.preferredDeviceId),
    (r.browserHints =
      e.preferredDeviceId === void 0 && e.localDeviceIds.length === 0
        ? void 0
        : i
          ? { ...e, preferredDeviceId: void 0 }
          : e),
    t(
      `[Claude in Chrome] browser hints: preferred=${e.preferredDeviceId?.slice(0, 8) ?? "none"} local=${e.localDeviceIds.length}${i ? " (re-send; in-session pick stands)" : ""}`,
    );
  let n = r.bridgeBinding;
  if (
    n &&
    e.preferredDeviceId !== void 0 &&
    e.preferredDeviceId !== d &&
    n.socketClient.getSelectedDeviceId?.() !== e.preferredDeviceId
  )
    bCs(n.socketClient);
  KMi(r);
}
function jMi(e) {
  let r = ta(),
    d = r.browserHints;
  if (!d || d.preferredDeviceId === void 0 || d.preferredDeviceId === e) return;
  (r.browserHints = { ...d, preferredDeviceId: void 0 }), KMi(r);
}
function WMi(e) {
  return ta().browserHints?.preferredDeviceId ?? e();
}
function GMi() {
  let e = ta().browserHints;
  if (!e) return;
  return new Map(e.localDeviceIds.map((r) => [r, "live"]));
}
function zMi() {
  return ta().browserHints?.hostPlatform;
}
export { EGd, jMi, WMi, GMi, zMi };
