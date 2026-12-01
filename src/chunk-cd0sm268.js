// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, M, x, j, u, Ne, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { aTe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Zot, xUo, D0t, BEn, RUr, xUr, PUr } from "/$bunfs/root/chunk-y58dfkdm.js";
import { LR } from "/$bunfs/root/chunk-rm6a714h.js";
import { Xm, Xwt, U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { GEs, eSl } from "/$bunfs/root/chunk-fbnx9std.js";
import { GYa, qYa, YYa, XYa, JYa } from "/$bunfs/root/chunk-940nphcw.js";
import { jzt } from "/$bunfs/root/chunk-e9cqfgfq.js";
import { Z1, Fkn } from "/$bunfs/root/chunk-806ccjhe.js";
import { gFe } from "/$bunfs/root/chunk-8t269xcn.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as he } from "crypto";
import { join as _e } from "path";
import { randomUUID as re } from "crypto";
import { constants as D } from "fs";
import {
  lstat as se,
  mkdir as ie,
  open as Y,
  opendir as ae,
  unlink as de,
  writeFile as ue,
} from "fs/promises";
import { join as K } from "path";
var J = 60000,
  Q = 256,
  ce = 604800000,
  le = 4 * Q,
  pe = 16,
  X = 32768,
  B = ".json",
  fe = f(() => {
    let e = T().int().min(0).max(Number.MAX_SAFE_INTEGER);
    return u({
      v: x(1),
      container_start: o().min(1).max(64),
      listed: u({
        taskId: o().refine((n) => Z1("local_bash", n)),
        output_path: o().max(4096),
        limit_ms: T().min(0).max(Number.MAX_SAFE_INTEGER),
      }).transform((n) => (Fkn(n.taskId, n.output_path) ? n : { ...n, output_path: "" })),
      started_at: e,
      written_at: e,
      ended: u({
        how: jo("state", [
          u({ state: x("exited"), exit_code: T().int() }),
          u({ state: x("time_limit") }),
          u({ state: x("stopped"), stopped_by: x("session") }),
          u({
            state: x("killed"),
            reason: j(["daemon_exit", "output_limit", "container_stopped"])
              .optional()
              .catch(void 0),
          }),
        ]).catch({ state: "killed" }),
        at: e,
      }).optional(),
    });
  });
class G {
  #o;
  #e;
  #r;
  #i;
  #n = new Map();
  constructor({
    folder: e,
    failed: n,
    containerStartFile: r = K("/dev/shm", `claude-${process.getuid?.() ?? 0}-container-start`),
    containerStart: _,
  }) {
    (this.#o = e), (this.#i = n), (this.#e = r), (this.#r = _);
  }
  #s() {
    return (
      (this.#r ??= (async () => {
        let e = this.#e;
        await ue(e, re(), { flag: "wx", mode: 384 }).catch((r) => {
          if (b(r) !== "EEXIST") throw r;
        });
        let n = await Y(e, D.O_RDONLY | D.O_NOFOLLOW | D.O_NONBLOCK);
        try {
          let r = await n.stat();
          if (!r.isFile() || r.uid !== process.getuid?.())
            throw Error(
              "The file that identifies this container start is not a regular file owned by this user.",
            );
          let { buffer: _, bytesRead: k } = await n.read({ buffer: Buffer.alloc(64) }),
            h = _.subarray(0, k).toString("utf8").trim();
          if (h.length === 0)
            throw Error("The file that identifies this container start is empty.");
          return h;
        } finally {
          await n.close();
        }
      })().catch((e) => {
        throw ((this.#r = void 0), e);
      })),
      this.#r
    );
  }
  write(e) {
    this.#a(e.listed.taskId, async (n, r) => {
      if (
        (await ox(K(n, e.listed.taskId + B), y({ v: 1, ...e, container_start: r }), {
          flush: !0,
          mode: 384,
        }),
        e.ended !== void 0)
      )
        await V(n);
    });
  }
  remove(e) {
    this.#a(e, async (n) => {
      await de(K(n, e + B)).catch((r) => {
        if (b(r) !== "ENOENT") throw r;
      });
    });
  }
  async settled(e) {
    await this.#n.get(e);
  }
  async settledAll() {
    while (this.#n.size > 0) await Promise.all(this.#n.values());
    await this.#t()
      .then((e) => (e === void 0 ? void 0 : V(e)))
      .catch(this.#i);
  }
  async readEarlier() {
    let e = await this.#s().catch((h) => {
        t(
          `mcp serve: could not read or make the file that identifies this container start, so commands that earlier daemons started are not listed: ${d(h)}`,
          { level: "error" },
        );
        return;
      }),
      n =
        e === void 0
          ? void 0
          : await this.#t().catch((h) => {
              t(
                `mcp serve: could not read the folder of saved background command records, so commands that earlier daemons started are not listed: ${d(h)}`,
                { level: "error" },
              );
              return;
            }),
      r = [];
    if (n !== void 0) {
      let h = 0;
      try {
        for await (let E of await ae(n)) {
          if ((h++, E.name.endsWith(B) && Z1("local_bash", E.name.slice(0, -B.length))))
            r.push({ name: E.name, path: K(n, E.name) });
          if (h >= le || r.length >= Q) break;
        }
      } catch (E) {
        t(
          `mcp serve: could not read the folder of saved background command records, so commands that earlier daemons started are not listed: ${d(E)}`,
          { level: "error" },
        );
      }
    }
    let _ = Date.now(),
      k = [];
    for (let h of aTe(r, pe))
      k.push(
        ...(await Promise.all(
          h.map(async ({ name: E, path: I }) => {
            let S = await Y(I, D.O_RDONLY | D.O_NOFOLLOW | D.O_NONBLOCK)
                .then(async (g) => {
                  try {
                    let v = await g.stat();
                    if (!v.isFile() || v.size > X) return;
                    let { buffer: O, bytesRead: P } = await g.read({ buffer: Buffer.alloc(X) });
                    return O.subarray(0, P).toString("utf8");
                  } finally {
                    await g.close();
                  }
                })
                .catch(() => {
                  return;
                }),
              R = fe().safeParse(S === void 0 ? void 0 : tt(S, !1));
            if (!R.success || R.data.listed.taskId + B !== E) return { fate: "unreadable" };
            let { container_start: z, listed: C, started_at: N, written_at: L, ended: F } = R.data;
            if (_ - L > ce) return (this.remove(C.taskId), { fate: "too_old" });
            if (z === e && F === void 0) return { fate: "maybe_still_running" };
            return F === void 0
              ? {
                  fate: "container_stopped",
                  command: {
                    listed: C,
                    started_at: N,
                    ended: { how: { state: "killed", reason: "container_stopped" }, at: L },
                  },
                }
              : { fate: "with_end", command: { listed: C, started_at: N, ended: F } };
          }),
        )),
      );
    return {
      commands: k
        .flatMap((h) => ("command" in h ? [h.command] : []))
        .toSorted((h, E) => h.ended.at - E.ended.at),
      counted: {
        with_end: U(k, ({ fate: h }) => h === "with_end"),
        container_stopped: U(k, ({ fate: h }) => h === "container_stopped"),
        maybe_still_running: U(k, ({ fate: h }) => h === "maybe_still_running"),
        too_old: U(k, ({ fate: h }) => h === "too_old"),
        unreadable: U(k, ({ fate: h }) => h === "unreadable"),
      },
    };
  }
  async #t(e = !1) {
    let n = this.#o();
    if (e) await ie(n, { recursive: !0, mode: 448 });
    let r = await se(n).catch((_) => {
      if (b(_) !== "ENOENT") throw _;
      return;
    });
    if (r === void 0) return;
    if (!r.isDirectory() || r.uid !== process.getuid?.())
      throw Error(
        "The folder for background command records is a symbolic link or not a directory owned by this user.",
      );
    return n;
  }
  #a(e, n) {
    let r = (this.#n.get(e) ?? Promise.resolve())
      .then(async () => {
        let _ = await this.#s(),
          k = _ === void 0 ? void 0 : await this.#t(!0);
        if (_ !== void 0 && k !== void 0) await n(k, _);
      })
      .catch(this.#i);
    this.#n.set(e, r),
      r.then(() => {
        if (this.#n.get(e) === r) this.#n.delete(e);
      });
  }
}
async function V(e) {
  let n = await Y(e, D.O_RDONLY | D.O_DIRECTORY | D.O_NOFOLLOW);
  try {
    await n.sync();
  } finally {
    await n.close();
  }
}
var qls = "ReadCalls",
  Fhi = "StopBackgroundCommand",
  $hi = "MoveRunningCommand",
  Uhi = "AgentsEnded",
  ge = 32,
  be = 3 * GEs,
  Z = 1000,
  q = "anthropic/backgroundCommands";
function r1d(e) {
  return { experimental: { [q]: { v: 1, life: e, moves: 1 } } };
}
var gt = f(() => u({ experimental: u({ [q]: u({ v: x(1) }) }) }));
var bt = f(() => u({ experimental: u({ [q]: u({ moves: x(1) }) }) }));
var ke = f(() => Ne({ taskId: o().min(1).max(64) })),
  ve = f(() => Ne({ tool_use_id: jzt(), because: j(["message", "person"]) })),
  ye = f(() => Ne({ tool_use_id: jzt(), ended: M() }));
function we({ interrupted: e, code: n, outputFileSize: r }) {
  return !e
    ? { state: "exited", exit_code: n }
    : { state: "killed", ...(r !== void 0 && { reason: "output_limit" }) };
}
class ee {
  life = he();
  #o = 0;
  #e = new Map();
  #r = new Map();
  #i = new Set();
  #n = ze();
  #s;
  #t;
  #a = Promise.resolve();
  #d;
  #m;
  constructor(e = () => performance.now()) {
    this.#s = e;
  }
  keepRecordsIn(e, n = Date.now) {
    if (this.#t !== void 0) return;
    (this.#t = { store: e, wallNow: n }), (this.#a = this.#f(e, n)), Ut(() => e.settledAll());
  }
  get restored() {
    return this.#a;
  }
  get version() {
    return this.#o;
  }
  starterFor(e) {
    return {
      reserve: () => {
        return;
      },
      listMove: (n) => this.#l(e.toolUseId, n),
      ...(e.sleepWatch !== void 0 && {
        sleepWatch: {
          mode: e.sleepWatch.mode,
          ...(e.sleepWatch.agents_run && { agentsRun: () => !this.#i.has(e.toolUseId ?? "") }),
          keptShells: () =>
            [...this.#e.values()].flatMap(({ pid: n, ended: r }) => (n === void 0 || r ? [] : [n])),
        },
      }),
      adopt: (n, r, _, k) => {
        try {
          let h = this.#p(n, r, _, e, k);
          return (this.#r.delete(e.toolUseId ?? ""), c("mcp_serve_background_command"), h);
        } catch (h) {
          throw (m("mcp_serve_background_command", "not_kept"), n.kill(), n.cleanup(), h);
        }
      },
    };
  }
  taskIdOf(e) {
    return [...this.#e.values()].find(({ listed: n }) => n.tool_use_id === e)?.listed.taskId;
  }
  msSinceNewestDropped() {
    return this.#d === void 0 ? void 0 : Math.round(this.#s() - this.#d);
  }
  list() {
    let e = this.#s();
    return {
      life: this.life,
      commands_version: this.#o,
      commands: Array.from(
        this.#e.values(),
        ({ listed: n, startedAt: r, ended: _, unwanted: k, stallTail: h }) => ({
          ...n,
          ...(_
            ? { ..._.how, ended_ms_ago: Math.round(e - _.at) }
            : {
                state: "running",
                ...(k && { told: !0 }),
                ...(h !== void 0 && { stalled: !0, output_tail: h }),
              }),
          ran_ms: Math.round((_?.at ?? e) - r),
        }),
      ),
    };
  }
  forget(e) {
    let n = e.flatMap((r) => this.#e.get(r) ?? []);
    n
      .filter(({ ended: r }) => r)
      .forEach(({ listed: r }) => {
        this.#e.delete(r.taskId), this.#t?.store.remove(r.taskId);
      }),
      n
        .filter(({ ended: r }) => !r)
        .forEach((r) => {
          (r.unwanted = !0), this.#t?.store.remove(r.listed.taskId);
        });
  }
  stop(e) {
    return this.#e.get(e)?.cut({ state: "stopped", stopped_by: "session" }) ?? !1;
  }
  moveRunning(e, n) {
    return this.#r.get(e)?.(n) ?? this.taskIdOf(e) !== void 0;
  }
  noteAgentsEnded(e, n) {
    if ((this.#i.delete(e), n)) this.#i.add(e);
    Array.from(this.#i)
      .slice(0, -ge)
      .forEach((r) => this.#i.delete(r));
  }
  #l(e, n) {
    if (e === void 0) return () => {};
    return (
      this.#r.set(e, n),
      () => {
        if (this.#r.get(e) === n) this.#r.delete(e);
      }
    );
  }
  async changedSince(e, n) {
    let { promise: r, resolve: _ } = Promise.withResolvers(),
      k = () => _(),
      h = this.#n.subscribe(k);
    if ((n.addEventListener("abort", k, { once: !0 }), e !== this.#o || n.aborted)) k();
    await r, h(), n.removeEventListener("abort", k);
  }
  #p(e, n, r, _, k) {
    let h = e.taskOutput.taskId,
      E = Xm(h);
    if (!e.background(h, { atExit: "kill" }))
      throw Error(
        "The command had already ended when it was to be moved to the background, and its output was not kept. Run it again without run_in_background.",
      );
    let I = xUo(n),
      S = {
        listed: {
          taskId: h,
          ...(_.toolUseId !== void 0 && { tool_use_id: _.toolUseId }),
          ...(_.agentId !== void 0 && { agent_id: _.agentId }),
          command: ne(r, Z),
          ...(_.description && { description: ne(_.description, Z) }),
          output_path: E,
          limit_ms: I,
        },
        startedAt: this.#s(),
        pid: e.pid,
        cut: (g) => {
          if (S.ended || e.status !== "backgrounded") return !1;
          return (R(g), !0);
        },
      },
      R = (g, v) => {
        if (S.ended) return;
        let O = RUr(r, e.taskOutput, v, g.state !== "exited", void 0);
        if (
          (clearTimeout(z),
          N(),
          F(),
          (S.ended = { how: g, at: this.#s() }),
          this.#e.delete(h),
          S.unwanted)
        )
          this.#t?.store.remove(h);
        else this.#e.set(h, S), this.#u(S);
        this.#c().forEach(() => a("mcp_serve_background_command", "ending_dropped")),
          L.resolve(),
          this.#o++,
          this.#n.emit();
        try {
          if (e.status === "backgrounded") e.kill();
          e.cleanup(),
            Xwt(
              h,
              g.state === "exited"
                ? `
[exited with code ${g.exit_code}]
`
                : `
[killed]
`,
            ),
            U_(h),
            t(
              `mcp serve: background command ${h} ended: ${g.state}${g.state === "killed" && g.reason ? ` (${g.reason})` : ""}`,
            );
          let P = {
            elapsed_ms: Math.round(S.ended.at - S.startedAt),
            requested_timeout_ms: n ?? 0,
            deadline_ms: I,
            outcome: p(
              g.state !== "exited" ? "killed" : g.exit_code === 0 ? "completed" : "failed",
            ),
            stop_cause:
              g.state === "time_limit"
                ? w("deadline")
                : g.state === "killed"
                  ? me(g.reason)
                  : void 0,
            stopped_by: me(g.state === "stopped" ? g.stopped_by : void 0),
            subagent_owned: _.agentId !== void 0,
            unwanted: S.unwanted === !0,
            trigger:
              k === "person"
                ? w("user")
                : k === "message"
                  ? w("deliver_message")
                  : _.movedAtTimeout
                    ? w("timeout")
                    : w("explicit"),
            ...BEn(v?.shellUsage),
            tool_use_id: Zot(_.toolUseId),
            bash_command_kinds: O.commandClass?.bash_command_kinds,
            bash_programs: O.commandClass?.bash_programs,
            bash_test_scope: O.commandClass?.bash_test_scope,
            output_total_bytes: v === void 0 ? void 0 : e.taskOutput.outputFileSize,
          };
          if (
            (xUr(O.testOutcome, (te) =>
              l("tengu_background_shell_settled", { ...P, bash_test_outcome: te }),
            ),
            g.state === "exited")
          )
            D0t(r, g.exit_code);
        } catch (P) {
          i(H(P));
        }
      },
      z = setTimeout(S.cut, I, { state: "time_limit" }).unref(),
      C = (g) => {
        (S.stallTail = g), this.#o++, this.#n.emit();
      },
      N = PUr(
        h,
        (g) => {
          C(g), c("task_local_shell_stall_detected");
        },
        () => C(void 0),
      ),
      L = Promise.withResolvers(),
      F = Ut(async () => {
        S.cut({ state: "killed", reason: "daemon_exit" });
        let g = this.#t;
        if (g !== void 0) await L.promise, await g.store.settled(h);
      });
    if ((this.#e.set(h, S), this.#u(S), this.#t !== void 0))
      this.#m ??= setInterval(() => {
        let g = [...this.#e.values()].filter(({ ended: v, unwanted: O }) => !v && !O);
        if (g.length === 0) clearInterval(this.#m), (this.#m = void 0);
        g.forEach((v) => this.#u(v));
      }, J).unref();
    return (
      e.result
        .then(async (g) => {
          await e.taskOutput.flush().catch((v) => i(H(v))), R(we(g), g);
        })
        .catch((g) => {
          i(H(g)), R({ state: "killed" });
        }),
      this.#o++,
      this.#n.emit(),
      h
    );
  }
  #u({ listed: e, startedAt: n, ended: r }) {
    if (this.#t === void 0) return;
    let { store: _, wallNow: k } = this.#t,
      h = this.#s(),
      E = k(),
      { taskId: I, output_path: S, limit_ms: R } = e;
    _.write({
      listed: { taskId: I, output_path: S, limit_ms: R },
      started_at: Math.round(E - (h - n)),
      written_at: Math.round(E),
      ...(r && { ended: { how: r.how, at: Math.round(E - (h - r.at)) } }),
    });
  }
  #c() {
    let e = [...this.#e.values()].filter((n) => n.ended).slice(0, -be);
    return (
      e.forEach((n) => {
        this.#e.delete(n.listed.taskId),
          this.#t?.store.remove(n.listed.taskId),
          (this.#d = n.ended?.at);
      }),
      e
    );
  }
  async #f(e, n) {
    try {
      let { commands: r, counted: _ } = await e.readEarlier(),
        k = this.#s(),
        h = n(),
        E = r.map(({ listed: R, started_at: z, ended: C }) => {
          let N = k - Math.max(0, h - C.at);
          return {
            listed: R,
            startedAt: Math.min(N, k - Math.max(0, h - z)),
            cut: () => !1,
            ended: { how: C.how, at: N },
          };
        }),
        I = [...this.#e.values()];
      this.#e.clear(), [...E, ...I].forEach((R) => this.#e.set(R.listed.taskId, R));
      let S = this.#c();
      if (Object.values(_).some((R) => R > 0))
        l("tengu_mcp_serve_background_records_read", { ..._, dropped_for_room: S.length });
      if (E.length > 0) this.#o++, this.#n.emit();
    } catch (r) {
      i(H(r));
    }
  }
}
var _dn = new W(() => new ee());
function Bhi(e, n) {
  if (
    n !== "tool-container" ||
    !Tn() ||
    s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted" ||
    gFe()
  )
    return;
  let r = { said: !1 };
  _dn.of(e).keepRecordsIn(
    new G({
      folder: () => _e(LR(), "background-commands"),
      failed: (_) => {
        if (
          (t(
            `mcp serve: could not save or delete a background command's record on disk, so after a restart that command may be missing, out of date, or listed again after it was acknowledged: ${d(_)}`,
            { level: "error" },
          ),
          !r.said)
        )
          (r.said = !0), a("mcp_serve_background_command", "record_failed");
      },
    }),
  );
}
async function jhi(e, n, { session: r, callerGone: _ }) {
  let { seen: k, life: h, hold_ms: E, told: I, tool_use_ids: S } = eSl(e ?? {}),
    [R, ...z] = (S ?? []).filter((v) => !jzt().safeParse(v).success);
  if (R !== void 0)
    throw new A(
      `ReadCalls: ${y(R)} is not a valid tool_use_id${z.length > 0 ? ` (and ${z.length} more)` : ""}. An id is 1 to 128 letters, digits or _ . : @ -, and not only dots.`,
      "ReadCalls: a tool_use_id is not valid",
    );
  let C = _dn.of(r.host);
  await C.restored, C.forget(I ?? []);
  let N = () => S?.some((v) => !qYa(r, v)) ?? !1;
  if (k !== void 0 && h === C.life && E !== void 0 && !N()) {
    let v = new AbortController(),
      O = YYa(r, () => {
        if (N()) v.abort();
      }),
      P = xr(n, { signalB: _, timeoutMs: E, refTimer: !0 });
    try {
      await C.changedSince(k, AbortSignal.any([P.signal, v.signal]));
    } finally {
      P.cleanup(), O();
    }
  }
  let L = (S ?? XYa(r)).map((v) => {
    let O = C.taskIdOf(v);
    return { tool_use_id: v, ...(O === void 0 ? GYa(r, v) : { state: "background", taskId: O }) };
  });
  if (S !== void 0 && S.length > 0) {
    let v = (O) => U(L, (P) => P.state === O);
    l("tengu_mcp_serve_calls_read_by_id", {
      background: v("background"),
      running: v("running"),
      finished: v("finished"),
      unknown: v("unknown"),
    });
  }
  let F = [C.msSinceNewestDropped(), JYa(r)].filter((v) => v !== void 0),
    g = { ...C.list(), calls: L, ...(F.length > 0 && { dropped_ended_ms_ago: Math.min(...F) }) };
  return { summary: `${g.commands.length} commands, ${g.calls.length} calls`, output: g };
}
async function Whi(e, n, { session: r }) {
  let { tool_use_id: _, because: k } = ve().parse(e),
    h = _dn.of(r.host).moveRunning(_, k);
  return { summary: `moved: ${h}`, output: { moved: h } };
}
async function Ghi(e, n, { session: r }) {
  let { tool_use_id: _, ended: k } = ye().parse(e);
  return (_dn.of(r.host).noteAgentsEnded(_, k), { summary: "noted", output: {} });
}
async function zhi(e, n, { session: r }) {
  let { taskId: _ } = ke().parse(e),
    k = _dn.of(r.host).stop(_);
  return { summary: `stopped: ${k}`, output: { stopped: k } };
}
export { qls, Fhi, $hi, Uhi, r1d, _dn, Bhi, jhi, Whi, Ghi, zhi };
