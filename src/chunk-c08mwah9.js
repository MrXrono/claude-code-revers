// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, ce, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Iwt } from "/$bunfs/root/chunk-sx5r57kv.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { td, Fye } from "/$bunfs/root/chunk-4c2bzs43.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { WDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Pd } from "/$bunfs/root/chunk-02075ryk.js";
import { xc } from "/$bunfs/root/chunk-n8pccja5.js";
import { mYs } from "/$bunfs/root/chunk-17bcbf10.js";
import { hzr, $Ge } from "/$bunfs/root/chunk-jkjjspyn.js";
import { Soe } from "/$bunfs/root/chunk-1hyfvmnd.js";
import { CBo } from "/$bunfs/root/chunk-bnb4aewh.js";
import { oce, Yjo } from "/$bunfs/root/chunk-dwywp4xr.js";
import { Khs } from "/$bunfs/root/chunk-bchn2tbv.js";
import { qpr } from "/$bunfs/root/chunk-xwv92c1c.js";
import { lvo } from "/$bunfs/root/chunk-0pgb7yyf.js";
import { qpt } from "/$bunfs/root/chunk-8x9b3tb8.js";
import { Hq } from "/$bunfs/root/chunk-qyfssptd.js";
import { mj } from "/$bunfs/root/chunk-8saqnzyy.js";
import { GCn } from "/$bunfs/root/chunk-217f8hwb.js";
import { pge } from "/$bunfs/root/chunk-kbvkwzxe.js";
import { d8 } from "/$bunfs/root/chunk-8pj5kvyv.js";
import { randomUUID as P } from "crypto";
async function zhs({ toolUseContext: e, canUseTool: r }, _) {
  let { tool: n, tools: s, input: S } = _,
    l = { ...e.options, tools: s, mcpClients: [...xc(e)] },
    g = e.isolationLatch;
  if (oce() && (g === void 0 || Yjo(n, { ...e, options: l }, g) !== null))
    return { failure: "isolation_policy", attachments: [] };
  let h = Pd(e.abortController),
    p = setTimeout((i) => i.abort(), _.deadlineMs, h);
  try {
    let {
        result: i,
        attachments: y,
        checkFailed: T,
      } = await qpr({
        tool: n,
        input: S,
        id: `${e.toolUseId ?? P()}_sessions`,
        toolUseContext: { ...e, abortController: h, requestDialog: void 0, options: l },
        canUseTool: Khs(r, { checksFirst: !0 }),
        synthesizedBy: e.autoModeClassified && "session-list-read",
      }),
      w = i?.message.content,
      A = Array.isArray(w) ? w.find((N) => N.type === "tool_result") : void 0,
      [E] = CBo(A?.content),
      b = i?.mcpMeta?._meta;
    if (T) return { failure: "not_allowed", attachments: y };
    if (e.abortController.signal.aborted) return { failure: "stopped", attachments: y };
    return A?.is_error === !0 || E === void 0
      ? { failure: "read_failed", meta: b, attachments: y }
      : { text: E, meta: b, attachments: y };
  } finally {
    clearTimeout(p);
  }
}
var D = 5000,
  F = 1e4,
  z = 100,
  v = "your user's cloud and Remote Control sessions",
  j = /^cowork-(?!warm-start$)/,
  x = f(() =>
    u({
      ccr: u({ data: I(ce()).default([]), has_more: M().default(!1), last_id: o().optional() }),
    }),
  ),
  U = f(() =>
    u({
      id: o(),
      title: o().nullish(),
      session_status: o().nullish(),
      updated_at: o().nullish(),
      environment_kind: o().nullish(),
      parent_session_id: o().nullish(),
      tags: I(o()).nullish(),
      connection_status: o().nullish(),
      external_metadata: u({ cross_session_inbound: ce().optional() }).nullish(),
    }),
  ),
  H = new Map([
    ["SESSION_STATUS_RUNNING", "running"],
    ["SESSION_STATUS_IDLE", "idle"],
    ["SESSION_STATUS_REQUIRES_ACTION", "requires_action"],
    ["SESSION_STATUS_PENDING", "pending"],
  ]);
async function qjd(e) {
  let { toolUseContext: r } = e,
    _ = pge();
  if (_ === void 0 || Hq(r.toolUseId ?? "") || !mYs()) return;
  let { options: n } = r,
    { signal: s } = r.abortController;
  try {
    let S = Date.now() + D,
      l = xc(r).find(mj);
    while (l?.type === "pending" && Date.now() < S && !s.aborted)
      await G(50, s), (l = xc(r).find(mj));
    if (l?.type === "pending")
      return (
        a("list_agents_service_sessions", "connecting"),
        C(`the ${td} MCP server is still connecting, so ${v} may be missing from this listing`)
      );
    let g = n.refreshTools?.() ?? n.tools,
      h = [...xc(r)],
      p = qpt(g, h, n.toolAliases, Fye);
    if (p?.inputJSONSchema?.properties?.live === void 0) return;
    let {
      text: i = "",
      meta: y,
      failure: T,
      attachments: w,
    } = await zhs(e, {
      tool: p,
      tools: g,
      input: { live: !0, limit: z },
      deadlineMs: S + F - Date.now(),
    });
    if (T === "isolation_policy")
      return (
        a("list_agents_service_sessions", T),
        C(
          `${v} could not be listed here; ${p.name} can list them, but under your organization's policy that counts as connector use, and a session cannot use both connectors and web search`,
        )
      );
    let A = `${v} could not be listed here; ${p.name} lists them, or says why it cannot. If that fails too, the only next step is to try again later, or for your user to tell that session themselves. Say that, and do not ask for or offer to use a session id`,
      E = x().safeParse(
        tt(
          i.slice(i.indexOf("{"), i.lastIndexOf("}") + 1).replaceAll(
            `
`,
            " ",
          ),
          !1,
        ),
      ),
      b = y?.[Soe] !== void 0;
    if (T === "not_allowed" || b)
      return (
        a("list_agents_service_sessions", b ? "stamped" : "not_allowed"),
        { ...C(A), attachments: w }
      );
    if (!E.success) {
      if (T !== "stopped") m("list_agents_service_sessions", "read_failed");
      return { ...C(A), attachments: w };
    }
    c("list_agents_service_sessions");
    let { data: N, has_more: k, last_id: R } = E.data.ccr,
      O = $ur(R ?? "");
    return {
      sessions: N.flatMap((L) => B(L, _)),
      sendTool: lvo(g, () => h, n.toolAliases),
      attachments: w,
      ...(k && {
        note: {
          kind: "list_truncated",
          text: `(only the ${z} most recently active of ${v} were read; ${p.name} lists older ones${O === void 0 ? "" : `, given live: true and after_id: "${O}"`})`,
        },
      }),
    };
  } catch (S) {
    return (
      t(`[agents:service] list failed: ${d(S)}`, { level: "error" }),
      m("list_agents_service_sessions", "threw"),
      C(`${v} could not be listed here`)
    );
  }
}
function $ur(e) {
  return WDn(e) ? d8(e) : void 0;
}
function C(e) {
  return { sessions: [], note: { kind: "cloud_list_failed", text: `(${e})` } };
}
function B(e, r) {
  let _ = U().safeParse(e),
    n = $ur(_.data?.id ?? "");
  if (!_.success || n === void 0) return [];
  let s = _.data,
    S = Bn(r),
    l = (s.title ?? "").trim(),
    g = s.tags ?? [],
    h = s.environment_kind === "bridge",
    p = Bn(s.parent_session_id ?? "") === S;
  if (
    Bn(n) === S ||
    s.session_status === "SESSION_STATUS_ARCHIVED" ||
    g.some((y) => j.test(y)) ||
    Iwt(l) ||
    (l === "" && !h && !p)
  )
    return [];
  let i = Date.parse(s.updated_at ?? "");
  return [
    {
      id: n,
      shownId: g.some(hzr) ? void 0 : n,
      title: $Ge(l) || null,
      lastActive: Number.isNaN(i) ? void 0 : i,
      workerStatus: H.get(s.session_status ?? void 0),
      remoteControl: h,
      unreachableFromHere: !1,
      ...GCn(s.external_metadata),
      ...(h && s.connection_status === "disconnected" && { offline: !0 }),
      ...(p && { startedHere: !0 }),
    },
  ];
}
export { zhs, qjd, $ur };
