// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, j, I, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { wt, fm } from "/$bunfs/root/chunk-e94tej22.js";
import { Ln } from "/$bunfs/root/chunk-xdmk0evh.js";
import { H6n, ESn, hqi, N6n, tMo, ws } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $Re, Lra, ZEn } from "/$bunfs/root/chunk-c0f92sje.js";
import { dm, Ym } from "/$bunfs/root/chunk-a5tssvjj.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var G = "Updated task #",
  dVt = 1e6;
function Tko(n) {
  let r = Number(n);
  return /^\d+$/.test(n) && r <= dVt ? r : void 0;
}
var B = (n, r) => (k(n) ? n[r] : void 0),
  Y = (n) => (n.name === dm ? H6n(n.input) : ESn(n.input))?.input ?? n.input,
  V = (n) => {
    let r = (L) => {
        let g = B(n, L);
        return typeof g === "string" ? g : void 0;
      },
      i = (L) => {
        let g = B(n, L);
        return Array.isArray(g) ? g.filter((m) => typeof m === "string") : void 0;
      },
      p = B(n, "metadata");
    return {
      subject: r("subject"),
      description: r("description"),
      activeForm: r("activeForm"),
      status: r("status"),
      owner: r("owner"),
      metadata: k(p) ? p : void 0,
      addBlocks: i("addBlocks"),
      addBlockedBy: i("addBlockedBy"),
    };
  },
  P = (n) =>
    typeof n.content === "string" ? n.content : Array.isArray(n.content) ? ws(n.content) : "",
  yRi = f(() => I(u({ name: j([dm, Ym]), input: ce(), result: o() })));
function K() {
  return S(
    "tengu_bright_kettle",
    s.CLAUDE_CODE_ENTRYPOINT === "local-agent" && s.CLAUDE_CODE_IS_COWORK,
  );
}
var W = 16384;
function $al(n) {
  if (!K()) return;
  let r = Array.from(gGn(n), (i) => ({
    name: i.kind === "create" ? dm : Ym,
    input: i.use.input,
    result: P(i.result),
  }));
  if (r.length === 0) return;
  if (Buffer.byteLength(y(r)) > W) {
    a("task_list_subagent_calls", "over_size_limit");
    return;
  }
  return (c("task_list_subagent_calls"), r);
}
function* gGn(n, r = () => !1) {
  let i = new Map(),
    p = K(),
    L = new Map();
  for (let [g, m] of n.entries())
    if (m.type === "assistant") {
      let _ = m.message.id ?? m.uuid ?? `row ${g}`;
      for (let d of m.message.content)
        if (
          d.type === "tool_use" &&
          (d.name === dm || d.name === Ym || (p && (d.name === wt || d.name === fm)))
        )
          i.set(d.id, { use: d, response: _, askedEarlier: r(m, g) });
    }
  for (let [g, m] of n.entries())
    if (m.type === "user" && typeof m.message.content !== "string")
      for (let _ of m.message.content) {
        if (_.type !== "tool_result") continue;
        let d = i.get(_.tool_use_id);
        if (d === void 0) continue;
        if ((i.delete(_.tool_use_id), _.is_error === !0)) continue;
        let E =
          d.use.name === dm || d.use.name === Ym
            ? [{ use: d.use, result: _ }]
            : (yRi().safeParse(B(m.toolUseResult, "taskCalls")).data ?? []).map(
                ({ name: M, input: h, result: C }, R) => {
                  let A = `${_.tool_use_id}/${R}`;
                  return {
                    use: { id: A, name: M, input: h },
                    result: { tool_use_id: A, content: C },
                  };
                },
              );
        for (let { use: M, result: h } of E) {
          let C = P(h),
            R = Y(M),
            A = {
              named: V(R),
              use: M,
              result: h,
              response: d.response,
              fromSubagent: M !== d.use,
              askedEarlier: d.askedEarlier,
              answeredEarlier: r(m, g),
            },
            e;
          if (M.name === dm) {
            let b = C.match(hqi)?.[1];
            if (b !== void 0) e = { kind: "create", taskId: b, ...A };
          } else if (C.startsWith(G)) {
            let b = B(R, "taskId");
            e = { kind: "update", taskId: typeof b === "string" ? b : "", ...A };
          }
          if (e === void 0) continue;
          if ((yield e, e.kind === "update" && e.named.status === "deleted")) {
            L.set(e.taskId, e);
            continue;
          }
          let l = L.get(e.taskId);
          if ((e.fromSubagent || l?.fromSubagent) && l?.response === e.response) yield l;
        }
      }
}
function Ual(n) {
  return n.filter((r) =>
    r.type === "user" ? r.toolUseResult != null : !Ln(r) || r.compactMetadata?.durationMs != null,
  );
}
function Bal(n) {
  let r = X(n),
    i = F(n, r);
  if (i.carriedList !== "dropped_on_restart") return i;
  let p = F(n, { fate: "none" });
  return { ...p, highestId: Math.max(p.highestId, i.highestId), carriedList: "dropped_on_restart" };
}
function F(n, r) {
  let i = { pendingCreates: new Map(), tasks: new Map() },
    p = new Map(),
    L = new H(),
    g,
    m = [],
    _ = new Set(),
    d = new Map(),
    E = (e, l) => {
      let b = d.get(e)?.blocks,
        w = d.get(l)?.blockedBy;
      if (i.tasks.has(e) && i.tasks.has(l) && b && w) {
        if (!b.includes(l)) b.push(l);
        if (!w.includes(e)) w.push(e);
      }
    },
    M = 0,
    h = (e) => {
      M = Math.max(M, Tko(e) ?? 0);
    };
  if (r.fate === "used" || r.fate === "highest_id_only") M = r.highestId;
  let C = r.fate === "used" ? r.highestId : 0;
  if (r.fate === "used")
    for (let e of r.tasks)
      i.tasks.set(e.id, {
        content: e.subject,
        activeForm: e.activeForm ?? e.subject,
        status: e.status,
      }),
        p.set(e.id, x),
        d.set(e.id, {
          description: e.description ?? "",
          owner: e.owner,
          metadata: e.metadata,
          blocks: [...(e.blocks ?? [])],
          blockedBy: [...(e.blockedBy ?? [])],
        });
  for (let e of gGn(n, r.fate === "used" ? r.isOlderRow : void 0)) {
    let l = Tko(e.taskId);
    if (
      e.fromSubagent &&
      (e.kind === "update"
        ? p.get(e.taskId) === void 0
        : p.has(e.taskId) || l === void 0 || l <= C || l <= L.highestByOthersThan(e.response))
    )
      continue;
    if ((h(e.taskId), e.answeredEarlier)) continue;
    if (e.kind === "update") {
      if ((N6n(i, e.use), !p.has(e.taskId))) p.set(e.taskId, void 0), m.push(e.taskId);
      let { description: w, owner: O, metadata: U } = e.named,
        v = d.get(e.taskId) ?? { description: "", blocks: [], blockedBy: [] };
      d.set(e.taskId, {
        ...v,
        ...(w !== void 0 && { description: w }),
        ...(O !== void 0 && { owner: O }),
        ...(U !== void 0 && { metadata: ZEn(v.metadata, U) }),
      });
      for (let z of e.named.addBlocks ?? []) E(e.taskId, z);
      for (let z of e.named.addBlockedBy ?? []) E(z, e.taskId);
      continue;
    }
    if (
      e.askedEarlier &&
      p.get(e.taskId) === x &&
      i.tasks.get(e.taskId)?.content === e.named.subject
    )
      continue;
    if (l !== void 0 && ((r.fate === "used" && l <= C) || l <= L.highestByOthersThan(e.response))) {
      if (r.fate === "used")
        return (
          t(
            `[Tasks] rebuild: a create after the compaction marker got id ${e.taskId}, no higher than one already given out, so the id counter restarted; dropping the marker's list (highest id ${C})`,
          ),
          {
            tasks: [],
            highestId: C,
            olderTasks: 0,
            carriedTasks: 0,
            carriedList: "dropped_on_restart",
          }
        );
      for (let w of e.response === g ? m : p.keys())
        if (p.get(w) !== e.response) p.delete(w), i.tasks.delete(w), d.delete(w), _.delete(w);
      L.keepOnly(e.response), (g = e.response), (m = []);
    }
    if (_.has(e.taskId)) {
      for (let w of _) p.delete(w), i.tasks.delete(w), d.delete(w);
      _.clear();
    }
    if (p.get(e.taskId) === void 0) i.tasks.delete(e.taskId);
    if (
      (N6n(i, e.use),
      tMo(i, e.result),
      p.set(e.taskId, e.response),
      m.push(e.taskId),
      e.fromSubagent)
    )
      _.add(e.taskId);
    else if (l !== void 0 && e.response !== x) L.add(e.response, l);
    d.set(e.taskId, {
      description: e.named.description ?? "",
      metadata: e.named.metadata,
      blocks: [],
      blockedBy: [],
    });
  }
  let R = [];
  for (let [e, l] of i.tasks)
    if (p.get(e) !== void 0 && Tko(e) !== void 0) {
      let b = d.get(e);
      R.push({
        id: e,
        subject: l.content,
        description: b?.description ?? "",
        activeForm: l.activeForm,
        ...(b?.owner !== void 0 && { owner: b.owner }),
        status: l.status,
        blocks: b?.blocks ?? [],
        blockedBy: b?.blockedBy ?? [],
        ...(b?.metadata !== void 0 && { metadata: b.metadata }),
      });
    }
  let A = new Map(R.map((e) => [e.id, e]));
  for (let e of R) e.blocks = e.blocks.filter((l) => A.get(l)?.blockedBy.includes(e.id));
  for (let e of R) e.blockedBy = e.blockedBy.filter((l) => A.get(l)?.blocks.includes(e.id));
  for (let e of i.tasks.keys()) h(e);
  return {
    tasks: R,
    highestId: M,
    olderTasks: i.tasks.size - R.length,
    carriedTasks: r.fate === "used" ? r.tasks.length : 0,
    carriedList: r.fate,
  };
}
var x = "carried by the marker";
class H {
  byResponse = new Map();
  leader;
  highest = -1 / 0;
  runnerUp = -1 / 0;
  add(n, r) {
    if (r <= (this.byResponse.get(n) ?? -1 / 0)) return;
    if ((this.byResponse.set(n, r), r > this.highest)) {
      if (this.leader !== n) this.runnerUp = this.highest;
      (this.leader = n), (this.highest = r);
    } else this.runnerUp = Math.max(this.runnerUp, r);
  }
  highestByOthersThan(n) {
    return n === this.leader ? this.runnerUp : this.highest;
  }
  keepOnly(n) {
    let r = this.byResponse.get(n);
    if (
      (this.byResponse.clear(),
      (this.leader = void 0),
      (this.highest = -1 / 0),
      (this.runnerUp = -1 / 0),
      r !== void 0)
    )
      this.add(n, r);
  }
}
function D(n) {
  return typeof n.uuid === "string" ? n.uuid.toLowerCase() : "";
}
function N(n) {
  let r = Z().safeParse(n.compactMetadata?.preservedMessages);
  return r.success
    ? [...(r.data?.uuids ?? []), ...(r.data?.allUuids ?? [])].map((i) => i.toLowerCase())
    : void 0;
}
function X(n) {
  let r = new Set(),
    i = !0,
    p = !1;
  for (let h of n)
    if (Ln(h)) {
      p ||= h.compactMetadata?.preCompactTaskList !== void 0;
      let C = N(h);
      i &&= C !== void 0;
      for (let R of C ?? []) r.add(R);
    }
  let L = n.findLastIndex((h) => Ln(h) && !r.has(D(h))),
    g = n[L];
  if (g === void 0 || !Ln(g) || g.compactMetadata?.preCompactTaskList === void 0)
    return { fate: L === -1 && p ? "malformed" : "none" };
  let m = q().safeParse(g.compactMetadata.preCompactTaskList),
    _ = N(g);
  if (!m.success || _ === void 0 || !i)
    return (
      t(
        `[Tasks] rebuild: ${m.success ? "a compaction marker's list of kept rows" : "the compaction marker's task list"} is malformed; the marker's task list is ignored and the list is rebuilt from the task calls alone`,
      ),
      { fate: "malformed" }
    );
  let { tasks: d, highestId: E } = m.data;
  if (d === void 0) return { fate: "highest_id_only", highestId: E };
  let M = new Set(_);
  return {
    fate: "used",
    tasks: d,
    highestId: d.reduce((h, C) => Math.max(h, Number(C.id)), E),
    isOlderRow: (h, C) => C < L || M.has(D(h)),
  };
}
var Z = f(() => u({ uuids: I(o()), allUuids: I(o()).optional() }).optional()),
  q = f(() =>
    u({
      tasks: I(
        u({
          id: o().refine((n) => Lra(n) && Tko(n) !== void 0),
          subject: o(),
          description: o().optional(),
          activeForm: o().optional(),
          status: $Re(),
          owner: o().optional(),
          blocks: I(o()).optional(),
          blockedBy: I(o()).optional(),
          metadata: Te(o(), ce()).optional(),
        }),
      )
        .refine((n) => new Set(n.map((r) => r.id)).size === n.length)
        .optional(),
      highestId: T().int().min(0).max(dVt),
    }),
  );
export { dVt, Tko, yRi, $al, gGn, Ual, Bal };
