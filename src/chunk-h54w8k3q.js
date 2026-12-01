// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { LCt, Hy, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { Kc } from "/$bunfs/root/chunk-dp4gr656.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Jme, Int } from "/$bunfs/root/chunk-80fdvzwc.js";
import { rT, Fse, NA, fit, cbt, TQt } from "/$bunfs/root/chunk-2rwddpb1.js";
import { h_, cg } from "/$bunfs/root/chunk-qeqysmdn.js";
import { oFt } from "/$bunfs/root/chunk-acvzr534.js";
import { C4t, Zwl } from "/$bunfs/root/chunk-ht3nv0r6.js";
import { aFi } from "/$bunfs/root/chunk-mp2zmvb0.js";
import { Hpe } from "/$bunfs/root/chunk-nmgw3w6w.js";
import { EL } from "/$bunfs/root/chunk-e4ds40ak.js";
import { gce } from "/$bunfs/root/chunk-bt4xbhzm.js";
import { xle } from "/$bunfs/root/chunk-h5q9ygzb.js";
import { TGn } from "/$bunfs/root/chunk-ymzd9n62.js";
import { LGn } from "/$bunfs/root/chunk-r2dgkty0.js";
import { yT, n0 } from "/$bunfs/root/chunk-ya42mwdb.js";
var _ =
  /artifact\w*\s*\(|\/artifacts?\/[0-9a-z]{8}|artifact-[0-9a-f]{8}-|(?<![\w-])mcp-claude-artifacts-/i;
function r_s(n) {
  if (!pe()) return "";
  return `eval #${n} never settled: the process that was running it exited. Its result is lost and the script is no longer running; a command it had started may have run on.`;
}
function h(n) {
  if (!pe()) return "";
  return `eval #${n} never reported back: your earlier run ended or was stopped, or Claude Code exited, before its result reached you. Its result is lost and the script is no longer running. A command the script had started may still have run to completion.`;
}
function c(n, o) {
  if (!pe()) return [];
  let s = Array.isArray(o) && o.length === n.length ? o : [],
    r = [];
  for (let [a, i] of n.entries()) {
    let l = s[a] == null ? void 0 : C4t(i, s[a]);
    if (l !== void 0) {
      r.push(l.evalId);
      continue;
    }
    for (let e of Zwl(i)) r.push(e.evalId);
  }
  return r;
}
function O(n) {
  if (!pe()) return "";
  if (n === null || typeof n !== "object") return "";
  let o = n,
    s = "content" in o ? o.content : void 0;
  return typeof s === "string" && cbt(s) ? s : "";
}
function D(n) {
  if (!pe()) return [];
  let o = O(n),
    s = o !== "" && typeof n === "object" && n !== null && "declared" in n ? n.declared : void 0,
    r = Array.isArray(s) ? TQt(o) : void 0;
  return r === void 0 ? c([o], void 0) : c(r, s);
}
function Ypr(n) {
  if (!pe()) return [];
  let o = new Map(),
    s = new Set(),
    r = [],
    a = (i) => {
      let l = r.findLastIndex((e) => e.evalId === i);
      if (l !== -1) r.splice(l, 1);
    };
  for (let i of n) {
    if (i.type === "attachment") {
      if (i.attachment.type === "poll_events")
        c(i.attachment.envelopes, i.attachment.declared).forEach(a);
      continue;
    }
    if (i.type === "assistant" && !i.isVirtual) {
      for (let e of i.message.content) {
        if (e.type !== "tool_use") continue;
        if (hs(e.name)) o.set(e.id, e.input);
        else if (e.name === Tr) s.add(e.id);
      }
      continue;
    }
    if (i.type !== "user" || i.isVirtual) continue;
    let l = i.message.content;
    if (!Array.isArray(l)) continue;
    for (let e of l) {
      if (e.type !== "tool_result") continue;
      if (s.has(e.tool_use_id)) D(i.toolUseResult).forEach(a);
      else if (o.has(e.tool_use_id)) {
        let u = aFi(i.toolUseResult);
        if (u !== void 0)
          r.push({
            toolUseId: e.tool_use_id,
            evalId: u,
            recordedAt: i.timestamp,
            ...(_.test(y(o.get(e.tool_use_id)) ?? "") && { namesAnArtifact: !0 }),
          });
      }
    }
  }
  return r;
}
function A(n) {
  if (!pe()) return !1;
  let o = new Set();
  for (let s of n) {
    if ((s.type !== "assistant" && s.type !== "user") || !Array.isArray(s.message.content))
      continue;
    for (let r of s.message.content)
      if (r.type === "tool_use" && hs(r.name)) o.add(r.id);
      else if (
        r.type === "tool_result" &&
        o.has(r.tool_use_id) &&
        (r.content === yT || r.content === n0)
      )
        return !0;
  }
  return !1;
}
function E({ recordedAt: n }) {
  return Date.parse(n) < performance.timeOrigin;
}
function EWd(n, { startsTurn: o = !0 } = {}) {
  if (!pe()) return;
  let s = o && !cg(),
    r = Ypr(n);
  if (r.length > 0 || A(n)) Ct().markIncomplete(void 0, LCt);
  let a = r.filter(E);
  if (a.length === 0) return;
  let i = !s && h_();
  if (!NA() && !i) {
    t(
      `resume: ${a.length} async REPL eval(s) never settled, and poll-event delivery is off, so no lost event is queued`,
      { level: "warn" },
    );
    return;
  }
  t(
    `resume: ${a.length} async REPL eval(s) never settled (${a.map((l) => `#${l.evalId}`).join(", ")}); answering each with a lost event`,
  ),
    g(a, { text: r_s, rowText: "Lost: Claude Code exited before this finished", startsTurn: s });
}
function TWd(n, o, s) {
  if (!pe()) return;
  let r = Ypr(n);
  if (r.some(E)) Ct().markIncomplete(o, LCt);
  if (!NA()) return;
  let a = s.get(gce),
    i = new Set(
      Jme()
        .filter((e) => fit(e, o))
        .flatMap((e) =>
          e.pollEvent === void 0
            ? []
            : c(
                [e.pollEvent.envelope],
                e.pollEvent.declared === void 0
                  ? void 0
                  : [{ kind: e.pollEvent.kind, ...e.pollEvent.declared }],
              ),
        ),
    ),
    l = r.filter(({ evalId: e }) => !a.tracks(o, e) && !i.has(e));
  if (l.length === 0) return;
  t(
    `subagent resume: ${l.length} async REPL eval(s) never settled; answering each with a lost event`,
  ),
    g(l, { text: h, rowText: "Lost: the result never reached the agent", agentId: o });
}
function g(n, { text: o, rowText: s, agentId: r, startsTurn: a = !0 }) {
  if (!pe()) return;
  let i = Hpe(),
    l = Ct()
      .names()
      .some((e) => e === Hy || /artifact/i.test(e));
  for (let { evalId: e, namesAnArtifact: u } of n) {
    let f = LGn(l || u ? [Kc] : []),
      v = xle() && f.length === 0,
      p = new Date().toISOString();
    Int({
      kind: rT,
      ...(v
        ? { typed: { at: p, fields: { eval: e, status: oFt, text: o(e) } } }
        : {
            element: Fse({
              kind: rT,
              at: p,
              ...(f.length > 0
                ? { content: "", children: [...f, { tag: "log", text: o(e) }] }
                : { content: o(e) }),
              attributes: { eval: String(e), status: oFt },
            }),
          }),
      ...(r !== void 0 && { agentId: r }),
      ...(!a && { startsTurn: a }),
      allowReservedKind: !0,
      ...(i
        ? { displayRows: TGn(s, { clientsDrawCalls: !0, shownOnCall: !0 }) }
        : { keepsRow: !0 }),
    }).catch((m) => {
      t(
        `async REPL lost event for eval #${e} not queued: ${EL(m) ? m.message : "non-Error rejection"}`,
        { level: "warn" },
      );
    });
  }
}
export { r_s, Ypr, EWd, TWd };
