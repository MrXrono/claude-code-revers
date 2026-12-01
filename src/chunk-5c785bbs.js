// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zd, n0n, h$e, ikd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { sEe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { yse } from "/$bunfs/root/chunk-z8b2tem7.js";
import { dgi } from "/$bunfs/root/chunk-vf413eca.js";
import { Nh } from "/$bunfs/root/chunk-kbbmkpst.js";
import { xke, hQ } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Iet } from "/$bunfs/root/chunk-px58fhnt.js";
import { fZl, pZl } from "/$bunfs/root/chunk-5s31y1r1.js";
import { xA } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Wi } from "/$bunfs/root/chunk-4a76ve7t.js";
import { nBe } from "/$bunfs/root/chunk-6vvxy1p3.js";
import { WMe } from "/$bunfs/root/chunk-3mtxnr8h.js";
import { rV } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Mo, dp, go } from "/$bunfs/root/chunk-n6wq2tta.js";
function $ho(i) {
  return i.flatMap((l) =>
    xke(
      hQ([
        { type: "addRules", destination: "session", behavior: "allow", rules: [Nh(l, "allow")] },
      ]),
    ).map(An),
  );
}
function ods(i, l) {
  let u = $ho(l);
  if (u.length === 0) return i;
  return (
    t(`Applying permission update: Adding ${u.length} allow rule(s) to source 'mcpMount': ${y(u)}`),
    {
      ...i,
      alwaysAllowRules: {
        ...i.alwaysAllowRules,
        mcpMount: [...(i.alwaysAllowRules.mcpMount ?? []), ...u],
      },
    }
  );
}
function rds(i, l, u) {
  let A = i.alwaysAllowRules.mcpMount ?? [],
    M = i.strippedDangerousRules?.mcpMount ?? [],
    o = $ho(l),
    [p, f] = [
      A.filter((h) => u === "one" || !o.includes(h)),
      M.filter((h) => u === "one" || !o.includes(h)),
    ];
  if (u === "one")
    for (let h of o) {
      let j = p.includes(h) ? p : f,
        b = j.lastIndexOf(h);
      if (b !== -1) j.splice(b, 1);
    }
  let g = A.length - p.length + M.length - f.length;
  if (g === 0) return i;
  return (
    t(`Applying permission update: Removing ${g} allow rule(s) from source 'mcpMount', of ${y(o)}`),
    {
      ...i,
      alwaysAllowRules: { ...i.alwaysAllowRules, mcpMount: p },
      ...(f.length !== M.length && {
        strippedDangerousRules: { ...i.strippedDangerousRules, mcpMount: f },
      }),
    }
  );
}
function O() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
}
var Z = [500, 1500, 4000, 15000, 60000];
function lgi(i) {
  let { getAppState: l, setAppState: u, getDynamicMcpState: A } = i.stores,
    M = rV(u, "toolPermissionContext"),
    o = null,
    p = Promise.resolve(),
    f = !1,
    g = !1,
    h = l().mcp.tools,
    j = i.subscribeAppState(() => {
      let e = l().mcp.tools;
      if (e !== h) (h = e), _();
    }),
    b = !1,
    D = !1,
    k = 0,
    R = null;
  function I() {
    if (g) return !1;
    if (R !== null) return !0;
    let e = Z[k];
    if (e === void 0)
      return (
        t(
          "[bridge:projects] reply mount retries exhausted \u2014 the mount stays as it is until the binding changes",
          { level: "warn" },
        ),
        !1
      );
    return (
      k++,
      (R = setTimeout(() => {
        (R = null), F("retry");
      }, e)),
      R.unref(),
      !0
    );
  }
  function T() {
    if (((k = 0), R !== null)) clearTimeout(R), (R = null);
  }
  function F(e) {
    return (
      (p = p
        .then(() => G(e))
        .catch((r) => {
          t(`[bridge:projects] converge (${e}) threw: ${d(r)}`, { level: "warn" });
        })),
      p
    );
  }
  async function G(e) {
    if (g) return;
    if (e === "binding_changed") T();
    let r = await i.readHearthBinding();
    if (g) return;
    if (!r.read) {
      if (
        (t(`[bridge:projects] binding read did not answer (${e}) \u2014 mount left as is`, {
          level: "warn",
        }),
        !o || L(o))
      )
        I();
      return;
    }
    if (!D && fZl(r.spendProject)) b = !0;
    let n = dgi({ hearth: r.assertion }, { apiBaseUrl: i.apiBaseUrl, sessionId: i.sessionId });
    if (!n.binding) {
      if ((T(), o)) {
        t(`[bridge:projects] binding gone (${n.reason}, ${e}) \u2014 dropping the reply mount`);
        let s = o;
        (o = null), await H(s);
      }
      return;
    }
    if ((_(), o && o.binding.mountUrl === n.binding.mountUrl)) {
      if (L(o)) {
        t(`[bridge:projects] the reply mount's dial had failed \u2014 dialing again (${e})`);
        let s = o;
        if (((o = null), await H(s), g)) return;
        await x(n.binding);
        return;
      }
      B(o, n.binding), (o.binding = n.binding);
      return;
    }
    t(`[bridge:projects] joined to a project thread (${e}) \u2014 mounting the reply server`),
      await x(n.binding);
  }
  async function x(e) {
    if (l().mcp.clients.some((s) => s.name === zd) || zd in A().configs || U()) {
      t(`[bridge:projects] reply mount skipped: a server named ${zd} is already configured`, {
        level: "warn",
      }),
        a("bridge_projects_mcp_mount", "name_taken");
      return;
    }
    let r = sEe(
        { ...ikd(e.mountUrl, i.sessionId), scope: "dynamic", role: "comms" },
        { getBearerToken: i.getBearerToken },
      ),
      n = { binding: e, config: r, allowRules: [] };
    (o = n),
      u((s) =>
        WMe(s, zd, { client: { name: zd, type: "pending", config: r }, tools: [], commands: [] }),
      ),
      B(n, e),
      await q(n);
  }
  async function q(e) {
    let r = Wi(),
      n;
    try {
      n = {
        ...(await O().reconnectMcpServerImpl(zd, e.config, i.storageV5, i.credentials)),
        attemptEpoch: r,
      };
    } catch (v) {
      t(`[bridge:projects] reply mount connect threw: ${d(v)}`, { level: "warn" }),
        (n = {
          client: { name: zd, type: "failed", config: e.config, error: "Connection failed" },
          tools: [],
          commands: [],
          attemptEpoch: r,
        });
    }
    if (o !== e) {
      if (n.client.type === "connected") await O().detachAndCloseConnection(n.client);
      return;
    }
    let s = nBe(i.stores, zd, n);
    if (s !== "applied") {
      a("bridge_projects_mcp_mount", s), _();
      return;
    }
    if (n.client.type === "connected") T(), Iet(zd, void 0), c("bridge_projects_mcp_mount");
    else if (Y(n.client))
      if (
        (Iet(
          zd,
          Object.assign(Error("reply mount dial failed"), {
            mcpErrorSource: "downstream_unreachable",
          }),
        ),
        I())
      )
        a("bridge_projects_mcp_mount", "settled_failed_retrying");
      else m("bridge_projects_mcp_mount", "settled_failed");
    else
      m(
        "bridge_projects_mcp_mount",
        n.client.type === "failed"
          ? `settled_failed_${(n.client.errorCode ?? "answered").toLowerCase()}`
          : `settled_${n.client.type}`,
      );
  }
  function L(e) {
    let r = l().mcp.clients.find((n) => n.name === zd);
    return r !== void 0 && r.config === e.config && Y(r);
  }
  async function H(e) {
    P(e.allowRules);
    let r = l().mcp.clients.find((s) => s.name === zd);
    if (r && r.config !== e.config) {
      await W(e.config);
      return;
    }
    let n = Mo(zd);
    u((s) => {
      let { [zd]: v, ...C } = s.mcp.resources,
        { [zd]: V, ...E } = s.mcp.resourceTemplates;
      return {
        ...s,
        mcp: {
          ...s.mcp,
          clients: s.mcp.clients.filter((S) => S !== r),
          tools: s.mcp.tools.filter((S) => !dp(S, zd, n)),
          commands: s.mcp.commands.filter((S) => !xA(S, zd)),
          resources: C,
          resourceTemplates: E,
        },
      };
    }),
      await W(e.config);
  }
  function _() {
    if (!o) return;
    let e = l().mcp.clients.find((n) => n.name === zd);
    if (e && e.config === o.config && !U()) {
      if (!f) B(o, o.binding);
      return;
    }
    t(
      "[bridge:projects] the reply mount\u2019s name is no longer held by its own row \u2014 retracting its pre-approvals",
      { level: "warn" },
    );
    let r = o;
    (o = null), H(r);
  }
  function U() {
    return Object.hasOwn(i.sdkHostConfigs(), zd);
  }
  function z(e) {
    if (!Object.hasOwn(e, zd)) return;
    if (((f = !0), !o)) return;
    let r = o.allowRules;
    (o.allowRules = []), P(r);
  }
  function J() {
    (f = !1), _();
  }
  function B(e, r) {
    if (f) return;
    let n = l().mcp.tools,
      s = yse(n) && h$e(n).postIsAnswer,
      v = r.autoAllowTools
        .filter((w) => s || !Object.hasOwn(n0n, w))
        .map((w) => An({ toolName: go(zd, w) }));
    if (v.length < r.autoAllowTools.length)
      t(
        "[bridge:projects] the listed tools are not a thread\u2019s: holding back the thread-only pre-approvals",
      );
    let C = new Set(v),
      V = new Set(e.allowRules),
      E = e.allowRules.filter((w) => !C.has(w));
    if (E.length > 0) P(E);
    let S = e.allowRules.filter((w) => C.has(w)),
      X = K(v.filter((w) => !V.has(w)));
    e.allowRules = [...S, ...X];
  }
  function K(e) {
    if (g) return [];
    let r = $ho(e);
    return (M((n) => ods(n, r)), r);
  }
  function P(e) {
    M((r) => rds(r, e, "one"));
  }
  function W(e) {
    return O()
      .clearServerCache(zd, e)
      .catch((r) => {
        t(`[bridge:projects] reply mount cleanup failed: ${d(r)}`, { level: "warn" });
      });
  }
  function N() {
    if (((D = !0), b)) (b = !1), pZl();
  }
  function Q() {
    if (((g = !0), j(), T(), N(), o)) {
      let e = o.allowRules;
      (o.allowRules = []), P(e);
    }
    return (
      (p = p
        .then(async () => {
          if (!o) return;
          t("[bridge:projects] dropping the reply mount");
          let e = o;
          (o = null), await H(e);
        })
        .catch((e) => {
          t(`[bridge:projects] drop threw: ${d(e)}`, { level: "warn" });
        })),
      p
    );
  }
  return {
    sync: F,
    drop: Q,
    reassertOwnership: _,
    suspendAllowsForApply: z,
    reassertAfterApply: J,
    retireStatedProject: N,
    current: () => o?.binding ?? null,
    projectFilesDoor: () =>
      o
        ? {
            channelId: o.binding.channelId,
            sessionId: i.sessionId,
            apiBaseUrl: i.apiBaseUrl,
            getBearerToken: i.getBearerToken,
            getWorkerEpoch: i.getWorkerEpoch,
          }
        : null,
  };
}
function Y(i) {
  return i.type === "failed" && !ee.has(i.errorCode ?? "");
}
var ee = new Set([
  "CLI_OWNED_BEARER_REJECTED",
  "POLICY_BLOCKED",
  "APPROVAL_REQUIRED",
  "DISABLED",
  "IDENTITY_CHANGED",
  "SHUTTING_DOWN",
]);
export { $ho, ods, rds, lgi };
