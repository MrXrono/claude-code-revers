// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr } from "/$bunfs/root/chunk-cvwep0y9.js";
import { at, zr, ye, K, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie, $e, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ji } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { hE, Xj, Kg, ynn, $ne, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { oee } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { eS } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { lEe } from "/$bunfs/root/chunk-nygg6d2r.js";
import { xo, voe, ji } from "/$bunfs/root/chunk-02075ryk.js";
import { nF } from "/$bunfs/root/chunk-dkyakv15.js";
import { Uxn } from "/$bunfs/root/chunk-a3zzgn1p.js";
import { $n, Iro } from "/$bunfs/root/chunk-swy8w906.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import {
  pCr,
  Gu,
  sJ,
  t5e,
  rde,
  i3t,
  Ame,
  Fje,
  JSn,
  PLe,
  QSn,
  JPr,
  k4i,
  vq,
  Ag,
  _0o,
  Be,
  Ii,
  t7i,
  kYt,
  Dnt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { $We, jWe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { tkn, uN } from "/$bunfs/root/chunk-vtkgx540.js";
import { NJ } from "/$bunfs/root/chunk-k5rps2cy.js";
import { BP } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { _Tn, pj, _be } from "/$bunfs/root/chunk-xtzfcntk.js";
import { QM } from "/$bunfs/root/chunk-fv1qyktn.js";
import { FDe, BU, N1, N4e, zAe } from "/$bunfs/root/chunk-xaerbhn0.js";
import { thn, nhn, ohn } from "/$bunfs/root/chunk-s4de2vgp.js";
import { lyl } from "/$bunfs/root/chunk-ykcmazpf.js";
import { Omt } from "/$bunfs/root/chunk-cep7wzyg.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Yge } from "/$bunfs/root/chunk-8t269xcn.js";
import { dirname as te, resolve as oe } from "path";
var re = 100;
async function j(e) {
  if (or("skills") || !Yt("projectSettings") || Dd("skills") || zr() !== null || K()) return [];
  let o = lo(e);
  if (o === null) return [];
  let r = await NJ(o);
  if (!r.ok) return [];
  let u = await jWe(o, [...r.args, "status", "--porcelain", "-z", eS, "--untracked-files=normal"]);
  if (!u.ok) return [];
  let d = u.stdout.split("\x00"),
    s = new Map();
  for (let n = 0; n < d.length; n++) {
    let f = d[n] ?? "";
    if (f.length < 4) continue;
    let g = [f.slice(3)];
    if (/[RC]/.test(f.slice(0, 2))) n++, g.push(d[n] ?? "");
    for (let m of g) {
      let p = oe(o, m);
      if (m !== "" && p !== o && s.size < re && Ji(o, p, { alreadyComparable: !0 }))
        s.set(te(p), p);
    }
  }
  return [...s.values()];
}
function mLi(e, o, r) {
  return e.filter(
    (u) =>
      u.type === "prompt" &&
      _Tn(u, o) &&
      _be(u) &&
      oee(u.name) &&
      !(u.context === "fork" && r !== void 0 && pj(u) === r),
  );
}
async function BTo(e, o, r) {
  if (e.type !== "prompt" || e.unqualifiedName != null) return null;
  if (o !== null && r.session !== void 0 && $We(e.name) !== null)
    try {
      let s = await j(o);
      if (s.length > 0) await kYt(await t7i(r.session.host, s, o, r.storageV5));
    } catch (s) {
      if (ka(s)) t(`[skills] Changed files not searched for nested skills: ${s}`);
      else i(s);
    }
  if (Dnt().length === 0 && Bu().length === 0) return null;
  if (!r.options.tools.some((s) => mt(s, $n))) return null;
  let u = mLi(await Ag(o, r.storageV5), e.name, r.options.spawnedBySkill);
  if (u.length === 0) return null;
  let d = u.map((s) => {
    let n = s.name.slice(0, s.name.length - e.name.length - 1);
    return `- \`${s.name}\` \u2014 for files under ${n}/`;
  });
  return (
    l("tengu_skill_scoped_variant_note", { variant_count: u.length }),
    Be({
      rowSource: "local",
      content: Ii(
        [
          `Directory-scoped variants of the "${e.name}" skill exist in this repo:`,
          ...d,
          `The bare name always resolves to this unscoped skill; the variants are reachable only by their exact qualified names. If the files you are working on are under a variant's directory, invoke that variant now with the ${$n} tool and follow it instead \u2014 it carries that subtree's own instructions. If your changes span more than one variant's directory, run each matching variant.`,
        ].join(`
`),
      ),
      isMeta: !0,
    })
  );
}
function W_r(e, o, r) {
  if (r || o.spawnedByWorkflowRunId !== void 0 || Yge() || ye()) return !1;
  return e.background ?? !0;
}
function Xml(e, o) {
  return (
    ye() &&
    o.agentId === void 0 &&
    o.hookCaller === void 0 &&
    !o.innerCall &&
    e.background !== !1 &&
    !thn(sJ(), Yge()) &&
    S("tengu_fizzy_panda", !1) === !0 &&
    !Y(o).pollEventDeliveryGuard &&
    !W(e, o.taskRegistry)
  );
}
async function Jml({ agentId: e, storageV5: o, ...r }) {
  let u = G(r);
  return V(u) && H(e, u, o);
}
function W(e, o) {
  return Object.values(o.all()).some(
    (r) => r.type === "local_agent" && !ns(r.status) && r.forkedSkillName === e.name,
  );
}
function V(e) {
  let { success: o } = pCr().safeParse(e);
  if (!o) a("subagent_launch", "forked_skill_scoping_unpersistable");
  return o;
}
async function H(e, o, r) {
  try {
    return (await lyl(Sr(e), o, r), !0);
  } catch (u) {
    return (se(u), a("subagent_launch", "forked_skill_scoping_write_failed"), !1);
  }
}
function z(e) {
  return e.length > 50 ? ne(e, 49) + "\u2026" : e;
}
function G({ command: e, spawnedBySkill: o, agentDefinition: r, frozenCommandDenies: u }) {
  return {
    skillName: e.name,
    attributionName: o,
    ...(e.pluginInfo && { pluginId: e.pluginInfo.repository }),
    ...(r.effort !== void 0 && { effort: r.effort }),
    ...(u !== void 0 && u.length > 0 && { frozenCommandDenies: [...u] }),
  };
}
async function G_r({
  agentId: e,
  agentDefinition: o,
  command: r,
  description: u,
  prompt: d,
  promptMessages: s,
  context: n,
  canUseTool: f,
  getAppState: g,
  permissionLayers: m,
  readFileState: p,
  availableTools: k,
  webFetchReadmissionAllowed: h,
  spawnedBySkill: C,
  recordInvocationOnSuccess: F,
  frozenCommandDenies: _,
  requireCanUseTool: T,
}) {
  let { taskRegistry: y } = n,
    I = Date.now(),
    b = z(u),
    w = Kg(n.agentContext) + 1,
    M = () => {
      if (n.abortController.signal.aborted) {
        if (ji(n.abortController.signal.reason) !== "interrupt") throw new Ie();
      }
      let L = W(r, y);
      if (L) a("subagent_launch", "forked_skill_live_duplicate");
      return L;
    };
  if (M()) return null;
  let D = QM();
  if (w > D) return (a("subagent_launch", "forked_skill_depth_cap"), null);
  let A = G({ command: r, spawnedBySkill: C, agentDefinition: o, frozenCommandDenies: _ });
  if (!V(A)) return null;
  let R = await N1({
      agentDefinition: o,
      model: r.model,
      toolUseContext: { ...n, getAppState: g, permissionLayers: m },
      run: "spawn",
      detached: !0,
      onModelRestricted: Omt(C, n.appendSystemMessage),
    }),
    v = R.model;
  if (!(await H(e, A, n.storageV5))) return null;
  if (M()) return null;
  let B = rde(n.agentId, y) ?? at(),
    P = i3t(n, B),
    U = Fje({
      outputFileReadable: vq(BP(n)),
      ownerCanContinueAgents: P,
      agentId: e,
      ownerAgentId: B,
      parentAgentId: n.agentId,
      spawnDepth: w,
      description: b,
      prompt: d,
      model: v,
      selectedAgent: o,
      taskRegistry: y,
      toolUseId: n.toolUseId,
      forkedSkillName: r.name,
      sessionScratch: n.session.sessionScratch,
    }),
    x = U.abortController,
    E = n.agentLifecycle.allocateName(r.name);
  n.agentLifecycle.registerName(E, Sr(e)), uN(rde(n.agentId, y), `agent:${e}`, y);
  let O = {
      agentId: e,
      parentAgentId: n.agentId,
      depth: w,
      ...(ynn(n) && { spawnedByMainThread: !0 }),
      parentSessionId: nF(),
      agentType: "subagent",
      subagentName: o.agentType,
      prefixedType: o.prefixedType,
      isBuiltIn: Gu(o),
      displayName: E,
      isAsync: !0,
      isBackgroundAgent: !0,
      invocationKind: "spawn",
      invocationEmitted: !1,
      ...$ne(n.agentContext),
    },
    X = {
      prompt: d,
      resolvedAgentModel: v,
      isBuiltInAgent: Gu(o),
      startTime: I,
      agentType: o.agentType,
      isAsync: !0,
      agentDepth: w,
      callerCanContinueAgents: P,
      source: o.source,
    },
    { onToolPool: J, reviewTools: Q } = FDe(n.options.tools);
  return (
    lEe(Xj, O, () =>
      zAe({
        taskId: U.agentId,
        abortController: x,
        makeStream: (L, Z, ee) =>
          BU({
            agentDefinition: o,
            promptMessages: s,
            turnPrompt: d,
            staysInHookCall: !0,
            toolUseContext: { ...n, getAppState: g, permissionLayers: m },
            canUseTool: f,
            isAsync: !0,
            querySource: "agent:custom",
            spawnedBySkill: C,
            spawnedByForkedSkill: !0,
            model: r.model,
            modelFacts: R,
            availableTools: k,
            webFetchReadmissionAllowed: h,
            override: {
              agentId: Sr(e),
              agentContext: O,
              abortController: x,
              readFileState: p,
              requireCanUseTool: T,
            },
            onCacheSafeParams: L,
            onQueryProgress: Z,
            onStreamTokenEstimate: ee,
            onToolPool: J,
            description: b,
            name: E,
          }),
        metadata: { ...X, agentContext: O },
        definedBy: r,
        description: b,
        toolUseContext: n,
        reviewTools: Q,
        taskRegistry: y,
        agentIdForCleanup: e,
        enableSummarization: !0,
        getWorktreeResult: async () => ({}),
        onTerminalSuccess: F,
      }),
    ),
    c("subagent_launch"),
    { agentId: e, name: E }
  );
}
async function Qml({
  agentContext: e,
  runAgentParams: o,
  command: r,
  description: u,
  prompt: d,
  context: s,
  wait: n,
  onMessage: f,
  recordInvocationOnSuccess: g,
}) {
  let { agentId: m } = e,
    { taskRegistry: p, toolUseId: k } = s,
    { agentDefinition: h, modelFacts: C, override: F } = o,
    _ = Date.now(),
    T = z(u),
    y = at(),
    I = i3t(s, y);
  _0o(m);
  let b = JSn({
      agentId: m,
      ownerAgentId: y,
      spawnDepth: Kg(e),
      description: T,
      prompt: d,
      model: C.model,
      selectedAgent: h,
      taskRegistry: p,
      parentAbortController: s.abortController,
      waitsOnRuleMove: sJ() !== void 0,
      isDirectCall: !0,
      toolUseId: k,
      outputFileReadable: vq(BP(s)),
      ownerCanContinueAgents: I,
      forkedSkillName: r.name,
    }),
    { onToolPool: w, reviewTools: M } = FDe(s.options.tools);
  try {
    let A = Xj(e, () =>
        zAe({
          taskId: m,
          abortController: b.abortController,
          makeStream: (v, B, P) =>
            BU({
              ...o,
              override: { ...F, abortController: b.abortController },
              toolUseId: k,
              description: T,
              onCacheSafeParams: v,
              onQueryProgress: B,
              onStreamTokenEstimate: P,
              onToolPool: w,
            }),
          metadata: {
            prompt: d,
            resolvedAgentModel: C.model,
            isBuiltInAgent: Gu(h),
            startTime: _,
            agentType: h.agentType,
            isAsync: !1,
            agentDepth: Kg(e),
            callerCanContinueAgents: I,
            source: h.source,
            agentContext: e,
          },
          definedBy: r,
          description: T,
          toolUseContext: s,
          reviewTools: M,
          taskRegistry: p,
          agentIdForCleanup: m,
          enableSummarization: !1,
          getWorktreeResult: async () => ({}),
          onMessage: (v) => {
            if (!n.moved) f(v);
          },
          shouldNotifyOwner: () => n.moved,
          reportsAsMessage: !0,
          onTerminalSuccess: g,
        }),
      ),
      R = await nhn(A, b.backgroundSignal, !1);
    if (
      !ohn({
        outcome: R,
        registration: b,
        agentContext: e,
        wait: n,
        ownerAgentId: y,
        taskRegistry: p,
        sessionScratch: s.session.sessionScratch,
        agentTask: {
          startWorkerCheckinForBackgroundedAgent: QSn,
          backgroundAgentTask: PLe,
          hasAgentChildKeepalive: Ame,
        },
      })
    ) {
      await A;
      return;
    }
  } catch (A) {
    if (A instanceof N4e) return;
    throw !s.abortController.signal.aborted && p.get(m)?.status === "failed" && $e(A)
      ? Error("Agent stalled (stream watchdog)")
      : A;
  } finally {
    if ((b.detachParentAbortRelay(), !n.moved))
      JPr(m, p, { toolUseId: k, summary: T, startTime: _ });
  }
  let D = s.agentLifecycle.allocateName(r.name);
  return (
    s.agentLifecycle.registerName(D, Sr(m)),
    c("subagent_launch"),
    c("skill_moved_to_background"),
    { agentId: m, name: D }
  );
}
function se(e) {
  t(`Failed to write forked-skill scoping sidecar: ${e}`);
}
function z_r({
  agentId: e,
  parentAgentId: o,
  spawnDepth: r,
  skillName: u,
  prompt: d,
  selectedAgent: s,
  taskRegistry: n,
  toolUseId: f,
  callerAbortController: g,
}) {
  if (!Uxn()) return { abortController: g, remove() {} };
  let m = xo(),
    p = voe(g, m),
    k = tkn(e, m);
  t5e(e);
  let h = `/${u}`,
    C = k4i({
      agentId: e,
      ownerAgentId: rde(o, n) ?? at(),
      parentAgentId: o,
      spawnDepth: r,
      description: h,
      prompt: d,
      selectedAgent: s,
      toolUseId: f,
      abortController: m,
      forkWorker: !0,
    });
  return (
    n.register(C),
    {
      abortController: m,
      remove(F) {
        p(),
          k(),
          n.remove(e),
          U_(e),
          hE(e, m.signal.aborted ? "stopped" : F, {
            toolUseId: f,
            summary: h,
            outputFile: C.outputFile,
            skipTranscript: !0,
            ambient: !0,
          });
      },
    }
  );
}
var ie = 1000,
  N = `

...

[This skill's text is cut here: `;
function q(e, o) {
  let r = o === void 0 ? "" : ` The whole text is in ${o}.`;
  return `${N}only its first ${e.toLocaleString("en-US")} characters are shown.${r}]`;
}
function Kml(e) {
  let o = e.lastIndexOf(N);
  return o !== -1 && /^[^\n]*\]$/.test(e.slice(o + N.length));
}
function Vml(e) {
  let [o] = e;
  if (o?.type !== "text" || !o.text.startsWith(Iro[0])) return;
  let r = o.text.indexOf(`
`);
  return o.text.startsWith(
    `

`,
    r,
  )
    ? `${o.text.slice(Iro[0].length, r)}/SKILL.md`
    : void 0;
}
function qml() {
  let e = S("tengu_fuzzy_quilt", 0);
  return typeof e === "number" && e >= ie ? Math.floor(e) : 0;
}
function Yml(e, o, r) {
  let u = 0;
  for (let m of e) u += m.type === "text" ? m.text.length : 0;
  if (o === 0 || u <= o) return e;
  let d = r !== void 0 && r.length < o / 2 ? r : void 0,
    s = o - q(o, d).length,
    n = 0,
    f = !1,
    g = [];
  for (let m of e)
    if (m.type !== "text") g.push(m);
    else if (!f && m.text.length <= s) g.push(m), (s -= m.text.length), (n += m.text.length);
    else if (!f) {
      f = !0;
      let p = m.text.charCodeAt(s - 1),
        k = p >= 55296 && p <= 56319 ? s - 1 : s;
      g.push({ ...m, text: m.text.slice(0, k) + q(n + k, d) });
    }
  return g;
}
export { Kml, Vml, qml, Yml, W_r, Xml, Jml, G_r, Qml, z_r, mLi, BTo };
