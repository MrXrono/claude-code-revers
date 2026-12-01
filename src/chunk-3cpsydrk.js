// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Vge, Ftn } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Uat } from "/$bunfs/root/chunk-pwjrdk19.js";
import { fd, DBo } from "/$bunfs/root/chunk-jgkena3t.js";
import { Uea } from "/$bunfs/root/chunk-nmxv13n0.js";
function Mvi() {
  if (!Uea()) return "off";
  try {
    return S("tengu_vast_tulip", !1) === !0 ? "enforce" : "observe";
  } catch {
    return (
      t("tool host attestation: reading tengu_vast_tulip threw; observing", { level: "warn" }),
      "observe"
    );
  }
}
function s(e) {
  let o = Uat(),
    { status: r, meetsLevel: n, configException: i } = Ftn(e, o, { isCloudWorker: !1 });
  return {
    status: r,
    verdict: !o.enforce ? "not_policed" : n ? "pass" : i ? "config_exception" : "below_floor",
  };
}
function IBe(e) {
  let o = Mvi();
  return o === "off" ? void 0 : { mode: o, ...s(Vge(e)) };
}
function qqe(e) {
  return e?.mode === "enforce" && e.verdict === "below_floor";
}
function Ecr() {
  let e = IBe("UNSPECIFIED");
  return { attestation: e, heldBack: qqe(e) };
}
function Stl(e) {
  try {
    e?.(DBo, fd["repository_trust.served_calls.unattested"]);
  } catch (o) {
    t(`[remote-tools] the notice sink threw on ${DBo}: ${d(o)}`, { level: "error" });
  }
}
export { Mvi, IBe, qqe, Ecr, Stl };
