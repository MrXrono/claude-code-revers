// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Xa, ne, Dw, qe, Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, M, ce, x, j, I, Te, u, Fn, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, K, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, ka, HE, ole, Cb } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Td, _R } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Kie } from "/$bunfs/root/chunk-f5webssj.js";
import { Hr, ut, EFn } from "/$bunfs/root/chunk-damdrea3.js";
import { t, y, te, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot, JGt } from "/$bunfs/root/chunk-6w9kfknr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { tm, UD, e_, hU } from "/$bunfs/root/chunk-fec5znh0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tc, vp } from "/$bunfs/root/chunk-x6psp7ab.js";
import { Nxe, So } from "/$bunfs/root/chunk-canq8wx5.js";
import { Us } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { CW } from "/$bunfs/root/chunk-dp4gr656.js";
import { ol, Tu } from "/$bunfs/root/chunk-amve48s7.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { tZ, mz, D8o, _on } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { $p, Jjt, xae } from "/$bunfs/root/chunk-bsm28qf6.js";
import { dW, Mf } from "/$bunfs/root/chunk-dkyakv15.js";
import { RRn } from "/$bunfs/root/chunk-x3pc8vx6.js";
import { Zsn } from "/$bunfs/root/chunk-k6z046gp.js";
import { ew } from "/$bunfs/root/chunk-1vq6jg09.js";
import { r1r } from "/$bunfs/root/chunk-6q7sbdmz.js";
import { Md, gGo } from "/$bunfs/root/chunk-9tghngef.js";
import { qk } from "/$bunfs/root/chunk-5geg76xb.js";
import { VGe } from "/$bunfs/root/chunk-adazjzfc.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { vn, o0n } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Sb, Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { O_, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k, De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function HXn(e) {
  return function (r) {
    let l = e * 2 ** (r - 1),
      p = Math.round(l * (0.5 + Math.random() / 2));
    return G(p);
  };
}
import { readdir as Se, readFile as Ve, unlink as $e, writeFile as pe } from "fs/promises";
import { basename as Ge, dirname as Ae, join as V } from "path";
function Mra(e) {
  if (So().taskList.leaderTeamName === e) return;
  (So().taskList.leaderTeamName = e), srt();
}
function oBo(e) {
  if (So().taskList.sessionListId === e) return;
  (So().taskList.sessionListId = e), srt();
}
function Jql(e) {
  return So().taskList.updated.subscribe(e);
}
function srt() {
  try {
    So().taskList.updated.emit();
  } catch {}
}
var $Re = f(() => j(["pending", "in_progress", "completed"])),
  et = f(() =>
    u({
      id: o(),
      subject: o(),
      description: o(),
      activeForm: o().optional(),
      owner: o().optional(),
      status: $Re(),
      blocks: I(o()),
      blockedBy: I(o()),
      metadata: Te(o(), ce()).optional(),
    }),
  ),
  Dra = ".highwatermark",
  Xe = 16,
  Gt = new Set(["ELOOP", "EISDIR", "ENXIO"]);
function nt(e) {
  return (
    e.code === "AlreadyExists" ||
    (e.code === "Failed" && e.telemetryCode !== void 0 && Gt.has(e.telemetryCode))
  );
}
var J = { retries: { retries: 30, minTimeout: 5, maxTimeout: 100 }, onCompromised: (e) => i(e) },
  Xt = 2000,
  Qt = { list: { ...J, retries: 0 }, task: { ...J, retries: { ...J.retries, retries: 4 } } };
function rt(e) {
  return V(j0(e), Dra);
}
async function ee(e, n) {
  return (await st(e, n)) ?? 0;
}
async function st(e, n) {
  if (n) {
    let l = await n.read([ut.taskListHighWaterMark(s$(e))]);
    if (!l.ok) return null;
    let p = l.value.items[0];
    if (!p?.found) return 0;
    let h = parseInt(Buffer.from(p.value).toString("utf8").trim(), 10);
    return isNaN(h) ? null : h;
  }
  let r = rt(e);
  try {
    let l = (await Ve(r, "utf8")).trim(),
      p = parseInt(l, 10);
    return isNaN(p) ? null : p;
  } catch (l) {
    return b(l) === "ENOENT" ? 0 : null;
  }
}
async function de(e, n, r) {
  if (r) {
    let p = await r.write(ut.taskListHighWaterMark(s$(e)), String(n), {
      publishDiscipline: "inPlace",
    });
    if (!p.ok) {
      let h = ole(O_(p.error));
      throw Object.assign(
        new A(
          `[Tasks] high-water mark write failed: ${p.error.code}`,
          "tasks high-water mark v5 write failed",
        ),
        h === void 0 ? {} : { code: h },
      );
    }
    return;
  }
  let l = rt(e);
  await pe(l, String(n), { encoding: "utf8" });
}
async function Yt(e, n, r) {
  try {
    if (n > (await ee(e, r))) await de(e, n, r);
  } catch (l) {
    t(`[Tasks] could not record skipped task id ${n}: ${d(l)}`);
  }
}
function c9() {
  if (s.CLAUDE_CODE_ENABLE_TASKS === !1) return !1;
  return !0;
}
async function Qql(e, n) {
  let r = j0(e),
    l;
  try {
    l = await oe(e, n);
    let p = [];
    if (n) {
      let g = await Ie(n, e);
      if (g === null) return !1;
      if (((p = g.filter((w) => !w.startsWith("."))), p.length > 0)) {
        let w = await n.read(p.map((T) => H(e, T)));
        if (!w.ok)
          return (t(`[Tasks] Failed to read task list ${e} before a reset: ${w.error.code}`), !1);
        if (w.value.items.length !== p.length) return !1;
        for (let [T, _] of w.value.items.entries()) {
          if (!_.found) continue;
          let S = ge(p[T], Buffer.from(_.value).toString("utf8"));
          if (S === null) continue;
          if (S.status !== "completed") return !1;
        }
      }
    } else if ((await wN(e)).some((w) => w.status !== "completed")) return !1;
    let h = n ? Oe(p) : await dt(e);
    if (h > 0) {
      let g = await ee(e, n);
      if (h > g) await de(e, h, n);
    }
    if (n) for (let g of p) await n.delete(ut.task(s$(e), g));
    else {
      let g;
      try {
        g = await Se(r);
      } catch {
        g = [];
      }
      for (let w of g)
        if (w.endsWith(".json") && !w.startsWith(".")) {
          let T = V(r, w);
          try {
            await $e(T);
          } catch {}
        }
    }
    return (srt(), !0);
  } finally {
    await vp(l, "[Tasks] resetTaskList");
  }
}
function yv() {
  if (s.CLAUDE_CODE_TASK_LIST_ID) return s.CLAUDE_CODE_TASK_LIST_ID;
  let { sessionListId: e, leaderTeamName: n } = So().taskList,
    r = dW();
  if (r) return e ?? r.teamName;
  return Mf() || e || n || s7t(B());
}
function s7t(e) {
  return Kie()?.ownTaskListId ?? e;
}
function s$(e) {
  return e.replace(/[^a-zA-Z0-9_-]/g, "-");
}
function j0(e) {
  return V(ot(), "tasks", s$(e));
}
function z(e, n) {
  return V(j0(e), `${s$(n)}.json`);
}
function H(e, n) {
  return ut.task(s$(e), s$(n));
}
async function Ie(e, n) {
  let r = { namespace: "task", listId: s$(n) },
    l = [],
    p = await Tc(
      (h) => e.listEntries(r, { cursor: h, skipKeyStats: !0 }),
      (h) => {
        for (let g of h)
          if (g.kind === "key" && g.key.namespace === "task" && "taskId" in g.key)
            l.push(g.key.taskId);
      },
    );
  switch (p.status) {
    case "done":
      return l;
    case "error":
      return (t(`[Tasks] Failed to list task list ${n}: ${p.error.code}`), null);
    case "capped":
      return (
        t(`[Tasks] Listing task list ${n} exceeded ${Sb} pages; treating the listing as failed`),
        null
      );
  }
}
async function at(e, n) {
  let r = { namespace: "task", listId: s$(n) },
    l = [],
    p;
  try {
    p = await Tc(
      (g) => e.listEntries(r, { cursor: g, includeValue: !0 }),
      (g) => {
        for (let w of g) {
          if (w.kind !== "key" || w.key.namespace !== "task" || !("taskId" in w.key)) continue;
          let T = w.key.taskId;
          if (w.value instanceof Uint8Array && T === s$(T))
            l.push(ge(T, Buffer.from(w.value).toString("utf8")));
          else l.push(Lde(n, T, e));
        }
      },
    );
  } finally {
    await Promise.allSettled(l);
  }
  switch (p.status) {
    case "done":
      break;
    case "error":
      return (t(`[Tasks] Failed to list task list ${n}: ${p.error.code}`), null);
    case "capped":
      return (
        t(`[Tasks] Listing task list ${n} exceeded ${Sb} pages; treating the listing as failed`),
        null
      );
  }
  return (await Promise.all(l))
    .filter((g) => g !== null)
    .sort((g, w) => Number(g.id) - Number(w.id));
}
async function Zql(e, n) {
  if (ae() && n !== void 0) return at(n, e);
  return wN(e);
}
async function rBo(e, n) {
  let r = j0(e);
  try {
    if (ae() && n !== void 0) {
      await n.ensureScope({ namespace: "task", listId: s$(e) });
      return;
    }
    await re().mkdir(r);
  } catch {}
}
function Oe(e) {
  let n = 0;
  for (let r of e) {
    let l = parseInt(r, 10);
    if (!isNaN(l) && l > n) n = l;
  }
  return n;
}
async function dt(e, n) {
  if (n) {
    let h = await Ie(n, e);
    if (h === null)
      throw new A("[Tasks] Could not list the task list to determine its highest task id");
    return Oe(h);
  }
  let r = j0(e),
    l;
  try {
    l = await Se(r);
  } catch {
    return 0;
  }
  let p = 0;
  for (let h of l) {
    if (!h.endsWith(".json")) continue;
    let g = parseInt(h.replace(".json", ""), 10);
    if (!isNaN(g) && g > p) p = g;
  }
  return p;
}
async function JEn(e, n) {
  let [r, l] = await Promise.all([dt(e, n), ee(e, n)]);
  return Math.max(r, l);
}
async function e4l(e, n, r) {
  let l;
  try {
    l = await oe(e, r);
    let p = await JEn(e, r),
      h = String(p + 1);
    if (r)
      for (let g = 1; ; g++) {
        let w = { id: h, ...n },
          T = await r.write(H(e, h), y(w, null, 2), { precondition: { type: "ifAbsent" } });
        if (T.ok) break;
        if (!nt(T.error))
          throw new A(
            `[Tasks] Failed to create task ${h}: ${T.error.code}`,
            "[Tasks] v5 task create write failed",
          );
        let _ = T.error.code === "Failed" ? T.error.telemetryCode : void 0;
        if (
          (t(
            `[Tasks] createTask: task id ${h} is held by an entry the listing did not report (${_ ?? T.error.code}); taking the next id`,
          ),
          await Yt(e, Number(h), r),
          g >= Xe)
        )
          throw new A(
            `[Tasks] Failed to create a task: could not claim a free task id after ${Xe} attempts; last tried ${z(e, h)}, which exists and could not be claimed \u2014 the task listing may have failed, or the entry is not a task file`,
            "[Tasks] v5 task create gave up: no free task id",
          );
        h = String(Number(h) + 1);
      }
    else {
      let g = { id: h, ...n },
        w = z(e, h);
      await pe(w, y(g, null, 2), { encoding: "utf8" });
    }
    return (srt(), h);
  } finally {
    await vp(l, "[Tasks] createTask");
  }
}
function ge(e, n) {
  try {
    let r = te(n),
      l = et().safeParse(r);
    if (!l.success)
      return (t(`[Tasks] Task ${e} failed schema validation: ${l.error.message}`), null);
    return l.data;
  } catch (r) {
    if ((t(`[Tasks] Failed to read task ${e}: ${d(r)}`), !(r instanceof SyntaxError))) i(r);
    return null;
  }
}
async function Zt(e, n, r) {
  let l = await e.read([H(n, r)]);
  if (!l.ok) return (t(`[Tasks] Failed to read task ${r}: ${l.error.code}`), null);
  let p = l.value.items[0];
  if (!p.found) return null;
  return ge(r, Buffer.from(p.value).toString("utf8"));
}
async function t4l(e, n, r, l, { wholeOrNothing: p = !1 } = {}) {
  let h,
    g = 0,
    w = [],
    T = async () => {
      let _ = 0;
      for (let S of w) {
        let E;
        try {
          if (l) {
            let R = await l.delete(H(e, S));
            E = R.ok ? void 0 : R.error.code;
          } else await $e(z(e, S));
        } catch (R) {
          let P = b(R);
          E = P === "ENOENT" ? void 0 : (P ?? d(R));
        }
        if (E !== void 0) _++, t(`[Tasks] restoreTaskList: task ${S} not taken back: ${E}`);
      }
      return _;
    };
  try {
    if (((h = await oe(e, l)), (await JEn(e, l)) > 0)) return { restored: !1, written: g };
    for (let _ of n) {
      if (l) {
        let S = await l.write(H(e, _.id), y(_, null, 2), { precondition: { type: "ifAbsent" } });
        if (S.ok) g++, w.push(_.id);
        else t(`[Tasks] restoreTaskList: task ${_.id} not written: ${S.error.code}`);
        continue;
      }
      try {
        await pe(z(e, _.id), y(_, null, 2), { encoding: "utf8", flag: "wx" }), g++, w.push(_.id);
      } catch (S) {
        t(`[Tasks] restoreTaskList: task ${_.id} not written: ${b(S) ?? "unknown"}`);
      }
    }
    if (p && g < n.length) {
      let _ = await T();
      return { restored: !1, written: 0, refused: n.length - g, ...(_ > 0 && { left: _ }) };
    }
    await de(e, r, l);
  } catch (_) {
    if (p) await T();
    throw _;
  } finally {
    await vp(h, "[Tasks] restoreTaskList");
  }
  return (srt(), { restored: !0, written: g });
}
async function n4l(e, n, r) {
  let l;
  try {
    l = await oe(e, r);
    let p = !1;
    if (r) {
      let g = await r.write(H(e, n.id), y(n, null, 2), { precondition: { type: "ifAbsent" } });
      if (!g.ok && !nt(g.error))
        throw new A(
          `[Tasks] Failed to write task ${n.id}: ${g.error.code}`,
          "[Tasks] v5 task write under id failed",
        );
      p = g.ok;
    } else
      try {
        await pe(z(e, n.id), y(n, null, 2), { encoding: "utf8", flag: "wx" }), (p = !0);
      } catch (g) {
        if (b(g) !== "EEXIST") throw g;
      }
    let h = Number(n.id);
    if (Number.isSafeInteger(h) && h > (await ee(e, r))) await de(e, h, r);
    if (p) srt();
    return p;
  } finally {
    await vp(l, "[Tasks] writeTaskUnderId");
  }
}
async function NXn(e, n, r) {
  let l;
  try {
    if (((l = await oe(e, r)), n <= (await ee(e, r)))) return !1;
    return (await de(e, n, r), !0);
  } finally {
    await vp(l, "[Tasks] raiseTaskIdMark");
  }
}
async function Lde(e, n, r) {
  if (r) return Zt(r, e, n);
  let l = z(e, n);
  try {
    let p = await Ve(l, "utf8"),
      h = te(p),
      g = et().safeParse(h);
    if (!g.success)
      return (t(`[Tasks] Task ${n} failed schema validation: ${g.error.message}`), null);
    return g.data;
  } catch (p) {
    if (b(p) === "ENOENT") return null;
    if (
      (t(`[Tasks] Failed to read task ${n}: ${d(p)}`, { level: "error" }),
      !(p instanceof SyntaxError) && !Cb(p) && !HE(p))
    )
      i(p);
    return null;
  }
}
var lt = "bot_protected_tengu_groovy_wadler";
class Fe extends A {}
function ie(e) {
  return new Fe(`The task was not updated. ${e}`, "[Tasks] refused to update a task file");
}
async function Qe(e) {
  try {
    await e.recheckBeforeWrite();
  } catch (n) {
    throw ie(d(n));
  }
}
async function Jt(e, n, r) {
  let l = z(e, n),
    p = Ae(l),
    h = Ae(Ae(p)),
    g = re(),
    w = l,
    T;
  try {
    let _ = Td(Ao(g, h).resolvedPath) ? await g.realpath(h) : h,
      { resolvedPath: S } = Ao(g, V(_, "tasks", Ge(p)));
    (w = V(S, Ge(l))), (T = await e_(w, [w]));
  } catch (_) {
    if (b(_) === "ENOENT") return null;
    throw _ instanceof tm ? ie(_.message.replaceAll(w, l)) : _;
  }
  try {
    let _ = await T.readExisting();
    if (!_) return null;
    let S = ge(n, _.content);
    if (S?.id !== n) throw ie(`${l} does not hold this task.`);
    let E = ye(S, r, n),
      R = y(E, null, 2);
    return (
      await Qe(T),
      await UD(T.ioPath, R, {
        encoding: "utf8",
        heldDirectory: T.heldDirectory,
        beforeRename: () => Qe(T),
        refuseHardLinkedInPlace: !0,
      }),
      srt(),
      E
    );
  } catch (_) {
    return hU(_ instanceof tm ? ie(_.message) : _, T, l);
  } finally {
    await T.close().catch(() => {});
  }
}
async function ft(e, n, r) {
  let l = j0(e),
    p = _R(l) && !Td(l),
    h = X(lt, { safe: !0 });
  if (h && !p) return Jt(e, n, r);
  let g = await Lde(e, n);
  if (!g) return null;
  if (h && g.id !== n) throw ie(`${z(e, n)} does not hold this task.`);
  let w = ye(g, r, n),
    T = z(e, n);
  return (await Po(T, y(w, null, 2)), srt(), w);
}
var Vt = 5,
  en = HXn(50);
async function xe(e, n, r, l) {
  let p = H(n, r);
  for (let h = 1; ; h++) {
    let g = !1,
      w = await e.update(p, (_) => {
        let S = _ === void 0 ? null : ge(r, Buffer.from(_.value).toString("utf8"));
        if (((g = S !== null && S.id !== r && X(lt, { safe: !0 })), g))
          return { skip: !0, result: void 0 };
        let E = l(S);
        return "write" in E
          ? { write: y(E.write, null, 2), result: E.result }
          : { skip: !0, result: E.result };
      });
    if (w.ok) {
      if (g) throw ie(`${s$(r)}.json does not hold this task.`);
      if (w.value.written) srt();
      return w.value.result;
    }
    if (!(w.error.code === "Unavailable" && w.error.telemetryCode === "LockSuspect") || h >= Vt)
      throw (
        t(
          `[Tasks] update of task ${r} failed after ${h} attempt(s): ${w.error.code}${"telemetryCode" in w.error && w.error.telemetryCode ? ` (${w.error.telemetryCode})` : ""}`,
        ),
        new A(
          `[Tasks] Failed to update task ${r}: ${w.error.code}`,
          "[Tasks] v5 task update write failed",
        )
      );
    await (w.error.retryAfterMs !== void 0 ? G(w.error.retryAfterMs) : en(h));
  }
}
function ye(e, n, r) {
  let l = typeof n === "function" ? n(e) : n;
  return { ...e, ...l, id: r };
}
async function tn(e, n, r, l) {
  return (
    (await xe(e, n, r, (h) => {
      if (!h) return { result: null };
      let g = ye(h, l, r);
      return { write: g, result: g };
    })) ?? null
  );
}
async function irt(e, n, r, l) {
  if (!(await Lde(e, n, l))) return null;
  let p;
  try {
    return ((p = await Ee(e, n)), await (l ? tn(l, e, n, r) : ft(e, n, r)));
  } finally {
    await vp(p, "[Tasks] updateTask");
  }
}
async function o4l(e, n, r, l, p) {
  let h = await Ee(e, n);
  try {
    return await xe(p, e, n, (g) =>
      g?.status === r ? { write: ye(g, { status: l }, n), result: r } : { result: g?.status },
    );
  } finally {
    await vp(h, "[Tasks] updateTaskStatusIf");
  }
}
async function mt(...e) {
  try {
    return (await irt(...e), !0);
  } catch (n) {
    if (!(n instanceof Fe)) throw n;
    return (t(`[Tasks] Passed over task ${s$(e[1])}: its update was refused`), !1);
  }
}
async function QEn(e, n, r) {
  let l = z(e, n),
    p = { taskListId: e, taskId: n, at: performance.now() },
    h = await ze(`${s$(e)}/.delete`),
    g;
  try {
    let w = parseInt(n, 10);
    if (w > (await ee(e, r))) {
      if (((g = await Ze(p, "list", (T) => oe(e, r, T))), w > (await ee(e, r)))) await de(e, w, r);
      await vp(g, "[Tasks] deleteTask"), (g = void 0);
    }
    if (((g = await Ze(p, "task", (T) => Ee(e, n, T))), r)) {
      let T = await r.delete(H(e, n));
      if (!T.ok) return (t(`[Tasks] Failed to delete task ${n}: ${T.error.code}`), !1);
      if (!T.value.existed) return !1;
    } else
      try {
        await $e(l);
      } catch (T) {
        if (b(T) === "ENOENT") return !1;
        throw T;
      }
  } catch {
    return !1;
  } finally {
    await vp(g, "[Tasks] deleteTask"), await h();
  }
  try {
    let w = await wN(e, r);
    for (let T of w)
      if (T.blocks.includes(n) || T.blockedBy.includes(n))
        await mt(
          e,
          T.id,
          (_) => ({
            blocks: _.blocks.filter((S) => S !== n),
            blockedBy: _.blockedBy.filter((S) => S !== n),
          }),
          r,
        );
    return (srt(), !0);
  } catch {
    return !1;
  }
}
async function wN(e, n) {
  if (n) return (await at(n, e)) ?? [];
  let r = j0(e),
    l;
  try {
    l = await Se(r);
  } catch {
    return [];
  }
  let p = l.filter((g) => g.endsWith(".json")).map((g) => g.replace(".json", ""));
  return (await Promise.all(p.map((g) => Lde(e, g))))
    .filter((g) => g !== null)
    .sort((g, w) => Number(g.id) - Number(w.id));
}
function Lra(e) {
  return /^[1-9]\d*$/.test(e);
}
async function Hra(e, n) {
  let r;
  if (n) r = await Ie(n, e);
  else
    try {
      r = (await Se(j0(e))).filter((w) => w.endsWith(".json")).map((w) => w.replace(".json", ""));
    } catch (w) {
      r = b(w) === "ENOENT" ? [] : null;
    }
  if (r === null) return null;
  let l = r.filter(Lra).sort((w, T) => Number(w) - Number(T)),
    p = await Promise.all(l.map((w) => Lde(e, w, n))),
    h = await st(e, n);
  if (h === null) return null;
  let g = p.filter((w, T) => w?.id === l[T]);
  return { tasks: g.length === l.length ? g : null, highestId: Math.max(h, Oe(r)) };
}
function ZEn(e, n) {
  let r = { ...e };
  for (let [l, p] of Object.entries(n))
    if (p === null) delete r[l];
    else r[l] = p;
  return r;
}
async function FXn(e, n, r, l) {
  let [p, h] = await Promise.all([Lde(e, n, l), Lde(e, r, l)]);
  if (!p || !h) return !1;
  if (!p.blocks.includes(r)) await irt(e, n, (g) => ({ blocks: C([...g.blocks, r]) }), l);
  if (!h.blockedBy.includes(n)) await irt(e, r, (g) => ({ blockedBy: C([...g.blockedBy, n]) }), l);
  return !0;
}
async function nn(e, n) {
  await rBo(e, n);
  let r = V(j0(e), ".lock");
  try {
    await re().mkdir(j0(e)), await pe(r, "", { flag: "wx" });
  } catch {}
  return r;
}
async function oe(e, n, r = J) {
  if (K()) return ze(s$(e));
  let l = await nn(e, n);
  return tc(l, r);
}
function Ee(e, n, r = J) {
  if (K()) return ze(`${s$(e)}/${s$(n)}`);
  let l = z(e, n);
  return tc(`${l}.v5-lock-anchor`, { lockfilePath: `${l}.lock`, realpath: !1, ...J, ...r });
}
function ze(e) {
  return new Promise((n) => {
    So().taskList.locks.run(e, () => new Promise((r) => n(async () => r())));
  });
}
async function r4l(e, n, r, l = {}, p) {
  if (!(await Lde(e, n, p))) return { success: !1, reason: "task_not_found" };
  if (l.checkAgentBusy) return rn(e, n, r, p);
  let g;
  try {
    if (((g = await Ee(e, n)), p)) {
      let R = await xe(p, e, n, (N) => Ye(N, n, r, void 0));
      if (R !== "needs_open_blockers") return R ?? { success: !1, reason: "task_not_found" };
      let P = await wN(e, p),
        F = new Set(P.filter((N) => N.status !== "completed").map((N) => N.id)),
        me = await xe(p, e, n, (N) => Ye(N, n, r, F));
      return me === void 0 || me === "needs_open_blockers"
        ? { success: !1, reason: "task_not_found" }
        : me;
    }
    let w = await Lde(e, n);
    if (!w) return { success: !1, reason: "task_not_found" };
    if (w.owner && w.owner !== r) return { success: !1, reason: "already_claimed", task: w };
    if (w.status === "completed") return { success: !1, reason: "already_resolved", task: w };
    let T = await wN(e),
      _ = new Set(T.filter((R) => R.status !== "completed").map((R) => R.id));
    if (w.blockedBy.filter((R) => _.has(R)).length > 0)
      return { success: !1, reason: "blocked", task: w };
    return { success: !0, task: await ft(e, n, { owner: r }) };
  } catch (w) {
    return (
      t(`[Tasks] Failed to claim task ${n}: ${d(w)}`),
      i(w),
      { success: !1, reason: "task_not_found" }
    );
  } finally {
    await vp(g, "[Tasks] claimTask");
  }
}
function Ye(e, n, r, l) {
  if (!e) return { result: { success: !1, reason: "task_not_found" } };
  if (e.owner && e.owner !== r)
    return { result: { success: !1, reason: "already_claimed", task: e } };
  if (e.status === "completed")
    return { result: { success: !1, reason: "already_resolved", task: e } };
  if (e.blockedBy.length > 0) {
    if (!l) return { result: "needs_open_blockers" };
    if (e.blockedBy.filter((g) => l.has(g)).length > 0)
      return { result: { success: !1, reason: "blocked", task: e } };
  }
  let p = ye(e, { owner: r }, n);
  return { write: p, result: { success: !0, task: p } };
}
async function rn(e, n, r, l) {
  let p;
  try {
    p = await oe(e, l);
    let h = await wN(e, l),
      g = h.find((E) => E.id === n);
    if (!g) return { success: !1, reason: "task_not_found" };
    if (g.owner && g.owner !== r) return { success: !1, reason: "already_claimed", task: g };
    if (g.status === "completed") return { success: !1, reason: "already_resolved", task: g };
    let w = new Set(h.filter((E) => E.status !== "completed").map((E) => E.id));
    if (g.blockedBy.filter((E) => w.has(E)).length > 0)
      return { success: !1, reason: "blocked", task: g };
    if (h.filter((E) => E.status !== "completed" && E.owner === r && E.id !== n).length > 0)
      return { success: !1, reason: "agent_busy", task: g };
    return { success: !0, task: await irt(e, n, { owner: r }, l) };
  } catch (h) {
    return (
      t(`[Tasks] Failed to claim task ${n} with busy check: ${d(h)}`),
      i(h),
      { success: !1, reason: "task_not_found" }
    );
  } finally {
    await vp(p, "[Tasks] claimTaskWithBusyCheck");
  }
}
async function pSt(e, n, r, l, p) {
  let h = So().taskList.sessionListId ?? e,
    w = (await wN(h, p)).filter(
      (E) => E.status !== "completed" && (E.owner === n || E.owner === r),
    ),
    T = [];
  for (let E of w) if (await mt(h, E.id, { owner: void 0, status: "pending" }, p)) T.push(E);
  if (T.length > 0) t(`[Tasks] Unassigned ${T.length} task(s) from ${r}`);
  let S = `${r} ${l === "terminated" ? "was terminated" : "has shut down"}.`;
  if (T.length > 0) {
    Ct().recordSessionEvent(void 0, { source: { type: "unknown", id: null } });
    let E = T.map((R) => `#${R.id} "${R.subject}"`).join(", ");
    S += ` ${T.length} task(s) were unassigned: ${E}. Use TaskList to check availability and TaskUpdate with owner to reassign them to idle teammates.`;
  }
  return {
    unassignedTasks: T.map((E) => ({ id: E.id, subject: E.subject })),
    notificationMessage: S,
  };
}
async function Ze(e, n, r) {
  let { lockWaitedOutAt: l } = So().taskList,
    p = `${s$(e.taskListId)}/${n}`,
    h = (l.get(p) ?? -1 / 0) >= e.at,
    g = performance.now();
  try {
    let w = await r(h ? Qt[n] : J);
    return (l.delete(p), w);
  } catch (w) {
    if (performance.now() - g > Xt) l.set(p, performance.now());
    t(`[Tasks] deleting task ${e.taskId} without a lock: ${d(w)}`, { level: "warn" });
    return;
  }
}
import { join as ve } from "path";
var sn = new Set(["to", "summary", "message", "notify_when_idle"]),
  Le = "antml:",
  Me = "</summary>",
  pt = '<parameter name="message">',
  gt = `<${Le}parameter name="message">`,
  on = new RegExp(
    `<(?:${Le})?parameter\\b|</(?:${Le})?(?:parameter|invoke|function_calls|message)>`,
  );
function XGs(e) {
  let n = yt(e);
  return n !== void 0 && n.unrepaired === void 0 ? n.split : void 0;
}
function yt(e) {
  if (!k(e)) return;
  let { message: n, summary: r } = e;
  if (
    typeof e.to !== "string" ||
    (n !== void 0 && n !== null) ||
    typeof r !== "string" ||
    !Object.keys(e).every((p) => sn.has(p))
  )
    return;
  let l = r.indexOf(Me);
  while (l !== -1) {
    let p = l + Me.length;
    while (p < r.length && /\s/.test(r.charAt(p))) p++;
    let h = r.startsWith(gt, p) ? "namespaced" : r.startsWith(pt, p) ? "bare" : void 0;
    if (h !== void 0) {
      let g = h === "namespaced" ? gt : pt,
        w = r.slice(p + g.length).trimEnd();
      if (w.trim().length === 0) return;
      return {
        split: { summary: r.slice(0, l).trim(), message: w, openerForm: h },
        unrepaired: on.test(w) ? "markup" : an(w) ? "json" : void 0,
      };
    }
    l = r.indexOf(Me, l + Me.length);
  }
  return;
}
function YUr(
  e,
  {
    applySplit: n = !0,
    acceptSessionId: r = !0,
    takesIdInBrackets: l = !0,
    takesDesktopId: p = !0,
  } = {},
) {
  if (!k(e)) return null;
  let { message: h, summary: g } = e,
    w = [],
    T = yt(e),
    _ = T?.unrepaired === void 0 ? T?.split : void 0;
  if (_ !== void 0 && n)
    (h = _.message), (g = _.summary), w.push(`split_slipped_summary_${_.openerForm}`);
  if (typeof h === "string" && (typeof g !== "string" || g.trim().length === 0)) {
    let F = Co(h.trim()).trim();
    if (F.length > 0) (g = F), w.push("derive_summary");
  }
  if (typeof g === "string" && g.length > o0n)
    (g = ne(g, o0n - 1) + "\u2026"), w.push("truncate_summary");
  let S = typeof e.to === "string" && l ? _on(e.to, p) : e.to;
  if (S !== e.to) w.push("session_id_in_brackets");
  let E = typeof S === "string" && r ? D8o(S) : S;
  if (E !== S) w.push("bare_session_id");
  let [R] = w,
    P =
      T?.unrepaired !== void 0
        ? `split_slipped_summary_${T.split.openerForm}_unrepaired_${T.unrepaired}`
        : _ !== void 0 && !n
          ? `split_slipped_summary_${_.openerForm}_detect_only`
          : R;
  if (P === void 0) return null;
  return {
    input: {
      ...e,
      ...(E !== void 0 && { to: E }),
      ...(h !== void 0 && { message: h }),
      ...(g !== void 0 && { summary: g }),
    },
    shapeClass: P,
  };
}
function an(e) {
  let n = e.trim();
  if (!n.startsWith("{") && !n.startsWith("[")) return !1;
  try {
    let r = te(n);
    return typeof r === "object" && r !== null;
  } catch {
    return !1;
  }
}
import { createPublicKey as dn, generateKeyPairSync as un, sign as ln, verify as cn } from "crypto";
var fn = "bot_protected_tengu_tranquil_rain";
function D3e() {
  return X(fn, { safe: !0 });
}
function kt(e) {
  return Buffer.from(
    y([
      "claude-team-lead-entry-v1",
      e.msg_id,
      e.from,
      e.timestamp,
      e.text,
      e.summary ?? null,
      e.color ?? null,
      e.from_plugin ?? null,
    ]),
  );
}
function Re(e) {
  return e.toLowerCase();
}
var ht = /^(\d+)\.([\w-]+)$/;
function jql(e) {
  if (!D3e()) return;
  let n;
  try {
    n = un("ed25519");
  } catch (l) {
    throw Error(
      "Claude Code couldn't create the signing key that a teammate in its own terminal pane needs, so the teammate was not started. To run teammates without panes, restart Claude Code with --teammate-mode in-process, or set teammateMode to in-process in your settings and restart.",
      { cause: l },
    );
  }
  So().mailbox.leadEntryKeys.set(Re(e), n.privateKey);
  let r = n.publicKey.export({ format: "der", type: "spki" }).toString("base64url");
  return `${Date.now()}.${r}`;
}
function nBo(e) {
  So().mailbox.leadEntryKeys.delete(Re(e));
}
function Wql(e) {
  return So().mailbox.leadEntryKeys.has(Re(e));
}
function wt(e, n) {
  let r = typeof e === "string" && gGo.has(n.from) ? So().mailbox.leadEntryKeys.get(Re(e)) : void 0;
  return r && ln(null, kt(n), r).toString("base64url");
}
function Gql(e) {
  return e.replace(/^\d+/, String(Date.now()));
}
function bt(e) {
  let n = Number(ht.exec(e)?.[1]);
  return Number.isSafeInteger(n) ? n : void 0;
}
function mn(e) {
  let n = ht.exec(e)?.[2];
  if (n === void 0) return;
  try {
    let r = dn({ key: Buffer.from(n, "base64url"), format: "der", type: "spki" });
    return r.asymmetricKeyType === "ed25519" ? r : void 0;
  } catch {
    return;
  }
}
function Tt(e, n) {
  let r = mn(e);
  if (r === void 0 || typeof n.lead_sig !== "string") return !1;
  try {
    return cn(null, kt(n), r, Buffer.from(n.lead_sig, "base64url"));
  } catch {
    return !1;
  }
}
var Q = se(new Map(), (e) => e.clear()),
  D = se(new Map(), (e) => e.clear()),
  _t = 64,
  pn = f(() => u({ type: j(["shutdown_approved", "shutdown_rejected"]), requestId: o() })),
  gn = f(() => u({ type: o(), requestId: o().optional(), from: o().optional() }));
function zql(e, n) {
  if ((Q.set(e, n), Q.size > _t)) Q.delete(Q.keys().next().value ?? e);
}
function XUr(e, n, r) {
  if ((D.set(e, { addressee: n, byLead: r, used: !1 }), D.size > _t)) {
    let l = [...D],
      p = l.find(([, h]) => h.used) ?? l.find(([, h]) => !h.byLead) ?? l[0];
    D.delete(p?.[0] ?? e);
  }
}
function Kql(e) {
  D.delete(e);
}
function Ira(e) {
  for (let [n, r] of D) if (r.addressee === e) D.delete(n);
}
function xt(e, n) {
  let r = Mt(e),
    l = D.get(r?.requestId ?? "");
  return (
    r?.type === "shutdown_approved" && r.from === n && !(l?.addressee === n && l.byLead) && D3e()
  );
}
function St(e) {
  return Mt(e)?.type === "shutdown_request" && D3e();
}
function Vql(e, n) {
  let r = D.get(e);
  return r?.addressee === n && !r.used;
}
function XEn(e, n, r) {
  let l = D.get(e),
    p = l?.addressee === n && !l.used,
    h = (p && l?.byLead === !0) || r === "verified" || !D3e();
  if (l && p && h) l.used = !0;
  return h;
}
function JUr(e, n) {
  let r = D.get(e);
  if (r?.addressee === n) r.used = !1;
}
function qql(e, n) {
  return n !== void 0 && Q.get(e) === n;
}
function Yql(e) {
  Q.delete(e);
}
function Et(e) {
  if (Q.size === 0) return;
  for (let n of e) {
    let r = n?.text;
    if (typeof r !== "string" || !r.includes('"shutdown_')) continue;
    let l = pn().safeParse(tt(r));
    if (l.success) Q.delete(l.data.requestId);
  }
}
function Mt(e) {
  let n = gn().safeParse(typeof e === "string" ? tt(e, !1) : null);
  return n.success ? n.data : void 0;
}
function Ne(e) {
  let n = hn(e);
  return kn(`\x00k${EFn(n)}`, { at: "store", key: n });
}
function Xql(e, n, r) {
  if (typeof e === "string") return n(e);
  let l = r(e.key);
  return l === void 0 ? void 0 : Ne(l);
}
var Pe = new Map(),
  yn = new FinalizationRegistry((e) => {
    if (Pe.get(e)?.deref() === void 0) Pe.delete(e);
  });
function kn(e, n) {
  let r = Pe.get(e)?.deref();
  if (r !== void 0) return r;
  let l = Object.freeze({ ...n, toString: () => e });
  return (Pe.set(e, new WeakRef(l)), yn.register(l, e), l);
}
function hn(e) {
  return Object.freeze(
    Object.fromEntries(
      Object.entries(e)
        .filter(([, n]) => n !== void 0)
        .map(([n, r]) => [n, Array.isArray(r) ? Object.freeze([...r]) : r]),
    ),
  );
}
import { mkdir as wn } from "fs/promises";
import { dirname as Rt, join as Tn } from "path";
var $Xn = "session",
  JGs = ".session-list",
  Nra = 64;
function i7t(e) {
  let n = ct(e) ? e.slice(0, 8) : (Ek(e) ?? e);
  return `${$Xn}-${n}`;
}
function QGs(e) {
  let n = `${$Xn}-`,
    r = e.startsWith(n) ? e.slice(n.length) : void 0;
  return VGe(e) || VGe(r) || /^[0-9a-f]{8}$/i.test(r ?? "");
}
async function MVd() {
  let { leaderTeamName: e, sessionListId: n } = So().taskList,
    r = n ?? e;
  if (!r || K()) return;
  try {
    let l = j0(i7t(B())),
      p = Rt(l);
    for (let h of [p, l])
      if (
        (await wn(h).catch((g) => {
          if (b(g) !== "EEXIST") throw g;
        }),
        (await qk(Rt(p), h)) !== "ok")
      ) {
        t(
          "[sessionTeam] Not noting the task list of the cleared session: its folder is not a plain directory",
          { level: "warn" },
        );
        return;
      }
    await Po(Tn(l, JGs), r);
  } catch (l) {
    t(`[sessionTeam] Could not note the task list of the cleared session: ${d(l)}`, {
      level: "warn",
    });
  }
}
function O() {
  return So().mailbox.ledger;
}
function sBo(e, n) {
  let r = Us(e);
  return Object.values(n ?? {}).find((l) => Us(l.name) === r);
}
var _n = new RegExp(`[${Jjt}]`, "gu");
function Pt(e) {
  return gGo.has(Us(xae(e).replace(_n, "-")));
}
function At(e) {
  return !e.isPaneTeammate && Object.values(e.roster ?? {}).some((n) => n.tmuxPaneId === "leader");
}
function xn(e, n) {
  if (n.isPaneTeammate) return n.leadVerifyKey !== void 0 && Pt(e);
  if (!At(n)) return !1;
  if (Pt(e)) return !0;
  let r = sBo(e, n.roster);
  return r?.tmuxPaneId === "in-process" || r?.tmuxPaneId === "leader";
}
var vt = 120000;
function Sn(e) {
  let n = performance.timeOrigin;
  return n <= e + vt ? n - vt : n;
}
function En(e, n, r) {
  let l = So().mailbox.spentLeadEntries,
    p = r.leadVerifyKey === void 0 ? void 0 : bt(r.leadVerifyKey);
  if (
    r.leadVerifyKey === void 0 ||
    p === void 0 ||
    !gGo.has(e.from) ||
    e.msg_id === void 0 ||
    !(Date.parse(e.timestamp) >= Sn(p)) ||
    l.has(e.msg_id) ||
    !Tt(r.leadVerifyKey, e)
  )
    return !1;
  return (l.add(e.msg_id), O().record(n, e), !0);
}
function Mn(e, n, r) {
  return (
    O().wrote(n, e) &&
    (r.leadVerifyKey === void 0 ||
      !gGo.has(Us(e.from)) ||
      (e.msg_id !== void 0 && So().mailbox.spentLeadEntries.has(e.msg_id)))
  );
}
function art(e, n, r) {
  let l = new Set(),
    p = new Map();
  for (let h of e)
    if (
      h.msg_id !== void 0 &&
      !l.has(h.msg_id) &&
      (Mn(h, n, r) || En(h, n, r)) &&
      h.msg_id !== void 0
    )
      l.add(h.msg_id), p.set(h, "verified");
    else
      p.set(
        h,
        xn(h.from, r) || (At(r) && xt(h.text, h.from)) || (r.leadVerifyKey !== void 0 && St(h.text))
          ? "forged"
          : "unverifiable",
      );
  return p;
}
var ue = { retries: { retries: 10, minTimeout: 5, maxTimeout: 100 }, onCompromised: (e) => i(e) },
  Ft = f(() =>
    Fn({
      type: o().optional(),
      from: o(),
      text: o(),
      timestamp: o(),
      read: M().optional(),
      color: o().optional(),
      summary: o().optional(),
      from_plugin: o().optional(),
    }),
  );
function zt(e, n) {
  if (!k(e)) return `entry is ${e === null ? "null" : Array.isArray(e) ? "an array" : typeof e}`;
  return n
    .map((r) => {
      let l = r.path[0],
        p = typeof l === "string" ? l : String(l),
        h = e[p],
        g = h === void 0 ? (p in e ? "undefined" : "missing") : h === null ? "null" : typeof h;
      return `${p}:${r.code}:${g}`;
    })
    .join(", ");
}
var Dt = 100,
  Rn = 2048;
function Pn(e, n) {
  try {
    let r = y(n);
    return `${e}\x00${r.length}:${r.slice(0, Rn)}`;
  } catch {
    return `${e}\x00(unserializable)`;
  }
}
function An(e, n, r) {
  let l = So().mailbox.reportedDroppedEntries;
  if (l.size >= Dt) return !1;
  let p = Pn(e, n);
  if (l.has(p)) return !1;
  l.add(p);
  let h = `[TeammateMailbox] dropped schema-invalid inbox entry (${r})`;
  if (!k(n)) return (i(new A(h, "TeammateMailbox: dropped inbox entry that is not an object")), !0);
  let g = n.text;
  if (g === void 0) i(new A(h, "TeammateMailbox: dropped inbox entry with missing text"));
  else if (g === null) i(new A(h, "TeammateMailbox: dropped inbox entry with null text"));
  else if (typeof g !== "string")
    i(new A(h, "TeammateMailbox: dropped inbox entry with non-string text"));
  else i(new A(h, "TeammateMailbox: dropped inbox entry failing schema validation"));
  return !0;
}
function $n(e, n) {
  let r = So().mailbox.reportedDroppedEntries;
  if (r.size >= Dt) return;
  let l = `${e}\x00(not-an-array)`;
  if (r.has(l)) return;
  r.add(l),
    i(
      new A(
        `[TeammateMailbox] inbox file top level is ${n === null ? "null" : typeof n}, expected an array`,
        "TeammateMailbox: inbox file is not an array",
      ),
    );
}
function je(e, n) {
  if (!Array.isArray(e)) return ($n(n, e), { valid: [], droppedCount: 1 });
  let r = [],
    l = 0;
  for (let p of e) {
    let h = Ft().safeParse(p);
    if (h.success) r.push(p);
    else {
      l++;
      let g = zt(p, h.error.issues);
      if (An(n, p, g))
        t(`[TeammateMailbox] dropping schema-invalid inbox entry (${g})`, { level: "warn" });
    }
  }
  return { valid: r, droppedCount: l };
}
async function DVd() {
  await Promise.all(Array.from(So().mailbox.pendingPrunes.values()));
}
function In(e, n, r) {
  let l = So().mailbox.pendingPrunes;
  if (l.has(e)) return;
  let p = PNd(e, n, r).finally(() => {
    l.delete(e);
  });
  l.set(e, p);
}
function we(e, n, r) {
  if (e !== void 0 || !K()) return !1;
  return (
    t(
      `[TeammateMailbox] ${n}: nothing read or written for "${r}": this session has no disk, and the inbox cannot go to a store (tengu_hover_rest is off, no store was handed in, or the agent or team name is not a valid store key)`,
    ),
    !0
  );
}
async function PNd(e, n, r) {
  if (ae() && n !== void 0 && r !== void 0) {
    try {
      let h = await fe(
        n,
        r,
        e,
        (g) =>
          g.droppedCount === 0
            ? { skip: !0, result: 0 }
            : { messages: g.messages, result: g.droppedCount },
        !1,
      );
      if (h) t(`[TeammateMailbox] pruned ${h} schema-invalid entr${h === 1 ? "y" : "ies"} at ${e}`);
    } catch (h) {
      t(`[TeammateMailbox] invalid-entry prune skipped: ${h}`);
    }
    return;
  }
  if (K()) return;
  let l = `${e}.lock`,
    p;
  try {
    p = await tc(e, { lockfilePath: l, ...ue });
    let h = await Xn().read(e),
      { valid: g, droppedCount: w } = je(te(h), e);
    if (w === 0) {
      Y(e, g, g);
      return;
    }
    await Xn().atomicWrite(e, y(g, null, 2)),
      Y(e, g, g),
      t(`[TeammateMailbox] pruned ${w} schema-invalid entr${w === 1 ? "y" : "ies"} at ${e}`);
  } catch (h) {
    t(`[TeammateMailbox] invalid-entry prune skipped: ${h}`);
  } finally {
    await vp(p, "[TeammateMailbox] pruneInvalidMailboxEntries");
  }
}
function W0(e, n) {
  let r = n || Mf() || "default",
    l = s$(r),
    p = s$(e),
    h = ve(JGt(), l, "inboxes"),
    g = ve(h, `${p}.json`);
  return (t(`[TeammateMailbox] getInboxPath: agent=${e}, team=${r}, fullPath=${g}`), g);
}
async function On(e) {
  let n = e || Mf() || "default",
    r = s$(n),
    l = ve(JGt(), r, "inboxes");
  await Xn().mkdir(l), t(`[TeammateMailbox] Ensured inbox directory: ${l}`);
}
function le(e, n) {
  let r = s$(n || Mf() || "default"),
    l = s$(e);
  return Hr(r) && Hr(l) ? ut.mailbox(r, l) : void 0;
}
function zn(e, n, r) {
  return K() ? Ne(e) : W0(n, r);
}
function Dn(e, n, r) {
  let l;
  try {
    l = te(e);
  } catch {
    return { messages: [], droppedCount: 0, corrupt: !0 };
  }
  let { valid: p, droppedCount: h } = je(l, n);
  if (r) {
    for (let g of p) if (g.type === void 0) g.type = "message";
  }
  return { messages: p, droppedCount: h, corrupt: !1 };
}
async function fe(e, n, r, l, p = !0) {
  let h,
    g = await e.updateText(
      n,
      (w) => {
        let T = w === void 0 ? { messages: [], droppedCount: 0 } : Dn(w.value, r, p),
          _ = l({ messages: T.messages, droppedCount: T.droppedCount, found: w !== void 0 });
        return (
          (h = { read: T.messages, remaining: "skip" in _ ? T.messages : _.messages }),
          "skip" in _
            ? { skip: !0, result: _.result }
            : { write: y(_.messages, null, 2), result: _.result }
        );
      },
      { mode: 438 & ~process.umask() },
    );
  if (!g.ok)
    throw (
      t(`[TeammateMailbox] inbox update failed: ${bn(g.error)}`, { level: "error" }),
      Error("teammate inbox storage update failed")
    );
  if (h !== void 0) Y(r, h.read, h.remaining);
  return g.value.result;
}
function Y(e, n, r) {
  let l = new Set(r),
    p = new Set();
  for (let w of n) if (!l.has(w) && w.msg_id !== void 0) p.add(w.msg_id);
  let h = O(),
    g = new Set();
  for (let w of r) if (w.msg_id !== void 0 && !p.has(w.msg_id) && h.wrote(e, w)) g.add(w.msg_id);
  h.retain(e, g);
}
function $t(e, n) {
  let r = { ...e, ...Nxe(), type: "message", read: !1 },
    l = wt(n, r);
  return l === void 0 ? r : { ...r, lead_sig: l };
}
async function lrt(e, n, r, l) {
  let p = ae() && r !== void 0 ? le(e, n) : void 0;
  if (we(p, "readMailbox", e)) return [];
  let h = W0(e, n);
  t(`[TeammateMailbox] readMailbox: path=${h}`);
  try {
    let g;
    if (ae() && r !== void 0 && p !== void 0) {
      let _ = await r.readText([p]);
      if (!_.ok)
        throw (
          t(`[TeammateMailbox] readMailbox: inbox read failed: ${bn(_.error)}`),
          Error("teammate inbox storage read failed")
        );
      if (!_.value.items[0].found)
        return (t("[TeammateMailbox] readMailbox: file does not exist"), []);
      g = _.value.items[0].value;
    } else g = await Xn().read(h);
    let { valid: w, droppedCount: T } = je(te(g), h);
    if (T > 0) In(h, r, p);
    for (let _ of w) if (_.type === void 0) _.type = "message";
    return (
      t(
        `[TeammateMailbox] readMailbox: read ${w.length} message(s)` +
          (T > 0 ? `, dropped ${T} invalid` : ""),
      ),
      w
    );
  } catch (g) {
    if (b(g) === "ENOENT") return (t("[TeammateMailbox] readMailbox: file does not exist"), []);
    if (g instanceof SyntaxError)
      return (t(`[TeammateMailbox] readMailbox: unparseable inbox, treating as empty: ${g}`), []);
    if (l?.throwOnUnknownReadError) throw g;
    return (t(`Failed to read inbox for ${e}: ${g}`), i(g), []);
  }
}
async function a7t(e, n, r) {
  let l = await lrt(e, n, r),
    p = l.filter((h) => !h.read);
  return (
    t(`[TeammateMailbox] readUnreadMessages: ${p.length} unread of ${l.length} total`), Et(p), p
  );
}
async function Lt(e) {
  let n = e || Mf() || "";
  if (!n.startsWith(`${$Xn}-`) || !/^[a-z0-9-]+$/.test(n) || K()) return !1;
  try {
    return (await Xn().stat(ve(JGt(), n, "config.json")), !1);
  } catch (r) {
    return b(r) === "ENOENT";
  }
}
async function It(e, n, r) {
  if (!(await Lt(n))) return r;
  let l = W0(e, n);
  t(`[TeammateMailbox] writeToMailbox: removing ${l}: its team was deleted during this write`),
    O().forget(l),
    await Xn()
      .delete(l)
      .catch((p) => {
        if (b(p) !== "ENOENT") t(`[TeammateMailbox] writeToMailbox: could not remove ${l}: ${p}`);
      });
  return;
}
async function _L(e, n, r, l) {
  if (await Lt(r)) {
    t(
      `[TeammateMailbox] writeToMailbox: nothing written to "${e}": team "${r || Mf()}" was deleted (its config.json is gone)`,
    );
    return;
  }
  let p = Ft().safeParse(n);
  if (!p.success) {
    let _ = zt(n, p.error.issues);
    t(`[TeammateMailbox] writeToMailbox: refusing schema-invalid message for ${e} (${_})`, {
      level: "warn",
    }),
      i(
        typeof it(n, "text") !== "string"
          ? new A(
              `[TeammateMailbox] refused mailbox write (${_})`,
              "TeammateMailbox: refused mailbox write with non-string text",
            )
          : new A(
              `[TeammateMailbox] refused mailbox write (${_})`,
              "TeammateMailbox: refused mailbox write failing schema validation",
            ),
      );
    return;
  }
  let h = ae() && l !== void 0 ? le(e, r) : void 0;
  if (ae() && l !== void 0 && h !== void 0) {
    let _ = zn(h, e, r);
    try {
      let S = $t(n, _);
      return (
        await fe(l, h, _, (E) => (O().record(_, S), { messages: [...E.messages, S], result: !0 })),
        t(`[TeammateMailbox] Wrote message to ${e}'s inbox from ${n.from}`),
        await It(e, r, S.msg_id)
      );
    } catch (S) {
      t(`Failed to write to inbox for ${e}: ${S}`, { level: "error" }), i(S);
      return;
    }
  }
  if (K()) {
    t(
      `[TeammateMailbox] writeToMailbox: nothing written for "${e}": this session has no disk, and the message cannot go to a store (tengu_hover_rest is off, no store was handed in, or the recipient's name is empty)`,
      { level: "error" },
    );
    return;
  }
  try {
    await On(r);
  } catch (_) {
    t(`[TeammateMailbox] writeToMailbox: failed to ensure inbox dir: ${_}`, { level: "error" });
    return;
  }
  let g = W0(e, r),
    w = `${g}.lock`;
  t(`[TeammateMailbox] writeToMailbox: recipient=${e}, from=${n.from}, path=${g}`);
  try {
    await Xn().writeExclusive(g, "[]"),
      t("[TeammateMailbox] writeToMailbox: created new inbox file");
  } catch (_) {
    if (b(_) !== "EEXIST") {
      if (
        (t(`[TeammateMailbox] writeToMailbox: failed to create inbox file: ${_}`, {
          level: "error",
        }),
        !ka(_))
      )
        i(_);
      return;
    }
  }
  let T;
  try {
    T = await tc(g, { lockfilePath: w, ...ue });
    let _ = await lrt(e, r, void 0, { throwOnUnknownReadError: !0 }),
      S = $t(n, g);
    _.push(S), O().record(g, S);
    try {
      await Xn().atomicWrite(g, y(_, null, 2));
    } catch (E) {
      throw (O().retire(g, S.msg_id === void 0 ? [] : [S.msg_id]), E);
    }
    return (
      t(`[TeammateMailbox] Wrote message to ${e}'s inbox from ${n.from}`), await It(e, r, S.msg_id)
    );
  } catch (_) {
    if ((t(`Failed to write to inbox for ${e}: ${_}`, { level: "error" }), !ka(_))) i(_);
    return;
  } finally {
    await vp(T, `[TeammateMailbox] writeToMailbox(${e})`);
  }
}
function Ln(e, n) {
  let r = e.findIndex(
    (p) => !p.read && p.from === n.from && p.timestamp === n.timestamp && p.text === n.text,
  );
  return { messages: (r === -1 ? e : e.toSpliced(r, 1)).filter((p) => !p.read), found: r !== -1 };
}
async function ZGs(e, n, r, l) {
  let p = ae() && l !== void 0 ? le(e, n) : void 0;
  if (we(p, "markSingleMessageAsRead", e)) return;
  let h = W0(e, n);
  if (
    (t(
      `[TeammateMailbox] markSingleMessageAsRead called: agentName=${e}, teamName=${n}, target=${r.from}@${r.timestamp}, path=${h}`,
    ),
    ae() && l !== void 0 && p !== void 0)
  ) {
    try {
      let T = await fe(l, p, h, (_) => {
        if (!_.found) return { skip: !0, result: "absent" };
        let S = Ln(_.messages, r);
        return { messages: S.messages, result: S.found };
      });
      t(
        T === "absent"
          ? `[TeammateMailbox] markSingleMessageAsRead: file does not exist at ${h}`
          : `[TeammateMailbox] markSingleMessageAsRead: dropped target (${T ? "found" : "not found"}) at ${h}`,
      );
    } catch (T) {
      t(`[TeammateMailbox] markSingleMessageAsRead FAILED for ${e}: ${T}`), i(T);
    }
    return;
  }
  let g = `${h}.lock`,
    w;
  try {
    w = await tc(h, { lockfilePath: g, ...ue });
    let T = await lrt(e, n, void 0, { throwOnUnknownReadError: !0 }),
      _ = [...T],
      S = T.findIndex(
        (R) => !R.read && R.from === r.from && R.timestamp === r.timestamp && R.text === r.text,
      );
    if (S !== -1) T.splice(S, 1);
    let E = T.filter((R) => !R.read);
    await Xn().atomicWrite(h, y(E, null, 2)),
      Y(h, _, E),
      t(
        `[TeammateMailbox] markSingleMessageAsRead: dropped target (${S === -1 ? "not found" : "found"}); ${E.length} remain at ${h}`,
      );
  } catch (T) {
    if (b(T) === "ENOENT") {
      O().forget(h), t(`[TeammateMailbox] markSingleMessageAsRead: file does not exist at ${h}`);
      return;
    }
    t(`[TeammateMailbox] markSingleMessageAsRead FAILED for ${e}: ${T}`), i(T);
  } finally {
    await vp(w, "[TeammateMailbox] markSingleMessageAsRead");
  }
}
var drt = 5;
function tK(e) {
  return `${e.from}|${e.timestamp}|${e.text}`;
}
async function mSt(e, n, r, l) {
  let p = ae() && l !== void 0 ? le(e, n) : void 0;
  if (we(p, "markMessagesAsRead", e)) return !1;
  let h = W0(e, n);
  if (
    (t(`[TeammateMailbox] markMessagesAsRead called: agentName=${e}, teamName=${n}, path=${h}`),
    ae() && l !== void 0 && p !== void 0)
  ) {
    let T = r === void 0 ? null : new Set(r.map(tK));
    try {
      let _ = await fe(l, p, h, (S) => {
        if (!S.found || S.messages.length === 0) return { skip: !0, result: null };
        let E = S.messages.filter((R) => !R.read && T !== null && !T.has(tK(R)));
        return { messages: E, result: { pruned: S.messages.length - E.length, remain: E.length } };
      });
      return (
        t(
          _
            ? `[TeammateMailbox] markMessagesAsRead: pruned ${_.pruned} delivered message(s), ${_.remain} remain at ${h}`
            : "[TeammateMailbox] markMessagesAsRead: no messages to mark",
        ),
        !0
      );
    } catch (_) {
      return (t(`[TeammateMailbox] markMessagesAsRead FAILED for ${e}: ${_}`), i(_), !1);
    }
  }
  let g = `${h}.lock`,
    w;
  try {
    t("[TeammateMailbox] markMessagesAsRead: acquiring lock..."),
      (w = await tc(h, { lockfilePath: g, ...ue })),
      t("[TeammateMailbox] markMessagesAsRead: lock acquired");
    let T = await lrt(e, n, void 0, { throwOnUnknownReadError: !0 });
    if (
      (t(`[TeammateMailbox] markMessagesAsRead: read ${T.length} messages after lock`),
      T.length === 0)
    )
      return (Y(h, T, T), t("[TeammateMailbox] markMessagesAsRead: no messages to mark"), !0);
    let _ = U(T, (R) => !R.read);
    t(`[TeammateMailbox] markMessagesAsRead: ${_} unread of ${T.length} total`);
    let S = r === void 0 ? null : new Set(r.map(tK)),
      E = T.filter((R) => !R.read && S !== null && !S.has(tK(R)));
    return (
      await Xn().atomicWrite(h, y(E, null, 2)),
      Y(h, T, E),
      t(
        `[TeammateMailbox] markMessagesAsRead: pruned ${T.length - E.length} delivered message(s), ${E.length} remain at ${h}`,
      ),
      !0
    );
  } catch (T) {
    if (b(T) === "ENOENT")
      return (
        O().forget(h), t(`[TeammateMailbox] markMessagesAsRead: file does not exist at ${h}`), !0
      );
    return (t(`[TeammateMailbox] markMessagesAsRead FAILED for ${e}: ${T}`), i(T), !1);
  } finally {
    await vp(w, "[TeammateMailbox] markMessagesAsRead");
  }
}
async function ezs(e, n, r) {
  let l = ae() && r !== void 0 ? le(e, n) : void 0;
  if (we(l, "clearMailbox", e)) return;
  let p = W0(e, n);
  if (ae() && r !== void 0 && l !== void 0) {
    try {
      if (
        await fe(r, l, p, (T) =>
          T.found ? { messages: [], result: !0 } : { skip: !0, result: !1 },
        )
      )
        t(`[TeammateMailbox] Cleared inbox for ${e}`);
    } catch (w) {
      t(`Failed to clear inbox for ${e}: ${w}`), i(w);
    }
    return;
  }
  let h = `${p}.lock`,
    g;
  try {
    (g = await tc(p, { lockfilePath: h, ...ue })),
      await Xn().atomicWrite(p, "[]"),
      O().forget(p),
      t(`[TeammateMailbox] Cleared inbox for ${e}`);
  } catch (w) {
    if (b(w) === "ENOENT") {
      O().forget(p);
      return;
    }
    t(`Failed to clear inbox for ${e}: ${w}`), i(w);
  } finally {
    await vp(g, "[TeammateMailbox] clearMailbox");
  }
}
function iBo(e) {
  let n = mz(e.color) ? ` color="${e.color}"` : "",
    r = L3e(e.summary),
    l = r ? ` summary="${$p(r)}"` : "",
    p = nE(e.from, LI) || $P,
    h = e.provenance === "forged" ? ' verified="false"' : "",
    g = Zsn(e.text);
  if (g !== e.text)
    for (let w = 0; w < 4; w++) {
      let T = Zsn(URe(g, e.from));
      if (T === g) break;
      g = T;
    }
  return `<${CW} teammate_id="${$p(p)}"${n}${l}${h}>
${g}
</${CW}>`;
}
function N0t(e, n) {
  let l = DNd(e)
    .map((p) =>
      iBo(n.recipientIsLead || p.provenance === "forged" ? p : { ...p, text: qXn(p.text, p.from) }),
    )
    .join(`

`);
  return n.recipientIsLead ? RRn(l, { midTurn: !1 }) : l;
}
var crt = f(() =>
    u({
      type: x("idle_notification"),
      from: o(),
      timestamp: o(),
      idleReason: j(["available", "interrupted", "failed"]).optional(),
      summary: o().optional(),
      completedTaskId: o().optional(),
      completedStatus: j(["resolved", "blocked", "failed"]).optional(),
      failureReason: o().optional(),
      result: o().optional(),
    }),
  ),
  Fra = 200,
  s4l = 200;
function L3e(e) {
  let n = e ? Co(e).trim() : "";
  return H3e(n, s4l);
}
function aBo(e) {
  let n = e ? Co(e).trim() : "";
  return $J(ne(n, Fra));
}
var l7t = 40000;
function Hde(e, n) {
  if (!e) return "";
  let r = $J(e),
    l = ne(r, n);
  if (l.length >= r.length) return r;
  return `${$J(l)}
[truncated for display]`;
}
var The = 4000,
  i4l = 16000;
function ONd(e, n = !0) {
  let r = e ? Wt(e) : "";
  if (!r) return "";
  let l = ne(r, The);
  if (l.length >= r.length) return l;
  let p = $J(l);
  return n
    ? `${p}
[result truncated \u2014 ask the agent for the rest via ${vn}]`
    : `${p}
[result truncated]`;
}
var Nt = 200,
  FJ = s4l * 2 + 16,
  LI = 256,
  ke = 256,
  Ke = 4,
  UXn = The + Nt + FJ + Fra + 3 * LI + 1024;
function he(e, n) {
  if (typeof e === "string") return H3e(e, ke);
  if (e === null || typeof e !== "object") return e;
  if (n <= 0) return null;
  if (Array.isArray(e)) return e.map((l) => he(l, n - 1));
  let r = [];
  for (let [l, p] of Object.entries(e)) r.push([H3e(l, ke), he(p, n - 1)]);
  return Object.fromEntries(r);
}
function QUr(e, n) {
  let r = $J(e);
  if (ne(r, The + Nt).length >= r.length) return r;
  let p = $J(ne(r, The));
  return n
    ? `${p}
[result truncated \u2014 ask the agent for the rest via ${vn}]`
    : `${p}
[result truncated]`;
}
var qt = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/,
  $ra = "[invalid timestamp]",
  ZUr = "[invalid id]",
  lBo = "[display sanitized; the agent reads the raw frame]",
  $P = "[unknown sender]",
  Nn = /^perm-[0-9]{1,20}-[0-9a-z]{1,12}$/,
  qn = /^(?:shutdown|plan_approval)-[0-9]{1,20}@[^@\n]{1,300}(?:@[^@\n]{1,300})?$/u,
  Bt = 320;
function Cn(e) {
  return !e.includes(`
`) &&
    !e.includes("\r") &&
    $J(e) === e &&
    [...e].length <= Bt &&
    (Nn.test(e) || qn.test(e))
    ? e
    : ZUr;
}
var Bn =
  /^(%[0-9]{1,10}|[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})$/;
function jn(e) {
  return Bn.test(e) ? e : ZUr;
}
var Kn = { tmux: !0, iterm2: !0, "in-process": !0 };
function Un(e) {
  return Object.hasOwn(Kn, e) ? e : ZUr;
}
function jt(e, n, r) {
  let l =
      typeof n.result === "string" && n.result
        ? QUr(n.result, n.idleReason !== "failed")
        : n.result,
    p = typeof n.summary === "string" && n.summary ? H3e(n.summary, FJ) : n.summary,
    h =
      typeof n.failureReason === "string" && n.failureReason
        ? aBo(n.failureReason)
        : n.failureReason,
    g = typeof n.from === "string" && n.from ? nE(n.from, LI) : n.from,
    w = typeof r === "string" ? nE(r, LI) || $P : void 0,
    T = w !== void 0 && typeof g === "string" && g !== w ? w : g,
    _ = typeof n.timestamp === "string" && qt.test(n.timestamp) ? n.timestamp : $ra,
    S =
      typeof n.completedTaskId === "string" && n.completedTaskId
        ? nE(n.completedTaskId, LI)
        : n.completedTaskId,
    E = te(e),
    R = E !== null && typeof E === "object" && !Array.isArray(E) ? E : { ...n },
    P = new Set(Object.keys(crt().shape)),
    F = [];
  for (let [v, W] of Object.entries(R)) {
    if (P.has(v)) {
      F.push([v, W]);
      continue;
    }
    let be = H3e(v, ke);
    if (P.has(be)) continue;
    F.push([be, he(W, Ke)]);
  }
  let me = Object.fromEntries(F),
    N = { result: l, summary: p, failureReason: h, from: T, timestamp: _, completedTaskId: S },
    q = { ...n, ...N },
    Z = y({ ...me, ...N });
  if (Z.length > UXn) Z = y(q);
  let Ue = !1;
  while (Z.length > UXn) {
    let v,
      W = 0;
    for (let We of ["result", "summary", "failureReason"]) {
      let _e = q[We];
      if (typeof _e === "string" && _e) {
        let He = y(_e).length;
        if (He > W) (v = { key: We, value: _e }), (W = He);
      }
    }
    if (!v) break;
    let be = [...v.value].length;
    (Ue ||= v.key === "result"),
      (q = { ...q, [v.key]: $J(ne(v.value, Math.floor(be / 2))) }),
      (Z = y(q));
  }
  if (Ue && q.result) {
    let v = {
        ...q,
        result: `${q.result}
[result truncated]`,
      },
      W = y(v);
    if (W.length <= UXn) (q = v), (Z = W);
  }
  return Z === e ? { text: e, idle: n } : { text: Z, idle: q };
}
function Kt(e, n) {
  let r = $J(e),
    l = ne(r, n);
  if (l.length >= r.length) return r;
  return `${$J(l)}
[truncated]`;
}
var Wn = 1024,
  Hn = 2048,
  INd = new Map([
    [
      "plan_approval_request",
      {
        from: { kind: "envelope-pinned-id" },
        timestamp: { kind: "timestamp" },
        planFilePath: { kind: "id" },
        planContent: { kind: "body", bound: l7t },
        requestId: { kind: "request-id" },
      },
    ],
    [
      "plan_approval_response",
      {
        requestId: { kind: "request-id" },
        approved: { kind: "generic" },
        feedback: { kind: "body", bound: The },
        timestamp: { kind: "timestamp" },
        permissionMode: { kind: "generic" },
        planDigest: { kind: "generic" },
      },
    ],
    [
      "shutdown_request",
      {
        requestId: { kind: "request-id" },
        from: { kind: "envelope-pinned-id" },
        reason: { kind: "body", bound: FJ },
        timestamp: { kind: "timestamp" },
      },
    ],
    [
      "shutdown_approved",
      {
        requestId: { kind: "request-id" },
        from: { kind: "envelope-pinned-id" },
        timestamp: { kind: "timestamp" },
        paneId: { kind: "pane-id" },
        backendType: { kind: "backend-type" },
      },
    ],
    [
      "shutdown_rejected",
      {
        requestId: { kind: "request-id" },
        from: { kind: "envelope-pinned-id" },
        reason: { kind: "body", bound: FJ },
        timestamp: { kind: "timestamp" },
      },
    ],
    [
      "task_assignment",
      {
        taskId: { kind: "id" },
        subject: { kind: "line" },
        description: { kind: "body", bound: The },
        assignedBy: { kind: "envelope-pinned-id" },
        timestamp: { kind: "timestamp" },
      },
    ],
    [
      "task_completed",
      {
        from: { kind: "envelope-pinned-id" },
        taskId: { kind: "id" },
        taskSubject: { kind: "line" },
        timestamp: { kind: "timestamp" },
      },
    ],
    ["teammate_terminated", { message: { kind: "body", bound: The } }],
    [
      "idle_notification",
      {
        from: { kind: "envelope-pinned-id" },
        timestamp: { kind: "timestamp" },
        idleReason: { kind: "generic" },
        summary: { kind: "line" },
        completedTaskId: { kind: "id" },
        completedStatus: { kind: "generic" },
        failureReason: { kind: "body", bound: Fra },
        result: { kind: "body", bound: The },
      },
    ],
  ]);
function eBr(e, n) {
  if (!Ut.test(e)) return null;
  let r;
  try {
    r = te(e);
  } catch {
    return null;
  }
  if (!k(r)) return null;
  let l = r,
    p = l.type,
    h = typeof p === "string" ? INd.get(p) : void 0;
  if (!h) return null;
  let g = new Set(Object.keys(h)),
    w = [],
    T = 0;
  for (let [S, E] of Object.entries(l)) {
    if (S === "type") {
      w.push([S, p]);
      continue;
    }
    if (g.has(S)) {
      w.push([S, Gn(h[S], E, n)]);
      continue;
    }
    let R = H3e(S, ke);
    if (R === "type" || g.has(R)) continue;
    let P = he(E, Ke),
      F = y(P).length + R.length;
    if (T + F > Hn) continue;
    (T += F), w.push([R, P]);
  }
  let _ = y(Object.fromEntries(w));
  return _ === e ? null : _;
}
function Gn(e, n, r) {
  if (e.kind === "generic") {
    let l = typeof n === "string" ? H3e(n, ke) : he(n, Ke);
    if (l !== null && typeof l === "object" && y(l).length > Wn) return null;
    return l;
  }
  if (typeof n !== "string")
    switch (e.kind) {
      case "envelope-pinned-id":
        return (typeof r === "string" ? nE(r, LI) || $P : void 0) ?? ZUr;
      case "id":
      case "request-id":
      case "pane-id":
      case "backend-type":
        return ZUr;
      case "timestamp":
        return $ra;
      case "line":
      case "body":
        return "";
    }
  switch (e.kind) {
    case "id":
      return nE(n, LI);
    case "request-id":
      return Cn(n);
    case "pane-id":
      return jn(n);
    case "backend-type":
      return Un(n);
    case "envelope-pinned-id": {
      let l = nE(n, LI),
        p = typeof r === "string" ? nE(r, LI) || $P : void 0;
      return p !== void 0 && l !== p ? p : l;
    }
    case "timestamp":
      return qt.test(n) ? n : $ra;
    case "line":
      return nE(n, FJ);
    case "body":
      return Kt(n, e.bound);
  }
}
function MNd(e, n) {
  let r = Date.parse(e.timestamp);
  return Number.isNaN(r) ? Number.NEGATIVE_INFINITY : Math.min(r, n);
}
function DNd(e) {
  if (Ce.has(e)) return e;
  let n = e.slice(),
    r = [],
    l = Date.now();
  for (let g = 0; g < n.length; g++) {
    let w = jXn(L(n, g).text);
    if (!w) {
      let S = eBr(L(n, g).text, L(n, g).from);
      if (S !== null) n[g] = { ...L(n, g), text: S };
      continue;
    }
    let T = jt(L(n, g).text, w, L(n, g).from);
    if (T.text !== L(n, g).text) n[g] = { ...L(n, g), text: T.text };
    let _ = T.idle;
    if (typeof _.result === "string" && _.result) r.push({ index: g, recency: MNd(_, l), idle: _ });
  }
  r.sort((g, w) => w.recency - g.recency || w.index - g.index);
  let p = i4l,
    h = 0;
  for (let { index: g, idle: w } of r) {
    let T = L(n, g);
    if (T.text.length <= p) {
      p -= T.text.length;
      continue;
    }
    let _ = w.idleReason === "failed" ? "" : `; ask the agent for it via ${vn}`,
      S = {
        type: "idle_notification",
        from: w.from,
        timestamp: w.timestamp,
        idleReason: w.idleReason,
        summary: w.summary,
        completedTaskId: w.completedTaskId,
        completedStatus: w.completedStatus,
        failureReason: w.failureReason,
      },
      E = Tu(ol(w.result ?? ""), ""),
      R = y({
        ...S,
        result: `${E}[result truncated \u2014 this drain's results exceeded ${i4l} characters${_}]`,
      });
    if (R.length > p) R = y({ ...S, result: `${E}[result truncated]` });
    if (R.length >= T.text.length) {
      p = Math.max(0, p - T.text.length);
      continue;
    }
    if (((p = Math.max(0, p - R.length)), R !== T.text)) h++, (n[g] = { ...T, text: R });
  }
  if (h > 0 && !Ot.has(e)) Ot.add(e), a("swarm_idle_result_delivery", "budget_truncated");
  if (n.every((g, w) => g === e[w])) return (Ce.add(e), e);
  return (Ce.add(n), n);
}
var Ot = new WeakSet(),
  Ce = new WeakSet();
function BXn(e, n) {
  let r = ONd(n?.result, n?.senderReachable ?? n?.idleReason !== "failed") || void 0;
  return {
    type: "idle_notification",
    from: e,
    timestamp: new Date().toISOString(),
    idleReason: n?.idleReason,
    summary: n?.summary ? $J(n.summary) : void 0,
    completedTaskId: n?.completedTaskId,
    completedStatus: n?.completedStatus,
    failureReason: aBo(n?.failureReason ? $J(n.failureReason) : void 0) || void 0,
    result: r,
  };
}
function eTn(e, n, r) {
  if (e.result === void 0) return;
  if (r === void 0) m("swarm_idle_result_delivery", "mailbox_write_failed");
  else if (n !== void 0 && e.result === Wt(n)) c("swarm_idle_result_delivery");
  else a("swarm_idle_result_delivery", "per_frame_truncated");
}
var Qn =
    /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u2028\u2029]|(?![\u200C\u200D\uFE00-\uFE0F\u{E0100}-\u{E01EF}])[\p{Cf}\p{Default_Ignorable_Code_Point}]/u,
  Yn = new RegExp(Qn.source, "gu"),
  Be = /[\u200C\u200D\uFE00-\uFE0F\u{E0100}-\u{E01EF}]/gu,
  Zn = 8,
  Jn = 7,
  Vn = 16,
  er = 4;
function tr(e) {
  let n = (e.match(Be) ?? []).length,
    r = [...e].length - n,
    l = Math.max(Vn, Math.ceil(r / er));
  return e
    .split(`
`)
    .map((p) => {
      let h = (p.match(Be) ?? []).length,
        g = Math.max(Zn, Math.ceil(([...p].length - h) / Jn)),
        w = 0;
      return p.replace(Be, (T) => (w++ < g && l-- > 0 ? T : ""));
    })
    .join(`
`);
}
function $J(e) {
  return tr(Dw(e).replace(Yn, ""));
}
function H3e(e, n) {
  let r = $J(e),
    l = ne(r, n);
  return l.length >= r.length ? l : $J(l);
}
function nE(e, n) {
  return H3e(e, n).replace(/\s+/g, " ").trim();
}
var Ut = /^\s*\{/;
function URe(e, n) {
  let r = Ut.test(e) ? jXn(e) : null;
  if (r) return jt(e, r, n).text;
  return eBr(e, n) ?? e;
}
function Wt(e) {
  return $J(e.trim());
}
function jXn(e) {
  try {
    let n = crt().safeParse(te(e));
    return n.success ? n.data : null;
  } catch {}
  return null;
}
var a4l = f(() => u({ tool_use_id: o(), tool_name: o(), input_digest: o() })),
  LNd = f(() =>
    jo("subtype", [
      u({
        type: x("permission_response"),
        request_id: o().min(1),
        subtype: x("success"),
        tool_use_id: o().optional(),
        approved_request: a4l().optional(),
        response: u({
          updated_input: Te(o(), ce()).optional(),
          permission_updates: I(ce()).optional(),
        }).optional(),
      }),
      u({
        type: x("permission_response"),
        request_id: o().min(1),
        subtype: x("error"),
        tool_use_id: o().optional(),
        approved_request: a4l().optional(),
        error: o(),
      }),
    ]),
  );
function Ura(e) {
  return {
    type: "permission_request",
    request_id: e.request_id,
    agent_id: e.agent_id,
    tool_name: e.tool_name,
    tool_use_id: e.tool_use_id,
    description: e.description,
    input: e.input,
    permission_suggestions: e.permission_suggestions || [],
    ...e.mcp_skill_fields,
  };
}
function Bra(e) {
  if (e.subtype === "error")
    return {
      type: "permission_response",
      request_id: e.request_id,
      subtype: "error",
      tool_use_id: e.tool_use_id,
      approved_request: e.approved_request,
      error: e.error || "Permission denied",
    };
  return {
    type: "permission_response",
    request_id: e.request_id,
    subtype: "success",
    tool_use_id: e.tool_use_id,
    approved_request: e.approved_request,
    response: { updated_input: e.updated_input, permission_updates: e.permission_updates },
  };
}
function tzs(e) {
  try {
    let n = te(e);
    if (n && n.type === "permission_request") return n;
  } catch {}
  return null;
}
function tTn(e) {
  let n;
  try {
    n = te(e);
  } catch {
    return null;
  }
  if (n === null || typeof n !== "object" || !("type" in n) || n.type !== "permission_response")
    return null;
  let r = LNd().safeParse(n);
  if (r.success) return r.data;
  return (
    t(
      `[TeammateMailbox] Dropping malformed permission_response frame: ${r.error.issues.map((l) => `${l.path.join(".")}: ${l.message}`).join("; ")}`,
      { level: "warn" },
    ),
    null
  );
}
function jra(e) {
  return {
    type: "sandbox_permission_request",
    requestId: e.requestId,
    workerId: e.workerId,
    workerName: e.workerName,
    workerColor: e.workerColor,
    hostPattern: { host: e.host },
    createdAt: Date.now(),
  };
}
function Wra(e) {
  return {
    type: "sandbox_permission_response",
    requestId: e.requestId,
    host: e.host,
    allow: e.allow,
    timestamp: new Date().toISOString(),
  };
}
function nzs(e) {
  try {
    let n = te(e);
    if (n && n.type === "sandbox_permission_request") return n;
  } catch {}
  return null;
}
function tBr(e) {
  try {
    let n = te(e);
    if (n && n.type === "sandbox_permission_response") return n;
  } catch {}
  return null;
}
var ozs = f(() =>
    u({
      type: x("plan_approval_request"),
      from: o(),
      timestamp: o(),
      planFilePath: o(),
      planContent: o(),
      requestId: o(),
    }),
  ),
  rzs = f(() =>
    u({
      type: x("plan_approval_response"),
      requestId: o(),
      approved: M(),
      feedback: o().optional(),
      timestamp: o(),
      permissionMode: r1r().optional(),
      planDigest: o().optional(),
    }),
  ),
  szs = f(() =>
    u({
      type: x("shutdown_request"),
      requestId: o(),
      from: o(),
      reason: o().optional(),
      timestamp: o(),
    }),
  ),
  WXn = f(() =>
    u({
      type: x("shutdown_approved"),
      requestId: o(),
      from: o(),
      timestamp: o(),
      paneId: o().optional(),
      backendType: o().optional(),
    }),
  ),
  Gra = f(() =>
    u({ type: x("shutdown_rejected"), requestId: o(), from: o(), reason: o(), timestamp: o() }),
  );
function zra(e) {
  return {
    type: "shutdown_request",
    requestId: e.requestId,
    from: e.from,
    reason: e.reason,
    timestamp: new Date().toISOString(),
  };
}
function Kra(e) {
  return {
    type: "shutdown_approved",
    requestId: e.requestId,
    from: e.from,
    timestamp: new Date().toISOString(),
    paneId: e.paneId,
    backendType: e.backendType,
  };
}
function Vra(e) {
  return {
    type: "shutdown_rejected",
    requestId: e.requestId,
    from: e.from,
    reason: e.reason,
    timestamp: new Date().toISOString(),
  };
}
function hSt(e) {
  try {
    let n = szs().safeParse(te(e));
    if (n.success) return n.data;
  } catch {}
  return null;
}
function d7t(e) {
  try {
    let n = ozs().safeParse(te(e));
    if (n.success) return n.data;
  } catch {}
  return null;
}
function gSt(e) {
  try {
    let n = WXn().safeParse(te(e));
    if (n.success) return n.data;
  } catch {}
  return null;
}
var HNd = !0;
function dBo(e, n, r = !1) {
  if (!e) return HNd ? "unbound" : "mismatch";
  if (e.answered) return "already_answered";
  if (e.requestId !== n.requestId) return "mismatch";
  let l = n.planDigest !== void 0 && n.planDigest === e.planDigest;
  return r && n.approved && !l ? "plan_digest_mismatch" : "bound";
}
function nTn(e) {
  return {
    type: "plan_approval_response",
    requestId: e.requestId,
    approved: !1,
    feedback: `The team lead's answer did not match this plan request, so it was not used. Call ${Nl} again to resubmit your plan for approval.`,
    timestamp: e.timestamp,
  };
}
function GXn(e) {
  try {
    let n = rzs().safeParse(te(e));
    if (n.success) return n.data;
  } catch {}
  return null;
}
var nr = f(() =>
  u({
    type: x("task_assignment"),
    taskId: o(),
    subject: o(),
    description: o(),
    assignedBy: o(),
    timestamp: o(),
  }),
);
function qra(e) {
  return nK(nr(), e);
}
var zXn = f(() =>
    u({
      type: x("task_completed"),
      from: o().optional(),
      taskId: o(),
      taskSubject: o().optional(),
      timestamp: o().optional(),
    }),
  ),
  Yra = f(() => u({ type: x("teammate_terminated"), message: o() }));
function nK(e, n) {
  try {
    let r = e.strict().safeParse(te(n));
    if (r.success) return r.data;
  } catch {}
  return null;
}
function Xra(e) {
  for (let n of [
    e,
    qe(
      e,
      `

`,
    ),
  ])
    try {
      let r = te(n);
      if (k(r) && typeof r.requestId === "string") {
        let l = Xa(r.requestId, Bt),
          p = tZ(y(l));
        return l === r.requestId ? p : `${p}\u2026`;
      }
    } catch {}
  return;
}
function KXn(e, n = !1) {
  return e.filter((r) => {
    let l = r;
    if (!k(l)) return !1;
    if (l.provenance === "forged") return !0;
    if (l.summary !== void 0 && typeof l.summary !== "string") return !0;
    if (L3e(l.summary)) return !0;
    if (typeof l.text !== "string") return !0;
    return n || !nK(WXn(), l.text);
  });
}
function Jra(e) {
  try {
    let n = te(e);
    return !!n && n.type === "team_permission_update";
  } catch {
    return !1;
  }
}
function cBo(e) {
  try {
    let n = te(e);
    return !!n && n.type === "mode_set_request";
  } catch {
    return !1;
  }
}
var Qra =
  "Teammate prompt must not be a mailbox protocol frame (permission/mode/plan/shutdown JSON) \u2014 pass plain-text instructions";
function RG(e) {
  try {
    let n = te(e);
    if (!De(n) || !("type" in n)) return !1;
    let r = n.type;
    return (
      r === "permission_request" ||
      r === "permission_response" ||
      r === "sandbox_permission_request" ||
      r === "sandbox_permission_response" ||
      r === "shutdown_request" ||
      r === "shutdown_response" ||
      r === "shutdown_approved" ||
      r === "team_permission_update" ||
      r === "mode_set_request" ||
      r === "plan_approval_request" ||
      r === "plan_approval_response"
    );
  } catch {
    return !1;
  }
}
function VXn(e) {
  let n = e.feedback ? Kt(e.feedback, The) : "";
  if (e.approved)
    return n ? `[Plan Approved] ${n}` : "[Plan Approved] You can now proceed with implementation";
  return `[Plan Rejected] ${n || "Please revise your plan"}`;
}
var rr = /^shutdown-[0-9]{1,20}@[\w.-]{1,64}$/,
  sr = "<requestId of the shutdown request>";
function NNd(e) {
  let n = rr.test(e),
    r = y({ to: Md, message: { type: "shutdown_response", request_id: n ? e : sr, approve: !0 } });
  return `To approve it, call ${vn} with exactly this input, where "message" is a JSON object rather than a string${n ? "" : " and request_id is the request's requestId value, copied verbatim"}: ${r}. Approving ends your process; a plain-text acknowledgment does not shut you down. To decline, for example because you're mid-task, send the same input with "approve": false and a "reason".`;
}
function qXn(e, n) {
  if (n !== Md || !e.includes('"shutdown_request"')) return e;
  let r = hSt(e);
  return r
    ? `${e}

This is a shutdown request. ${NNd(r.requestId)}`
    : e;
}
function Zra(e) {
  return !RG(e) || gSt(e) !== null || hSt(e) !== null || d7t(e) !== null;
}
async function uBo(e, n, r, l) {
  let p = ae() && l !== void 0 ? le(e, r) : void 0;
  if (we(p, "markMessagesAsReadByPredicate", e)) return !1;
  let h = W0(e, r);
  if (ae() && l !== void 0 && p !== void 0)
    try {
      return (
        await fe(l, p, h, (T) =>
          !T.found || T.messages.length === 0
            ? { skip: !0, result: void 0 }
            : { messages: T.messages.filter((_) => !_.read && !n(_)), result: void 0 },
        ),
        !0
      );
    } catch (T) {
      return (i(T), !1);
    }
  let g = `${h}.lock`,
    w;
  try {
    w = await tc(h, { lockfilePath: g, ...ue });
    let T = await lrt(e, r, void 0, { throwOnUnknownReadError: !0 });
    if (T.length === 0) return (Y(h, T, T), !0);
    let _ = T.filter((S) => !S.read && !n(S));
    return (await Xn().atomicWrite(h, y(_, null, 2)), Y(h, T, _), !0);
  } catch (T) {
    if (b(T) === "ENOENT") return (O().forget(h), !0);
    return (i(T), !1);
  } finally {
    await vp(w, "[TeammateMailbox] markMessagesAsReadByPredicate");
  }
}
function nBr(e) {
  return (
    e.type === "user" &&
    e.isMeta !== !0 &&
    e.turnCompanion !== !0 &&
    (typeof e.message.content === "string" ||
      !e.message.content.some((n) => n.type === "tool_result"))
  );
}
function esa(e) {
  for (let n = e.length - 1; n >= 0; n--) {
    let r = e[n];
    if (!r) continue;
    if (nBr(r)) break;
    if (r.type !== "assistant") continue;
    for (let l of r.message.content)
      if (
        l.type === "tool_use" &&
        l.name === vn &&
        typeof l.input === "object" &&
        l.input !== null &&
        "to" in l.input &&
        typeof l.input.to === "string" &&
        l.input.to !== "*" &&
        l.input.to !== Md &&
        l.input.to !== ew
      ) {
        let p = "message" in l.input ? l.input.message : void 0,
          h =
            "summary" in l.input && typeof l.input.summary === "string" ? l.input.summary : void 0,
          g = XGs(l.input);
        if (g !== void 0)
          return `[to ${L3e(l.input.to)}] ${L3e(g.summary.length > 0 ? g.summary : g.message.trim())}`;
        if (typeof p === "string")
          return `[to ${L3e(l.input.to)}] ${L3e(h !== void 0 ? h : ne(p, 80))}`;
      }
  }
  return;
}
export {
  HXn,
  XGs,
  YUr,
  D3e,
  jql,
  nBo,
  Wql,
  Gql,
  zql,
  XUr,
  Kql,
  Ira,
  Vql,
  XEn,
  JUr,
  qql,
  Yql,
  Xql,
  Mra,
  oBo,
  Jql,
  srt,
  $Re,
  Dra,
  c9,
  Qql,
  yv,
  s7t,
  s$,
  j0,
  Zql,
  rBo,
  JEn,
  e4l,
  t4l,
  n4l,
  NXn,
  Lde,
  irt,
  o4l,
  QEn,
  wN,
  Lra,
  Hra,
  ZEn,
  FXn,
  r4l,
  pSt,
  $Xn,
  JGs,
  Nra,
  i7t,
  QGs,
  MVd,
  sBo,
  art,
  DVd,
  PNd,
  W0,
  lrt,
  a7t,
  _L,
  ZGs,
  drt,
  tK,
  mSt,
  ezs,
  iBo,
  N0t,
  crt,
  Fra,
  s4l,
  L3e,
  aBo,
  l7t,
  Hde,
  The,
  i4l,
  ONd,
  FJ,
  LI,
  UXn,
  QUr,
  $ra,
  ZUr,
  lBo,
  $P,
  INd,
  eBr,
  MNd,
  DNd,
  BXn,
  eTn,
  $J,
  H3e,
  nE,
  URe,
  jXn,
  a4l,
  LNd,
  Ura,
  Bra,
  tzs,
  tTn,
  jra,
  Wra,
  nzs,
  tBr,
  ozs,
  rzs,
  szs,
  WXn,
  Gra,
  zra,
  Kra,
  Vra,
  hSt,
  d7t,
  gSt,
  HNd,
  dBo,
  nTn,
  GXn,
  qra,
  zXn,
  Yra,
  nK,
  Xra,
  KXn,
  Jra,
  cBo,
  Qra,
  RG,
  VXn,
  NNd,
  qXn,
  Zra,
  uBo,
  nBr,
  esa,
};
