// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye, pc } from "/$bunfs/root/chunk-j1694q4f.js";
import { S, Zt, WYo, GYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xTe } from "/$bunfs/root/chunk-16659z4r.js";
import { m0 } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Lv } from "/$bunfs/root/chunk-1qref4py.js";
import { vbt } from "/$bunfs/root/chunk-qg8922hf.js";
import { e8r } from "/$bunfs/root/chunk-x38cttzz.js";
import { Pte, yse } from "/$bunfs/root/chunk-z8b2tem7.js";
import { qPe } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { Oq } from "/$bunfs/root/chunk-b3827sr6.js";
import { W0r } from "/$bunfs/root/chunk-jmaqhfds.js";
import { To } from "/$bunfs/root/chunk-n6wq2tta.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var l = new Set(["remote", "remote_cowork", "remote_desktop", "remote_mobile", "remote_projects"]);
function aDd(e) {
  if (Zt()) return new Set(["bg"]);
  let r = new Set();
  if ((e ?? WYo()) || Lv() !== null) r.add("watched");
  if (Gbs()) r.add("ccr");
  if (s.CLAUDE_CODE_ENVIRONMENT_KIND === "bridge" || pc()) r.add("bridge");
  let o = s.CLAUDE_CODE_ENTRYPOINT;
  if (o !== void 0 && xTe.has(o)) r.add("desktop");
  if (uDd()) r.add("cli");
  if (!ye() && Op()) r.add("repl");
  return r;
}
function Gbs() {
  if (m0("fanout")) return !0;
  if (s.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc") return !0;
  if (s.CLAUDE_CODE_REMOTE)
    return l.has(s.CLAUDE_CODE_ENTRYPOINT ?? "") && !process.env.BUGHUNTER_FLEET_SIZE;
  return !1;
}
async function AGd(e) {
  return ae() && e !== void 0 ? GYo(e) : void 0;
}
var u = {
  bg: ["state"],
  watched: ["state"],
  ccr: ["summary"],
  bridge: ["summary"],
  desktop: ["summary"],
  cli: ["summary"],
  repl: ["headline"],
};
function lDd(e) {
  let r = new Set(),
    o = dDd();
  for (let n of e) {
    if (o.has(n)) continue;
    for (let i of u[n]) r.add(i);
  }
  if (e.has("bg")) r.delete("summary");
  if (S("tengu_classifier_summary_kill", !1)) r.delete("summary");
  return r;
}
function dDd() {
  return d(S("tengu_classifier_disabled_surfaces", ""));
}
function d(e) {
  let r = new Set();
  for (let o of e.split(",")) {
    let n = o.trim();
    if (!n) continue;
    if (n in u) r.add(n);
    else if (!Oq().warnedUnknownDisabledSurface)
      (Oq().warnedUnknownDisabledSurface = !0),
        t(`[classifier] tengu_classifier_disabled_surfaces: unknown surface '${n}' ignored`);
  }
  return r;
}
function cDd(e) {
  if (e.size === 0) return null;
  let r = e.has("state")
    ? "llm"
    : !e.has("summary")
      ? "heuristic"
      : process.env.CLAUDE_CODE_CLASSIFIER_SUMMARY !== void 0
        ? Le(process.env.CLAUDE_CODE_CLASSIFIER_SUMMARY)
          ? "llm"
          : "heuristic"
        : f();
  return r === "llm" && S("tengu_cobalt_wren", !1) ? "heuristic" : r;
}
function f() {
  if (S("tengu_classifier_summary_llm_emit", !1)) return "llm";
  return "heuristic";
}
function uDd() {
  return !1;
}
function CGd(e) {
  return Pte() && yse(e) && S("tengu_projects_thread_recap", !1);
}
var a = new Map([
  ["blocked", "blocked"],
  ["done", "completed"],
  ["working", "review_ready"],
]);
function RGd(e, r) {
  if (e.recap)
    return {
      status_category: e.state === "failed" ? "failed" : (a.get(e.state) ?? "review_ready"),
      status_detail: e.recap.headline,
      needs_action: e.state === "blocked" ? e.recap.needs : "",
      recent_action: e.recap.needsYou,
      description: e.recap.happened,
      reply: e.recap.reply,
    };
  return {
    status_category: a.get(e.state) ?? "review_ready",
    status_detail: e.detail,
    needs_action: e.state === "blocked" ? (e.needs ?? "") : "",
    recent_action: e.output.result ?? "",
    ...(r?.projectsRecap && { description: W0r(e.detail).text }),
  };
}
function xGd(e, r) {
  let o = lDd(aDd(!1));
  if (!o.has("summary") || cDd(o) === null) return;
  let n = To(e.tool_name),
    i =
      !n?.toolName || n.serverName === Wn
        ? qPe(e.tool_name)
        : e8r({ serverName: n.serverName, toolName: n.toolName }),
    c = e.tool_name.startsWith("dialog:")
      ? {
          status_category: "blocked",
          status_detail: "Waiting on a user dialog",
          needs_action: e.action_description,
        }
      : {
          status_category: "blocked",
          status_detail: `Waiting on permission: ${i}`,
          needs_action: `Approve or deny ${i}`,
        };
  vbt(r, c);
}
export { aDd, Gbs, AGd, lDd, dDd, cDd, uDd, CGd, RGd, xGd };
