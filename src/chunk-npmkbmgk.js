// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { XZs, aYo, cH, In } from "/$bunfs/root/chunk-jcvt2azr.js";
import { S7e } from "/$bunfs/root/chunk-5e0we5q3.js";
import { createHash as g } from "crypto";
function hVt() {
  let { value: e, source: r } = In(S7e, null);
  return { flag: n(e), source: r };
}
function n(e) {
  let { flag: r, problem: o } = XZs(e);
  if (o !== void 0)
    t(`org-config gate: ${S7e} is malformed (${o}); treating as off`, { level: "warn" });
  return r;
}
async function VRi(e, r, o) {
  let a = await aYo(S7e, null, e, r, o);
  return a.served ? { flag: n(a.value), source: "payload" } : void 0;
}
function DWd(e = hVt, r = cH) {
  let { flag: o, source: a } = e();
  return o.enabled || (a === "fallback" && r());
}
function qRi(e) {
  let r = g("sha256").update(`org_config_gate:${e}`).digest("hex");
  return parseInt(r.slice(0, 8), 16) % 100;
}
function YRi(e, r) {
  return e.enabled && r < e.percent;
}
export { hVt, VRi, DWd, qRi, YRi };
