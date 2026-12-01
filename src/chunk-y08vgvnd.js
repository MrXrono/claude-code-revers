// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pA } from "/$bunfs/root/chunk-cvwep0y9.js";
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { Wn, AEt, PD, vdt, e6, RQr, loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { MEt } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function Mue(e, r) {
  if (e.length + r.length > 256) return pA(r, pA(e, i));
  let _ = nr(E),
    t = `${e.length}:${e}${r}`,
    o = _.get(t);
  if (o === void 0) {
    if (_.size >= 256) _.clear();
    (o = pA(r, pA(e, i))), _.set(t, o);
  }
  return o;
}
var i = "00000000-0000-0000-0000-000000000000",
  E = new W(() => new Map()),
  VLn = new Ue(() => ({}));
function Cbd(e) {
  return loe(e) === AEt;
}
var y0a = `mcp__${Wn}__Claude_Browser__file_upload`,
  qLn = `mcp__${Wn}__device_list_dir`,
  yQr = `mcp__${Wn}__get_device_info`;
function Rbd(e, r) {
  return !1;
}
var _0a = [PD, qLn, vdt, e6],
  S0a = [yQr, `mcp__${Wn}__list_devices`, ..._0a],
  c = [
    "claude_in_chrome",
    "claude_browser",
    "claude_preview",
    "claude_code_ios_simulator",
    "claude_code_android_emulator",
    "computer_use",
    "framebuffer",
    "plugins",
    "skills",
    "mcp_registry",
    "scheduled_tasks",
    "cowork",
    "session_info",
    "dispatch",
    "remote_devices",
    "ccd_directory",
  ],
  S = new Set([
    "workspace",
    "terminal",
    "office",
    "visualize",
    "window_halo",
    "dev_debug",
    "ccd_session",
    MEt,
  ]);
function n(e) {
  return e
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .toLowerCase()
    .replace(/-/g, "_");
}
var s = ["claude_browser"];
function s7o(e, r = s) {
  let _ = n(e);
  return r.find((t) => n(t) === _) ?? null;
}
function xbd(e, r = s) {
  if (RQr.has(e)) return !0;
  if (s7o(e, r) !== null) return !1;
  let _ = n(e);
  return S.has(_) || c.some((t) => _.startsWith(t));
}
export { Mue, VLn, Cbd, y0a, qLn, yQr, Rbd, _0a, S0a, s7o, xbd };
