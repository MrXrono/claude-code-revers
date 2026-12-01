// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mt, YNl } from "/$bunfs/root/chunk-80fdvzwc.js";
var Gfs = {
    create: "Cloud session created",
    attach: "Attached to cloud session",
    move: "Cloud session created",
    hidden: "Cloud session created (deleted if you leave it empty)",
  },
  zfs = " \xB7 code here or at ";
function n(e, s) {
  return `${Gfs[e]}${zfs}${s}`;
}
function Mlr(e, s, o) {
  let t = n(e, s);
  return o ? YNl(e, s, t) : Mt(t, "info");
}
export { Gfs, zfs, Mlr };
