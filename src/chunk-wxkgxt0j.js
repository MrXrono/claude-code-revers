// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, Cl, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Rt, kn, _o, Nx, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { TC, hx } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Wyr } from "/$bunfs/root/chunk-6x5d0dka.js";
import { randomUUID as o } from "crypto";
var t =
  "You can continue now. Continue the task you were working on when the usage limit was reached; do not repeat work that is already complete.";
function Lpl(e) {
  return e === t;
}
function OSe() {
  return Rt() && kn()?.billingType !== "usage_based" && Ls() && Cl() && !jn() && !Zt();
}
function iqt(e) {
  return TC(e) && e.rateLimitType === "five_hour" && OSe();
}
var i = [
  "five_hour",
  "seven_day",
  "seven_day_overage_included",
  "seven_day_opus",
  "seven_day_sonnet",
];
function JEo(e) {
  return TC(e) && e.rateLimitType !== void 0 && i.includes(e.rateLimitType) && OSe();
}
function WZe() {
  return Wyr(_o(), Nx());
}
function GZe() {
  hx({
    agentId: at(),
    mode: "prompt",
    priority: "later",
    value: t,
    uuid: o(),
    origin: { kind: "auto-continuation" },
    isMeta: !0,
    skipSlashCommands: !0,
  });
}
export { Lpl, OSe, iqt, JEo, WZe, GZe };
