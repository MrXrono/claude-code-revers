// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q_e } from "/$bunfs/root/chunk-dt7n91yb.js";
import { B, at, ye, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _g } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ut, t, eee } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kc, Cye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { WPe, lh } from "/$bunfs/root/chunk-88t0xg7c.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { tFe, rH } from "/$bunfs/root/chunk-gtkb116k.js";
import { Jo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { Nee } from "/$bunfs/root/chunk-vxf6q3nm.js";
import {
  l4n,
  Q2i,
  M0,
  zRl,
  KRl,
  Z2i,
  M_n,
  KOo,
  bOs,
  kRr,
  l6n,
  Ore,
  o6i,
  bLs,
  gDo,
  JHs,
  QHs,
  pHl,
  oNs,
  N3n,
  $Lo,
  ULo,
  c3i,
  rNs,
  tyt,
  oi,
  h8i,
  g8i,
  il,
  Be,
  sc,
  XS,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { ERe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Ip } from "/$bunfs/root/chunk-0xh61m10.js";
import { FHr, l0e, svn, hte, nse, sa } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { GBs } from "/$bunfs/root/chunk-j78hbbk5.js";
import { DA } from "/$bunfs/root/chunk-wwrqj8m6.js";
import { K4t, H1e } from "/$bunfs/root/chunk-k0rm5fkg.js";
import { dG } from "/$bunfs/root/chunk-gvtrz5rj.js";
import { ZVt } from "/$bunfs/root/chunk-2bs92csm.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var U = {};
yo(U, { DEV_MODS_PLACEHOLDER: () => cr, default: () => U });
var xo = { explain: "explain", allow: "enable", not_now: "decline" };
var vo = {
  no_one_to_ask: "no_one_to_ask",
  host_closed: "closed",
  no_selection: "unpicked",
  error: "retry",
};
function wo(o) {
  switch (o.kind) {
    case "chose":
      return xo[o.value];
    case "declined":
      return "decline";
    case "aborted":
      return "withdrawn";
    case "unanswered":
      return vo[o.reason];
  }
}
var Do = (o) => (o === "now" ? "now" : "when this turn ends");
var ko = (o) =>
  `They'll load ${Do(o)}, and they'll reload whenever they change. A mod is code, and it runs with the same access you have here.`;
var ao = [
  { value: "explain", label: "How does this work?" },
  { value: "allow", label: "Turn them on" },
  {
    value: "not_now",
    label: "Not now",
    description: "New and changed mods load without asking the next time this session starts.",
  },
];
function _o(o) {
  let e = o === "now",
    r = !ye();
  return [
    "A mod is a small program that changes how Claude looks or behaves here.",
    "Claude wrote these mods, and they run with the same access you have.",
    e
      ? "If you turn them on, they'll load now and reload whenever they change."
      : "Once they're on, they load when this turn ends and reload when they change.",
    "That lasts for the rest of this session, even if it restarts.",
    "If you choose Not now, nothing new will load until this session next starts.",
    ...(r ? ["You can see what's loaded, and turn it off, with /plugin."] : []),
  ].join(`
`);
}
var Mo = "Mods";
var E = "Turn on the mods Claude writes in this session?";
var pe = (o) => `${E}

${ko(o)}`;
var Tzn = "mod_hot_reload";
var ue = (o) => `${E}

${_o(o)}`;
function bo(o, e) {
  let r = [
      {
        question: E,
        header: Mo,
        options: ao
          .filter((l) => l.value !== "explain")
          .map((l) => ({ label: l.label, description: "" })),
        multiSelect: !1,
      },
    ],
    s = { questions: r, answers: { [E]: e } },
    n = il({
      content: [{ type: "tool_use", id: o, name: Jo, input: { questions: r } }],
      isVirtual: !0,
    }),
    f = Be({
      content: [Nee.mapToolResultToToolResultBlockParam(s, o)],
      toolUseResult: s,
      isVirtual: !0,
    });
  return [{ ...n, message: { ...n.message, stop_reason: "tool_use" } }, f];
}
var So = 2000;
var To = "Not turned on.";
function fo(o, e) {
  if (
    (Eo(() => {
      let r = sa(),
        s = o.kind === "chose" ? ao.find((f) => f.value === o.value)?.label : void 0,
        n = o.kind === "declined" ? o.typedAnswer : s;
      if (n !== void 0) r?.sendDisplayRows?.(bo(e, n));
      if (s !== void 0 && r?.surface === "terminal") hte(tyt, `${E} \u2192 ${s}`);
    }),
    o.kind === "declined")
  )
    Eo(() => hte(tyt, To));
}
function Eo(o) {
  try {
    o();
  } catch (e) {
    a("plugin_dev_mods", "answer_not_shown"), i(e);
  }
}
var Ao = 3;
async function lo(o, e) {
  let r = ULo.isRunning() ? "turn-end" : "now",
    n = e === 0 ? pe(r) : ue(r),
    f = { id: "" },
    l = await H1e({
      canUseTool: (...h) => ((f.id = h[4]), o.binding.canUseTool(...h)),
      toolUseContext: o.binding.toolContext(o.abortController),
      source: Tzn,
      header: Mo,
      question: n,
      choices: ao,
      personOnly: !0,
    }),
    u = wo(l),
    g = l.kind === "declined" && l.typedAnswer !== void 0 && !/^\[.*\]$/u.test(l.typedAnswer);
  if (u !== "explain" && !g) return (fo(l, f.id), u);
  if (u === "explain") c("plugin_dev_mods", { answer: w("explain") });
  if (e < Ao) return lo(o, e + 1);
  return (fo(g ? l : { kind: "declined" }, f.id), "decline");
}
var Ro = { no_one_to_ask: "no_one_to_ask", closed: "host_closed", unpicked: "no_selection" };
async function Oo(o, e) {
  let r = sa();
  if (r === void 0) return (a("plugin_dev_mods", "no_session"), "no_one_to_ask");
  let s = new AbortController();
  e?.addEventListener("abort", () => s.abort(), { once: !0 });
  try {
    let n = await lo({ binding: r, folder: o, abortController: s }, 0),
      f = Ro[n];
    return (f === void 0 ? c("plugin_dev_mods", { answer: p(n) }) : a("plugin_dev_mods", f), n);
  } catch (n) {
    return (t(`dev mods: the ask failed, asked again later: ${d(n)}`, { level: "error" }), "retry");
  }
}
function X() {
  let o = sa();
  if (o === void 0) return !0;
  try {
    return K4t(o.toolContext(new AbortController()));
  } catch (e) {
    return (t(`dev mods: no context to ask in yet: ${d(e)}`, { level: "error" }), !0);
  }
}
var Lo = [
  { refusal: "diskless", isRefused: K },
  { refusal: "hooks_modules_off", isRefused: () => !DA() },
  { refusal: "all_hooks_disabled", isRefused: lh },
  { refusal: "sideload_disabled", isRefused: rH },
  { refusal: "local_dirs_blocked", isRefused: () => !tFe() },
  {
    refusal: "managed_hooks_only",
    isRefused: () => ge("policySettings")?.allowManagedHooksOnly === !0,
  },
  { refusal: "hooks_disabled_in_settings", isRefused: WPe },
  { refusal: "safe_mode", isRefused: Ds },
  { refusal: "bare_mode", isRefused: () => or("hooks") },
  { refusal: "dont_ask", isRefused: () => sa()?.permissionMode() === "dontAsk" },
  { refusal: "untrusted", isRefused: () => !_g() },
];
function D() {
  return Lo.find((o) => o.isRefused())?.refusal;
}
function L(o = D) {
  let e = o();
  if (e !== void 0) a("plugin_dev_mods", e), t(`dev mods: mod hot-reloading is off here (${e})`);
  return e;
}
import { mkdir as sr } from "fs/promises";
var Co = 3;
function Po(o, e) {
  let r = new Set(),
    s = new Set(e.loaded),
    n = !1,
    f = !1,
    l = !1,
    u,
    g = 0,
    h = Number.NEGATIVE_INFINITY,
    y = !1,
    j = 0,
    V = !1,
    Y = !1,
    N = !1,
    to = !1,
    M = !1,
    Q,
    Zo = e.watchRoot(o, () => {
      (n = !0), co();
    }),
    oe = e.turn.onBegin(() => {
      if (((g += 1), (V = e.turn.isPersonTurn()), Y && V)) j -= 1;
      Y = !1;
    }),
    ee = e.turn.onEnd((x) => void so(() => re(x ? "wait" : "wake")));
  function uo() {
    Q?.(), (Q = void 0);
  }
  function co() {
    if (M || f) return;
    if ((uo(), e.turn.isRunning())) {
      so(I);
      return;
    }
    Q = e.clock.setTimeout(() => void so(I), e.quietMs);
  }
  async function so(x) {
    try {
      await x();
    } catch (v) {
      t(`dev mods: the watch on ${o} failed: ${d(v)}`, { level: "error" });
    }
  }
  async function re(x) {
    if (l) {
      l = !1;
      for (let v of (await e.listChildren(o)) ?? []) r.add(v);
    }
    if (f) {
      if (e.isYesStanding()) {
        await go(x);
        return;
      }
      (f = !1), (h = g - 1), await I();
      return;
    }
    if (y) (y = !1), await I();
  }
  async function go(x) {
    if (M) return;
    if (e.refusal()) {
      await O(), e.stopped("refused");
      return;
    }
    let v = x,
      no = e.turn.onBegin(() => {
        v = "wait";
      }),
      q = e.turn.onEnd((H) => {
        v = H ? "wait" : "wake";
      });
    try {
      await Promise.all([O(), e.enable(o, () => v)]);
    } finally {
      no(), q();
    }
    e.stopped("enabled");
  }
  async function I() {
    Q = void 0;
    let x = e.turn.isRunning() && n && h === Number.NEGATIVE_INFINITY,
      v = M || f,
      no = e.turn.isRunning() && !x;
    if (v || to || no || h === g) {
      y = !v;
      return;
    }
    to = !0;
    let q = !1;
    try {
      let H = x ? [] : ((await e.listChildren(o)) ?? []).filter((F) => !r.has(F)),
        te = x || (H.length > 0 && (n || H.some((F) => !s.has(F))));
      if (M || !te) return;
      if (e.turn.isRunning() && !x) {
        y = !0;
        return;
      }
      if (e.refusal()) {
        await O(), e.stopped("refused");
        return;
      }
      (h = g), (V = !1), (Y = !1);
      let ho = new AbortController();
      u = ho;
      let io = await e.ask(o, ho.signal).finally(() => {
        u = void 0;
      });
      if (M) return;
      switch (io) {
        case "enable":
          if (e.turn.isRunning() && !e.refusal()) {
            (f = !0), e.deferred();
            return;
          }
          await go("wake");
          return;
        case "decline": {
          (N = !1), (j = 0), (l = e.turn.isRunning());
          let F = await e.listChildren(o);
          for (let se of [...H, ...(F ?? [])]) r.add(se);
          return;
        }
        case "withdrawn":
          if (!N) (N = !0), e.unanswered();
          y = !0;
          return;
        case "retry":
          y = !0;
          return;
        case "closed":
        case "unpicked":
          if (!N) (N = !0), e.unanswered();
          if (!V) (j += 1), (Y = io === "unpicked");
          if (j >= Co) {
            await O(), e.stopped("no_pick");
            return;
          }
          if (io === "unpicked") {
            (h = e.turn.isRunning() ? g - 1 : g), (y = !0);
            return;
          }
          (h = g - 1), (q = !0);
          break;
        case "no_one_to_ask":
          await O(), e.stopped("no_one_to_ask");
          return;
      }
    } finally {
      to = !1;
    }
    if (q) await I();
  }
  async function O() {
    if (M) return;
    (M = !0), (y = !1), uo(), u?.abort(), oe(), ee(), await Zo.close();
  }
  return (co(), { declined: () => [...r], isClosed: () => M, dispose: O });
}
var No = "They'll load when this turn ends.";
function Io(o, e) {
  let r = M0.get();
  if (r?.stage !== "watching" || r.folder !== o) return;
  switch (e) {
    case "refused":
      M0.set({ stage: "wanted", folder: o, ...(r.loaded !== void 0 && { loaded: r.loaded }) });
      return;
    case "no_one_to_ask":
    case "no_pick":
      M0.set({ stage: "off", folder: o });
      return;
    case "enabled":
      return;
  }
}
import { utimes as Ce } from "fs/promises";
async function b(o) {
  let e = new Date();
  await Ce(o, e, e).catch((r) => t(`dev mods: ${o} keeps its old time: ${d(r)}`));
}
function J() {
  if (KRl.get() !== void 0) return;
  KRl.set(
    ULo.onEnd(() => {
      try {
        for (let o of [...(l0e.get() ?? []), ...(svn.get() ?? [])]) b(o);
      } catch (o) {
        t(`dev mods: the turn-end refresh failed: ${d(o)}`, { level: "error" });
      }
    }),
  );
}
import { basename as Ie } from "path";
function W(o, e, r) {
  let s = r === "enable_failed" ? "enabling" : "loading",
    n = c3i(Ore(Ie(o), e));
  if (r === "enable_failed") hte(tyt, n);
  else nse(tyt, n);
  return (
    m("plugin_dev_mods", r), t(`dev mods: ${s} ${o} failed: ${d(e)}`, { level: "error" }), "failed"
  );
}
function Ho(o, e, r) {
  return {
    root: o,
    before: new Map(),
    after: r.after,
    present: r.present,
    unserved: r.unserved,
    outcome: e,
  };
}
async function Fo(o, e, r) {
  let s = (await N3n(o)) ?? [],
    f = e === "reloaded" ? await oi(r.storageV5, r.credentials) : { enabled: [], disabled: [] },
    [l] = pHl([...f.enabled, ...f.disabled], [o]);
  for (let u of o6i(
    Ho(o, e, { present: s, after: l?.loaded ?? new Map(), unserved: l?.unserved ?? new Set() }),
    rNs,
    (g) => kRr.get()?.isUnloaded(g) ?? !1,
  ))
    hte(u.plugin, u.text);
}
async function oo(o, e) {
  let r = sa()?.toolContext(new AbortController());
  await Fo(o, e, { storageV5: r?.storageV5, credentials: r?.credentials }).catch((s) =>
    t(`dev mods: the lines for ${o} were not told: ${d(s)}`, { level: "error" }),
  );
}
async function eo(o, e = !1) {
  let r = e ? { isUnasked: e } : {};
  try {
    await ERe.get()?.joinPluginDir(o);
  } catch (s) {
    let n = M0.get();
    if ((n?.stage === "watching" || n?.stage === "consented") && n.folder === o)
      M0.set({
        stage: "wanted",
        folder: o,
        ...(n.stage === "watching" && n.loaded !== void 0 && { loaded: n.loaded }),
      });
    return (W(o, s, "enable_failed"), { kind: "off", reason: d(s) });
  }
  try {
    if (
      (M0.set({ stage: "enabled", folder: o }),
      l0e.set(dG(l0e.get() ?? [], [o])),
      J(),
      await b(o),
      await G(0),
      !e)
    ) {
      let u = sa()?.toolContext(new AbortController());
      h8i(o, u?.storageV5);
    }
    let s = await $Lo(),
      n = Z(),
      l =
        s === "reloaded" && (KOo(n) || bOs(n))
          ? { kind: "enabled", load: "kept-out", cause: GBs(), ...r }
          : { kind: "enabled", load: s, ...r };
    return (await oo(o, s), c("plugin_dev_mods", { enabled: !0 }), l);
  } catch (s) {
    return { kind: "enabled", load: W(o, s, "enable_failed"), ...r };
  }
}
function C() {
  let o = sa()?.permissionMode();
  return o === "bypassPermissions" || (o === "auto" && kc() && !Cye());
}
function Wo(o, e) {
  let r = e.isUnasked === !0 ? "The permission mode turned on" : "The person enabled";
  switch (e.load) {
    case "reloaded":
      return `${r} mod hot-reloading for this session and the mods under ${o} loaded: they load and reload by themselves as their files change; the transcript names any mod that failed.`;
    case "held":
      return `${r} mod hot-reloading for this session, but the mods under ${o} wait for /reload-plugins (the load would rewrite the prompt cache): they are NOT loaded yet.`;
    case "kept-out":
      return `${r} mod hot-reloading for this session, but the hooks modules of the mods under ${o} had NOT loaded when this notice was written. They count as a person's hooks modules, not an organization's. The reason: ${e.cause}. You get no further notice about them, so do not say they are running, and /reload-plugins does not load them sooner. A mod with no hooks module did load.`;
    case "unbound":
      return `${r} mod hot-reloading for this session, but the mods under ${o} did not load (this session cannot reload its plugins; only a restart loads them).`;
    case "failed":
      return `${r} mod hot-reloading for this session, but the mods under ${o} did not load (the load failed; the transcript says why, and /reload-plugins tries again).`;
  }
}
function Uo(o, e) {
  switch (e.kind) {
    case "enabled":
      return Wo(o, e);
    case "declined":
      return `The person declined mod hot-reloading: what this run wrote under ${o} is written but NOT loaded (a mod that loaded when the session started keeps running as it loaded). Do not say the change is running. It loads the next time this session starts (/reload-plugins reloads only a mod that loaded at the start); the person can ask again.`;
    case "unanswered":
      return `The person has not answered the mod hot-reloading question yet; it is asked again once a turn ends. What this run wrote under ${o} is written but NOT loaded yet. Do not say it was declined, and do not suggest --plugin-dir or a restart.`;
    case "off":
      return `Mod hot-reloading is off in this session (${e.reason}): mods under ${o} are not loaded.`;
  }
}
var po = (o, e) => QHs(Uo(o, e));
var ro = { kind: "unanswered" };
function S(o, e, r = "wake") {
  let s = e.kind === "enabled",
    n = s && r === "wake";
  if (s) XS((f) => f.value === po(o, ro));
  sc({
    agentId: at(),
    value: po(o, e),
    mode: "task-notification",
    rowSource: "harness",
    skipAttachments: !0,
    isMeta: JHs,
    ...(!n && { passive: !0 }),
    priority: "next",
  });
}
var Jpn = "nobody could be asked";
function P(o) {
  if (Z2i.get() === o) return;
  Z2i.set(o), S(o, { kind: "off", reason: Jpn });
}
var $o = "the question got no pick three times";
var Ko = {
  hooks_modules_off: "hooks modules are switched off in this process",
  all_hooks_disabled: "the organization disables all hooks",
  sideload_disabled: "the organization forbids side-loaded plugins",
  local_dirs_blocked: "the organization blocks plugins from local folders",
  managed_hooks_only: "the organization allows only managed hooks",
  hooks_disabled_in_settings: "hooks are turned off in your settings (disableAllHooks)",
  safe_mode: "the session runs in safe mode",
  diskless: "this kind of cloud session has no disk to load mods from",
  bare_mode: "the session runs in bare mode",
  dont_ask: "the session is in dontAsk mode",
  untrusted: "the workspace is not trusted",
};
function jo(o, e) {
  switch (o) {
    case "enabled":
      return;
    case "refused":
      if (e === void 0) return;
      return { kind: "off", reason: Ko[e] };
    case "no_one_to_ask":
      return { kind: "off", reason: Jpn };
    case "no_pick":
      return { kind: "off", reason: $o };
  }
}
function Bo(o, e, r = D) {
  let s = jo(e, r());
  if (e === "no_one_to_ask") P(o);
  else if (s !== void 0) S(o, s);
}
var Vo = "In this permission mode the mods Claude writes turn on without asking.";
function Yo(o, e) {
  let r = PL.watch(o, {
      persistent: !0,
      ignoreInitial: !0,
      followSymlinks: !1,
      ignorePermissionErrors: !0,
      ignored: bLs(o, eee(), () => !1),
      usePolling: !0,
      interval: gDo,
    }),
    s = () => e();
  return (
    r.on("add", s),
    r.on("addDir", s),
    r.on("change", s),
    r.on("unlink", s),
    r.on("unlinkDir", s),
    r.on("error", (n) => t(`dev mods: the watch on ${o}: ${d(n)}`, { level: "warn" })),
    { close: () => r.close() }
  );
}
async function T() {
  try {
    let o = M0.get();
    if (o?.stage !== "wanted") return;
    if (D() !== void 0) return;
    if (!X() && !C()) {
      if (
        (a("plugin_dev_mods", "no_one_to_ask"),
        M0.set({ stage: "off", folder: o.folder }),
        o.loaded === void 0)
      )
        P(o.folder);
      return;
    }
    await sr(o.folder, { recursive: !0 });
    let e = M0.get();
    if (e?.stage !== "wanted") return;
    let { folder: r, loaded: s } = e,
      n = {},
      f = !1,
      l = Po(r, {
        watchRoot: Yo,
        loaded: s ?? [],
        listChildren: N3n,
        refusal: L,
        ask: async (u, g) => {
          if (((f = !(Q2i.get() ?? []).includes(r) && C()), f))
            return (c("plugin_dev_mods", { answer: w("unasked") }), hte(tyt, Vo), "enable");
          let h = await Oo(u, g);
          if (h !== "no_one_to_ask" && h !== "retry") Z2i.set(void 0);
          if (h === "decline") Q2i.set([...(Q2i.get() ?? []), r]), S(u, { kind: "declined" });
          return h;
        },
        enable: async (u, g) => S(u, await eo(u, f), g()),
        isYesStanding: () => !f || C(),
        deferred: () => hte(tyt, No),
        unanswered: () => S(r, ro),
        stopped: (u) => {
          n.release?.(), Io(r, u), Bo(r, u);
        },
        clock: oNs,
        turn: ULo,
        quietMs: So,
      });
    M0.set({ stage: "watching", folder: r, watch: l, ...(s !== void 0 && { loaded: s }) }),
      (n.release = Ut(() => l.dispose()));
  } catch (o) {
    t(`dev mods: the watch did not start: ${d(o)}`, { level: "error" });
  }
}
import { readdirSync as ar } from "fs";
import { join as mr } from "path";
import { statSync as ir } from "fs";
function Qo(o) {
  try {
    return ir(o, { throwIfNoEntry: !1 })?.isFile() === !0;
  } catch (e) {
    if (_n(e)) return !1;
    throw e;
  }
}
function qo(o) {
  try {
    return ar(o, { withFileTypes: !0 })
      .filter((e) => (e.isDirectory() || e.isSymbolicLink()) && M_n(e.name))
      .map((e) => e.name)
      .filter((e) => Qo(mr(o, e, Ip)))
      .toSorted();
  } catch (e) {
    if (_n(e)) return;
    throw e;
  }
}
async function zo(o) {
  try {
    let e = qo(o);
    if (e === void 0 || e.length === 0) {
      let r = e !== void 0 && (X() || C());
      M0.set(r ? { stage: "wanted", folder: o, loaded: e } : void 0), await T();
      return;
    }
    M0.set({ stage: "wanted", folder: o, loaded: e }),
      svn.set(dG(svn.get() ?? [], [o])),
      await ERe.get()?.joinPluginDir(o),
      J(),
      await b(o),
      await G(0),
      await oo(o, await $Lo()),
      c("plugin_dev_mods", { loaded_at_start: !0 }),
      await T();
  } catch (e) {
    let r = M0.get();
    if ((r?.stage === "wanted" || r?.stage === "present") && r.folder === o)
      M0.set({ stage: "wanted", folder: o }), T();
    W(o, e, "load_failed");
  }
}
function _() {
  try {
    let o = M0.get();
    switch (o?.stage) {
      case "consented":
        if (D() === void 0) eo(o.folder);
        return;
      case "present":
        if (sa()?.permissionMode() === "dontAsk") M0.set({ stage: "wanted", folder: o.folder });
        else if (D() === void 0) zo(o.folder);
        return;
      case "wanted":
        T();
        return;
      case "enabled":
        b(o.folder);
        return;
      case void 0:
      case "watching":
      case "off":
        return;
    }
  } catch (o) {
    t(`dev mods: the catch-up failed: ${d(o)}`, { level: "error" });
  }
}
async function Go() {
  let o = M0.get(),
    e = ZVt(B());
  try {
    if (o?.stage === "watching" && o.folder !== e) await o.watch.dispose();
    let r = M0.get(),
      s = r !== void 0 && r.folder !== e,
      n = r === void 0 || r.stage === "off" || (r.stage === "watching" && r.watch.isClosed());
    if (s || n) M0.set({ stage: "wanted", folder: e });
    FHr.set(_);
    let f = L(),
      l = M0.get()?.stage;
    if (f === void 0 && l === "consented") _();
    else if (f === void 0) {
      if (l === "present") M0.set({ stage: "wanted", folder: e });
      await T();
    } else if (f === "dont_ask") P(e);
  } catch (r) {
    t(`dev mods: handing out ${e} started nothing: ${d(r)}`, { level: "error" });
  }
  return e;
}
var cr = "${CLAUDE_DEV_MODS_DIR}";
async function tMi(o, e) {
  let { DEV_MODS_PLACEHOLDER: r } = U;
  if (!o.includes(r)) return o;
  let s = l6n(),
    n = s === void 0 ? B() : q_e(s),
    f = e.isPreload || s !== void 0 ? ZVt(n) : await Go();
  return o.replaceAll(r, f);
}
function Xo() {
  let o = ZVt(B()),
    e = M0.get();
  if (e !== void 0 && e.folder === o && e.stage !== "off") return;
  if (e?.stage === "watching")
    e.watch.dispose().catch((s) => t(`dev mods: the watch did not close: ${d(s)}`));
  M0.set({ stage: "present", folder: o }), FHr.set(_), _();
}
import { mkdirSync as xr } from "fs";
function dbs() {
  zRl.set(tMi);
  try {
    let o = g8i(),
      e = M0.get();
    if (!(o !== void 0 && l4n(o, B()) && !(e?.stage === "enabled" && e.folder === o))) {
      Xo();
      return;
    }
    if (e?.stage === "watching")
      e.watch.dispose().catch((s) => t(`dev mods: the watch did not close: ${d(s)}`));
    if ((M0.set({ stage: "consented", folder: o }), FHr.set(_), L() === void 0))
      xr(o, { recursive: !0 }), _();
  } catch (o) {
    t(`dev mods: the restore failed: ${d(o)}`, { level: "error" });
  }
}
export { Tzn, Jpn, tMi, dbs };
