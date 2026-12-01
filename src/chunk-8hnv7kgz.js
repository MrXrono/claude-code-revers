// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ve, _e, SYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gfi } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Cs } from "/$bunfs/root/chunk-j85bstts.js";
import { Ig } from "/$bunfs/root/chunk-1qref4py.js";
import { eot, mkn, Op, ute, l9n } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { hostname as O } from "os";
var R = 2,
  w = 1e4,
  P = 600000,
  x = 2592000000;
function C() {
  try {
    return O();
  } catch {
    return "unknown";
  }
}
function T(e) {
  return {
    now: e,
    version: {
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
    host: C(),
    platform: E(),
    ownPid: process.pid,
    isGone: Ig,
  };
}
function _(e, n) {
  let o = n.stickyStrikes ?? R,
    a = { ...e.fullscreenBootPending },
    u = e.fullscreenAutoDisabled,
    d = e.fullscreenBootStrikes?.version === n.version ? e.fullscreenBootStrikes.count : 0;
  if (u && u.version !== n.version) u = void 0;
  let r = 0,
    c = !1,
    m = Number.POSITIVE_INFINITY;
  for (let [f, y] of Object.entries(a)) {
    let k = Number(f);
    if (!Number.isInteger(k) || k < 1 || typeof y !== "object" || !y) {
      delete a[f];
      continue;
    }
    let g = Math.max(0, n.now - y.startedAt);
    if (y.host !== n.host || y.platform !== n.platform) {
      if (g > x) delete a[f];
      continue;
    }
    if (y.died !== void 0 || k === n.ownPid || n.isGone(k)) {
      if ((delete a[f], y.version === n.version)) (r += 1), (m = Math.min(m, g));
    } else if (g > P) delete a[f];
    else c = !0;
  }
  let h = { kind: "none" };
  if (u) h = { kind: "disabled" };
  else if (r > 0) {
    d += r;
    let f = Number.isFinite(m) ? m : 0;
    if (d >= o)
      (u = { version: n.version, at: n.now, strikes: d }),
        (h = { kind: "tripped", strikes: d, newStrikes: r, pendingAgeMs: f }),
        (d = 0);
    else h = { kind: "strike", strikes: d, newStrikes: r, pendingAgeMs: f };
  } else if (c) h = { kind: "pending_alive" };
  return {
    next: {
      fullscreenBootPending: Object.keys(a).length > 0 ? a : void 0,
      fullscreenBootStrikes: d > 0 ? { count: d, version: n.version } : void 0,
      fullscreenAutoDisabled: u,
    },
    decision: h,
  };
}
function B(e, n) {
  let o = (a) =>
    Object.keys(a.fullscreenBootPending ?? {})
      .sort()
      .join(",");
  return (
    o(e) !== o(n) ||
    (e.fullscreenBootStrikes?.count ?? 0) !== (n.fullscreenBootStrikes?.count ?? 0) ||
    e.fullscreenBootStrikes?.version !== n.fullscreenBootStrikes?.version ||
    e.fullscreenAutoDisabled?.version !== n.fullscreenAutoDisabled?.version ||
    e.fullscreenAutoDisabled?.at !== n.fullscreenAutoDisabled?.at
  );
}
function Mpr() {
  let e = _e();
  return (
    e.fullscreenAutoDisabled?.version ===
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
      }.VERSION ||
    (e.fullscreenBootStrikes?.version ===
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
      }.VERSION &&
      e.fullscreenBootStrikes.count > 0)
  );
}
var M = `Claude Code's fullscreen renderer didn't finish starting last time on this machine, so this launch is using the classic renderer. It will try fullscreen again next launch; /tui classic keeps the classic renderer.
`,
  I = `Claude Code's fullscreen renderer has repeatedly failed to start on this machine, so it has been turned off here. Run /tui fullscreen to try it again (this also resets after an update).
`;
function dal(e) {
  let n = e?.state ?? eot,
    o = ute(n);
  if (o === "env_on" || o === "bg_forced_on" || s.CLAUDE_CODE_EXIT_AFTER_FIRST_RENDER)
    return { kind: "none" };
  let a = T(Date.now()),
    u = _e(),
    { next: d, decision: r } = _(u, a);
  if (B(u, d))
    Ve((c) => {
      let m = _(c, a).next;
      return B(c, m) ? { ...c, ...m } : c;
    }, e?.storageV5);
  if (r.kind === "strike" || r.kind === "tripped" || r.kind === "disabled") {
    n.crashAutoOff = !0;
    let c = l9n(o) === "fullscreen";
    if (r.kind !== "disabled") {
      if (
        (l("tengu_fullscreen_crash_auto_off", {
          sticky: r.kind === "tripped",
          strikes: r.strikes,
          new_strikes: r.newStrikes,
          pending_age_ms: r.pendingAgeMs,
          would_be_entry_path: p(o),
          overrides_fullscreen: c,
        }),
        c)
      )
        process.stderr.write(r.kind === "tripped" ? I : M);
    }
    t(
      `fullscreen disabled: a previous fullscreen launch on this machine died before it was healthy (${r.kind}) \xB7 /tui fullscreen or CLAUDE_CODE_NO_FLICKER=1 to override`,
    );
  } else if (r.kind !== "none") t(`fullscreen boot canary: ${r.kind}`);
  return r;
}
function Hys(e) {
  return Ve(
    (n) =>
      n.fullscreenAutoDisabled === void 0 && n.fullscreenBootStrikes === void 0
        ? n
        : { ...n, fullscreenAutoDisabled: void 0, fullscreenBootStrikes: void 0 },
    e,
  );
}
var S = new Set(["settings_on", "upsell_trial_on", "ant_default", "fresh_install_on", "gb_on"]);
class A {
  canary = { status: "idle" };
  recordMaybeOnDisk = void 0;
  exitHook = void 0;
  retire() {
    if (this.canary.status === "armed") {
      if ((this.canary.cleanup(), this.canary.timer !== void 0)) clearTimeout(this.canary.timer);
    }
    if (
      ((this.canary = { status: "idle" }),
      (this.recordMaybeOnDisk = void 0),
      this.exitHook !== void 0)
    )
      process.off("exit", this.exitHook), (this.exitHook = void 0);
  }
}
var N = new W(() => new A());
function b() {
  return N.of(F().host);
}
function v(e, n, o) {
  let a = e.fullscreenBootPending?.[String(n)] !== void 0;
  if (!a && !(o && e.fullscreenBootStrikes)) return e;
  let u = e.fullscreenBootPending;
  if (a && u) {
    let { [String(n)]: d, ...r } = u;
    u = Object.keys(r).length > 0 ? r : void 0;
  }
  return {
    ...e,
    fullscreenBootPending: u,
    fullscreenBootStrikes: o ? void 0 : e.fullscreenBootStrikes,
  };
}
function H(e) {
  if (e.exitHook !== void 0) return;
  (e.exitHook = () => {
    if (e.recordMaybeOnDisk !== void 0 && Yo()) {
      let n = e.recordMaybeOnDisk;
      SYo((o) => v(o, n, !1));
    }
  }),
    process.on("exit", e.exitHook);
}
async function cal(e) {
  let n = e?.state ?? eot,
    o = b();
  if (o.canary.status !== "idle") return o.canary.status === "armed";
  if (!Cl() || s.CLAUDE_CODE_EXIT_AFTER_FIRST_RENDER) return !1;
  if (!n.crashAutoOff && mkn() && S.has(ute(n)))
    (n.crashAutoOff = !0),
      t(
        "fullscreen disabled: turned off on this machine after repeated failed starts (recorded sticky auto-disable, honoured at REPL mount) \xB7 /tui fullscreen or CLAUDE_CODE_NO_FLICKER=1 to override",
      );
  if (!Op(n)) return !1;
  if (!S.has(ute(n))) return !1;
  let a = process.pid,
    u = {
      startedAt: Date.now(),
      version: {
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
      host: C(),
      platform: E(),
    },
    d = Ut(() =>
      D(
        o,
        o.canary.status === "armed" &&
          o.canary.firstFrameAt !== void 0 &&
          (process.exitCode === void 0 || process.exitCode === 0) &&
          !gfi()
          ? "healthy"
          : "withdrawn",
      ),
    );
  H(o),
    (o.canary = {
      status: "armed",
      pid: a,
      cleanup: d,
      onHealthy: e?.onHealthy,
      healthyAfterMs: e?.healthyAfterMs ?? w,
      firstFrameAt: void 0,
      timer: void 0,
      storageV5: e?.storageV5,
    }),
    (o.recordMaybeOnDisk = a),
    Cs("fullscreen_canary_arm_start");
  try {
    await Ve(
      (r) => ({ ...r, fullscreenBootPending: { ...r.fullscreenBootPending, [String(a)]: u } }),
      e?.storageV5,
    );
  } catch (r) {
    i(r);
  } finally {
    Cs("fullscreen_canary_armed");
  }
  return o.canary.status === "armed";
}
function ual(e = Date.now()) {
  let n = b();
  if (n.canary.status !== "armed" || n.canary.firstFrameAt !== void 0) return;
  (n.canary.firstFrameAt = e),
    (n.canary.timer = setTimeout(
      (o) => {
        D(o, "healthy").catch(i);
      },
      n.canary.healthyAfterMs,
      n,
    )),
    n.canary.timer.unref?.();
}
async function D(e, n) {
  if (e.canary.status !== "armed") return;
  let { pid: o, cleanup: a, timer: u, onHealthy: d, storageV5: r } = e.canary;
  if (((e.canary = { status: "settled" }), a(), u !== void 0)) clearTimeout(u);
  if ((await Ve((c) => v(c, o, n === "healthy"), r), e.recordMaybeOnDisk === o))
    e.recordMaybeOnDisk = void 0;
  if ((t(`fullscreen boot canary: ${n}`), n === "healthy" && d))
    try {
      await d();
    } catch (c) {
      i(c);
    }
}
async function Dpr() {
  let e = b();
  if (e.canary.status !== "armed") return !1;
  let { pid: n, cleanup: o, timer: a, storageV5: u } = e.canary;
  if (((e.canary = { status: "settled" }), o(), a !== void 0)) clearTimeout(a);
  if (e.recordMaybeOnDisk === n) e.recordMaybeOnDisk = void 0;
  let d = !1;
  return (
    await Ve((r) => {
      let c = r.fullscreenBootPending?.[String(n)];
      if (c === void 0 || c.died !== void 0) return r;
      return (
        (d = !0),
        {
          ...r,
          fullscreenBootPending: {
            ...r.fullscreenBootPending,
            [String(n)]: { ...c, died: "render_error" },
          },
        }
      );
    }, u),
    t("fullscreen boot canary: failure recorded"),
    d
  );
}
export { Mpr, dal, Hys, cal, ual, Dpr };
