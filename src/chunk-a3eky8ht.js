// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { wfa, bfa, kfa } from "/$bunfs/root/chunk-h4ftnyhr.js";
function d6e(e, o) {
  if (e !== "launched_from_home") return {};
  try {
    return {
      ...(wfa(o) && { only_refused_by: w("windows_profile_on_mount_without_drive") }),
      ...(bfa(o) && { on_volume_mounted_twice: !0 }),
      ...(kfa(o) && { mount_source_unread: !0 }),
    };
  } catch (r) {
    return (i(H(r)), {});
  }
}
export { d6e };
