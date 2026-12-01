// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { hu } from "/$bunfs/root/chunk-km97xqf9.js";
import { zT, on, nYo, _g } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Exe, qWr, OGe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { vre, SMt, VMt, uDt, SMr, D5, oi, Zwn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { SCn } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { W$e } from "/$bunfs/root/chunk-551rmmxf.js";
import { s2o } from "/$bunfs/root/chunk-qeqysmdn.js";
import { WJ } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { Ufn } from "/$bunfs/root/chunk-t2bn4b7v.js";
import { eko } from "/$bunfs/root/chunk-a5j1cese.js";
import { l5 } from "/$bunfs/root/chunk-8wpww2qy.js";
import { qo } from "/$bunfs/root/chunk-v0gafg2n.js";
import { $ir, Uir, Bir, gXa } from "/$bunfs/root/chunk-78bnc707.js";
import { q2t } from "/$bunfs/root/chunk-ny40f1ka.js";
import { wZa } from "/$bunfs/root/chunk-3a4bwvay.js";
import { cal, Dpr } from "/$bunfs/root/chunk-8hnv7kgz.js";
import { orr } from "/$bunfs/root/chunk-kxk3dbqx.js";
import { Sdn } from "/$bunfs/root/chunk-wbma555b.js";
import { bdn } from "/$bunfs/root/chunk-5z2mvhcf.js";
import { lrr } from "/$bunfs/root/chunk-nyd95fzv.js";
import { iBe } from "/$bunfs/root/chunk-059cazvr.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { gL } from "/$bunfs/root/chunk-pqrj3x4f.js";
import { be, D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
var k = 100;
async function y(o, t, s = () => !0) {
  if (!gL() || vre() || WJ.get() !== void 0) return;
  let n = A(o, t).then(async ({ enabled: a }) => {
    let { devModsFolderOf: u } = import.meta.require("/$bunfs/root/chunk-akq1e004.js");
    if (
      a.every(({ modulePath: r, path: p }) =>
        r === void 0 ? u(p) === void 0 : W$e.scan(r) !== void 0,
      ) &&
      s()
    )
      await D5(o, t), await new Promise((r) => setImmediate(r));
  });
  await ue(
    n.catch(() => {}),
    k,
  ),
    wZa();
}
async function A(o, t) {
  let { hookRegistration: s, hooksRead: i, hookModulesAwaitTrust: n } = Z();
  return s !== void 0 && !(n && _g()) && i !== void 0
    ? i
    : SMr({ read: () => oi(o, t), reread: () => Zwn(o) });
}
function cdn(...o) {
  let { mode: t } = o[1].initialState.toolPermissionContext;
  SCn(t);
  let { remoteSessionConfig: s, directConnectConfig: i, sshSession: n } = o[2],
    a = !s && !i && !n;
  if (pe()) {
    if (a) s2o(t, bdn(o[2].initialMessages));
  }
  if (a && !o[2].cloudLaunch) lrr(o[1].session);
  return dId(...o);
}
function dId(...[o, t, s, i]) {
  return v(o, t, { ...s, initialMessages: s.initialMessages?.slice() }, i);
}
async function v(o, t, s, i) {
  let { AppRoot: n } = await import("/$bunfs/root/chunk-b390jjm2.js"),
    { REPL: a } = await import("/$bunfs/root/chunk-6k4v7mjj.js");
  function u(m) {
    let c = qo();
    Uir();
    let g = O(m.commands),
      M = be((d) => {
        g.current = d;
      }, []),
      S = O(() => {
        throw Error("engine: queryParams called before REPL registered builder");
      }),
      C = be((d) => {
        S.current = d;
      }, []),
      [f] = _(() =>
        Ufn({
          run: l5,
          queryParams: async (d) => S.current(),
          commands: () => uDt(g.current),
          models: () => OGe(Exe()),
          unavailableModels: () => OGe(qWr()),
          agents: () => SMt(c.getState().agentDefinitions.activeAgents),
          account: nYo(),
          outputStyle: VMt(),
          mcpServers: () => Bir(c.getState().mcp.clients),
          ambient: eko,
          initialModel: () => {
            let d = c.getState();
            return on(d.mainLoopModelForSession ?? d.mainLoopModel ?? zT());
          },
          initialPermissionMode: () => hu(c.getState().toolPermissionContext.mode),
          hostOwnsPermissionMode: !0,
          hostOwnsModel: !0,
        }),
      );
    return (
      D(() => () => f.close(), [f]),
      $ir(m.initialMessages),
      e(a, { ...m, engine: f, onCommandsChange: M, onQueryParamsChange: C })
    );
  }
  let {
      session: l,
      storageV5: r,
      credentials: p,
      fleetNudgeStore: P = new q2t({ storageV5: r }),
    } = t,
    R = Sdn(r);
  await y(r, p), await cal({ onHealthy: () => gXa(r), storageV5: r });
  let h = orr(l, t.initialState, (m) => iBe(m, l, r, p));
  try {
    await i(
      o,
      e(n, {
        session: l,
        storageV5: r,
        messageQueue: R,
        store: h,
        fleetNudgeStore: P,
        sessionHooks: t.sessionHooks,
        writesExitHandoff: !0,
        getFpsMetrics: t.getFpsMetrics,
        stats: t.stats,
        keybindings: !1,
        children: e(u, { ...s }),
      }),
      l,
      r,
      p,
    );
  } catch (m) {
    throw (await Dpr().catch(() => !1), m);
  }
}
export { cdn, dId };
