// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rtr } from "/$bunfs/root/chunk-k1gc2pt9.js";
import { n$n } from "/$bunfs/root/chunk-h93bay9x.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var n = "com.anthropic.claudecode",
  r = "ClaudeCode",
  Sin = `HKLM\\SOFTWARE\\Policies\\${r}`,
  qns = `HKCU\\SOFTWARE\\Policies\\${r}`,
  cfo = "Settings";
var Yns = 5000,
  Mdi = 60000,
  J1a = 2097152,
  rWt = "/mnt/c/Windows/System32/reg.exe";
var aCd = "unable to find the specified registry key or value",
  s0 = "/mnt/c/Program Files/ClaudeCode",
  o = se({ isCoworkCloud: void 0 }, (e) => {
    e.isCoworkCloud = void 0;
  });
function ufo() {
  if (o.isCoworkCloud === void 0) {
    let e = process.env.CLAUDE_CODE_ENTRYPOINT;
    o.isCoworkCloud = rtr.some((t) => t === e);
  }
  return o.isCoworkCloud;
}
function lCd() {
  (o.isCoworkCloud = void 0), ufo();
}
function ffo() {
  let e = ufo();
  if (process.env.WSL_DISTRO_NAME && !e) return !0;
  try {
    let t = Gt("fs").readFileSync("/proc/version", "utf8").toLowerCase();
    return n$n(t);
  } catch {
    return !1;
  }
}
var Q1a = {
  path: `/Library/Managed Preferences/${n}.plist`,
  label: "device-level managed preferences",
};
function Xns() {
  return Q1a.path;
}
export { Sin, qns, cfo, Yns, Mdi, J1a, rWt, aCd, s0, ufo, lCd, ffo, Q1a, Xns };
