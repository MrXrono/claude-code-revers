// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { AM, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { El, NH, tS } from "/$bunfs/root/chunk-16659z4r.js";
import { Pc, Die, fl } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Azn } from "/$bunfs/root/chunk-hpwpww6x.js";
import { I7t } from "/$bunfs/root/chunk-ny8905g4.js";
function d() {
  let { source: o } = fl();
  return o === "CLAUDE_CODE_OAUTH_TOKEN" || o === "CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR";
}
var p = () => fl().source === "CCR_OAUTH_TOKEN_FILE" && AM() && Pc();
var u = () => NH() && !tS() && Pc() && (d() || p());
var Zgr = () => Die() && !jn() && ((El() && fl().source === "CLAUDE_CODE_OAUTH_TOKEN") || u());
var rMi = (o) => o.find((m) => m !== !1) || void 0;
var l = () => I7t() || Zgr();
var qfl = () => (s.CLAUDE_CODE_REMOTE ? "cloud-session" : "signed-out");
var eyr = () =>
  rMi([
    ve() !== "firstParty" && "third-party",
    Zn() && "bare",
    gt() && "traffic-off",
    !Pn(Azn) && "policy",
    !l() && qfl(),
  ]);
export { rMi, Zgr, qfl, eyr };
