// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { tNt } from "/$bunfs/root/chunk-4g4070vf.js";
import { $Uo } from "/$bunfs/root/chunk-h783r0rr.js";
import { U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { z8n } from "/$bunfs/root/chunk-vtkgx540.js";
import { xCe } from "/$bunfs/root/chunk-80fdvzwc.js";
var oul = {
    async kill(n, a, m, l, r) {
      let { memberRemoval: i, osTeardown: o } = dgr(n, a, m, r);
      await Promise.all([i, o]);
    },
  },
  u = 1e4;
function dgr(n, a, m, l) {
  let r = xCe(
      a,
      n,
      "killed",
      (e) => (
        e.abortController?.abort(),
        e.onIdleCallbacks?.forEach((s) => s()),
        {
          notified: !0,
          onIdleCallbacks: [],
          pendingUserMessages: [],
          abortController: void 0,
          currentWorkAbortController: void 0,
          paneTeardown: void 0,
          evictAfter: void 0,
        }
      ),
    ),
    { teamName: i, agentId: o } = r?.identity ?? {},
    f = r?.paneTeardown,
    k = f
      ? rn(f(), u, `pane teardown did not settle within ${u}ms`).then(
          (e) => {
            if (!e)
              t(
                `[killInProcessTeammate] pane teardown for ${n} reported failure \u2014 the backend could not find/kill the pane; its separate \`claude --agent-id\` process may still be running`,
                { level: "warn" },
              );
            return e;
          },
          (e) => (
            t(
              `[killInProcessTeammate] pane teardown for ${n} did not complete cleanly: ${d(e)}. Not blocking the stop result on it; the backend kill continues in the background and the separate \`claude --agent-id\` process may still be running`,
              { level: "warn" },
            ),
            !1
          ),
        )
      : Promise.resolve(void 0);
  if (o)
    m((e) => {
      if (!e.teamContext?.teammates?.[o]) return e;
      let { [o]: s, ...T } = e.teamContext.teammates;
      return { ...e, teamContext: { ...e.teamContext, teammates: T } };
    });
  let p = Promise.resolve();
  if (i && o) p = $Uo(i, o, { onlyIfJoinedBefore: Date.now() }, l);
  if (r) U_(n), setTimeout((e, s) => e.evictTerminal(s), z8n, a, n);
  if (o) tNt(o);
  return (c("swarm_in_process_kill"), { killed: r !== void 0, memberRemoval: p, osTeardown: k });
}
export { oul, dgr };
