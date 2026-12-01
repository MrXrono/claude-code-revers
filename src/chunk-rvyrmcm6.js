// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { $S } from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { vV } from "/$bunfs/root/chunk-dbp7h2th.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { KR, tKe } from "/$bunfs/root/chunk-1qref4py.js";
import { Wve } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { N0e, She, hUo } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { w_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { gwo, kKt, uel } from "/$bunfs/root/chunk-9xcnqht1.js";
import { d5 } from "/$bunfs/root/chunk-t446q6w4.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
import { eV } from "/$bunfs/root/chunk-yaek9xww.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readFile as X } from "fs/promises";
import { join as Y, resolve as Z } from "path";
var ee = 1000,
  W = 10080,
  Xun = ["dontAsk", "auto", "default", "acceptEdits", "plan", "bypassPermissions"],
  N = f(() =>
    u({
      id: o().min(1),
      cron: o().refine((r) => N0e(r) !== null, { message: "invalid 5-field cron expression" }),
      prompt: o().min(1),
      directory: o().min(1),
      enabled: M().default(!0),
      permissionMode: j([...Xun, vV])
        .transform((r) => (r === vV ? "default" : r))
        .default("dontAsk"),
      model: o().optional(),
      runTimeoutMinutes: T().positive().max(W).default(30),
      maxQueued: T().int().positive().default(1),
    }).strict(),
  ),
  lvi = f(() =>
    u({
      tasks: I(N())
        .default([])
        .refine((r) => new Set(r.map((e) => e.id)).size === r.length, {
          message: "task ids must be unique",
        }),
      maxConcurrent: T().int().positive().default(1),
    }).strict(),
  ),
  O = /\r\n|[\r\n\u2028\u2029]/,
  lel = ["start cron=", "result subtype=", "threw:", "refused:", "dropped ("];
function Jun(r) {
  return r.split(O).join(" ");
}
function yms() {
  return Y(ot(), "daemon.scheduled.status.json");
}
function _ms() {
  return ut.state("scheduled-status");
}
async function te(r, e) {
  let s = { workerPid: process.pid, workerProcStart: tKe(), writtenAt: Date.now(), tasks: r };
  if (ae() && e) {
    try {
      let i = await e.write(_ms(), y(s), { mode: 438 & ~process.umask() });
      if (!i.ok) t(`writeScheduledStatus: ${i.error.code}`);
    } catch (i) {
      t(`writeScheduledStatus: ${d(i)}`);
    }
    return;
  }
  try {
    await Po(yms(), y(s));
  } catch {}
}
async function rcr(r) {
  let e;
  if (ae() && r !== void 0) {
    let c;
    try {
      c = await r.readText([_ms()]);
    } catch {
      return null;
    }
    if (!c.ok) return null;
    let l = c.value.items[0];
    if (!l.found) return null;
    e = l.value;
  } else
    try {
      e = await X(yms(), "utf8");
    } catch {
      return null;
    }
  let s = tt(e, !1);
  if (!s || typeof s !== "object") return null;
  let i = s;
  if (typeof i.workerPid !== "number" || typeof i.tasks !== "object" || i.tasks === null)
    return null;
  try {
    process.kill(i.workerPid, 0);
  } catch {
    return null;
  }
  if (!(await KR(i.workerPid, i.workerProcStart))) return null;
  return s;
}
var del = async (r, e, s, i, c) => {
  let { tasks: l, maxConcurrent: m } = lvi().parse(r),
    { initializeErrorLogSink: k } = await import("/$bunfs/root/chunk-aafk3rfp.js"),
    { initializeAnalyticsSink: x } = await import("/$bunfs/root/chunk-hjq905nq.js");
  if ((k(), x(), !i.getAccessToken())) {
    if ($S())
      s(
        "The scheduled tasks worker stopped. It has no login to use under an organization sign-in (not a claude.ai login). It starts again when the daemon restarts or when its entry in daemon.json changes. If the organization sign-in is still stored then, it stops again. To run scheduled tasks, run `claude auth logout`. Then run `claude auth login` and choose the account or organization that has your Claude subscription. Then restart the daemon.",
      ),
        process.exit(eV);
    s("scheduled worker: not authed \u2014 run `claude auth login`"), process.exit(1);
  }
  let { awaitPolicyLimitsColdStart: C, stopPolicyLimits: A } = await import(
    "/$bunfs/root/chunk-grbsdza2.js"
  );
  if (e.aborted) return;
  if ((e.addEventListener("abort", () => A(), { once: !0 }), await C(), e.aborted)) return;
  let { query: U } = await import("/$bunfs/root/chunk-a6ghgcce.js");
  if ((s(`scheduled worker started tasks=${l.length} maxConcurrent=${m}`), l.length === 0)) {
    let a = setInterval(() => {}, 60000);
    await new Promise((n) => {
      if (e.aborted) {
        n();
        return;
      }
      e.addEventListener("abort", () => n(), { once: !0 });
    }),
      clearInterval(a);
    return;
  }
  let P = [],
    z = new Set(),
    g = null;
  function K(a, n) {
    for (let p of n.split(O)) s(`[${Jun(a)}] ${p}`);
  }
  function v(a, n, p) {
    let [h, ...w] = p.split(O);
    if ((s(`task=${Jun(a)} ${n}${h}`), w.length > 0))
      K(
        a,
        w.join(`
`),
      );
  }
  function H(a) {
    let n = P.reduce((p, h) => (h.task.id === a.id ? p + 1 : p), 0);
    if (n >= a.maxQueued) {
      v(a.id, "dropped (", `queue full: ${n}/${a.maxQueued})`);
      return;
    }
    P.push({ task: a }), g?.(), (g = null);
  }
  let F = new Map(),
    R = new Set(),
    Q = Date.now();
  function D() {
    let a = {};
    for (let n of l) {
      let p = F.get(n.id);
      a[n.id] = { running: R.has(n.id), ...(p !== void 0 && { lastFiredAt: p }) };
    }
    te(a, c);
  }
  D();
  function G(a) {
    let n = F.get(a.id) ?? Q;
    return hUo(a.cron, n, a.id, She);
  }
  let V = setInterval(
    (a, n, p, h) => {
      let w = Date.now();
      for (let b of a) {
        if (!b.enabled) continue;
        let S = n(b);
        if (S === null) continue;
        if (S <= w) p.set(b.id, w), h(b);
      }
    },
    ee,
    l,
    G,
    F,
    H,
  );
  e.addEventListener("abort", () => {
    clearInterval(V);
    for (let a of z) a.abort();
    g?.(), (g = null);
  });
  let _ = new Set();
  async function J(a) {
    let { task: n } = a,
      p = w_();
    if (p) {
      v(n.id, "refused:", ` ${p}`);
      return;
    }
    let h = new AbortController();
    z.add(h), R.add(n.id), D();
    let w = setTimeout((S) => S.abort(), Math.min(n.runTimeoutMinutes, W) * 60000, h);
    v(n.id, "start cron=", `'${n.cron}' dir='${n.directory}'`);
    let b = Mp({ pinToCurrentBinary: !0 });
    try {
      let S = U({
        prompt: n.prompt,
        options: {
          cwd: n.directory,
          permissionMode: n.permissionMode,
          ...(n.permissionMode === "bypassPermissions" && { allowDangerouslySkipPermissions: !0 }),
          ...(n.model && { model: n.model }),
          systemPrompt: { type: "preset", preset: "claude_code" },
          settingSources: ["user", "project", "local"],
          pathToClaudeCodeExecutable: b.cmd,
          executableArgs: b.prefixArgs,
          abortController: h,
          stderr: (E) => K(n.id, E.trimEnd()),
          workload: Wve,
        },
      });
      for await (let E of S)
        if (E.type === "result")
          v(
            n.id,
            "result subtype=",
            `${E.subtype} duration=${E.duration_ms}ms cost=$${E.total_cost_usd.toFixed(4)}`,
          );
    } catch (S) {
      v(n.id, "threw:", ` ${S}`);
    } finally {
      clearTimeout(w), z.delete(h), R.delete(n.id), D();
    }
  }
  while (!e.aborted) {
    while (_.size < m && P.length > 0 && !e.aborted) {
      let a = WS(P),
        n = J(a).finally(() => {
          _.delete(n), g?.(), (g = null);
        });
      _.add(n);
    }
    if (e.aborted) break;
    if (P.length === 0 || _.size >= m)
      await new Promise((a) => {
        g = a;
      });
  }
  await Promise.allSettled(Array.from(_));
};
function B(r) {
  let e = r.scheduled,
    s = {};
  if (Array.isArray(e) && e.length > 0 && typeof e[0] === "object") s = e[0] ?? {};
  else if (e && typeof e === "object" && !Array.isArray(e)) s = e;
  let i = Array.isArray(s.tasks) ? s.tasks : [];
  return { ...s, tasks: i };
}
function q(r, e) {
  let s = r.scheduled;
  if (Array.isArray(s)) {
    let i = s.slice();
    (i[0] = e), (r.scheduled = i);
  } else r.scheduled = e;
}
function L(r, e) {
  return typeof r === "object" && r !== null && "id" in r && r.id === e;
}
async function Qun(r, e, s, i) {
  return ps("daemon_scheduled_add", async () => {
    N().parse(r);
    let c = !1;
    return (
      await kKt(
        (l) => {
          let m = B(l),
            k = i?.existingId ?? r.id,
            x = m.tasks.filter((A) => !L(A, k));
          if (i && x.length === m.tasks.length) return !1;
          let C = x.filter((A) => !L(A, r.id));
          C.push(r), q(l, { ...m, tasks: C }), (c = !0);
        },
        e,
        s,
      ),
      c
    );
  });
}
var pwo =
  "Removing a scheduled task doesn't delete transcripts of its past runs on this computer, or anything Anthropic stored from those runs.";
async function mwo(r, e, s) {
  return ps("daemon_scheduled_remove", async () => {
    let i = !1;
    return (
      await kKt(
        (c) => {
          if (!("scheduled" in c)) return !1;
          let l = B(c),
            m = l.tasks.filter((k) => !L(k, r));
          if (m.length === l.tasks.length) return !1;
          if (m.length === 0) {
            let k = c.scheduled;
            if (Array.isArray(k) && k.length > 1) c.scheduled = k.slice(1);
            else delete c.scheduled;
          } else q(c, { ...l, tasks: m });
          if (!e || Z(e) === d5()) uel(c, r);
          i = !0;
        },
        e,
        s,
      ),
      i
    );
  });
}
async function Djn(r, e) {
  let s = await gwo(r, e);
  if (!("scheduled" in s)) return [];
  let i = B(s),
    c = [];
  for (let l of i.tasks) {
    let m = N().safeParse(l);
    if (m.success) c.push(m.data);
  }
  return c;
}
async function cel(r) {
  let e = await gwo(void 0, r);
  return I(u({ tasks: I(ce()) }).catch({ tasks: [] }))
    .parse([e.scheduled].flat())
    .flatMap((i) => i.tasks)
    .flatMap((i) => {
      let c = u({ id: o() }).safeParse(i);
      return c.success ? [c.data.id] : [];
    });
}
export { Xun, lvi, lel, Jun, yms, _ms, rcr, del, Qun, pwo, mwo, Djn, cel };
