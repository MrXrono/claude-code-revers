// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Xz } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Gb } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { EUe, fut } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { Lie, Qm, V_, Er, In, S, sDn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { YO } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { kYr } from "/$bunfs/root/chunk-2npg8zf5.js";
import { BAa, GAa, vIn } from "/$bunfs/root/chunk-b1p4b5bv.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var i = "tengu_foamy_crane",
  t = se({ isOn: !1 }, (e) => {
    e.isOn = !1;
  });
function a() {
  return Boolean(s.CLAUDE_JOB_DIR && !s.CLAUDE_CODE_SESSION_KIND) || Le(process.env[EUe]);
}
function _() {
  return Boolean(s.CLAUDE_CODE_SESSION_KIND) && process.env[fut] !== "1";
}
function o() {
  let { BUN_ENABLE_CRASH_REPORTING: e, BUN_CRASH_REPORT_URL: n } = process.env;
  return e === "" || ui(e) || n === "";
}
function _ll() {
  return (
    Gb() ||
    Xz() !== null ||
    sDn() ||
    ve() !== "firstParty" ||
    !_l() ||
    Lie() ||
    Boolean(s.ANTHROPIC_API_KEY || s.CLAUDE_CODE_OAUTH_TOKEN || Qm()) ||
    o() ||
    process.env.BUN_CRASH_REPORT_URL !== void 0 ||
    Boolean(process.env.BUN_OPTIONS?.includes("--no-crash-report-upload"))
  );
}
function r() {
  if (!t.isOn) return;
  try {
    if (
      vIn() &&
      S(i, !0) === !0 &&
      !o() &&
      V_() &&
      Xg(() => !a() && !_() && !GAa() && !o() && _l() && !Lie() && V_()) &&
      In(BAa, !1, { ownAnswerOnly: !0 }).value === !0
    ) {
      globalThis.Bun?.ant?.enableCrashReportUpload?.();
      return;
    }
  } catch {}
  try {
    globalThis.Bun?.ant?.disableCrashReportUpload?.();
  } catch {}
}
function u(e) {
  return /^(_?CLAUDE_|ANTHROPIC_|BUN_|DISABLE_|DO_NOT_TRACK$|CI$)/.test(e.toUpperCase());
}
function l(e) {
  if (e === void 0 || u(e)) r();
}
function Sll() {
  (t.isOn = !0), r(), kYr(l), YO(r), Er(r);
}
export { _ll, Sll };
