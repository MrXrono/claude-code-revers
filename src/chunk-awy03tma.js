// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ME } from "/$bunfs/root/chunk-j1694q4f.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { YEt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { OP, CC, W8, LT, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { F8a } from "/$bunfs/root/chunk-k8av99wm.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
function Vho() {
  return W8(Wn);
}
async function Igi() {
  await Promise.all([OP(), YEt()]);
}
function Mgi(e, r) {
  return F8a(r.scope) && !Ri(e);
}
function TRt(e, r) {
  return Mgi(e, r) && !t(r);
}
function t(e) {
  return import.meta
    .require("/$bunfs/root/chunk-zmj0s8bc.js")
    .mcpClientModule()
    .isFirstPartyDesignServerConfig(e);
}
function Dgi(e) {
  switch (e.type) {
    case void 0:
    case "stdio":
    case "http":
    case "sse":
    case "ws":
      return !0;
    case "sdk":
    case "sse-ide":
    case "ws-ide":
    case "claudeai-proxy":
      return !1;
  }
}
function i(e) {
  return Object.assign(CC(), io(e, Dgi));
}
async function Lgi({ storageV5: e } = {}) {
  if (ME() || Zn()) return { configs: CC(), deniedBySettings: !1 };
  await Igi();
  let { servers: r } = await LT({}, { purpose: "deviceBridge", storageV5: e });
  return { configs: i(r), deniedBySettings: Vho() };
}
async function vrr(e = {}) {
  let { configs: r, deniedBySettings: o } = await Lgi(e);
  return o ? CC() : r;
}
export { Vho, Igi, Mgi, TRt, Dgi, Lgi, vrr };
