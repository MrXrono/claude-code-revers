// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ehn } from "/$bunfs/root/chunk-n8aeyxmv.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { OJ, Hot } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Nkr } from "/$bunfs/root/chunk-qd645qb4.js";
function QAo(n) {
  let t = Ya(Xt(n, 80)).trim();
  return t !== "" ? t : "Untitled project";
}
function Gwr(n) {
  switch (n) {
    case "flag":
      return '--project is gone. Put the project first, by its name in double quotes, its id or its link, as in /send-to-project "Billing service".';
    case "quotes":
      return 'Put the project\u2019s name between one pair of double quotes, as in /send-to-project "Billing service". For a name that holds a quote, run /send-to-project alone and pick the project.';
    case "link":
      return "That link is not a Claude Project\u2019s. Use the project\u2019s name in double quotes or its id, or run /send-to-project alone and pick the project.";
  }
}
function zwr(n, t, e) {
  return t.kind === "ambiguous"
    ? `More than one of your Claude Projects is named \u201C${Xt(t.name, 80)}\u201D. ${"Run /send-to-project alone to pick the project."}`
    : `None of your ${e ? `${Ehn} most recently active ` : ""}personal projects is named \u201C${Xt(n.trim(), 80)}\u201D. A project that is shared, paused or archived can\u2019t be named here, and a message can\u2019t open with a double quote. ${"Run /send-to-project alone to pick the project."}`;
}
var WNi = /^["\u201C]/;
function Xqt(n) {
  let t = n.trimStart(),
    e = /^\S+/.exec(t)?.[0] ?? "";
  if (e === "--project" || e.startsWith("--project=")) return { kind: "problem", problem: "flag" };
  if (WNi.test(e)) {
    let r = /^["\u201C]([^"\u201C\u201D\n]*)["\u201D](?=[\s,.;:!?]|$)/.exec(t),
      i = r?.[1]?.trim() ?? "";
    return r === null || i === ""
      ? { kind: "problem", problem: "quotes" }
      : {
          kind: "name",
          name: i,
          note: t
            .slice(r[0].length)
            .replace(/^[,.;:!?]+/, "")
            .trim(),
        };
  }
  let o = OJ.test(e) ? e : (Nkr(e)?.projectId ?? "");
  if (OJ.test(o)) return { kind: "id", projectId: o, note: t.slice(e.length).trim() };
  return /^[a-z][a-z0-9+.-]*:\/\/\S*(\/project\/|chan_)/i.test(e)
    ? { kind: "problem", problem: "link" }
    : { kind: "note", note: n };
}
function bhn(n, t) {
  let e = new Map();
  for (let o of n) {
    let r = new Set([Hot(o.name), t.get(o.id) ?? ""]);
    r.delete("");
    for (let i of r) e.set(i, [...(e.get(i) ?? []), o]);
  }
  return e;
}
function khn(n, t) {
  let [e, ...o] = t.get(Hot(n)) ?? [];
  if (e === void 0) return { kind: "none" };
  return o.length > 0 ? { kind: "ambiguous", name: e.name } : { kind: "match", project: e };
}
export { QAo, Gwr, zwr, WNi, Xqt, bhn, khn };
