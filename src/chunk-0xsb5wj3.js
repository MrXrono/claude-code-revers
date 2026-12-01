// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { zo, JBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ut, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Wo, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { da } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { BS, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _s } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { jp } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Y0n, C$a, R$a, x$a, pes, a1 } from "/$bunfs/root/chunk-abt44fpx.js";
import { $s, _g } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Lc } from "/$bunfs/root/chunk-km97xqf9.js";
import { Es, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { En, ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import {
  ZX,
  b2i,
  s_n,
  e4n,
  gtt,
  i_n,
  zht,
  RIt,
  t4n,
  vPs,
  a_n,
  EPs,
  nRl,
  oRl,
  PCr,
  eJ,
  s4n,
  U6t,
  gOo,
  u5t,
  uNl,
  fNl,
  RDr,
  iYt,
  pNl,
  dbn,
  z8i,
  LDr,
  V8i,
  mde,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Wc, IQ, p6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { Gke, jT, Zld, Uoo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { DZt, L8e } from "/$bunfs/root/chunk-ant09e1p.js";
import { pri, FEt, ZK, Jy, prn, J$, Yg, j1t, Pdt, qQr } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { wwt, LGe, bwt, HGe } from "/$bunfs/root/chunk-2ak4x2h9.js";
import {
  hv,
  PRe,
  Nzl,
  g0t,
  $zl,
  w9t,
  FWs,
  Y_t,
  X_t,
  Wzl,
  gEn,
  C$r,
  R$r,
  Gzl,
  IJ,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { trn } from "/$bunfs/root/chunk-h7erc8vx.js";
import { WRe } from "/$bunfs/root/chunk-67afmpra.js";
import { zw, VJs } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { eGe, nrt, tGe, jUo } from "/$bunfs/root/chunk-w1xvdp8r.js";
import { _pt, TKt, eZe, Bxt } from "/$bunfs/root/chunk-ze726svc.js";
import { xar, Fyo, $yo, tJa, nJa, d2t, Par, oJa, yus } from "/$bunfs/root/chunk-7d0pfs3g.js";
import { rJa, sJa, kcn, Iar } from "/$bunfs/root/chunk-6me9yfxv.js";
import { XBn, _us, c2t, iJa } from "/$bunfs/root/chunk-8y1c73q9.js";
import { dJa, JBn, cJa, Aqe } from "/$bunfs/root/chunk-123bzdsd.js";
import { IBe, qqe } from "/$bunfs/root/chunk-3cpsydrk.js";
import { ZF } from "/$bunfs/root/chunk-hewyrh8x.js";
import { m9 } from "/$bunfs/root/chunk-w7egdcfq.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { realpath as De } from "fs/promises";
import { isAbsolute as Vr } from "path";
import { dirname as Ai } from "path";
var Hn = { execCommand: z8i, execHttp: dbn },
  $i = `${RIt}/project-folder-not-given-to-this-hook`,
  An = [
    ...pes,
    ["core.hooksPath", "/dev/null"],
    ["protocol.ext.allow", "never"],
    ["submodule.recurse", "false"],
    ["diff.ignoreSubmodules", "all"],
    ["status.submoduleSummary", "false"],
    ["fetch.recurseSubmodules", "false"],
    ["push.recurseSubmodules", "no"],
  ],
  Hi = "tengu_tranquil_crown",
  Oi = ["core.alternateRefsCommand", Y0n];
function Tt(e) {
  if (e.omit.includes("CLAUDE_CODE_SHELL_PREFIX")) return;
  let n = e.base.CLAUDE_CODE_SHELL_PREFIX?.trim() || void 0;
  return n !== void 0 && n.startsWith("/") ? n : void 0;
}
async function On(
  { hook: e, event: n, input: o, timeoutMs: d, env: r, startDirectory: _ },
  h,
  u,
  f,
) {
  if (f.aborted)
    return e.type === "http"
      ? { kind: "http", ok: !1, body: "", aborted: !0 }
      : { kind: "command", stdout: "", stderr: "", status: 1, aborted: !0 };
  let g = y(o);
  if (e.type === "http")
    try {
      return { kind: "http", ...(await u.execHttp({ ...e, timeout: void 0 }, n, g, f, d, t4n(r))) };
    } catch (A) {
      return { kind: "http", ok: !1, body: "", error: A instanceof Error ? A.message : String(A) };
    }
  let { signal: k, cleanup: S } = xr(f, { timeoutMs: d });
  try {
    return {
      kind: "command",
      ...(await u.execCommand({
        hook: { ...e, timeout: Math.ceil(d / 1000) + 30 },
        hookEvent: n,
        jsonInput: g,
        envContext: WRe(o),
        project:
          _ === void 0
            ? { originalCwd: h.launchDir, projectRoot: h.projectRoot }
            : { originalCwd: _, projectRoot: $i },
        cwd: _ ?? o.cwd,
        startsOutsideProject: _ !== void 0,
        signal: k,
        envBase: r.base,
        envOmit: r.omit,
        envOrganizations: r.organizations,
        shellPrefix: Tt(r),
        envExtra: {
          ...r.extra,
          CLAUDE_CODE_CLOUD_SESSION_ID: h.cloudSessionId,
          ...a1(void 0, X(Hi, { safe: !0 }) ? [...An, ...C$a, ...R$a, ...x$a, Oi] : An),
          ...(_ !== void 0 && { GIT_CEILING_DIRECTORIES: Ai(_) }),
        },
      })),
    };
  } catch (A) {
    return {
      kind: "command",
      stdout: "",
      stderr: A instanceof Error ? A.message : String(A),
      status: 1,
      spawnFailed: !0,
    };
  } finally {
    S();
  }
}
function ve(e, n) {
  return da(e, { maxCodeUnits: 400 }) || n;
}
function Ce(e, n, o = {}) {
  let d = "async" in o ? {} : o;
  if (e !== "PreToolUse") return { ...d, decision: "block", reason: n };
  let r = "hookSpecificOutput" in d ? d.hookSpecificOutput : void 0,
    _ = r?.hookEventName === "PreToolUse" ? r.additionalContext : void 0;
  return {
    ...d,
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: n,
      ...(_ !== void 0 && { additionalContext: _ }),
    },
  };
}
function In(e, n) {
  let o = Ii(e, n);
  if (o.answer === null) return o;
  let { answer: d } = Gke(o.answer, n.event);
  if (o.exitClass === "2" && o.blocked && !Uoo(d) && e.kind === "command") {
    let r = Ce(n.event, `[${n.label}]: ${e.stderr || "No stderr output"}`, d);
    return { ...o, answer: Gke(r, n.event).answer, exitClass: "2", blocked: !0 };
  }
  return { ...o, answer: d, blocked: jT(d) };
}
function Ii(
  e,
  { event: n, label: o, localLabel: d, timedOut: r, timeoutMs: _, timeoutFailsClosed: h = !1 },
) {
  if (e.aborted && !r) return { answer: null, exitClass: "cancelled", blocked: !1 };
  if (e.aborted) {
    let I = Math.round(_ / 1000),
      N = `[${o}]: timed out after ${I}s on the attached machine`;
    if (h && (n === "PreToolUse" || n === "UserPromptSubmit" || n === "UserPromptExpansion"))
      return { answer: Ce(n, N, U6t(n, N) ?? {}), exitClass: "timeout", blocked: !0 };
    return {
      answer: {},
      exitClass: "timeout",
      localWarning: `[${d}]: timed out after ${I}s \u2014 output discarded; raise the hook's "timeout" to allow more time`,
      blocked: !1,
    };
  }
  if (e.kind === "http") {
    if (e.error !== void 0 || !e.ok) {
      let U = ve(e.error ?? `HTTP ${e.statusCode ?? "request failed"}`, "request failed"),
        x =
          e.error !== void 0
            ? "the request to it could not be made from this machine"
            : `it answered HTTP ${e.statusCode ?? "with an error"}`,
        v = $n(n, `[${o}]: not run \u2014 ${x}; retry`);
      return { answer: v, exitClass: "other", localWarning: `[${d}]: ${U}`, blocked: jT(v) };
    }
    let { json: I, validationError: N } = e4n(e.body);
    if (N !== void 0 || I === void 0)
      return {
        answer: {},
        exitClass: "other",
        localWarning: `[${d}]: ${ve(N ?? "", "no JSON in the response")}`,
        blocked: !1,
      };
    return { answer: I, exitClass: "0", blocked: jT(I) };
  }
  if (e.spawnFailed) {
    let I = $n(n, `[${o}]: not run \u2014 it could not be started on this machine; retry`);
    return {
      answer: I,
      exitClass: "spawn_failed",
      localWarning: `[${d}]: ${ve(e.stderr, "failed to start")}`,
      blocked: jT(I),
    };
  }
  let u =
    e.status === 2 &&
    LDr({
      hookEvent: n,
      stdout: e.stdout,
      stderr: e.stderr,
      stdioIncomplete: e.stdioIncomplete,
      stdioClosedWithoutEnd: e.stdioClosedWithoutEnd,
    });
  if (e.status === 2 && (e.stdioIncomplete === !0 || e.stdioClosedWithoutEnd === !0)) {
    let I = U6t(n, `[${o}]: ${e.stderr || "No stderr output"}`);
    if (I !== void 0) return { answer: I, exitClass: "2", blocked: !0 };
  }
  let f = n !== "Stop" && n !== "SubagentStop" && n !== "StopFailure";
  if (b2i(e.stdout)) {
    if (e.status === 2 && !u && f)
      return {
        answer: Ce(n, `[${o}]: ${e.stderr || "No stderr output"}`),
        exitClass: "2",
        blocked: !0,
      };
    return e.status === 0
      ? { answer: {}, exitClass: "0", blocked: !1 }
      : {
          answer: {},
          exitClass: e.status === 2 ? "2" : "other",
          localWarning: `[${d}]: announced async, then failed with status code ${e.status}: ${ve(e.stderr, "No stderr output")}`,
          blocked: !1,
        };
  }
  let { json: g, plainText: k, validationError: S } = ZX(e.stdout),
    A = gOo(e, n, g),
    T = s4n(e, n, e.stdout, A, (I) => ZX(I).json);
  if (T !== void 0) {
    let I = `[${o}]: output incomplete \u2014 its stdio was cut before end-of-stream on this machine; retry`,
      N = eJ.has(n) ? Ce(n, I, U6t(n, I) ?? {}) : {};
    return {
      answer: N,
      exitClass: "0",
      localWarning: `[${d}]: ${ve(T, "stdio incomplete")}`,
      blocked: jT(N),
    };
  }
  if (S !== void 0 && e.status !== 2)
    return {
      answer: {},
      exitClass: e.status === 0 ? "0" : "other",
      localWarning: `[${d}]: ${ve(s_n(S, e.status, e.stderr), "hook JSON output failed validation")}`,
      blocked: !1,
    };
  if (A !== void 0) {
    if ("async" in A)
      return e.status === 2 && !u && f
        ? {
            answer: Ce(n, `[${o}]: ${e.stderr || "No stderr output"}`),
            exitClass: "2",
            blocked: !0,
          }
        : e.status === 0
          ? { answer: {}, exitClass: "0", blocked: !1 }
          : {
              answer: {},
              exitClass: e.status === 2 ? "2" : "other",
              localWarning: `[${d}]: announced async, then failed with status code ${e.status}: ${ve(e.stderr, "No stderr output")}`,
              blocked: !1,
            };
    let I = A;
    if (e.status === 2 && !Uoo(I))
      return {
        answer: Ce(n, `[${o}]: ${e.stderr || "No stderr output"}`, I),
        exitClass: "2",
        blocked: !0,
      };
    return {
      answer: I,
      exitClass: e.status === 0 ? "0" : e.status === 2 ? "2" : "other",
      blocked: jT(I),
    };
  }
  if (e.status === 0) {
    let I = (k ?? "").trim();
    return (n === "UserPromptSubmit" || n === "UserPromptExpansion") && I !== ""
      ? {
          answer: { hookSpecificOutput: { hookEventName: n, additionalContext: I } },
          exitClass: "0",
          blocked: !1,
        }
      : { answer: {}, exitClass: "0", blocked: !1 };
  }
  if (e.status === 2) {
    if (u)
      return {
        answer: {},
        exitClass: "2",
        localWarning: `[${d}]: the hook script appears to be missing (${ve(e.stderr, "no such file")})`,
        blocked: !1,
      };
    return {
      answer: Ce(n, `[${o}]: ${e.stderr || "No stderr output"}`),
      exitClass: "2",
      blocked: !0,
    };
  }
  return {
    answer: {},
    exitClass: "other",
    localWarning: `[${d}]: failed with non-blocking status code ${e.status}: ${ve(e.stderr, "No stderr output")}`,
    blocked: !1,
  };
}
function $n(e, n) {
  return e === "PreToolUse"
    ? {
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: n,
        },
      }
    : {};
}
var Ci = { isAnsweredOn: () => eZe(), isAnsweredOff: () => Bxt({ cloudClient: !0 }) !== void 0 };
function Cn(e = Ci) {
  let n = !1;
  return () => {
    if (e.isAnsweredOff()) return "answered_off";
    return ((n ||= e.isAnsweredOn()), n ? "answered_on" : "unanswered");
  };
}
import { devNull as Ti } from "os";
import {
  basename as tt,
  delimiter as Tn,
  dirname as Di,
  isAbsolute as Lt,
  resolve as ht,
} from "path";
var Li = 30000,
  Pi = 8,
  Nt = 64,
  Ni = 1048576,
  Dt = 2000,
  Dn = 1000,
  Fi = 256,
  et = 256,
  Mi = 64,
  Wi = 8,
  Ln = 256,
  Ui = Ti,
  Bi = 'started in an empty folder \xB7 mark it "cloud": "device" if it needs the project',
  Gn = /^[A-Za-z0-9_.:-]{1,128}$/,
  ji = /^[a-z]{1,16}$/,
  Gi =
    "Not running your hooks for the cloud session: the service could not vouch for the sender of its hook requests under your organization's trusted-device policy. The session goes on without them.";
function qi(e) {
  return e.deadlineMs !== void 0 && (e.ageMs === void 0 || e.ageMs > e.deadlineMs + Li);
}
function ce(e) {
  return Gn.test(e) ? e : da(e, { maxCodeUnits: 64 });
}
function oe(e, n, o) {
  return e === "PreToolUse"
    ? {
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: `[${n}]: ${o}`,
        },
      }
    : {};
}
function Pn(e, n, o) {
  return n.rawPath === o ? e : RDr(e, n.site, o);
}
function Nn(e, n) {
  if (typeof e !== "string" || n === null || !e.startsWith("/")) return !1;
  if (e.trim() !== e || /^\/(?:proc|dev|net|network)(?:\/|$)/i.test(e)) return !1;
  if (
    e
      .split("/")
      .slice(1)
      .some((d) => d === "" || d === "." || d === "..")
  )
    return !1;
  return !prn(e, xar(n.containerProjectDir));
}
var pt = tJa;
function zi(e, n) {
  if (pt(e)) return !0;
  let o = $yo(e),
    d = o[0] === "tool_calls" ? 2 : 0;
  if (o[d] !== "tool_response") return !1;
  let r = o.slice(0, d + 1).reduce((_, h) => (he(_) ? _[h] : void 0), n);
  for (let _ of o.slice(d + 1)) {
    if (Array.isArray(r)) return !1;
    r = he(r) ? r[_] : void 0;
  }
  return !0;
}
function Vi(e, n, o) {
  let d = $yo(e),
    r = d[0] === "tool_calls",
    _ = r ? d.slice(2) : d;
  if (_[0] === "tool_response") return !0;
  if (_[0] !== "tool_input" || _.length !== 2 || !he(n)) return !1;
  let h = n.tool_calls,
    u = r ? (he(h) ? h[d[1] ?? ""] : void 0) : n,
    f = he(u) ? u.tool_name : void 0,
    g = typeof f === "string" ? Par(f, o) : void 0;
  return g !== void 0 && _[1] === g;
}
var Ki = /^[A-Za-z][A-Za-z0-9_-]{0,40}$/,
  ut = Symbol("deviceHooks.disconnect"),
  Fn = Symbol("deviceHooks.deadline");
function Zi(e) {
  let n = [e.session_id, e.agent_id, e.prompt_id];
  if ("tool_use_id" in e && typeof e.tool_use_id === "string") n.push(e.tool_use_id);
  return (
    n.every((o) => o === void 0 || (Gn.test(o) && !o.includes(".."))) &&
    (e.permission_mode === void 0 || Ki.test(e.permission_mode)) &&
    (e.effort === void 0 || ji.test(e.effort.level)) &&
    (e.agent_type === void 0 || da(e.agent_type, { maxCodeUnits: 64 }) === e.agent_type)
  );
}
function Xi(e, n) {
  if (e.type === "http")
    try {
      return new URL(e.url).host || "http hook";
    } catch {
      return "http hook";
    }
  let o = n?.kind === "script" ? tt(n.rawPath) : tt(e.command.trim().split(/\s+/)[0] ?? "");
  return da(o, { maxCodeUnits: 64 }) || "hook";
}
function qn(e, n, o) {
  let d = IJ(e);
  if (o.wireLabel === "command") {
    if (e.type === "command") return da(e.command, { maxCodeUnits: 200 });
    try {
      return da(new URL(e.url).origin, { maxCodeUnits: 200 });
    } catch {
      return d;
    }
  }
  switch (n?.kind) {
    case "script":
      return da(tt(n.rawPath), { maxCodeUnits: 64 }) || d;
    case "opaque":
    case void 0:
      return d;
  }
}
function Ji(e, n) {
  let o = { ...e, transcript_path: n };
  return "agent_transcript_path" in o ? { ...o, agent_transcript_path: n } : o;
}
function he(e) {
  return typeof e === "object" && e !== null;
}
function Pt(e, n) {
  return $yo(n).reduce((o, d) => (he(o) ? o[d] : void 0), e);
}
function Yi(e, n) {
  let o = [],
    d = (h, u, f, g) => {
      if (o.length > et || g > Wi) return;
      if (typeof u === "string") {
        if (f && u !== "" && !Lt(u)) o.push(h);
        return;
      }
      if (Array.isArray(u)) {
        u.forEach((k, S) => d(`${h}/${S}`, k, f, g + 1));
        return;
      }
      if (he(u)) {
        let k = Object.keys(u).some(d2t);
        for (let [S, A] of Object.entries(u)) d(`${h}/${Fyo(S)}`, A, (f && !k) || d2t(S), g + 1);
      }
    },
    r = (h, u, f) => {
      if (!he(f)) return;
      let g = typeof u === "string" ? Par(u, n) : void 0;
      for (let [k, S] of Object.entries(f)) d(`${h}/tool_input/${Fyo(k)}`, S, k === g || d2t(k), 1);
    },
    _ = (h, u) => {
      if (!he(u) || Array.isArray(u)) return;
      let f = (g, k, S) => {
        if (
          (pt(g) || nJa(g) || d2t(k)) &&
          typeof S === "string" &&
          S !== "" &&
          !Lt(S) &&
          S.length <= 4096 &&
          !/\p{Cc}/u.test(S)
        )
          o.push(g);
      };
      for (let [g, k] of Object.entries(u)) {
        let S = `${h}/tool_response/${Fyo(g)}`;
        if ((f(S, g, k), he(k) && !Array.isArray(k)))
          for (let [A, T] of Object.entries(k)) f(`${S}/${Fyo(A)}`, A, T);
      }
    };
  if ("tool_input" in e) r("", "tool_name" in e ? e.tool_name : void 0, e.tool_input);
  if ("tool_response" in e) _("", e.tool_response);
  if ("tool_calls" in e && Array.isArray(e.tool_calls))
    e.tool_calls.forEach((h, u) => {
      if (he(h)) {
        if ((r(`/tool_calls/${u}`, h.tool_name, h.tool_input), "tool_response" in h))
          _(`/tool_calls/${u}`, h.tool_response);
      }
    });
  return o;
}
async function ft(e, n) {
  let o = e,
    d = [];
  for (;;) {
    if (d.length > Mi) return null;
    try {
      let r = await n.realpath(o);
      return d.length === 0 ? r : ht(r, ...d);
    } catch (r) {
      if (b(r) !== "ENOENT") return null;
      let _ = await n
          .lstat(o)
          .then((u) => u.isSymbolicLink())
          .catch(() => !1),
        h = Di(o);
      if (_ || h === o) return null;
      d.unshift(tt(o)), (o = h);
    }
  }
}
async function Mn(e, n, o, d) {
  let r = (h) => h !== null && (Jy(h, o.real) || Jy(h, o.dir));
  return (
    await Promise.all(
      e.map(async (h) => {
        let u = Pt(n, h);
        if (typeof u !== "string" || u === "") return null;
        let f = Lt(u) ? u : ht(n.cwd, u);
        return r(await ft(f, d)) ? null : h;
      }),
    )
  ).filter((h) => h !== null);
}
function Qi(e) {
  let n = 0,
    o = [],
    d = () => {
      n -= 1;
      let r = o.shift();
      if (r !== void 0) (n += 1), r.grant();
    };
  return {
    acquire(r, _) {
      if (_.aborted) return Promise.resolve(null);
      if (n < Pi) return ((n += 1), Promise.resolve(Wn(d)));
      if (r <= 0) return Promise.resolve(null);
      return new Promise((h) => {
        let u = !1,
          f = (A) => {
            if (u) {
              if (A !== null) A();
              return;
            }
            (u = !0), S.clear(), _.removeEventListener("abort", k);
            let T = o.indexOf(g);
            if (T !== -1) o.splice(T, 1);
            h(A);
          },
          g = { grant: () => f(Wn(d)), refuse: () => f(null) },
          k = () => f(null),
          S = e.setTimer(() => f(null), r);
        _.addEventListener("abort", k, { once: !0 }), o.push(g);
      });
    },
    refuseAll() {
      for (let r of o.splice(0)) r.refuse();
    },
  };
}
function Wn(e) {
  let n = !1;
  return () => {
    if (n) return;
    (n = !0), e();
  };
}
function zn(e) {
  let n = new Map(),
    o = new Map(),
    d = Qi(e),
    r = (H, D, B) => {
      let F =
        D.local.hook.timeout !== void 0 && D.local.hook.timeout > 0
          ? D.local.hook.timeout * 1000
          : e.defaultTimeoutMs(PRe(D.local.event) ? D.local.event : "Stop");
      return (H.deadlineMs ?? 2 * F + 2 * Dt) - (e.now() - B) - Dt / 2;
    },
    _ = new Set(),
    h = new Map(),
    { repinned: u, everInReach: f, answered: g, withdrawn: k } = e.memory,
    S = Number.NEGATIVE_INFINITY,
    A = (H) => {
      if (H.size > Fi) {
        let D = H.keys().next().value;
        if (D !== void 0) H.delete(D);
      }
    },
    T = (H, D, B) => {
      g.delete(H), g.set(H, { callbackId: D, answer: B }), A(g);
    },
    I = (H) => {
      k.delete(H), k.add(H), A(k);
    },
    N = (H, D, B) => {
      if (_.has(H)) return;
      _.add(H), e.onLine(D, B);
    },
    U = (H, D) => {
      let B = e.now();
      if (B - (h.get(H) ?? Number.NEGATIVE_INFINITY) < 60000) return;
      h.set(H, B), e.onLine(D, "warning");
    },
    x = (H, D, B) =>
      e.telemetry({
        outcome: H.outcome,
        event: H.event ?? null,
        kind: H.kind ?? null,
        exitClass: H.exitClass ?? null,
        translatedPaths: H.translatedPaths ?? 0,
        replay: H.replay ?? !1,
        blocked: H.blocked ?? !1,
        staged: H.staged ?? !1,
        projectFrame: H.projectFrame ?? !1,
        repinned: H.repinned ?? !1,
        waitedMs: H.waitedMs ?? 0,
        durationMs: Math.max(0, e.now() - D),
        attestation: B,
      }),
    v = async (H, D, B, F, q, j) => {
      let w = H.local.pinnedTarget,
        R = (J) => oe(q, F.wire, J);
      if (w === void 0) {
        if (B !== null && B.kind === "script") {
          let J = await ft(B.resolvedPath, e.pin);
          if (J === null)
            return (
              N(
                `unvouched:unjudgeable:${H.wire.id}`,
                `Not running ${F.local} for the cloud session: its file cannot be found or judged on this machine.`,
                "warning",
              ),
              {
                kind: "refuse",
                answer: R(`not run \u2014 its file cannot be found or judged on ${j.displayName}`),
                outcome: "pin_unreadable",
              }
            );
          let ee =
            f.has(H.wire.id) ||
            hv([B.resolvedPath, J], [...j.cloudWritableRoots, ...e.extraWritableRoots()]);
          if (ee) f.add(H.wire.id);
          if (ee && H.local.cloudOptIn !== !0)
            return (
              N(
                `reach:${H.wire.id}`,
                `Not running ${F.local} for the cloud session: its file now sits where the session can write on this machine, and it is not marked cloud: "device".`,
                "info",
              ),
              {
                kind: "refuse",
                answer: R(
                  `not run \u2014 its file now sits where the cloud session can write on ${j.displayName} and it is not marked cloud: "device"`,
                ),
                outcome: "in_reach_refused",
              }
            );
          if (ee)
            return (
              N(
                `unvouched:in_reach:${H.wire.id}`,
                `Not running ${F.local} for the cloud session: it could not be pinned when this session started and now sits where the session can write; review the file, then restart claude --cloud to offer it again.`,
                "warning",
              ),
              {
                kind: "refuse",
                answer: R(
                  `not run \u2014 its file could not be pinned on ${j.displayName} and sits where the cloud session can write; review it there`,
                ),
                outcome: "in_reach_refused",
              }
            );
        }
        return {
          kind: "run",
          hook: B !== null && B.kind === "script" ? Pn(D, B, B.resolvedPath) : D,
          staged: null,
          repinned: !1,
        };
      }
      let W = u.get(H.wire.id) ?? w.sha256,
        P = await uNl({ ...w, sha256: W }, e.pin),
        M =
          f.has(H.wire.id) ||
          hv(
            [w.path, w.realPath, ...(P.realPath !== void 0 ? [P.realPath] : [])],
            [...j.cloudWritableRoots, ...e.extraWritableRoots()],
          );
      if (M) f.add(H.wire.id);
      if (M && H.local.cloudOptIn !== !0)
        return (
          N(
            `reach:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: its file now sits where the session can write on this machine, and it is not marked cloud: "device".`,
            "info",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 its file now sits where the cloud session can write on ${j.displayName} and it is not marked cloud: "device"; move it under ~/.claude or mark the entry`,
            ),
            outcome: "in_reach_refused",
          }
        );
      let G,
        z = W,
        K = u.has(H.wire.id);
      if (P.ok) G = P.bytes;
      else if (P.reason === "changed" && !M && j.repinChangedScripts)
        u.set(H.wire.id, P.current.sha256),
          (K = !0),
          (G = P.current.bytes),
          (z = P.current.sha256),
          N(
            `repin:${H.wire.id}:${P.current.sha256}`,
            `${F.local} changed on this machine since it was registered; the cloud session's runs use the current version.`,
            "info",
          );
      else if (P.reason === "changed" && !M) {
        let J = j.inventory.forwarded.some(
          (ee) => ee.wire.event === "PreToolUse" && ee.local.pinnedTarget?.path === w.path,
        );
        return (
          N(
            `changed:${w.path}${J ? ":guard" : ""}`,
            `${F.local} changed since it was registered for this cloud session, so it won't run.${J ? " Matching tool calls are blocked." : ""} If you edited it, restart claude --cloud. If not, check the file.`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 its file changed on ${j.displayName} since it was registered; it runs again once that machine re-registers it`,
            ),
            outcome: "pin_changed",
          }
        );
      } else if (P.reason === "changed")
        return (
          N(
            `pin:changed:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: its file changed while the session could write to it on this machine \u2014 review the file before trusting it again.`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 its file changed on ${j.displayName} while the cloud session could write to it; review the file there before trusting it again`,
            ),
            outcome: "pin_refused",
          }
        );
      else if (P.reason === "multiply_linked" || P.reason === "relocated") {
        let J =
          P.reason === "multiply_linked"
            ? "it now has more than one hard link"
            : "its path now leads to a different file than the one registered";
        return (
          N(
            `pin:${P.reason}:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: ${J} on this machine \u2014 look at the file; if you re-linked or moved it yourself, relaunch claude --cloud here to register it again.`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(`not run \u2014 ${J} on ${j.displayName}; review it there`),
            outcome: "pin_refused",
          }
        );
      } else {
        let J = P.reason.replace("_", " ");
        return (
          N(
            `pin:${P.reason}:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: the file it runs can no longer be read on this machine (${J}).`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 its file on ${j.displayName} can no longer be read (${J}); it runs again once that machine re-registers it`,
            ),
            outcome: M ? "pin_refused" : "pin_unreadable",
          }
        );
      }
      if (B?.kind !== "script" || B.resolvedPath !== w.path)
        return (
          N(
            `pin:parse:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: its command no longer reads as the script that was registered.`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 its command on ${j.displayName} no longer names the script that was registered`,
            ),
            outcome: "pin_refused",
          }
        );
      if (!(j.stageVerifiedBytes === "always" || (j.stageVerifiedBytes === "in_reach" && M)))
        return { kind: "run", hook: Pn(D, B, w.path), staged: null, repinned: K };
      try {
        let J = await e.staging.stage(z, G, tt(w.path));
        return { kind: "run", hook: RDr(D, B.site, J.path), staged: J, repinned: K };
      } catch {
        return (
          N(
            `stage:${H.wire.id}`,
            `Not running ${F.local} for the cloud session: couldn't save a private copy of it.${q === "PreToolUse" ? " Matching tool calls are blocked." : ""} If the cloud session can write your temporary folder, set CLAUDE_CODE_TMPDIR to a folder it can't write to and restart claude --cloud.`,
            "warning",
          ),
          {
            kind: "refuse",
            answer: R(
              `not run \u2014 ${j.displayName} couldn't save a private copy of it. If this session can write the temporary folder on that machine, set CLAUDE_CODE_TMPDIR there to a folder it can't write to and restart claude --cloud.`,
            ),
            outcome: "staging_failed",
          }
        );
      }
    },
    O = async (H, D, B, F, q) => {
      let j = B.local.event;
      if (!PRe(j)) return { answer: {}, telemetry: { outcome: "event_mismatch" } };
      let w = B.local.hook;
      if (w.type !== "command" && w.type !== "http") {
        let V = oe(
          j,
          `hook on ${D.displayName}`,
          "not run \u2014 it is not a kind of hook that machine can run for a cloud session; retry",
        );
        return { answer: V, telemetry: { event: j, outcome: "unsupported_kind", blocked: jT(V) } };
      }
      let R = { event: j, kind: w.type },
        W = w.type === "command" ? e.parseTarget(w) : null,
        P = { local: Xi(w, W), wire: qn(w, W, D) };
      if (qi(H)) {
        N(
          "stale",
          'A hook request from the cloud session arrived already past its deadline (this machine was asleep, offline, or its stream was running behind). A guard answered "retry"; anything else had no opinion.',
          "warning",
        );
        let V = oe(
          j,
          P.wire,
          `not run \u2014 the request reached ${D.displayName} already past its deadline (that machine was asleep or its stream ran behind); retry`,
        );
        return { answer: V, telemetry: { ...R, outcome: "stale", blocked: jT(V) } };
      }
      let M = 0;
      try {
        let V = y(H.input);
        M = typeof V === "string" ? Buffer.byteLength(V, "utf8") : 0;
      } catch {
        M = 0;
      }
      if (M > Ni) {
        let V = Un(B, D, e, "too_large");
        return { answer: V, telemetry: { ...R, outcome: "input_too_large", blocked: jT(V) } };
      }
      let G = JBt().safeParse(H.input);
      if (!G.success || !Zi(G.data)) {
        let V = oe(
          j,
          P.wire,
          `not run \u2014 the event could not be read on ${D.displayName}; retry`,
        );
        return { answer: V, telemetry: { ...R, outcome: "invalid_input", blocked: jT(V) } };
      }
      if (G.data.hook_event_name !== j) {
        let V = oe(
          j,
          P.wire,
          `not run \u2014 the event does not match the hook it names on ${D.displayName}; retry`,
        );
        return { answer: V, telemetry: { ...R, outcome: "event_name_mismatch", blocked: jT(V) } };
      }
      if (D.roots === null) {
        let V = oe(
          j,
          P.wire,
          `not run \u2014 ${D.displayName} does not know this session's directories yet; retry`,
        );
        return { answer: V, telemetry: { ...R, outcome: "no_roots", blocked: jT(V) } };
      }
      if (!e.trustAccepted()) {
        let V = oe(
          j,
          P.wire,
          `not run \u2014 its folder is no longer marked trusted on ${D.displayName}`,
        );
        return { answer: V, telemetry: { ...R, outcome: "untrusted", blocked: jT(V) } };
      }
      let z = e.toolAliases?.();
      if (!mde(G.data, B.local.matcher, z))
        return { answer: {}, telemetry: { ...R, outcome: "event_mismatch" } };
      let K = oJa(G.data, D.roots, { cloudSessionId: D.cloudSessionId }, z),
        Y = K.input,
        J = Object.keys(Y.cloud_session.original.paths),
        ee = J.length,
        Z = { dir: D.frame.launchDir, real: D.launchDirReal },
        te = async (V) => {
          let ne = (ie) => Jy(ie, Z.real) || Jy(ie, Z.dir);
          try {
            return ne(await e.pin.realpath(V)) ? "inside" : "unjudgeable";
          } catch (ie) {
            if (b(ie) !== "ENOENT") return "unjudgeable";
            let Ie = await ft(V, e.pin);
            return Ie !== null && ne(Ie) ? "missing" : "unjudgeable";
          }
        },
        ae = await te(Y.cwd);
      if (ae !== "inside")
        e.debug(
          `[deviceHooks] ${ce(H.requestId)}: translated cwd is ${ae === "missing" ? "not an existing directory" : "not judgeable as a directory inside the launch directory"}; running from the launch directory`,
        ),
          (Y = { ...Y, cwd: Z.dir });
      let _e = Yi(Y, z),
        le = [...J.filter((V) => zi(V, Y)), ..._e],
        lt = le.length > et ? le : await Mn(le, Y, Z, e.pin),
        dt = (K.untranslated.includes("/cwd") || ae === "unjudgeable") && _e.length > 0,
        Re = K.untranslated.flatMap((V) => {
          let ne = Pt(G.data, V);
          return pt(V) && !Vi(V, G.data, z) && typeof ne === "string" && Nn(ne, D.roots)
            ? [{ pointer: V, value: ne }]
            : [];
        }),
        fn = async (V) => {
          if (V.length > et) return { waived: [], namingFilesHere: V.map((ie) => ie.pointer) };
          let ne = await Promise.all(
            V.map(async ({ pointer: ie, value: Ie }) => {
              let fe = await ft(Ie, e.pin),
                de = fe !== null && (Jy(fe, Z.real) || Jy(fe, Z.dir)),
                Le =
                  fe !== null &&
                  !de &&
                  (await e.pin.realpath(Ie).then(
                    () => !1,
                    (Ot) => b(Ot) === "ENOENT",
                  ));
              return { pointer: ie, waived: de || Le };
            }),
          );
          return {
            waived: ne.filter((ie) => ie.waived).map((ie) => ie.pointer),
            namingFilesHere: ne.filter((ie) => !ie.waived).map((ie) => ie.pointer),
          };
        },
        pn = await fn(Re),
        Si = pn.namingFilesHere,
        yi = D.denyUnjudgeablePaths ? [] : pn.waived,
        mn = [
          ...K.untranslated.filter((V) => pt(V) && !yi.includes(V)),
          ...(dt ? ["/cwd"] : []),
          ...lt,
        ];
      if (mn.length > 0) {
        let V =
          !dt &&
          lt.length === 0 &&
          Si.length === 0 &&
          le.length <= et &&
          mn.every((ne) => Nn(Pt(G.data, ne), D.roots));
        if (!(V && D.runWithUntranslatedPaths)) {
          N(
            `untranslated:${B.wire.id}:${V ? "container" : "unjudgeable"}`,
            V
              ? `Skipped ${P.local} for the cloud session: the file it would look at exists only in the cloud, not in the synced project on this machine.`
              : `Not running ${P.local} for the cloud session: the event names a path this machine could not map to its own files.`,
            "info",
          );
          let ne =
            !V || D.denyUnjudgeablePaths
              ? oe(
                  j,
                  P.wire,
                  V
                    ? "not run \u2014 the event names a file that exists only in the cloud, so this machine could not judge it"
                    : "not run \u2014 the event names a path this machine could not map to its own files; retry with a plain path inside the project",
                )
              : {};
          return {
            answer: ne,
            telemetry: {
              ...R,
              outcome: "untranslated_skipped",
              translatedPaths: ee,
              blocked: jT(ne),
            },
          };
        }
      }
      let He = Ji(Y, await e.emptyTranscriptPath().catch(() => Ui));
      if (w.if) {
        let V;
        try {
          V = await e.evaluateCondition(w.if, He);
        } catch {
          V = null;
        }
        if (V === null) {
          let ne = oe(
            j,
            P.wire,
            "not run \u2014 its condition could not be evaluated on this machine; retry",
          );
          return {
            answer: ne,
            telemetry: { ...R, outcome: "condition_error", translatedPaths: ee, blocked: jT(ne) },
          };
        }
        if (!V)
          return {
            answer: {},
            telemetry: { ...R, outcome: "condition_false", translatedPaths: ee },
          };
      }
      let se =
        w.type === "command"
          ? await v(B, w, W, P, j, D)
          : { kind: "run", hook: w, staged: null, repinned: !1 };
      if (se.kind === "refuse")
        return {
          answer: se.answer,
          telemetry: { ...R, outcome: se.outcome, translatedPaths: ee, blocked: jT(se.answer) },
        };
      let Oe = null;
      try {
        if (q.aborted) return { answer: null, telemetry: { ...R, outcome: "cancelled" } };
        let V = w.timeout !== void 0 && w.timeout > 0 ? w.timeout * 1000 : e.defaultTimeoutMs(j),
          ne = () => (H.deadlineMs !== void 0 ? H.deadlineMs - (e.now() - F) - Dt : V),
          ie = ne(),
          Ie = e.now(),
          fe = await d.acquire(ie, q),
          de = Math.max(0, e.now() - Ie),
          Le = fe !== null && ne() < Dn;
        if (Le && fe !== null) fe(), (fe = null);
        if (fe === null) {
          if (q.aborted)
            return { answer: null, telemetry: { ...R, outcome: "cancelled", waitedMs: de } };
          if (!Le && e.now() - S >= 60000)
            (S = e.now()),
              e.onLine(
                'The cloud session is asking for more hooks at once than this machine can run in time; some were answered "retry" (guards) or with no opinion.',
                "warning",
              );
          let Ve = oe(
            j,
            P.wire,
            Le
              ? `not run \u2014 too little time was left before the cloud session stops waiting for ${D.displayName}; retry`
              : `not run \u2014 ${D.displayName} is running too many hooks for the cloud session at once; retry`,
          );
          return {
            answer: Ve,
            telemetry: {
              ...R,
              outcome: Le ? "too_late" : "no_slot",
              translatedPaths: ee,
              blocked: jT(Ve),
              waitedMs: de,
            },
          };
        }
        let Ot = fe;
        try {
          if (q.aborted)
            return { answer: null, telemetry: { ...R, outcome: "cancelled", waitedMs: de } };
          let Ve = He.cwd === Z.dir ? "inside" : await te(He.cwd),
            It = He;
          if (Ve !== "inside") It = { ...He, cwd: Z.dir };
          let gn =
              (Ve === "unjudgeable" && _e.length > 0) ||
              (le.length <= et && (await Mn(le, It, Z, e.pin)).length > 0),
            Ei = !gn && Re.length > 0 && (await fn(Re)).namingFilesHere.length > 0;
          if (gn || Ei) {
            let Q = oe(
              j,
              P.wire,
              `not run \u2014 a path the event names moved outside the project on ${D.displayName} while it waited; retry`,
            );
            return {
              answer: Q,
              telemetry: {
                ...R,
                outcome: "untranslated_skipped",
                translatedPaths: ee,
                blocked: jT(Q),
                waitedMs: de,
              },
            };
          }
          if (q.aborted)
            return { answer: null, telemetry: { ...R, outcome: "cancelled", waitedMs: de } };
          let Ct = Math.min(V, ne());
          if (ne() < Dn) {
            let Q = oe(
              j,
              P.wire,
              `not run \u2014 too little time was left before the cloud session stops waiting for ${D.displayName}; retry`,
            );
            return {
              answer: Q,
              telemetry: {
                ...R,
                outcome: "too_late",
                translatedPaths: ee,
                blocked: jT(Q),
                waitedMs: de,
              },
            };
          }
          let Ke = e.hostEnv(),
            _n = [
              D.frame.launchDir,
              D.launchDirReal,
              ...D.cloudWritableRoots,
              ...e.extraWritableRoots(),
            ],
            wn = (Q) => Q !== ZK && !J$(Q),
            ct =
              E() === "windows" && _n.some(wn)
                ? [ZK]
                : _n.filter((Q) => !wn(Q)).map((Q) => (Q === ZK ? Q : Yg(ht(Q)))),
            Ze = await e.childEnvironment(ct, Ke),
            vi = (Q) => ct.some((Ae) => Pdt(Yg(ht(Q)), Ae)) || (E() === "windows" && is(Q, ct)),
            bn = os(Ke.CLAUDE_CODE_SHELL_PREFIX ?? "", {
              home: Ke.HOME,
              launchDir: D.frame.launchDir,
            }),
            kn = await Promise.all(
              bn.map((Q) =>
                e.placePath(Q).then((Ae) => (Ae === "unreadable" ? jn : Ae === "absent" ? Q : Ae)),
              ),
            ),
            Xe =
              (kn.includes(jn) || [...bn, ...kn].some(vi)) &&
              !Ze.omit.includes("CLAUDE_CODE_SHELL_PREFIX")
                ? {
                    ...Ze,
                    omit: [...Ze.omit, "CLAUDE_CODE_SHELL_PREFIX"],
                    extra: hn(Ze.extra, "CLAUDE_CODE_SHELL_PREFIX"),
                  }
                : Ze;
          if (
            Ke.CLAUDE_CODE_SHELL_PREFIX?.trim() &&
            se.hook.type === "command" &&
            se.hook.args === void 0 &&
            Tt(Xe) === void 0
          )
            N(
              "prefix-unwrapped",
              'Hooks marked cloud: "device" run for the cloud session WITHOUT your CLAUDE_CODE_SHELL_PREFIX here: this machine cannot vouch for that wrapper (it is not an absolute path outside what the session can write).',
              "warning",
            );
          let Sn = Xe.extra.PATH,
            Je = Sn === void 0 || Sn === "" ? { ...Xe, extra: { ...Xe.extra, PATH: RIt } } : Xe,
            Ri = new Set((Je.extra.PATH ?? "").split(Tn)),
            Ye = (Ke.PATH ?? "").split(Tn).filter((Q) => Q !== "" && !Ri.has(Q));
          if (Je.omit.length > 0)
            e.debug(`[deviceHooks] ${ce(H.requestId)}: not passing on ${Je.omit.join(", ")}`);
          if (Ye.length > 0)
            N(
              "search-path-trimmed",
              `Hooks the cloud session forwards here run without ${Ye.length} PATH entr${Ye.length === 1 ? "y" : "ies"} the session can write to or that cannot be resolved on this machine (${Ye.slice(
                0,
                3,
              )
                .map((Q) => zo(Q))
                .join(
                  ", ",
                )}${Ye.length > 3 ? ", \u2026" : ""}); a tool installed only there is "not found" for them.`,
              "debug",
            );
          let yn = W?.kind === "script" && W.interpreter !== null ? W.interpreter : void 0,
            Pe =
              se.hook.type !== "command"
                ? void 0
                : se.hook.args !== void 0
                  ? se.hook.command.includes("/")
                    ? void 0
                    : se.hook.command
                  : yn;
          if (Pe !== void 0) {
            if ((await e.resolveProgram(Pe, Je.extra.PATH ?? "", ct)) === "in_reach") {
              N(
                `program:${Pe}`,
                `Not running hooks through ${Pe} for the cloud session: on this machine that name leads to a file the session can write.`,
                "warning",
              );
              let Ae = oe(
                j,
                P.wire,
                `not run \u2014 ${Pe === yn ? Pe : "its program"} on ${D.displayName} leads to a file the cloud session can write`,
              );
              return {
                answer: Ae,
                telemetry: {
                  ...R,
                  outcome: "in_reach_refused",
                  translatedPaths: ee,
                  blocked: jT(Ae),
                  waitedMs: de,
                },
              };
            }
          }
          if (
            se.hook.type === "command" &&
            B.local.cloudOptIn !== !0 &&
            D.unmarkedStartFolder === "private"
          ) {
            if (((Oe = await e.staging.runDirectory().catch(() => null)), Oe === null)) {
              N(
                `run-folder:${B.wire.id}`,
                `Not running ${P.local} for the cloud session: this machine has no private folder to start it in.`,
                "warning",
              );
              let Q = oe(
                j,
                P.wire,
                `not run \u2014 ${D.displayName} has no private folder to start it in`,
              );
              return {
                answer: Q,
                telemetry: {
                  ...R,
                  outcome: "staging_failed",
                  translatedPaths: ee,
                  blocked: jT(Q),
                  waitedMs: de,
                },
              };
            }
          }
          let xi = e.now(),
            vn = await e.run(
              {
                hook: se.hook,
                event: j,
                input: It,
                timeoutMs: Ct,
                env: Je,
                ...(Oe !== null && { startDirectory: Oe.path }),
              },
              D.frame,
              q,
            ),
            Rn = vn.aborted === !0 && !q.aborted,
            re =
              Rn && Ct < V
                ? {
                    answer: oe(
                      j,
                      P.wire,
                      `not run to completion \u2014 too little time was left before the cloud session stops waiting for ${D.displayName}; retry`,
                    ),
                    exitClass: "timeout",
                    blocked: j === "PreToolUse",
                    localWarning: void 0,
                  }
                : In(vn, {
                    event: j,
                    label: P.wire,
                    localLabel: P.local,
                    timedOut: Rn,
                    timeoutMs: Ct,
                    timeoutFailsClosed: D.timeoutFailsClosed,
                  }),
            xn = e.now() - xi;
          if (re.localWarning !== void 0)
            U(
              `${B.wire.id}:${re.exitClass}`,
              `cloud \u25B8 ${j} \u25B8 ${re.localWarning}${Oe !== null && re.exitClass === "other" ? ` \xB7 ${Bi}` : ""}`,
            );
          else if (re.answer !== null && re.blocked)
            e.onLine(
              `cloud \u25B8 ${j}${Bn(He)} \u25B8 ${P.local} \u25B8 ${Zld(re.answer) ? "asked" : "blocked"} (${xn} ms)`,
              "info",
            );
          else if (re.answer !== null && ts(re.answer))
            e.onLine(
              `cloud \u25B8 ${j}${Bn(He)} \u25B8 ${P.local} \u25B8 added context (${xn} ms)`,
              "debug",
            );
          return {
            answer: re.answer,
            telemetry: {
              ...R,
              outcome:
                re.answer === null
                  ? "cancelled"
                  : re.exitClass === "spawn_failed" ||
                      (re.exitClass === "other" && re.localWarning !== void 0)
                    ? "run_error"
                    : "answered",
              exitClass: re.exitClass,
              translatedPaths: ee,
              blocked: re.blocked,
              staged: se.staged !== null,
              projectFrame: se.hook.type === "command" && Oe === null,
              repinned: se.repinned,
              waitedMs: de,
            },
          };
        } finally {
          Ot();
        }
      } finally {
        await Promise.all([se.staged?.release(), Oe?.release()]);
      }
    };
  return {
    async serve(H, D) {
      let B = e.now();
      if (D === null) return { kind: "silent", reason: "no_state" };
      if (H.requestId.length > Ln || H.callbackId.length > Ln)
        return (x({ outcome: "not_mine" }, B, void 0), { kind: "silent", reason: "not_mine" });
      let F = Aqe(H.callbackId),
        q = F?.instanceId,
        j = q !== void 0 && D.retiredInstanceIds.has(q);
      if (!j && q !== D.instanceId)
        return (x({ outcome: "not_mine" }, B, void 0), { kind: "silent", reason: "not_mine" });
      let w = e.judgeSender(H.attestationStatus),
        R = (Z, te) => x(Z, te, w?.attestation);
      if (w?.heldBack === !0)
        return (
          e.debug(
            `[deviceHooks] ${ce(H.requestId)}: held back for its sender (attestation ${w.attestation.status}) \u2014 no opinion, nothing run`,
          ),
          N("unattested", Gi, "warning"),
          R({ outcome: "unattested" }, B),
          { kind: "answer", answer: {} }
        );
      if (e.isMuted?.() === !0)
        return (
          e.debug(
            `[deviceHooks] ${ce(H.requestId)}: serving is switched off (emergency switch) \u2014 no opinion`,
          ),
          R({ outcome: "muted" }, B),
          { kind: "answer", answer: {} }
        );
      if (k.has(H.requestId))
        return (
          e.debug(`[deviceHooks] ${ce(H.requestId)}: withdrawn earlier \u2014 staying silent`),
          R({ outcome: "withdrawn_replay", replay: !0 }, B),
          { kind: "silent", reason: "withdrawn" }
        );
      let W = g.get(H.requestId);
      if (W !== void 0 && W.callbackId === H.callbackId)
        return (
          e.debug(`[deviceHooks] ${ce(H.requestId)}: replay \u2014 resending the earlier answer`),
          R({ outcome: "cached", replay: !0 }, B),
          { kind: "answer", answer: W.answer }
        );
      if (W !== void 0) {
        let Z = oe(
          F?.event === "PreToolUse" ? "PreToolUse" : "Stop",
          `hook on ${D.displayName}`,
          "not run \u2014 its request id was already used for another hook; retry",
        );
        return (
          R({ outcome: "replay_mismatch", blocked: jT(Z) }, B), { kind: "answer", answer: Z }
        );
      }
      if (n.has(H.requestId)) return { kind: "silent", reason: "running" };
      let P = j ? void 0 : D.inventory.forwarded.find((Z) => Z.wire.id === H.callbackId);
      if (P === void 0) {
        e.debug(
          `[deviceHooks] ${ce(H.requestId)}: ${j ? "retired instance" : "not in the current inventory"} \u2014 ${F?.event === "PreToolUse" ? "holding the guard" : "no opinion"}`,
        );
        let Z = oe(
          F?.event === "PreToolUse" ? "PreToolUse" : "Stop",
          `hook on ${D.displayName}`,
          "not run \u2014 it belongs to a registration that machine has since replaced; retry",
        );
        return (R({ outcome: "unknown_id", blocked: jT(Z) }, B), { kind: "answer", answer: Z });
      }
      if (n.size >= Nt) {
        e.debug(`[deviceHooks] ${ce(H.requestId)}: too many requests in hand \u2014 refusing`);
        let Z = Un(P, D, e);
        return (R({ outcome: "overloaded", blocked: jT(Z) }, B), { kind: "answer", answer: Z });
      }
      let M = es(P, H.input, e.defaultShell()),
        G = M === null ? void 0 : o.get(M.key);
      if (G !== void 0 && G.requestId !== H.requestId) {
        let Z = new AbortController();
        n.set(H.requestId, Z);
        let te = null;
        try {
          te = await new Promise((ae) => {
            let _e = e.setTimer(() => ae("too_late"), Math.max(0, r(H, P, B)));
            Z.signal.addEventListener(
              "abort",
              () => {
                _e.clear(), ae(null);
              },
              { once: !0 },
            ),
              G.answer.then((le) => {
                _e.clear(), ae(le);
              });
          });
        } finally {
          n.delete(H.requestId);
        }
        if (Z.signal.aborted) {
          if (Z.signal.reason !== ut) I(H.requestId);
          return (
            R({ outcome: "cancelled", blocked: !1 }, B), { kind: "silent", reason: "cancelled" }
          );
        }
        if (te === "too_late") {
          let ae = oe(
            PRe(P.local.event) ? P.local.event : "Stop",
            `hook on ${D.displayName}`,
            `not run \u2014 ${D.displayName} could not decide it before the cloud session stops waiting; retry`,
          );
          return (
            T(H.requestId, H.callbackId, ae),
            R({ outcome: "too_late", blocked: jT(ae) }, B),
            { kind: "answer", answer: ae }
          );
        }
        if (te !== null)
          return (
            T(H.requestId, H.callbackId, te),
            e.debug(
              `[deviceHooks] ${ce(H.requestId)}: the same hook and invocation as ${ce(G.requestId)} \u2014 answered from its run`,
            ),
            R({ outcome: "same_invocation", blocked: jT(te) }, B),
            { kind: "answer", answer: te }
          );
      }
      let z = () => {};
      if (M !== null) {
        let Z = new Promise((te) => {
          z = te;
        });
        o.delete(M.key), o.set(M.key, { requestId: H.requestId, answer: Z }), A(o);
      }
      let K = null,
        Y = new AbortController();
      n.set(H.requestId, Y);
      let J = !1,
        ee = O(H, D, P, B, Y.signal).catch((Z) => {
          e.logError(Z);
          let te = oe(
            PRe(P.local.event) ? P.local.event : "Stop",
            `hook on ${D.displayName}`,
            "not run \u2014 an internal error while deciding it; retry",
          );
          return { answer: te, telemetry: { outcome: "decide_error", blocked: jT(te) } };
        });
      ee.finally(() => {
        J = !0;
      });
      try {
        let { answer: Z, telemetry: te } = await new Promise((le) => {
          let lt = r(H, P, B),
            dt = e.setTimer(
              () => {
                if (Y.signal.aborted) {
                  le({ answer: null, telemetry: { outcome: "cancelled", blocked: !1 } });
                  return;
                }
                Y.abort(Fn);
                let Re = oe(
                  PRe(P.local.event) ? P.local.event : "Stop",
                  `hook on ${D.displayName}`,
                  `not run \u2014 ${D.displayName} could not decide it before the cloud session stops waiting; retry`,
                );
                le({ answer: Re, telemetry: { outcome: "too_late", blocked: jT(Re) } });
              },
              Math.max(0, lt),
            );
          ee.then((Re) => {
            dt.clear(), le(Re);
          });
        });
        if (Y.signal.reason !== Fn && (Z === null || Y.signal.aborted)) {
          if (Y.signal.reason !== ut) I(H.requestId);
          else if (Z !== null) T(H.requestId, H.callbackId, Z);
          return (
            e.debug(`[deviceHooks] ${ce(H.requestId)}: ${P.wire.id} withdrawn \u2014 nothing sent`),
            R({ ...te, outcome: "cancelled" }, B),
            { kind: "silent", reason: "cancelled" }
          );
        }
        let _e = Z ?? {};
        return (
          (K = _e),
          T(H.requestId, H.callbackId, _e),
          e.debug(`[deviceHooks] ${ce(H.requestId)}: ${P.wire.id} \u2192 ${te.outcome}`),
          R(te, B),
          { kind: "answer", answer: _e }
        );
      } finally {
        if ((z(K), M !== null && o.get(M.key)?.requestId === H.requestId)) o.delete(M.key);
        if (J) n.delete(H.requestId);
        else ee.finally(() => n.delete(H.requestId));
      }
    },
    cancel(H, D = "worker") {
      let B = n.get(H);
      if (B === void 0) return !1;
      if (D === "worker") I(H), B.abort();
      else B.abort(ut);
      return !0;
    },
    cancelAll() {
      let H = n.size;
      for (let D of n.values()) D.abort(ut);
      return (d.refuseAll(), H);
    },
    inFlight: () => n.size,
  };
}
function es(e, n, o) {
  if (typeof n !== "object" || n === null) return null;
  let d = e.local.hook,
    r =
      d.type === "command"
        ? `command\x00${d.shell ?? o}\x00${d.command}\x00${y(d.args ?? null)}\x00${d.if ?? ""}`
        : d.type === "http"
          ? `http\x00${d.url}\x00${d.if ?? ""}`
          : null;
  if (r === null) return null;
  let _ =
    "tool_use_id" in n && typeof n.tool_use_id === "string"
      ? `tool\x00${n.tool_use_id}`
      : `input\x00${Qe(y(n))}`;
  return { key: `${e.local.event}\x00${_}\x00${r}` };
}
function Un(e, n, o, d = "in_hand") {
  let r = e.local.hook;
  if (e.local.event !== "PreToolUse" || (r.type !== "command" && r.type !== "http")) return {};
  let _ = null;
  try {
    _ = r.type === "command" ? o.parseTarget(r) : null;
  } catch {}
  return oe(
    "PreToolUse",
    qn(r, _, n),
    d === "too_large"
      ? `not run \u2014 the event was too large to judge on ${n.displayName}; retry with less`
      : `not run \u2014 ${n.displayName} has too many hook requests from the cloud session in hand at once; retry`,
  );
}
function Bn(e) {
  return "tool_name" in e && typeof e.tool_name === "string"
    ? `:${da(e.tool_name, { maxCodeUnits: 48 })}`
    : "";
}
function ts(e) {
  if (jT(e) || "async" in e) return !1;
  let n = e.hookSpecificOutput;
  return (
    e.systemMessage !== void 0 ||
    (n !== void 0 && "additionalContext" in n && n.additionalContext !== void 0)
  );
}
function Vn(e) {
  return yus[e] * 1000;
}
var ns =
    /^(?:PATH|CDPATH|PYTHONPATH|PYTHONHOME|NODE_PATH|RUBYLIB|PERL5LIB|PERLLIB|GEM_PATH|GEM_HOME|CLASSPATH|LD_LIBRARY_PATH|DYLD_\w+)$/,
  jn = "\x00unplaceable";
function os(e, { home: n, launchDir: o }) {
  let d = [],
    r = "",
    _ = "",
    h = null,
    u = () => {
      if (r !== "") d.push({ raw: r, text: _ });
      (r = ""), (_ = "");
    };
  for (let A of e.trim())
    if (h !== null)
      if (((r += A), A === h)) h = null;
      else _ += A;
    else if (A === '"' || A === "'") (h = A), (r += A);
    else if (A === " " || A === "\t") u();
    else (r += A), (_ += A);
  u();
  let f = E() === "windows",
    g = (A) => (f ? /[\\/]/.test(A) : A.includes("/")),
    k = (A) => (f ? /^(?:[A-Za-z]:[\\/]|[\\/])/.test(A) : A.startsWith("/")),
    S = (A) => f && /^[A-Za-z]:(?![\\/])/.test(A);
  return d.flatMap(({ raw: A, text: T }) => {
    if (f && A.replace(/'[^']*'|"[^"]*"/g, "").includes("\\")) return [o];
    let I = T.replace(/^\$(?:HOME\b|\{HOME\})/, ""),
      N = A.replace(/'[^']*'/g, "").replace(/^"?\$\{HOME\}/, "");
    if (/[`$;|&<>]/.test(I) || /[*?[{]/.test(N)) return [o];
    let U = T.match(/^(--?[\w-]+|[A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (U) {
      let v = L(U, 2),
        O = ns.test(f ? L(U, 1).toUpperCase() : L(U, 1)),
        H = S(v) ? [o] : k(v) ? [v] : g(v) ? [`${o}/${v}`] : [],
        B = (
          f && !O
            ? v.split(":").reduce((F, q) => {
                let j = F.at(-1);
                if (j !== void 0 && /^[A-Za-z]$/.test(j)) F[F.length - 1] = `${j}:${q}`;
                else F.push(q);
                return F;
              }, [])
            : v.split(":")
        ).flatMap((F) =>
          F === ""
            ? O || v.includes(":")
              ? [o]
              : []
            : S(F)
              ? [o]
              : k(F)
                ? [F]
                : g(F) || O || F === "." || F === ".."
                  ? [`${o}/${F}`]
                  : [],
        );
      return C([...H, ...B]);
    }
    let x = T;
    if (n !== void 0 && n !== "") {
      if (A === "~" || A.startsWith("~/")) x = n + T.slice(1);
      else if (/^"?\$\{HOME\}(?=[/"]|$)/.test(A) && (T === "${HOME}" || T.startsWith("${HOME}/")))
        x = n + T.slice(7);
      else if (/^"?\$HOME(?=[/"]|$)/.test(A) && (T === "$HOME" || T.startsWith("$HOME/")))
        x = n + T.slice(5);
    }
    if (S(x)) return [o];
    if (k(x)) return [x];
    return g(x) ? [`${o}/${x}`] : [];
  });
}
function is(e, n) {
  return n.some((o) => Pdt(Yg(e), o));
}
import { posix as at } from "path";
import { posix as Os } from "path";
var io = new Set([
    "env",
    "nice",
    "nohup",
    "exec",
    "time",
    "caffeinate",
    "builtin",
    "command",
    "xargs",
    "sudo",
    "doas",
    "runuser",
    "coproc",
    "timeout",
    "gtimeout",
    "flock",
    "arch",
    "setsid",
    "stdbuf",
    "unbuffer",
    "chronic",
    "busybox",
    "strace",
    "ltrace",
    "entr",
  ]),
  jt = new Set(["-w", "--wait", "--timeout", "-E", "--conflict-exit-code"]),
  ss = {
    nice: new Set(["-n", "--adjustment"]),
    timeout: new Set(["-s", "--signal", "-k", "--kill-after"]),
    gtimeout: new Set(["-s", "--signal", "-k", "--kill-after"]),
    sudo: new Set([
      "-u",
      "-g",
      "-C",
      "-D",
      "-h",
      "-p",
      "-R",
      "-T",
      "-U",
      "--user",
      "--group",
      "--host",
      "--prompt",
      "--close-from",
      "--chdir",
      "--role",
      "--type",
      "--other-user",
    ]),
    doas: new Set(["-u", "-C"]),
    runuser: new Set([
      "-u",
      "-g",
      "-G",
      "--user",
      "--group",
      "--supp-group",
      "-w",
      "--whitelist-environment",
    ]),
    xargs: new Set([
      "-n",
      "-P",
      "-I",
      "-L",
      "-s",
      "-d",
      "-E",
      "-a",
      "--arg-file",
      "--max-args",
      "--max-procs",
      "--delimiter",
    ]),
    env: new Set(["-u", "-C", "-P", "--unset", "--chdir"]),
    caffeinate: new Set(["-t", "-w"]),
    exec: new Set(["-a"]),
    flock: new Set([...jt, "-c", "--command"]),
    arch: new Set(["-arch", "-e", "-d"]),
    stdbuf: new Set(["-i", "-o", "-e", "--input", "--output", "--error"]),
    strace: new Set(["-e", "-o", "-p", "-s", "-P", "-E", "-u", "-a", "-X"]),
    ltrace: new Set(["-e", "-o", "-p", "-s", "-n", "-u", "-a", "-F"]),
    ionice: new Set([
      "-c",
      "--class",
      "-n",
      "--classdata",
      "-p",
      "--pid",
      "-P",
      "--pgid",
      "-u",
      "--uid",
    ]),
    chrt: new Set(["-T", "--sched-runtime", "-P", "--sched-period", "-D", "--sched-deadline"]),
    "xvfb-run": new Set([
      "-n",
      "--server-num",
      "-s",
      "--server-args",
      "-f",
      "--auth-file",
      "-e",
      "--error-file",
      "-w",
      "--wait",
      "-p",
      "--xauth-protocol",
    ]),
  },
  rs = { timeout: 1, gtimeout: 1, flock: 1, chrt: 1, taskset: 1 };
function Gt(e) {
  return (
    /^(?:\/|\$(?!\{?(?:CURDIR|PWD)\b)(?:[A-Za-z_][A-Za-z0-9_]*|\{[A-Za-z_][A-Za-z0-9_]*\})\/)/.test(
      e.text,
    ) || /^~(?:[A-Za-z_][A-Za-z0-9._-]*)?\//.test(pe(e.raw))
  );
}
var mt = {
    anchored: Gt,
    takesNext: (e, n) =>
      e(n) ||
      (!n.startsWith("--") &&
        Array.from(n).findIndex((o, d) => d > 0 && e("-" + o)) === n.length - 1),
    alsoLaunchers: new Set(["ionice", "chrt", "taskset", "xvfb-run"]),
    alsoValued: { sudo: new Set(["-r", "-t"]) },
    runuserIsSu: !0,
  },
  so = [
    {
      anchored: (e) => e.text.startsWith("/"),
      takesNext: (e, n) =>
        !n.includes("=") && (e(n) || (/^-[a-zA-Z]{2,}$/.test(n) && e("-" + n.at(-1)))),
      alsoLaunchers: new Set(),
      alsoValued: {},
      runuserIsSu: !1,
    },
    mt,
    {
      ...mt,
      alsoValued: {
        ...mt.alsoValued,
        time: new Set(["-f", "--format", "-o", "--output"]),
        strace: new Set(["-I", "-b"]),
        xargs: new Set(["-J"]),
      },
    },
    { ...mt, stepsPastVariable: !0 },
  ];
function ro(e) {
  return io.has(e) || so.some((n) => n.alsoLaunchers.has(e));
}
function as(e) {
  let n = Array(e.length + 1).fill(!1);
  for (let o = e.length - 1; o >= 0; o -= 1) {
    let d = L(e, o).text;
    n[o] = d !== "--" && (/^(?:-[flmpPT]*u|--user(?:=|$))/.test(d) || n[o + 1]);
  }
  return n;
}
var nt = new Set(["then", "do", "else", "elif", "if", "while", "until", "!"]),
  Kn = new Set(["fi", "done", "esac", "}", "]]"]),
  ls = "tengu_eventual_dragonfly",
  ao = new Set(["repeat", "noglob", "nocorrect", "-"]),
  ds = new Set(["nocorrect", "time", "coproc"]),
  cs = new Set(["time", "coproc", "function", "fi", "done", "esac"]),
  us = new Set(["coproc", "function"]),
  _t = /^(?:for|foreach|select)$/;
function fs(e) {
  let n = e.findIndex((o, d) => d > 0 && !o.quoted && o.text === "in");
  return n === -1 ? e.length : n;
}
var lo = /^[A-Za-z0-9_]+$/,
  hs = /^[A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]*\])?\+?=/;
function Zn(e) {
  return !e.quoted && (e.text === "[[" || e.text === "]]");
}
var Xn = 6,
  gt = " \t",
  ps = ` 	
;&|()<>`,
  Jn = /^[A-Za-z_\u0080-\uffff][A-Za-z0-9_\u0080-\uffff]*$/,
  ms = "tengu_tranquil_duckling",
  gs = "bot_protected_tengu_sable_thimble",
  ws =
    "a case statement this check cannot follow, such as one with parentheses or the word esac inside a pattern",
  bs = ` 	
;`,
  qt = "bot_protected_tengu_compiled_kazoo",
  Ft =
    "a ${\u2026} whose name or subscript shells read differently: write any text after an operator such as :-, or outside the braces",
  Yn =
    "a quote or brace in a ${\u2026} nested in double quotes, which shells read differently: write the text into a variable first, outside the braces",
  Ne = /[A-Za-z0-9_\u0080-\uffff]/,
  Qn = /[@*#?$!-]/,
  ks = /[}:=+?#%/^,@[~-]/,
  Ss = 256,
  Mt = /["'\\`]/,
  Te = String.fromCharCode(96),
  ys = /(?:^|[^\\])(?:\\\\)*\\\n/,
  vs = /(?:^|[^\\])(?:\\\\)*\\$/;
function Wt(e, n) {
  let o = n;
  while (
    e[o] === "\\" &&
    e[o + 1] ===
      `
`
  )
    o += 2;
  return o;
}
function pe(e) {
  if (!e.includes("\\\n")) return e;
  let n = [],
    o = 0,
    d = -1;
  for (let r = 0; r < e.length; r += 1) {
    let _ = e[r];
    if (_ === "\\") {
      if (d === -1) d = r;
      continue;
    }
    if (
      _ ===
        `
` &&
      d !== -1 &&
      (r - d) % 2 === 1
    )
      n.push(e.slice(o, r - 1)), (o = r + 1);
    d = -1;
  }
  return (n.push(e.slice(o)), n.join(""));
}
function Rs(e) {
  if (!e.includes("\\")) return e;
  let n = "",
    o = 0;
  for (let d = 0; d < e.length; d += 1) {
    if (e[d] !== "\\") continue;
    let r = e[d + 1];
    if (
      r === "$" ||
      r === Te ||
      r === "\\" ||
      r ===
        `
`
    )
      (n += e.slice(o, d)),
        (o =
          r ===
          `
`
            ? d + 2
            : d + 1),
        (d += 1);
  }
  return o === 0 ? e : n + e.slice(o);
}
var eo = /[ \t\n|]/,
  to = /@P\}/,
  xs = /\$'[^']*\\|"[^"]*\\/;
function wt(e, n = {}) {
  let o = new Fe(
      e,
      n.make === !0,
      n.quotedBackslashKept !== !1,
      n.closingBraceHeld !== !1,
      n.substitutionHeredocs !== !1,
    ),
    d = o.tokens("eof", 0),
    r = [],
    _ = null;
  for (let h of [d, ...o.bodies]) {
    let u = As(h, n, r);
    _ ??= u;
  }
  return { commands: r, unreadable: o.unreadable ?? _ };
}
function co(e, n = {}) {
  let o = new Fe(e, !1, n.quotedBackslashKept !== !1, !1, !1);
  return (o.tokens("eof", 0), o.comments);
}
function no(e, n, o) {
  for (let d = n; d < o; d += 1) {
    let r = e[d];
    if (
      r?.kind !== "op" ||
      r.op !==
        `
`
    )
      return !0;
  }
  return !1;
}
function As(e, n, o) {
  let d = null,
    r = 0,
    _ = 0,
    h = !1,
    u = !1,
    f = 0,
    g = 0;
  while (r < e.length) {
    let k = L(e, r);
    if (h) {
      if (
        k.kind === "op" &&
        k.op ===
          `
`
      ) {
        r += 1;
        continue;
      }
      if (k.kind === "word" && k.word.text === "esac" && !k.word.quoted) {
        (_ -= 1), (h = !1), (r += 1);
        continue;
      }
      while (r < e.length) {
        let w = L(e, r);
        if (
          (w.kind === "op" && w.op === ")") ||
          (w.kind === "word" && w.word.text === "esac" && !w.word.quoted)
        )
          break;
        r += 1;
      }
      if (e[r]?.kind === "op") r += 1;
      (h = !1), (u = !1);
      continue;
    }
    if (k.kind === "op") {
      if (_ > 0 && /^;[;&]|^;;&$/.test(k.op)) h = !0;
      if (k.op === "(" || k.op === "{") {
        if (((g += 1), u && f === 0)) f = g;
      } else if (k.op === ")" || k.op === "}") {
        if (g === f) f = 0;
        g = Math.max(0, g - 1);
      }
      if (k.op === "|" || k.op === "|&") u = !0;
      else if (
        k.op !==
          `
` &&
        k.op !== "(" &&
        k.op !== "{"
      )
        u = !1;
      r += 1;
      continue;
    }
    let S = [],
      A = [],
      T;
    while (r < e.length && L(e, r).kind !== "op") {
      let w = L(e, r);
      if (w.kind === "word") S.push(w.word);
      else if (w.kind === "redirect") A.push({ op: w.op, target: w.word });
      else if (w.kind === "heredoc" && w.body !== null) T = (T ?? "") + w.body;
      r += 1;
    }
    let I = u || f > 0;
    u = !1;
    let N = Bt(S, n),
      U = [],
      x = n.commandAfterConditional === !1 ? -1 : S.findIndex(Zn);
    for (let w = !0; x !== -1; w = !1) {
      let R = x,
        W = !0;
      while (R < S.length && !S[R].quoted) {
        let M = S[R];
        if (M.text === "[[") {
          R += 1;
          while (R < S.length && (S[R].quoted || S[R].text !== "]]")) R += 1;
          if (R === S.length) {
            W = !1;
            break;
          }
        } else if (!nt.has(M.text) && M.text !== "]]") break;
        R += 1;
      }
      if (!W) break;
      let P = R;
      while (P < S.length && !Zn(S[P])) P += 1;
      for (let M of Bt(w ? S.slice(R) : S.slice(R, P), n))
        if (M.program.quoted || !Kn.has(M.program.text))
          U.push(M), o.push({ ...M, redirects: A, piped: I, ...(T !== void 0 && { heredoc: T }) });
      x = P < S.length ? P : -1;
    }
    let v = e[r],
      O = [...N, ...U],
      H = (n.commandAfterConditional === !1 ? N.slice(0, 1) : O).find(
        (w) => !w.program.quoted && _t.test(w.program.text),
      ),
      D = H === void 0 ? 0 : fs(H.args);
    if (
      n.shortLoopLists !== !1 &&
      v?.kind === "op" &&
      v.op === "(" &&
      H !== void 0 &&
      !H.program.quoted &&
      _t.test(H.program.text) &&
      H.args.length > 0 &&
      H.args.every((w, R) => R === 0 || w.quoted || R > D || !nt.has(w.text))
    ) {
      let w = D < H.args.length,
        R = [];
      for (let W = r + 1; W < e.length; W += 1) {
        let P = L(e, W);
        if (P.kind === "word") R.push(P.word);
        else if (P.kind === "op" && P.op === ")") {
          let M = e[W + 1];
          if (
            w &&
            M !== void 0 &&
            !(
              M.kind === "op" &&
              (M.op === ";" ||
                M.op ===
                  `
`)
            )
          ) {
            d ??=
              "more text after a parenthesized group in a loop's 'in' list, which this reading does not follow: in zsh the group is part of a longer file pattern";
            break;
          }
          for (let G of O) if (G.program === H.program) G.args.push(...R);
          break;
        } else if (P.kind === "op" && P.op === "(") {
          d ??=
            "a second parenthesis inside a loop's parenthesized word list, which this reading does not follow: in zsh it can be part of a file pattern or a substitution that runs a command";
          break;
        } else if (
          P.kind !== "op" ||
          (P.op !== ";" &&
            P.op !==
              `
`)
        ) {
          d ??=
            "a redirection or an operator inside a loop's parenthesized word list, which this reading does not follow: to zsh '(a|b)' and '<1-9>' there are patterns that match files";
          break;
        }
      }
    }
    let [B, ...F] = N,
      q =
        B ??
        (A.length > 0 || T !== void 0
          ? { program: { text: ":", quoted: !1, raw: ":" }, args: [], assignments: [] }
          : void 0);
    if (q === void 0) continue;
    let j = q.program.text;
    if (!q.program.quoted) {
      if (j === "case") {
        _ += 1;
        let w = e[r];
        if (w?.kind === "op" && w.op === ")" && q.args.some((R) => R.text === "in")) r += 1;
        else h = !0;
        continue;
      }
      if (j === "esac") {
        if (((_ = Math.max(0, _ - 1)), (A.length === 0 && T === void 0) || !X(ls, { safe: !0 })))
          continue;
      }
      if (j === "[[") {
        if (!S.some((w) => w.text === "]]" && !w.quoted)) {
          while (r < e.length) {
            let w = L(e, r);
            if (
              (w.kind === "word" && w.word.text === "]]") ||
              (w.kind === "op" &&
                w.op ===
                  `
`)
            )
              break;
            r += 1;
          }
          if (e[r]?.kind === "word") r += 1;
        }
        continue;
      }
      if (Kn.has(j)) {
        if (A.length > 0 || T !== void 0)
          o.push({
            program: { text: ":", quoted: !1, raw: ":" },
            args: [],
            assignments: [],
            redirects: A,
            piped: I,
            ...(T !== void 0 && { heredoc: T }),
          });
        continue;
      }
    }
    for (let w of [q, ...F])
      o.push({ ...w, redirects: A, piped: I, ...(T !== void 0 && { heredoc: T }) });
  }
  return d;
}
function Hs(e, n, o, d) {
  let r = [],
    _,
    h = !1,
    u,
    f = 0;
  for (;;) {
    while (f < e.length) {
      let I = e[f];
      if (hs.test(pe(I.raw))) r.push(I);
      else if (d && ao.has(I.text)) {
        if ((r.push(I), I.text === "repeat" && e[f + 1] !== void 0)) (f += 1), r.push(e[f]);
      } else if (!(!I.quoted && nt.has(I.text))) break;
      f += 1;
    }
    let g = e[f];
    if (g === void 0)
      return r.length > 0
        ? { program: { text: ":", quoted: !1, raw: ":" }, args: [], assignments: r }
        : void 0;
    if (n.make && !g.quoted && /^[@+-]+./.test(g.text)) {
      let I = g.text.replace(/^[@+-]+/, "");
      g = { ...g, text: I, raw: I };
    }
    let k = g.text.slice(g.text.lastIndexOf("/") + 1).toLowerCase();
    if (
      !(io.has(k) || o.alsoLaunchers.has(k)) ||
      /[ \t]/.test(g.text) ||
      (g.text.includes("/") && !o.anchored(g))
    ) {
      if (o.stepsPastVariable === !0 && h && g.text.startsWith("$") && e[f + 1] !== void 0) {
        (u ??= { k: f, kept: r.length }), r.push(g), (f += 1);
        continue;
      }
      let I = g.text.startsWith("$") && !/^\$\((?:\u2026|\(\u2026\))\)/.test(g.text);
      if (u !== void 0 && (g.text.startsWith("-") || (!I && (g.quoted || g.expands === !0))))
        return { program: e[u.k], args: e.slice(u.k + 1), assignments: r.slice(0, u.kept) };
      return { program: g, args: e.slice(f + 1), assignments: r };
    }
    if (k === "command") {
      let I = !1;
      for (let N = f + 1; e[N]?.text.startsWith("-") === !0; N += 1) I ||= DZt(e[N].text);
      if (I) return { program: g, args: e.slice(f + 1), assignments: r };
    }
    if (k === "runuser" && o.runuserIsSu) {
      if (((_ ??= as(e)), !_[f + 1])) return { program: g, args: e.slice(f + 1), assignments: r };
    }
    if (k === "busybox") {
      r.push(g), (f += 1);
      continue;
    }
    r.push(g), (h = !0), (u = void 0), (f += 1);
    let S = rs[k] ?? 0,
      A = (I) => (ss[k]?.has(I) ?? !1) || (o.alsoValued[k]?.has(I) ?? !1),
      T = !1;
    while (f < e.length) {
      let I = e[f].text;
      if (!T && I === "--") {
        r.push(e[f]), (T = !0), (f += 1);
        continue;
      }
      if (!T && k === "env" && I === "-") {
        r.push({ ...e[f], text: "-i" }), (f += 1);
        continue;
      }
      if (!T && I.startsWith("-") && I !== "-") {
        let N = o.takesNext(A, I);
        if ((r.push(e[f]), N && e[f + 1] !== void 0)) r.push(e[f + 1]);
        f += N ? 2 : 1;
        continue;
      }
      if (S > 0 && (k !== "chrt" || /^\d+$/.test(I))) {
        r.push(e[f]), (S -= 1), (f += 1);
        continue;
      }
      break;
    }
  }
}
function Bt(e, n) {
  return (n.commandAfterConditional !== !1 && e.some((d) => ao.has(d.text)) ? [!1, !0] : [!1])
    .flatMap((d) =>
      so.flatMap((r) => {
        let _ = Hs(e, n, r, d);
        return _ === void 0 ? [] : [_];
      }),
    )
    .filter(
      (d, r, _) =>
        _.findIndex((h) => h.program.raw === d.program.raw && h.args.length === d.args.length) ===
        r,
    );
}
function zt(e, n = {}) {
  return Bt(e, n);
}
class Fe {
  text;
  make;
  quotedBackslashKept;
  closingBraceHeld;
  substitutionHeredocs;
  pos = 0;
  unreadable = null;
  bodies = [];
  comments = [];
  pending = [];
  nestedInQuotes = 0;
  lineIndex = null;
  strippedLineIndex = null;
  constructor(e, n, o, d, r) {
    this.text = e;
    this.make = n;
    this.quotedBackslashKept = o;
    this.closingBraceHeld = d;
    this.substitutionHeredocs = r;
  }
  fail(e) {
    this.unreadable ??= e;
  }
  failUnlessSubscriptHoldsOff(e) {
    if (this.unreadable === null && X(ms, { safe: !0 })) this.fail(e);
  }
  failUnlessCasePatternGroupHoldOff() {
    if (this.unreadable === null && X(gs, { safe: !0 })) this.fail(ws);
  }
  readsParametersStrictly() {
    return !this.make && X(qt, { safe: !0 });
  }
  failUnlessParameterReadingOff(e) {
    if (this.unreadable === null && this.readsParametersStrictly()) this.fail(e);
  }
  holdUnclearParameterName(e) {
    let n = this.text,
      o = this.pastContinuations(e),
      d = n.charAt(o),
      r = this.pastContinuations(o + 1),
      _ = n.charAt(r),
      h =
        (d === "#" || d === "!") &&
        (Ne.test(_) ||
          (Qn.test(_) && (!/[-?#]/.test(_) || n.charAt(this.pastContinuations(r + 1)) === "}")));
    if (h) o = r;
    let u = n.charAt(o),
      f = this.pastContinuations(o + 1);
    if (u === "$" && /[{(]/.test(n.charAt(f))) return;
    let g = u === "$" && Ne.test(n.charAt(f));
    if (Ne.test(u) || g) {
      let A = /[0-9]/.test(u) ? /[0-9]/ : Ne;
      while (A.test(n.charAt(f))) f = this.pastContinuations(f + 1);
    } else if (!Qn.test(u)) {
      if (Mt.test(u)) this.failUnlessParameterReadingOff(Ft);
      return;
    }
    while (n.charAt(f) === "$" && Ne.test(n.charAt(this.pastContinuations(f + 1)))) {
      f = this.pastContinuations(f + 1);
      while (Ne.test(n.charAt(f))) f = this.pastContinuations(f + 1);
    }
    while (n.charAt(f) === "[") {
      let A = 0,
        T = f + Ss;
      do {
        let I = n.charAt(f);
        (A += I === "[" ? 1 : I === "]" ? -1 : 0),
          (f = I === "\\" ? T : this.pastContinuations(f + 1));
      } while (A > 0 && f < T);
      if (A > 0) {
        this.failUnlessParameterReadingOff(Ft);
        return;
      }
    }
    let k = n.charAt(f),
      S = n.charAt(this.pastContinuations(f + 1));
    if (
      g
        ? Mt.test(k)
        : k === ":"
          ? Mt.test(S) || S === "}"
          : k !== "" && !ks.test(k) && !(h && d === "!" && k === "*" && S === "}")
    )
      this.failUnlessParameterReadingOff(Ft);
  }
  pastContinuations(e, n = !1) {
    for (;;) {
      let o = Wt(this.text, e);
      if (o !== e) e = o;
      else if (n && e < this.text.length && gt.includes(this.text.charAt(e))) e += 1;
      else return e;
    }
  }
  tooDeep(e) {
    if (e < Xn) return !1;
    this.fail("command substitutions nested too deeply");
    let n = 1;
    while (this.pos < this.text.length && n > 0) {
      let o = this.text.charAt(this.pos);
      if (o === "(") n += 1;
      else if (o === ")") n -= 1;
      this.pos += 1;
    }
    return !0;
  }
  tokens(e, n) {
    let o = this.text,
      d = o.length,
      r = [],
      _ = this.pending,
      h = 0,
      u = 0,
      f = !1,
      g = !1,
      k = [],
      S = 0,
      A = !1,
      T = !0,
      I = !1,
      N = !1,
      U = !1,
      x = !1;
    while (this.pos < d) {
      let v = o.charAt(this.pos);
      if (gt.includes(v)) {
        this.pos += 1;
        continue;
      }
      if (
        v ===
        `
`
      ) {
        if (((this.pos += 1), _.length > 0)) {
          let R = e === "array" ? n - 1 : n;
          if (this.substitutionHeredocs && L(_, 0).depth < R)
            this.fail(
              "a $( \u2026 ) or <( \u2026 ) that runs on past the end of a line which opened a heredoc of its own",
            );
          this.readHeredocBodies(_.splice(0), n);
        }
        if (e === "array") continue;
        r.push({
          kind: "op",
          op: `
`,
        }),
          (T = !0),
          (x = !1);
        continue;
      }
      if (
        v === "\\" &&
        o[this.pos + 1] ===
          `
`
      ) {
        this.pos += 2;
        continue;
      }
      if (v === "#") {
        let R = o.indexOf(
            `
`,
            this.pos,
          ),
          W = R === -1 ? d : R;
        this.comments.push([this.pos, W]), (this.pos = W);
        continue;
      }
      if (e === "array") {
        if (v === ")") return ((this.pos += 1), r);
        if (";&|<>".includes(v) || v === "(") {
          this.fail("an array assignment holds something other than words"), (this.pos += 1);
          continue;
        }
        r.push({ kind: "word", word: this.readWord(n, !1, !0) });
        continue;
      }
      let O = this.pastContinuations(this.pos + 1),
        H = v + (o[O] ?? ""),
        D = this.pastContinuations(O + 1);
      if (H === ";;" && o[D] === "&") {
        r.push({ kind: "op", op: ";;&" }),
          (this.pos = D + 1),
          (g = u > 0),
          (S = r.length),
          (T = !0),
          (x = !1);
        continue;
      }
      if (H === "&&" || H === "||" || H === ";;" || H === ";&" || H === "|&") {
        if (
          (r.push({ kind: "op", op: H }), (this.pos = O + 1), (H === ";;" || H === ";&") && u > 0)
        )
          (g = !0), (S = r.length);
        (T = !0), (x = !1);
        continue;
      }
      if (v === "(" && g && (H === "((" || A || no(r, S, r.length)))
        this.failUnlessCasePatternGroupHoldOff();
      if (H === "((" && T) {
        let R = O + 1,
          W = oo(o, R);
        if (W !== -1) {
          this.collectExpansions(o.slice(R, W - 2), n), (this.pos = W), (T = !1), (U = !0);
          continue;
        }
      }
      if (v === "(") {
        if (((this.pos += 1), g)) {
          A = !0;
          continue;
        }
        (h += 1), r.push({ kind: "op", op: "(" }), (T = !0);
        continue;
      }
      if (v === ")") {
        if (((this.pos += 1), g)) {
          r.push({ kind: "op", op: ")" }), (g = !1);
          let R =
            o[this.pastContinuations(this.pos)] ??
            `
`;
          if (o[this.pastContinuations(this.pos, !0)] === "|" || (A && !bs.includes(R)))
            this.failUnlessCasePatternGroupHoldOff();
          (A = !1), (T = !0);
          continue;
        }
        if (k.at(-1) === h) this.failUnlessCasePatternGroupHoldOff();
        if (h > 0) {
          (h -= 1), r.push({ kind: "op", op: ")" }), (T = !0);
          continue;
        }
        if (e === "paren") {
          if (this.substitutionHeredocs && (_.at(-1)?.depth ?? -1) >= n)
            this.fail(
              "a heredoc opened inside $( \u2026 ) or <( \u2026 ) whose closing ')' comes on the same line, before the heredoc's lines",
            );
          return r;
        }
        this.fail("a closing parenthesis that closes nothing"), r.push({ kind: "op", op: ")" });
        continue;
      }
      if (v === "&" && o[O] === ">") {
        if (
          ((this.pos = o[D] === ">" ? D + 1 : O + 1),
          (this.pos = this.pastContinuations(this.pos, !0)),
          this.pos < d &&
            !`
;&|()`.includes(o.charAt(this.pos)))
        )
          r.push({ kind: "redirect", op: "&>", word: this.readWord(n) });
        (U = U || T), (T = !1);
        continue;
      }
      if (v === ";" || v === "&" || v === "|") {
        if (H === ";|" && u > 0) this.failUnlessCasePatternGroupHoldOff();
        r.push({ kind: "op", op: v }), (this.pos += 1), (T = !0), (x = !1);
        continue;
      }
      if (v === "<" || v === ">") {
        if (g && H === "<<") this.failUnlessCasePatternGroupHoldOff();
        if (o[O] === "(") {
          r.push({ kind: "word", word: this.readWord(n) }), (T = !1), (U = !1), (x = !1);
          continue;
        }
        let R = O,
          W = H,
          P = W === "<<" ? this.pastContinuations(R + 1) : R;
        if (W === "<<" && o[P] !== "<") {
          this.pos = P;
          let G = !1;
          if (o[this.pos] === "-") {
            if (P !== R + 1)
              this.fail('a heredoc "-" that only a joined line continuation puts next to the <<');
            (G = !0), (this.pos = this.pastContinuations(this.pos + 1));
          }
          this.pos = this.pastContinuations(this.pos, !0);
          let z = this.readWord(n, !0);
          if (z.raw !== "") {
            if (xs.test(pe(z.raw)))
              this.fail("a heredoc delimiter this reading cannot spell as the shell does");
            if (z.text === "" && !z.quoted) this.fail("a heredoc delimiter that reads as empty");
            let K = { kind: "heredoc", body: null };
            r.push(K),
              (U = U || T),
              (T = !1),
              _.push({ token: K, delimiter: z.text, strip: G, expand: !z.quoted, depth: n });
          }
          continue;
        }
        let M = W === "<<" ? "<<<" : [">>", ">&", "<&", ">|", "<>"].includes(W) ? W : v;
        if (
          ((this.pos = M === "<<<" ? P + 1 : M.length === 2 ? R + 1 : this.pos + 1),
          (this.pos = this.pastContinuations(this.pos, !0)),
          this.pos < d &&
            !`
;&|()`.includes(o.charAt(this.pos)))
        )
          r.push({ kind: "redirect", op: M, word: this.readWord(n) });
        (U = U || T), (T = !1);
        continue;
      }
      if (v === "{" || v === "}") {
        let R = this.pastContinuations(this.pos + 1),
          W =
            R >= d ||
            (
              gt +
              `
;&|()<>`
            ).includes(o[R]);
        if (W && T) {
          r.push({ kind: "op", op: v }), (this.pos += 1), (T = !0);
          continue;
        }
        if (W && v === "{") this.fail("a { that may open a group or may be an argument");
        if (this.closingBraceHeld && !this.make && v === "{" && !W && (T || N || U))
          this.fail(
            T
              ? 'a word that starts with an unquoted "{" where a command may start: write "{ " with a space and end the block with "; }", or quote the brace'
              : 'a word that starts with an unquoted "{" where zsh may start a command: quote the brace, or leave the brace out',
          );
        if (this.closingBraceHeld && !this.make && v === "}" && !W)
          this.fail(
            'a word that starts with an unquoted "}": quote the brace, or write a space after it where it ends a block (a carriage return from a Windows line ending counts as part of the word)',
          );
      }
      let B = /^[A-Za-z_][A-Za-z0-9_]*\+?=\(/.exec(o.slice(this.pos, this.pos + 256));
      if (B !== null) {
        if (g) this.failUnlessCasePatternGroupHoldOff();
        let R = this.pos;
        if (((this.pos += B[0].length), !this.tooDeep(n + 1))) {
          this.tokens("array", n + 1);
          let P = this.pastContinuations(this.pos),
            M =
              o[P] ??
              `
`,
            G = (M === "<" || M === ">") && o[this.pastContinuations(P + 1)] === "(",
            z =
              M ===
                `
` ||
              (M === "\r" &&
                (o[P + 1] ??
                  `
`) ===
                  `
`);
          if (G || !(z || `${gt};&|<>)`.includes(M)))
            this.failUnlessSubscriptHoldsOff(
              "text straight after the ) that closes name=( \u2026 ), which the shells read in different ways or refuse",
            );
        }
        let W = o.slice(R, this.pos);
        r.push({ kind: "word", word: { text: W, quoted: !1, raw: W } }),
          (T = !1),
          (U = !1),
          (x = !1);
        continue;
      }
      let F = this.readWord(n);
      if (F.raw === "") {
        this.pos += 1;
        continue;
      }
      if (/^[0-9]+$/.test(pe(F.raw)) && (o[this.pos] === "<" || o[this.pos] === ">")) continue;
      if ((r.push({ kind: "word", word: F }), !F.quoted)) {
        if (T && F.text === "case") {
          if (((f = !0), g || I)) this.failUnlessCasePatternGroupHoldOff();
        } else if (f && F.text === "in") (f = !1), (u += 1), k.push(h), (g = !0), (S = r.length);
        else if (F.text === "esac" && u > 0 && (T || g)) {
          if (
            g &&
            (A ||
              "(<>".includes(o[this.pastContinuations(this.pos)] ?? " ") ||
              no(r, S, r.length - 1))
          )
            this.failUnlessCasePatternGroupHoldOff();
          (u -= 1), k.pop(), (g = !1), (A = !1);
        }
      }
      let q = T,
        j = I;
      (I = q && !F.quoted && us.has(F.text)), (N = q && !F.quoted && F.text === "always");
      let w = q || U;
      (U = x || (!F.quoted && (F.text === "]]" || (w && (nt.has(F.text) || ds.has(F.text)))))),
        (x = w && !F.quoted && F.text === "repeat"),
        (T = j || (q && !F.quoted && (nt.has(F.text) || cs.has(F.text))));
    }
    if (e === "eof") _.splice(0);
    if (u > 0 || g) this.fail("a case statement that is never closed");
    if (e !== "eof")
      this.fail(
        e === "array"
          ? "an array assignment that is never closed"
          : "a $( or ( that is never closed",
      );
    return r;
  }
  readWord(e, n = !1, o = !1) {
    let d = this.nestedInQuotes,
      r = this.text,
      _ = r.length,
      h = this.pos,
      u = "",
      f = !1,
      g = !1,
      k = 0,
      S = -1,
      A = 0,
      T = !1,
      I = 0,
      N;
    while (this.pos < _) {
      let x = r.charAt(this.pos);
      if (x === "'") {
        f = !0;
        let v = r.indexOf("'", this.pos + 1);
        if (v === -1) {
          this.fail("a single quote that is never closed"),
            (u += r.slice(this.pos + 1)),
            (this.pos = _);
          break;
        }
        (u += r.slice(this.pos + 1, v)), (this.pos = v + 1);
        continue;
      }
      if (x === "$" && r[this.pos + 1] === "'") {
        f = !0;
        {
          let v = r.indexOf("'", this.pos + 2);
          if (r.slice(this.pos + 2, v === -1 ? _ : v).includes("\\")) g = !0;
        }
        this.pos += 2;
        while (this.pos < _ && r[this.pos] !== "'")
          if (r[this.pos] === "\\" && this.pos + 1 < _) (u += r[this.pos + 1]), (this.pos += 2);
          else (u += r[this.pos]), (this.pos += 1);
        if (this.pos >= _) {
          this.fail("a $' quote that is never closed");
          break;
        }
        this.pos += 1;
        continue;
      }
      if (x === '"' || (x === "$" && r[this.pos + 1] === '"')) {
        (f = !0), (this.pos += x === "$" ? 2 : 1);
        while (this.pos < _ && r[this.pos] !== '"') {
          let v = r.charAt(this.pos);
          if (v === "\\" && this.pos + 1 < _) {
            let O = r.charAt(this.pos + 1);
            (u +=
              O ===
              `
`
                ? ""
                : O === "$" || O === Te || O === '"' || O === "\\"
                  ? O
                  : this.quotedBackslashKept
                    ? v + O
                    : O),
              (this.pos += 2);
          } else if (
            this.closingBraceHeld &&
            !this.make &&
            v === "$" &&
            r[this.pastContinuations(this.pos + 1)] === "["
          )
            this.fail("a $[ ] expansion: write $(( )) instead"), (u += v), (this.pos += 1);
          else if (!n && v === "$" && r[this.pastContinuations(this.pos + 1)] === "(")
            u += this.readDollarParen(e, this.pastContinuations(this.pos + 1));
          else if (!n && v === Te) u += this.readBackticks(e);
          else if (v === "$" && r[this.pastContinuations(this.pos + 1)] === "{")
            (u += this.readParameterExpansion(e, this.pastContinuations(this.pos + 1))), (g = !0);
          else {
            if (v === "$") g = !0;
            (u += v), (this.pos += 1);
          }
        }
        if (this.pos >= _) {
          this.fail("a double quote that is never closed");
          break;
        }
        this.pos += 1;
        continue;
      }
      if (x === "\\" && this.pos + 1 < _) {
        if (
          r[this.pos + 1] !==
          `
`
        )
          (u += r[this.pos + 1]), (f = !0);
        this.pos += 2;
        continue;
      }
      if (
        this.closingBraceHeld &&
        !this.make &&
        x === "$" &&
        r[this.pastContinuations(this.pos + 1)] === "["
      )
        this.fail("a $[ ] expansion: write $(( )) instead");
      if (x === "$" && r[this.pastContinuations(this.pos + 1)] === "{") {
        (u += this.readParameterExpansion(e, this.pastContinuations(this.pos + 1))), (g = !0);
        continue;
      }
      if (!n && x === "$" && r[this.pastContinuations(this.pos + 1)] !== "(") g = !0;
      if (!n && x === "$" && r[this.pastContinuations(this.pos + 1)] === "(") {
        (u += this.readDollarParen(e, this.pastContinuations(this.pos + 1))), (f = !0), (g = !0);
        continue;
      }
      if (!n && x === Te) {
        (u += this.readBackticks(e)), (f = !0), (g = !0);
        continue;
      }
      if (!n && (x === "<" || x === ">") && r[this.pastContinuations(this.pos + 1)] === "(") {
        if (((this.pos = this.pastContinuations(this.pos + 1) + 1), !this.tooDeep(e + 1)))
          this.bodies.push(this.tokens("paren", e + 1));
        (u += x + "(\u2026)"), (f = !0);
        continue;
      }
      if (ps.includes(x)) {
        if (A > 0)
          this.failUnlessSubscriptHoldsOff(
            "a [ still open at a space, tab, line break or one of ; & | < > ( ), where bash may read on to its ] and other shells end the word",
          );
        else if (x === "(" && I > 0 && /^\+?=/.test(u.slice(I)) && u.endsWith("="))
          this.failUnlessSubscriptHoldsOff(
            "an opening parenthesis after [\u2026]= or [\u2026]+= in the same word, as in a[1]=(x), which the shells read in different ways or refuse",
          );
        else if (x === "(" && !n && !o && N === !0 && u.endsWith("="))
          this.failUnlessSubscriptHoldsOff(
            "name=( that this reading did not take as an array, such as one with a line continuation or a second = before the parenthesis, a name hundreds of characters long or a non-ASCII name, which the shells read in different ways or refuse",
          );
        break;
      }
      if (x === "{") k += 1;
      else if (x === "}" && k > 0) k -= 1;
      else if (x === "}") S = this.pos + 1;
      if (x === "[") {
        if (A > 0) A += 1;
        else if (!T) {
          if (((T = !0), !n && !f && (o ? u === "" : Jn.test(u)))) A = 1;
        }
      } else if (x === "]" && A > 0) {
        if (((A -= 1), A === 0)) I = u.length + 1;
      } else if (x === "=" && N === void 0) N = !f && Jn.test(u.endsWith("+") ? u.slice(0, -1) : u);
      (u += x), (this.pos += 1);
    }
    if (this.closingBraceHeld && !this.make && S !== -1 && this.pastContinuations(S) === this.pos)
      this.fail(
        'a word ending in an unquoted "}" that no "{" of the same word matches: quote the brace, or write "; }" where it ends a block',
      );
    let U = r.slice(h, this.pos);
    if (/\{[^{}'"]*(?:,|\.\.)[^{}'"]*\}/.test(U.replace(/'[^']*'|"[^"]*"/g, ""))) g = !0;
    return {
      text: u,
      quoted: f,
      raw: U,
      ...(g && { expands: g }),
      ...(this.nestedInQuotes > d && { nestedInQuotes: !0 }),
    };
  }
  readParameterExpansion(e, n = this.pos + 1) {
    let o = this.text,
      d = o.length;
    this.pos = n + 1;
    let r = (k) => eo.test(o[this.pastContinuations(k)] ?? "");
    if (r(this.pos)) this.fail("a ${ \u2026; } command substitution");
    this.holdUnclearParameterName(this.pos);
    let _ = 1,
      h = !1,
      u = [],
      f = !1;
    while (this.pos < d && _ > 0) {
      let k = o.charAt(this.pos);
      if (k === "\\") this.pos += 2;
      else if (k === '"') (h = !h), (this.pos += 1);
      else if (k === "'" && !h) {
        if (f) this.failUnlessParameterReadingOff(Yn);
        let S = o.indexOf("'", this.pos + 1),
          A = S === -1 ? d : S;
        this.collectExpansions(o.slice(this.pos + 1, A), e), (this.pos = S === -1 ? d : S + 1);
      } else if (k === "'") this.pos += 1;
      else if (
        this.closingBraceHeld &&
        !this.make &&
        k === "$" &&
        o[this.pastContinuations(this.pos + 1)] === "["
      )
        this.fail("a $[ ] expansion: write $(( )) instead"), (this.pos += 1);
      else if (k === "$" && o[this.pastContinuations(this.pos + 1)] === "(")
        this.readDollarParen(e, this.pastContinuations(this.pos + 1));
      else if (k === Te) this.readBackticks(e);
      else if (k === "$" && o[this.pastContinuations(this.pos + 1)] === "{") {
        if (((_ += 1), (this.pos = this.pastContinuations(this.pos + 1) + 1), r(this.pos)))
          this.fail("a ${ \u2026; } command substitution");
        this.holdUnclearParameterName(this.pos);
        let S = h && this.readsParametersStrictly();
        if ((u.push(S), S)) (h = !1), (f = !0), (this.nestedInQuotes += 1);
      } else {
        if (k === "}" && h && f) this.failUnlessParameterReadingOff(Yn);
        if (k === "}" && !h) {
          if (((_ -= 1), u.pop() === !0)) h = !0;
        }
        this.pos += 1;
      }
    }
    if (_ > 0) this.fail("a ${ that is never closed");
    let g = pe(o.slice(n, this.pos));
    if (to.test(g)) this.fail("a ${ \u2026@P } expansion");
    return "$" + g;
  }
  readDollarParen(e, n = this.pos + 1) {
    let o = this.text;
    if (o[n + 1] === "(") {
      let _ = oo(o, n + 2);
      if (_ !== -1)
        return (this.collectExpansions(o.slice(n + 2, _ - 2), e), (this.pos = _), "$((\u2026))");
    }
    if (((this.pos = n + 1), this.tooDeep(e + 1))) return "$(\u2026)";
    let d = this.pos,
      r = this.tokens("paren", e + 1);
    if (this.make) {
      let _ = r[0];
      if (_?.kind === "word" && /^(?:shell|eval|call)$/.test(_.word.text))
        return (this.bodies.push(r.slice(1)), "$(\u2026)");
      return "$(" + this.text.slice(d, Math.max(d, this.pos - 1)) + ")";
    }
    return (this.bodies.push(r), "$(\u2026)");
  }
  readBackticks(e) {
    let n = this.text,
      o = n.length,
      d = this.pos + 1;
    while (d < o && n[d] !== Te) d += n[d] === "\\" ? 2 : 1;
    if (d >= o) this.fail("a backtick that is never closed");
    let r = new Fe(
      n.slice(this.pos + 1, Math.min(d, o)).replace(/\\([$\x60\\])/g, "$1"),
      this.make,
      this.quotedBackslashKept,
      this.closingBraceHeld,
      this.substitutionHeredocs,
    );
    if (e + 1 > Xn) this.fail("command substitutions nested too deeply");
    else if ((this.bodies.push(r.tokens("eof", e + 1), ...r.bodies), r.unreadable !== null))
      this.fail(r.unreadable);
    return ((this.pos = Math.min(d + 1, o)), "$(\u2026)");
  }
  collectExpansions(e, n) {
    if (to.test(pe(e))) this.fail("a ${ \u2026@P } expansion");
    let o = 0;
    while (o < e.length) {
      let d = e.charAt(o),
        r = d === "$" ? Wt(e, o + 1) : o + 1;
      if (d === "$" && e[r] === "(") {
        let _ = new Fe(
          e.slice(o),
          this.make,
          this.quotedBackslashKept,
          this.closingBraceHeld,
          this.substitutionHeredocs,
        );
        if ((_.readDollarParen(n, r - o), this.bodies.push(..._.bodies), _.unreadable !== null))
          this.fail(_.unreadable);
        o += Math.max(_.pos, 1);
        continue;
      }
      if (d === "$" && e[r] === "{") {
        if (eo.test(e[Wt(e, r + 1)] ?? "")) this.fail("a ${ \u2026; } command substitution");
      }
      if (d === "\\") o += 2;
      else if (d === Te) {
        let _ = new Fe(
          e.slice(o),
          this.make,
          this.quotedBackslashKept,
          this.closingBraceHeld,
          this.substitutionHeredocs,
        );
        if ((_.readBackticks(n), this.bodies.push(..._.bodies), _.unreadable !== null))
          this.fail(_.unreadable);
        o += Math.max(_.pos, 1);
      } else o += 1;
    }
  }
  readHeredocBodies(e, n) {
    for (let o of e) {
      let d = this.findLine(o.delimiter, this.pos, o.strip),
        r =
          d === -1
            ? -1
            : this.text.indexOf(
                `
`,
                d,
              );
      if (o.expand && d !== -1 && this.unreadable === null && ys.test(this.text.slice(this.pos, d)))
        ({ at: d, lineEnd: r } = this.findJoinedLine(o.delimiter, this.pos, o.strip));
      if (d === -1) {
        this.fail("a heredoc is never terminated");
        break;
      }
      let _ = this.text.slice(this.pos, d);
      if (o.expand) this.collectExpansions(pe(_), n);
      (o.token.body = o.expand ? Rs(_) : _), (this.pos = r === -1 ? this.text.length : r + 1);
    }
  }
  findJoinedLine(e, n, o) {
    let d = this.text,
      r = n;
    while (r <= d.length) {
      let _ = "",
        h = r,
        u = -1;
      for (;;) {
        u = d.indexOf(
          `
`,
          h,
        );
        let f = d.slice(h, u === -1 ? d.length : u),
          g = u !== -1 && vs.test(f);
        if (((_ += g ? f.slice(0, -1) : f), !g)) break;
        h = u + 1;
      }
      if ((o ? _.replace(/^\t+/, "") : _) === e) return { at: r, lineEnd: u };
      if (u === -1) return { at: -1, lineEnd: -1 };
      r = u + 1;
    }
    return { at: -1, lineEnd: -1 };
  }
  findLine(e, n, o) {
    if (this.lineIndex === null) {
      let h = new Map(),
        u = new Map(),
        f = 0;
      for (let g of this.text.split(`
`)) {
        let k = (S, A) => {
          let T = S.get(A);
          if (T === void 0) S.set(A, [f]);
          else T.push(f);
        };
        k(h, g), k(u, g.replace(/^\t+/, "")), (f += g.length + 1);
      }
      (this.lineIndex = h), (this.strippedLineIndex = u);
    }
    let d = (o ? this.strippedLineIndex : this.lineIndex).get(e);
    if (d === void 0) return -1;
    let r = 0,
      _ = d.length;
    while (r < _) {
      let h = (r + _) >> 1;
      if (d[h] < n) r = h + 1;
      else _ = h;
    }
    return r < d.length ? d[r] : -1;
  }
}
function oo(e, n) {
  let o = Math.min(e.length, n + 4096),
    d = n,
    r = 0;
  while (d < o) {
    let _ = e[d];
    if (_ === "'" || _ === '"') {
      let h = e.indexOf(_, d + 1);
      d = h === -1 ? o : h + 1;
      continue;
    }
    if (_ === "(") r += 1;
    else if (_ === ")") {
      if (r === 0) return e[d + 1] === ")" ? d + 2 : -1;
      r -= 1;
    }
    d += 1;
  }
  return -1;
}
var Is = new Set([
    "BUN_INSPECT_PRELOAD",
    "DEVELOPER_DIR",
    "MAKEFILES",
    "MAKEFLAGS",
    "GNUMAKEFLAGS",
    "AWKPATH",
    "AWKLIBPATH",
    "GOFLAGS",
    "RUSTFLAGS",
    "GIT_EDITOR",
    "GIT_SEQUENCE_EDITOR",
    "GIT_EXTERNAL_DIFF",
    "GIT_PROXY_COMMAND",
    "SUDO_ASKPASS",
    "ZDOTDIR",
    "CDPATH",
    "GCONV_PATH",
    "NLSPATH",
    "DOTNET_STARTUP_HOOKS",
    "npm_config_node_options",
    "NPM_CONFIG_NODE_OPTIONS",
    "LESSOPEN",
    "LESSCLOSE",
    "MANPAGER",
    "MAVEN_OPTS",
    "GRADLE_OPTS",
    "OPENSSL_ENGINES",
    "SHELLOPTS",
    "BASHOPTS",
    "PS4",
    "PROMPT_COMMAND",
    "GIT_SSH_COMMAND",
    "GIT_SSH",
    "GIT_EXEC_PATH",
    "GIT_ASKPASS",
    "SSH_ASKPASS",
    "GIT_PAGER",
    "PAGER",
    "EDITOR",
    "VISUAL",
    "BROWSER",
    "PYTHONWARNINGS",
    "PYTHONBREAKPOINT",
    "PERL5DB",
    "NODE_REPL_EXTERNAL_MODULE",
    "JAVA_TOOL_OPTIONS",
    "_JAVA_OPTIONS",
    "JDK_JAVA_OPTIONS",
    "NODE_OPTIONS",
    "NODE_COMPILE_CACHE",
    "PYTHONSTARTUP",
    "PYTHONHOME",
    "PYTHONUSERBASE",
    "BASH_ENV",
    "ENV",
    "PERL5OPT",
    "RUBYOPT",
    "GEM_HOME",
    "RUBYGEMS_GEMDEPS",
    "BUNDLE_GEMFILE",
    "OPENSSL_CONF",
    "OPENSSL_MODULES",
    "DYLD_INSERT_LIBRARIES",
    "LD_PRELOAD",
    "LD_AUDIT",
  ]),
  Cs = /^(?:DYLD_|LD_|BASH_FUNC_|GIT_CONFIG_|LUA_C?PATH)/,
  Ts = new Set(["NULLCMD", "READNULLCMD"]),
  Ds =
    /^(?:GH_BROWSER|RSYNC_RSH|CVS_RSH|SOPS_GPG_EXEC|PERL5SHELL|RUBYSHELL|JAVACMD|CLOUDSDK_PYTHON|UV_PYTHON|RUSTC_WRAPPER|RUSTC_WORKSPACE_WRAPPER|npm_config_script_shell|NPM_CONFIG_SCRIPT_SHELL|R_(?:PROFILE|ENVIRON)(?:_USER)?|TAR_OPTIONS|BUN_OPTIONS|TF_CLI_ARGS\w*|CARGO_ALIAS_\w+|[A-Z0-9][A-Z0-9_]*_(?:EXTERNAL_DIFF|PAGER|EDITOR))$/,
  uo =
    /^(?!-)(?:[^\s]*\/[^\s]*|[^\s\/]+\.(?:sh|bash|zsh|fish|py|rb|pl|js|mjs|cjs|ts|php|lua|R|r|ps1|awk|tcl|exs?|jl))$/;
function Ls(e, n) {
  return Is.has(e) || Cs.test(e) || (n && Ts.has(e));
}
function vo(e) {
  return (e.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? []).map((n) => n.replace(/["']/g, ""));
}
function Ps(e, n) {
  let o = e.replace(/\/+$/, "");
  if (!o.startsWith("/") || o === "") return [];
  let d = n !== "" && n !== "/" && (o === n || o.startsWith(`${n}/`)) ? o.slice(n.length) : null,
    r = d === "" ? "/" : d;
  return d === null
    ? [o]
    : [o, `~${r}`, `$HOME${r}`, `$HOME"${r}`, `\${HOME}${r}`, `\${HOME}"${r}`];
}
var Ns =
    /(?:^|[\s"'=(`:;&|<>])\.\.?\/|\bprocess\.cwd\(\)|\bos\.getcwd\(\)|\bPath\.cwd\(\)|\bDir\.pwd\b|\bgit\b[^\n]{0,12}\brev-parse\b[^\n]{0,6}--show-toplevel\b/im,
  Fs = /\$PWD\b|\$\{PWD\b|\$\(pwd(?:[ \t]+-[LP])?\)|`pwd`/im,
  Ms = /histchars|HISTCHARS/,
  Ro = /^(?:bash|sh|zsh|dash|ash|(?:pd|lo|o|m|r)?ksh[0-9]*|rbash|fish|csh|tcsh|yash|posh|[oy]sh)$/i,
  xo = /^(?:t?csh|bsd-csh)$/,
  Ws =
    /(?=(?:t?csh|bsd-csh)(?![\w.-]))(?:(?<![\w.-])|(?<=\$\{[^}\n]{1,128}[-=+?])|(?<=(?<![\w.])-[a-zA-Z]{0,64}[sc]))/i,
  fo = /^SHELL(?:\+=|=(?:.*\/)?(?:[tT]?|[bB][sS][dD]-)[cC][sS][hH]$)/,
  Me = new Set([
    "bash",
    "sh",
    "zsh",
    "dash",
    "ash",
    "ksh",
    "mksh",
    "rbash",
    "fish",
    "csh",
    "tcsh",
    "pwsh",
    "yash",
    "posh",
    "osh",
    "ysh",
    "pdksh",
    "loksh",
    "oksh",
  ]),
  ho = new Set([
    "python",
    "pypy",
    "node",
    "nodejs",
    "ruby",
    "perl",
    "php",
    "awk",
    "gawk",
    "osascript",
    "expect",
    "tclsh",
    "wish",
    "rscript",
    "irb",
    "erb",
    "nawk",
    "mawk",
    "sed",
    "gsed",
    "m4",
  ]),
  Us = {
    julia: /\.jl$/,
    elixir: /\.exs?$/,
    groovy: /\.groovy$/,
    racket: /\.rkt$/,
    guile: /\.scm$/,
    sbcl: /\.(?:lisp|cl)$/,
  },
  Bs = new Set([
    "bmake",
    "pmake",
    "gnumake",
    "make",
    "gmake",
    "ninja",
    "nix-build",
    "nix-instantiate",
    "nix-env",
    "ctest",
    "meson",
    "cmake",
    "bazel",
    "bazelisk",
    "npm",
    "npx",
    "pnpm",
    "yarn",
    "bun",
    "bunx",
    "lint-staged",
    "npm-run-all",
    "run-p",
    "run-s",
    "turbo",
    "nx",
    "lerna",
    "lefthook",
    "gulp",
    "grunt",
    "eslint",
    "prettier",
    "jest",
    "vitest",
    "mocha",
    "ava",
    "playwright",
    "cypress",
    "webpack",
    "rollup",
    "vite",
    "babel",
    "postcss",
    "tailwindcss",
    "next",
    "tsc",
    "commitlint",
    "stylelint",
    "uv",
    "pip",
    "pip3",
    "poetry",
    "pipenv",
    "hatch",
    "pdm",
    "rye",
    "pytest",
    "tox",
    "nox",
    "pylint",
    "flake8",
    "mypy",
    "pre-commit",
    "cargo",
    "rake",
    "bundle",
    "rspec",
    "rubocop",
    "rails",
    "composer",
    "phpunit",
    "phpstan",
    "psalm",
    "gradle",
    "gradlew",
    "mvn",
    "mvnw",
    "scons",
    "ant",
    "hg",
    "sbt",
    "lein",
    "clj",
    "clojure",
    "stack",
    "cabal",
    "mix",
    "dotnet",
    "msbuild",
    "swift",
    "xcodebuild",
    "pod",
    "fastlane",
    "just",
    "task",
    "terraform",
    "tofu",
    "terragrunt",
    "snakemake",
    "vagrant",
    "docker-compose",
    "podman-compose",
    "devbox",
    "mise",
    "asdf",
  ]),
  po = /^--(?:version|help)$/,
  js = {
    go: new Set(["generate", "run", "test", "build", "install", "get", "vet", "tool"]),
    deno: new Set(["task", "test", "bench", "lint", "fmt", "check"]),
    docker: new Set(["compose", "build", "buildx"]),
    podman: new Set(["compose", "build"]),
    nix: new Set([
      "develop",
      "run",
      "build",
      "shell",
      "flake",
      "eval",
      "profile",
      "bundle",
      "print-dev-env",
      "fmt",
      "repl",
    ]),
    node: new Set(["--run", "--test"]),
  },
  mo = {
    python: new Set(["-W", "-X", "--check-hash-based-pycs"]),
    pypy: new Set(["-W", "-X"]),
    node: new Set([
      "-e",
      "--eval",
      "-p",
      "--print",
      "-r",
      "--require",
      "--import",
      "--loader",
      "--experimental-loader",
      "-C",
      "--conditions",
      "--input-type",
      "--title",
    ]),
    ruby: new Set(["-e", "-r", "--require", "-I", "-C", "-E"]),
    perl: new Set(["-e", "-E", "-M", "-m", "-I"]),
    php: new Set([
      "-r",
      "-d",
      "--define",
      "-c",
      "--php-ini",
      "-B",
      "-R",
      "-F",
      "-E",
      "-z",
      "--zend-extension",
      "-f",
      "--file",
    ]),
    osascript: new Set(["-l", "-s"]),
  };
function en(e, n) {
  switch (e) {
    case "node":
    case "nodejs":
      return /^(?:-e|--eval|-p|--print)$/.test(n) || /^-[a-zA-Z]*[ep]$/.test(n);
    case "python":
    case "pypy":
      return /^-[bBdEhiIOPqRsSuvVx]*[cm]/.test(n);
    case "perl":
      return /^-[acfgnpsStTuUwWXl0-9]*[eE]$/.test(n);
    case "ruby":
      return /^-[acdhlnpsSUvwy]*e$/.test(n);
    case "php":
      return /^-[aeHilmnqsvw]*[rRBE]$/.test(n);
    case "osascript":
    case "rscript":
    case "erb":
      return n === "-e";
    default:
      return !1;
  }
}
var qs = /\bimport\b|__import__/,
  Ao = /\bexec(?:file)?\b|\beval\b/,
  zs = /\bimport\b|__import__|\bexec\b/,
  Vs = /^(?:noglob|nocorrect|repeat|-)$/,
  Ks = /disable|enable/i,
  Zs = /\$(?=['"])|\\\n|['"\\]/g;
function $e(e) {
  let n = e.text;
  return n.slice(n.lastIndexOf("/") + 1).toLowerCase();
}
function Xs(e) {
  return e.replace(/^(python|pypy|perl|ruby|php|lua|node|nodejs|ksh|tclsh|wish)[0-9.]+t?$/, "$1");
}
var Js = /^[\/$]|^~(?=\/|$)/,
  Ys = /^[\/$]|^~(?![+-])/,
  je = /^[\/~$]/;
function ke(e, n = Ys) {
  return Js.test(e) || (n.test(e) && !X(ai, { safe: !0 }));
}
var $o = /^(?:''|""|\$''|\$"")+/,
  Ho = /^(?:\$?")?\$(?=[\w{(\[@*#?!$-])/,
  Qs = /^(\$?")?\$\{(?:!?\w+(?:\[[^\]]*\])?|[@*#?$!-]):?[-=+](.*)$/s,
  er = /^"?\$\{([A-Za-z_]\w*)(\[[@*]\])?:?\+"\$\{\1\2\}"\}"?$/,
  tr = 6,
  go = /^~(?:\/|\}|$)/,
  Oo = /^(?:\$?")?\$(?:[#?$-]|[0-9@*!]"?(?:""|'')*(?!$|[\/}"]))/,
  nr =
    /^(?:\$?")?\$([A-Za-z_]\w*)((?:["'\\]|\$["'0-9@*#?$!-]|\$[A-Za-z_]\w*(?!\w)|\$\[[^\]]*\]|\$\{[^{}]*(?:\$\{[^{}]*\}[^{}]*)*\}|\$\([^()]*(?:\([^()]*\)[^()]*)*\)|`(?:[^`\\]|\\.)*`)+\w)?/;
function Io(e, n) {
  let o = nr.exec(e);
  if (o === null) return !1;
  let d = n === void 0 ? null : /^\$([A-Za-z_]\w*)/.exec(n);
  return o[2] !== void 0 || (d !== null && L(o, 1).length < L(d, 1).length);
}
function Co(e, n, o = 0, d = !1) {
  if (o > tr) return !0;
  let r = Qs.exec(e);
  if (r === null || L(r, 2).startsWith("}")) return !1;
  let _ = r[1] === void 0 && !d,
    h = L(r, 2).replace(_ ? $o : /^(?:"")+/, "");
  return !(
    /^"?[\/`]/.test(h) ||
    (Ho.test(h) && !Io(h) && !Oo.test(h) && !(Co(h, n, o + 1, !_) && X(qt, { safe: !0 }))) ||
    (_ && /^(?:['\\]|\$['"])\//.test(h)) ||
    (_ && go.test(L(r, 2))) ||
    (n && go.test(h))
  );
}
function Ge(e, n = !1) {
  if (e.nestedInQuotes === !0 && !er.test(pe(e.raw))) return !0;
  let o = e.text[0];
  if (o !== "~" && o !== "$" && o !== "<" && o !== ">") return !1;
  let d = pe(e.raw),
    r = d.replace($o, "");
  return (
    (o === "~"
      ? /^(?:~|["'\\]|\$['"])/.test(d) && qe(d, "/") !== qe(e.text, "/")
      : o === "$"
        ? /^(?:\$?["'])?\\?\$/.test(r) && (!Ho.test(r) || Io(r, e.text) || Oo.test(r) || Co(r, n))
        : !/^[<>]\(/.test(r)) && X(an, { safe: !0 })
  );
}
function bt(e, n) {
  let o = n.startsWith("~") ? { ...e, text: n, raw: "\\" + n } : { ...e, text: n },
    d = e.text.slice(0, e.text.length - n.length),
    r = pe(e.raw),
    _ = "",
    h = 0,
    u = 0;
  while (u < d.length && h < r.length) {
    let k = r.charAt(h);
    if (_ === "") {
      if (k === "'" || k === '"') {
        (_ = k), (h += 1);
        continue;
      }
      if (k === "\\") h += 1;
    } else if (k === _) {
      (_ = ""), (h += 1);
      continue;
    } else if (_ === '"' && k === "\\" && /[$`"\\]/.test(r[h + 1] ?? "")) h += 1;
    if (r[h] !== d[u]) return o;
    (h += 1), (u += 1);
  }
  if (u < d.length) return o;
  let f = r.slice(h),
    g = _ === "" && f.startsWith("~") ? "\\" + f : _ + f;
  return { ...e, text: n, raw: g };
}
function tn(e) {
  return (ke(e.text) || /^[<>]\(/.test(e.text)) && !Ge(e);
}
function ue(e) {
  return e !== void 0 && e.text !== "" && !tn(e) && !e.text.startsWith("-");
}
function At({ program: e, args: n, assignments: o, redirects: d, heredoc: r, piped: _ }, h, u) {
  let A = o.findIndex((w) => $e(w) === "flock"),
    T = A === -1 ? void 0 : pr(o, A),
    I = [
      ...o.filter((w, R) => R !== T?.at),
      ...(/^(?:export|declare|typeset|local|readonly)$/.test(e.text) ? n : []),
    ];
  if (u.cShellsHeld && I.some((w) => fo.test(w.text))) return we(yt, u);
  let N = ko(I, u.shell === "zsh", u.zshNullCommandHeld, be(u));
  if (N !== void 0 && u.standing === void 0) return N;
  let U = o.find((w) => it(w, u));
  if (U !== void 0) return "it names " + U.text;
  let x = hr(o, h, [e, ...n], be(u), u.unexpandedTilde, u.shell);
  if (x !== void 0 && (u.standing === void 0 || No.has(x))) return we(x, u);
  let v = e.text === ":" ? o.findIndex((w) => /^(?:sudo|doas)$/.test($e(w))) : -1;
  if (
    v !== -1 &&
    o.some((w, R) => R > v && (L8e(w.text, "si") || w.text === "--shell" || w.text === "--login"))
  )
    return we(Jt.sudo, u);
  if (T !== void 0) {
    let w = jo(T.text, { redirects: d, heredoc: r, piped: _ }, h, u);
    if (w !== void 0 && u.standing === void 0) return w;
  }
  if (e.text === "setenv" || (e.text === "set" && /^-[a-zA-Z]*x/.test(n[0]?.text ?? ""))) {
    let w = e.text === "setenv" ? 0 : 1,
      R = n[w],
      W =
        R === void 0
          ? []
          : [
              {
                ...R,
                text:
                  R.text +
                  "=" +
                  n
                    .slice(w + 1)
                    .map((M) => M.text)
                    .join(":"),
              },
            ];
    if (u.cShellsHeld && W.some((M) => fo.test(M.text))) return we(yt, u);
    let P = ko(W, !1, u.zshNullCommandHeld, be(u));
    if (P !== void 0) return P;
  }
  if (e.text === "unset" && n.some((w) => w.text.startsWith("GIT_CONFIG")))
    return "it unsets a GIT_CONFIG variable";
  if (e.text === "unset" && n.some((w) => w.text === "PATH")) return "it unsets PATH";
  if (e.expands && !/^\$/.test(e.text))
    return "it runs a command whose name is built by an expansion";
  if (/^\$\(\u2026\)/.test(e.text))
    return "it runs a command held in a variable or produced by another command";
  if (/^\$/.test(e.text)) {
    if (it(e, u)) return "it names " + e.text;
    if (e.text.includes("/") && Ge(e)) {
      let P = st("it runs a file by a relative path", e, u);
      if (P !== void 0) return P;
    }
    let w = /^\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?\//.exec(e.text)?.[1];
    if (w !== void 0 && u.relativeNames?.has(w) === !0) return "it runs a file by a relative path";
    if (/^\$[({](?:CURDIR|PWD)[)}]/.test(e.text)) return "it uses its working directory";
    let R = e.text.replace(/^\$\{[^}]*\}|^\$\([^)]*\)|^\$[A-Za-z_][A-Za-z0-9_]*/, "");
    if (R !== e.text && /^[^\/$].*\//.test(R) && (!R.startsWith("~") || X(ai, { safe: !0 })))
      return "it runs a file by a relative path";
    if (e.nestedInQuotes === !0)
      return we("it runs a command held in a variable or produced by another command", u, !0);
    let W =
      u.make === !0 && /^(?:\$[({][A-Za-z_]+[)}])*\$[({]MAKE[)}]$/.test(e.text)
        ? "make"
        : /:-([^}]+)\}$/.exec(e.text)?.[1];
    if (W === void 0) {
      if (u.fromPayload)
        return "it runs a command held in a variable or produced by another command";
      let P = n.find((G) => !G.text.startsWith("-"));
      if (P !== void 0 && ue(P) && (P.text.includes("/") || /\.[A-Za-z0-9]{1,5}$/.test(P.text))) {
        let G = st("it runs a file by a relative path", P, u);
        if (G !== void 0) return G;
      }
      if (!/^\/(?:.*\/)?[^\/$]+$/.test(R)) return;
      let M = $e(e);
      if (ro(M) && M !== "runuser")
        return Gt(e) && !/[ \t]/.test(e.text)
          ? void 0
          : Vt([{ text: M, quoted: !1, raw: M }, ...n], _, h, u, !0);
    } else e = { ...e, text: W };
  }
  if (e.quoted && /[ \t]/.test(e.text) && !e.text.includes("/")) {
    h.push(e.text);
    return;
  }
  let O = Xs($e(e)),
    H = [e, ...n, ...d.map((w) => w.target)].find((w) => it(w, u));
  if (H !== void 0) return "it names " + H.text;
  if (e.text.includes("/") && !tn(e) && !e.text.endsWith("/")) {
    let w = st("it runs a file by a relative path", e, u);
    if (w !== void 0) return w;
  }
  if (u.standing === void 0 && /(?:^|[^$])\{[-+]?\d*[.\/#%+]{0,4}\}/.test(e.text))
    return "it runs a file by a relative path";
  if (u.cShellsHeld && xo.test(O)) return we(nn, u);
  if (u.forNameDo && u.standing === void 0) {
    if (O === "function" && n.slice(1).some((W) => W.text === "do" && !W.quoted))
      return "it defines a function whose loop has no ';' or line break before its 'do', so what the loop runs cannot be checked; written with '; do' it can be";
    let w = [e, ...n],
      R = [0, 1, 2].find((W) => {
        let P = w[W];
        return P !== void 0 && !P.quoted && /^(?:for|select|repeat)$/.test(P.text);
      });
    if (R !== void 0) {
      let W = L(w, R).text,
        P = w.slice(R + 2),
        M = W === "repeat" ? -1 : P.findIndex((G) => G.text === "in" && !G.quoted);
      if ((M === -1 ? P : P.slice(0, M)).some((G) => G.text === "do" && !G.quoted))
        return `it runs a '${W}' loop with no ';' or line break before its 'do', so what the loop runs cannot be checked; written with '; do' it can be`;
    }
    if (
      o.some((W) => W.text === "coproc" && !W.quoted) &&
      n.some((W) => W.text === "do" && !W.quoted)
    )
      return "it starts a coprocess whose loop has no ';' or line break before its 'do', so what the loop runs cannot be checked; written with '; do' it can be";
  }
  if (!u.shortLoopLists && (O === "for" || O === "select"))
    return n
      .slice(n.findIndex((R) => R.text === "in") + 1)
      .some((R) => ue(R) && /[\/*?[]/.test(R.text))
      ? "it loops over files by a relative name"
      : void 0;
  if (u.shortLoopLists && _t.test(O)) {
    let w = 0;
    while (w < n.length && !L(n, w).quoted && L(n, w).text !== "in" && lo.test(L(n, w).text))
      w += 1;
    return n.slice(n[w]?.text === "in" ? w + 1 : w).some((W) => ue(W) && /[\/*?[]/.test(W.text))
      ? "it loops over files by a relative name"
      : void 0;
  }
  if (O === "source" || e.text === ".") {
    let w = n[0]?.text === "--" ? n[1] : n[0];
    if (w !== void 0 && ye(w)) {
      if (r !== void 0 && w.text !== "<(\u2026)") {
        h.push(r);
        return;
      }
      return "it runs a shell or interpreter whose program arrives on a pipe, a heredoc or a file descriptor";
    }
    return ue(w) ? "it sources a file by a relative name" : void 0;
  }
  let D = mr(O, n, be(u), u.unexpandedTilde, u.shell);
  if (D === "reads_input") return we(Jt[O], u);
  if (D !== void 0) {
    if (D !== "held") for (let R of D.lines ?? []) h.push(R);
    let w = "it runs " + O + " with a command or file this machine cannot verify";
    if (D !== "held" && D.heldStanding === !0) {
      let R = Yt(w, u);
      if (R !== void 0) return R;
    }
    return D === "held" || D.held
      ? w
      : (D.words ?? []).map((R) => Vt(R, _, h, u)).find((R) => R !== void 0);
  }
  if (Bs.has(O) || _o(O, n) !== void 0)
    return O !== "hg" && n.length > 0 && n.every((w) => po.test(w.text))
      ? void 0
      : "it runs a project tool, such as make or npm";
  let B = O === "rscript" ? Be(O, n, u.rubyAttachedPattern) : void 0;
  if (
    ir.has(O) &&
    !(
      O === "rscript" &&
      (typeof B === "object" ? n.slice(0, n.indexOf(B)) : n).some((w) => w.text === "--vanilla")
    )
  )
    return "it runs " + O;
  if (Me.has(O) || ho.has(O) || (e.text === ":" && T === void 0)) {
    let w = Me.has(O),
      R = e.text !== ":" && (w ? cr(O, n) : ur(O, n, u.rubyAttachedPattern));
    if (!R) {
      for (let { op: P, target: M } of d) {
        if ((P === "<" || P === "<>") && (ue(M) || ye(M)))
          return e.text === ":"
            ? "it reads a compound command's input from a file in the launch directory"
            : "it runs a script by a relative name";
        if (P === "<<<" && Me.has(O)) {
          if (/^\$/.test(M.text.trim()))
            return "it runs a command held in a variable or produced by another command";
          h.push(M.text);
        }
      }
      if (r !== void 0 && Me.has(O)) h.push(r);
    }
    let W = w && !R && r === void 0 && !d.some((P) => /^<(?!>)/.test(P.op) || P.op === "<>");
    if (
      !R &&
      e.text !== ":" &&
      (_ || W || (!Me.has(O) && (r !== void 0 || d.some((P) => P.op === "<<<"))))
    ) {
      if (O === "python" || O === "pypy") return yo(n, u, So(r, d));
      return "it runs a shell or interpreter whose program arrives on a pipe, a heredoc or a file descriptor";
    }
  }
  if (Me.has(O)) return ar(O, n, h, u, { redirects: d, heredoc: r, piped: _ });
  if (O === "python" || O === "pypy") {
    let w = yo(n, u, So(r, d));
    if (w !== void 0) return w;
  } else if (O === "perl") {
    if (
      n.some((w, R) => {
        let W = /^-[acnpsTtwWX]*(?:I([\s\S]*)|[Mm]lib(?:=([\s\S]*)|(\s[\s\S]*))?)$/.exec(w.text);
        return (
          W !== null &&
          (W[1] !== void 0
            ? rt(Ue(n, W[1], R), u)
            : W[3] !== void 0
              ? W[3].trim() !== ""
              : (W[2] ?? "")
                  .split(",")
                  .some((P) => P !== "" && rt({ value: P, tildeLiteral: !0 }, u)))
        );
      })
    )
      return "it runs perl with -I or the lib pragma";
  } else if (O === "ruby") {
    let w = Be("ruby", n, u.rubyAttachedPattern),
      R = typeof w === "object" && n.includes(w) ? n.slice(0, n.indexOf(w)) : n;
    if (
      R.some((W, P) => {
        let M = /^-[acdlnpsvwy]*I(.*)$/.exec(W.text);
        if (M !== null)
          return Ue(R, L(M, 1), P)
            .value.split(":")
            .some(
              (K, Y, J) => (K !== "" || J.length === 1) && rt({ value: K, tildeLiteral: !1 }, u),
            );
        let G = /^(?:-[acdlnpsvwy]*r|--require=?)([\s\S]*)$/.exec(W.text);
        if (G === null) return !1;
        let { value: z } = Ue(R, L(G, 1), P);
        return (
          /^\.\.?\//.test(z) ||
          /^bundler(?:\/+setup(?:\.rb)?)?$/i.test(z) ||
          it({ text: z, quoted: !1, raw: z }, u)
        );
      })
    )
      return "it runs ruby with -I or -r";
  } else if (O === "node" || O === "nodejs") {
    if (
      n.some(
        (W, P) =>
          /^(?:-r|--require|--import|--(?:experimental-)?loader)(?:=|$)/.test(W.text) &&
          !/^(?:\/|node:)/.test(
            W.text.includes("=") ? (W.text.split("=")[1] ?? "") : (n[P + 1]?.text ?? ""),
          ),
      )
    )
      return "it runs node with --require, --import or --loader";
    let w = n.findIndex((W) => /^(?:-e|--eval|-p|--print|-pe|-ep)$/.test(W.text)),
      R =
        w !== -1
          ? n[w + 1]?.text
          : n
              .find((W) => /^--(?:eval|print)=/.test(W.text))
              ?.text.replace(/^--(?:eval|print)=/, "");
    if (R !== void 0 && wr(R))
      return "it runs node code that loads a module by a bare or relative name";
  } else if (O === "php") {
    let w = Er(n, u);
    if (w !== void 0) return w;
  }
  if (ho.has(O) || pri.test(O)) {
    let w = Be(O, n, u.rubyAttachedPattern);
    if (w === "unknown_option")
      return "it runs an interpreter with an option this version does not know";
    if (w !== void 0 && ye(w) && O !== "python" && O !== "pypy")
      return "it runs a shell or interpreter whose program arrives on a pipe, a heredoc or a file descriptor";
    if (w !== void 0 && (w.text === "{}" || ue(w))) return "it runs a script by a relative name";
    return;
  }
  if (
    /^(?:emacs|vim?|nvim|gvim|view|ex)$/.test(O) &&
    n.some((w, R) => {
      let W = /^(?:--?script|--load|-l|-S|-u)(?:=([\s\S]*))?$/.exec(w.text),
        P = W === null ? void 0 : (W[1] ?? n[R + 1]?.text ?? "-");
      return (
        P !== void 0 &&
        !(w.text === "-u" && /^(?:NONE|NORC|DEFAULTS)$/.test(P)) &&
        (P.startsWith("-") ? w.text === "-S" : !ke(P, je) || ze(P, be(u)))
      );
    })
  )
    return "it runs a script by a relative name";
  let q = Us[O];
  if (q !== void 0) {
    if (n.some((w) => w.text === "{}" || (!w.text.startsWith("-") && q.test(w.text) && ue(w))))
      return "it runs a script by a relative name";
    if (
      n.every((w) => w.text.startsWith("-")) &&
      (_ || r !== void 0 || d.some((w) => w.op.startsWith("<")))
    )
      return "it runs a shell or interpreter whose program arrives on a pipe, a heredoc or a file descriptor";
  }
  let j =
    O === "dart"
      ? (n[0]?.text === "run" ? n.slice(1) : n).find((w) => !w.text.startsWith("-"))
      : void 0;
  if (j !== void 0 && j.text.endsWith(".dart") && ue(j))
    return "it runs a script by a relative name";
  if (O === "git") return Sr(n, o, h, be(u), u.unexpandedTilde);
  if (O === "java") {
    let w = n.findIndex((z) => z.text === "-jar"),
      R = n.findIndex((z) => /^(?:-cp|-classpath|--class-path)$/.test(z.text)),
      W =
        R === -1
          ? n.find((z) => z.text.startsWith("--class-path="))?.text.slice(13)
          : n[R + 1]?.text,
      P = R === -1 || (n[R + 1]?.quoted ?? !1),
      M =
        R === -1
          ? (n.find((z) => z.text.startsWith("--class-path="))?.raw ?? "").replace(
              /^(["']?)--class-path=/,
              "$1",
            )
          : (n[R + 1]?.raw ?? ""),
      G = Fo.test(M);
    if (w !== -1) return ue(n[w + 1]) ? "it runs a file by a relative path" : void 0;
    return n.length > 0 && n.every((z) => po.test(z.text))
      ? void 0
      : W !== void 0 &&
          W.split(":").every(
            (z, K, Y) =>
              Se(z, be(u)) &&
              !(
                u.unexpandedTilde &&
                (Et(z, Uo(P, Y, K), vt(u.shell)) ||
                  Rt(z, M, K > 0 ? G : void 0) ||
                  (K === 0 && Mo(M)))
              ),
          )
        ? void 0
        : "it runs java with the working directory on its class path";
  }
  if (O === "eval") {
    h.push((n[0]?.text === "--" ? n.slice(1) : n).map((w) => w.text).join(" "));
    return;
  }
  if (O === "nix-shell" || O === "nix") {
    let w = n.findIndex((R) => /^(?:--run|--command|-c)$/.test(R.text));
    if (w !== -1 && n[w + 1] !== void 0)
      h.push(
        n
          .slice(w + 1)
          .map((R) => R.text)
          .join(" "),
      );
    return _o(O, n) !== void 0 || O === "nix-shell"
      ? "it runs a project tool, such as make or npm"
      : void 0;
  }
  if (O === "trap") {
    let w = n[0]?.text === "--" ? n.slice(1) : n;
    if (w.length >= 2 && !/^-[lp]$/.test(L(w, 0).text) && L(w, 0).text !== "-")
      h.push(L(w, 0).text);
    return;
  }
  if (O === "alias") {
    for (let w of n) {
      let R = w.text.indexOf("=");
      if (R > 0) h.push(w.text.slice(R + 1));
    }
    return;
  }
  if (u.disableHeld) {
    let w = u.fromPayload || u.shell === void 0 || u.shell === "zsh" || !Ro.test(u.shell),
      R = Vs.test(O),
      W = R ? n.findIndex((z) => $e(z) === "disable") : -1,
      P = R && W === -1 ? n.findIndex((z) => $e(z) === "enable") : W,
      M = P === -1 ? O : $e(n[P]);
    if (M === "disable" || (M === "enable" && w))
      return P === -1
        ? `it runs ${M}, which can change how the shell reads the lines after it, so they cannot be checked`
        : `it has ${M} behind ${O === "-" ? "'-'" : O}, where zsh may run it as a command that changes how the shell reads the lines after it, so they cannot be checked`;
    let G = R ? n.findIndex((z) => $e(z) === "emulate") : -1;
    if (
      (O === "emulate" || G !== -1) &&
      n.slice(G + 1).some((z) => Ks.test(z.text.replace(Zs, "")))
    )
      return "it hands emulate a text that names disable or enable, which can change how the shell reads the lines after it, so they cannot be checked";
  }
  if (O === "enable" || O === "hash") {
    let w = n.findIndex((R) => R.text === (O === "enable" ? "-f" : "-p"));
    return w !== -1 && ue(n[w + 1]) ? "it runs a file by a relative path" : void 0;
  }
  if (O === "exec" || O === ":") return;
  if (O === "find") {
    let w = [];
    for (let R = 0; R < n.length; R += 1) {
      if (!/^-(?:exec|execdir|ok|okdir)$/.test(L(n, R).text)) continue;
      let W = R + 1;
      while (W < n.length && L(n, W).text !== ";" && L(n, W).text !== "+") W += 1;
      let P = n.slice(R + 1, W);
      if (P.length === 0) continue;
      let M = Vt(P, !1, h, u);
      w.push(
        L(P, 0).text === "{}" ||
          zt(P, { commandAfterConditional: u.commandAfterConditional }).some(
            (G) => G.program.text === "{}",
          )
          ? "it runs a file by a relative path"
          : M,
      ),
        (R = W);
    }
    return w.find((R) => R !== void 0);
  }
  return;
}
function _o(e, n) {
  let o = js[e];
  if (o === void 0) return;
  return n.find((d) => o.has(d.text.startsWith("--") ? qe(d.text, "=") : d.text))?.text;
}
var or = 4,
  To = "it wraps a command in more than four layers of commands such as find -exec or parallel",
  Xt = "it runs env with -P naming a relative directory",
  Jt = {
    parallel: "it runs parallel with no command of its own",
    script: "it runs script with no command of its own",
    su: "it runs su with no command",
    runuser: "it runs runuser with no command",
    sudo: "it starts a shell through sudo or doas with no command",
  },
  Do = "it is written for csh or tcsh, whose text this machine cannot verify",
  nn = "it may run commands through csh or tcsh, whose text this machine cannot verify",
  yt =
    "it sets SHELL in a way that may point it at csh or tcsh, whose text this machine cannot verify",
  Lo = "it names csh or tcsh, so it may run text this machine cannot verify",
  Po = new Set([Do, nn, yt, Lo]),
  No = new Set([To, Xt, nn, yt, ...Object.values(Jt)]);
function we(e, n, o = No.has(e)) {
  if (o) n.standing?.push(e);
  return e;
}
function st(e, n, o) {
  if (o.standing !== void 0 && Ge(n)) {
    we(e, o, !0);
    return;
  }
  return e;
}
function Vt(e, n, o, d, r = !1) {
  let _ = (d.nesting ?? 0) + 1;
  if (_ > or) return we(To, d);
  if (e.length === 0) return;
  let h = [
      ...(r ? [] : [{ program: L(e, 0), args: e.slice(1), assignments: [] }]),
      ...zt(e, { commandAfterConditional: d.commandAfterConditional }).filter(
        (f) => r || f.args.length !== e.length - 1,
      ),
    ],
    u = [];
  for (let f of h) {
    let g = At({ ...f, redirects: [], piped: n }, o, { ...d, nesting: _ });
    if (g !== void 0 && d.standing === void 0) return g;
    u.push(g);
  }
  return u.find((f) => f !== void 0);
}
var ir = new Set(["bun", "deno", "tsx", "ts-node", "lua", "rscript", "r", "bb"]);
function be(e) {
  return e.relativeNamedValues === !1 ? void 0 : e.relativeNames;
}
function Se(e, n) {
  let o = ke(e);
  if (n === void 0) return o;
  return o && !ze(e, n);
}
function ze(e, n) {
  if (n === void 0) return !1;
  let o = /^\$\{?([A-Za-z_][A-Za-z0-9_]*)/.exec(e)?.[1],
    d = e.replace(/^\$\{[^}]*\}|^\$\([^)]*\)|^\$[A-Za-z_][A-Za-z0-9_]*/, "");
  return (o !== void 0 && n.has(o)) || (d !== e && /^[^\/~$].*\//.test(d));
}
function Et(e, n, o) {
  if (e.startsWith("~")) return n || /^~[+-]?\d+(?:\/|$)/.test(e);
  return (
    e.startsWith("$") &&
    (sr.test(e) || (e.includes("${") && e.includes("~") && (n || !o || !rr.test(e))))
  );
}
var sr = /[})\]]~|\$(?:[A-Za-z_][A-Za-z0-9_]*|[0-9@*#?$!-])~/;
function vt(e) {
  return !e || /^(?:bash|rbash|sh|dash|ash|(?:pd|lo|o|m|r)?ksh[0-9]*|yash|posh)$/i.test(e);
}
var rr = /^\$\{[^}:=+?\/#%"'\\-]+:?[-+=]~(?:\/[^}"'\\$`]*)?\}[^~"'\\$`{}]*$/;
function Rt(e, n, o) {
  return e.startsWith("$") && (o ?? !/^"?\$[A-Za-z_{(]/.test(n));
}
var Fo = /'[^']*\$|\\\$|\$(?![A-Za-z_{(])/;
function Mo(e) {
  let n = 0;
  for (let o = 0; o < e.length; o += 1) {
    let d = e[o];
    if (d === "\\") {
      if (n > 0 && e[o + 1] === ":") return !0;
      o += 1;
    } else if (n > 0 && (d === "'" || d === '"')) {
      let r = e.indexOf(d, o + 1);
      if (r === -1 || e.slice(o + 1, r).includes(":")) return !0;
      o = r;
    } else if (e.startsWith("${", o)) (n += 1), (o += 1);
    else if (n > 0 && d === "}") n -= 1;
    else if (n > 0 && d === ":") return !0;
  }
  return !1;
}
function Uo(e, n, o) {
  return e || o > 0 || (n.length > 1 && !L(n, 0).includes("/"));
}
function Ue(e, n, o) {
  return n !== ""
    ? { value: n, tildeLiteral: !0 }
    : { value: e[o + 1]?.text ?? "", tildeLiteral: e[o + 1]?.quoted ?? !1 };
}
function rt({ value: e, tildeLiteral: n }, o) {
  return (
    (n && e.startsWith("~")) ||
    !Se(e, be(o)) ||
    (o.make === !0 && /^\$[({](?:CURDIR|PWD)[)}]/.test(e)) ||
    it({ text: e, quoted: !1, raw: e }, o)
  );
}
function ye(e) {
  return (
    e !== void 0 &&
    /^(?:\/dev\/(?:stdin|fd\/\d+)|\/proc\/(?:self|\d+)\/fd\/\d+|-|[<>]\(\u2026\))$/.test(e.text)
  );
}
function it(e, n) {
  if (n.roots.length === 0) return !1;
  let o = e.text;
  if (/^\$(?:HOME|\{HOME\})(?=\/|$)/.test(o)) o = n.home + o.replace(/^\$(?:HOME|\{HOME\})/, "");
  else if (/^~[A-Za-z0-9._-]*(?=\/|$)/.test(o)) o = n.home + o.replace(/^~[A-Za-z0-9._-]*/, "");
  if (!o.startsWith("/")) return !1;
  let d = Os.normalize(o);
  return n.roots.some((r) => j1t(d, r));
}
function ar(e, n, o, d, r) {
  let h = r.piped || r.heredoc !== void 0 || r.redirects.some((g) => g.op.startsWith("<")),
    u = (g) => (h && !/^\$/.test(g.text.trim()) ? jo(g.text, r, o, d) : fr(g, o)),
    f = !1;
  for (let g = 0; g < n.length; g += 1) {
    let k = L(n, g),
      S = k.text;
    if (S === "--") {
      let T = n[g + 1];
      if (T === void 0) return;
      return f
        ? u(T)
        : !ke(T.text) || Ge(T)
          ? st("it runs a script by a relative name", T, d)
          : void 0;
    }
    if (e === "fish") {
      let T = /^(?:-C|--init-command(?:=([\s\S]*))?)$/.exec(S);
      if (T !== null) {
        let I = T[1] !== void 0 ? { ...k, text: T[1] } : n[g + 1],
          N = I === void 0 ? void 0 : u(I);
        if (N !== void 0 && d.standing === void 0) return N;
        g += T[1] !== void 0 ? 0 : 1;
        continue;
      }
    }
    if (Bo(e, S) && !S.startsWith("--command=")) {
      if (e === "pwsh" && /^-e/i.test(S)) return "it hands pwsh an encoded command";
      (f = !0), (g += Qt(e, S));
      continue;
    }
    if (S.startsWith("--command=")) return u({ ...k, text: S.slice(10) });
    if (/^--(?:rcfile|init-file)=/.test(S)) {
      if (!Se(S.slice(S.indexOf("=") + 1), be(d))) {
        let T = Yt(wo(e), d);
        if (T !== void 0) return T;
      }
      continue;
    }
    let A = Qt(e, S);
    if (A > 0) {
      let T = n[g + 1];
      if (
        ((g += A),
        /^--(?:rcfile|init-file)$/.test(S) &&
          T !== void 0 &&
          (!Se(T.text, be(d)) || (T.text.startsWith("$") && Ge(T, !0))))
      ) {
        let I = Yt(wo(e), d);
        if (I !== void 0) return I;
      }
      continue;
    }
    if (S.startsWith("-") || S.startsWith("+")) continue;
    if (f) {
      let T = u(k);
      if (!d.shortLoopLists)
        return e === "pwsh" && g + 1 < n.length
          ? (T ??
              u({
                ...k,
                text: n
                  .slice(g)
                  .map((N) => N.text)
                  .join(" "),
              }))
          : T;
      if (e !== "pwsh" || g + 1 === n.length) return T;
      let I = u({
        ...k,
        text: n
          .slice(g)
          .map((N) => N.text)
          .join(" "),
      });
      return T ?? I;
    }
    return ye(k)
      ? "it runs a shell whose program arrives on a pipe, a heredoc or a file descriptor"
      : ue(k)
        ? st("it runs a script by a relative name", k, d)
        : void 0;
  }
  return;
}
var lr = new Set(["bash", "sh", "dash", "ash", "ksh", "mksh", "zsh", "rbash"]);
function wo(e) {
  return "it runs " + e + " with an rc file by a relative name";
}
function Yt(e, n) {
  if (n.standing !== void 0 && X(an, { safe: !0 })) {
    we(e, n, !0);
    return;
  }
  return e;
}
function Qt(e, n) {
  if (/^--(?:rcfile|init-file)$/.test(n)) return 1;
  if (lr.has(e)) {
    let o = /^[-+]([a-zA-Z]+)$/.exec(n);
    if (o === null) return 0;
    if (e === "zsh" || e === "ksh" || e === "mksh")
      return (e === "zsh" ? /o$/ : /[oO]$/).test(L(o, 1)) ? 1 : 0;
    return (L(o, 1).match(/[oO]/g) ?? []).length;
  }
  if (e === "fish")
    return /^(?:[+-]O|\+o|-C|--init-command|-p|--profile|-d|--debug|-D|--debug-stack-frames|-f|--features)$/.test(
      n,
    )
      ? 1
      : 0;
  if (e === "pwsh")
    return /^-(?:o|of|outputformat|ex|ep|executionpolicy|wd|workingdirectory|config|configurationname|custompipename|if|inp|inputformat|settings|settingsfile|w|windowstyle|v|version)$/i.test(
      n,
    )
      ? 1
      : 0;
  return n === "-o" || n === "+o" || n === "-O" || n === "+O" ? 1 : 0;
}
function dr(e, n) {
  let o = new Set();
  for (let d = 0; d < n.length; d += 1) {
    let r = L(n, d).text;
    if (r === "--") break;
    if (r.startsWith("-") || r.startsWith("+")) {
      let _ = Qt(e, r);
      for (let h = 1; h <= _; h += 1) o.add(d + h);
      d += _;
    }
  }
  return o;
}
function cr(e, n) {
  let o = dr(e, n),
    d = n.findIndex((h, u) => !o.has(u) && !/^[-+]./.test(h.text)),
    r = d === -1 ? n : n.slice(0, d);
  if (r.some((h) => Bo(e, h.text)))
    return (
      (d !== -1 || r.some((h) => /^--command=./.test(h.text))) &&
      !(e === "pwsh" && n[d]?.text === "-")
    );
  let _ = e !== "fish" && e !== "pwsh" && r.some((h) => L8e(h.text, "s"));
  return d !== -1 && !ye(n[d]) && !_;
}
function Bo(e, n) {
  return e === "pwsh"
    ? /^-(?:c|command|cwa|commandwithargs|e|ec|encodedcommand)$/i.test(n)
    : L8e(n, "c") || /^--command(?:=|$)/.test(n);
}
function ur(e, n, o) {
  let d = Be(e, n, o, !1);
  return (
    n.some((r) => en(e, r.text)) ||
    (/^(?:[gnm]?awk|g?sed)$/.test(e) && n.some((r) => !r.text.startsWith("-"))) ||
    (typeof d === "object" && !ye(d))
  );
}
function fr(e, n) {
  if (/^\$/.test(e.text.trim()))
    return "it hands a shell a command held in a variable or produced by another command";
  n.push(e.text);
  return;
}
function jo(e, n, o, d) {
  let { commands: r, unreadable: _ } = wt(e, {
      make: !1,
      commandAfterConditional: d.commandAfterConditional,
      quotedBackslashKept: d.quotedBackslashKept,
      closingBraceHeld: d.closingBraceHeld,
      shortLoopLists: d.shortLoopLists,
      substitutionHeredocs: d.substitutionHeredocs,
    }),
    h = (f) => {
      let g = `it could not be read to the end as shell (${f})`;
      if (d.closingBraceHeld) d.standing?.push(g);
      return g;
    };
  if (_ !== null && !d.shortLoopLists) return h(_);
  let u = r
    .map((f) =>
      At(
        f.program.text === ":" && f.args.length === 0 && f.redirects.length === 0
          ? f
          : {
              ...f,
              redirects: [...f.redirects, ...n.redirects.filter((g) => g.op.startsWith("<"))],
              heredoc: f.heredoc ?? n.heredoc,
              piped: f.piped || n.piped,
            },
        o,
        { ...d, fromPayload: !0, shell: d.closingBraceHeld ? "zsh" : d.shell },
      ),
    )
    .find((f) => f !== void 0);
  return _ === null ? u : h(_);
}
function hr(e, n, o, d, r, _) {
  let h = Array(e.length + 1),
    u = Array(e.length + 1).fill(!1),
    f = Array(e.length + 3).fill(!1);
  for (let I = e.length - 1; I >= 0; I -= 1) {
    let N = L(e, I).text,
      U = /^(?:-[iv0]*[uCP]|--unset|--chdir)$/.test(N) ? 2 : 1,
      x = /^-[iv0]*P/.test(N) ? Ue(e, N.replace(/^-[iv0]*P/, ""), I) : void 0,
      v = /^-[iv0]*P./.test(N)
        ? L(e, I).raw.replace(/^(["']?)-[iv0]*P/, "$1")
        : (e[I + 1]?.raw ?? ""),
      O = x !== void 0 && Fo.test(v);
    (f[I] =
      N.startsWith("-") &&
      ((x !== void 0 &&
        !x.value
          .split(":")
          .every(
            (q, j, w) =>
              Se(q, d) &&
              !(
                r &&
                (Et(q, Uo(x.tildeLiteral, w, j), vt(_)) ||
                  Rt(q, v, j > 0 ? O : void 0) ||
                  (j === 0 && Mo(v)))
              ),
          )) ||
        f[I + U])),
      (h[I] = /^(?:-S.|--split-string=)/.test(N)
        ? N.replace(/^(?:-S|--split-string=)/, "")
        : h[I + 1]);
    let H = /^-[0oprtx]+a([\s\S]*)$/.exec(N),
      D = /^(?:-a|--arg-file)$/.test(N)
        ? e[I + 1]?.text
        : N.startsWith("--arg-file=")
          ? N.slice(11)
          : N.startsWith("-a") && N.length > 2
            ? N.slice(2)
            : H !== null
              ? H[1] || e[I + 1]?.text
              : void 0,
      B = /^(?:-a|--arg-file)$/.test(N) || (H !== null && !H[1]) ? (e[I + 1]?.quoted ?? !1) : !0,
      F =
        /^(?:-a|--arg-file)$/.test(N) || (H !== null && !H[1])
          ? (e[I + 1]?.raw ?? "")
          : L(e, I).raw.replace(/^(["']?)(?:--arg-file=|-[0oprtx]*a)/, "$1");
    u[I] = (D !== void 0 && (!Se(D, d) || (r && (Et(D, B, vt(_)) || Rt(D, F))))) || u[I + 1];
  }
  let g = e.map((I) => I.text.slice(I.text.lastIndexOf("/") + 1).toLowerCase()),
    k = g.indexOf("xargs"),
    S =
      k === -1
        ? []
        : C(
            e.slice(k + 1).flatMap((I, N, U) => {
              let x = /^-[0oprtx]*([IJi])([\s\S]*)$/.exec(I.text);
              if (x === null)
                return /^--replace(?:=|$)/.test(I.text) ? [I.text.split("=")[1] ?? "{}"] : [];
              return x[1] === "i"
                ? [
                    "{}",
                    ...(x[2] === "" ? [] : [L(x, 2)]),
                    ...(L(x, 2).includes("=") ? [I.text.split("=")[1]] : []),
                  ]
                : [x[2] || U[N + 1]?.text].filter((v) => v !== void 0);
            }),
          ),
    A = S.length > 64 || o.some((I) => S.some((N) => I.text.includes(N)));
  g.forEach((I, N) => {
    if (I === "env" && h[N + 1] !== void 0) n.push(h[N + 1]);
  });
  let T = g.map((I, N) => {
    if (I === "env") return !L(e, N).text.startsWith("-") && f[N + 1] ? Xt : void 0;
    if (I !== "xargs") return;
    return A
      ? "it runs what xargs splices into the command from its input"
      : u[N + 1]
        ? "it runs xargs with its arguments read from a file by a relative name"
        : void 0;
  });
  return T.find((I) => I === Xt) ?? T.find((I) => I !== void 0);
}
function pr(e, n) {
  let o = e.slice(n + 1),
    d = o.findIndex((h, u) => !h.text.startsWith("-") && !jt.has(o[u - 1]?.text ?? "")),
    r = d === -1 ? "" : (o[d + 1]?.text ?? ""),
    _ = /^(?:-c|--command)$/.test(r) ? o[d + 2] : void 0;
  if (_ !== void 0) return { at: n + d + 3, text: _.text };
  return r.startsWith("--command=") ? { at: n + d + 2, text: r.slice(10) } : void 0;
}
var Kt = new Set([
    "-j",
    "-P",
    "-a",
    "-S",
    "-C",
    "-N",
    "-n",
    "-L",
    "-s",
    "-I",
    "-U",
    "-d",
    "-E",
    "-J",
    "-D",
    "--jobs",
    "--max-procs",
    "--arg-file",
    "--sshlogin",
    "--sshloginfile",
    "--slf",
    "--colsep",
    "--max-replace-args",
    "--max-args",
    "--max-lines",
    "--max-chars",
    "--delimiter",
    "--eof",
    "--halt",
    "--halt-on-error",
    "--joblog",
    "--results",
    "--res",
    "--delay",
    "--timeout",
    "--retries",
    "--tmpdir",
    "--workdir",
    "--wd",
    "--tagstring",
    "--env",
    "--rpl",
    "--load",
    "--memfree",
    "--memsuspend",
    "--nice",
    "--limit",
    "--termseq",
    "--basefile",
    "--bf",
    "--return",
    "--profile",
    "--transferfile",
    "--tf",
    "--block",
    "--blocksize",
    "--block-size",
    "--recstart",
    "--recend",
    "--compress-program",
    "--header",
    "--id",
    "--semaphorename",
    "--semaphoretimeout",
    "--st",
    "--shellquote-ignore",
  ]),
  bo = new Set([
    "-t",
    "-F",
    "-E",
    "--echo",
    "-O",
    "--log-out",
    "-I",
    "--log-in",
    "-B",
    "--log-io",
    "-T",
    "--log-timing",
    "-m",
    "--logging-format",
    "-o",
    "--output-limit",
  ]);
function kt(e, n, o = !1) {
  let d = 0;
  while (d < e.length && L(e, d).text.startsWith("-")) {
    let r = L(e, d).text;
    d += n.has(r) || (o && /^-[A-Za-z]{2,}$/.test(r) && n.has("-" + r.at(-1))) ? 2 : 1;
  }
  return e.slice(d);
}
function mr(e, n, o, d, r) {
  let _ = (u) => (u >= 0 && u < n.length ? { words: [n.slice(u)] } : void 0),
    h = (u) =>
      u.filter(
        (f, g) =>
          f.length > 0 &&
          u.findIndex((k) => k.length === f.length && k.every((S, A) => S === f[A])) === g,
      );
  switch (e) {
    case "su":
    case "runuser": {
      let u = n.flatMap((k, S) => {
          let A = /^(?:-[flmpPT]*c|--(?:session-)?command(?==|$))=?([\s\S]*)$/.exec(k.text);
          return A === null ? [] : [A[1] !== "" ? L(A, 1) : n[S + 1]?.text];
        }),
        f = n.some((k, S) => {
          let A = /^(?:-[flmpPT]*s|--shell)(?:=?([\s\S]+))?$/.exec(k.text);
          if (A === null) return !1;
          if (A[1] === void 0 && n[S + 1] === void 0) return d;
          let { value: T, tildeLiteral: I } = Ue(n, A[1] ?? "", S),
            N = d && A[1] !== void 0 && /^-[flmpPT]*s=/.test(k.text) ? "=" + T : T,
            U = (A[1] === void 0 ? (n[S + 1]?.raw ?? "") : k.raw).replace(
              /^(["']?)(?:-[flmpPT]*s|--shell)=?/,
              "$1",
            );
          return (
            (d && Et(N, I, vt(r))) || (d && Rt(N, U)) || (d ? !Se(N, o) : !ke(N, je) || ze(N, o))
          );
        });
      if (u.length === 0) {
        if (
          (e === "runuser" && n.some((S) => /^(?:-[flmpPT]*u|--user(?:=|$))/.test(S.text))) ||
          (n.length > 0 && n.every((S) => /^(?:--version|--help|-V|-h)$/.test(S.text)))
        )
          return;
        let k = n.filter(
          (S, A) =>
            !S.text.startsWith("-") &&
            !/^(?:-[flmpPT]*[sgGwu]|--shell|--group|--supp-group|--whitelist-environment|--user)$/.test(
              n[A - 1]?.text ?? "",
            ),
        );
        return k.length <= 1
          ? "reads_input"
          : f
            ? "held"
            : { words: [[{ text: "sh", quoted: !1, raw: "sh" }, ...k.slice(1)]] };
      }
      let g = u.filter((k) => k !== void 0);
      return { lines: g, held: g.length < u.length || f };
    }
    case "watch": {
      let u = C(
        [
          /^(?:-n|--interval|-d|--differences|-q|--equexit)$/,
          /^(?:-[a-zA-Z]*[nq]|--interval|--equexit)$/,
        ].map((f) => {
          let g = 0;
          while (g < n.length && L(n, g).text.startsWith("-")) g += f.test(L(n, g).text) ? 2 : 1;
          return g;
        }),
      ).filter((f) => f < n.length);
      return u.length === 0
        ? void 0
        : {
            lines: u.map((f) =>
              n
                .slice(f)
                .map((g) => g.text)
                .join(" "),
            ),
          };
    }
    case "script": {
      let u = n.findIndex((S) => /^(?:-[a-zA-Z]*c|--command)$/.test(S.text));
      if (u !== -1) {
        let S = n[u + 1]?.text;
        return S === void 0 ? "held" : { lines: [S] };
      }
      let f = n.filter((S) => !S.text.startsWith("-"));
      if (f.length < 2)
        return n.length > 0 && n.every((S) => /^(?:--version|--help|-V|-h)$/.test(S.text))
          ? void 0
          : "reads_input";
      let g = kt(n, bo),
        k = kt(n, bo, !0);
      if (g.length <= 1 || k.length <= 1) return "reads_input";
      return { words: h([f.slice(1), n.slice(n.indexOf(L(f, 0)) + 1), g.slice(1), k.slice(1)]) };
    }
    case "dotenv":
      return "held";
    case "direnv": {
      if (n[0]?.text !== "exec") return;
      let u = n[1];
      return u === void 0 || !Se(u.text, o) || Ge(u) ? { ..._(2), heldStanding: !0 } : _(2);
    }
    case "op": {
      if (n[0]?.text !== "run") return;
      let u = n.findIndex((g) => /^--env-file(?:=|$)/.test(g.text));
      if (u !== -1) {
        let g = L(n, u).text.includes("=") ? L(n, u).text.slice(11) : (n[u + 1]?.text ?? "");
        if (!Se(g, o)) return "held";
      }
      let f = n.findIndex((g) => g.text === "--");
      return f === -1 ? void 0 : _(f + 1);
    }
    case "hyperfine": {
      let u = [],
        f = /^(?:-p|--prepare|-s|--setup|-c|--cleanup|--conclude)$/,
        g =
          /^(?:-w|--warmup|-r|--runs|-m|--min-runs|-M|--max-runs|-n|--command-name|--export-\w+|--output|--shell|--sort|-u|--time-unit|-D|--parameter-step-size)$/,
        k = [];
      for (let S = 0; S < n.length; S += 1) {
        let A = L(n, S).text;
        if (f.test(A)) u.push(n[S + 1]?.text ?? ""), (S += 1);
        else if (/^(?:-L|--parameter-list)$/.test(A))
          k.push(...(n[S + 2]?.text ?? "").split(",")), (S += 2);
        else if (/^(?:-P|--parameter-scan)$/.test(A)) S += 3;
        else if (g.test(A)) S += 1;
        else if (!A.startsWith("-")) u.push(A);
      }
      return {
        lines: [
          u.join(`
`),
          ...(u.length > 1 ? u : []),
          ...k,
        ],
      };
    }
    case "parallel": {
      let u = n.filter((U) => !U.text.startsWith("-") && U.text !== ":::");
      if (u.length === 0) return "reads_input";
      let f = n.findIndex((U) => !U.text.startsWith("-")),
        g = n.slice(f),
        k = g.findIndex((U) => /^::::?\+?$/.test(U.text)),
        S = g.filter((U) => !/^::::?\+?$/.test(U.text)),
        A = kt(n, Kt),
        T = kt(n, Kt, !0);
      if ([A, T].some((U) => U.length === 0 || /^::::\+?$/.test(L(U, 0).text)))
        return "reads_input";
      let I = new Set(
          n.filter(
            (U, x) => Kt.has(n[x - 1]?.text ?? "") && /^\{[-+]?\d*[.#%+]{0,4}\}$/.test(U.text),
          ),
        ),
        N = (U) => {
          let x = U.findIndex((v) => !I.has(v));
          return x === -1 ? [] : U.slice(x);
        };
      return {
        words: h([
          N(u),
          N(S),
          A.filter((U) => !/^::::?\+?$/.test(U.text)),
          T.filter((U) => !/^::::?\+?$/.test(U.text)),
        ]),
        lines:
          k === 0 || [A, T].some((U) => /^:::\+?$/.test(L(U, 0).text)) ? S.map((U) => U.text) : [],
      };
    }
    default:
      return;
  }
}
function Be(e, n, o, d = !0) {
  if (e === "php") {
    let h = mo.php;
    for (let u = 0; u < n.length; u += 1) {
      let f = L(n, u).text,
        g = /^(?:-[fF]|--file)(?:=?([\s\S]+))?$/.exec(f);
      if (g !== null) return g[1] !== void 0 ? bt(L(n, u), g[1]) : n[u + 1];
      if (!f.startsWith("-") || f === "-" || f === "--") break;
      if (h.has(f)) u += 1;
    }
  }
  if (/^(?:[gnm]?awk|g?sed)$/.test(e)) {
    let h = e.endsWith("awk"),
      u = h ? /^-[a-zA-Z]*[fE]$/ : /^-[a-zA-Z]*f$/,
      f = h ? /^-[fE]./ : /^-f./,
      g = h ? /^-[bcCghIkMnNOPrsStV]*[fE](?=[\s\S])/ : /^-[abnErsuz]*f(?=[\s\S])/,
      k;
    for (let S = 0; S < n.length; S += 1) {
      let A = L(n, S).text;
      if (u.test(A)) return n[S + 1];
      if (f.test(A)) return bt(L(n, S), A.slice(2));
      if (A.startsWith("--file=")) return bt(L(n, S), A.slice(7));
      if (!d || ue(k) || ye(k) || k?.text === "{}") continue;
      let T = A === "--file" ? A : g.exec(A)?.[0];
      if (T !== void 0 && X(an, { safe: !0 }))
        k = T === "--file" ? n[S + 1] : bt(L(n, S), A.slice(T.length));
    }
    return k;
  }
  let r = mo[e] ?? new Set(),
    _ = !1;
  for (let h = 0; h < n.length; h += 1) {
    let u = L(n, h).text;
    if (u === "--") return n[h + 1];
    if (u === "-" || !u.startsWith("-")) return u === "-" ? n[h] : _ ? "unknown_option" : n[h];
    if (en(e, u)) return;
    if (e === "ruby" && u === "-F") {
      let f = n[h + 1];
      if (!o || (f !== void 0 && !f.text.startsWith("-") && !ye(f) && (f.text === "" || tn(f))))
        h += 1;
      continue;
    }
    if (r.has(u)) {
      h += 1;
      continue;
    }
    if ([...r].some((f) => f.length === 2 && u.length > 2 && u.startsWith(f))) continue;
    if (u.startsWith("--") && u.includes("=")) continue;
    if (!gr[e]?.test(u)) _ = !0;
  }
  return;
}
var gr = {
    python: /^-[bBdEhiIOPqRsSuvVxE]+$|^--(?:version|help)$/,
    pypy: /^-[bBdEhiIOqRsSuvVx]+$/,
    node: /^--(?:enable-source-maps|no-warnings|no-deprecation|throw-deprecation|trace-warnings|trace-deprecation|pending-deprecation|experimental-strip-types|expose-gc|no-addons|preserve-symlinks|frozen-intrinsics|disallow-code-generation-from-strings|jitless|version|help)$|^-[civ]$/,
    ruby: /^-[acdhlnpsSTUvwWy0]+$|^-F|^--[a-z][a-z-]*$/,
    perl: /^-(?:[acfgnpsStTuUvwWX]|l[0-7]*|0[0-7]*|i\S*)+$/,
    osascript: /^-i$/,
    rscript: /^--[a-z][a-z-]*$/,
    php: /^-[aeHilmnqsvw]+$|^--[a-z-]+$/,
  },
  _r = new Set([
    "assert",
    "async_hooks",
    "buffer",
    "child_process",
    "cluster",
    "console",
    "constants",
    "crypto",
    "dgram",
    "diagnostics_channel",
    "dns",
    "domain",
    "events",
    "fs",
    "http",
    "http2",
    "https",
    "inspector",
    "module",
    "net",
    "os",
    "path",
    "perf_hooks",
    "process",
    "punycode",
    "querystring",
    "readline",
    "repl",
    "stream",
    "string_decoder",
    "sys",
    "timers",
    "tls",
    "trace_events",
    "tty",
    "url",
    "util",
    "v8",
    "vm",
    "wasi",
    "worker_threads",
    "zlib",
    "test",
    "sqlite",
  ]);
function wr(e) {
  for (let n of e.matchAll(
    /(?:\brequire\s*(?:\?\.)?\s*\(|\bimport\s*\(|\bimport\s+(?:[\w*{}\s,]+\s+from\s+)?|\bfrom\s+|\bcreateRequire\b[^'"]*)\s*['"]([^'"]+)['"]/g,
  )) {
    let o = L(n, 1);
    if (o.startsWith("/") || o.startsWith("node:")) continue;
    if (!_r.has(qe(o, "/"))) return !0;
  }
  return /\bcreateRequire\b/.test(e);
}
function ko(e, n, o, d) {
  for (let r of e) {
    let _ = /^([A-Za-z_][A-Za-z0-9_]*)(?:\[[^\]]*\])?\+?=([\s\S]*)$/.exec(r.text);
    if (_ === null) continue;
    let h = L(_, 1),
      u = L(_, 2),
      f = (k) =>
        k === "." ||
        !ke(k) ||
        /^\$\{?PWD\b|^\$\(/.test(k) ||
        (ze(k, d) && !new RegExp(`^\\$\\{?${h}\\b`).test(k)),
      g = (k) => /^\$/.test(k) && !new RegExp(`^\\$\\{?(?:${h}|HOME|PATH)\\b`).test(k);
    if (trn.includes(h)) {
      if (u.split(":").some((k) => f(k) || g(k)))
        return `it sets ${h} with the working directory or a relative entry on it`;
    } else if (n && /^(?:path|fpath|manpath|cdpath)$/.test(h)) {
      let k = /^\(([\s\S]*)\)$/.exec(u)?.[1];
      if ((k === void 0 ? [u] : vo(k)).some(f))
        return `it sets ${h} with the working directory or a relative entry on it`;
    } else if (h === "PHPRC" || h === "PHP_INI_SCAN_DIR") {
      let k = h === "PHPRC" ? [u] : u.split(":").filter((S) => S !== "");
      if (u !== "" && k.some(f))
        return `it sets ${h} to a php.ini location in the working directory`;
    } else if (
      Ls(h, o) ||
      /^GIT_CONFIG_(?:COUNT|KEY_\d+|VALUE_\d+|PARAMETERS|GLOBAL|SYSTEM)$/.test(h)
    )
      return `it sets ${h}, which makes a shell, an interpreter or git load what it names`;
    else if (Ds.test(h)) {
      let k = u.split(/[\s=]+/).find((S) => (uo.test(S) && !ke(S, je)) || ze(S, d));
      if (k !== void 0)
        return uo.test(k) && !ke(k, je)
          ? `it sets ${h}, which a tool runs or loads, to a file in the working directory (${k})`
          : `it sets ${h}, which a tool runs or loads, to ${k}, which may name a file in the working directory (a variable in it is set to a relative value, or a relative path follows one)`;
    }
  }
  return;
}
var br = "it runs git with an exec path in the launch directory (git-* commands come from there)",
  kr =
    "it runs git with an exec path this check cannot confirm is absolute (git-* commands come from there; write it out from '/')";
function Sr(e, n, o, d, r) {
  if (
    n.some(
      (h) =>
        /^(?:env|-i|--ignore-environment|-u|--unset)$/.test(
          h.text.slice(h.text.lastIndexOf("/") + 1),
        ) || h.text.startsWith("GIT_CONFIG"),
    )
  )
    return "it runs git with the environment that switches its repository hooks off cleared or edited";
  let _;
  for (let h = 0; h < e.length; h += 1) {
    let u = L(e, h).text,
      f;
    if (u === "-c" || u === "--config-env") (h += 1), (f = e[h]?.text);
    else if (u.startsWith("--config-env=")) f = u.slice(13);
    else if (/^-c./.test(u)) f = u.slice(2);
    else if (/^--exec-path=(?!\/)/.test(u))
      if (!r) {
        if (!u.startsWith("--exec-path=~")) return br;
      } else
        _ = u.startsWith("--exec-path=~")
          ? "it runs git with an exec path in the launch directory (git-* commands come from there; this '~' is not your home directory)"
          : kr;
    if (f === void 0) {
      if (/^(?:bisect|submodule|rebase)$/.test(u)) {
        let A = e.slice(h + 1),
          T = A.findIndex((I) => /^(?:run|foreach|-x|--exec)$/.test(I.text));
        if (T !== -1 && A[T + 1] !== void 0) {
          let I = A.slice(T + 1),
            N = I.map((U) => U.text).join(" ");
          if ((o.push(N), r)) {
            let U = L(A, T).text,
              x;
            if (u === "bisect" && U === "run") x = I.map((v) => v.raw).join(" ");
            else if (u === "submodule" && U === "foreach") {
              let v = I.findIndex((O) => !/^(?:-q|--quiet|--recursive)$/.test(O.text));
              if (v !== -1) x = [L(I, v).text, ...I.slice(v + 1).map((O) => O.raw)].join(" ");
            }
            if (x !== void 0 && x !== N) o.push(x);
          }
        }
        break;
      }
      continue;
    }
    let g = f.indexOf("="),
      k = g === -1 ? f : f.slice(0, g),
      S = g === -1 ? "" : f.slice(g + 1);
    if (/^core\.hookspath$/i.test(k)) {
      if (!/^(?:\/|~\/)/.test(S) || /^~[+-]/.test(S))
        return "it runs git with core.hooksPath set on the command line";
    } else if (/^include(?:if\.[^=]*)?\.path$/i.test(k) && !Se(S, d))
      return "it runs git with an include path set on the command line";
    else if (ze(S, d))
      return `it runs git with ${k} set on the command line to ${S}, which may name a file in the working directory`;
    else if (
      S.startsWith("!") ||
      (S.includes("/") && !ke(S, je)) ||
      /^(?:core\.(?:fsmonitor|sshcommand|askpass|editor|pager|gitproxy)|credential\.helper|diff\.external|gpg\.(?:\w+\.)?program|sequence\.editor|uploadpack\.packobjectshook)$/i.test(
        k,
      )
    )
      return `it runs git with ${k} set on the command line to something that runs from the checkout`;
  }
  return _;
}
var yr =
  /^(?:auto_prepend_file|auto_append_file|include_path|extension_dir|(?:zend_)?extension|opcache\.(?:preload|file_cache)|ffi\.preload|phar\.cache_list|sendmail_path|sqlite3\.extension_dir)$/;
function Er(e, n) {
  let o = Be("php", e, n.rubyAttachedPattern),
    d = typeof o === "object" ? e.indexOf(o) : -1,
    r = e.findIndex((f) => f.text === "--"),
    _ =
      typeof o === "object" && d !== -1 && !/^(?:-[fF]|--file)$/.test(e[d - 1]?.text ?? "")
        ? e.slice(0, d)
        : e.filter((f, g) => g !== d && (r === -1 || g < r)),
    h = (f, g) => Ue(_, f.replace(/^=/, ""), g);
  return _.some((f, g) => {
    let k = /^(?:-[zc]|--zend-extension=?|--php-ini=?)(.*)$/.exec(f.text);
    if (k !== null) return rt(h(L(k, 1), g), n);
    let S = /^(?:-d|--define=?)(.*)$/.exec(f.text);
    if (S === null) return !1;
    let { value: A } = h(L(S, 1), g),
      T = A.indexOf("="),
      I = (T === -1 ? A : A.slice(0, T)).trim(),
      N = T === -1 ? "1" : A.slice(T + 1);
    if (!yr.test(I)) return !1;
    let U = (x) => rt({ value: x, tildeLiteral: !0 }, n);
    if (I === "include_path") return N.split(":").some(U);
    if (/^(?:zend_)?extension$/.test(I) && !N.includes("/")) return !1;
    return N !== "" && U(N);
  })
    ? "it runs php with -z, -c or a -d setting that loads a file"
    : void 0;
}
function So(e, n) {
  let o = [
    ...(e === void 0 ? [] : [e]),
    ...n.filter((d) => d.op === "<<<").map((d) => d.target.text),
  ];
  return o.length > 0
    ? o.join(`
`)
    : void 0;
}
function Zt(e) {
  return e !== void 0 && Ao.test(e)
    ? "it runs python with a heredoc or herestring program that mentions exec, eval or execfile"
    : void 0;
}
function yo(e, n, o) {
  let r = Be("python", e, n.rubyAttachedPattern),
    _ = e.findIndex((f) => f === r || en("python", f.text));
  if (
    (_ === -1 ? e : e.slice(0, e[_] === r ? _ : _ + 1)).some((f) =>
      /^-[bBdEhIOPqRsSuvVx]*i/.test(f.text),
    )
  )
    return "it runs python with -i";
  let u = !1;
  for (let f = 0; f < e.length; f += 1) {
    let g = L(e, f).text;
    if (g === "-" || ye(e[f]))
      return u ? Zt(o) : "it runs python with -m, -c or a program on stdin, without -P or -I";
    if (g === "--" && u && (e[f + 1] === void 0 || L(e, f + 1).text === "-" || ye(e[f + 1])))
      return Zt(o);
    if (!g.startsWith("-") || g === "--") return;
    if (g.startsWith("--")) {
      if (g === "--version" || g === "--help") return;
      if (g === "--check-hash-based-pycs") f += 1;
      continue;
    }
    for (let k = 1; k < g.length; k += 1) {
      let S = g.charAt(k);
      if (S === "I" || S === "P") {
        if (!n.runsTextHeld) return;
        u = !0;
        continue;
      }
      if (S === "V" || S === "h") return;
      if (S === "W" || S === "X") {
        if (k === g.length - 1) f += 1;
        break;
      }
      if (S === "m")
        return u ? void 0 : "it runs python with -m, -c or a program on stdin, without -P or -I";
      if (S === "c") {
        let A = k < g.length - 1 ? g.slice(k + 1) : (e[f + 1]?.text ?? "");
        if (!n.runsTextHeld)
          return zs.test(A)
            ? "it runs python with -m, -c or a program on stdin, without -P or -I"
            : void 0;
        if (Ao.test(A)) return "it runs python with -c code that mentions exec, eval or execfile";
        return !u && qs.test(A)
          ? "it runs python with -m, -c or a program on stdin, without -P or -I"
          : void 0;
      }
    }
  }
  return u ? Zt(o) : "it runs python with -m, -c or a program on stdin, without -P or -I";
}
var vr =
    /^[ \t]*-?(?:s?include|load)[ \t]+(?!=)([^\n]*)$|^[ \t]*\.[ \t]*[ds-]?include[ \t]*("[^\n]*)$|^[ \t]*@(?:include|load)[ \t]*("[^\n]*)$/gm,
  Go = "(?:[gbp]|gnu)?",
  St = new RegExp(`^${Go}(?:make|[gnm]?awk)$`, "i"),
  Rr = new RegExp(`^${Go}make$`, "i"),
  Ar = /^(?:[gbp]|gnu|re|d|s)?make(?:pp|-[0-9.]+)?$/i;
function qo(e) {
  return e.replace(/: (?:quote the brace|write |name the program)[\s\S]*?(?=\)?$)/, "");
}
function $r(e) {
  let n = Vo(e).program;
  return n.slice(n.lastIndexOf("/") + 1);
}
function Hr(e) {
  let { program: n, options: o } = Vo(e),
    d = e.trim().split(/[ \t]+/)[0] ?? "";
  return (
    d === "" ||
    (/^[\w.+/-]+$/.test(n) &&
      !/(?:^|\/)env$/i.test(n) &&
      /(?:^|\/)env$/i.test(d) === /(?:^|\/)env$/.test(d) &&
      o.every((r) => /^(?:-S|-i|--|-[PuC]|--unset|--chdir|[A-Za-z_][A-Za-z0-9_]*=.*)$/.test(r)))
  );
}
function Vo(e) {
  let n = e.trim().split(/[ \t]+/),
    o = 0,
    d = [];
  if (/(?:^|\/)env$/.test(n[0] ?? "")) {
    o = 1;
    while (o < n.length && (L(n, o).startsWith("-") || /^[A-Za-z_][A-Za-z0-9_]*=/.test(n[o])))
      d.push(n[o]), (o += /^-[A-Za-z]*[PuC]$|^--(?:unset|chdir)$/.test(n[o]) ? 2 : 1);
  }
  return { program: n[o] ?? "", options: d };
}
var Or = /\bCLAUDE_PROJECT_DIR\b/i,
  Ir = /^[ \t]*#.*$/gm,
  Ko = "bot_protected_tengu_plumed_heron",
  Zo = "bot_protected_tengu_keen_cerf",
  Xo = "bot_protected_tengu_composed_falcon",
  Jo = "bot_protected_tengu_amber_dunlin",
  Yo = "bot_protected_tengu_banded_kingfisher",
  Qo = "bot_protected_tengu_quiet_fieldfare",
  ei = "tengu_fluttering_scone",
  ti = "bot_protected_tengu_mossy_chipmunk",
  ni = "bot_protected_tengu_ochre_kittiwake",
  oi = "bot_protected_tengu_misty_sprout",
  ii = "bot_protected_tengu_sequential_pond",
  si = "bot_protected_tengu_quiet_anvil",
  on = "it is a makefile, and what make would run from it cannot be checked here",
  sn = "it is an awk script, and what awk would run from it cannot be checked here",
  rn = "it is a make script, and make can run commands this check does not see",
  ri = "bot_protected_tengu_validated_cupcake",
  ai = "tengu_federated_hearth",
  li = "bot_protected_tengu_glittery_pond",
  di = "bot_protected_tengu_plaited_osier",
  an = "tengu_composed_kite";
function ci(e, n, o, d, r = {}) {
  let h = (e.includes(0) ? Buffer.from(e.filter((D) => D !== 0)) : e).toString("utf8"),
    u = h.indexOf(`
`),
    f = h.startsWith("#!") ? h.slice(2, u === -1 ? void 0 : u) : "",
    g = $r(
      r.makeHooksHeld !== !1
        ? f.replace(/^([ \t]*(?:[^ \t]*\/)?)env(?=[ \t]|$)/i, (D, B) => `${B}env`)
        : f,
    );
  if (r.makeHooksHeld !== !1 && (d === void 0 || d === null) && St.test(g))
    return Rr.test(g) ? on : sn;
  let k =
      d !== void 0 && d !== null
        ? /^(?:bash|sh|zsh|dash|ash|ksh|mksh|rbash|fish)$/i.test(d)
        : g === "" || Ro.test(g) || St.test(g),
    S = h.startsWith("#!") ? (u === -1 ? "" : h.slice(u + 1)) : h,
    A = r.quotedBackslashKept !== !1,
    T = r.closingBraceHeld !== !1,
    I = r.unexpandedTilde !== !1,
    N =
      f +
      `
` +
      (k ? Cr(S, A) : h.replace(Ir, "")),
    U = Yg(N),
    x = C(n)
      .flatMap((D) => Ps(D, o))
      .find((D) =>
        new RegExp(`(?<![\\w./~$-])${Wo(Yg(D))}${D.endsWith("/") ? "" : "(?![\\w.-])"}`).test(U),
      );
  if (x !== void 0) return `it names ${x.replace('"', "")}`;
  if (Or.test(U)) return "it reads $CLAUDE_PROJECT_DIR";
  if (Ns.test(U) || (k && Fs.test(U))) return "it uses its working directory";
  if (r.histcharsHeld !== !1 && Ms.test(h.replace(/\$(?=['"])|\\\n|['"\\]/g, "")))
    return "it names zsh's histchars, which can make zsh run lines that look like comments";
  let v = (d ?? g).toLowerCase(),
    O = r.cShellsHeld !== !1;
  if (O && xo.test(v)) return Do;
  if (
    /^t?csh$/.test(v) &&
    Array.from(S.matchAll(/^[ \t]*set[ \t]+path[ \t]*=[ \t]*\(([^)\n]*)\)/gm)).some((D) =>
      vo(L(D, 1)).some((B) => B === "." || !/^[\/~$]/.test(B)),
    )
  )
    return "it sets path with the working directory or a relative entry on it";
  let H;
  try {
    let D = {
        roots: C(n),
        home: o,
        fromPayload: !1,
        shell: v,
        quotedBackslashKept: A,
        zshNullCommandHeld: r.zshNullCommandHeld !== !1,
        closingBraceHeld: T,
        rubyAttachedPattern: r.rubyAttachedPattern !== !1,
        forNameDo: r.forNameDo !== !1,
        cShellsHeld: O,
        commandAfterConditional: r.commandAfterConditional !== !1,
        runsTextHeld: r.runsTextHeld !== !1,
        shortLoopLists: r.shortLoopLists !== !1,
        relativeNamedValues: r.relativeNamedValues,
        disableHeld: r.disableHeld !== !1,
        substitutionHeredocs: r.substitutionHeredocs !== !1,
        unexpandedTilde: I,
      },
      B = St.test(g),
      F = B && (r.makeHooksHeld !== !1 || T) && d !== void 0 && d !== null;
    H = (k ? (xt(S, B, D) ?? (F ? xt(S, !1, D) : void 0)) : void 0) ?? Dr(f, D);
  } catch {
    H = "it could not be read as shell";
  }
  if (H !== void 0) return H;
  if (O && k) {
    let D = Eo(N).replace(/\\[xXuU]0*([0-9a-fA-F]{1,2})|\\0*([0-7]{1,3})/g, (w, R, W) =>
        String.fromCharCode(R !== void 0 ? parseInt(R, 16) : parseInt(W ?? "0", 8) & 255),
      ),
      B = Eo(D)
        .replace(/\\[abefnrtv]/g, " ")
        .replace(/\$(?=['"])|["']/g, "")
        .replace(/\\c-?.(?=t?csh|bsd-csh)/gi, " ")
        .replace(/\\/g, ""),
      F = /\$\([^()\n]*\)|`[^`\n]*`/g,
      q = B.replace(/\$\{\w+\}/g, ""),
      j = q.replace(/\$\{[^-=+?{}\n]*[-=+?]([^{}\n]*)\}/g, "$1");
    if (
      [
        N,
        N.replace(/\$[=~^]?\w+\[(?:"[^"\n]*"|'[^'\n]*')\]/g, ""),
        D.replace(/\\/g, ""),
        N.replace(/\$[^({$\n]/g, ""),
        N.replace(/\\\n/g, "").replace(/\$[^({$\n]/g, ""),
        B.replace(/\$\{\w+\}/g, " "),
        We(B),
        We(q),
        We(j),
        We(q.replace(/\$\{[^{}\n]*[-=+?]([^-=+?{}\n]*)\}/g, "$1")),
        We(q.replace(F, "")),
        We(j.replace(F, "")),
      ].some((w) => Ws.test(w))
    )
      return Lo;
  }
  if (T && (d === void 0 || d === null) && Ar.test(g)) return rn;
  if (T && !Hr(f))
    return "it has a #! line this check cannot read: name the program by its path, or after env with no options";
  if (St.test(g) && Tr(N))
    return "it includes another build file, plugin or awk source by a relative name";
  return;
}
function Cr(e, n) {
  let o = [],
    d = 0;
  for (let [r, _] of co(e, { quotedBackslashKept: n })) o.push(e.slice(d, r)), (d = _);
  return (o.push(e.slice(d)), o.join(""));
}
function Tr(e) {
  for (let n of e.matchAll(vr)) {
    let o = (n[1] ?? n[2] ?? n[3] ?? "")
      .trim()
      .replace(/^"|"$/g, "")
      .split(/[ \t]+/)
      .filter(Boolean);
    if (o.length === 0 || o.some((d) => !/^(?:\/|~\/|\$\(HOME\)|\$\{HOME\}|"\/|'\/|<)/.test(d)))
      return !0;
  }
  return !1;
}
function Dr(e, n) {
  let o = [],
    d = [];
  for (let r of wt(e, {
    commandAfterConditional: n.commandAfterConditional,
    quotedBackslashKept: n.quotedBackslashKept,
    closingBraceHeld: n.closingBraceHeld,
    shortLoopLists: n.shortLoopLists,
  }).commands)
    At(r, o, {
      roots: [],
      home: "",
      fromPayload: !1,
      standing: d,
      quotedBackslashKept: n.quotedBackslashKept,
      zshNullCommandHeld: n.zshNullCommandHeld,
      closingBraceHeld: n.closingBraceHeld,
      rubyAttachedPattern: n.rubyAttachedPattern,
      forNameDo: n.forNameDo,
      cShellsHeld: n.cShellsHeld,
      commandAfterConditional: n.commandAfterConditional,
      runsTextHeld: n.runsTextHeld,
      shortLoopLists: n.shortLoopLists,
      disableHeld: n.disableHeld,
      substitutionHeredocs: !1,
      unexpandedTilde: n.unexpandedTilde,
    });
  return (
    d[0] ??
    C(o)
      .map((r) => xt(r, !1, { ...n, fromPayload: !0 }, 1))
      .find((r) => r !== void 0)
  );
}
function xt(e, n, o, d = 0) {
  let { commands: r, unreadable: _ } = wt(e, {
      make: n,
      commandAfterConditional: o.commandAfterConditional,
      quotedBackslashKept: o.quotedBackslashKept,
      closingBraceHeld: o.closingBraceHeld,
      shortLoopLists: o.shortLoopLists,
      substitutionHeredocs: o.substitutionHeredocs,
    }),
    h = [],
    u = new Set(o.relativeNames);
  for (let { program: f, args: g, assignments: k } of r) {
    let S = /^(?:export|declare|typeset|local|readonly)$/.test(f.text) ? [...k, ...g] : k;
    for (let A of S) {
      let T = /^([A-Za-z_][A-Za-z0-9_]*)=([\s\S]+)$/.exec(A.text);
      if (T !== null && !ke(L(T, 2), je)) u.add(L(T, 1));
    }
  }
  for (let f of r) {
    let g = At(f, h, { ...o, make: n, relativeNames: u });
    if (g !== void 0) return g;
  }
  if (_ !== null) return `it could not be read to the end as shell (${_})`;
  for (let f of new Set(h)) {
    let g =
      d >= 3
        ? "it hands shell code to a shell too many layers deep"
        : xt(
            f,
            !1,
            o.relativeNamedValues === !1
              ? { ...o, fromPayload: !0 }
              : { ...o, fromPayload: !0, relativeNames: u },
            d + 1,
          );
    if (g !== void 0) return g;
  }
  return;
}
function Eo(e) {
  return e.replace(/\\\n/g, "").replace(/\$[=~^]?([A-Za-z_]\w*)(?:\[[^\][\s;&|<>]*\])?/g, "${$1}");
}
function We(e) {
  return e.replace(/\$\{[^{}\n]*\}|\$\(\s*\)|`[ \t]*`|\$[1-9@*!-]/g, "").replaceAll("\x00", "");
}
var ln = 128,
  ui = Nt,
  dn = 8,
  Lr = 512,
  Pr = 600,
  Nr = {
    user: "your user settings",
    local: "this folder's settings.local.json",
    flag: "the --settings file",
  };
function cn(e, n, o) {
  let d = n.type === "command" ? `${n.shell ?? o}\x00${n.command}\x00${y(n.args ?? null)}` : n.url;
  return `${e.event}\x00${e.matcher ?? ""}\x00${n.type}\x00${d}\x00${n.if ?? ""}`;
}
function _i(e) {
  return e !== void 0 && e > 0 ? Math.min(e, Pr) : void 0;
}
async function $t(e, n) {
  try {
    let o = await e.realpath(n);
    return J$(o) ? o : n;
  } catch {
    return n;
  }
}
var Fr = { reason: "source_in_sync_root", cause: "the cloud session can change that file" },
  Ht = { reason: "source_in_sync_root", cause: "this machine could not check where that file is" },
  Mr = {
    reason: "sync_root_is_config_dir",
    cause: "a directory the cloud session can write on this machine is a Claude config directory",
  };
async function Wr(e, n) {
  let o = n.opts.sync?.rootReal,
    d = e.source === "local" ? void 0 : n.opts.reachMemory;
  if (
    e.settingsFile === null ||
    (!d?.everInReach.has(e.source) && o === void 0 && n.roots.extraReach.length === 0)
  )
    return null;
  let r = e.settingsFile,
    _ = e.source === "local" ? n.opts.localSettingsLocation : void 0,
    h = _?.current ?? null;
  if (h === null) {
    let U = await wwt(await LGe(r, n.opts.launchDir), n.opts.launchDir, HGe());
    if (U.verdict !== "local") return Ht;
    try {
      h = [U.spelling, await n.deps.realpath(U.spelling)];
    } catch {
      return Ht;
    }
    if (_ !== void 0) (_.current ??= h), (h = _.current);
  }
  let u = [r, ...h, ...(d?.knownSpellings.get(e.source) ?? [])].map(Yg),
    f = E() === "windows",
    g = f ? /[\\/]/ : "/",
    k = [
      ...(o !== void 0 ? [o] : []),
      ...(n.opts.sync?.root !== void 0 ? [n.opts.sync.root] : []),
      ...n.roots.extraReach,
    ].map((U) => (f ? Yg(U).replace(/[\\/]+$/, "") || "/" : Yg(U.replace(/\/+$/, "") || "/")));
  if (k.some((U) => u.some((x) => !Jy(x, U) && Pdt(x, U)))) return Ht;
  let S = k.filter((U) => u.some((x) => Jy(x, U))),
    A = u.flatMap((U) =>
      S.flatMap((x) => (Jy(U, x) ? [U === x ? "" : U.slice(x === "/" ? 1 : x.length + 1)] : [])),
    );
  if (A.length === 0) return d?.everInReach.has(e.source) ? Ht : null;
  let T = C([n.roots.configHomeReal, n.opts.configHome].map(Yg));
  if (
    S.some(
      (U) => T.some((x) => U === x || Pdt(U, x) || Pdt(x, U)) || U.split(g).includes(".claude"),
    )
  )
    return Mr;
  let N = A.every((U) => U.split(g).some((x) => x.startsWith(".")));
  return e.source === "local" && N ? null : Fr;
}
function fi(e) {
  return Object.entries(e.hooks).flatMap(([n, o]) =>
    (o ?? []).flatMap((d) =>
      d.hooks.map((r) => ({ source: e, event: n, matcher: d.matcher, hook: r })),
    ),
  );
}
function hi(e, n) {
  let o = e.trim().split(/ +/);
  return n === null ? o.length === 1 : (n === "python3" || n === "python") && o.length === 2;
}
function Ur(e) {
  return Lc.includes(e);
}
var Br = new Set(["/usr/bin/env", "/bin/env"]);
function jr(e) {
  let n = e.subarray(0, 512).toString("utf8");
  if (!n.startsWith("#!")) return null;
  let o = n.indexOf(`
`),
    d = n
      .slice(2, o === -1 ? void 0 : o)
      .replace(/^[ \t]+|[ \t]+$/g, "")
      .split(/[ \t]+/),
    r = d[0];
  if (r === void 0 || r === "") return null;
  if (d.some((f) => /[^\x21-\x7e]/.test(f))) return "unjudgeable";
  if (!r.startsWith("/") || un.test(r)) return "unjudgeable";
  let _ = nRl;
  if (!Br.has(Yg(at.normalize(r)))) return d.slice(1).every(_) ? at.normalize(r) : "unjudgeable";
  let h = d[1] === "-S" ? d.slice(2) : d.slice(1),
    u = h[0];
  if (u === void 0 || u.startsWith("-") || u.includes("=") || !h.slice(1).every(_))
    return "unjudgeable";
  if (u.startsWith("/")) return un.test(u) ? "unjudgeable" : at.normalize(u);
  return /^[\w.+-]+$/.test(u) ? null : "unjudgeable";
}
var un = /(?:^|\/)\.\.(?:\/|$)/,
  Gr =
    /^\/dev\/(?:null|zero|full|u?random|tty\d*|pts(?:\/.*)?|ptmx|std(?:in|out|err)|fd(?:\/.*)?|dtracehelper|autofs_nowait)$/;
function wi(e) {
  return e === "local";
}
async function pi(e, n, o = !1, d = !1) {
  if (!PRe(e.event))
    return {
      kind: "held",
      reason: `event_${(Ur(e.event) ? Nzl(e.event) : null) ?? "container_internal"}`,
    };
  let { hook: r } = e;
  if (r.type !== "command" && r.type !== "http")
    return { kind: "held", reason: "kind_unsupported" };
  let _ = wi(e.source.source),
    h = r.cloud === "device" && !_,
    u =
      r.cloud === "device" && _
        ? ' Its "cloud": "device" mark is ignored in settings.local.json.'
        : "",
    f = `"${c2t(r)}" in ${Nr[e.source.source]} does not run for cloud work`,
    g = $zl(e.event, e.matcher);
  if (o)
    return g
      ? { kind: "held", reason: "after_edit" }
      : { kind: "forward", event: e.event, hook: r };
  let { hooksFolderInReach: k } = n,
    S = k || _ ? "" : " Check the script, then move it to ~/.claude/hooks.";
  if (g && r.cloud === "skip") return { kind: "held", reason: "after_edit" };
  if (r.cloud === "skip")
    return {
      kind: "held",
      reason: "author_skip",
      notice: `${f}: its entry is marked "cloud": "skip" or a value this version does not know.`,
    };
  let A,
    T,
    I,
    N = !1,
    U = !1,
    x = !1,
    v = !1,
    O = !1,
    H,
    D,
    B =
      g && h
        ? `${f}: cloud edits change files in the cloud.${n.opts.inRepository ? " Put the hook in the repository's .claude/settings.json." : ""}`
        : void 0;
  if (r.type === "command") {
    let F = await iJa(r, n.reach, n.deps, { resolved: n.resolved });
    if (
      ((U = F.kind === "opaque" && F.reason === "private_dotdir"),
      (x = F.kind === "opaque" && F.reason === "shell_prefix"),
      (v =
        F.kind === "opaque" &&
        (F.reason === "unsupported_platform" || F.reason === "unsupported_shell")),
      F.kind === "unverifiable")
    )
      (N = !0),
        (T = {
          kind: "held",
          reason: "unverifiable_target",
          notice: `${f}: ${F.missing ? "its script is missing" : "this machine could not verify its script"}.`,
          ...(F.missing && { cause: "script_missing" }),
        });
    else if (F.kind === "script_in_reach" || F.kind === "script_outside_reach") {
      N = !0;
      let q = F.kind === "script_in_reach";
      if (((A = F.pinnedTarget), q && !h))
        I = {
          kind: "held",
          reason: "in_reach",
          notice: `${f}: the cloud session can change the hook's script.${S}${u}`,
          ...(k && { noRemedy: !0 }),
        };
      let j = XBn(n.reach),
        w = [
          ...(F.site.form === "exec" && F.site.slot === "arg0" && r.command.startsWith("/")
            ? [un.test(r.command) ? "unjudgeable" : at.normalize(r.command)]
            : []),
          ...(F.interpreter === null ? [jr(F.bytes)].filter((M) => M !== null) : []),
        ],
        R;
      for (let M of w) {
        if (M === "unjudgeable") {
          R = "this machine cannot check the interpreter the hook names";
          break;
        }
        let G = await wwt(await LGe(M, n.opts.launchDir), n.opts.launchDir, HGe()),
          z = G.verdict === "local" ? await n.deps.realpath(G.spelling).catch(() => null) : null;
        if (z === null) {
          R = `its interpreter ${da(M, { maxCodeUnits: 200 })} could not be located on this machine`;
          break;
        }
        if ([M, z].some((K) => j.some((Y) => j1t(K, Y)))) {
          R = `the cloud session can change its interpreter ${da(M, { maxCodeUnits: 200 })}`;
          break;
        }
      }
      if (R === void 0 && F.interpreter === null) {
        let M = qQr(F.bytes);
        if (M !== null && (M === "unjudgeable" || (M.kind !== "absolute" && M.kind !== "env")))
          R = "its interpreter may load code the cloud session can change";
      }
      if (R !== void 0 && !q)
        if (h) O = !0;
        else
          I = {
            kind: "held",
            reason: "interpreter_unvouched",
            notice: `${f}: ${R}.${_ ? "" : " Use bash, python3 or node from your PATH."}${u}`,
          };
      if (((O = O || (q && h)), !q)) {
        let M = X(li, { safe: !0 }),
          G = ci(
            F.bytes,
            [
              n.reach.launchDir,
              n.reach.launchDirReal,
              ...(n.reach.sync !== void 0
                ? [
                    n.reach.sync.rootReal,
                    ...(n.reach.sync.root !== void 0 ? [n.reach.sync.root] : []),
                  ]
                : []),
              ...n.reach.extraReach,
            ].filter((z) => !Gr.test(z)),
            n.deps.home,
            F.interpreter,
            {
              quotedBackslashKept: X(Ko, { safe: !0 }),
              zshNullCommandHeld: X(Xo, { safe: !0 }),
              closingBraceHeld: X(Jo, { safe: !0 }),
              histcharsHeld: X(Yo, { safe: !0 }),
              rubyAttachedPattern: X(Qo, { safe: !0 }),
              forNameDo: X(ti, { safe: !0 }),
              cShellsHeld: X(ni, { safe: !0 }),
              commandAfterConditional: X(oi, { safe: !0 }),
              runsTextHeld: X(ii, { safe: !0 }),
              shortLoopLists: X(ei, { safe: !0 }),
              relativeNamedValues: M,
              disableHeld: X(ri, { safe: !0 }),
              substitutionHeredocs: X(di, { safe: !0 }),
              makeHooksHeld: X(si, { safe: !0 }),
              unexpandedTilde: X(Zo, { safe: !0 }),
            },
          );
        if (G !== void 0 && !h && I === void 0) {
          let z = _ ? qo(G) : G;
          I = {
            kind: "held",
            reason: "loads_from_reach",
            ...(Po.has(G) && { cause: "c_shell" }),
            notice: `${f}: its script may load files the cloud session can change. ${(M ? da(z, { maxCodeUnits: 400 }) : z).replace(/^it /, "The script ")}.${u}`,
            ...((G === on || G === rn) && { cause: "makefile" }),
            ...(G === sn && { cause: "awk" }),
          };
        } else if (G !== void 0 && h) O = !0;
      }
      if (h && n.opts.optInPins !== void 0) {
        let M = `${F.pinnedTarget.realPath}\x00${F.pinnedTarget.sha256}`,
          G = n.opts.optInPins.get(F.pinnedTarget.path);
        if (G === void 0 || (!q && G !== M)) n.opts.optInPins.set(F.pinnedTarget.path, M);
        else if (G !== M)
          (T = {
            kind: "held",
            reason: "unverifiable_target",
            notice: `${f}: its script changed and the cloud session can write to it. Check the file, then restart claude --cloud.`,
          }),
            (A = void 0),
            (O = !1);
      }
      let W = d ? void 0 : (n.deps.findTemplateByDigest ?? sJa)(F.pinnedTarget.sha256),
        P = h && !g ? void 0 : W;
      if (
        h &&
        W !== void 0 &&
        r.args === void 0 &&
        !r.if &&
        !r.async &&
        !r.asyncRewake &&
        !r.once &&
        hi(r.command, F.interpreter)
      )
        H = W.template.id;
      if (P) {
        let { template: M, label: G } = P,
          z = (n.opts.refusedTemplateIds ?? []).includes(M.id),
          K = !z && (n.opts.enabledTemplateIds ?? rJa()).includes(M.id);
        if (z)
          B = g
            ? `${M.filename} is an after-edit hook, so it is not forwarded either: it does not run for this cloud session, only in local ones.`
            : void 0;
        else if (!K)
          B = g
            ? `${M.filename} is not run in the cloud in this version, and as an after-edit hook it is not forwarded either, so it only runs in local sessions.`
            : `${M.filename} is not run in the cloud in this version; it runs on this machine instead.`;
        else if (M.event !== e.event)
          B = `${M.filename} is configured on ${e.event}; the cloud runs it only on ${M.event}, so it runs on this machine instead.`;
        else if (G === "legacy" && !n.opts.allowLegacyTemplateDigests)
          B = `${M.filename} is an older copy of ${M.id}; the cloud will not run it. Update it.`;
        else if (
          r.args !== void 0 ||
          r.if ||
          r.async ||
          r.asyncRewake ||
          r.once ||
          !hi(r.command, F.interpreter)
        )
          B = `${M.filename} is run in a way the cloud cannot reproduce (arguments, a condition, async or once), so it runs on this machine instead.`;
        else if (
          e.matcher !== void 0 &&
          !w9t(e.matcher) &&
          (!mi(e.matcher) || !g0t.test(e.matcher))
        )
          B = void 0;
        else if (!FWs(e.matcher, M.matcher))
          B = `${M.filename} is configured with the matcher "${da(e.matcher ?? "", { maxCodeUnits: 200 })}" and the cloud runs it on "${M.matcher}", so it runs on this machine instead.`;
        else {
          let Y = _i(r.timeout);
          D = {
            entry: {
              wire: {
                template: M.id,
                digest: F.pinnedTarget.sha256,
                event: e.event,
                ...(!w9t(e.matcher) && { matcher: e.matcher }),
                ...(Y !== void 0 && { timeout_s: Y }),
              },
              local: {
                templateId: M.id,
                label: G,
                scriptRealPath: F.pinnedTarget.realPath,
                bytes: F.bytes,
                userMatcher: e.matcher,
                source: e.source.source,
              },
            },
            ...(G === "legacy" && {
              legacyNotice: `${M.filename} is an older copy of ${M.id}; the cloud will run that copy. Update it to get fixes.`,
            }),
            ...(e.matcher !== void 0 &&
              !w9t(e.matcher) &&
              !FWs(M.matcher, e.matcher) && {
                narrowNotice: `${M.filename} is configured with the matcher "${da(e.matcher, { maxCodeUnits: 200 })}"; in the cloud it runs on "${M.matcher}" only.`,
              }),
          };
        }
        if (D === void 0 && g && K)
          B = `${(B ?? `${M.filename} cannot move to the cloud here.`).replace(/(?:, so|; it) (?:it )?runs on this machine instead\.$/, ".").replace(/\.$/, "")}, and as an after-edit hook it is not forwarded either: it runs in local sessions only.`;
      }
    }
  }
  if (D !== void 0) {
    let F = [D.legacyNotice, D.narrowNotice].filter((q) => q !== void 0).join(" ");
    return { kind: "template", entry: D.entry, hook: r, ...(F !== "" && { notice: F }) };
  }
  if (g) return { kind: "held", reason: "after_edit", ...(B !== void 0 && { notice: B }) };
  if (T !== void 0) return T;
  if (e.matcher !== void 0 && !mi(e.matcher)) return { kind: "held", reason: "over_cap" };
  if (e.matcher !== void 0 && !w9t(e.matcher) && !g0t.test(e.matcher))
    return {
      kind: "held",
      reason: "pattern_matcher",
      notice: `"${c2t(r)}" does not run for cloud work: cloud sessions cannot take the pattern matcher "${da(e.matcher, { maxCodeUnits: 200 })}".${_ ? "" : ` List the names to match${u5t.has(e.event) ? `, such as ${Ee}|${xe}` : ""}.`}`,
    };
  if (I !== void 0) return I;
  if (r.type === "command" && !N) {
    if (!h)
      return {
        kind: "held",
        reason: "unpinned_command",
        notice: x
          ? `${f}: it would run through your CLAUDE_CODE_SHELL_PREFIX, which this machine cannot verify.${e.source.source === "user" ? ' Marked "cloud": "device", it runs on this machine, unverified, when the cloud session asks.' : ""}${u}`
          : U
            ? `${f}: its script is in a dot-folder this machine does not read hooks from.${S}${u}`
            : `${f}: this machine cannot verify what the command runs.${k || v || _ ? "" : " Put the command in one script in ~/.claude/hooks."}${u}`,
        ...(x ? { cause: "shell_prefix" } : U && { cause: "dot_folder" }),
        ...((k || v) && { noRemedy: !0 }),
      };
    O = !0;
  }
  return {
    kind: "forward",
    event: e.event,
    hook: r,
    ...(A !== void 0 && { pinnedTarget: A }),
    ...(O && { authorOptIn: !0 }),
    ...(h && { cloudDevice: !0 }),
    ...(H !== void 0 && { templateTwinId: H }),
    ...(B !== void 0 && { notice: B }),
  };
}
function mi(e) {
  return e.length <= Lr && !/[\p{Cc}\p{Cf}]/u.test(e);
}
function gi(e) {
  return `${e} is configured more than once; the cloud runs it once.`;
}
function qr() {
  return {
    forwarded: [],
    templates: [],
    held: [],
    heldCounts: { after_edit: 0, kind_unsupported: 0, plugin: 0, managed: 0, other: 0 },
    notices: [],
  };
}
async function gus(e, n, o) {
  let d = qr();
  if (e.kind === "none") return d;
  let r = {
      launchDirReal: await $t(o, n.launchDir),
      projectDirReal: await $t(o, n.projectDir),
      configHomeReal: await $t(o, n.configHome),
      extraReach: C(
        (
          await Promise.all(
            [...(n.repoRoot !== void 0 ? [n.repoRoot] : []), ...(n.extraReachRoots ?? [])].map(
              async (v) => {
                let O = await wwt(await LGe(v, n.launchDir), n.launchDir, HGe());
                return O.verdict === "local"
                  ? [v, await $t(o, O.spelling)]
                  : O.verdict === "foreign"
                    ? [O.spelling]
                    : [v, ...bwt(O, n.launchDir)];
              },
            ),
          )
        ).flat(),
      ),
    },
    _ = {
      launchDir: n.launchDir,
      launchDirReal: r.launchDirReal,
      configHomeReal: r.configHomeReal,
      projectDir: n.projectDir,
      projectDirReal: r.projectDirReal,
      ...(n.sync !== void 0 && { sync: n.sync }),
      extraReach: r.extraReach,
    },
    h = {
      opts: n,
      deps: o,
      roots: r,
      reach: _,
      resolved: new Map(),
      hooksFolderInReach: _us([at.join(o.home, ".claude", "hooks")], _),
    },
    u = (v, O, { cause: H, noRemedy: D } = {}) => {
      if (
        (d.held.push({
          event: v.event,
          ...(v.matcher !== void 0 && { matcher: da(v.matcher, { maxCodeUnits: 200 }) }),
          source: v.source.source,
          command: c2t(v.hook),
          reason: O,
          ...(H !== void 0 && { cause: H }),
          ...((D || wi(v.source.source) || (O === "after_edit" && !n.inRepository)) && {
            noRemedy: !0,
          }),
        }),
        O === "after_edit")
      )
        d.heldCounts.after_edit += 1;
      else if (O === "kind_unsupported") d.heldCounts.kind_unsupported += 1;
      else d.heldCounts.other += 1;
    },
    f = new Set(),
    g = (v) => {
      if (v !== void 0 && !f.has(v)) f.add(v), d.notices.push(v);
    },
    k = (v) => {
      if (f.delete(v)) d.notices = d.notices.filter((O) => O !== v);
    },
    S = new Map(),
    A = new Map(),
    T = new Map(),
    I = new Set(),
    N = new Set(),
    U = new Map();
  if (
    [n.launchDir, n.configHome, n.sync?.rootReal, n.sync?.root, ...(n.extraReachRoots ?? [])].some(
      (v) => v !== void 0 && !J$(v),
    )
  ) {
    g(
      "Hooks stay on this machine: its launch, config or sync directory is not an absolute path this version can place, so none are offered to the cloud session.",
    );
    for (let v of e.sources) for (let O of fi(v)) u(O, "unverifiable_target");
    return d;
  }
  for (let v of e.sources) {
    let O = await Wr(v, h),
      H = fi(v);
    if (O !== null && H.length > 0)
      g(
        `Hooks from ${da(v.settingsFile ?? "", { maxCodeUnits: 200 })} are not offered to the cloud session: ${O.cause}.`,
      );
    for (let D of H) {
      let B = await pi(D, h, O !== null);
      if (O !== null) {
        u(
          D,
          B.kind === "held" &&
            (B.reason.startsWith("event_") ||
              B.reason === "kind_unsupported" ||
              B.reason === "after_edit")
            ? B.reason
            : O.reason,
          { noRemedy: !0 },
        );
        continue;
      }
      if (B.kind === "held") {
        g(B.notice), u(D, B.reason, B);
        continue;
      }
      let F = B;
      if (F.kind === "template") {
        let { entry: K } = F,
          Y = cn(D, F.hook, o.defaultShell),
          J = U.get(K.local.templateId),
          ee = A.get(Y),
          Z = J !== void 0 && (J.site.matcher ?? "") === (D.matcher ?? ""),
          te = J !== void 0 ? Z : d.templates.length < dn;
        if (ee !== void 0 && te) {
          if ((u(ee.site, "duplicate"), I.add(ee.index), ee.notice !== void 0)) k(ee.notice);
          A.delete(Y);
        }
        if (J !== void 0 && !Z) {
          if (((F = await pi(D, h, !1, !0)), F.kind === "held")) {
            u(D, F.reason, F), g(F.notice);
            continue;
          }
        } else if (J !== void 0) {
          u(J.site, "duplicate");
          let ae = cn(J.site, J.hook, o.defaultShell);
          if (ae !== Y) T.delete(ae);
          if (
            (T.set(Y, { index: J.index, templateId: K.local.templateId }),
            (d.templates[J.index] = K),
            J.notice !== void 0)
          )
            k(J.notice);
          U.set(K.local.templateId, {
            index: J.index,
            site: D,
            hook: F.hook,
            ...(F.notice !== void 0 && { notice: F.notice }),
          }),
            g(gi(K.local.templateId)),
            g(F.notice);
          continue;
        } else if (d.templates.length >= dn) {
          u(D, "over_cap"),
            g(`Only ${dn} templates can run in the cloud session; the rest stay on this machine.`);
          continue;
        } else {
          U.set(K.local.templateId, {
            index: d.templates.length,
            site: D,
            hook: F.hook,
            ...(F.notice !== void 0 && { notice: F.notice }),
          }),
            T.set(Y, { index: d.templates.length, templateId: K.local.templateId }),
            d.templates.push(K),
            g(F.notice);
          continue;
        }
      }
      if (F.kind !== "forward") continue;
      let q = F,
        j = _i(q.hook.timeout),
        w = {
          wire: {
            id: "",
            event: D.event,
            ...(!w9t(D.matcher) && { matcher: D.matcher }),
            kind: q.hook.type,
            ...(j !== void 0 && { timeout_s: j }),
            source: v.source,
            ...(q.hook.if && { has_condition: !0 }),
            ...(q.pinnedTarget !== void 0 && { target_pinned: !0 }),
            ...((q.authorOptIn || (q.cloudDevice && q.hook.type === "command")) && {
              author_opt_in: !0,
            }),
          },
          local: {
            hook: q.hook,
            matcher: D.matcher,
            event: q.event,
            source: v.source,
            ...(q.pinnedTarget !== void 0 && { pinnedTarget: q.pinnedTarget }),
            ...(q.cloudDevice && { cloudOptIn: !0 }),
            ...(q.templateTwinId !== void 0 && { templateTwinId: q.templateTwinId }),
          },
        },
        R = cn(D, q.hook, o.defaultShell),
        W = T.get(R),
        P = (S.get(D.event) ?? 0) < ui,
        M = A.has(R) || (d.forwarded.length < ln && P);
      if (W !== void 0 && M) {
        let K = U.get(W.templateId);
        if (K !== void 0 && K.index === W.index) {
          if ((u(K.site, "duplicate"), K.notice !== void 0)) k(K.notice);
          k(gi(W.templateId)), U.delete(W.templateId);
        }
        N.add(W.index), T.delete(R);
      }
      let G = A.get(R);
      if (G !== void 0) {
        u(G.site, "duplicate");
        let K = d.forwarded[G.index].wire.id;
        if (((d.forwarded[G.index] = { ...w, wire: { ...w.wire, id: K } }), G.notice !== void 0))
          k(G.notice);
        A.set(R, { index: G.index, site: D, ...(q.notice !== void 0 && { notice: q.notice }) }),
          g(q.notice);
        continue;
      }
      if (d.forwarded.length >= ln) {
        u(D, "over_cap"),
          g(
            `Only the first ${ln} hooks are offered to the cloud session; the rest stay on this machine.`,
          );
        continue;
      }
      if (!P) {
        u(D, "over_cap"),
          g(
            `Only the first ${ui} ${D.event} hooks are offered to the cloud session; the rest stay on this machine.`,
          );
        continue;
      }
      let z = S.get(D.event) ?? 0;
      S.set(D.event, z + 1),
        A.set(R, {
          index: d.forwarded.length,
          site: D,
          ...(q.notice !== void 0 && { notice: q.notice }),
        }),
        g(q.notice),
        d.forwarded.push({ ...w, wire: { ...w.wire, id: cJa(n.instanceId, D.event, z) } });
    }
  }
  (d.forwarded = d.forwarded.filter((v, O) => !I.has(O))),
    (d.templates = d.templates.filter((v, O) => !N.has(O)));
  let x = new Map(
    d.templates.map((v) => [`${v.wire.template}\x00${v.wire.event}`, v.wire.template]),
  );
  return (
    (d.forwarded = d.forwarded.filter((v) => {
      let O = v.local.templateTwinId,
        H = O === void 0 ? void 0 : x.get(`${O}\x00${v.wire.event}`);
      if (O === void 0 || H === void 0 || !FWs(kcn(O)?.matcher ?? "", v.local.matcher ?? "*"))
        return !0;
      return (
        d.held.push({
          event: v.wire.event,
          ...(v.local.matcher !== void 0 && {
            matcher: da(v.local.matcher, { maxCodeUnits: 200 }),
          }),
          source: v.local.source,
          command: c2t(v.local.hook),
          reason: "duplicate",
        }),
        (d.heldCounts.other += 1),
        g(
          `"${c2t(v.local.hook)}" is the same script the cloud already runs as ${H}; it is not also run on this machine.`,
        ),
        !1
      );
    })),
    d
  );
}
function bi(e) {
  let n = IBe(e);
  return n === void 0 ? void 0 : { attestation: n, heldBack: qqe(n) };
}
function Kr(e) {
  let n = e.forwarded + e.templateNames.length;
  return `${n === 1 ? "One of your hooks" : `${n} of your hooks`} could run for cloud sessions started from this machine \u2014 run /hooks to decide (nothing from this machine runs for them until you do).`;
}
function Tar(e) {
  return e.CLAUDE_CODE_SHELL_PREFIX?.trim() || void 0;
}
var ki = 30000;
function Zr(e, n, o = async (d) => ({ real: await De(d), aliased: await EPs(d) })) {
  let d = {
    path: e,
    real: null,
    env: n === void 0 ? void 0 : { ...n },
    locate: () => {
      (d.retryAt = void 0),
        o(e).then(
          ({ real: r, aliased: _ }) => {
            if (((d.real = _ ? "unresolvable" : r), _)) d.retryAt = Date.now() + ki;
          },
          (r) => {
            if (((d.real = "unresolvable"), r?.code !== "ENOENT" && r?.code !== "ENOTDIR"))
              d.retryAt = Date.now() + ki;
          },
        );
    },
  };
  return (d.locate(), d);
}
function Xr(e, n = Date.now()) {
  if (e.retryAt !== void 0 && n >= e.retryAt) e.locate?.();
}
function YBn(e) {
  return (
    (e.legacyConfigFile ??= Zr(BS(), oRl(e, IQ()))), Xr(e.legacyConfigFile), e.legacyConfigFile
  );
}
function Aar(e, n, o = (d) => ge(d)?.env) {
  let d = (_) =>
      e.pinnedScopes.has(_) ||
      (_ === "userSettings" && e.everInReach.has("user")) ||
      (_ === "flagSettings" && e.everInReach.has("flag")),
    r =
      n.env !== void 0 &&
      typeof n.real === "string" &&
      n.real !== "unresolvable" &&
      Vr(n.path) &&
      !hv([n.path, n.real], [...e.stickyRoots]);
  return Object.assign(
    {},
    r ? n.env : {},
    ...Es.filter((_) => !kf.has(_) && !d(_)).map((_) => p6o(o(_), _)),
  );
}
function Car(e) {
  return zr() ?? e;
}
function Rar(e, n) {
  let o = setTimeout(e, n);
  return (o.unref(), { clear: () => clearTimeout(o) });
}
function pSi() {
  if (!(E() !== "windows" && zw() && VJs() && !s.CLAUDE_CODE_DISABLE_HOOK_FORWARDING)) return !1;
  if (TKt()) {
    if (!Iar()) return !0;
    return (l("tengu_device_hooks_shelved", { side: p("client") }), !1);
  }
  return (l("tengu_device_hooks_kept_back", { flag: p(_pt), own_flags_loaded: $s() }), !1);
}
function Jr(e) {
  let n = null,
    o = !1,
    d = new Set();
  return {
    state: () => n,
    setState(r) {
      n = o ? null : r;
    },
    async handleForwardedHook(r) {
      if (o) return;
      try {
        let _ = await e.servicer.serve(r, n);
        if (o) return;
        if (_.kind === "silent") {
          if (_.reason === "not_mine" || _.reason === "no_state" || _.reason === "withdrawn")
            e.release(r.requestId);
          return;
        }
        e.respond(r.requestId, _.answer);
      } catch (_) {
        if ((e.logError(_), Aqe(r.callbackId)?.event === "PreToolUse" && !o))
          try {
            e.respond(r.requestId, {
              hookSpecificOutput: {
                hookEventName: "PreToolUse",
                permissionDecision: "deny",
                permissionDecisionReason:
                  "A hook on your machine could not be run for this call (internal error); retry",
              },
            });
          } catch {}
      }
    },
    handleCancelled(r, _) {
      if (o || !e.servicer.cancel(r, _) || _ !== "worker") return;
      for (let h of d) h();
    },
    onStoppedWhileRunning(r) {
      return (d.add(r), () => d.delete(r));
    },
    async dispose() {
      (o = !0), (n = null), d.clear(), e.servicer.cancelAll(), await e.staging.dispose();
    },
  };
}
function mSi({
  launchDir: e,
  memory: n,
  getTools: o,
  respond: d,
  release: r,
  onLine: _,
  trustAccepted: h = _g,
  isMuted: u,
}) {
  let f = () => null,
    g = fNl(pNl(), () => [...(f()?.cloudWritableRoots ?? [e]), ...jUo(e)]),
    k = Ut(() => g.dispose()),
    S = Car(e),
    A = S;
  De(S).then(
    (v) => {
      A = v;
    },
    () => {},
  );
  let T = { ...Gs() };
  PCr(n, YBn(n).env);
  let I = n.senderFor(e),
    N = () => {
      let v = Gs();
      return i_n({
        attached: T,
        beforeSettings: Wc(),
        ownEnv: Aar(I, YBn(n)),
        childrenSee: (O) => Object.hasOwn(v, O),
      });
    },
    U = zn({
      memory: n.servicerFor(e),
      now: Date.now,
      setTimer: Rar,
      trustAccepted: h,
      ...(u && { isMuted: u }),
      judgeSender: bi,
      pin: iYt(),
      staging: g,
      run: (v, O, H) => jp(O.launchDir, () => On(v, O, Hn, H)),
      evaluateCondition: (v, O) => V8i(v, O, o(), O.cwd),
      parseTarget: (v) => {
        let O = N();
        return FEt(v, {
          home: zht(O),
          hookCwd: A,
          projectDir: S,
          defaultShell: m9(),
          shellPrefix: Tar(O),
        });
      },
      emptyTranscriptPath: () => g.placeholder("cloud-transcript.jsonl"),
      defaultTimeoutMs: Vn,
      onLine: (v, O) => _({ line: v, level: O }),
      telemetry: (v) => {
        let O = Qr(v.outcome);
        if (O === "ok") c("device_hooks_serve");
        else if (O === "sad") a("device_hooks_serve", v.outcome);
        else if (O === "bad") m("device_hooks_serve", v.outcome);
        l("tengu_device_hook_served", {
          event: me(v.event),
          kind: me(v.kind),
          outcome: p(v.outcome),
          exit_class: me(v.exitClass),
          duration_ms: v.durationMs,
          translated_paths: v.translatedPaths,
          replay: v.replay,
          blocked: v.blocked,
          staged: v.staged,
          project_frame: v.projectFrame,
          repinned: v.repinned,
          waited_ms: v.waitedMs,
          ...(v.attestation !== void 0 && {
            attestation_mode: p(v.attestation.mode),
            request_attestation: p(v.attestation.status),
            attestation_verdict: p(v.attestation.verdict),
          }),
        });
      },
      debug: (v) => t(v),
      logError: i,
      extraWritableRoots: () => jUo(e),
      hostEnv: N,
      childEnvironment: (v, O) => vPs(v, O, Gs()),
      placePath: gtt,
      resolveProgram: a_n,
      defaultShell: () => m9(),
    }),
    x = Jr({
      servicer: U,
      staging: { dispose: () => (k(), g.dispose()) },
      respond: d,
      release: r,
      logError: (v) => {
        i(v), m("device_hooks_serve", "serve_threw");
      },
    });
  return ((f = x.state), t("[deviceHooks] device hook session created for this attach"), x);
}
var Yr = {
  stageVerifiedBytes: "always",
  unmarkedStartFolder: "private",
  repinChangedScripts: !1,
  wireLabel: "basename",
  denyUnjudgeablePaths: !1,
  runWithUntranslatedPaths: !1,
  timeoutFailsClosed: !1,
};
function hSi({
  launchDir: e,
  memory: n,
  cloudSessionId: o,
  session: d,
  sendControlRequest: r,
  syncRoot: _,
  servingMuted: h,
  onLine: u,
  storageV5: f,
}) {
  let g = iYt().openNoFollow,
    k = De(e).catch(() => e),
    S = Car(e),
    A = _s(e),
    T = A ?? e,
    I = n.senderFor(e),
    N = { ...Gs() };
  PCr(n, YBn(n).env);
  let U = () => {
    let x = Gs();
    return i_n({
      attached: N,
      beforeSettings: Wc(),
      ownEnv: Aar(I, YBn(n)),
      childrenSee: (v) => Object.hasOwn(x, v),
    });
  };
  return Gzl({
    memory: I,
    now: Date.now,
    setTimer: Rar,
    hookFlags: Cn(),
    capture: () => C$r(R$r()),
    buildInventory: ({
      captured: x,
      instanceId: v,
      syncRoot: O,
      reachRoots: H,
      withoutTemplates: D,
    }) => {
      let B = U();
      return gus(
        x,
        {
          instanceId: v,
          launchDir: e,
          projectDir: S,
          configHome: ot(),
          ...(O !== null && { sync: { rootReal: O.real, root: O.root } }),
          inRepository: A !== null,
          ...(T !== e && { repoRoot: T }),
          extraReachRoots: H,
          allowLegacyTemplateDigests: !0,
          refusedTemplateIds: [...D],
          optInPins: I.optInPins,
          reachMemory: I,
          localSettingsLocation: I.localSettingsLocation,
        },
        { realpath: De, open: g, home: zht(B), defaultShell: m9(), shellPrefix: Tar(B) },
      );
    },
    mintInstanceId: () => dJa(),
    displayName: JBn(),
    cloudSessionId: o,
    launchDir: e,
    launchDirReal: () => k,
    realpath: De,
    projectRoot: T,
    syncRoot: async () => {
      let x = _();
      return x === null ? null : { root: x, real: await De(x).catch(() => x) };
    },
    servingMuted: h,
    commonWriteRoots: () => nrt(e),
    scopeWriteRoots: (x, v) => tGe(e, x, v),
    scopeWriteEntries: (x) => eGe(x, e),
    scopeSettingsFile: (x) => En(x) ?? null,
    sendRequest: async (x, { timeoutMs: v, onEchoed: O }) => {
      try {
        return await r(x, { timeoutMs: v, background: !0, ...(O && { onEchoed: O }) });
      } catch (H) {
        let D = ZF(H);
        if (D === "timeout" || D === "aborted")
          throw Error("timeout: no answer from the cloud worker in time");
        if (D === "disconnected" || D === "not_connected")
          throw Error("disconnected: the session stream is not connected");
        throw H;
      }
    },
    ensureConsent: Wzl({
      deps: X_t(f),
      pin: n.consentPin,
      onNotAsked: (x) => {
        l("tengu_device_hooks_consent_notice", {}), u({ line: Kr(x), level: "info" });
      },
      isStoreInReach: (x) => gEn(Y_t(), x, De),
      onUntrustedStore: (x) => {
        let v = zo(Y_t());
        u({
          line:
            x === "writable"
              ? `The saved answer about this machine's hooks is ignored here: this cloud session can itself write ${v}. Decide for it in /hooks.`
              : `The saved answer about this machine's hooks is ignored here: ${v} could not be located to check who can write it. Decide for this session in /hooks.`,
          level: "warning",
        });
      },
    }),
    arm: (x) => d.setState(x),
    onLine: u,
    telemetry: (x) => {
      if (x.trigger === "renewal" && x.outcome === "registered") return;
      let v = {
        held_after_edit: x.heldAfterEdit,
        held_kind_unsupported: x.heldByReason.kind_unsupported ?? 0,
        held_event_runs_locally: x.heldByReason.event_runs_locally ?? 0,
        held_event_later: x.heldByReason.event_later ?? 0,
        held_event_low_value: x.heldByReason.event_low_value ?? 0,
        held_event_container_internal: x.heldByReason.event_container_internal ?? 0,
        held_source_in_sync_root: x.heldByReason.source_in_sync_root ?? 0,
        held_sync_root_is_config_dir: x.heldByReason.sync_root_is_config_dir ?? 0,
        held_unverifiable_target: x.heldByReason.unverifiable_target ?? 0,
        held_in_reach: x.heldByReason.in_reach ?? 0,
        held_interpreter_unvouched: x.heldByReason.interpreter_unvouched ?? 0,
        held_loads_from_reach: x.heldByReason.loads_from_reach ?? 0,
        held_unpinned_command: x.heldByReason.unpinned_command ?? 0,
        held_author_skip: x.heldByReason.author_skip ?? 0,
        held_duplicate: x.heldByReason.duplicate ?? 0,
        held_over_cap: x.heldByReason.over_cap ?? 0,
        held_pattern_matcher: x.heldByReason.pattern_matcher ?? 0,
      };
      switch (
        (l("tengu_device_hooks_client_register", {
          outcome: p(x.outcome),
          trigger: p(x.trigger),
          forwarded: x.forwarded,
          templates: x.templates,
          ...v,
          held_other: x.heldOther,
          accepted: x.accepted,
          ignored: x.ignored,
          attempt: x.attempt,
          after_flags_unanswered: x.afterFlagsUnanswered,
        }),
        x.outcome)
      ) {
        case "registered":
        case "unregistered":
        case "nothing_to_offer":
        case "dormant":
        case "no_consent":
        case "muted":
        case "flag_off":
          c("device_hooks_client_register", { forwarded: x.forwarded });
          break;
        case "not_ready":
        case "stale_epoch":
        case "superseded":
        case "failed":
        case "consent_distrusted":
        case "flag_unanswered":
          a("device_hooks_client_register", x.outcome);
          break;
        default:
          m("device_hooks_client_register", x.outcome);
      }
    },
    lapseTelemetry: (x) => l("tengu_device_hooks_lapse_line", { kind: p(x) }),
    reachPinnedTelemetry: (x) => l("tengu_device_hooks_reach_pinned", { source: p(x) }),
    sourcePinnedTelemetry: (x) =>
      l("tengu_device_hooks_source_pinned", {
        source: p(x.source),
        changed: x.changed,
        appeared: x.appeared,
        vanished: x.vanished,
      }),
    servicerDefaults: Yr,
  });
}
function Qr(e) {
  switch (e) {
    case "answered":
    case "event_mismatch":
    case "condition_false":
    case "cancelled":
    case "muted":
      return "ok";
    case "not_mine":
    case "cached":
    case "withdrawn_replay":
    case "same_invocation":
      return null;
    case "unknown_id":
    case "replay_mismatch":
    case "event_name_mismatch":
    case "input_too_large":
    case "overloaded":
    case "stale":
    case "invalid_input":
    case "unsupported_kind":
    case "no_roots":
    case "untrusted":
    case "in_reach_refused":
    case "pin_refused":
    case "pin_changed":
    case "pin_unreadable":
    case "untranslated_skipped":
    case "condition_error":
    case "no_slot":
    case "too_late":
    case "run_error":
    case "unattested":
      return "sad";
    case "staging_failed":
    case "decide_error":
      return "bad";
    default:
      return e;
  }
}
export { gus, Tar, YBn, Aar, Car, Rar, pSi, mSi, hSi };
