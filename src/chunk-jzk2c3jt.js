// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
function dwo() {
  let n = Me.getFsReadConfig(),
    e = Me.getFsWriteConfig(),
    d = Me.getNetworkRestrictionConfig(),
    i = e.allowOnly.length > 0;
  return [
    { id: "excluded_commands", entries: Me.getExcludedCommands() },
    { id: "reads_denied", entries: n.denyOnly },
    { id: "reads_allowed_anyway", entries: n.denyOnly.length > 0 ? (n.allowWithinDeny ?? []) : [] },
    { id: "writes_allowed", entries: e.allowOnly },
    { id: "writes_denied", entries: i ? e.denyWithinAllow : [] },
    { id: "writes_allowed_anyway", entries: i ? (e.allowWithinDeny ?? []) : [] },
    { id: "hosts_allowed", entries: d.allowedHosts ?? [] },
    { id: "hosts_denied", entries: d.deniedHosts ?? [] },
    { id: "unix_sockets_allowed", entries: Me.getAllowUnixSockets() ?? [] },
  ];
}
export { dwo };
