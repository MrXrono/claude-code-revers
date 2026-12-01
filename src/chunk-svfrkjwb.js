// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ih, J9 } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { mkdir as g, readdir as k, readFile as h, writeFile as S } from "fs/promises";
import { basename as P, dirname as u, join as p } from "path";
function W(r) {
  return p(m(), `${r}.json`);
}
function m() {
  let r = J9();
  return p(r, B(), "workflows");
}
function are(r) {
  let a = J9();
  return p(a, B(), "subagents", "workflows", r);
}
function cks() {
  let r = J9();
  return u(r) === ih() ? P(r) : void 0;
}
function j(r, a, n) {
  return ut.sidecar(r, a, ["workflows", `${n}.json`]);
}
async function gml(r, a, n) {
  if (K()) return;
  try {
    let i = { runId: r, timestamp: new Date().toISOString(), ...a },
      l = W(r),
      s = ae() && n ? cks() : void 0,
      e = B();
    if (
      (await g(u(l), { recursive: !0, mode: 448 }), ae() && n && s !== void 0 && Hr(`${r}.json`))
    ) {
      let o = await n.write(j(s, e, r), y(i), { publishDiscipline: "inPlace", mode: 384 });
      if (!o.ok) t(`Failed to write workflow snapshot ${r}: ${o.error.code}`);
      return;
    }
    await S(l, y(i), { encoding: "utf8", mode: 384 });
  } catch (i) {
    t(`Failed to write workflow snapshot ${r}: ${i instanceof Error ? i.message : i}`);
  }
}
function d(r, a) {
  let n = r.runId ?? a;
  return {
    runId: n,
    taskId: r.taskId ?? n,
    timestamp: r.timestamp ?? new Date(0).toISOString(),
    script: r.script ?? "",
    scriptPath: r.scriptPath,
    args: r.args,
    result: r.result,
    agentCount: r.agentCount ?? 0,
    logs: r.logs ?? [],
    durationMs: r.durationMs ?? 0,
    error: r.error,
    summary: typeof r.summary === "string" ? r.summary : void 0,
    workflowName: typeof r.workflowName === "string" ? r.workflowName : void 0,
    title: r.title,
    status: r.status ?? (r.error ? "failed" : "completed"),
    startTime: r.startTime ?? (Date.parse(r.timestamp ?? "") || 0),
    phases: r.phases,
    defaultModel: r.defaultModel,
    workflowProgress: r.workflowProgress ?? [],
    totalTokens: r.totalTokens ?? 0,
    totalToolCalls: r.totalToolCalls ?? 0,
  };
}
async function DDi(r) {
  let a = r ? cks() : void 0;
  if (r && a !== void 0) return T(r, a);
  let n = m(),
    i;
  try {
    i = await k(n);
  } catch {
    return [];
  }
  let l = (
    await Promise.all(
      i
        .filter((s) => s.endsWith(".json"))
        .map(async (s) => {
          try {
            let e = await h(p(n, s), "utf8"),
              o = te(e);
            return d(o, s.replace(/\.json$/, ""));
          } catch (e) {
            return (
              t(`Failed to parse workflow snapshot ${s}: ${e instanceof Error ? e.message : e}`),
              null
            );
          }
        }),
    )
  ).filter((s) => s !== null);
  return (l.sort((s, e) => e.startTime - s.startTime), l);
}
async function T(r, a) {
  let n = { namespace: "sidecar", projectKey: a, sessionId: B(), relPath: ["workflows"] },
    i = [],
    l;
  do {
    let e = await r.listEntries(n, l === void 0 ? void 0 : { cursor: l });
    if (!e.ok) return (t(`Failed to list workflow snapshots: ${e.error.code}`), []);
    for (let o of e.value.items) {
      if (o.kind !== "key" || o.key.namespace !== "sidecar") continue;
      if ((o.key.relPath.at(-1) ?? "").endsWith(".json")) i.push(o.key);
    }
    l = e.value.cursor;
  } while (l !== void 0);
  let s = (
    await Promise.all(
      i.map(async (e) => {
        let o = e.relPath.at(-1) ?? "";
        try {
          let f = await r.read([e]);
          if (!f.ok) return (t(`Failed to parse workflow snapshot ${o}: ${f.error.code}`), null);
          let c = f.value.items[0];
          if (!c?.found)
            return (
              t(`Failed to parse workflow snapshot ${o}: deleted between list and read`), null
            );
          let w = te(Buffer.from(c.value).toString("utf8"));
          return d(w, o.replace(/\.json$/, ""));
        } catch (f) {
          return (
            t(`Failed to parse workflow snapshot ${o}: ${f instanceof Error ? f.message : f}`), null
          );
        }
      }),
    )
  ).filter((e) => e !== null);
  return (s.sort((e, o) => o.startTime - e.startTime), s);
}
export { are, cks, gml, DDi };
