// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { sZr, iZr, vrn, EKe, lae, R7o, yZ, tvd, nvd } from "/$bunfs/root/chunk-pjr6yk99.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { execFile as p } from "child_process";
var y = se({ tail: Promise.resolve() }, (e) => {
  e.tail = Promise.resolve();
});
var m = 1e4,
  RHa = 250,
  d = [R7o, 36],
  i = null,
  h;
function J6d() {
  return h === !0;
}
function Q6d() {
  return yZ().lastKnown;
}
function Z6d(e) {
  yZ().lastKnown = e;
}
function l(e, { onlyAnsweredAbsence: t = !1, timeout: a = m } = {}) {
  return new Promise((o) => {
    try {
      p(
        "security",
        ["find-generic-password", "-a", lae(), "-w", "-s", e],
        { encoding: "utf-8", timeout: a, windowsHide: !0 },
        (r, s) => {
          let c = Boolean(r && "killed" in r && r.killed),
            n = !t || !r || d.includes(r.code);
          o(c || !n ? null : { stdout: r ? null : s?.trim() || null });
        },
      );
    } catch {
      o(null);
    }
  });
}
function xHa() {
  let e = Zn();
  if (i || e) return;
  let t = yZ(),
    a = t.generation;
  return;
}
async function C7o(e) {
  if (!i) return;
  await (e === void 0 ? i : ue(i, e));
}
function Pri() {
  yZ().legacyApiKeyPrefetch = null;
}
export { RHa, J6d, Q6d, Z6d, xHa, C7o, Pri };
