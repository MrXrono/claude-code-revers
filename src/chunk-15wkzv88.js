// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $s, eY, Ovt, Rd, In, ZP } from "/$bunfs/root/chunk-jcvt2azr.js";
import { $e, JW, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { but, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Joo } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { Xqs, tpa, Jqs, Qqs, Zqs, e4s, TZn } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { yzr, sJl, iJl, bNt, fJt } from "/$bunfs/root/chunk-hhwe9pcj.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { nC, r0, HIe, w6 } from "/$bunfs/root/chunk-8xgdh2e3.js";
var _ = [iJl, yzr];
function dfn(e) {
  if (e === null)
    return {
      tagsRead: !1,
      rcChild: !1,
      projectThreadChild: !1,
      attended: !1,
      mayBeAttended: !0,
      fork: !1,
    };
  let r = !1;
  r = e.includes("hearth-rc-child");
  let n = e.includes(sJl);
  return {
    tagsRead: !0,
    rcChild: n,
    projectThreadChild: r,
    attended: e.some((l) => _.includes(l)) && !n && !e.includes(fJt),
    mayBeAttended: !n && !r && !e.includes(fJt),
    fork: e.includes(bNt),
  };
}
function Lwo(e) {
  return !e.tagsRead || !e.mayBeAttended;
}
var E = "bot_protected_tengu_curious_moon";
function Pcr(e, r) {
  return (r === "attach" ? e.projectThreadChild : Lwo(e) || e.fork) && X(E, { safe: !0 });
}
function Ocr(e) {
  if (Xqs() || Jqs() || (e === "spawn" && TZn())) return !0;
  return Zqs() || e4s() || (e === "spawn" && Qqs());
}
function Icr(e) {
  let r = e.roles.rcChild && !e.modePinned && Xqs(),
    n = r && tpa() && Joo(e.settings()),
    l = e.roles.attended,
    a = !1,
    s = !1,
    m = !1;
  (l = l || e.roles.projectThreadChild),
    (a = e.roles.projectThreadChild && Qqs()),
    (s = e.roles.projectThreadChild && Zqs()),
    (m = e.roles.projectThreadChild && e4s());
  let R = l && Jqs();
  return {
    autoDefault: r,
    autoOverSettings: n,
    artifact: R,
    machineSettings: a,
    autoCompact: s,
    projectsEntrypoint: m,
    cliEntrypoint: e.roles.mayBeAttended && TZn(),
  };
}
var c = "2.1.270",
  g = f(() =>
    u({
      minVersion: o()
        .refine((e) => e === "" || w6(e))
        .optional(),
    }),
  );
function h() {
  let { value: e, source: r } = In("tengu_bridge_min_version", { minVersion: c });
  if (r === "disabled") return null;
  if (r === "fallback" && !$s()) return { minVersion: c, unknown: "unanswered" };
  let n = g().safeParse(e);
  if (!n.success) return { minVersion: c, unknown: "malformed" };
  let l = n.data.minVersion;
  return { minVersion: l && nC(l, c) ? l : c, unknown: null };
}
function Ijd(
  e = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION,
) {
  let r = h();
  if (r === null) return null;
  if (r0(HIe(e), r.minVersion))
    return `Your version of Claude Code (${e}) is too old for Remote Control.
Version ${r.minVersion} or higher is required. Run \`claude update\` to update.`;
  return null;
}
function nZe(
  e = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION,
) {
  let r = h();
  if (r === null)
    return but() === "no-telemetry"
      ? {
          reason: "floor_unreachable",
          message: `This computer's Claude Code (${e}) cannot take a session started remotely on it: the version such sessions require cannot be received while feature-flag evaluation is off (DISABLE_TELEMETRY or DO_NOT_TRACK is set).`,
        }
      : null;
  switch (r.unknown) {
    case "unanswered":
      return {
        reason: "floor_unanswered",
        message: `This computer's Claude Code (${e}) cannot take a session started remotely on it: the version such sessions require has not been received from the server.`,
      };
    case "malformed":
      return {
        reason: "floor_malformed",
        message: `This computer's Claude Code (${e}) cannot take a session started remotely on it: the version such sessions require could not be read.`,
      };
    case null:
      if (r0(HIe(e), r.minVersion))
        return {
          reason: "below_floor",
          message: `This computer's Claude Code (${e}) is below the version a session started remotely on it requires (${r.minVersion}). Run \`claude update\` to update.`,
        };
      return null;
  }
}
var b = 1e4,
  p = 500;
async function Vvi(
  e,
  r,
  n,
  l = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION,
) {
  try {
    if (!Rd() || !Ovt()) return e;
    n.inFlight ??= ZP()
      .catch((a) => t(`[bridge:floor] Flag refresh failed: ${d(a)}`, { level: "error" }))
      .finally(() => {
        n.inFlight = void 0;
      });
    for (let a = 0; a < b && !r.aborted; a += p) {
      await G(p, r);
      let s = h();
      if (r.aborted || s === null) break;
      if (s.unknown !== "unanswered") return nZe(l);
      if (n.inFlight === void 0 && !eY()) break;
    }
  } catch (a) {
    if ($e(a) || a instanceof JW)
      t(`[bridge:floor] Hold ended without an answer: ${d(a)}`, { level: "error" });
    else i(a);
  }
  return e;
}
function Kjn(e, r) {
  if (e === null) return r.reason !== "floor_unreachable";
  return dfn(e).projectThreadChild;
}
export { dfn, Lwo, Pcr, Ocr, Icr, Ijd, nZe, Vvi, Kjn };
