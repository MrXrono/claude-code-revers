// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { Ate } from "/$bunfs/root/chunk-hsn2pzgc.js";
function u(e) {
  if (!Array.isArray(e)) return [];
  let n = Ate(),
    s = [];
  for (let o of e) {
    let i = n.safeParse(o);
    if (i.success) s.push(i.data);
    else
      t(`[SwarmPermissionPoller] Dropping malformed permissionUpdate entry: ${i.error.message}`, {
        level: "warn",
      });
  }
  return s;
}
function Tkr(e) {
  So().teamPermissions.pending.set(e.requestId, e),
    t(`[SwarmPermissionPoller] Registered callback for request ${e.requestId}`);
}
function hRo(e) {
  So().teamPermissions.pending.delete(e),
    t(`[SwarmPermissionPoller] Unregistered callback for request ${e}`);
}
function Owl(e) {
  return So().teamPermissions.pending.has(e);
}
function Iwl() {
  So().teamPermissions.clear();
}
var d = !0,
  aAs =
    "Your team lead's answer to this request could not be verified, so it was not used and the request did not go ahead. If the team lead restarted, asking again will not help, and the person must start a new teammate.";
function a(e, n) {
  let s = n.toolUseId === void 0 ? d : n.toolUseId === e.toolUseId,
    o = n.approvedRequest,
    i = o === void 0 ? d : o.tool_use_id === e.toolUseId && o.tool_name === e.toolName,
    r = o === void 0 ? d : o.input_digest === e.inputDigest;
  if (!s || !i) return "mismatch";
  if (!r) return "input_digest_mismatch";
  return n.toolUseId === void 0 || o === void 0 ? "unbound" : "bound";
}
function gRo(e) {
  let n = So().teamPermissions.pending,
    s = n.get(e.requestId);
  if (!s)
    return (
      t(`[SwarmPermissionPoller] No callback registered for mailbox response ${y(e.requestId)}`), !1
    );
  if ((n.delete(e.requestId), e.unverified === !0))
    return (
      t(`[SwarmPermissionPoller] Refusing unverified verdict for request ${y(e.requestId)}`, {
        level: "warn",
      }),
      s.onRefuse(aAs, "unverified"),
      !0
    );
  let o = a(s, e);
  if (o === "mismatch" || o === "input_digest_mismatch") {
    let i = e.approvedRequest,
      r = e.decision === "approved" ? "approval" : "denial",
      l =
        o === "input_digest_mismatch"
          ? `this ${y(s.toolName)} call (${y(s.toolUseId)}), but its input digest differs`
          : `${i ? `${y(i.tool_name)} (${y(i.tool_use_id)})` : y(e.toolUseId)}, not this ${y(s.toolName)} call (${y(s.toolUseId)})`;
    return (
      t(
        `[SwarmPermissionPoller] Refusing ${r} for request ${y(e.requestId)}: the leader answered ${l}`,
        { level: "warn" },
      ),
      s.onRefuse(`The ${r} did not describe this tool call, so it was refused.`, r),
      !0
    );
  }
  if (
    (t(
      `[SwarmPermissionPoller] Processing mailbox response for request ${y(e.requestId)}: ${e.decision} (${o})`,
    ),
    o === "unbound")
  )
    s.onUnboundVerdict();
  if (e.decision === "approved") {
    let i = u(e.permissionUpdates),
      r = e.updatedInput;
    s.onAllow(r, i);
  } else s.onReject(e.feedback);
  return !0;
}
function Mwl(e) {
  So().teamPermissions.pendingSandbox.set(e.requestId, e),
    t(`[SwarmPermissionPoller] Registered sandbox callback for request ${e.requestId}`);
}
function Dwl(e) {
  return So().teamPermissions.pendingSandbox.has(e);
}
function Lwl(e) {
  let n = So().teamPermissions.pendingSandbox,
    s = n.get(e.requestId);
  if (!s)
    return (
      t(`[SwarmPermissionPoller] No sandbox callback registered for request ${y(e.requestId)}`), !1
    );
  if ((n.delete(e.requestId), s.host !== e.host))
    return (
      t(
        `[SwarmPermissionPoller] Refusing sandbox ${e.allow === !0 ? "allow" : "deny"} for request ${y(e.requestId)}: the leader answered for ${y(e.host)}, not ${y(s.host)}`,
        { level: "warn" },
      ),
      s.resolve(!1),
      !0
    );
  return (
    t(
      `[SwarmPermissionPoller] Processing sandbox response for request ${y(e.requestId)}: allow=${y(e.allow)}`,
    ),
    s.resolve(e.allow),
    !0
  );
}
export { Tkr, hRo, Owl, Iwl, aAs, gRo, Mwl, Dwl, Lwl };
