// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P, DCt } from "/$bunfs/root/chunk-09sg9z2y.js";
import { B, Pm, Pr, NUe, aas, O4a, Su, _X } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ze, Zz, H, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { o, T, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ut, t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { _H, i1, lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { LW, mTe, hTe, oP } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { r1t, KR, eKe, tKe } from "/$bunfs/root/chunk-1qref4py.js";
import { lw } from "/$bunfs/root/chunk-1fvrae1a.js";
import {
  n3,
  Jot,
  fUo,
  pGs,
  _oa,
  hGs,
  eSt,
  nUr,
  H9t,
  oUr,
  rUr,
  N9t,
  mUo,
  pVl,
  She,
  PEn,
  hUo,
  F9t,
  mVl,
} from "/$bunfs/root/chunk-m8g0ky5e.js";
import { Sp } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Lyi, q9a } from "/$bunfs/root/chunk-h8as95mp.js";
import { Dhr } from "/$bunfs/root/chunk-6sp0s9jc.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { Ce, lco } from "/$bunfs/root/chunk-s6w0h16s.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { join as mt } from "path";
import { mkdir as ct, readFile as Ge, unlink as Je, writeFile as _e } from "fs/promises";
import { dirname as lt, join as Xe } from "path";
import { appendFile as st, lstat as Ke, mkdir as it, readFile as at } from "fs/promises";
import { join as Q } from "path";
var dt = [
    "**/.claude/scheduled_tasks.lock",
    "**/.claude/scheduled_tasks.json",
    "**/.claude/routines/.state/",
    "**/.claude/worktrees/",
    "**/.claude/checkpoints/",
    "**/.claude/mailbox/",
    "**/.claude/agent-registry.json",
    "**/.claude/agent-memory-local",
    "**/.claude/first-run",
    "**/.claude/assistant-daemon-state.json",
  ],
  Ie = "# claude-code-runtime",
  We = [Ie, ...dt, ""].join(`
`);
async function Ue(r) {
  if (!ll().claim(`claude_runtime_exclude_ensured:${r}`)) return;
  try {
    if (!X(Lyi, { safe: !0 })) {
      let A = await _H(r);
      if (!A) return;
      let N = (await i1(A)) ?? A,
        E = Q(N, "info", "exclude"),
        M = "";
      try {
        if (((M = await at(E, "utf-8")), M.includes(Ie))) return;
      } catch (q) {
        if (b(q) !== "ENOENT") throw q;
        await it(Q(N, "info")).catch((ae) => {
          if (b(ae) !== "EEXIST") throw ae;
        });
      }
      let Z =
        M &&
        !M.endsWith(`
`)
          ? `
`
          : "";
      await st(E, Z + We);
      return;
    }
    let s = lo(r);
    if (s === null) return;
    let d = Sp(s);
    if (d === null) {
      we(
        Q(s, ".git", "info", "exclude"),
        "Claude Code could not confirm that this checkout\u2019s .git belongs to it (the .git holds a commondir file, is a symlink, or is a .git file whose git folder does not point back here, as with --separate-git-dir)",
      );
      return;
    }
    let g = d.commonDir,
      k = Q(g, "info", "exclude"),
      w = await Ke(Q(g, "HEAD")).catch(() => null),
      p = await Ke(Q(g, "objects")).catch(() => null);
    if (!w?.isFile() || !p?.isDirectory()) {
      we(
        k,
        "its git folder lacks a HEAD file or an objects folder of its own (a symbolic link does not count)",
      );
      return;
    }
    let F = await q9a(g, (A) => (A.toString("utf-8").includes(Ie) ? null : We));
    if (F.kind === "skipped") we(k, F.reason);
  } catch (s) {
    t(`ensureClaudeRuntimeFilesExcluded: ${s}`);
  }
}
function we(r, s) {
  t(
    `Not adding ignore rules for the files Claude Code writes under .claude/ to ${r}: ${s}. Those files may show as untracked in git status.`,
    { level: "warn" },
  );
}
var ut = Xe(".claude", "scheduled_tasks.lock"),
  ft = f(() =>
    u({
      sessionId: o(),
      pid: T(),
      procStart: o().optional(),
      machineHash: o().optional(),
      acquiredAt: T(),
    }),
  );
async function ht(r) {
  let s = await Ge("/etc/machine-id", "utf8").then(
    (d) => d.trim(),
    () => "",
  );
  return s === ""
    ? void 0
    : Qe(`${r}
${s}`);
}
function ie(r) {
  return Xe(r ?? Pr(), ut);
}
async function Ve(r) {
  let s;
  try {
    s = await Ge(ie(r), "utf8");
  } catch {
    return;
  }
  let d = ft().safeParse(tt(s, !1));
  return d.success ? d.data : void 0;
}
async function qe(r, s) {
  let d = ie(s),
    g = y(r);
  try {
    return (await _e(d, g, { flag: "wx" }), !0);
  } catch (k) {
    let w = b(k);
    if (w === "EEXIST") return !1;
    if (w === "ENOENT") {
      await ct(lt(d), { recursive: !0 });
      try {
        return (await _e(d, g, { flag: "wx" }), !0);
      } catch (p) {
        if (b(p) === "EEXIST") return !1;
        throw p;
      }
    }
    throw k;
  }
}
function ve(r, s, d) {
  r.unregisterCleanup?.(),
    (r.ownerKey = s),
    (r.unregisterCleanup = Ut(async () => {
      await Y(r, d);
    }));
}
async function Fe(r, s) {
  let d = s?.dir;
  if (fUo(d)) return !1;
  await Ue(d ?? Pr());
  let g = s?.lockIdentity ?? B(),
    k = {
      sessionId: g,
      pid: process.pid,
      procStart: tKe(),
      machineHash: await ht(g),
      acquiredAt: Date.now(),
    };
  if (await qe(k, d))
    return (
      (r.lastBlockedBy = void 0),
      ve(r, g, s),
      t(`[ScheduledTasks] acquired scheduler lock (PID ${process.pid})`),
      !0
    );
  let w = await Ve(d);
  if (w?.sessionId === g) {
    if (w.pid !== process.pid || r.ownerKey === void 0) await _e(ie(d), y(k)), ve(r, g, s);
    return !0;
  }
  if (w && Oc(w.pid) && (await KR(w.pid, w.procStart))) {
    if (r.lastBlockedBy !== w.sessionId)
      (r.lastBlockedBy = w.sessionId),
        t(`[ScheduledTasks] scheduler lock held by session ${w.sessionId} (PID ${w.pid})`);
    return !1;
  }
  if (w) t(`[ScheduledTasks] recovering stale scheduler lock from PID ${w.pid}`);
  if ((await Je(ie(d)).catch(() => {}), await qe(k, d)))
    return ((r.lastBlockedBy = void 0), ve(r, g, s), !0);
  return !1;
}
async function Y(r, s) {
  let { ownerKey: d } = r;
  if ((r.reset(), d === void 0)) return;
  let g = s?.dir;
  try {
    g ??= Pr();
  } catch {
    return;
  }
  let k = await Ve(g);
  if (k?.sessionId !== d) return;
  if (k.pid !== process.pid && Oc(k.pid) && (await KR(k.pid, k.procStart))) return;
  try {
    await Je(ie(g)), t("[ScheduledTasks] released scheduler lock");
  } catch {}
}
class be {
  unregisterCleanup = void 0;
  ownerKey = void 0;
  lastBlockedBy = void 0;
  reset() {
    this.unregisterCleanup?.(),
      (this.unregisterCleanup = void 0),
      (this.ownerKey = void 0),
      (this.lastBlockedBy = void 0);
  }
}
var et = import.meta.require("/$bunfs/root/chunk-sjt5c75a.js"),
  kt = 1000,
  gt = 300,
  pt = 5000;
function St(r, s, d) {
  if (d === 0) return !1;
  return Boolean(r.recurring && !r.permanent && s - r.createdAt >= d);
}
async function yt(r, s, d) {
  let g = oP(d),
    k = re(),
    w = new Set(),
    p = new Set();
  for (let { createdBySessionId: F } of r) if (F !== void 0 && F !== s) p.add(F);
  if (
    (await Promise.all(
      Array.from(p, async (F) => {
        if (LW(F) === null) return;
        if (
          await k.lstat(mt(g, `${F}.jsonl`)).then(
            (N) => N.isFile(),
            (N) => {
              let E = b(N);
              if (E !== "ENOENT" && E !== "ENOTDIR")
                t(
                  `[ScheduledTasks] could not look for a transcript of task creator ${F} (${E}); treating it as not found`,
                );
              return !1;
            },
          )
        )
          w.add(F);
      }),
    ),
    w.size < p.size)
  )
    t(
      `[ScheduledTasks] found no transcript in ${g} for ${p.size - w.size} other session(s) named in scheduled_tasks.json (a file copied from another checkout looks like this); this session will not run their tasks`,
    );
  return w;
}
var le = se(new Set(), (r) => r.clear());
function ue(r, s) {
  return `${r ?? ""}\x00${s}`;
}
function $gi(r) {
  let {
      onFire: s,
      isLoading: d,
      assistantMode: g = !1,
      onFireTask: k,
      onMissed: w,
      dir: p,
      lockIdentity: F,
      getJitterConfig: A,
      isKilled: N,
      filter: E,
      getExtraTasks: M,
      leaseFileTasks: Z = () => !0,
      getSignIn: q,
      onOtherSignIn: ae,
    } = r,
    G = p || F ? { dir: p, lockIdentity: F } : void 0,
    J = new be(),
    de = p !== void 0 ? F : B(),
    fe = new Set(),
    he = null,
    ee = [],
    ce = [],
    _ = new Map(),
    Ee = new Set(),
    te = new Set(),
    xe = new Set(),
    W = null,
    ne = null,
    K = null,
    V = null,
    z = !1,
    me = !1,
    D = !1,
    Le = new Set(),
    Pe = "",
    ke = new Map();
  function nt(n, S) {
    if (!Oc(n)) return (ke.delete(n), !0);
    if (S === void 0) return !1;
    let I = Date.now(),
      h = ke.get(n);
    if (!h || I - h.at >= 60000) (h = { at: I, token: r1t(n) }), ke.set(n, h);
    return h.token !== void 0 && h.token !== S;
  }
  function je(n) {
    return mTe(n, hTe());
  }
  function rt(n) {
    if (n.createdInProject !== void 0) return je(n.createdInProject) === Pe;
    return n.createdBySessionId !== void 0 && Le.has(n.createdBySessionId);
  }
  function Be(n) {
    return q !== void 0 && rUr(n, q(), De(n));
  }
  function ge(n) {
    return !Be(n) && Oe(n);
  }
  function De(n) {
    if (n.createdBySessionId === void 0) return !1;
    if (n.createdBySessionId === de) return !0;
    return fe.has(n.createdBySessionId) && oUr(n, eKe.token);
  }
  function Oe(n) {
    if (n.createdBySessionId === void 0) return D;
    return (
      De(n) ||
      (D && rt(n) && (n.createdByPid === void 0 || nt(n.createdByPid, n.createdByProcStart)))
    );
  }
  function pe(n) {
    if (n.length === 0) return;
    N9t(
      n.map((S) => S.id),
      p,
    ).catch((S) => t(`[ScheduledTasks] failed to remove tasks: ${mUo(S)}`, { level: "error" }));
  }
  async function Re(n) {
    let S = [],
      I = p ?? Pr(),
      h = _oa(p) || hGs(p) ? [] : await pGs(p, S),
      x = M
        ? await M().catch((C) => {
            if (ll().claim("cron_extra_tasks_load_bad"))
              m("routine_register_trigger", "extra_tasks_load_failed");
            return (t(`[ScheduledTasks] getExtraTasks failed: ${C}`), []);
          })
        : [],
      O = await yt(
        h.filter((C) => C.createdInProject === void 0),
        de,
        I,
      );
    if (z) return;
    if (((ee = h), (ce = x), (Le = O), (Pe = je(I)), !n)) return;
    let e = !1;
    for (let C of h)
      if (de !== void 0 && C.createdBySessionId === de && C.createdByPid !== process.pid)
        (C.createdByPid = process.pid), (C.createdByProcStart = tKe()), (e = !0);
    if (e)
      (me = !0),
        await nUr(h, p, S, I).catch((C) => t(`[ScheduledTasks] failed to refresh task pids: ${C}`)),
        (me = !1);
    let R = Date.now(),
      v = mVl(h, R).filter(
        (C) => !C.recurring && !Ee.has(C.id) && !le.has(ue(p, C.id)) && (!E || E(C)) && ge(C),
      );
    if (v.length > 0) {
      for (let L of v) Ee.add(L.id), _.set(L.id, 1 / 0);
      l("tengu_scheduled_task_missed", { count: v.length, taskIds: lco(v.map((L) => L.id)) });
      let C = new Set();
      try {
        if ((Ae(v), w)) {
          C = new Set(w(v, pe) ?? []);
          for (let L of C) le.add(ue(p, L));
        } else s(Cds(v));
      } catch (L) {
        t(
          `[ScheduledTasks] could not surface ${v.length} missed one-shot task(s); they stay in scheduled_tasks.json for a later session`,
          { level: "error" },
        ),
          i(
            $e(
              L,
              "handler for missed scheduled tasks threw (message not reported: it may contain user text)",
            ),
          );
        return;
      }
      pe(v.filter((L) => !C.has(L.id))),
        t(
          `[ScheduledTasks] surfaced ${v.length - C.size} missed one-shot task(s), kept back ${C.size}`,
        );
    }
  }
  function Ae(n) {
    if (p === void 0) Dhr(n);
  }
  function Ne(n, S) {
    return te.has(n.id) || (!S && (me || le.has(ue(p, n.id))));
  }
  function Se() {
    if (N?.()) return;
    if (D && !Z()) (D = !1), Y(J, G);
    if (d() && !g) return;
    let n = Date.now(),
      S = new Set(),
      I = [],
      h = A?.() ?? She;
    function x(e, R) {
      if (E && !E(e)) return;
      if ((S.add(e.id), Ne(e, R))) return;
      let v = _.get(e.id);
      if (v === void 0) {
        let j = F9t(e, h);
        if (j === null)
          m("cron_task_fire", "next_fire_unresolvable", { recurring: e.recurring ?? !1 });
        (v = j ?? 1 / 0),
          _.set(e.id, v),
          t(
            `[ScheduledTasks] scheduled ${e.id} for ${v === 1 / 0 ? "never" : new Date(v).toISOString()}`,
          );
      }
      if (n < v) return;
      t(`[ScheduledTasks] firing ${e.id}${e.recurring ? " (recurring)" : ""}`);
      let C = e.id.startsWith("routine:") ? po(e.id) : Ce(e.id);
      l("tengu_scheduled_task_fire", {
        recurring: e.recurring ?? !1,
        taskId: C,
        autonomousLoopDefault: et.isLoopDefaultSentinel(e.prompt),
      });
      let L = { recurring: e.recurring ?? !1, permanent: e.permanent ?? !1 },
        Me = !1,
        He = PEn(e, h),
        Te = St(e, n, He),
        ot = Te
          ? {
              ...e,
              finalRunNotice: `Recurring job ${y(e.id)} (cron ${y(e.cron)}) has had its last run, just now, and is deleted: a recurring job ends ${lw(He)} after it is created. Tell the user that it has ended, and that they can ask you to create it again. Do not create it again unless they ask.`,
            }
          : e;
      try {
        if (!R) Ae([e]);
        if (k) Me = k(ot, () => pe([e])) === !0;
        else s(e.prompt);
        c("cron_task_fire", L);
      } catch (j) {
        let oe = !R && !e.recurring;
        if (oe) _.set(e.id, 1 / 0);
        if (
          (t(
            oe
              ? `[ScheduledTasks] delivering task ${e.id} failed (its handler threw); the task stays in scheduled_tasks.json for a later session`
              : `[ScheduledTasks] delivering task ${e.id} failed (its handler threw); this run is dropped and will not be retried`,
            { level: "error" },
          ),
          m("cron_task_fire", "handler_threw", L),
          i(
            $e(
              j,
              "scheduled task fire handler threw (message not reported: it may contain user text)",
            ),
          ),
          oe)
        )
          return;
      }
      if (Te) {
        let j = Math.floor((n - e.createdAt) / 1000 / 60 / 60);
        t(
          `[ScheduledTasks] recurring task ${e.id} aged out (${j}h since creation), deleting after final fire`,
        ),
          l("tengu_scheduled_task_expired", { taskId: C, ageHours: j });
      }
      if (e.recurring && !Te) {
        let j = hUo(e.cron, n, e.id, h);
        if (j === null) a("cron_task_fire", "reschedule_unresolvable");
        let oe = j ?? 1 / 0;
        if ((_.set(e.id, oe), !R)) I.push(e.id);
      } else if (R) _X([e.id]), _.delete(e.id);
      else if (Me) le.add(ue(p, e.id)), _.set(e.id, 1 / 0);
      else
        te.add(e.id),
          _.set(e.id, 1 / 0),
          N9t([e.id], p)
            .catch((j) =>
              t(`[ScheduledTasks] failed to remove task ${e.id}: ${mUo(j)}`, { level: "error" }),
            )
            .finally(() => te.delete(e.id));
    }
    for (let e of ee) if (ge(e)) x(e, !1);
    let O = ee.filter((e) => !xe.has(e.id) && Be(e) && q?.() !== null && (!E || E(e)) && Oe(e));
    if (O.length > 0) {
      for (let e of O) xe.add(e.id);
      t(
        `[ScheduledTasks] not running ${O.map((e) => e.id).join(", ")}: not shown to be made under this session's organization; left in scheduled_tasks.json`,
      ),
        l("tengu_scheduled_task_other_sign_in", { count: O.length });
      try {
        ae?.(O);
      } catch (e) {
        i($e(e, "handler for scheduled tasks of another sign-in threw"));
      }
    }
    if (I.length > 0) {
      for (let e of I) te.add(e);
      pVl(I, n, p)
        .catch((e) => t(`[ScheduledTasks] failed to persist lastFiredAt: ${e}`))
        .finally(() => {
          for (let e of I) te.delete(e);
        });
    }
    if (p === void 0)
      for (let e of Su().slice()) {
        x(e, !0);
        let R = _.get(e.id);
        e.nextFireAt = R === 1 / 0 ? void 0 : R;
      }
    for (let e of ce) x(e, !0);
    if (S.size === 0) {
      _.clear();
      return;
    }
    for (let e of _.keys()) if (!S.has(e)) _.delete(e);
  }
  async function ye() {
    if (z) return;
    W?.(), (W = null);
    let { default: n } = await import("/$bunfs/root/chunk-9mmhmd55.js");
    if (z) return;
    if (((D = Z() ? await Fe(J, G).catch(() => !1) : !1), z)) {
      if (D) (D = !1), Y(J, G);
      return;
    }
    if (!D)
      (K = setInterval(() => {
        if (!Z()) return;
        Fe(J, G)
          .then((I) => {
            if (z) {
              if (I) Y(J, G);
              return;
            }
            if (I) {
              if (((D = !0), K)) clearInterval(K), (K = null);
            }
          })
          .catch((I) => t(String(I), { level: "error" }));
      }, pt)),
        K.unref?.();
    Re(!0).then(Se);
    let S = Jot(p);
    (V = ze(() =>
      n.watch(S, {
        persistent: !1,
        ignoreInitial: !0,
        awaitWriteFinish: { stabilityThreshold: gt },
        ignorePermissionErrors: !0,
      }),
    )),
      (ne = setInterval(Se, kt)),
      ne.unref?.();
  }
  function ze(n) {
    let S = n();
    S.on("error", (h) => t(`[ScheduledTasks] watcher error: ${h}`, { level: "warn" }));
    let I = () => {
      if (z || V !== S) return;
      (V = ze(n)),
        V.once("ready", () => void Re(!1)),
        S.close().catch((h) => t(`[ScheduledTasks] watcher close failed: ${h}`, { level: "warn" }));
    };
    return (
      S.on("add", I),
      S.on("change", I),
      S.on("unlink", () => {
        if (!z) {
          ee = [];
          let h = new Set(ce.map((x) => x.id));
          if (p === void 0) for (let x of Su()) h.add(x.id);
          for (let x of _.keys()) if (!h.has(x)) _.delete(x);
        }
      }),
      S
    );
  }
  return {
    start() {
      if (((z = !1), W?.(), (W = null), p !== void 0)) {
        t(`[ScheduledTasks] scheduler start() \u2014 dir=${p}, hasTasks=${eSt(p)}`), ye();
        return;
      }
      if (
        (t(`[ScheduledTasks] scheduler start() \u2014 enabled=${aas()}, hasTasks=${eSt()}`),
        fe.add(B()),
        (he ??= Pm((n) => {
          fe.add(n);
        })),
        !aas() && (g || M !== void 0 || eSt()))
      )
        NUe(!0);
      if (aas()) {
        ye();
        return;
      }
      W = O4a(() => void ye());
    },
    stop() {
      if (((z = !0), W?.(), (W = null), he?.(), (he = null), ne)) clearInterval(ne), (ne = null);
      if (K) clearInterval(K), (K = null);
      if ((V?.close(), (V = null), D)) (D = !1), Y(J, G);
    },
    getNextFireTime() {
      let n = 1 / 0;
      for (let S of _.values()) if (S < n) n = S;
      return n === 1 / 0 ? null : n;
    },
    checkNow() {
      Se();
    },
    isFireDue() {
      if (N?.()) return !1;
      let n = Date.now(),
        S = A?.() ?? She,
        I = (h, x) => {
          let O = _.get(h.id) ?? F9t(h, S);
          return O !== null && n >= O && h.agentId === void 0 && (!E || E(h)) && !Ne(h, x);
        };
      return (
        ee.some((h) => I(h, !1) && ge(h)) ||
        (p === void 0 && Su().some((h) => I(h, !0))) ||
        ce.some((h) => I(h, !0))
      );
    },
  };
}
function Cds(r) {
  let s = r.length > 1,
    d = `The following one-shot scheduled task${s ? "s were" : " was"} missed while Claude was not running. ${s ? "They have" : "It has"} already been removed from .claude/scheduled_tasks.json.

Do NOT execute ${s ? "these prompts" : "this prompt"} yet. First use the AskUserQuestion tool to ask whether to run ${s ? "each one" : "it"} now. Only execute if the user confirms.`,
    g = r.map(
      (k) => `${`[${n3(k.cron)}, created ${new Date(k.createdAt).toLocaleString()}]`}
${DCt(k.prompt)}`,
    );
  return `${d}

${g.join(`

`)}`;
}
function Ugi(r) {
  let s = U(r, (k) => (k.createdUnderSignIn ?? H9t) === H9t),
    d = r.length - s,
    g = [];
  if (d > 0) {
    let k = P(d, "it", "them");
    g.push(
      `${Ye(d)}. Another organization may have created ${k}. To run ${k}, close this session and start Claude Code here signed in to the organization that created ${k}.`,
    );
  }
  if (s > 0) {
    let k = P(s, "it", "them");
    g.push(
      `${Ye(s)}. ${P(s, "It names", "They name")} no organization. An older version or a sign-in without one saved ${k}. To run ${k}, close this session, then start Claude Code here with --resume on the session that created ${k}, signed in the same way as that session. Or schedule ${k} again.`,
    );
  }
  return (
    g.push("To remove a skipped task, ask Claude to list scheduled tasks and cancel it."),
    g.join(" ")
  );
}
function Ye(r) {
  return `Skipped ${r} scheduled ${P(r, "task")} in .claude/scheduled_tasks.json`;
}
function $e(r, s) {
  let d = () =>
    Ze(
      Error("scheduled task handler threw (message not reported: it may contain user text)", {
        cause: r,
      }),
      s,
    );
  try {
    let g = Ze(H(r), s);
    return Zz(g) === s ? g : d();
  } catch {
    return d();
  }
}
export { $gi, Cds, Ugi };
