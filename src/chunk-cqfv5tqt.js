// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, _h, zW } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf, L6 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me, Gl, ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, Ze, H, d, b, Zo, vm, JJe, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { A1 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { o, T, M, ce, x, j, I, Te, u, Fn, pt, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { tEt, Ul, QBt, HXr, A7 } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { hC } from "/$bunfs/root/chunk-4ja1j94k.js";
import { Pa, yU, RV, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { WAt } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { TH, uNn } from "/$bunfs/root/chunk-92yg74mg.js";
import { rNa, E0n, hZr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { doe } from "/$bunfs/root/chunk-tgngjq0q.js";
import { L7e, KR, Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { m_, UGe } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { ura, Eql, MUr, NGs, trt, Tql, W0e } from "/$bunfs/root/chunk-j5pd7dr0.js";
import { Vhe } from "/$bunfs/root/chunk-spf5v72s.js";
import { Oq } from "/$bunfs/root/chunk-b3827sr6.js";
import { oSt } from "/$bunfs/root/chunk-f73k5mwa.js";
import { _jr, oAn } from "/$bunfs/root/chunk-864bqnpc.js";
import { HZn } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { $jt } from "/$bunfs/root/chunk-en9rv9mf.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { hw } from "/$bunfs/root/chunk-7j8074g4.js";
import { Eln, O_, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function Wyt(e) {
  return /^[A-Za-z0-9._/@#:+-]{1,100}$/.test(e);
}
var gt =
  "To reattach to a cloud session, pass its id: `claude --cloud <session-id>` (find IDs at claude.ai/code).";
function Ckn(e) {
  return ct(e.trim()) !== null;
}
function TJi(e) {
  return `Error: ${xkn(e)} is not a cloud session ID.
For a session on this computer, run \`claude --resume ${e.trim()}\`. For a cloud session, pass its ID (session_... or cse_...) or its claude.ai/code URL.`;
}
function YUl() {
  return !1;
}
function AJi(e) {
  let n = "Error: ",
    r = "--cloud",
    a = `
${gt}`;
  if (e.hasPool || e.hasEnvironmentQuery) {
    let c = o8t(e.isChosenByNoMonorepo === !0);
    (n = c.prefix), (r = c.flag), (a = "");
  }
  if (e.loneWordValue !== void 0 && Ckn(e.loneWordValue)) return TJi(e.loneWordValue);
  if (e.print && !e.hasPool && !e.isCloudAttach && !e.headlessCloudPrint) {
    if (e.loneWordValue !== void 0)
      return `Error: --cloud ${xkn(e.loneWordValue)} is not a cloud session ID or URL.
With --print, --cloud sends the prompt to an existing cloud session: pass its ID (session_... or cse_...) or its claude.ai/code URL. To start a new cloud session from a description instead, drop --print.`;
    return `Error: ${r} cannot be combined with --print.
Starting a new cloud session with ${r} is interactive only: drop --print, or drop ${r} to run locally. To message an existing cloud session instead, pass its ID: \`claude -p "message" --cloud <session-id>\` (find IDs at claude.ai/code).`;
  }
  if (
    e.nonInteractive &&
    !e.hasPool &&
    !e.isCloudAttach &&
    !e.headlessCloud &&
    !e.headlessCloudPrint
  ) {
    if (e.loneWordValue !== void 0)
      return `Error: --cloud ${xkn(e.loneWordValue)} is not a cloud session ID or URL.
Without an interactive terminal, --cloud can only send the prompt to an existing cloud session: pass its ID (session_... or cse_...) or its claude.ai/code URL. To start a new cloud session, run in an interactive terminal.`;
    return `Error: ${r} requires an interactive terminal.
Non-interactive runs (piped stdout, --init-only, --sdk-url) run locally and would silently ignore ${r}. Drop ${r}, or run in an interactive terminal.`;
  }
  if (e.continue) return `${n}${r} cannot be combined with --continue.${a}`;
  if (e.hasConnect || e.hasSSH || e.hasTeleport) {
    let c = e.hasConnect ? "a cc:// connect URL" : e.hasSSH ? "`claude ssh`" : "--teleport";
    return `${n}${r} cannot be combined with ${c} \u2014 both choose where the session runs; pick one.`;
  }
  if (e.resume || e.fromPr) {
    let c = e.resume ? "--resume" : "--from-pr";
    return `${n}${r} cannot be combined with ${c}.${a}`;
  }
  return null;
}
function XUl(e) {
  return (
    !e.print &&
    !e.initOnly &&
    e.nonInteractive &&
    !e.hasSdkUrl &&
    e.inputFormat === "stream-json" &&
    e.outputFormat === "stream-json"
  );
}
function JUl(e) {
  return e.print && !e.initOnly && !e.hasSdkUrl && e.outputFormat !== "stream-json";
}
function CJi(e) {
  if (
    e.some(
      (n) =>
        n === "--environment" ||
        n.startsWith("--environment=") ||
        n === "--pool" ||
        n.startsWith("--pool="),
    )
  )
    return "--bg and --environment can't be combined. Use `claude -p '<task>' --environment <id>` directly to start a session on the environment.";
  return "--bg and --cloud can't be combined. Use `claude --cloud '<task>'` directly to start a cloud session.";
}
function o8t(e) {
  return { prefix: "Error: ", flag: "--environment" };
}
function ANo(e) {
  if (
    e.some(
      (n) =>
        n === "--environment" ||
        n.startsWith("--environment=") ||
        n === "--pool" ||
        n.startsWith("--pool="),
    )
  )
    return !0;
  return e.some(
    (n) =>
      n === "--cloud" || n.startsWith("--cloud=") || n === "--remote" || n.startsWith("--remote="),
  );
}
function Rkn(e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let a = L(e, r);
    if (a === "--") {
      for (let c = r; c < e.length; c++) n.push(L(e, c));
      break;
    }
    if (a.startsWith("--environment=") || a.startsWith("--pool=")) continue;
    if (a === "--environment" || a === "--pool") {
      if (e[r + 1] !== void 0 && !L(e, r + 1).startsWith("-")) r++;
      continue;
    }
    n.push(a);
  }
  return n;
}
var ht = 100;
function xkn(e) {
  let n = ne(e, ht);
  return L6(y(n.length < e.length ? `${n}\u2026` : n));
}
var ke = f(() =>
  u({
    madeBy: j(["core", "mod"]),
    name: o(),
    vcs: o(),
    revision: o().optional(),
    branch: o().optional(),
  }),
);
function y9n(e) {
  return ke().safeParse(e).data;
}
function n0e(e) {
  let n = e?.madeBy === "mod" ? e.branch : void 0;
  return n !== void 0 && Wyt(n) ? n : void 0;
}
function Skn(e) {
  let n = n0e(e);
  return e !== void 0 && $jt(e.vcs) ? { vcs: e.vcs, ...(n !== void 0 && { branch: n }) } : void 0;
}
var H0r = "work that an agent did in place is still kept in it",
  yNo = "an agent may have left work in it before this resume",
  pJi =
    "parallel agents sharing a checkout can overwrite each other's work. Edit only the files your task requires, re-read a file right before changing it, and do not revert or overwrite changes you did not make.";
function N0r() {
  return `Note: you share this working directory with whoever started you and with other agents they run here. You have no separate copy, and ${pJi}`;
}
function wkn({ vcs: e, branch: n }) {
  return `The agent worked in place, in the folder it was started from, with no separate copy. Its work is kept under ${e}${n === void 0 ? "" : `, branch ${y(n)}`}.`;
}
function Gyt(e) {
  return e?.split("/").some((n) => n.startsWith("-")) === !0;
}
import { basename as bt, isAbsolute as St } from "path";
var U0r = "CLAUDE_BG_GATEWAY_WITHHELD";
function TNo() {
  return Zt() && Boolean(s.CLAUDE_BG_GATEWAY_WITHHELD) && !s.ANTHROPIC_BASE_URL;
}
var yt = 1024,
  wt = /^[\p{L}\p{M}\p{N}/\\._~+@,:=-]+$/u;
function Ie() {
  let e = s.CLAUDE_BG_GATEWAY_WITHHELD;
  return e && e.length <= yt && St(e) && wt.test(e) ? Ms(e) : void 0;
}
function Et() {
  let e = s.CLAUDE_JOB_DIR && bt(s.CLAUDE_JOB_DIR);
  return e && /^[A-Za-z0-9_-]{1,64}$/.test(e)
    ? `\`claude respawn ${e}\``
    : "`claude respawn <id>` (the id is in the agents view)";
}
var xe =
  "No LLM gateway: a gateway set in your shell isn't passed to a session opened from another folder.";
function qUl() {
  let e = Ie() ?? "this session's own folder";
  return `${xe} To fix, run ${Et()} from ${e} in another terminal where your gateway is set, or set ANTHROPIC_BASE_URL and its API key or token in a settings file's env block.`;
}
function vJi(e) {
  return e.startsWith(`${xe} To fix, run `);
}
function EJi() {
  return `No LLM gateway: opened from another folder \xB7 respawn from ${Ie() ?? "its own folder"}`;
}
import { delimiter as Ne, isAbsolute as kt } from "path";
function tot(e, n) {
  let r = Math.min(e.length, n.length - 1);
  e: for (let a = r; a > 0; a--) {
    let c = e.length - a;
    for (let m = 0; m < a; m++) if (e[c + m] !== n[m]) continue e;
    return a;
  }
  return 0;
}
var Mm = 1,
  mNo = 1,
  V2 = /^[a-f0-9]{8}$/,
  KUl = /^[a-f0-9]{32}$/,
  _t = ["failed", "taken", "ended"],
  hkn = /^(?:cse|session)_[A-Za-z0-9_-]{1,128}$/;
function Be(e) {
  return !zW.test(e);
}
var e0e = "\x1B_cc-daemon-detach\x1B\\",
  oe = "\x1B\\",
  _e = "\x1B_cc-detach-msg;",
  O0r = "\x1B_cc-daemon-hint\x1B\\";
function gkn(e) {
  return O0r + e + O0r;
}
var ue = "\x1B_cc-d-imark;",
  Rt = Buffer.from(ue, "latin1");
function bBs(e) {
  return ue + y(e) + oe;
}
function iJi(e, n, r) {
  let a = r?.maxPayload ?? 512,
    c = e.length > 0 ? Buffer.concat([e, n]) : n,
    m = [],
    g = [],
    S = 0,
    E = 0,
    h = -1,
    _ = !1;
  for (;;) {
    let C = c.indexOf(ue, E);
    if (C < 0) break;
    let R = C + ue.length,
      O = _ ? -1 : h >= R ? h : (h = c.indexOf(oe, R));
    if (O < 0) {
      _ = !0;
      let k = c.subarray(C);
      if (k.length > ue.length + a) {
        E = R;
        continue;
      }
      let D = !1;
      for (let Z = R; Z < c.length; Z++) {
        let U = c[Z];
        if (U === 24 || U === 26 || (U === 27 && Z < c.length - 1)) {
          D = !0;
          break;
        }
      }
      if (D) {
        E = R;
        continue;
      }
      return (
        g.push(c.subarray(S, C)),
        { marks: m, carry: Buffer.from(k), cleaned: g.length === 1 ? L(g, 0) : Buffer.concat(g) }
      );
    }
    let N = !1;
    if (O - R <= a)
      try {
        let k = te(c.subarray(R, O).toString("utf8"));
        if (
          k !== null &&
          typeof k === "object" &&
          (k.kind === "content_paint" || k.kind === "prompt_idle")
        ) {
          if (((N = !0), r?.requireNonce === void 0 || k.nonce === r.requireNonce))
            m.push({
              kind: k.kind,
              msgsLoaded: ykn(k.msgsLoaded),
              msgsInJsonl: ykn(k.msgsInJsonl),
              msgsRenderedAtFirstPaint: ykn(k.msgsRenderedAtFirstPaint),
            });
        }
      } catch {}
    if (N) g.push(c.subarray(S, C)), (S = O + oe.length);
    E = N ? O + oe.length : R;
  }
  let v = c.subarray(E),
    P = tot(v, Rt);
  return (
    g.push(c.subarray(S, c.length - P)),
    {
      marks: m,
      carry: P > 0 ? Buffer.from(v.subarray(v.length - P)) : Buffer.alloc(0),
      cleaned: g.length === 1 ? L(g, 0) : Buffer.concat(g),
    }
  );
}
function ykn(e) {
  return typeof e === "number" && Number.isInteger(e) && e >= 0 && e <= Le ? e : void 0;
}
var Le = 1e9,
  ie = () => T().int().nonnegative().max(Le).optional(),
  Ot = f(() =>
    u({
      kind: j(["content_paint", "prompt_idle"]),
      msgsLoaded: ie(),
      msgsInJsonl: ie(),
      msgsRenderedAtFirstPaint: ie(),
    }),
  ),
  At = f(() =>
    Fn({
      kind: j(["content_paint", "prompt_idle"]),
      msgsLoaded: ie(),
      msgsInJsonl: ie(),
      msgsRenderedAtFirstPaint: ie(),
    }),
  );
function aJi(e) {
  let n = At().safeParse(e);
  if (!n.success) return null;
  return {
    kind: n.data.kind,
    msgsLoaded: n.data.msgsLoaded,
    msgsInJsonl: n.data.msgsInJsonl,
    msgsRenderedAtFirstPaint: n.data.msgsRenderedAtFirstPaint,
  };
}
function EWe(e) {
  if (!e) return e0e;
  return _e + e + oe + e0e;
}
function lJi(e) {
  let n = e.indexOf(_e);
  if (n < 0) return;
  let r = n + _e.length,
    a = e.indexOf(oe, r);
  if (a < 0) return;
  return e.subarray(r, a).toString("utf8");
}
var zt = new Set([
  "CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES",
  "CLAUDE_CODE_DISABLE_CRON",
  "CLAUDE_CODE_DISABLE_IN_PLACE_DELTAS",
  "CLAUDE_CODE_DISABLE_MCP_TASKS",
  "CLAUDE_CODE_DISABLE_SUBAGENT_NAMES",
  "CLAUDE_CODE_WEBFETCH_MCP_TOOL",
  "CLAUDE_CODE_WITHHOLD_PRODUCT_EVENTS",
  "DISABLE_ERROR_REPORTING",
]);
function Fe(e, n) {
  let r = {};
  for (let [a, c] of Object.entries(NGs(e, n))) {
    if (zt.has(a.toUpperCase()) && c !== "1") continue;
    if (a.toUpperCase() === "BUN_ENABLE_CRASH_REPORTING" && c !== "0") continue;
    if (a.toUpperCase() === "ANTHROPIC_PROFILE") {
      if (doe(c)) r[a] = c;
      continue;
    }
    if (a.toUpperCase() === m_ && !UGe(c)) continue;
    if (a.toUpperCase() === "ANTHROPIC_CONFIG_DIR") {
      let m = A1(c);
      if (ura("ANTHROPIC_CONFIG_DIR", m) === void 0) r[a] = m;
      continue;
    }
    r[a] =
      a.toUpperCase() === "CLAUDE_CODE_PLUGIN_DIRS"
        ? c
            .split(Ne)
            .map((m) => A1(m.trim()))
            .join(Ne)
        : c;
  }
  return r;
}
var I0r = f(() =>
    u({
      proto: T().int().min(mNo).max(Mm),
      short: o().regex(V2),
      nonce: o().regex(V2).optional(),
      sessionId: o().transform(A1),
      createdAt: T(),
      source: j(rNa).catch("fleet"),
      dispatchEntrypoint: j(E0n)
        .optional()
        .catch(void 0),
      cwd: o().transform(A1),
      launch: jo("mode", [
        u({ mode: x("prompt"), args: I(o()).transform(W0e), restoresTranscript: M().optional() }),
        u({
          mode: x("resume"),
          sessionId: o().transform(A1),
          transcriptPath: o().transform(A1).optional(),
          fork: M(),
          flagArgs: I(o()).transform(W0e),
          restoresTranscript: M().optional(),
        }),
        u({ mode: x("exec"), cmd: o().transform(A1), args: I(o()).transform((e) => e.map(A1)) }),
      ]),
      env: Te(o(), o())
        .default({})
        .transform((e) => Fe(e, "the background job's launch request")),
      reattachEnv: Te(o(), o())
        .transform((e) => Fe(e, "the launch request's reattach values"))
        .optional(),
      worktree: u({ path: o().transform(A1), ownershipToken: o() }).optional(),
      isolation: j(["none", "worktree"]).default("none"),
      respawnFlags: I(o()).default([]).transform(W0e),
      attachStallRespawns: T().int().optional(),
      gatewayRouted: M().optional(),
      gatewayMarkUnreadable: o().optional(),
      gatewayUnderInstalledService: M().optional(),
      firstStart: M().optional(),
      fromOrdinaryContainer: M().optional(),
      crashUploadJudged: M().optional(),
      gatewayOnWord: M().optional(),
      wakes: M().optional(),
      fromRoster: M().optional(),
      agent: o().optional(),
      routine: o().optional(),
      seed: u({ intent: o(), name: o().optional() }).optional(),
      cols: T().int().positive().max(oSt).optional(),
      rows: T().int().positive().max(oSt).optional(),
    }),
  ),
  d9n = /ERESPAWNING|ESTARTING/,
  c9n = /\bE(?:NOENT|CONNREFUSED|CONNRESET)\b|control socket closed/,
  _kn = "ERESPAWNING",
  u9n = "updated Claude Code",
  YYt = "stalled",
  hNo = "legacy",
  f9n = "EHOSTDEAD",
  xLt = "terminal host process died \u2014 press Enter to restart",
  XYt = "This session's terminal host process died (the conversation is saved)",
  p9n = "terminal host process died \u2014 its output is gone; the command was not run again",
  JYt =
    "This command's terminal host process died \u2014 its output is gone and the command was not run again",
  m9n = /ESTALLED|EUNVERIFIED|EHOSTDEAD/,
  QYt = /^EKICKED:\s*/,
  dJi = "Session opened in another window";
function M0r(e, n, r) {
  return n !== void 0 && KUl.test(n) ? `${e}:${n}: ${r}` : `${e}: ${r}`;
}
var h9n = /^E[A-Z]+:/;
function he() {
  return o().refine(A7, "remote IPC path");
}
var Ue = f(() =>
  Fn({
    pid: T(),
    procStart: o().optional(),
    sessionId: o().transform(A1),
    rendezvousSock: he(),
    ptySock: he().optional(),
    messagingSock: he().optional(),
    cliVersion: o().optional(),
    startedAt: T(),
    attempt: T(),
    cwd: o().transform(A1),
    worktreePath: o().transform(A1).optional(),
    dispatch: I0r(),
    pendingRespawn: x("upgrade").optional(),
    decModes: I(T()).optional(),
    firedInteractiveMarks: I(ce())
      .transform((e) => {
        let n = [];
        for (let r of e) {
          let a = Ot().safeParse(r);
          if (a.success) n.push(a.data);
        }
        return n.slice(0, 2);
      })
      .optional()
      .catch(void 0),
    rvAuth: o().optional(),
    ptyAuth: o().optional(),
    replPid: T().optional(),
    replProcStart: o().optional(),
  }),
);
function kBs(e) {
  let n = Ue().shape,
    r = {};
  for (let [a, c] of Object.entries(e)) if (!(a in n)) r[a] = c;
  return r;
}
var VUl = f(() =>
    Fn({
      proto: T().int().min(mNo).max(Mm),
      supervisorPid: T().catch(0),
      updatedAt: T().catch(0),
      workers: Te(o().regex(V2), Ue()),
    }),
  ),
  cJi = f(() => {
    let e = o().regex(V2),
      n = T().int().min(mNo).max(Mm),
      r = o().max(2048).optional().catch("unknown");
    return jo("op", [
      u({ proto: n, op: x("ping") }),
      u({ proto: n, op: x("nudge") }),
      u({ proto: n, op: x("yield") }),
      u({ proto: n, op: x("lease"), client: PLt().optional() }),
      u({ proto: n, op: x("leases") }),
      u({ proto: n, op: x("await-ack"), short: e, nonce: e.optional(), timeoutMs: T() }),
      u({ proto: n, op: x("dispatch"), d: I0r(), timeoutMs: T(), auth: o().optional() }),
      u({ proto: n, op: x("list") }),
      u({ proto: n, op: x("has"), short: e }),
      u({
        proto: n,
        op: x("check-credential"),
        pin: o().max(200),
        fromSettings: I(o().max(64)).max(4).optional(),
        auth: o().optional(),
      }),
      u({
        proto: n,
        op: x("kill"),
        short: e,
        signal: j(["SIGTERM", "SIGKILL"]).optional(),
        handoff: M().optional(),
        evict: M().optional(),
      }),
      u({ proto: n, op: x("retire-if-empty"), short: e, sessionId: o(), auth: o().optional() }),
      u({
        proto: n,
        op: x("reply"),
        short: e,
        text: o(),
        auth: o().optional(),
        nextTurn: M().optional(),
        startedBy: r,
      }),
      u({ proto: n, op: x("subscribe"), short: e, tail: T().optional() }),
      u({
        proto: n,
        op: x("attach"),
        short: e,
        auth: o().optional(),
        cols: T().int().min(1).max(oSt),
        rows: T().int().min(1).max(oSt),
        attachId: o().optional(),
        caps: u({
          imark: M().optional(),
          terminal: o().nullable(),
          mux: j(["tmux", "screen", "zellij"]).nullable(),
          ssh: M(),
          wheelFlood: M().optional(),
          hyperlinks: M().optional(),
          mayWriteHyperlinks: M().optional(),
          progressReporting: M().optional(),
          printsUnknownSequences: M().optional(),
          wtSession: M().optional(),
          isVscodeTerm: M().optional(),
          isGhosttyXtv: M().optional(),
          keyDialect: j(["st", "rxvt"])
            .nullable()
            .optional()
            .catch(void 0),
          browser: o().nullable().optional(),
          colorLevel: pt([x(0), x(1), x(2), x(3)]).optional(),
          syncOutput: M().optional(),
          programStatus: M().optional(),
          editor: o().nullable().optional(),
          systemTheme: j(["dark", "light"]).optional(),
          tmuxSocket: he()
            .refine(kt)
            .optional()
            .catch(void 0),
          sessionTabs: o()
            .regex(KUl)
            .optional()
            .catch(void 0),
          cloudTabs: x(!0)
            .optional()
            .catch(void 0),
          askOnly: x(!0)
            .optional()
            .catch(void 0),
          tabsLanding: u({ why: j(_t), from: o().regex(V2) })
            .optional()
            .catch(void 0),
        }).optional(),
        holdingFrame: M().optional(),
        startedBy: r,
      }),
      u({
        proto: n,
        op: x("resize"),
        short: e,
        cols: T().int().min(1).max(oSt),
        rows: T().int().min(1).max(oSt),
        attachId: o().optional(),
      }),
      u({ proto: n, op: x("program-status"), short: e, attachId: o() }),
      u({ proto: n, op: x("ensure-spare"), cwd: o() }),
      u({
        proto: n,
        op: x("permission-response"),
        short: e,
        requestId: o(),
        allow: M(),
        auth: o().optional(),
      }),
      u({ proto: n, op: x("respawn-stale"), short: e }),
      u({ proto: n, op: x("shutdown"), reapWorkers: M().optional() }),
    ]);
  }),
  PLt = f(() =>
    u({
      label: o().max(64).refine(Be),
      cwd: o().max(4096).refine(Be).catch("(not shown)"),
      pid: T().int().positive().catch(0),
      cloudSessionId: o()
        .regex(hkn)
        .optional()
        .catch(void 0),
    }),
  ),
  uJi = f(() => u({ ok: x(!0), op: x("lease") })),
  vt = [
    "upgrade",
    "service_recall",
    "displaced",
    "yield",
    "shutdown_op",
    "idle_exit",
    "bg_manager_failed",
    "signal",
    "unknown",
  ],
  fJi = f(() => u({ op: x("lease"), closing: j(vt) })),
  ZYt = "cloud session",
  D0r = ["cli-bg-dispatch", "claude agents", ZYt];
import {
  lstat as re,
  mkdir as tt,
  readdir as Gt,
  readFile as fe,
  rm as le,
  stat as Cr,
} from "fs/promises";
import { basename as J, dirname as Ht, isAbsolute as nt, join as V, relative as Kt } from "path";
function je(e) {
  if (e === void 0 || !e.kinds.includes("session_cron")) return !1;
  let n = e.wake;
  if (n === void 0) return !0;
  return n.fires >= 1 && n.keepalive !== !0;
}
import { lstat as Pt, mkdir as It, readFile as Tt, rename as xt, rm as We } from "fs/promises";
import { dirname as Nt } from "path";
import { lstat as Ct } from "fs/promises";
async function vBs(e) {
  if (K()) return { kind: "proceed" };
  try {
    let n = await Ct(e);
    return n.isFile() ? { kind: "proceed" } : { kind: "refused", symlink: n.isSymbolicLink() };
  } catch (n) {
    return q(n) ? { kind: "proceed" } : { kind: "error", error: n };
  }
}
function EBs(e) {
  return (
    e?.code === "Failed" &&
    (e.telemetryCode === "ENXIO" ||
      e.telemetryCode === "EFBIG" ||
      e.telemetryCode === "ELOOP" ||
      e.telemetryCode === "ENAMETOOLONG")
  );
}
var Dt = _jr([
    "proto",
    "supervisorPid",
    "updatedAt",
    "workers",
    "pid",
    "procStart",
    "sessionId",
    "rendezvousSock",
    "ptySock",
    "messagingSock",
    "rvAuth",
    "ptyAuth",
    "replPid",
    "replProcStart",
    "cliVersion",
    "startedAt",
    "attempt",
    "cwd",
    "worktreePath",
    "dispatch",
    "pendingRespawn",
    "decModes",
    "firedInteractiveMarks",
    "kind",
    "msgsLoaded",
    "msgsInJsonl",
    "msgsRenderedAtFirstPaint",
    "short",
    "restoresTranscript",
    "nonce",
    "createdAt",
    "cols",
    "rows",
    "source",
    "launch",
    "mode",
    "args",
    "fork",
    "flagArgs",
    "cmd",
    "env",
    "reattachEnv",
    "worktree",
    "path",
    "ownershipToken",
    "isolation",
    "respawnFlags",
    "seed",
    "intent",
    "name",
    "agent",
    "routine",
    "attachStallRespawns",
  ]),
  Re = 8388608;
function g9n() {
  return ut.daemon(["roster.json"]);
}
function X() {
  return { proto: Mm, supervisorPid: process.pid, updatedAt: Date.now(), workers: {} };
}
async function q8(e, n) {
  if (n) {
    let { roster: a, inspectFailed: c } = await He(n, e);
    return c ? { ...a, inspectFailed: !0 } : a;
  }
  let r;
  try {
    let a = await Pt(Vhe());
    if (!a.isFile() || a.size > Re) {
      if (!e?.silent)
        if (
          (i(
            Error(
              `roster.json ${a.isFile() ? `too large (${a.size} bytes) \u2014 quarantining` : "is not a regular file \u2014 removing"}`,
            ),
          ),
          l("tengu_bg_roster_parse_failed", {
            orphaned: -1,
            quarantined: 1,
            errCode: a.isFile() ? w("E2BIG") : w("EFTYPE"),
          }),
          a.isFile())
        )
          await pe(void 0);
        else await We(Vhe(), { recursive: !0, force: !0 }).catch((c) => i(c));
      return { ...X(), parseFailed: !0 };
    }
    r = te(await Tt(Vhe(), "utf8"));
  } catch (a) {
    if (q(a)) return X();
    if (!e?.silent)
      i(Ze(H(a), "bg roster.json read/parse failed")),
        l("tengu_bg_roster_parse_failed", { orphaned: -1, quarantined: 1, errCode: vm(a) }),
        await pe(void 0);
    return { ...X(), parseFailed: !0 };
  }
  return Ge(r, e, void 0);
}
async function Ge(e, n, r) {
  let a;
  try {
    a = VUl().safeParse(e);
  } catch (c) {
    if (!n?.silent)
      i(c),
        l("tengu_bg_roster_parse_failed", { orphaned: Me(e), quarantined: 1, errCode: vm(c) }),
        await pe(r);
    return { ...X(), parseFailed: !0 };
  }
  if (a.success) {
    delete a.data.parseFailed, delete a.data.inspectFailed;
    let c = e,
      m = ["supervisorPid", "updatedAt"].filter((g) => !Number.isFinite(c[g]));
    if (m.length > 0 && !n?.silent)
      t(`[daemon] roster.json stamp field(s) healed on read: ${m.join(", ")}`, { level: "warn" }),
        l("tengu_bg_roster_parse_failed", {
          orphaned: 0,
          quarantined: 0,
          issuePath: Gl(m),
          issueCode: w("healed_stamp"),
        });
    return a.data;
  }
  if (!n?.silent) {
    let c = Me(e),
      m = a.error.issues[0];
    i(
      Error(
        `roster.json parse failed at ${Je(m?.path) || "<root>"} (orphaning ${c} worker(s)): ${m?.message}`,
      ),
    ),
      l("tengu_bg_roster_parse_failed", {
        orphaned: c,
        quarantined: 1,
        issuePath: Je(m?.path),
        issueCode: me(m?.code),
      }),
      await pe(r);
  }
  return { ...X(), parseFailed: !0 };
}
async function pe(e) {
  if (!e) {
    await xt(Vhe(), `${Vhe()}.corrupt.${Date.now()}`).catch((r) => i(r));
    return;
  }
  let n = await e.move(g9n(), ut.daemon([`roster.json.corrupt.${Date.now()}`])).catch(() => {
    return;
  });
  if (n === void 0 || !n.ok)
    i(
      new A(
        `roster quarantine v5 move failed: ${n === void 0 ? "threw" : bn(n.error)}`,
        "roster quarantine v5 move failed",
      ),
    );
}
async function Bt(e) {
  await We(e, { recursive: !0, force: !0 }).catch((n) => i(n));
}
async function $e(e, n, r, a) {
  if (!n?.silent)
    i(r),
      l("tengu_bg_roster_parse_failed", { orphaned: -1, quarantined: 1, errCode: w(a) }),
      await Lt(e);
  return { ...X(), parseFailed: !0 };
}
async function He(e, n) {
  let r = await vBs(Vhe());
  if (r.kind === "refused") {
    if (!n?.silent)
      i(Error("roster.json is not a regular file \u2014 removing")),
        l("tengu_bg_roster_parse_failed", { orphaned: -1, quarantined: 1, errCode: w("EFTYPE") }),
        await Bt(Vhe());
    return { roster: { ...X(), parseFailed: !0 }, inspectFailed: !1 };
  }
  if (r.kind === "error")
    return Ke(n, Ze(H(r.error), "bg roster.json read/parse failed"), vm(r.error));
  return Ft(e, n);
}
function Ke(e, n, r) {
  if (!e?.silent)
    i(n), l("tengu_bg_roster_parse_failed", { orphaned: -1, quarantined: 0, errCode: r });
  return { roster: { ...X(), parseFailed: !0 }, inspectFailed: !0 };
}
async function Ft(e, n) {
  let r = await e.read([{ key: g9n(), offset: 0, length: Re + 1 }]).catch(() => {
    return;
  });
  if (r === void 0 || !r.ok) {
    if (r !== void 0 && EBs(r.error))
      return {
        roster: await $e(
          e,
          n,
          new A(
            `bg roster.json v5 read refused: ${r.error.telemetryCode} \u2014 removing`,
            "bg roster.json v5 read refused \u2014 removing",
          ),
          "EV5READ",
        ),
        inspectFailed: !1,
      };
    return Ke(
      n,
      new A(
        `bg roster.json v5 read failed: ${r?.error.code ?? "threw"}`,
        "bg roster.json v5 read failed",
      ),
      w("EV5READ"),
    );
  }
  let a = r.value.items[0];
  if (!a.found) return { roster: X(), inspectFailed: !1 };
  if (a.totalBytes > Re)
    return {
      roster: await $e(
        e,
        n,
        new A(
          `roster.json too large (${a.totalBytes} bytes) \u2014 removing`,
          "roster.json too large \u2014 removing",
        ),
        "E2BIG",
      ),
      inspectFailed: !1,
    };
  let c;
  try {
    c = te(Buffer.from(a.value).toString("utf8"));
  } catch (m) {
    if (!n?.silent)
      i(Ze(H(m), "bg roster.json read/parse failed")),
        l("tengu_bg_roster_parse_failed", { orphaned: -1, quarantined: 1, errCode: vm(m) }),
        await pe(e);
    return { roster: { ...X(), parseFailed: !0 }, inspectFailed: !1 };
  }
  return { roster: await Ge(c, n, e), inspectFailed: !1 };
}
async function Lt(e) {
  let n = await e.delete(g9n()).catch(() => {
    return;
  });
  if (n === void 0 || !n.ok)
    i(
      new A(
        `roster quarantine v5 delete failed: ${n?.error.code ?? "threw"}`,
        "roster quarantine v5 delete failed",
      ),
    );
}
function Je(e) {
  return oAn(e, () => Dt);
}
function VM(e) {
  return V2.test(e) ? ur(e) : w("invalid");
}
function Me(e) {
  let n = De(e) ? e.workers : void 0;
  return n !== null && typeof n === "object" && !Array.isArray(n) ? Object.keys(n).length : 0;
}
async function Ut(e, n) {
  let { parseFailed: r, inspectFailed: a, ...c } = e;
  if (n) {
    let g = await n.write(g9n(), y(c, null, 2), { mode: 384 });
    if (!g.ok) {
      let S = g.error,
        E = "telemetryCode" in S ? S.telemetryCode : void 0;
      if (E !== void 0 && JJe.has(E)) {
        t(`[daemon] roster write failed: ${E}`, { level: "error" });
        return;
      }
      throw new A(`roster v5 write failed: ${S.code}`, "roster v5 write failed");
    }
    return;
  }
  let m = Vhe();
  await It(Nt(m), { recursive: !0, mode: 448 }).catch(() => {}),
    await Po(m, y(c, null, 2), 384).catch((g) => {
      let S = b(g);
      if (S && JJe.has(S)) {
        t(`[daemon] roster write failed: ${S}`, { level: "error" });
        return;
      }
      throw g;
    });
}
var jt = hw();
function t0e(e, n) {
  return jt.run("roster", async () => {
    let r = await $t(n),
      a = e(r) ?? r;
    (a.supervisorPid = process.pid), (a.updatedAt = Date.now()), await Ut(a, n);
  });
}
async function $t(e) {
  if (!e) return q8();
  let n = await He(e);
  if (n.inspectFailed)
    throw new A(
      "bg roster.json update skipped: the file could not be inspected",
      "bg roster.json update skipped: the file could not be inspected",
    );
  return n.roster;
}
async function L0r(e, n) {
  if (!Oc(e)) return "dead_pid";
  if (!(await KR(e, n))) return "procstart_mismatch";
  if (await L7e(e)) return "zombie";
  return "live";
}
async function gNo(e, n) {
  return (await L0r(e, n)) === "live";
}
var z5 = "(ungrouped)",
  wG = "(earlier)",
  Jt = 64,
  Mt = new Set(["pinned", "ungrouped", z5, "past", wG]);
function _No(e) {
  return Mt.has(e.toLowerCase());
}
function TBs(e) {
  return rf(e).slice(0, Jt);
}
function be(e) {
  if (e === void 0) return;
  let n = TBs(e);
  return n && !_No(n) ? n : void 0;
}
var Wt = 1e4;
class Ve {
  #e = new Map();
  #t = new Set();
  #n = new Set();
  #r = new Set();
  #o = new Set();
  #i = new Set();
  peek(e) {
    return this.#e.get(e);
  }
  invalidate(e) {
    this.#e.delete(e);
  }
  noteAbsent(e) {
    this.#e.delete(e), this.#t.delete(e), this.#n.delete(e);
  }
  noteRejected(e, n) {
    this.#e.set(e, { mtimeKey: n, state: null });
  }
  noteParsed(e, n, r) {
    if (this.#e.size >= Wt && !this.#e.has(e)) this.#e.clear();
    this.#e.set(e, { mtimeKey: n, state: r }), this.#t.delete(e), this.#n.delete(e);
  }
  noteHit(e) {
    this.#t.delete(e);
  }
  shouldReportTransient(e) {
    if (this.#t.has(e)) return !1;
    return (this.#t.add(e), !0);
  }
  shouldReportRejected(e) {
    if (this.#n.has(e)) return !1;
    return (this.#n.add(e), !0);
  }
  shouldReportRecovered(e) {
    if (this.#r.has(e)) return !1;
    return (this.#r.add(e), !0);
  }
  noteCleanRead(e) {
    this.#r.delete(e);
  }
  shouldReportPruned(e) {
    if (this.#o.has(e)) return !1;
    return (this.#o.add(e), !0);
  }
  notePruneCandidateLive(e) {
    this.#o.delete(e);
  }
  shouldLogSidecarFallback(e) {
    if (this.#i.has(e)) return !1;
    return (this.#i.add(e), !0);
  }
}
var qe = new W(() => new Ve());
class Ye {
  drafts = new Map();
  pins = new Map();
}
var SBs = new W(() => new Ye());
async function wBs(e, n, { cap: r, screens: a, screenKey: c, heal: m }) {
  if (a.get(c) !== "ok") {
    let E = await e.statMeta(n);
    if (!E.ok) {
      if (E.error.code !== "NotFound") a.set(c, "refused"), await m?.();
      return null;
    }
    if (E.value.size > r) return (a.set(c, "refused"), null);
    a.set(c, "ok");
  }
  let g = await e.readText([{ key: n, offset: 0, length: r + 1 }]);
  if (!g.ok) return (a.delete(c), await m?.(), null);
  let S = g.value.items[0];
  if (!S.found) return null;
  if (S.totalBytes > r) return (a.set(c, "refused"), null);
  return S.value;
}
var de = () => o().transform(A1),
  ABs = f(() =>
    j(["none", "worktree"])
      .optional()
      .catch(void 0),
  ),
  rt = f(() =>
    u({
      allow: I(o()),
      deny: I(o()),
      addDirs: I(de()).optional(),
      holdsBypass: x(!0)
        .optional()
        .catch(void 0),
    }),
  ),
  mJi = f(() =>
    u({
      allow: I(ce()),
      deny: I(ce()),
      addDirs: I(ce())
        .optional()
        .catch(void 0),
      holdsBypass: ce().optional(),
    })
      .transform((e) =>
        rt().parse(qn(e, (n) => (Array.isArray(n) ? n.filter((r) => typeof r === "string") : n))),
      )
      .optional()
      .catch(void 0),
  ),
  ot = /^[a-f0-9]{8}$/,
  Vt = /^(cse_|session_)[A-Za-z0-9_-]{1,128}$/;
function se(e, n) {
  return (r) => {
    if (n(r)) return r;
    t(`[jobs] dropped malformed ${e} from persisted job state`, { level: "warn" });
    return;
  };
}
var Se = f(() =>
    u({
      state: o(),
      detail: o(),
      tempo: j(["active", "idle", "blocked"])
        .optional()
        .catch(void 0),
      inFlight: u({
        tasks: T(),
        queued: T(),
        kinds: I(o()),
        drainableMonitors: T().int().nonnegative().optional(),
        wake: u({
          at: T().optional(),
          reason: o().optional(),
          fires: T().int().nonnegative(),
          keepalive: x(!0).optional(),
        })
          .optional()
          .catch(void 0),
      }).optional(),
      selfWake: M()
        .optional()
        .catch(void 0),
      fan: I(
        u({
          id: o().optional(),
          kind: j(["agent", "workflow", "shell", "monitor", "mcp", "todo"])
            .optional()
            .catch(void 0),
          label: o(),
          startedAt: T().optional(),
          doneAt: T().optional(),
          failed: M().optional(),
          group: o().optional(),
        }),
      ).optional(),
      tokens: T().optional(),
      needs_you: M().optional(),
      needs: o().optional(),
      block: u({
        questions: I(u({ question: o(), options: I(u({ label: o(), description: o() })) })),
      }).optional(),
      suggestedReply: o().optional(),
      needsOverlay: o().optional(),
      needsAsk: u({ id: o(), text: o() })
        .optional()
        .catch(void 0),
      output: Te(o(), o()).nullable().default(null),
      structuredResult: Te(o(), ce()).optional(),
      children: I(
        u({
          id: o(),
          href: o(),
          kind: j(["pr", "frame"])
            .optional()
            .catch(void 0),
          title: o()
            .optional()
            .catch(void 0),
        }),
      )
        .nullable()
        .default(null),
      linkScanOffset: T().default(0),
      linkScanPath: de()
        .transform(
          se("linkScanPath", (e) => nt(e) && e.endsWith(".jsonl") && ct(J(e, ".jsonl")) !== null),
        )
        .optional(),
      template: o(),
      routine: o().optional(),
      respawnFlags: I(o())
        .default([])
        .transform((e) => W0e(Tql(trt(e)))),
      bgIsolation: ABs(),
      dispatchEntrypoint: j(E0n)
        .optional()
        .catch(void 0),
      providerEnv: Te(o(), o())
        .transform((e) => {
          let n = MUr(qn(e, A1));
          return n && NGs(n, "the saved job state (state.json providerEnv)");
        })
        .optional(),
      sessionPermissionRules: rt().optional(),
      memoryToggledOff: M().optional(),
      autoMemoryOffThisSession: M().optional(),
      forkSourceAlive: M().optional(),
      forkBoundaryAt: o().optional(),
      forkSessionId: o().optional(),
      forkParentSessionId: o().optional(),
      interactiveLineage: M().optional(),
      intent: o(),
      displayIntent: o().optional(),
      initialPrompt: o().optional(),
      queuedPrompt: o().optional(),
      name: o().optional(),
      nameSource: j(["user", "auto", "collision"])
        .optional()
        .catch(void 0),
      color: o().optional(),
      sessionId: de(),
      resumeSessionId: o()
        .transform(se("resumeSessionId", (e) => ct(e) !== null))
        .optional(),
      daemonShort: o()
        .transform(se("daemonShort", (e) => ot.test(e)))
        .optional(),
      cliVersion: o().optional(),
      cwd: de(),
      createdAt: o(),
      updatedAt: o(),
      firstTerminalAt: o().nullable().default(null),
      lastTerminalAt: o().optional(),
      worktreePath: de().optional(),
      worktreeBranch: o().optional(),
      worktreeHookBased: M().optional(),
      worktreeCopy: ke()
        .optional()
        .catch(void 0),
      originCwd: de().optional(),
      bridgeSessionId: o()
        .transform(se("bridgeSessionId", (e) => Vt.test(e)))
        .optional(),
      bridgeOwnerAccountUuid: o().optional(),
      bridgeOwnerOrganizationUuid: o().optional(),
      bridgeNoHistoryBackfill: M().optional(),
      bridgeOutboundOnly: M().optional(),
      bridgeSessionGroupingId: o()
        .transform(se("bridgeSessionGroupingId", (e) => /^sgrp_[A-Za-z0-9_]{1,128}$/.test(e)))
        .optional(),
      bridgeSessionSeq: T()
        .transform(se("bridgeSessionSeq", (e) => Number.isInteger(e) && e >= 0))
        .optional(),
      backend: j(["daemon", "peer", "remote"])
        .catch("daemon")
        .default("daemon")
        .transform((e) => {
          if (e === "daemon") return e;
          return (
            t(
              `[jobs] coerced persisted backend '${e}' to 'daemon' \u2014 peer/remote rows are never written to disk`,
              { level: "warn" },
            ),
            "daemon"
          );
        }),
      sock: o().optional(),
      pid: T().optional(),
      keptBy: u({ pid: T().int().positive(), procStart: o().max(64).optional() }).optional(),
      sortOrder: T().optional(),
      stateSortOrder: T().optional(),
      group: o().optional(),
      pinned: M().optional(),
      noSavedRecord: M().optional(),
      reapedMidWorkAt: o().optional(),
      reapedUnsettledAt: o().optional(),
      deadEpochReapedAt: o().optional(),
      sessionIdTaken: M()
        .optional()
        .catch(void 0),
      replayOwed: M()
        .optional()
        .catch(void 0),
    }).transform(({ needs_you: e, ...n }) => {
      let r =
          (n.bridgeOwnerAccountUuid !== void 0 && !WAt(n.bridgeOwnerAccountUuid)) ||
          (n.bridgeOwnerOrganizationUuid !== void 0 && !WAt(n.bridgeOwnerOrganizationUuid)),
        a = n.tempo ?? (e ? "blocked" : "idle");
      return {
        ...n,
        ...(r && { bridgeOwnerAccountUuid: void 0, bridgeOwnerOrganizationUuid: void 0 }),
        ...(n.noSavedRecord !== void 0 && { noSavedRecord: void 0 }),
        tempo: a,
        ...(n.lastTerminalAt === void 0 &&
          XE(n.state) !== null &&
          a !== "active" && { lastTerminalAt: n.firstTerminalAt || n.updatedAt }),
      };
    }),
  ),
  ee = "state.json",
  Y = 8388608,
  qt = "bot_protected_tengu_purring_squirrel";
function not() {
  return Ir(qt, !0);
}
function K5() {
  return QBt();
}
function ki(e) {
  return V(K5(), e);
}
function Uw() {
  let e = s.CLAUDE_JOB_DIR;
  if (e) return J(e);
  let n = Lv();
  if (n) return J(n.jobDir);
  return B().slice(0, 8);
}
function it(e, n) {
  return Hr(e) ? ut.job(e, n) : void 0;
}
function bkn(e, n) {
  return HXr(e, n);
}
function kkn(e) {
  return ut.job(e, [ee]);
}
function hJi(e, n) {
  let r = V(ki(e), ee),
    a = !1,
    c = Number.NaN;
  function m(_) {
    if (a) return;
    if (Number.isNaN(c)) {
      c = _;
      return;
    }
    if (_ === c) return;
    h(), n();
  }
  function g() {
    re(r).then(
      (_) => m(_.mtimeMs),
      () => m(-1),
    );
  }
  g();
  let S = setInterval(g, 200),
    E = setTimeout(h, 1e4);
  function h() {
    if (a) return;
    (a = !0), clearInterval(S), clearTimeout(E);
  }
  return h;
}
function CBs() {
  return Oq().ownStateWriteDepth > 0;
}
async function yp(e, n, r) {
  let a = n.inFlight?.kinds.includes("session_cron") === !0,
    c =
      a && !n.selfWake && je(n.inFlight)
        ? { ...n, selfWake: !0 }
        : !a && n.selfWake && ou(n)
          ? { ...n, selfWake: void 0 }
          : n,
    g = ou(c)
      ? c.lastTerminalAt
        ? c
        : { ...c, lastTerminalAt: c.updatedAt }
      : c.lastTerminalAt !== void 0
        ? { ...c, lastTerminalAt: void 0 }
        : c,
    { pinned: S, noSavedRecord: E, sortOrder: h, stateSortOrder: _, group: v, ...P } = g,
    C = y(P, null, 2),
    R = Buffer.byteLength(C);
  if (R > Y && not())
    throw Object.assign(
      new A(
        `[jobs] session record not saved: it is ${R} bytes and the limit is ${Y}`,
        "[jobs] session record not saved: it is over the size limit",
      ),
      { code: "EFBIG" },
    );
  let O = r ? bkn(e, [ee]) : void 0,
    N = Oq();
  N.ownStateWriteDepth++;
  try {
    if (r && O) {
      let k = await r.write(O, C, { mode: 384, parent: "mustExist" });
      if (!k.ok) {
        let D = O_(k.error);
        throw Object.assign(
          new A(`[jobs] v5 state write failed: ${bn(k.error)}`, "[jobs] v5 state write failed"),
          D !== void 0 ? { code: D } : {},
        );
      }
    } else await Po(V(e, ee), C, 384);
    Oe(e, g);
  } finally {
    N.ownStateWriteDepth--, c_(e);
  }
}
function Rf(e) {
  let n = b(e);
  if (n && (JJe.has(n) || n === "ENOENT")) {
    t(`[jobs] state write failed (${n}): ${d(e)}`, { level: "error" });
    return;
  }
  i(e);
}
function SNo(e, n) {
  let r = n !== void 0 && n.id === e?.bridgeSessionId;
  return {
    ownerAccountUuid: r ? n.ownerAccountUuid : void 0,
    ownerOrganizationUuid: r ? n.ownerOrganizationUuid : void 0,
    noHistoryBackfill: e?.noHistoryBackfill || (n !== void 0 && !r ? !0 : n?.noHistoryBackfill),
  };
}
function o0e(e, n, r, a, c) {
  if (!e) return;
  let m = { CLAUDE_BRIDGE_REATTACH_SESSION: e };
  if (n !== void 0 && n > 0) m.CLAUDE_BRIDGE_REATTACH_SEQ = String(n);
  if (a) m.CLAUDE_BRIDGE_REATTACH_GROUPING = a;
  if (c?.ownerAccountUuid) m.CLAUDE_BRIDGE_REATTACH_OWNER_ACCT = c.ownerAccountUuid;
  if (c?.ownerOrganizationUuid) m.CLAUDE_BRIDGE_REATTACH_OWNER_ORG = c.ownerOrganizationUuid;
  if (c?.noHistoryBackfill) m.CLAUDE_BRIDGE_REATTACH_NO_BACKFILL = "1";
  if (r !== !1) m.CLAUDE_BRIDGE_REATTACH_OUTBOUND_ONLY = "1";
  return m;
}
function z() {
  return qe.of(F().host);
}
function ye(e, n) {
  return n?.onReadFailure === "null" ? null : (e?.state ?? null);
}
var Yt = [15, 45],
  Xt = new Set(["ELOOP", "ENXIO", "EISDIR"]);
function we(e) {
  if (e.code !== "Failed" || e.telemetryCode === void 0) return;
  if (e.telemetryCode === "EFBIG") return "oversize";
  return Xt.has(e.telemetryCode) ? "non-regular" : void 0;
}
function at(e) {
  return (
    e.code === "Failed" && e.key !== void 0 && e.key.namespace === "job" && e.key.relPath[0] !== ee
  );
}
var Qt = new Set(["invariant", "permission", "environment"]);
function en(e) {
  if (e.code === "Unavailable") return !0;
  return e.code === "Failed" && !Qt.has(e.failureClass) && we(e) === void 0 && !at(e);
}
async function tn(e, n) {
  let r = await n(),
    a = 1;
  for (let c of Yt) {
    if (r.ok || !en(r.error)) break;
    await G(c), (r = await n()), a++;
  }
  if (r.ok) {
    if (a === 1) z().noteCleanRead(e);
    else if (z().shouldReportRecovered(e)) l("tengu_bg_state_read_recovered", { attempts: a });
  }
  return r;
}
function Xe(e, n, r) {
  let a = z().peek(e);
  if (!(a?.mtimeKey.startsWith("rejected:") && a.state === null))
    t(`[jobs] skipping ${J(e)}: state.json is ${r}`, { level: "warn" });
  return (z().noteRejected(e, `rejected:${n}`), null);
}
function c_(e) {
  z().invalidate(e);
}
async function nn(e, n, r) {
  let a = J(n),
    c = z().peek(n);
  if (c === void 0 || c.mtimeKey.startsWith("rejected:")) {
    let k = await e.statMeta(kkn(a));
    if (!k.ok) {
      if (k.error.code === "NotFound") return Ee(n, r);
      let D = we(k.error);
      if (D !== void 0) return Xe(n, D, D === "oversize" ? "too large" : "not a regular file");
    } else if (k.value.size > Y) {
      let D = `rejected:${k.value.mtimeMs}:${k.value.size}`;
      if (z().peek(n)?.mtimeKey !== D)
        t(`[jobs] skipping ${J(n)}: state.json is too large (${k.value.size} bytes)`, {
          level: "warn",
        }),
          z().noteRejected(n, D);
      return null;
    }
  }
  let m = kkn(a),
    S = await tn(n, () =>
      e.read([m, ut.job(a, ["order"]), ut.job(a, ["stateOrder"]), ut.job(a, ["group"])]),
    );
  if (!S.ok && at(S.error)) {
    if (z().shouldLogSidecarFallback(n))
      t(`[jobs] ${J(n)}: a sidecar could not be read as a regular file; using state.json alone`);
    let k = await e.read([m]);
    S = k.ok
      ? {
          ok: !0,
          value: { items: [k.value.items[0], { found: !1 }, { found: !1 }, { found: !1 }] },
        }
      : k;
  }
  let E = z().peek(n);
  if (!S.ok) {
    let k = we(S.error);
    if (k !== void 0) return Xe(n, k, k === "oversize" ? "too large" : "not a regular file");
    if (
      (t(`[jobs] ${J(n)}: v5 state read failed \u2014 ${S.error.code}`, { level: "warn" }),
      z().shouldReportTransient(n))
    )
      l("tengu_bg_state_read_transient", { errno: p(S.error.code), had_cache: E !== void 0 });
    return ye(E, r);
  }
  let [h, _, v, P] = S.value.items;
  if (!h.found) return Ee(n, r);
  if (h.totalBytes > Y) {
    let k = `rejected:${h.mtimeMs}:${h.totalBytes}`;
    if (E?.mtimeKey === k) return null;
    return (
      t(`[jobs] skipping ${J(n)}: state.json is too large (${h.totalBytes} bytes)`, {
        level: "warn",
      }),
      z().noteRejected(n, k),
      null
    );
  }
  let C = (k) =>
      Buffer.from(k.value.buffer, k.value.byteOffset, k.value.byteLength).toString("utf-8"),
    R = (k) => (k.found && k.totalBytes <= Y ? C(k) : null),
    O = (k) => (k.found && k.totalBytes <= Y ? k.version : 0),
    N = `v5:${h.version}:${O(_)}:${O(v)}:${O(P)}`;
  if (E?.mtimeKey === N) return (z().noteHit(n), E.state);
  return rn(n, N, C(h), R(_), R(v), R(P), E, r);
}
function rn(e, n, r, a, c, m, g, S) {
  try {
    let E = te(r),
      h = Se().safeParse(E);
    if (!h.success) {
      if (
        (t(
          `[jobs] skipping ${J(e)}: state.json schema validation failed \u2014 ${h.error.message}`,
          { level: "warn" },
        ),
        z().shouldReportRejected(e))
      )
        l("tengu_bg_state_read_rejected", {});
      return (z().noteRejected(e, n), null);
    }
    let _ = a !== null ? Number(a) : void 0,
      v = c !== null ? Number(c) : void 0,
      P = Se().in.shape,
      C =
        E !== null && typeof E === "object"
          ? Object.entries(E).filter(([O]) => !Object.hasOwn(P, O))
          : [],
      R = { ...Object.fromEntries(C), ...h.data };
    if (Number.isFinite(_)) R = { ...R, sortOrder: _ };
    if (Number.isFinite(v)) R = { ...R, stateSortOrder: v };
    if (m !== null && m.trim()) R = { ...R, group: m.trim() };
    if (R.group !== void 0) R = { ...R, group: be(R.group) };
    return (z().noteParsed(e, n, R), R);
  } catch (E) {
    if (
      (t(
        `[jobs] ${J(e)}: state.json read/parse failed \u2014 ${E instanceof Error ? E.message : String(E)}`,
        { level: "warn" },
      ),
      z().shouldReportTransient(e))
    )
      l("tengu_bg_state_read_transient", { errno: Zo(E) ?? w("unknown"), had_cache: g !== void 0 });
    return ye(g, S);
  }
}
function Oe(e, n) {
  let r = J(e);
  if (s.CLAUDE_CODE_SESSION_KIND === "bg" && r === Uw())
    Oq().lastGoodJobRecord = n && { jobId: r, record: n };
}
function Ee(e, n) {
  if ((z().noteAbsent(e), !Oq().lastGoodJobRecord?.lostByOwnSave)) Oe(e, void 0);
  return (n?.onAbsent?.(), null);
}
async function wNo(e, n) {
  return Ae(e, n, { onReadFailure: "null" });
}
async function mi(e, n) {
  return Ae(e, n, void 0);
}
async function zyt(e, n) {
  let r = { absent: !1 },
    a = await Ae(e, n, {
      onAbsent: () => {
        r.absent = !0;
      },
    });
  return r.absent ? "absent" : a;
}
async function Ae(e, n, r) {
  let a = await on(e, n, r);
  if (a !== null) Oe(e, a);
  return a;
}
async function on(e, n, r) {
  if (n !== void 0 && bkn(e, [ee]) !== void 0) return nn(n, e, r);
  let a = V(e, ee),
    c = V(e, "order"),
    m = V(e, "stateOrder"),
    g = V(e, "group"),
    S,
    E;
  try {
    let [_, v, P, C] = await Promise.all([
      re(a),
      re(c).catch(() => null),
      re(m).catch(() => null),
      re(g).catch(() => null),
    ]);
    if (!_.isFile() || _.size > Y) {
      let O = `rejected:${_.mtimeMs}:${_.size}`;
      if (z().peek(e)?.mtimeKey === O) return null;
      return (
        t(
          `[jobs] skipping ${J(e)}: state.json is ${_.isFile() ? `too large (${_.size} bytes)` : "not a regular file"}`,
          { level: "warn" },
        ),
        z().noteRejected(e, O),
        null
      );
    }
    let R = (O) => O !== null && O.isFile() && O.size <= Y;
    (E = { order: R(v), stateOrder: R(P), group: R(C) }),
      (S = `${_.mtimeMs}:${E.order ? v.mtimeMs : 0}:${E.stateOrder ? P.mtimeMs : 0}:${E.group ? C.mtimeMs : 0}`);
  } catch (_) {
    if (q(_)) return Ee(e, r);
    t(
      `[jobs] ${J(e)}: state.json stat failed \u2014 ${_ instanceof Error ? _.message : String(_)}`,
      { level: "warn" },
    );
    let v = z().peek(e);
    if (z().shouldReportTransient(e))
      l("tengu_bg_state_read_transient", { errno: Zo(_) ?? w("unknown"), had_cache: v !== void 0 });
    return ye(v, r);
  }
  let h = z().peek(e);
  if (h?.mtimeKey === S) return (z().noteHit(e), h.state);
  try {
    let [_, v, P, C] = await Promise.all([
        fe(a, "utf-8"),
        E.order ? fe(c, "utf-8").catch(() => null) : Promise.resolve(null),
        E.stateOrder ? fe(m, "utf-8").catch(() => null) : Promise.resolve(null),
        E.group ? fe(g, "utf-8").catch(() => null) : Promise.resolve(null),
      ]),
      R = te(_),
      O = Se().safeParse(R);
    if (!O.success) {
      if (
        (t(
          `[jobs] skipping ${J(e)}: state.json schema validation failed \u2014 ${O.error.message}`,
          { level: "warn" },
        ),
        z().shouldReportRejected(e))
      )
        l("tengu_bg_state_read_rejected", {});
      return (z().noteRejected(e, S), null);
    }
    let N = v !== null ? Number(v) : void 0,
      k = P !== null ? Number(P) : void 0,
      D = Se().in.shape,
      Z =
        R !== null && typeof R === "object"
          ? Object.entries(R).filter(([ft]) => !Object.hasOwn(D, ft))
          : [],
      U = { ...Object.fromEntries(Z), ...O.data };
    if (Number.isFinite(N)) U = { ...U, sortOrder: N };
    if (Number.isFinite(k)) U = { ...U, stateSortOrder: k };
    if (C !== null && C.trim()) U = { ...U, group: C.trim() };
    if (U.group !== void 0) U = { ...U, group: be(U.group) };
    return (z().noteParsed(e, S, U), U);
  } catch (_) {
    if (q(_)) return Ee(e, r);
    if (
      (t(
        `[jobs] ${J(e)}: state.json read/parse failed \u2014 ${_ instanceof Error ? _.message : String(_)}`,
        { level: "warn" },
      ),
      z().shouldReportTransient(e))
    )
      l("tengu_bg_state_read_transient", { errno: Zo(_) ?? w("unknown"), had_cache: h !== void 0 });
    return ye(h, r);
  }
}
async function bNo(e, n) {
  c_(e);
  let r = await mi(e, n).catch(() => null);
  if (
    r !== null &&
    r.state !== "done" &&
    r.state !== "stopped" &&
    r.state !== "blocked" &&
    r.state !== "failed"
  )
    await G(50), c_(e), (r = (await mi(e, n).catch(() => null)) ?? r);
  return r;
}
function Q() {
  return V(K5(), "pins.json");
}
var an = 5000;
async function oot(e) {
  if (e) return sn(e);
  try {
    let n = await re(Q());
    if (!n.isFile() || n.size > Y) {
      if (!n.isFile()) await ge();
      return new Set();
    }
    return ze(await fe(Q(), "utf-8"));
  } catch (n) {
    if (q(n))
      return (
        await Po(Q(), y([])).catch((r) => {
          if (!q(r)) Rf(r);
        }),
        new Set()
      );
    return new Set();
  }
}
async function sn(e) {
  let n = await wBs(e, ut.jobPins(), { cap: Y, screens: st(), screenKey: Q(), heal: ge });
  return ze(n ?? void 0);
}
function st() {
  return SBs.of(F().host).pins;
}
function ze(e) {
  if (e === void 0 || e.length > Y) return new Set();
  let n;
  try {
    n = te(e);
  } catch {
    return new Set();
  }
  if (!Array.isArray(n)) return new Set();
  return new Set(n.filter((r) => typeof r === "string"));
}
async function ge(e) {
  let n = await re(Q()).catch(() => {
    return;
  });
  if (n === void 0 || (n.isFile() && !(e?.evenRegular && n.size > Y))) return !1;
  return (await le(Q(), { recursive: !0, force: !0 }).catch(() => {}), !0);
}
async function pRe(e, n, r, a, c) {
  let m = ki(e),
    g = await mi(m, a);
  if (!g) return !1;
  if (g.name === n) return !0;
  return r0e(async () => {
    c_(m);
    let S = (await mi(m, a)) ?? g;
    if (S.name === n || (r === "auto" && S.name)) return !0;
    if (!dt(S, c)) return !1;
    return yp(m, { ...S, name: n, nameSource: r, updatedAt: new Date().toISOString() }, a).then(
      () => !0,
      (E) => {
        if (!q(E)) Rf(E);
        return !1;
      },
    );
  });
}
async function kNo(e, n, r) {
  let a = ki(e),
    c = await mi(a, r);
  if (!c) return !1;
  if (c.color === n) return !0;
  c_(a);
  let m = (await mi(a, r)) ?? c;
  if (m.color === n) return !0;
  return yp(a, { ...m, color: n, updatedAt: new Date().toISOString() }, r).then(
    () => !0,
    (g) => {
      if (!q(g)) Rf(g);
      return !1;
    },
  );
}
function RBs() {
  return Oq().relocatedCwd;
}
async function vNo(e, n) {
  let r = s.CLAUDE_JOB_DIR;
  if (!r || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  (Oq().relocatedCwd = e), c_(r);
  let a = await mi(r, n),
    c = a?.worktreePath ? a.originCwd : e;
  if (!a || (a.cwd === e && a.originCwd === c)) return;
  c_(r);
  let m = (await mi(r, n)) ?? a;
  await yp(
    r,
    {
      ...m,
      cwd: e,
      originCwd: m.worktreePath ? m.originCwd : e,
      updatedAt: new Date().toISOString(),
    },
    n,
  ).catch((g) => {
    if (!q(g)) Rf(g);
  });
}
async function gJi(e, n, r) {
  let a = s.CLAUDE_JOB_DIR;
  if (!a || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  c_(a);
  let c = await mi(a, r);
  if (!c || (c.resumeSessionId === e && c.linkScanPath === n)) return;
  c_(a);
  let m = (await mi(a, r)) ?? c;
  await yp(
    a,
    {
      ...m,
      resumeSessionId: e,
      linkScanPath: n,
      linkScanOffset: 0,
      updatedAt: new Date().toISOString(),
    },
    r,
  ).catch((g) => {
    if (!q(g)) Rf(g);
  });
}
async function rot(e, n, { includeSettled: r = !1 } = {}) {
  let a = s.CLAUDE_JOB_DIR;
  if (!a || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  await r0e(async () => {
    c_(a);
    let c = await mi(a, n);
    if (!c?.inFlight || (ou(c) && !r) || c.tempo === "active") return;
    let m = c.inFlight;
    if (
      e.count === m.tasks &&
      (e.drainableMonitors ?? 0) === (m.drainableMonitors ?? 0) &&
      e.kinds.length === m.kinds.length &&
      e.kinds.every((g) => m.kinds.includes(g))
    )
      return;
    await yp(
      a,
      {
        ...c,
        inFlight: {
          tasks: e.count,
          queued: m.queued,
          kinds: [...e.kinds],
          ...(e.drainableMonitors !== void 0 &&
            e.drainableMonitors > 0 && { drainableMonitors: e.drainableMonitors }),
          ...(m.wake !== void 0 && { wake: m.wake }),
        },
        updatedAt: new Date().toISOString(),
      },
      n,
    ).catch((g) => {
      if (!q(g)) Rf(g);
    });
  });
}
function dt(e, n) {
  if (n === void 0 || !e.name) return !0;
  if (e.nameSource === "auto" || e.nameSource === "collision") return !0;
  return n.includes(Ul(e.name));
}
async function J1(e, n, r, a, c, m, g) {
  let S = s.CLAUDE_JOB_DIR;
  if (!S || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  await r0e(async () => {
    c_(S);
    let E = await mi(S, c);
    if (!E?.respawnFlags) return;
    if (g && !g(E.respawnFlags)) return;
    let h = [e, ...n],
      _ = (O) => {
        let N = [];
        for (let k = 0; k < O.length; k++) {
          let D = L(O, k);
          if (h.some((Z) => D === Z || D.startsWith(`${Z}=`))) {
            if (D.indexOf("=") === -1 && O[k + 1] !== void 0) k++;
            continue;
          }
          N.push(D);
        }
        if (r === null) return N;
        return [...N, ...hC(e, r)];
      },
      v = _(E.respawnFlags);
    if (v.length === E.respawnFlags.length && v.every((O, N) => O === E.respawnFlags[N])) return;
    c_(S);
    let P = (await mi(S, c)) ?? E,
      C = P.respawnFlags ?? E.respawnFlags;
    if (g && !g(C)) return;
    let R = dt(P, m);
    await yp(
      S,
      { ...P, ...(R ? a : {}), respawnFlags: _(C), updatedAt: new Date().toISOString() },
      c,
    ).catch((O) => {
      if (!q(O)) Rf(O);
    });
  });
}
async function yJi(e, n, r) {
  let a = s.CLAUDE_JOB_DIR;
  if (!a || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  await r0e(async () => {
    c_(a);
    let c = await mi(a, r);
    if (!c?.respawnFlags) return;
    let m = hC(e, n);
    for (let S = 0; S <= c.respawnFlags.length - m.length; S++)
      if (m.every((E, h) => c.respawnFlags[S + h] === E)) return;
    c_(a);
    let g = (await mi(a, r)) ?? c;
    await yp(
      a,
      {
        ...g,
        respawnFlags: [...(g.respawnFlags ?? []), ...m],
        updatedAt: new Date().toISOString(),
      },
      r,
    ).catch((S) => {
      if (!q(S)) Rf(S);
    });
  });
}
function Qe(e, n, r) {
  let a = [];
  for (let c = 0; c < e.length; c++) {
    let m = L(e, c);
    if (m === n && r.has(e[c + 1] ?? "")) c++;
    else if (!m.startsWith(`${n}=`) || !r.has(m.slice(n.length + 1))) a.push(m);
  }
  return a;
}
async function _Ji(e, n, r) {
  let a = s.CLAUDE_JOB_DIR;
  if (!a || s.CLAUDE_CODE_SESSION_KIND !== "bg") return;
  await r0e(async () => {
    c_(a);
    let c = await mi(a, r);
    if (!c?.respawnFlags || Qe(c.respawnFlags, e, n).length === c.respawnFlags.length) return;
    c_(a);
    let m = (await mi(a, r)) ?? c;
    await yp(
      a,
      {
        ...m,
        respawnFlags: Qe(m.respawnFlags ?? c.respawnFlags, e, n),
        updatedAt: new Date().toISOString(),
      },
      r,
    ).catch((g) => {
      if (!q(g)) Rf(g);
    });
  });
}
async function ve(e, n) {
  await le(e, { force: !0 });
  let r = await yU(e, n);
  try {
    await Pa(r, e);
  } catch (a) {
    throw (await le(r, { force: !0 }).catch(() => {}), a);
  }
}
async function Ce(e, n, r) {
  let a = await e.write(n, r, { parent: "mustExist", mode: 438 & ~process.umask() });
  if (!a.ok) {
    let c = O_(a.error);
    throw Object.assign(
      new A(`[jobs] v5 sidecar write failed: ${bn(a.error)}`, "[jobs] v5 sidecar write failed"),
      c !== void 0 ? { code: c } : {},
    );
  }
}
async function SJi(e, n, r) {
  let a = ae() && r ? bkn(e, ["order"]) : void 0;
  if (r && a) await Ce(r, a, String(n));
  else await ve(V(e, "order"), String(n));
  c_(e);
}
async function wJi(e, n, r) {
  let a = ae() && r ? bkn(e, ["stateOrder"]) : void 0;
  if (r && a) await Ce(r, a, String(n));
  else await ve(V(e, "stateOrder"), String(n));
  c_(e);
}
async function F0r(e, n, r) {
  let a = V(e, "group"),
    c = be(n),
    m = ae() && r ? bkn(e, ["group"]) : void 0;
  if (r && m)
    if (c) await Ce(r, m, c);
    else {
      let g = await r.delete(m);
      if (!g.ok)
        throw new A(
          `[jobs] v5 sidecar delete failed: ${g.error.code}`,
          "[jobs] v5 sidecar delete failed",
        );
    }
  else if (c) await ve(a, c);
  else await le(a, { force: !0 });
  c_(e);
}
async function bJi(e) {
  let n = V(K5(), ".order");
  await tt(K5(), { recursive: !0 });
  await using r = await tc(n, {
    realpath: !1,
    stale: 5000,
    retries: { retries: 5, minTimeout: 20 },
    onCompromised: (a) =>
      t(`jobs/.order lock compromised (likely process suspend or slow fs): ${a}`, {
        level: "error",
      }),
  });
  return await e();
}
var lt = hw();
function r0e(e) {
  return lt.run("own-state.json", e);
}
function $0r(e, n, r) {
  return lt.run("pins.json", async () => {
    if (ae() && r) return dn(e, n, r);
    let a = Q();
    await tt(Ht(a), { recursive: !0 });
    await using c = await tc(a, {
      realpath: !1,
      stale: an,
      retries: { retries: 5, minTimeout: 20 },
      onCompromised: (g) =>
        t(`pins.json lock compromised (likely process suspend or slow fs): ${g}`, {
          level: "error",
        }),
    });
    let m = await oot();
    if (n ? m.has(e) : !m.has(e)) return;
    if (n) m.add(e);
    else
      m.delete(e),
        await le(V(ki(e), "order")).catch((g) => {
          if (!q(g)) throw g;
        }),
        c_(ki(e));
    await Po(a, y([...m], null, 2));
  });
}
async function dn(e, n, r) {
  let a = (E) => {
      let h = ze(E?.value);
      if (n ? h.has(e) : !h.has(e)) return { skip: !0, result: !1 };
      if (n) h.add(e);
      else h.delete(e);
      return { write: y([...h], null, 2), result: !0 };
    },
    c = st(),
    m = await r.statMeta(ut.jobPins());
  if (m.ok && m.value.size > Y) await ge({ evenRegular: !0 }), c.delete(Q());
  else if (!m.ok && we(m.error) !== void 0) await ge(), c.delete(Q());
  let g = { publishDiscipline: "atomic", mode: 438 & ~process.umask() },
    S = await r.updateText(ut.jobPins(), a, g);
  if (!S.ok && (await ge())) S = await r.updateText(ut.jobPins(), a, g);
  if (!S.ok)
    throw new A(`[jobs] v5 pins update failed: ${S.error.code}`, "[jobs] v5 pins update failed");
  if (!n && S.value.result === !0) {
    let E = it(e, ["order"]);
    if (E) {
      let h = await r.delete(E);
      if (!h.ok)
        t(`[jobs] v5 order sidecar release failed after unpin: ${h.error.code}`, { level: "warn" });
    } else
      await le(V(ki(e), "order")).catch((h) => {
        if (!q(h)) t(`[jobs] order sidecar release failed after unpin: ${d(h)}`, { level: "warn" });
      });
    c_(ki(e));
  }
}
async function ZU(e, n, r) {
  if (n) return un(n, e, r);
  let a;
  try {
    a = await Gt(K5(), { withFileTypes: !0 });
  } catch (S) {
    if (TH(b(S))) r?.();
    return [];
  }
  let [c, m] = await Promise.all([
      oot(),
      Promise.all(
        a
          .filter((S) => S.isDirectory())
          .map(async (S) => {
            let E = await mi(V(K5(), S.name));
            return E ? { id: S.name, state: E } : null;
          }),
      ),
    ]),
    g = m
      .filter((S) => S !== null)
      .map((S) => (c.has(S.id) ? { ...S, state: { ...S.state, pinned: !0 } } : S));
  return e ? vkn(g, e) : g;
}
async function ln(e) {
  let n = [],
    r;
  do {
    let a = await e.listEntries(
      { namespace: "job" },
      r === void 0 ? { skipScopeStats: !0 } : { cursor: r, skipScopeStats: !0 },
    );
    if (!a.ok) return { ok: !1, error: a.error };
    for (let c of a.value.items)
      if (
        c.kind === "scope" &&
        c.scope.namespace === "job" &&
        c.scope.jobId !== void 0 &&
        c.scope.relPath === void 0 &&
        Hr(c.scope.jobId)
      )
        n.push(c.scope.jobId);
    r = a.value.cursor;
  } while (r !== void 0);
  return { ok: !0, ids: n };
}
async function un(e, n, r) {
  let a = await ln(e);
  if (!a.ok) {
    if (uNn(a.error)) r?.();
    return [];
  }
  let c = a.ids,
    [m, g] = await Promise.all([
      oot(e),
      Promise.all(
        c.map(async (E) => {
          let h = await mi(ki(E), e);
          return h ? { id: E, state: h } : null;
        }),
      ),
    ]),
    S = g
      .filter((E) => E !== null)
      .map((E) => (m.has(E.id) ? { ...E, state: { ...E.state, pinned: !0 } } : E));
  return n ? vkn(S, n) : S;
}
function vkn(e, n) {
  let r = Date.now();
  return e.map((a) => {
    if (ou(a.state)) return a;
    if (n.has(a.id)) return a;
    if (a.state.keptBy !== void 0 && mn(a.state)) return a;
    if (r - Date.parse(a.state.createdAt) < cn) return a;
    return { ...a, state: pn(a.state) };
  });
}
var cn = 5000;
function pn(e) {
  if (Tkn(e)) return { ...e, tempo: "blocked", inFlight: void 0 };
  return {
    ...e,
    state: "failed",
    tempo: "idle",
    needs: void 0,
    block: void 0,
    inFlight: void 0,
    detail: _h(e.detail, "; respawning"),
  };
}
var q5e = "starting\u2026",
  OC = "send a prompt to start";
function Ekn(e) {
  return e.needs !== void 0 && e.needsOverlay === e.needs;
}
function _9n(e) {
  return e.needs !== void 0 && e.needsAsk?.text === e.needs ? e.needsAsk.id : void 0;
}
var e8t = `(idle \u2014 ${OC})`,
  OLt = ["starting", "resuming", "adopted", "crashed"],
  S9n = 172800000,
  fn = "ended while the background service was off";
function sot(e) {
  let n = new Date().toISOString();
  return {
    state: "working",
    detail: e.detail !== void 0 ? Ys(e.detail) : q5e,
    tempo: e.tempo ?? "active",
    needs: e.needs,
    inFlight: e.inFlight,
    output: null,
    children: null,
    linkScanOffset: 0,
    linkScanPath: e.linkScanPath,
    template: e.template.name,
    routine: e.routine,
    respawnFlags: e.respawnFlags ?? [],
    bgIsolation: e.bgIsolation,
    dispatchEntrypoint: hZr(),
    providerEnv: e.providerEnv && Eql(e.providerEnv, e.cwd),
    sessionPermissionRules: e.sessionPermissionRules,
    memoryToggledOff: e.memoryToggledOff,
    autoMemoryOffThisSession: e.autoMemoryOffThisSession,
    forkSourceAlive: e.forkSourceAlive,
    forkBoundaryAt: e.forkBoundaryAt,
    forkSessionId: e.forkSessionId,
    forkParentSessionId: e.forkParentSessionId,
    interactiveLineage: e.interactiveLineage,
    intent: e.intent,
    displayIntent: e.displayIntent,
    name: e.name,
    nameSource: e.nameSource,
    color: tEt({ userOverride: e.color, agentDefinitionColor: e.template.color }),
    initialPrompt: e.template.initialPrompt,
    sessionId: e.sessionId,
    resumeSessionId: e.sessionId,
    daemonShort: e.sessionId.slice(0, 8),
    cwd: e.cwd,
    createdAt: n,
    updatedAt: n,
    firstTerminalAt: null,
    worktreePath: e.worktreePath,
    worktreeBranch: e.worktreeBranch,
    worktreeHookBased: e.worktreeHookBased,
    worktreeCopy: e.worktreeCopy,
    originCwd: e.originCwd,
    backend: "daemon",
  };
}
async function kJi(e, n, r) {
  if (n.length === 0) return e;
  let a = new Set(e.map((h) => h.id)),
    c = n.filter((h) => ot.test(h.short) && !a.has(h.short) && h.source !== "spare" && !h.dying);
  if (c.length === 0) return e;
  let m = await q8({ silent: !0 }, r),
    g = await Promise.all(
      c.map((h) => {
        let _ = m.workers[h.short];
        return L0r(h.pid, _?.pid === h.pid ? _.procStart : void 0);
      }),
    );
  for (let [h, _] of c.entries())
    if (g[h] !== "live") {
      if (
        (t(`[adoptRosterOrphans] pruned dead record ${_.short} (${g[h]})`),
        z().shouldReportPruned(_.short))
      )
        l("tengu_bg_roster_orphan_pruned", { reason: p(g[h] ?? "dead_pid") });
    } else z().notePruneCandidateLive(_.short);
  let S = c.filter((h, _) => g[_] === "live");
  if (S.length === 0) return e;
  let E = await Promise.all(
    S.map(async (h) => {
      let _ = m.workers[h.short]?.dispatch.env?.CLAUDE_CODE_MCP_SERVE_CHILD,
        v = {
          ...sot({
            template: { name: h.agent ?? "bg", description: "" },
            routine: h.routine,
            intent: h.intent,
            name: h.name,
            detail: h.detail,
            ...(h.tempo === "active" && (h.state === "running" || OLt.includes(h.state))
              ? h.routine
                ? { tempo: "idle" }
                : { tempo: "blocked", needs: OC }
              : { tempo: h.tempo, needs: h.needs }),
            providerEnv: _ ? { CLAUDE_CODE_MCP_SERVE_CHILD: HZn(_) } : void 0,
            sessionId: A1(h.sessionId),
            cwd: A1(h.cwd),
            worktreePath: h.worktreePath === void 0 ? void 0 : A1(h.worktreePath),
          }),
          dispatchEntrypoint: void 0,
          createdAt: new Date(h.createdAt ?? h.startedAt).toISOString(),
          daemonShort: h.short,
          state: OLt.includes(h.state) ? "working" : h.state,
          ...(eB(h.state) && { inFlight: { tasks: 0, queued: 0, kinds: [] } }),
        },
        P = ki(h.short),
        C = r ? it(h.short, [ee]) : void 0,
        R = !1;
      if (r && C) {
        let O = await r
          .write(C, y(v), { precondition: { type: "ifAbsent" }, mode: 384, parent: "mustExist" })
          .catch(() => {
            Rf(new A("[jobs] v5 orphan seed write threw", "[jobs] v5 orphan seed write threw"));
            return;
          });
        if (O?.ok) (R = !0), l("tengu_bg_roster_orphan_adopted", {});
        else if (O && O.error.code !== "AlreadyExists" && !Eln(O.error))
          Rf(
            new A(
              `[jobs] v5 orphan seed write failed: ${O.error.code}`,
              "[jobs] v5 orphan seed write failed",
            ),
          );
      } else
        try {
          await RV(V(P, "state.json"), y(v), 384),
            (R = !0),
            l("tengu_bg_roster_orphan_adopted", {});
        } catch (O) {
          let N = b(O);
          if (N !== "EEXIST" && N !== "ENOENT") Rf(O);
        }
      return { id: h.short, state: R ? v : { ...v, updatedAt: v.createdAt, noSavedRecord: !0 } };
    }),
  );
  return [...e, ...E];
}
function XE(e) {
  if (e === "done") return "success";
  if (e === "failed") return "failure";
  if (e === "stopped") return "stopped";
  return null;
}
function eB(e) {
  return XE(e) !== null;
}
function ou(e) {
  return eB(e.state) && e.tempo !== "active";
}
function mn(e) {
  return e.intent === "" && e.needs === OC && e.tempo === "blocked" && !ou(e);
}
function MA(e) {
  return e.template === "exec" && e.respawnFlags.length === 0;
}
function Tkn(e) {
  return e.state === "blocked" && !MA(e);
}
function t8t(e) {
  return e.backend === "daemon" && !MA(e);
}
function TWe(e) {
  let n = e.originCwd || (e.cwd.match(/^(.+?)[/\\]\.claude[/\\]worktrees[/\\]/)?.[1] ?? e.cwd);
  return A1(n);
}
function ENo(e, n) {
  if (e.backend === "remote") return !0;
  let r = Kt(n, TWe(e));
  return r.split(/[/\\]/, 1)[0] !== ".." && !nt(r);
}
var et = /^\s*\/loop/i;
function Akn(e) {
  return et.test(e.intent) || et.test(e.initialPrompt ?? "");
}
function mRe(e) {
  return (
    e.routine !== void 0 ||
    e.selfWake === !0 ||
    (e.inFlight?.kinds.includes("session_cron") ?? !1) ||
    Akn(e)
  );
}
function n8t(e, n, r, a, c) {
  let m = ki(e);
  return mi(m, c)
    .then(async (g) => {
      if (!g || ou(g) || (n === "failed" && Tkn(g))) return "none";
      let S = Date.now(),
        E = new Date(S).toISOString(),
        h =
          a?.resumable === "auto-resume" &&
          n === "failed" &&
          !MA(g) &&
          S - Date.parse(g.updatedAt) > S9n;
      return (
        await yp(
          m,
          {
            ...g,
            state: h ? "stopped" : n === "crashed" ? "failed" : n,
            detail: h
              ? fn
              : n === "stopped"
                ? "stopped"
                : n === "failed"
                  ? _h(g.detail || r, "; respawning")
                  : r,
            tempo: "idle",
            inFlight: void 0,
            needs: void 0,
            updatedAt: E,
            firstTerminalAt: g.firstTerminalAt ?? (h ? g.updatedAt : E),
            lastTerminalAt: h ? g.updatedAt : E,
            ...(a?.resumable === "auto-resume" &&
              n === "failed" &&
              (h ? { deadEpochReapedAt: E } : { reapedMidWorkAt: g.updatedAt })),
            ...(a?.resumable === "wake-only" &&
              n === "failed" && { reapedUnsettledAt: g.updatedAt }),
          },
          c,
        ),
        h ? "dead-epoch" : "settled"
      );
    })
    .catch((g) => (Rf(g), "none"));
}
export {
  Wyt,
  SBs,
  wBs,
  tot,
  Mm,
  mNo,
  V2,
  KUl,
  hkn,
  e0e,
  O0r,
  gkn,
  bBs,
  iJi,
  ykn,
  aJi,
  EWe,
  lJi,
  I0r,
  d9n,
  c9n,
  _kn,
  u9n,
  YYt,
  hNo,
  f9n,
  xLt,
  XYt,
  p9n,
  JYt,
  m9n,
  QYt,
  dJi,
  M0r,
  h9n,
  kBs,
  VUl,
  cJi,
  PLt,
  uJi,
  fJi,
  ZYt,
  D0r,
  vBs,
  EBs,
  g9n,
  q8,
  VM,
  t0e,
  L0r,
  gNo,
  y9n,
  n0e,
  Skn,
  H0r,
  yNo,
  pJi,
  N0r,
  wkn,
  Gyt,
  z5,
  wG,
  _No,
  TBs,
  ABs,
  mJi,
  not,
  K5,
  ki,
  Uw,
  bkn,
  kkn,
  hJi,
  CBs,
  yp,
  Rf,
  SNo,
  o0e,
  c_,
  wNo,
  mi,
  zyt,
  bNo,
  oot,
  pRe,
  kNo,
  RBs,
  vNo,
  gJi,
  rot,
  J1,
  yJi,
  _Ji,
  SJi,
  wJi,
  F0r,
  bJi,
  r0e,
  $0r,
  ZU,
  vkn,
  q5e,
  OC,
  Ekn,
  _9n,
  e8t,
  OLt,
  S9n,
  sot,
  kJi,
  XE,
  eB,
  ou,
  MA,
  Tkn,
  t8t,
  TWe,
  ENo,
  Akn,
  mRe,
  n8t,
  U0r,
  TNo,
  qUl,
  vJi,
  EJi,
  Ckn,
  TJi,
  YUl,
  AJi,
  XUl,
  JUl,
  CJi,
  o8t,
  ANo,
  Rkn,
  xkn,
};
