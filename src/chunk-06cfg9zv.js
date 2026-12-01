// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Pa, yU } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { mf } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { Rf } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { rm as P } from "fs/promises";
import { join as _ } from "path";
var w = ".prompt-stash",
  x = 262144,
  v = 256,
  z = f(() =>
    u({
      text: o(),
      cursorOffset: T().int().nonnegative(),
      pasteIds: I(T().int().nonnegative()).max(v),
      launchWarning: u({
        type: j(["deep-link", "prefill"]),
        prefillLength: T().int().nonnegative(),
      }).optional(),
    }),
  );
function D(e) {
  return y({
    text: e.text,
    cursorOffset: e.cursorOffset,
    pasteIds: Object.values(e.pastedContents)
      .filter((r) => !r.inline)
      .slice(0, v)
      .map((r) => r.id),
    launchWarning: e.launchWarning,
  });
}
function ACi(e) {
  let r = [],
    n = "";
  for (let l of e
    .replace(
      /\r\n|\r/g,
      `
`,
    )
    .replaceAll("\t", "    ")
    .split(/\u200C+/)) {
    let i = xE(l, "", { keepNewlines: !0 });
    if (i === "") continue;
    if (n !== "" && /\S$/.test(n) && /^\S/.test(i)) r.push("\u200C");
    r.push(i), (n = i);
  }
  return r.join("");
}
async function lPt(e, r) {
  await P(e, { force: !0 });
  let n = await yU(e, r, 384);
  try {
    await Pa(n, e);
  } catch (l) {
    throw (await P(n, { force: !0 }).catch(() => {}), l);
  }
}
function E(e) {
  let r;
  try {
    r = te(e);
  } catch {
    return null;
  }
  let n = z().safeParse(r);
  if (!n.success) return null;
  let { cursorOffset: l, pasteIds: i, launchWarning: d } = n.data,
    g = ACi(n.data.text),
    O = new Set(i),
    p = "",
    S = 0;
  for (let h of mf(g)) if (O.has(h.id)) (p += g.slice(S, h.index)), (S = h.index + h.match.length);
  if (((p += g.slice(S)), p.trim() === "")) return null;
  return {
    text: p,
    mode: "prompt",
    cursorOffset: ne(p, Math.min(l, p.length)).length,
    pastedContents: {},
    launchWarning: d,
  };
}
async function k(e, r) {
  let n = _(e, w),
    l = r === null ? "" : D(r);
  if (Buffer.byteLength(l) > x)
    t("[bg] prompt stash too large to persist; kept in memory only", { level: "warn" }), (l = "");
  try {
    let i = await P(n, { force: !0 }).then(
      () => !0,
      (d) => (Rf(d), !1),
    );
    if (l === "" && i) return;
    await lPt(n, l);
  } catch (i) {
    if (!q(i)) Rf(i);
  }
}
async function R(e) {
  let r = await kp(_(e, w), x);
  if (!r) return null;
  let n = E(r);
  if (n === null)
    t("[bg] persisted prompt stash unreadable or empty", { level: "warn" }),
      m("bg_prompt_stash_restore", "unreadable_or_empty");
  return n;
}
class CCi {
  #t;
  #e;
  #r = Promise.resolve();
  #s = !1;
  #o;
  constructor(e) {
    (this.#t = e), (this.#e = b(e.getState().stash)), (this.#o = e.subscribe(this.#n));
  }
  #n = () => {
    let e = b(this.#t.getState().stash);
    if (e === this.#e) return;
    this.#e = e;
    let r = s.CLAUDE_JOB_DIR;
    if (!r) return;
    this.#r = this.#r.then(() => k(r, e));
  };
  async restore() {
    let e = s.CLAUDE_JOB_DIR;
    if (this.#s || !e) return !1;
    this.#s = !0;
    let r = await R(e);
    if (r === null) return !1;
    if (this.#t.getState().stash !== null) return (a("bg_prompt_stash_restore", "slot_taken"), !1);
    return (
      (this.#e = r), this.#t.setState((n) => ({ ...n, stash: r })), c("bg_prompt_stash_restore"), !0
    );
  }
  flush() {
    return this.#r;
  }
  dispose() {
    this.#o();
  }
}
function b(e) {
  return e?.cameBack === !0 ? null : e;
}
export { ACi, lPt, CCi };
