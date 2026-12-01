// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, BCt, Bis, Pfi, Fy, k0, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A, H, b, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ho, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { lB, f7t, z0e } from "/$bunfs/root/chunk-xmnesbqk.js";
import { HA, DAn, Sse } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { Mv, jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Yi, ml } from "/$bunfs/root/chunk-16659z4r.js";
import { Wn, mdo } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { _Te, o } from "/$bunfs/root/chunk-43ad939j.js";
import { kne, _r } from "/$bunfs/root/chunk-xzkd689e.js";
import { I8, jF, yRr, I6e, rVi, YMt, Dre, kDt, _Hs, uL } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fnn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gm } from "/$bunfs/root/chunk-c06abttg.js";
import { Bi } from "/$bunfs/root/chunk-dbp7h2th.js";
import { S5l } from "/$bunfs/root/chunk-annz7vqe.js";
import { a7 } from "/$bunfs/root/chunk-f933qxrf.js";
import { cB } from "/$bunfs/root/chunk-n78ecyxc.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { If } from "/$bunfs/root/chunk-4he3ta8c.js";
import { rbe, bw } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Kbe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { Gge } from "/$bunfs/root/chunk-yhn4vepf.js";
import { oUi, Okr } from "/$bunfs/root/chunk-ktvab8pr.js";
import { SEn } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { mXn, bVl } from "/$bunfs/root/chunk-ffezph1r.js";
import { k_i } from "/$bunfs/root/chunk-wrsrh29w.js";
import { Xvr } from "/$bunfs/root/chunk-0z4xys0p.js";
import { WUi } from "/$bunfs/root/chunk-mxywjcc7.js";
import { ycr } from "/$bunfs/root/chunk-12k3c0r7.js";
import { zKt } from "/$bunfs/root/chunk-pstnd4bg.js";
import { SVt, Vmr } from "/$bunfs/root/chunk-yt714bg6.js";
import { qS } from "/$bunfs/root/chunk-jeb5c2z1.js";
import { ure } from "/$bunfs/root/chunk-44bfj2b9.js";
import { twe } from "/$bunfs/root/chunk-g7jvbd92.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { $O } from "/$bunfs/root/chunk-w7egdcfq.js";
import { gse } from "/$bunfs/root/chunk-px5mn7p7.js";
import { T7l } from "/$bunfs/root/chunk-erpdbkdk.js";
import { _4 } from "/$bunfs/root/chunk-afpj92cd.js";
import { w9e, Of, Ken } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { Qen } from "/$bunfs/root/chunk-npy2k0zt.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { To, go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { Pp, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { open as se, unlink as G } from "fs/promises";
import { dirname as X, join as x } from "path";
var OUn = 64,
  K = 262144,
  ie = new Set(["ELOOP", "ENXIO"]);
function IUn(e) {
  return e.normalize("NFC");
}
function Uho() {
  return (
    k0() === null && Yi() && _4(s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND)
  );
}
function Bho(e) {
  let r = BCt();
  return (
    r.size > 0 &&
    e.some(({ fileUuid: l, name: u }) => {
      let n = r.get(IUn(u));
      return n !== void 0 && n.fileUuid !== l.toLowerCase();
    })
  );
}
function cgi(e) {
  return e.length > 0 && Uho() && (Bis() !== "done" || Bho(e));
}
var F = ".placed-by-name.json";
function Z() {
  let e = HA();
  return [
    e,
    ...(k0() === null
      ? Sse()
          .map((r) => x(r, B()))
          .filter((r) => r !== e)
      : []),
  ].map((r) => x(r, F));
}
async function ae(e) {
  if (X(e) === DAn()) {
    await G(x(e, F));
    return;
  }
  let r = await lB(e, 0);
  if (typeof r !== "string")
    try {
      if ((await f7t(r)) === !0) await G(x(r.at, F));
    } finally {
      await r.release();
    }
}
async function prr() {
  if (Bis() !== "done") {
    J("warn", "turn_handoff_files_by_name_table", {
      state: "not_stored",
      error_code: w("table_unread"),
    });
    return;
  }
  try {
    let e = await z0e(HA());
    try {
      await Po(x(e.at, F), y([...BCt()]), 384);
    } finally {
      await e.release();
    }
    await Promise.allSettled(
      Z()
        .slice(1)
        .map((r) => ae(X(r))),
    );
  } catch (e) {
    J("warn", "turn_handoff_files_by_name_table", {
      state: "not_stored",
      error_code: Zo(e) ?? w("unknown"),
    });
  }
}
function le(e) {
  if (!Array.isArray(e) || e.length !== 2) return !1;
  let [r, l] = e;
  if (typeof r !== "string" || !De(l)) return !1;
  let { path: u, fileUuid: n, dev: m, ino: d, mtimeMs: c, size: _, sha256: h, ambiguous: p } = l;
  return (
    typeof u === "string" &&
    typeof n === "string" &&
    [m, d, c, _].every((f) => typeof f === "number" && Number.isFinite(f)) &&
    typeof h === "string" &&
    (p === void 0 || p === !0)
  );
}
function mrr() {
  let e = Bis();
  if (e !== void 0) return e === "done" ? Promise.resolve() : e;
  let r = de().then((l) => {
    if ((Pfi(l.state === "table_unread" ? void 0 : "done"), l.state !== "table_absent"))
      J("info", "turn_handoff_files_by_name_table", l);
  });
  return (Pfi(r), r);
}
async function de() {
  let [e, ...r] = Z(),
    l = await Y(e);
  if (l.state !== "table_absent") return l;
  for (let u of r) {
    let n = await Y(u);
    if (n.state === "table_read") return n;
  }
  return l;
}
async function Y(e) {
  let r;
  try {
    let n = await se(e, Lr | Ho);
    try {
      let m = await n.stat(),
        d = m.isFile() && m.size <= K ? await Mv(n, K, m.size) : void 0;
      r = d === void 0 || d.overLimit ? void 0 : te(d.bytes.toString("utf8"));
    } finally {
      await n.close();
    }
  } catch (n) {
    let m = b(n);
    return {
      state:
        m === "ENOENT"
          ? "table_absent"
          : m === void 0 || ie.has(m)
            ? "table_damaged"
            : "table_unread",
      rows: 0,
    };
  }
  if (!Array.isArray(r) || r.length > OUn || !r.every(le))
    return { state: "table_damaged", rows: 0 };
  let l = BCt(),
    u = [...l];
  l.clear();
  for (let [n, m] of r) {
    let { path: d, fileUuid: c, dev: _, ino: h, mtimeMs: p, size: f, sha256: S, ambiguous: g } = m;
    l.set(n, {
      path: d,
      fileUuid: c.toLowerCase(),
      dev: _,
      ino: h,
      mtimeMs: p,
      size: f,
      sha256: S,
      ...(g && { ambiguous: g }),
      fromEarlierProcess: !0,
    });
  }
  for (let [n, m] of u) l.delete(n), l.set(n, m);
  for (let n of [...l.keys()].slice(0, Math.max(0, l.size - OUn))) l.delete(n);
  return { state: "table_read", rows: r.length };
}
var jho = "tengu_shimmying_grove",
  d8a = [
    "claude_spawn_failed",
    "claude_start_recovered",
    "claude_subprocess_exited_unexpectedly",
    "cloud_session_read_failed",
    "direct_event_dropped",
    "extension_activation_failed",
    "extension_error_uncaught",
    "extension_update_activated",
    "panel_load_failed",
    "resume_precheck",
    "session_list_load_failed",
    "session_list_loaded",
    "session_load_completed",
    "session_load_initiated",
    "settings_save_in_place",
    "sign_in_paste_turned_down",
    "sign_in_paths_compared",
    "sign_in_view_checked",
    "stored_login_withheld",
  ],
  c8a = 32;
function u8a(e, r, l) {
  return {
    event_type: "ClaudeCodeInternalEvent",
    event_data: Fnn.toJSON({
      event_id: r.event_id,
      event_name: `tengu_vscode_${r.name}`,
      client_timestamp: new Date(r.occurred_at_ms),
      session_id: e.session_id,
      entrypoint: "claude-vscode",
      client_type: "claude-vscode",
      env: {
        version: e.extension_version,
        version_base: ce(e.extension_version),
        platform: e.platform,
        arch: e.arch,
      },
      additional_metadata: Buffer.from(
        JSON.stringify({
          ...r.fields,
          ide: { appName: e.app_name, version: e.host_version },
          extensionVersion: e.extension_version,
          ...(l !== void 0 && { route: l }),
        }),
      ).toString("base64"),
    }),
  };
}
function ce(e) {
  let r = e.match(/^\d+\.\d+\.\d+(?:-[a-z]+)?/);
  return r ? r[0] : void 0;
}
var me = new Set([...zKt, "remote_mobile"]);
function f8a(e, r) {
  return (r === "desktop_app") === e;
}
function p8a(e) {
  if (!e.sdkUrl || !e.remoteSessionId || (e.environmentKind !== void 0 && !e.grantedRunnerChild))
    return { admitted: !1, reason: "not_managed_cloud_worker" };
  if (e.entrypoint !== void 0 && !e.markedDesktopAppHosted && !me.has(e.entrypoint))
    return { admitted: !1, reason: "entrypoint" };
  if (e.channelOff) return { admitted: !1, reason: "session_channel_off" };
  if (e.hermetic) return { admitted: !1, reason: "hermetic" };
  return { admitted: !0 };
}
var ue = 1e4,
  pe = 2000;
class hrr {
  #o = !1;
  #e = !1;
  take() {
    let e = !this.#o;
    return ((this.#o = !0), e);
  }
  owe() {
    this.#e = !0;
  }
  takeOwed() {
    let e = this.#e;
    return ((this.#e = !1), e);
  }
}
function fe(e) {
  let r = e.get(kDt).reason();
  return r !== void 0 && r !== "not_ready";
}
function kdn(e) {
  return e.get(bw).entries().length === 0 && !fe(e);
}
function sds(e) {
  let r = e.toolState.get(bw),
    l = e.toolState.get(hrr).takeOwed() || e.askedAgain;
  if (
    !Of() ||
    !w9e() ||
    (!e.toolState.get(I8).anyAdopted() &&
      e.mcpClients.some(
        (c) =>
          c.name === Wn && (c.type === "connected" || c.type === "cached" || c.type === "disabled"),
      )) ||
    !kdn(e.toolState) ||
    Ken()
  )
    return null;
  let u = !r.hasAnnouncedThisLife() && e.toolState.get(hrr).take();
  if (!u && !l) return null;
  let n = Date.now(),
    m = new AbortController(),
    d = e.toolState.get(ure);
  return (
    Promise.race([e.ended, d.noAnnounce()]).then(() => m.abort()),
    YMt(r, m.signal, e.waitMs ?? (u ? ue : pe)).then((c) => {
      let _ = d.noAnnounceAnswer();
      t(
        `[remote-tools] held ${u ? "the first turn" : "a turn"} ${Date.now() - n} ms for the desktop app's announce: ${c === "slice" ? "none came in time" : c === "aborted" ? (_ === void 0 ? "the worker is ending" : `the session service answered ${_}`) : "an announce or a withdrawal came"}`,
      );
    })
  );
}
var _e = {
  supported: !0,
  refusedInputFields: Okr,
  decidingInputFields: ["command", "run_in_background", "dangerouslyDisableSandbox"],
};
function he() {
  return import.meta.require("/$bunfs/root/chunk-46v2pj18.js").PowerShellTool;
}
function W(e, r) {
  let l = he(),
    u = oUi({
      edition: r?.powershell?.edition ?? null,
      buildTools: [],
      onWindows: !0,
      backgroundRuns: !1,
    }),
    n = ge(l.inputSchema, ["run_in_background"]).extend({
      [_r]: o()
        .optional()
        .describe(
          "Optional. Names the attached computer this runs on \u2014 the attached-machines note says which computers serve PowerShell. While exactly one does it may be omitted and the call runs there; when several do, name one. It never runs in this session's own environment, which has no PowerShell. The result says where it ran.",
        ),
    }),
    m = Object.defineProperties(
      {},
      {
        ...Object.getOwnPropertyDescriptors(l),
        inputSchema: { value: n, enumerable: !0 },
        prompt: { value: async () => u, enumerable: !0 },
        isEnabled: { value: () => !0, enumerable: !0 },
        remoteExecution: { value: _e, enumerable: !0 },
        suppressesAllPermissionUpdates: { value: () => !0, enumerable: !0 },
        call: {
          value: async () => {
            throw new A(
              `PowerShell runs only on ${e}; the session runs it there and it cannot run here.`,
              "session-channel PowerShell tool called without being routed to its machine",
            );
          },
          enumerable: !0,
        },
      },
    );
  return T7l(m);
}
function m8a(e, r) {
  if ($O()) return 0;
  let l = C(r.filter((n) => n.tool === kt).map((n) => n.host));
  if (l.length === 0) return 0;
  let u;
  try {
    u = l.map((n) => ({ tool: W(n, void 0), machine: n }));
  } catch (n) {
    return (i(H(n)), 0);
  }
  return (e.presentUntilAnnounced(u, Kbe), u.length);
}
function ge(e, r) {
  if (!(e instanceof _Te)) throw TypeError("PowerShellTool no longer declares an object schema");
  let l = r.filter((n) => n in e.shape),
    u = Object.fromEntries(l.map((n) => [n, !0]));
  return l.length === 0 ? e : e.omit(u);
}
var Q = [
  {
    name: "get_device_info",
    local_name: "get_device_info",
    description: "Returns info about the device this session is bound to.",
    input_schema: { type: "object", properties: {} },
  },
  ...[
    {
      name: "device_list_dir",
      input_schema: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description:
              "Absolute path of a directory on this device. ~ is expanded on the device. Must be one of the session's folder roots or a subdirectory under one.",
          },
          recursive: {
            description:
              "Walk subdirectories (depth \u2264 5). Default false. The 2000-entry output cap applies regardless.",
            type: "boolean",
          },
        },
        required: ["path"],
      },
    },
    {
      name: "device_stage_files",
      input_schema: {
        type: "object",
        properties: {
          paths: {
            description:
              "Absolute paths on this device, each under one of the session's folder roots. ~ is expanded on the device. Max 50 per call (combined with artifact_ids); \u2264400MB per file, \u2264500MB total per call by default (configurable; error text states the active limit). At least one of paths or artifact_ids is required.",
            minItems: 1,
            maxItems: 50,
            type: "array",
            items: { type: "string" },
          },
          artifact_ids: {
            description:
              "Ids of Cowork artifacts on this device (from list_artifacts) whose current HTML to stage into the container at /mnt/user-data/uploads/cowork-artifacts/<id>/index.html. Use this to read an artifact's existing content before update_artifact. Result entries for artifacts carry artifactId instead of devicePath. On desktops that don't support artifact staging the response omits artifact entries entirely \u2014 treat a missing entry as unsupported, not as an empty artifact.",
            minItems: 1,
            maxItems: 50,
            type: "array",
            items: { type: "string" },
          },
        },
      },
    },
    {
      name: "device_commit_files",
      input_schema: {
        type: "object",
        properties: {
          files: {
            minItems: 1,
            maxItems: 50,
            type: "array",
            items: {
              type: "object",
              properties: {
                fileUuid: {
                  type: "string",
                  description: "file_uuid returned by a prior SendUserFile call for this output.",
                },
                devicePath: {
                  type: "string",
                  description:
                    "Absolute path on this device to write to. ~ is expanded on the device.",
                },
                expectedMtimeMs: {
                  description:
                    "If set, refuse to write when the device file's mtime has changed since this value (use mtimeMs from device_stage_files)",
                  type: "number",
                },
              },
              required: ["fileUuid", "devicePath"],
              additionalProperties: !1,
            },
          },
          force: {
            description: "Bypass the expectedMtimeMs guard. Default false.",
            type: "boolean",
          },
        },
        required: ["files"],
      },
    },
    {
      name: "device_bash",
      input_schema: {
        type: "object",
        properties: {
          command: { type: "string", description: "Shell command to execute (passed to bash -c)." },
          timeout_ms: {
            description: "Timeout in milliseconds. Default 45000.",
            type: "integer",
            exclusiveMinimum: 0,
            maximum: 45000,
          },
        },
        required: ["command"],
      },
    },
  ].map((e) => ({
    ...e,
    local_name: e.name,
    description:
      "Runs on the session's bound desktop device via the bridge; if the device is not connected, calls return an error saying so.",
    hints: { always_load: !0 },
  })),
];
class V extends Error {
  call;
  constructor(e) {
    super("Nothing of this call reached the desktop app, so it did not run.");
    this.call = e;
  }
}
async function q(e, r, l, u) {
  let { toolUseContext: n, canUseTool: m } = l;
  await rVi(e, r, n);
  {
    let {
        callMcpToolWithAutoBackground: d,
        getMcpAutoBackgroundMs: c,
        isMcpCallMovableWithoutTimer: _,
      } = import.meta.require("/$bunfs/root/chunk-42shzcef.js"),
      h = { type: e.mcpInfo?.serverType },
      { isNonInteractiveSession: p } = n.options,
      f = c(h, { isNonInteractiveSession: p }),
      S = () => If().isMovedCallResultAwaited(e, r, n);
    if (
      !n.agentId &&
      n.taskRegistry !== gse &&
      e.name !== Fy() &&
      (f > 0 ||
        _(h, {
          serverName: cB,
          isNonInteractiveSession: p,
          isInnerCall: n.innerCall === !0,
          isResultAwaited: S,
        }))
    ) {
      let g = !1,
        M = !1,
        k = !1,
        P = I6e.of(n.session);
      try {
        return await d({
          async run(T) {
            let v = { signal: T, abort: (E) => n.abortController.abort(E) },
              O = {
                toolUseContext: { ...n, abortController: v },
                async canUseTool(E, R, I, ...L) {
                  M = !0;
                  try {
                    return await m(
                      E,
                      R,
                      I.abortController === v ? { ...I, abortController: n.abortController } : I,
                      ...L,
                    );
                  } finally {
                    M = !1;
                  }
                },
              };
            try {
              let E = await u({
                ...O,
                hasMoved: () => g,
                callServerInstead(R) {
                  if (g) return R({ ...O, values: { ...l.values, alreadyInBackground: !0 } });
                  throw ((k = !0), new V(R));
                },
              });
              return { ...E, data: E.data };
            } catch (E) {
              throw g && T.aborted ? new Ie(Qen) : E;
            }
          },
          serverName: cB,
          toolName: e.mcpInfo?.toolName ?? e.name,
          accountMemoryTool: Gge(e),
          toolUseId: n.toolUseId,
          parentAbortController: n.abortController,
          taskRegistry: n.taskRegistry,
          autoBackgroundMs: f > 0 ? f : null,
          storageV5: n.storageV5,
          credentials: n.credentials,
          hasPendingElicitation: () => M || k,
          isResultAwaited: S,
          scriptWait: n.innerCall ? n.scriptWait : void 0,
          onBackgrounded: () => {
            g = !0;
          },
          foregroundCalls: n.innerCall
            ? void 0
            : {
                add: (T) =>
                  P.add({
                    ...T,
                    backgroundNow: () => {
                      let v = T.backgroundNow();
                      return ((g ||= v), v);
                    },
                  }),
              },
          noticeGate: yRr({
            hookCaller: n.hookCaller,
            hookServesModel: n.hookServesModel,
            pluginUnnamed: n.pluginUnnamed,
          }),
        });
      } catch (T) {
        if (T instanceof V) return T.call(l);
        throw T;
      }
    }
  }
  return u({
    toolUseContext: n,
    canUseTool: m,
    hasMoved: () => !1,
    callServerInstead: (d) => d(l),
  });
}
function ee() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
var ye = {
  serverName: cB,
  scope: "dynamic",
  serverType: "http",
  serverProvenance: "connector",
  source: "dynamic",
  skipPrefix: !1,
  isFirstPartyDesignServer: !1,
  cliOwned: !1,
};
function Te(e, r, l, u, n = []) {
  let m = new Map(n.map((d) => [d.name, d]));
  return [
    ...e
      .entries()
      .toSorted((d, c) => d.name.localeCompare(c.name))
      .flatMap(Se),
    ...e
      .entries()
      .flatMap((d) =>
        [...d.passthrough.values()].map((c) => ({
          tool: z(
            d,
            d.description.kind === "desktop_app" ? be(c, m) : c,
            r?.[c.name],
            d.description.kind === "desktop_app" ? l : void 0,
            u,
            d.description.kind === "desktop_app",
          ),
          machine: d.name,
          ...(c.hints?.reports_uploads === !0 && { reportsUploads: !0 }),
        })),
      ),
  ];
}
function be(e, r) {
  let l = r.get(go(cB, e.name));
  return l === void 0
    ? e
    : {
        ...e,
        annotations: {
          ...e.annotations,
          ...(e.annotations?.readOnlyHint === !0 && { readOnlyHint: l.readOnlyHint }),
          ...(l.isDestructive?.({}) === !0 && { destructiveHint: !0 }),
          ...((e.annotations?.openWorldHint === !1 || l.openWorldHint === !0) && {
            openWorldHint: l.openWorldHint,
          }),
        },
        ...(l.requiresUserInteraction?.() === !0 && {
          hints: { ...e.hints, requires_user_interaction: !0 },
        }),
      };
}
function Se(e) {
  return e.servedTools.has(kt) && !$O()
    ? [{ tool: W(e.name, ycr(e.description.shell)), machine: e.name }]
    : [];
}
function h8a(
  e,
  r = () => {
    return;
  },
  l = () => {
    return;
  },
  u = () => {
    return;
  },
  n = () => D,
) {
  let m = new Map(),
    d;
  return () => {
    let c = e.generation(),
      _ = r(),
      h = l(),
      p = u(),
      f = n(),
      S = f.map((g) => g.inputJSONSchema);
    if (
      d === void 0 ||
      d.generation !== c ||
      d.ceilings !== _ ||
      d.serverAlwaysLoad !== h ||
      d.describedOrigin !== p ||
      !Pp(d.serversSchemas, S)
    ) {
      for (let g of f) m.set(g.name, g);
      d = {
        generation: c,
        ceilings: _,
        serverAlwaysLoad: h,
        describedOrigin: p,
        serversSchemas: S,
        tools: Te(e, _, h, p, [...m.values()]),
      };
    }
    return d.tools;
  };
}
function g8a(e, r, l, u) {
  if (!Of()) return 0;
  let n;
  try {
    let m = u.find((c) => c.name === cB && c.config.scope === "dynamic"),
      d = m === void 0 ? void 0 : twe(m.config).describedOrigin;
    n = Bi(r, (c) => c.tool).flatMap((c) => {
      let _ = To(c.tool);
      return _?.serverName === cB && _.toolName !== void 0
        ? [
            {
              machine: c.host,
              tool: z(
                { name: c.host, description: {} },
                {
                  name: _.toolName,
                  local_name: _.toolName,
                  input_schema: { type: "object" },
                  hints: { always_load: !0 },
                },
                void 0,
                void 0,
                d,
              ),
            },
          ]
        : [];
    });
  } catch (m) {
    return (i(H(m)), 0);
  }
  if (n.length > 0)
    e.presentUntilAnnounced(n, () => r.some((m) => l.adopted(m.tool_use_id) !== void 0));
  return n.length;
}
var D = [];
function y8a(e, r, l) {
  let u;
  e.provideServersOwnTools(() => {
    let { clients: n, tools: m } = l();
    return n.some((d) => d.name === cB && d.config.scope === "dynamic" && d.type === "connected")
      ? m
          .filter((d) => d.mcpInfo?.serverName === cB)
          .map((d) =>
            d.mcpInfo?.listedAsDeliveringFiles !== !0
              ? d
              : {
                  ...d,
                  async call(c, _, ...h) {
                    let p = await d.call(c, _, ...h);
                    try {
                      import.meta
                        .require("/$bunfs/root/chunk-346qcvpp.js")
                        .noteFilesUploadedFromComputer(_.session, d, p.mcpMeta);
                    } catch (f) {
                      i(H(f));
                    }
                    return p;
                  },
                },
          )
      : D;
  }),
    e.presentWhileNonePresented(() => {
      if (!kdn(r) || Ken() || r.get(ure).noAnnounceAnswer() === "device_announce_refused") return D;
      try {
        let { clients: n, tools: m } = l(),
          d = n.find((p) => p.name === cB && p.config.scope === "dynamic");
        if (
          d?.type !== "failed" ||
          uL(d.name, d.config) ||
          m.some((p) => p.mcpInfo?.serverName === cB)
        )
          return D;
        let c = "toolPermissions" in d.config ? d.config.toolPermissions : void 0,
          _ = "alwaysLoad" in d.config ? d.config.alwaysLoad : void 0,
          { describedOrigin: h } = twe(d.config);
        if (u === void 0 || u.ceilings !== c || u.serverAlwaysLoad !== _ || u.describedOrigin !== h)
          u = {
            ceilings: c,
            serverAlwaysLoad: _,
            describedOrigin: h,
            stubs: Q.map((p) => {
              let f = z({ name: "", description: {} }, p, c?.[p.name], _, h);
              return {
                ...f,
                call: (S, g, M, k) =>
                  q(f, S, { toolUseContext: g, canUseTool: M }, async (P) => {
                    let { toolUseContext: T } = P,
                      { toolState: v, toolUseId: O } = T,
                      { signal: E } = T.abortController;
                    if (!E.aborted && kdn(v)) {
                      if (O !== void 0) T.markToolCallRunning?.(O, !1);
                      v.get(ure).askDesktopApp(s.CLAUDE_CODE_WORKER_EPOCH),
                        await sds({
                          toolState: v,
                          mcpClients: T.options.mcpClients,
                          ended: new Promise((N) => E.addEventListener("abort", N, { once: !0 })),
                          askedAgain: !0,
                        });
                    }
                    if (E.aborted) throw new Ie();
                    let R = tn(e.tools(), f.name),
                      I = rbe().remote;
                    if (R !== void 0 && e.machineFor(R) !== void 0 && I !== void 0)
                      return ne(I, P, { tool: R, input: S, parentMessage: k });
                    let L = e.serversOwnTool(f.name);
                    if (L !== void 0 && !oe(T.session, O))
                      return P.callServerInstead((N) =>
                        L.call(S, N.toolUseContext, N.canUseTool, k, N.onProgress, N.values),
                      );
                    let U = v.get(bw).entries()[0],
                      j = Ken() ? "disabled_switch_off" : v.get(kDt).reason();
                    throw new gm(
                      U !== void 0
                        ? e.presentable()
                          ? SVt({ name: U.name, toolName: f.name })
                          : Vmr({ name: U.name, toolName: f.name })
                        : j === void 0 || j === "not_ready"
                          ? qS["refused.computer_away"]()
                          : _Hs(j).join(`
`),
                      "a stand-in for an absent computer's tool was called",
                    );
                  }),
              };
            }),
          };
        return u.stubs;
      } catch (n) {
        return (i(H(n)), D);
      }
    });
}
function z({ name: e, description: r }, l, u, n, m, d = !1) {
  let c = $H({
      name: l.name,
      description: l.description ?? "",
      inputSchema: { ...l.input_schema, type: "object" },
      ...(l.annotations !== void 0 && { annotations: l.annotations }),
      ...(l.hints !== void 0 && { _meta: ve(l.hints, l.name) }),
    }),
    _ = ee().composeMcpTool({
      ...ye,
      describedOrigin: m,
      serverAlwaysLoad: n === !0,
      serverDefersAllTools: n === !1,
      standardKey: a7() ? { key: cB, pinned: !0 } : void 0,
      effectiveMaxPermission: u,
      posesAsAskTool: S5l(l.name),
      listed: c,
      listedLive: d,
      async call(h, p, f, S, g, M) {
        let k = rbe().remote;
        if (r.kind === "desktop_app" && k !== void 0) {
          let P = tn(p.options.tools, _.name) ?? _;
          return q(
            P,
            h,
            { toolUseContext: p, canUseTool: f, onProgress: g, values: M },
            async (T) => {
              let { toolUseContext: v } = T;
              try {
                return await ne(k, T, { tool: P, input: h, parentMessage: S });
              } catch (O) {
                let E = k_i(O) ? v.toolState.get(jF).serversOwnTool(_.name) : void 0;
                if (
                  v.abortController.signal.aborted ||
                  jt() ||
                  !k_i(O) ||
                  oe(v.session, v.toolUseId)
                )
                  throw O;
                if (E === void 0) throw (a("remote_tool_fall_back", "no_server_copy"), O);
                return T.callServerInstead((R) =>
                  ps("remote_tool_fall_back", () =>
                    E.call(h, R.toolUseContext, R.canUseTool, S, R.onProgress, R.values),
                  ),
                );
              }
            },
          );
        }
        throw new A(
          `${l.name} is one of ${e}'s own MCP tools; the session runs it on that machine and it cannot run here.`,
          "session-channel MCP tool called without being routed to its machine",
        );
      },
    });
  if (r.kind === "desktop_app" && l.hints?.reports_uploads === !0)
    Xvr(_, { "anthropic/delivers": !0 });
  return _;
}
function oe(e, r) {
  return r !== void 0 && Dre(e, r);
}
async function ne(
  e,
  { toolUseContext: r, canUseTool: l, hasMoved: u },
  { tool: n, input: m, parentMessage: d },
) {
  let {
      data: c,
      closingLines: _,
      attachments: h,
      structuredContent: p,
      meta: f,
    } = await e.sendDecidedCall({
      tool: n,
      input: m,
      toolUseContext: r,
      canUseTool: l,
      parentMessage: d,
      hasMoved: u,
      route: await e.route(n, m, r),
    }),
    S = (typeof c !== "string" ? c : c === "" ? [] : [{ type: "text", text: c }]).map((P, T) =>
      P.type === "image" && P.source.type === "base64"
        ? { type: "image", data: P.source.data, mimeType: P.source.media_type }
        : (h.find((v) => v.at === T)?.block ?? P),
    ),
    g = SEn(S),
    M = await ee().processMCPResult(
      { content: S, structuredContent: p, ...(f && { _meta: f }) },
      n.mcpInfo?.toolName ?? n.name,
      cB,
      du(r.modelFacts.model),
      n.persistenceThresholdCeiling !== void 0 || r.innerCall === !0,
      r.storageV5,
      r.credentials,
      r.modelFacts.model,
      !1,
      void 0,
      void 0,
      r.toolUseId,
      import.meta
        .require("/$bunfs/root/chunk-t102rhb6.js")
        .mcpResultReader(
          n.mcpInfo?.uiMeta,
          u() || import.meta.require("/$bunfs/root/chunk-ka7rxnza.js").isMcpProgramCall(n.name, r),
        ),
    ),
    k = _.join(`
`);
  return {
    data:
      k === ""
        ? M
        : [
            ...(typeof M === "string" ? [{ type: "text", text: M }] : (M ?? [])),
            { type: "text", text: k },
          ],
    ...((f || p || g) && {
      mcpMeta: {
        ...(f && { _meta: f }),
        ...(p && { structuredContent: p }),
        ...(g && { resourceLinks: g }),
      },
    }),
  };
}
function ve(e, r) {
  return {
    ...(e.search_hint !== void 0 && { [kne.searchHint]: e.search_hint }),
    ...(e.always_load !== void 0 &&
      (!(We() && ml()) || Of()) && {
        [kne.alwaysLoad]: e.always_load && !(bVl() && !mXn(go(cB, r))),
      }),
    ...(e.max_result_size_chars !== void 0 && {
      [kne.maxResultSizeChars]: e.max_result_size_chars,
    }),
    ...(e.requires_user_interaction !== void 0 && {
      [kne.requiresUserInteraction]: e.requires_user_interaction,
    }),
    ...(e.kind !== void 0 && { [mdo.kind]: e.kind }),
    ...(e.server_id !== void 0 && { [mdo.serverId]: e.server_id }),
    ...(e.origin !== void 0 && { [mdo.origin]: e.origin }),
  };
}
var re = 8,
  ugi = 256;
function _8a(e = () => performance.now()) {
  let r = [],
    l = [],
    u = 0,
    n = 0,
    m = !1,
    d = !1,
    c = !1,
    _ = ze();
  return {
    noteStagedRow(h) {
      if (h.mount_path !== WUi) return !1;
      let p = h.content_sha256,
        f = typeof p === "string" && p.length > 0 && p.length <= ugi ? p : null;
      if (f === null) {
        if (!c) (c = !0), J("warn", "home_seed_stage_without_usable_etag", {});
        return !1;
      }
      n++;
      let S = { etag: f, beforeFirstCommand: !m && !d, ordinal: n };
      (r = [...r, S].slice(-re)),
        (l = [...l, { etag: f, ordinal: n, heardAtMs: e(), turnsAtHoldBefore: u }].slice(-re));
      try {
        _.emit(S);
      } catch {
        J("error", "home_seed_announcement_listener_threw", {});
      }
      return !0;
    },
    noteStagedRowRead(h) {
      if (h.mount_path !== WUi) return;
      let p = l.find((f) => f.etag === h.content_sha256);
      if (p === void 0) return { onRecord: !1 };
      return (
        (l = l.filter((f) => f !== p)),
        {
          onRecord: !0,
          ordinal: p.ordinal,
          behindMs: Math.round(e() - p.heardAtMs),
          turnsAtHoldBefore: p.turnsAtHoldBefore,
          turnAtHoldMeanwhile: u > p.turnsAtHoldBefore,
        }
      );
    },
    markTurnAtHold() {
      u++;
    },
    markUserFrameDelivered() {
      d = !0;
    },
    markFirstCommandDequeued() {
      m = !0;
    },
    firstCommandDequeued() {
      return m;
    },
    announcements() {
      return r;
    },
    announcementCount() {
      return n;
    },
    announcementForEtag(h) {
      return r.findLast((p) => p.etag === h);
    },
    announced: { subscribe: _.subscribe },
  };
}
export {
  OUn,
  IUn,
  Uho,
  Bho,
  cgi,
  prr,
  mrr,
  jho,
  d8a,
  c8a,
  u8a,
  f8a,
  p8a,
  hrr,
  kdn,
  sds,
  m8a,
  h8a,
  g8a,
  y8a,
  ugi,
  _8a,
};
