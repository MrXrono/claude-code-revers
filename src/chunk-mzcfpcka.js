// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Kl } from "/$bunfs/root/chunk-br9k2f97.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var GKr = "in-process";
class btd {
  captured = null;
  cliOverride = null;
  setCliOverride(e) {
    this.cliOverride = e;
  }
  capture(e) {
    this.captured = e;
  }
  replaceWith(e) {
    (this.captured = e), (this.cliOverride = null);
  }
}
var aFd = new W(() => new btd());
function o() {
  return aFd.of(F().host);
}
function uqd(e) {
  o().setCliOverride(e);
}
function gga() {
  return o().cliOverride;
}
function yga(e) {
  o().replaceWith(e), t(`[TeammateModeSnapshot] CLI override cleared, new mode: ${e}`);
}
function _ga() {
  return o().captured !== null;
}
function v5s() {
  let e = o();
  if (e.cliOverride)
    e.capture(e.cliOverride), t(`[TeammateModeSnapshot] Captured from CLI override: ${e.captured}`);
  else
    e.capture(Kl("teammateMode", GKr).value),
      t(`[TeammateModeSnapshot] Captured from config: ${e.captured}`);
}
function nto() {
  let e = o();
  if (e.captured === null)
    i(
      Error(
        "getTeammateModeFromSnapshot called before capture - this indicates an initialization bug",
      ),
    ),
      v5s();
  return e.captured ?? GKr;
}
export { GKr, btd, aFd, uqd, gga, yga, _ga, v5s, nto };
