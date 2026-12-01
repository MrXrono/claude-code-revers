// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ap, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { B, qW, Lfe, HV } from "/$bunfs/root/chunk-j1694q4f.js";
import { GD, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Vs } from "/$bunfs/root/chunk-yjb511s0.js";
import { XA } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { Sm, xw, EH, ap } from "/$bunfs/root/chunk-dp4gr656.js";
import { xJs } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { Zt, OOe, Qd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Pz } from "/$bunfs/root/chunk-fpen4vnx.js";
import { VY, mfe, pTe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { QR } from "/$bunfs/root/chunk-92yg74mg.js";
import { X4 } from "/$bunfs/root/chunk-gex1cjhc.js";
import { orn } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { Uw, SNo, o0e } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { Ay } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { W3 } from "/$bunfs/root/chunk-abj28dzx.js";
import { S_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { Y, Kke } from "/$bunfs/root/chunk-t7bdwc06.js";
import { _Ir, dDt, VLl, SIr, zu, Tq, Zl, Ure, Uk, vu, ate } from "/$bunfs/root/chunk-80fdvzwc.js";
import { kwt } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { w8, v4e, E4e, u5, QPt, DSe, gmt } from "/$bunfs/root/chunk-chzqfgbf.js";
import { SDi, Qpl, Mpe } from "/$bunfs/root/chunk-xhph73x6.js";
import { RDe, ire, xDe, ZPt } from "/$bunfs/root/chunk-00y4nv93.js";
import { lS, zJ } from "/$bunfs/root/chunk-qtqktx6d.js";
import { kPe, Mp, e7 } from "/$bunfs/root/chunk-3z3czdbc.js";
import { mR } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { spawn as H } from "child_process";
import { randomUUID as W } from "crypto";
import { existsSync as N, statSync as L } from "fs";
import { realpath as M } from "fs/promises";
import { homedir as G } from "os";
import { basename as j, dirname as U, join as J } from "path";
async function oks() {
  let r = await Ap("claude"),
    e = S_()[0],
    [n, c] = await Promise.all([r ? M(r).catch(() => r) : null, e ? M(e).catch(() => e) : null]);
  if (r && (c === null || n !== c)) return e7({ cmd: r, prefixArgs: [], target: r });
  return Mp();
}
var q = Symbol("staff, over Remote Control");
function z(r) {
  if (zJ(r)) return "not_owner";
  let e = r.submittedFromComposer;
  return lS(e) ? e : "not_typed";
}
function K(r, ...e) {
  if (r !== q && !lS(r)) throw Error("Can't restart automatically. Type /restart at the prompt.");
  return E4e(...e);
}
var P = (r) => ({
    type: "system",
    subtype: "local_command",
    content: r,
    level: "info",
    timestamp: new Date().toISOString(),
    uuid: W(),
    isMeta: !1,
  }),
  D = se(new Map(), (r) => r.clear());
function Q(r, e) {
  let n = (a, u) => (l("tengu_update_refused", { foreground: p(a) }), u),
    c = "To use the installed version, exit and start Claude Code again";
  if (QPt(r) !== void 0) {
    let u = Zl(),
      m = zu();
    if (u || m === null || Tq())
      return n(
        u ? "saving_off" : "not_written",
        "Can't restart this session. It isn't saved to disk, so a restart would lose it. Nothing was changed. To use the installed version, exit and start Claude Code again. You may not be able to resume this session.",
      );
    if (Ure() !== 0)
      return n(
        "write_failed",
        "Couldn't save this session to disk, so nothing was restarted. If you exit now, you may not be able to resume all of it.",
      );
    if (e === void 0) {
      let f = D.get(m);
      if (f === void 0)
        try {
          f = L(m).size > 0 ? void 0 : "empty";
        } catch {
          f = "missing";
        }
      if (f !== void 0)
        return (
          D.set(m, f),
          n(
            "gone",
            f === "empty"
              ? "Can't restart this session. It isn't saved to disk, so a restart would lose it. Nothing was changed. To use the installed version, exit and start Claude Code again. You may not be able to resume this session."
              : "Can't restart this session. Its saved file can't be found and may have been moved or deleted. You can keep working here, or run /export to save a copy of the conversation before you exit.",
          )
        );
    }
  }
  let v = gmt();
  if (!N(v))
    return n(
      "no_folder",
      `Can't restart this session here. Its folder, ${XA(Ms(v))}, can't be found. Nothing was changed. To use the installed version, exit and start Claude Code in the folder you want to work in, then run /resume and press Ctrl+A to show all projects.`,
    );
  let w = HV().map((a) => a.trim()),
    S = w.find((a, u) => {
      let m = w[u - 1];
      if ((m !== "--settings" && m !== "--mcp-config") || a === "" || a.startsWith("{")) return !1;
      try {
        let f = m === "--settings" && !QR(a) ? GD(re(), a).resolvedPath : a;
        return !L(f).isFile();
      } catch {
        return !0;
      }
    });
  if (S !== void 0)
    return (
      l("tengu_update_refused_launch_file", {}),
      n(
        "launch_file",
        `Can't restart this session. It was started with ${XA(Ms(S))}, which can't be read now. Nothing was changed. To use the installed version, exit and start Claude Code again, then run /resume.`,
      )
    );
  if (_c()?.bridgeSessionId)
    return n(
      "remote_control",
      "Can't restart while Remote Control is connected. To use the installed version, exit and start Claude Code again, then run /resume.",
    );
  if (!N(Mp().target))
    return n(
      "no_launcher",
      "Can't restart. The installed version wasn't found. To check your installs, run /doctor.",
    );
  let b = SIr(_Ir);
  if (b !== void 0)
    return n(
      "above_max_version",
      `Can't restart on the installed version. Version ${b} is on hold, so this session is staying on ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}. Nothing was changed.`,
    );
  return;
}
var IGd = async (r, e) => {
  if (mR()) return { type: "text", value: "/restart isn't available in this environment." };
  let n = z(e);
  if (n === "not_owner")
    return (
      l("tengu_update_refused", { not_owner: !0 }),
      l("tengu_update_refused_not_owner", {}),
      { type: "text", value: "/restart isn't available over Remote Control." }
    );
  let c = Zt() ? s.CLAUDE_JOB_DIR : void 0;
  if (Zt() && (!OOe() || !c)) {
    l("tengu_update_refused", { bg_session: !0 });
    let t = OOe() ? null : Uw();
    return {
      type: "text",
      value: t
        ? `This is a background session \u2014 press \u2190 to detach, then run \`claude respawn ${t}\` to restart it on the latest build.`
        : "This is a background session \u2014 press \u2190 to detach, then run `claude respawn <id>` to restart it on the latest build (the id is in the agents view).",
    };
  }
  if (!c) {
    let t = zu(),
      C = J(Ay(gmt()), `${B()}.jsonl`);
    if (t && t !== C) {
      l("tengu_update_refused", { transcript_path_drift: !0 });
      let y = XA(Ms(gmt())),
        A = U(t),
        g = await pTe(t),
        o = g && (VY(g.tail, "relocated", "relocatedCwd") ?? mfe(g.head, "cwd"));
      return {
        type: "text",
        value: `Can't restart from here \u2014 ${o && Ay(o) === A ? `this session belongs to ${XA(Ms(o))} but is running in ${y}` : `this session is running in ${y} but its transcript is in ${XA(Ms(A))}`}. Restart manually with --resume to continue on the latest version.`,
      };
    }
  }
  let v = (t) => {
      if (!Mpe(e.taskRegistry.all())) return;
      return (
        l("tengu_update_refused", { active_tasks: !0, ...(t && { deferred: t }) }),
        "Can't restart while work is running in the background. Wait for it to finish or stop it in /tasks, then try again."
      );
    },
    w = (t) => {
      let C = ire(Y(e), qW());
      if (C.length === 0) return v(t);
      l("tengu_update_refused", { uncarriable: !0 });
      let y = Zl() || Tq() ? "" : " (add --continue to return to this conversation)";
      return `Can't switch to the new version from inside this session \u2014 it has restrictions a restart can't carry over (${C.join("; ")}). Nothing was changed; exit and start claude again for the new version${y}.`;
    },
    S = c ? v() : w();
  if (S !== void 0) return { type: "text", value: S };
  if (c) {
    let t = j(c);
    await u5(e.messages, e.storageV5);
    let C = await rn(vu(), 30000, "session flush").then(
      () => !0,
      () => !1,
    );
    if (Tq()) return { type: "text", value: "Can't restart. This session isn't being saved." };
    if (!C)
      return (
        l("tengu_update_refused", { bg_flush_failed: !0 }),
        {
          type: "text",
          value: "Couldn't save the session, so nothing restarted. Try /restart again in a moment.",
        }
      );
    let y = await oks(),
      A = v(!0);
    if (A !== void 0) return { type: "text", value: A };
    let g = W3(kwt({ ...process.env }));
    for (let o of orn) delete g[o];
    delete g.CLAUDE_JOB_DIR;
    for (let o of Object.keys(g)) if (o.startsWith("CLAUDE_BG_")) delete g[o];
    l("tengu_update_bg_respawn", { carried_comment_monitor: SDi() && Qpl(e.taskRegistry.all()) });
    try {
      let o = H(y.cmd, [...y.prefixArgs, "respawn", t], {
        detached: !0,
        stdio: "ignore",
        windowsHide: !0,
        env: g,
        cwd: G(),
      });
      Pz(o.pid),
        o.on("error", (I) => {
          i(I);
        }),
        o.unref();
    } catch (o) {
      return (
        i(o),
        l("tengu_update_refused", { bg_spawn_failed: !0 }),
        {
          type: "text",
          value: `Couldn't restart automatically \u2014 press \u2190 to detach, then run \`claude respawn ${t}\` to restart it on the latest build.`,
        }
      );
    }
    return {
      type: "text",
      value: `Restarting this session on the latest version\u2026 If it doesn't come back within a minute, run \`claude respawn ${t}\` from a terminal.`,
    };
  }
  if (n === "not_typed")
    return (
      l("tengu_update_refused", { foreground: p(n) }),
      l("tengu_update_refused_not_typed", {}),
      { type: "text", value: "Can't restart automatically. Type /restart at the prompt." }
    );
  let b = Q(e.messages, e.storageV5);
  if (b !== void 0) return { type: "text", value: b };
  await u5(e.messages, e.storageV5);
  let a = w(!0);
  if (a !== void 0) return { type: "text", value: a };
  let u = Y(e),
    m = [...RDe(u, Kke(e)), ...xDe(u, Lfe())],
    f = pu() ? void 0 : e.getAppState().teamContext?.teamName;
  await DSe();
  let O = w(!0);
  if (O !== void 0) return { type: "text", value: O };
  let h = _c(),
    k = h?.bridgeSessionId,
    F = h?.getLastSequenceNum(),
    x = h?.outboundOnly,
    V = h?.sessionGroupingId;
  if (k)
    e.setAppState((t) =>
      t.replBridgeSkipNextArchive ? t : { ...t, replBridgeSkipNextArchive: !0 },
    ),
      h.writeSdkMessages([xJs("Switching to latest Claude Code\u2026 reconnecting", B())]),
      await rn(h.flush(), 2000, "bridge flush").catch(() => {}),
      await h.teardown({ skipArchive: !0 });
  let _ = {};
  if (f) {
    _.CLAUDE_INTERNAL_ASSISTANT_TEAM_NAME = f;
    let { sessionListId: t } = So().taskList;
    if (t) _.CLAUDE_INTERNAL_SESSION_TASK_LIST_ID = t;
  }
  Object.assign(_, X4()),
    Object.assign(_, ZPt(u.additionalWorkingDirectories)),
    Object.assign(_, o0e(k, F, x, V, SNo(h, ate())) ?? {});
  let T = Mp(),
    E = await w8(e.messages, "relaunch", {}, e.storageV5),
    R = QPt(e.messages) !== void 0;
  if (R && !E) {
    try {
      await Uk(
        [
          ...e.messages,
          P(`<${Sm}>/restart</${Sm}>
<${xw}>restart</${xw}>
<${EH}></${EH}>`),
          P(
            `<${ap}>${VLl({ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION, dDt(T.target))}</${ap}>`,
          ),
        ],
        void 0,
        void 0,
        void 0,
        e.storageV5,
      );
    } catch (t) {
      i(t);
    }
    await u5(e.messages, e.storageV5);
  }
  l(R ? "tengu_update_relaunch" : "tengu_update_relaunch_fresh", {
    from_version: Qd(
      {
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
    ),
    target_version: Qd(_Ir(T.target)),
    native_install: kPe(),
  });
  try {
    return await K(
      n,
      E,
      {
        launcher: T,
        freshIfNoTranscript: !R,
        extraArgs: m,
        proactivity: { proactivityLevel: e.getProactivityLevel(), toolPermissionContext: u },
        env: Object.keys(_).length > 0 ? _ : void 0,
        preSpawn: () => {
          process.stdout.write(
            R && Ure() !== 0
              ? Pe.dim(`
Claude's last response couldn't be saved, so it may be missing.

`)
              : `
`,
          );
        },
      },
      e.storageV5,
    );
  } catch (t) {
    if (!E) throw t;
    return (
      i(t),
      {
        type: "text",
        value: Vs(e.session)
          ? v4e("Couldn't restart Claude Code (detail withheld on this connection).", d(t))
          : `Couldn't restart Claude Code: ${d(t)}.`,
      }
    );
  }
};
export { oks, IGd };
