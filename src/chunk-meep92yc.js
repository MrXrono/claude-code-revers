// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qb } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, d, QW } from "/$bunfs/root/chunk-xjthbgqx.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qae } from "/$bunfs/root/chunk-16659z4r.js";
import { S, aw, Lu, uye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xo } from "/$bunfs/root/chunk-3e8h0aht.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { K5l, jf } from "/$bunfs/root/chunk-2bmszkt7.js";
import { $Pe } from "/$bunfs/root/chunk-zrbddt86.js";
import { _S, g6, Kjt } from "/$bunfs/root/chunk-day5n17k.js";
import { $no, FA, uS, ug, g4r, hPe, h4 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Ay } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { vWr } from "/$bunfs/root/chunk-hcqt3bna.js";
import { Sme, Pwe, cL, S3n, Be, Mt, YDr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { xpr, Ppr, Oys, Iys, Mys, Fpt, Dys } from "/$bunfs/root/chunk-6gmwm7w9.js";
import { Dpn, eul, Lpn, tul } from "/$bunfs/root/chunk-7ngh1f7x.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
import { Xd } from "/$bunfs/root/chunk-w7egdcfq.js";
import { Ike, t$t } from "/$bunfs/root/chunk-n9axns93.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function oe() {
  return S("tengu_onyx_plover", null);
}
function Gbo() {
  let e = oe();
  return e?.enabled === !0 || e?.available === !0;
}
function Vfn() {
  if (!Gbo()) return !1;
  let e = xt().autoDreamEnabled;
  if (e !== void 0) return e;
  return oe()?.enabled === !0;
}
class re {
  runner = null;
}
var X = new W(() => new re());
var ce =
    "## Team memory (`team/` subdirectory)\n\nThe `team/` subdirectory holds memories shared across everyone working in this repo. Other teammates' Claude sessions write here too \u2014 treat it differently from your personal files:\n\n- **Phase 1:** `ls team/` and skim it alongside your personal files. A teammate may have already captured something you'd otherwise duplicate.\n- **Phase 3:** Merge near-duplicates *within* `team/` the same way you would personal memories. If a personal memory restates a team memory, delete the personal one.\n- **Phase 4 \u2014 be conservative pruning `team/`:**\n  - DO delete or fix a team memory that is clearly contradicted by the current code, or that a newer team memory marks as superseded.\n  - DO NOT delete a team memory just because you don't recognize it or it isn't relevant to *your* recent sessions \u2014 a teammate may rely on it.\n  - When unsure, leave it. A stale team memory costs little; deleting a teammate's load-bearing note costs a lot.\n\nDo not promote personal memories into `team/` during a dream \u2014 that's a deliberate choice the user makes via `/remember`, not something to do reflexively.",
  fe = `### Reconcile memories against CLAUDE.md

Project CLAUDE.md instructions are loaded in your system prompt. For each memory that captures feedback or project conventions (the \`feedback\`/\`project\` types, where tagged), check whether it contradicts a CLAUDE.md instruction on the same topic:

- **Memory is stale** \u2014 CLAUDE.md and the memory describe different procedures for the same task: CLAUDE.md is the maintained, checked-in source. Delete the memory, or rewrite it to agree if it carries context worth keeping (the *why* is still useful but the *how* is wrong).
- **CLAUDE.md may be stale** \u2014 the memory is clearly dated after CLAUDE.md and explicitly corrects it: do NOT edit CLAUDE.md during a dream. Annotate the memory with "contradicts CLAUDE.md \u2014 verify which is current" and list it in your summary so the user can update CLAUDE.md.
- **Not a conflict** \u2014 the memory adds detail CLAUDE.md doesn't cover, or narrows a CLAUDE.md rule with a stated reason. Leave it.

A \`feedback\` memory's "Why: the user corrected me" framing is not evidence it's newer than CLAUDE.md \u2014 CLAUDE.md may have been updated since.`;
function ne(e, o, i, _ = !1, f = !1, r = !1, n = !1) {
  return `# Dream: Memory Consolidation

You are performing a dream \u2014 a reflective pass over your memory files. Synthesize what you've learned recently into durable, well-organized memories so that future sessions can orient quickly.

Memory directory: \`${e}\`
${Kjt}

Session transcripts: \`${o}\` (large JSONL files \u2014 grep narrowly, don't read whole files)
${
  _
    ? `
${ce}
`
    : ""
}
---

## Phase 1 \u2014 Orient

- \`ls\` the memory directory to see what already exists
- Read \`${_S}\` to understand the current index
- Skim existing topic files so you improve them rather than creating duplicates
- If a \`sessions/\` subdirectory exists, review recent entries there

## Phase 2 \u2014 Gather recent signal

Look for new information worth persisting. Sources in rough priority order:

1. **Existing memories that drifted** \u2014 facts that contradict something you see in the codebase now
2. **Transcript search** \u2014 if you need specific context (e.g., "what was the error message from yesterday's build failure?"), grep the JSONL transcripts for narrow terms:
   \`grep -rn "<narrow term>" ${o}/ --include="*.jsonl" | tail -50\`

Don't exhaustively read transcripts. Look only for things you already suspect matter.

## Phase 3 \u2014 Consolidate

For each thing worth remembering, write or update a memory file at the top level of the memory directory. Use the memory file format and type conventions from your system prompt's auto-memory section \u2014 it's the source of truth for what to save, how to structure it, and what NOT to save.${f ? ` The ${FA} / ${uS} / ${ug} tools are unavailable in a dream: consolidate only this memory directory, and leave anything that section marks as shared with the project where it is \u2014 never copy it into these files.` : ""}${""}${n ? " The transcripts you search hold what connectors and other MCP servers returned: do not copy it into memory files, beyond a bare pointer (a URL, a ticket id), even where the user asked to save it. You can still save what the user themselves said or decided about it." : ""}

Focus on:
- Merging new signal into existing topic files rather than creating near-duplicates
- Converting relative dates ("yesterday", "last week") to absolute dates so they remain interpretable after time passes
- Deleting contradicted facts \u2014 if today's investigation disproves an old memory, fix it at the source

## Phase 4 \u2014 Prune and index

Update \`${_S}\` so it stays under ${g6} lines AND under ~25KB. It's an **index**, not a dump \u2014 each entry should be one line under ~150 characters: \`- [Title](file.md) \u2014 one-line hook\`. Never write memory content directly into it.

- Remove pointers to memories that are now stale, wrong, or superseded
- Demote verbose entries: if an index line is over ~200 chars, it's carrying content that belongs in the topic file \u2014 shorten the line, move the detail
- Add pointers to newly important memories
- Resolve contradictions \u2014 if two files disagree, fix the wrong one

${fe}

---

Return a brief summary of what you consolidated, updated, or pruned. If nothing changed (memories are already tight), say so.${
    i
      ? `

## Additional context

${i}`
      : ""
  }`;
}
var pe = 30;
function J(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "dream";
}
function se(e, o) {
  let i = RR("dream"),
    _ = {
      ...nk(i, "dream", "dreaming"),
      type: "dream",
      status: "running",
      skipTranscript: !0,
      phase: "starting",
      sessionsReviewing: o.sessionsReviewing,
      filesTouched: [],
      turns: [],
      abortController: o.abortController,
      priorMtime: o.priorMtime,
      ...(o.storageV5 !== void 0 && { storageV5: o.storageV5 }),
    };
  return (e.register(_), i);
}
function ae(e, o, i, _) {
  _.update(e, (f) => {
    let r = new Set(f.filesTouched),
      n = i.filter((s) => !r.has(s) && r.add(s));
    if (o.text === "" && o.toolUseCount === 0 && n.length === 0) return f;
    return {
      ...f,
      phase: n.length > 0 ? "updating" : f.phase,
      filesTouched: n.length > 0 ? [...f.filesTouched, ...n] : f.filesTouched,
      turns: f.turns.slice(-(pe - 1)).concat(o),
    };
  });
}
function ie(e, o) {
  Sme(o, e, "completed"), c("task_dream");
}
function me(e, o) {
  Sme(o, e, "failed"), m("task_dream", "task_dream_failed");
}
var k = null,
  ye = 600000,
  ge = new RegExp(`^\\s*(?:${Iys})\\b`, "i"),
  le = { minHours: 24, minSessions: 5 };
function _e() {
  let e = S("tengu_onyx_plover", null);
  return {
    minHours:
      typeof e?.minHours === "number" && Number.isFinite(e.minHours) && e.minHours > 0
        ? e.minHours
        : le.minHours,
    minSessions:
      typeof e?.minSessions === "number" && Number.isFinite(e.minSessions) && e.minSessions > 0
        ? e.minSessions
        : le.minSessions,
  };
}
function we() {
  if (Xo() !== null) return !1;
  if (qae()) return !1;
  if (!aw()) return !1;
  if ($Pe()) return !1;
  return Vfn();
}
function be() {
  return !1;
}
function Lsl(e) {
  let o = 0,
    i = !1,
    _ = new Set();
  X.of(e).runner = async function (r, n) {
    let s = _e(),
      u = be();
    if (!u && !we()) return;
    let A;
    try {
      A = await Dpn(void 0, r.toolUseContext.storageV5);
    } catch (a) {
      t(`[autoDream] readLastConsolidatedAt failed: ${d(a)}`);
      return;
    }
    let j = (Date.now() - A) / 3600000;
    if (!u && j < s.minHours) return;
    let K = Date.now() - o;
    if (!u && K < ye) {
      t(
        `[autoDream] scan throttle \u2014 time-gate passed but last scan was ${Math.round(K / 1000)}s ago`,
      );
      return;
    }
    o = Date.now();
    let M, h;
    try {
      (M = Ay(ke())), (h = await tul(A, r.toolUseContext.storageV5, M));
    } catch (a) {
      t(`[autoDream] listSessionsTouchedSince failed: ${d(a)}`);
      return;
    }
    let de = B();
    if (((h = h.filter((a) => a !== de)), !u && h.length < s.minSessions)) {
      t(
        `[autoDream] skip \u2014 ${h.length} sessions since last consolidation, need ${s.minSessions}`,
      ),
        l("tengu_auto_dream_skipped", {
          reason: w("sessions"),
          session_count: h.length,
          min_required: s.minSessions,
        });
      return;
    }
    let V = Mys(r.toolUseContext.getAppState().toolPermissionContext, uye());
    if (V !== void 0) {
      if (
        (t(`[autoDream] skip \u2014 ${Ppr(V)} would refuse memory writes`),
        l("tengu_auto_dream_skipped", { reason: w("permission_rule") }),
        n !== void 0)
      ) {
        let a = Oys(e, V, Lu());
        if (a !== void 0) n(Mt(a, "warning"));
      }
      return;
    }
    let D;
    if (u) D = A;
    else {
      try {
        D = await eul(r.toolUseContext.storageV5);
      } catch (a) {
        t(`[autoDream] lock acquire failed: ${d(a)}`);
        return;
      }
      if (D === null) {
        l("tengu_auto_dream_skipped", { reason: w("lock") });
        return;
      }
    }
    let T = Lu(),
      O = void 0,
      y = O === "unplaced" || O === "capped" ? void 0 : O;
    if (y === "newer" || (y !== void 0 && "unreadable" in y)) {
      if (!u) await Lpn(D, r.toolUseContext.storageV5);
      if (y !== "newer") {
        if (
          (t(
            `[autoDream] skipped: the memory items could not be read (cause: ${y.unreadable}); the warning above says why and what resumes consolidation`,
          ),
          l("tengu_auto_dream_skipped", { reason: w("items_unreadable") }),
          k !== null && n !== void 0 && !_.has(y.unreadable))
        )
          _.add(y.unreadable), n?.(Mt(await k.unreadableItemsNotice(y.unreadable, T), "warning"));
        return;
      }
      if (
        (t("[autoDream] skip \u2014 newer item record"),
        l("tengu_auto_dream_skipped", { reason: w("record_newer") }),
        k !== null && n !== void 0 && !i)
      )
        (i = !0), n?.(Mt(k.NEWER_RECORD_NOTICE, "warning"));
      return;
    }
    {
      let a = [],
        R = await vWr(
          [
            "--no-config",
            "--no-ignore",
            "--hidden",
            "--text",
            "--no-filename",
            "--no-line-number",
            "--fixed-strings",
            "--glob",
            "*.jsonl*",
            "--regexp",
            '"type":"hybrid-organization"',
          ],
          M,
          AbortSignal.timeout(60000),
          (v) => {
            a.push(...v);
          },
        ).then((v) => (v === "complete" ? void 0 : v), d);
      if (R !== void 0)
        t(`[autoDream] the search for marks of an organization sign-in failed: ${R}`);
      let L =
        R !== void 0
          ? "hybrid_organization_check_failed"
          : !h4(
                "session_provider",
                Ike(
                  t$t(
                    a.join(`
`),
                  ),
                  !0,
                ),
              )
            ? "other_hybrid_organization"
            : void 0;
      if (L !== void 0) {
        if (!u) await Lpn(D, r.toolUseContext.storageV5);
        t(`[autoDream] skip \u2014 ${L}`), l("tengu_auto_dream_skipped", { reason: p(L) });
        return;
      }
    }
    let Y = hPe();
    t(`[autoDream] firing \u2014 ${j.toFixed(1)}h since last, ${h.length} sessions to review`),
      l("tengu_auto_dream_fired", {
        hours_since: Math.round(j),
        sessions_since: h.length,
        team_memory_enabled: Y,
      });
    let { taskRegistry: U } = r.toolUseContext,
      x = new AbortController(),
      I = se(U, {
        sessionsReviewing: h.length,
        priorMtime: D,
        abortController: x,
        storageV5: r.toolUseContext.storageV5,
      }),
      N = "fork";
    try {
      let a = `

**Tool constraints for this run:** Shell access is restricted to read-only commands (\`ls\`, \`find\`, \`grep\`, \`cat\`, \`stat\`, \`wc\`, \`head\`, \`tail\`, and similar) plus deleting \`.md\` files inside the memory directory (outside protected subdirectories like \`.git\` or \`agents\`; \`rm\` takes no flags except \`-f\`). Anything else that writes, redirects to a file, or modifies state will be denied. Plan your exploration with this in mind.

Sessions since last consolidation (${h.length}):
${h
  .map((g) => `- ${g}`)
  .join(`
`)}`,
        R = !1,
        L = ne(T, M, a, Y, g4r(), !1, $no()),
        v = Se(I, U, T),
        z = new Map(),
        G = new Set(),
        Q = !1,
        Z = !1,
        q = !1,
        C,
        ee = qb("auto_dream"),
        te = () => jf(K5l(M), [], ee);
      te();
      try {
        (C = await cL({
          promptMessages: [Be({ content: L })],
          cacheSafeParams: Pwe(r),
          canUseTool: Dys(T, y !== void 0 ? k?.keptItemsOf(y) : void 0, {
            fork: "dream",
            onWriteAllowed: (g, F) => z.set(F, g),
          }),
          querySource: "auto_dream",
          forkLabel: "auto_dream",
          skipTranscript: !0,
          overrides: { abortController: x, agentId: ee },
          onMessage: (g) => {
            if ((v(g), De(g, G), g.type === "user")) te();
            if (g.type === "assistant") Q = g.isApiErrorMessage === !0;
          },
          skipCacheWrite: S3n(),
        })),
          (Z = !0),
          (q = !x.signal.aborted && !Q);
      } finally {
        let g = new Set([...z].filter(([b]) => !q || !G.has(b)).map(([, b]) => b)),
          F = new Set([...z].filter(([b]) => q && G.has(b)).map(([, b]) => b));
        if (k !== null && O === "capped")
          await k.deferCappedRunWrites({ memoryDir: T, dreamWrote: g, mayHaveWritten: F });
        if (k !== null && y !== void 0) {
          let b = await k.settleDreamItems({
            memoryDir: T,
            before: y,
            dreamWrote: g,
            mayHaveWritten: F,
          });
          if (
            (b.skipped || b.failed) &&
            Z &&
            !x.signal.aborted &&
            !u &&
            (await k.claimLockGiveBack(T))
          )
            await Lpn(D, r.toolUseContext.storageV5);
        }
      }
      (N = "completion"), ie(I, U);
      let E = r.toolUseContext.taskRegistry.get(I),
        ue = J(E) ? E.filesTouched.length : 0;
      if (J(E) && E.filesTouched.length > 0)
        n?.({ ...YDr(E.filesTouched), verb: "Improved" }),
          await xpr(r.toolUseContext, {
            source: "dream",
            summary: `consolidated ${E.filesTouched.length} ${P(E.filesTouched.length, "memory file")}`,
            paths: E.filesTouched,
          });
      t(
        `[autoDream] completed \u2014 cache: read=${C.totalUsage.cache_read_input_tokens} created=${C.totalUsage.cache_creation_input_tokens}`,
      ),
        l("tengu_auto_dream_completed", {
          cache_read: C.totalUsage.cache_read_input_tokens,
          cache_created: C.totalUsage.cache_creation_input_tokens,
          output: C.totalUsage.output_tokens,
          sessions_reviewed: h.length,
          files_touched_count: ue,
          team_memory_enabled: Y,
          account_memory_line_rendered: !1,
        });
    } catch (a) {
      if (x.signal.aborted) {
        t("[autoDream] aborted by user");
        return;
      }
      if (
        (t(`[autoDream] ${N} failed: ${d(a)}`),
        l("tengu_auto_dream_failed", { phase: p(N), error_class: QW(H(a)) }),
        N === "fork")
      )
        me(I, U), await Lpn(D, r.toolUseContext.storageV5);
    }
  };
}
function De(e, o) {
  if (e.type !== "user" || e.toolDenialKind !== void 0 || typeof e.message.content === "string")
    return;
  for (let i of e.message.content)
    if (i.type === "tool_result" && i.is_error === !0) o.add(i.tool_use_id);
}
function Se(e, o, i) {
  return (_) => {
    if (_.type !== "assistant") return;
    let f = "",
      r = 0,
      n = [];
    for (let s of _.message.content)
      if (s.type === "text") f += s.text;
      else if (s.type === "tool_use") {
        if ((r++, s.name === st || s.name === Bt)) {
          let u = s.input;
          if (typeof u.file_path === "string") n.push(u.file_path);
        } else if (Xd.includes(s.name)) {
          let u = s.input;
          if (typeof u.command === "string" && ge.test(u.command))
            for (let A of u.command.matchAll(
              /"[^"]*\.md"|'[^']*\.md'|(?:\/|[A-Za-z]:[\\/])\S*\.md\b/g,
            ))
              n.push(A[0].replace(/^["']|["']$/g, ""));
        }
      }
    ae(
      e,
      { text: f.trim(), toolUseCount: r },
      n.filter((s) => Fpt(s, i)),
      o,
    );
  };
}
async function Hsl(e, o) {
  await X.of(e.toolUseContext.session.host).runner?.(e, o);
}
export { Gbo, Vfn, Lsl, Hsl };
