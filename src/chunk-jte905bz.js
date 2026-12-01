// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { um, c5r } from "/$bunfs/root/chunk-xzkd689e.js";
import { _b } from "/$bunfs/root/chunk-2qvzymv8.js";
var fet = "anthropic/devicePassthrough",
  r = ["get_device_info", "device_bash", "list_devices", "sync_files"],
  _ = "Claude_Browser__",
  n = 128,
  zEs = 1,
  a = f(() => u({ v: x(zEs), tool: o().min(1).max(n), target: ce().optional() }));
function yCo(t) {
  let e = a().safeParse(t);
  if (!e.success) return;
  let s = c5r(e.data.target);
  return s === void 0 ? void 0 : { v: e.data.v, tool: um(e.data.tool, n), target: s };
}
var c = r.map(_b),
  i = `${_b(_)}_`;
function l(t) {
  let e = `${_b(t)}_`;
  return c.some((s) => e.startsWith(`${s}_`));
}
var E = new Set([
    "computer_request_access",
    "computer_request_full_control",
    "device_request_folder_access",
    "device_request_delete_permission",
  ]),
  p = "device_bash";
function KEs(t) {
  let e = t.lastIndexOf("__"),
    s = e === -1 ? t : t.slice(e + 2);
  return E.has(s) || t === p || `__${t}`.endsWith("__Claude_Browser__request_access");
}
function czd(t, e) {
  return e === "desktop_app" || Bmt(t);
}
function Bmt(t) {
  return !l(t) && !`${_b(t)}_`.startsWith(i) && !KEs(t);
}
export { fet, zEs, yCo, KEs, czd, Bmt };
