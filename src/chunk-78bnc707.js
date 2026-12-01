// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, Zae, Dtr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, mC, nc, Lw } from "/$bunfs/root/chunk-8e8ebty4.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, Eut, cC } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qo } from "/$bunfs/root/chunk-v0gafg2n.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ve, _e, $K } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i1, N$e } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { xt, ld } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { xXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Nu, dw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { nR } from "/$bunfs/root/chunk-dkyakv15.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { pkn, i9n, a9n, Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { NP } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { L0t, nT } from "/$bunfs/root/chunk-h783r0rr.js";
import { Yh } from "/$bunfs/root/chunk-99e3szyf.js";
import { DSe, Cee } from "/$bunfs/root/chunk-chzqfgbf.js";
import { Hpt, o4e } from "/$bunfs/root/chunk-39vbs1zh.js";
import { D, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function $ir(r) {
  let e = qo();
  D(() => {
    let n = r?.[0]?.uuid;
    if (r === void 0 || n === void 0) return;
    let o = e.subscribe(() => {
      let s = e.getState().transcripts[at()]?.messages;
      if (s !== void 0 && !s.some((u) => u.uuid === n)) r.splice(0), o();
    });
    return o;
  }, [r, e]);
}
V();
function Uir() {
  let r = qo(),
    e = Yh();
  D(() => {
    return;
  }, [r, e]);
}
function Bir(r) {
  return r.map((e) => {
    let n;
    if (e.config.type === "sse" || e.config.type === "http")
      n = Hpt(
        { type: e.config.type, url: e.config.url, headers: e.config.headers },
        e.config.scope,
      );
    else if (e.config.type === "claudeai-proxy")
      n = { type: "claudeai-proxy", url: e.config.url, id: e.config.id };
    else if (e.config.type === "stdio" || e.config.type === void 0)
      n = { type: "stdio", command: e.config.command, args: e.config.args };
    return {
      name: e.name,
      status: o4e(e.type),
      config: n,
      scope: e.config.scope,
      source: KI(e.name, e.config),
      serverInfo: wa(e) ? e.serverInfo : void 0,
      error: e.type === "failed" ? e.error : void 0,
      error_code: xXr(e),
    };
  });
}
var hXa = { CLAUDE_CODE_TUI_TRIAL: "fullscreen" };
function h(r, e) {
  Ve(
    (n) => ((n.fullscreenUpsellSeenCount ?? 0) >= r ? n : { ...n, fullscreenUpsellSeenCount: r }),
    e,
  );
}
function Gcs(r) {
  h(a9n, r);
}
function U_i(r) {
  let e = pkn();
  if (e.upsellImpression !== void 0) return e.upsellImpression;
  let n = Math.min((_e().fullscreenUpsellSeenCount ?? 0) + 1, a9n);
  return ((e.upsellImpression = n), h(n, r), n);
}
async function gXa(r) {
  let e = pkn();
  if (e.persisted || i9n() !== "fullscreen") return !1;
  if (xt().tui !== void 0)
    return (
      t("fullscreen trial: settings.tui was set explicitly during the trial \u2014 not persisting"),
      !1
    );
  if (!Op())
    return (
      t(
        "fullscreen trial: renderer is not fullscreen this session (auto-off) \u2014 not persisting",
      ),
      !1
    );
  let n = !1,
    { error: o } = await ld(
      "userSettings",
      (s) => ((n = s?.tui !== void 0), n ? null : { tui: "fullscreen" }),
      void 0,
      r,
    );
  if (o) return (i(o), a("tui_fullscreen_upsell_trial", "settings_write_failed"), !1);
  if (n)
    return (
      t(
        "fullscreen trial: settings.tui was set explicitly during the trial (seen inside the queued write) \u2014 not persisting",
      ),
      !1
    );
  return (
    Gcs(r),
    (e.persisted = !0),
    c("tui_fullscreen_upsell_trial"),
    l("tengu_fullscreen_upsell_trial_persisted", {
      session_age_ms: Math.round(process.uptime() * 1000),
    }),
    t("fullscreen trial: healthy \u2014 persisted settings.tui=fullscreen"),
    !0
  );
}
async function yXa(r) {
  let e = nR();
  if (!e?.teamName || !e?.agentName) {
    t("[Reconnection] computeInitialTeamContext: No teammate context set (not a teammate)");
    return;
  }
  let { teamName: n, agentId: o, agentName: s } = e,
    u = await nT(n, r);
  if (!u) {
    i(
      Ze(
        Error(`[computeInitialTeamContext] Could not read team file for ${n}`),
        "[computeInitialTeamContext] Could not read team file",
      ),
    );
    return;
  }
  let m = L0t(n),
    f = !o;
  return (
    t(
      `[Reconnection] Computed initial team context for ${f ? "leader" : `teammate ${s}`} in team ${n}`,
    ),
    {
      teamName: n,
      teamFilePath: m,
      leadAgentId: u.leadAgentId,
      selfAgentId: o,
      selfAgentName: s,
      isLeader: f,
      teammates: {},
    }
  );
}
async function _Xa(r, e, n, o) {
  let s = await nT(e, o);
  if (!s) {
    t(
      `[initializeTeammateContextFromSession] Could not read team file for ${e} (agent: ${n}) \u2014 team may have been disbanded`,
      { level: "error" },
    );
    return;
  }
  let u = s.members.find((S) => S.name === n);
  if (!u) t(`[Reconnection] Member ${n} not found in team ${e} - may have been removed`);
  let m = u?.agentId,
    f = L0t(e);
  r((S) => ({
    ...S,
    teamContext: {
      teamName: e,
      teamFilePath: f,
      leadAgentId: s.leadAgentId,
      selfAgentId: m,
      selfAgentName: n,
      isLeader: !1,
      teammates: {},
    },
  })),
    t(`[Reconnection] Initialized agent context from session for ${n} in team ${e}`);
}
import { stat as k } from "fs/promises";
import { homedir as x } from "os";
import { join as v, sep as C } from "path";
var F = 604800000,
  j_i = 1000;
function SXa(r) {
  let e = [`This session was opened by an external deep link in ${E(r.cwd)}`];
  if (r.repo) {
    let n = r.lastFetch ? dw(r.lastFetch) : "never",
      o = !r.lastFetch || Date.now() - r.lastFetch.getTime() > F;
    e.push(
      `Resolved ${r.repo} from local clones \xB7 last fetched ${n}${o ? " \u2014 CLAUDE.md may be stale" : ""}`,
    );
  }
  if (r.prefillLength)
    e.push(
      r.prefillLength > j_i
        ? `The prompt below (${Nu(r.prefillLength)} chars) was supplied by the link \u2014 scroll to review the entire prompt before pressing Enter.`
        : "The prompt below was supplied by the link \u2014 review carefully before pressing Enter.",
    );
  return e.join(`
`);
}
async function wXa(r) {
  let e = await N$e(r);
  if (!e) return;
  let n = await i1(e),
    [o, s] = await Promise.all([
      b(v(e, "FETCH_HEAD")),
      n ? b(v(n, "FETCH_HEAD")) : Promise.resolve(void 0),
    ]);
  if (o && s) return o > s ? o : s;
  return o ?? s;
}
async function b(r) {
  try {
    let { mtime: e } = await k(r);
    return e;
  } catch {
    return;
  }
}
function E(r) {
  let e = x();
  if (r === e) return "~";
  if (r.startsWith(e + C)) return "~" + r.slice(e.length);
  return r;
}
function ayo(r, { replacesProcess: e }) {
  return $K() === void 0 && NP() && !(e && Dtr()) ? r.jobId : void 0;
}
async function zcs(r) {
  let e = await I(r);
  return (a("resume_live_background_open", e.reason, { entrypoint: p(r.entrypoint) }), e);
}
async function I({ holder: r, entrypoint: e, prompt: n, storageV5: o }) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return { reason: "not_openable" };
  let s = ayo(r, { replacesProcess: !0 });
  if (s === void 0) return { reason: "not_openable" };
  try {
    await DSe();
  } catch (m) {
    return { reason: "open_failed", detail: d(m), promptSent: !1 };
  }
  let u = typeof n === "string" && n.trim() !== "";
  if (u) {
    let m = n.trimStart();
    if (m.startsWith("!") || m.startsWith("/"))
      return {
        reason: "prompt_undelivered",
        detail: `a prompt starting with ${m.startsWith("!") ? "!" : "/"} would run as a command there`,
        delivery: "failed",
      };
    let [{ replyToJob: f }, { getJobDir: S, readJobState: T }] = await Promise.all([
      import("/$bunfs/root/chunk-mrqzqcs2.js"),
      import("/$bunfs/root/chunk-y49ctmgt.js"),
    ]);
    if ((await T(S(s), o))?.block !== void 0)
      return {
        reason: "prompt_undelivered",
        detail: "it is waiting on your answer to a question",
        delivery: "failed",
      };
    process.stdout.write(
      Pe.dim(`Sending your prompt to the background session (${s})\u2026
`),
    );
    let g = await f(s, n, void 0, void 0, void 0, o, { nextTurn: !0 });
    if (g) {
      let y = g.code === "ENOCONN" || g.code === "ETIMEOUT";
      return {
        reason: "prompt_undelivered",
        detail: y
          ? "its background service didn't answer"
          : g.code === "ENOJOB"
            ? "it is no longer running"
            : g.err,
        delivery: g.queued === !0 ? "queued" : y ? "unconfirmed" : "failed",
      };
    }
  }
  try {
    return await B_i(s, e, o, { promptSent: u });
  } catch (m) {
    return { reason: "open_failed", detail: d(m), promptSent: u };
  }
}
async function B_i(r, e, n, { promptSent: o = !1 } = {}) {
  return (
    c("resume_live_background_open", { entrypoint: p(e), prompt_sent: o }),
    Cee(
      {
        args: ["attach", r],
        preSpawn: () =>
          process.stdout.write(
            Pe.dim(
              o
                ? `Sent your prompt to the background session (${r}); opening it\u2026
`
                : `Opening the background session (${r})\u2026
`,
            ),
          ),
      },
      n,
    )
  );
}
import { isAbsolute as P, resolve as R, win32 as _ } from "path";
async function jir(r, e, n = cC) {
  if (
    !(P(r) || _.isAbsolute(r)) ||
    Qo(r) ||
    mC(r) ||
    mC(_.normalize(r)) ||
    Lw(r) ||
    Lw(R(r)) ||
    nc(r)
  )
    return (
      t(`[${e}] session reported a network-path cwd \u2014 not adopting`, { level: "warn" }), !1
    );
  if (await Eut(r, Zae(), n))
    return (
      t(
        `[${e}] session-reported cwd's local ancestry could not be verified as network-free \u2014 not adopting`,
        { level: "warn" },
      ),
      !1
    );
  return !0;
}
export { $ir, Uir, Bir, hXa, Gcs, U_i, gXa, ayo, zcs, B_i, yXa, _Xa, jir, j_i, SXa, wXa };
