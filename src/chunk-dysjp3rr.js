// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { qb } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { D6 } from "/$bunfs/root/chunk-43b9tehq.js";
import { hu } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { jz, n_, QFn } from "/$bunfs/root/chunk-16659z4r.js";
import { sle } from "/$bunfs/root/chunk-4ja1j94k.js";
import { kUe, SJe, jss, XVe } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Xg } from "/$bunfs/root/chunk-td9w3nc8.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { pZ } from "/$bunfs/root/chunk-tgngjq0q.js";
import { CSd } from "/$bunfs/root/chunk-dkyakv15.js";
import { aZ } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { W3 } from "/$bunfs/root/chunk-abj28dzx.js";
import { w_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Twe, t5e } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { eNt, DGr } from "/$bunfs/root/chunk-4g4070vf.js";
import { ENt } from "/$bunfs/root/chunk-c4k5fp14.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { c9 } from "/$bunfs/root/chunk-c0f92sje.js";
import { bte } from "/$bunfs/root/chunk-h783r0rr.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
import { Ym } from "/$bunfs/root/chunk-a5tssvjj.js";
import { Bg } from "/$bunfs/root/chunk-px5mn7p7.js";
import { Fte } from "/$bunfs/root/chunk-phh1c2sn.js";
import { NJl } from "/$bunfs/root/chunk-9tghngef.js";
import { LZn } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { Mp, e7 } from "/$bunfs/root/chunk-3z3czdbc.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { resolve as y } from "path";
function Ncl() {
  return NS(M);
}
function M() {
  let e = w_();
  if (e)
    throw new bte(
      `${e} \u2014 the teammate is not started unwrapped; fix the launcher setting, then retry`,
    );
  let E = process.env[NJl],
    { cmd: o, prefixArgs: _ } = E
      ? e7({ cmd: E, prefixArgs: [], target: E })
      : Mp({ pinToCurrentBinary: !0 });
  return [o, ..._];
}
function d(e, E) {
  if (E) return "plan";
  if (e === "plan" || e === "dontAsk") return "default";
  return e;
}
function Fcl({
  planModeRequired: e,
  permissionMode: E,
  proactivityLevel: o,
  autoPickedByLevel: _ = !1,
}) {
  if (E === void 0) return [];
  let n = d(E, e ?? !1);
  if (!e && o !== void 0) n = Twe(n, o, _);
  switch (n) {
    case "bypassPermissions":
      return ["--dangerously-skip-permissions"];
    case "acceptEdits":
      return ["--permission-mode acceptEdits"];
    case "auto":
      return ["--permission-mode auto"];
    case "default":
    case "plan":
    case "dontAsk":
    case "bubble":
      return [`--permission-mode ${hu(n)}`];
  }
}
var G = [
  "CLAUDE_CODE_USE_BEDROCK",
  "CLAUDE_CODE_USE_VERTEX",
  "CLAUDE_CODE_USE_FOUNDRY",
  "CLAUDE_CODE_USE_ANTHROPIC_AWS",
  "CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD",
  "CLAUDE_CODE_USE_MANTLE",
  "CLAUDE_CODE_USE_GATEWAY",
  "CLAUDE_CODE_BRIDGE_SETTINGS_BINDING",
  "CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO",
  "ANTHROPIC_AWS_WORKSPACE_ID",
  "ANTHROPIC_AWS_BASE_URL",
  "ANTHROPIC_AWS_API_KEY",
  "CLAUDE_CODE_SKIP_ANTHROPIC_AWS_AUTH",
  "ANTHROPIC_GOOGLE_CLOUD_PROJECT",
  "GOOGLE_CLOUD_PROJECT",
  "ANTHROPIC_GOOGLE_CLOUD_LOCATION",
  "ANTHROPIC_GOOGLE_CLOUD_WORKSPACE_ID",
  "ANTHROPIC_GOOGLE_CLOUD_BASE_URL",
  "CLAUDE_CODE_SKIP_ANTHROPIC_GOOGLE_CLOUD_AUTH",
  "AWS_BEARER_TOKEN_BEDROCK",
  "ANTHROPIC_BEDROCK_MANTLE_BASE_URL",
  "CLAUDE_CODE_SKIP_MANTLE_AUTH",
  "AWS_REGION",
  "AWS_DEFAULT_REGION",
  "AWS_PROFILE",
  "AWS_CONFIG_FILE",
  "AWS_SHARED_CREDENTIALS_FILE",
  "ANTHROPIC_BEDROCK_SERVICE_TIER",
  "CLAUDE_CODE_AUTO_MODE_SERVER",
  "CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS",
  "CLAUDE_CODE_DISABLE_STRUCTURED_OUTPUTS",
  "ANTHROPIC_BEDROCK_REGION_PREFIX",
  "CLAUDE_CODE_SUBAGENT_EFFORT",
  "CLAUDE_CODE_SUBAGENT_MODEL",
  "CLAUDE_CODE_SUBAGENT_MODEL_FORCE",
  "CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL",
  "CLAUDE_CODE_DISABLE_PROACTIVITY",
  "CLAUDE_CODE_DISABLE_FILE_MENTIONS",
  "CLAUDE_CODE_DISABLE_CRON",
  "CLAUDE_CODE_DISABLE_WEB_FETCH",
  "CLAUDE_CODE_WEBFETCH_MCP_TOOL",
  "CLAUDE_CODE_DISABLE_MCP_TASKS",
  "CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES",
  "CLAUDE_CODE_DISABLE_IN_PLACE_DELTAS",
  "CLAUDE_CODE_DISABLE_ULTRATHINK",
  "CLAUDE_CODE_DISABLE_SHIP",
  "DISABLE_COMPACT",
  "CLAUDE_CODE_RESTRICT_PERSONAL_CONFIG",
  "CLAUDE_CODE_HOST_KEEPS_ROUTE",
  "CLAUDE_CODE_HOST_KEPT_ENV",
  "CLAUDE_CODE_STOP_ON_UNUSABLE_PROFILE",
  "CLAUDE_CODE_PERSONAL_CONFIG_FIX",
  "CLAUDE_CODE_MODEL_CATALOG",
  "ANTHROPIC_BASE_URL",
  "CLAUDE_CONFIG_DIR",
  "CLAUDE_CODE_REMOTE",
  "CLAUDE_CODE_REMOTE_MEMORY_DIR",
  "HTTPS_PROXY",
  "https_proxy",
  "HTTP_PROXY",
  "http_proxy",
  "NO_PROXY",
  "no_proxy",
  "CLAUDE_CODE_PROXY_RESOLVES_HOSTS",
  "CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION",
  ...kUe,
  ...uc(SJe),
  ...jss,
  "CLAUDE_CODE_DISABLE_FEATURE_FLAGS",
  "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC",
  "CLAUDE_CODE_HOST_CREDS_FILE",
  "CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST",
  "CLAUDE_CODE_WITHHOLD_PRODUCT_EVENTS",
  "DISABLE_ERROR_REPORTING",
  "DISABLE_GROWTHBOOK",
  "DISABLE_TELEMETRY",
  "DO_NOT_TRACK",
];
function $cl() {
  return NS(h);
}
function h() {
  let e = ["CLAUDECODE=1", "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1"],
    { sessionListId: E } = So().taskList;
  if (E) e.push(`CLAUDE_CODE_TASK_LIST_ID=${Cr([E])}`);
  if (jz()) e.push("CLAUDE_CODE_HOST_GATEWAY_LINEAGE=1");
  if (n_() && !QFn()) e.push("CLAUDE_CODE_OFF_PERSONS_MACHINE=1");
  for (let [r, i] of Object.entries(LZn())) e.push(`${r}=${i}`);
  let o = new Set(XVe(process.env));
  o.delete("CLAUDE_CODE_HOST_CREDS_FILE");
  let _ = W3(process.env);
  for (let r of new Set(G)) {
    if (o.has(r)) continue;
    let i =
      r === "CLAUDE_CODE_AUTO_MODE_SERVER" && Le(_[r])
        ? Xg(() => s.CLAUDE_CODE_AUTO_MODE_SERVER)
        : _[r];
    if (i !== void 0 && i !== "") e.push(`${r}=${Cr([i])}`);
    else if (process.env[r] !== i) e.push(`${r}=''`);
  }
  let n = ENt(),
    p = n.profile ?? Xg(pZ) ?? "",
    a = n.profile ? aZ()?.dir : Xg(() => s.ANTHROPIC_CONFIG_DIR?.trim());
  e.push(`ANTHROPIC_PROFILE=${Cr([p])}`), e.push(`ANTHROPIC_CONFIG_DIR=${Cr([a ? y(a) : ""])}`);
  let S = process.env.CLAUDE_SECURESTORAGE_CONFIG_DIR;
  if (S !== void 0) e.push(`CLAUDE_SECURESTORAGE_CONFIG_DIR=${Cr([S])}`);
  let L = s.CLAUDE_CODE_AUTO_MODE_TIER;
  if (L !== void 0) e.push(`CLAUDE_CODE_AUTO_MODE_TIER=${Cr([L])}`);
  return (
    e.push(
      `CLAUDE_CODE_ATTRIBUTION_PROJECT=${Cr([s.CLAUDE_CODE_ATTRIBUTION_PROJECT ?? ""])}`,
      `CLAUDE_PROJECT_UUID=${Cr([(s.CLAUDE_CODE_REMOTE && s.CLAUDE_PROJECT_UUID) || ""])}`,
      `CLAUDE_CODE_SPEND_PROJECT=${Cr([(s.CLAUDE_CODE_REMOTE && s.CLAUDE_CODE_SPEND_PROJECT) || ""])}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API=${s.CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API ? "1" : "''"}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION=${s.CLAUDE_CODE_USER_DELEGATED_SESSION ? "1" : "''"}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION_ANY_CHECK_MODEL=${s.CLAUDE_CODE_USER_DELEGATED_SESSION_ANY_CHECK_MODEL ? "1" : "''"}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION_SERVER_CHECK_PROVIDERS=${Cr([s.CLAUDE_CODE_USER_DELEGATED_SESSION_SERVER_CHECK_PROVIDERS ?? ""])}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION_ROUTINE_SERVER_CHECK_PROVIDERS=${Cr([s.CLAUDE_CODE_USER_DELEGATED_SESSION_ROUTINE_SERVER_CHECK_PROVIDERS ?? ""])}`,
    ),
    e.push(
      `CLAUDE_CODE_USER_DELEGATED_SESSION_ALLOWED_CHECK_MODELS=${Cr([_.CLAUDE_CODE_USER_DELEGATED_SESSION_ALLOWED_CHECK_MODELS ?? ""])}`,
    ),
    e.push("CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS="),
    e.join(" ")
  );
}
function IZe(e, E) {
  let o = Cr([E]),
    _ = o === E && E.includes(",") ? `'${E}'` : o;
  return sle(E) ? `${e} ${_}` : `${e}=${_}`;
}
var P = 50;
function wSs(e) {
  let E = D6(e, P),
    o = ne(E, P);
  return o.length < E.length ? `${o}...` : o;
}
async function $Pi(e, E) {
  let { name: o, teamName: _, prompt: n, color: p, planModeRequired: a, model: S } = e,
    { taskRegistry: L } = E,
    r = Fte(o, _),
    i = RR("in_process_teammate"),
    A = e.resumableAgentId ?? qb(o);
  t(`[spawnInProcessTeammate] Spawning ${r} (taskId: ${i})`);
  try {
    let C = xo(),
      D = B(),
      f = {
        agentId: r,
        agentName: o,
        teamName: _,
        color: p,
        planModeRequired: a,
        parentSessionId: D,
        resumableAgentId: A,
      },
      u = CSd({
        agentId: r,
        agentName: o,
        teamName: _,
        color: p,
        planModeRequired: a,
        parentSessionId: D,
        hasTaskListTools: c9() && E.rootToolSurface.tools.some((T) => mt(T, Ym)),
        abortController: C,
      });
    if (eNt()) DGr(r, o, D);
    let N = e.description || wSs(n);
    t5e(A);
    let l = {
      ...nk(i, "in_process_teammate", N, E.toolUseId, A),
      type: "in_process_teammate",
      status: "running",
      identity: f,
      spawnedWith: e.spawnedWith,
      prompt: e.shownPrompt ?? n,
      model: S,
      effort: e.effort,
      abortController: C,
      awaitingPlanApproval: !1,
      permissionMode: e.permissionMode ?? d(Y(E).mode, a),
      ...(e.permissionMode &&
        e.modePickedByPerson && {
          modePickedByPerson: !0,
          planHeldAfterSpawn: e.permissionMode === "plan",
        }),
      isIdle: !1,
      lastReportedToolCount: 0,
      lastReportedTokenCount: 0,
      pendingUserMessages: [],
    };
    L.register(l);
    let I = E.getAppState(),
      O = I.agentNameRegistry.get(o);
    if (O !== A) {
      let T = O !== void 0 ? I.tasks[O] : void 0,
        R =
          O !== void 0 &&
          (T?.status === "running" ||
            Dn(T) ||
            Object.values(I.tasks).some(
              (U) => Bg(U) && U.status === "running" && U.identity.resumableAgentId === O,
            ))
            ? E.agentLifecycle.allocateName(o)
            : o;
      if (R !== o)
        t(
          `[spawnInProcessTeammate] name "${o}" already routes to live ${O}; registry entry uses "${R}" instead`,
        );
      E.agentLifecycle.registerName(R, A);
    }
    return (
      t(`[spawnInProcessTeammate] Registered ${r} in AppState`),
      c("swarm_in_process_spawn"),
      {
        ok: !0,
        agentId: r,
        identity: f,
        taskId: i,
        outputFile: l.outputFile,
        abortController: C,
        teammateContext: u,
      }
    );
  } catch (C) {
    let D = C instanceof Error ? C.message : "Unknown error during spawn";
    return (
      t(`[spawnInProcessTeammate] Failed to spawn ${r}: ${D}`),
      m("swarm_in_process_spawn", "spawn_failed"),
      { ok: !1, agentId: r, error: D }
    );
  }
}
export { Ncl, Fcl, $cl, IZe, wSs, $Pi };
