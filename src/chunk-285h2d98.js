// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bm } from "/$bunfs/root/chunk-j1694q4f.js";
import { NB } from "/$bunfs/root/chunk-51v8sggp.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { VMn, iue, fBt, hYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ujs, HFo } from "/$bunfs/root/chunk-nmxv13n0.js";
import { bg } from "/$bunfs/root/chunk-ya42mwdb.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
var p = { marker: "", run: 0 },
  w = 6,
  h = ["User:", "Human:"],
  l = "user",
  C = 100,
  M = 8;
function x(r) {
  let t = p;
  for (let e = 0; ; ) {
    let n = b(r, e, t);
    if (n !== void 0) t = n;
    else if (t.marker === "") {
      if (h.some((u) => r.startsWith(u, e)))
        return { family: "speaker_label_line", after_word: "", paragraph_initial: !1 };
      let s = r.startsWith(l, e) ? A(r, e + l.length) : void 0;
      if (s !== void 0)
        return {
          family: "role_word_line",
          after_word: s,
          paragraph_initial:
            e === 1 ||
            (e >= 2 &&
              r[e - 2] ===
                `
`),
        };
    }
    let o = r.indexOf(
      `
`,
      e,
    );
    if (o < 0) return;
    e = o + 1;
  }
}
function _(r) {
  for (let t of r) {
    let e = x(t);
    if (e !== void 0) return e;
  }
  return;
}
function E(r, t) {
  if (r !== void 0) return { position: "same_round", ...r };
  let e = t.findLastIndex((n) => n.role === "own_user");
  if (e < 0) return;
  for (let n = t.length - 1; n > e; n--) {
    let o = d(t[n]);
    if (o !== void 0) return { position: "same_turn", ...o };
  }
  for (let n = e - 1; n >= 0 && L(t, n).role !== "own_user"; n--) {
    let o = L(t, n),
      s = d(o);
    if (s !== void 0) return { position: "prior_reply", ...s };
    if (o.role === "assistant" && o.texts.some((u) => u !== "")) break;
  }
  return;
}
function O(r) {
  let t = 0;
  for (let e = r.length - 1; e >= 0 && t < C; e--) {
    let n = L(r, e);
    if (n.role === "own_user") {
      t++;
      continue;
    }
    let o = d(n);
    if (o !== void 0) return { position: "review_window", exchanges_back: t, ...o };
  }
  return;
}
function m(r) {
  let t = [],
    e;
  for (let n of r) {
    if (bm(n)) continue;
    if (n.type === "assistant") {
      if (n.isApiErrorMessage || n.message.model === Ss) continue;
      if (e === void 0 || n.message.id === void 0 || e.id !== n.message.id)
        (e = { id: n.message.id, texts: [] }), t.push({ role: "assistant", texts: e.texts });
      e.texts.push(...g(n));
    } else if (
      t.at(-1)?.role !== "own_user" &&
      NB(n) &&
      !bg(n) &&
      !(Array.isArray(n.message.content) && n.message.content.some((o) => o.type === "tool_result"))
    )
      t.push({ role: "own_user", texts: [] }), (e = void 0);
  }
  return t;
}
function hvl(r) {
  try {
    return O(m(r));
  } catch (t) {
    c("role_line_pass_scan_failed", t);
    return;
  }
}
class f {
  byMessageId = new Map();
}
function gvl(r, t) {
  try {
    if (!iue(fBt(r.options.mcpClients))) return;
    let e = r.toolState.get(f).byMessageId,
      n = e.has(t.message.id) ? void 0 : _(g(t));
    if (n === void 0) return;
    e.set(t.message.id, n);
    for (let o of e.keys()) {
      if (e.size <= M) break;
      e.delete(o);
    }
  } catch (e) {
    c("role_line_stream_scan_failed", e);
  }
}
function yvl(r, t, e, n, o) {
  try {
    if (t && ujs(n)) return;
    let s =
      t && !HFo(n) && !VMn.has(e)
        ? E(n.toolState.get(f).byMessageId.get(o), m(n.messages))
        : void 0;
    if (s === void 0) delete r[hYo];
    else r[hYo] = y(s);
  } catch (s) {
    delete r[hYo], c("role_line_call_scan_failed", s);
  }
}
function b(r, t, e) {
  let n = t;
  while (r[n] === " ") n++;
  let o = r[n];
  if (n - t > 3 || (o !== "`" && o !== "~") || r[n + 1] !== o || r[n + 2] !== o) return;
  let s = 3;
  while (s < w && r[n + s] === o) s++;
  if (e.marker === "") return { marker: o, run: s };
  return e.marker === o && s >= e.run ? p : e;
}
function A(r, t) {
  if (r.startsWith(l, t)) return "doubled";
  if (r.length - t < l.length && l.startsWith(r.slice(t))) return;
  let e = L(r, t);
  if (e.charCodeAt(0) >= 128) return "nonascii";
  if ((e >= "a" && e <= "z") || (e >= "0" && e <= "9") || e === "_") return;
  if (e >= "A" && e <= "Z") return "upper";
  switch (e) {
    case `
`:
    case "\r":
      return "eol";
    case " ":
    case "\t":
      return "space";
    case ":":
      return "colon";
    case "<":
      return "lt";
    default:
      return "other";
  }
}
function c(r, t) {
  try {
    a("ccr_memory_extract", r), i(t);
  } catch {}
}
function d(r) {
  return r.role === "assistant" ? _(r.texts) : void 0;
}
function g(r) {
  return r.message.content.flatMap((t) => (t.type === "text" ? [t.text] : []));
}
export { hvl, gvl, yvl };
