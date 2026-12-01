// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { zR } from "/$bunfs/root/chunk-amve48s7.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { fTr } from "/$bunfs/root/chunk-n1q8ktsb.js";
import { bTr, s6e, kTr, Zpe } from "/$bunfs/root/chunk-07yqn1sj.js";
import { pTr } from "/$bunfs/root/chunk-z7hpgbv9.js";
var eWi = {
  async kill(s, p, g, y, d, a) {
    let e = p.get(s),
      n = e?.type === "mcp_task" ? e.sidecarSessionId : void 0,
      m = e?.type === "mcp_task" ? e.sidecarProjectDir : void 0,
      T = e?.type === "mcp_task" ? e.sidecarWrite : void 0;
    if (e?.type === "mcp_task")
      e.abortController?.abort(), e.driveAbortController?.abort(), e.sep2663Cancel?.();
    let r = !1,
      k;
    if (
      (p.update(s, (o) => {
        if (o.notified || o.status !== "running") return o;
        return (
          (r = !0),
          (k = o.endingGoesTo),
          {
            ...o,
            status: "killed",
            endTime: Date.now(),
            endingGoesTo: void 0,
            parked: void 0,
            pollerWait: void 0,
            newsToConfirm: void 0,
            notified: !0,
          }
        );
      }),
      r && e?.type === "mcp_task")
    ) {
      try {
        k?.("stopped"), e.onWorkerWakeOutcome?.({ kind: "stopped" });
      } catch (o) {
        t("McpTask.kill: onWorkerWakeOutcome or endingGoesTo threw, the stop continues"), i(o);
      }
      try {
        e.newsToConfirm?.forEach((o) => o());
      } catch (o) {
        t("McpTask.kill: a confirm of mcp_tasks_changed threw, the stop continues"), i(o);
      }
    }
    let l = zR(s),
      f = Date.now();
    if (
      ((async () => {
        if (
          (await T,
          r &&
            a !== void 0 &&
            e?.type === "mcp_task" &&
            e.polledBy !== void 0 &&
            n !== void 0 &&
            l !== void 0)
        ) {
          let o = e.isStartUnknown ? void 0 : f - e.startTime,
            u = {
              registryId: s,
              sessionId: n,
              runId: l,
              toolUseId: e.toolUseId,
              endedAt: f,
              serverName: e.serverName,
              toolName: e.toolName,
              mcpTaskId: e.mcpTaskId,
              status: "cancelled",
              code: bTr,
              stoppedBy: a,
              ranMs: o,
              statusMessage: `stopped by the user${a === "user" ? "" : " or by the app connected to this session"}. ${pTr(o)}`,
            };
          fTr(u),
            await kTr(u, d, s6e(n, m)).catch((M) =>
              t(`McpTask.kill writeMcpTaskOutcome: ${String(M)}`),
            );
        }
        await Zpe(s, d, n, m);
      })().catch((o) => t(`McpTask.kill deleteMcpTaskMetadata: ${String(o)}`)),
      r && e?.type === "mcp_task" && e.protocol === "sep2663")
    )
      c("mcp_task_stop");
  },
};
export { eWi };
