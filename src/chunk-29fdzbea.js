// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tft, rle, fRt, adn } from "/$bunfs/root/chunk-4ja1j94k.js";
import { ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { fUe, dFn, Yf } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { XLe } from "/$bunfs/root/chunk-rm9w5gdk.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var l = /\s|\P{ASCII}/u,
  c = /^(?:[.~{\\]|\/[^\s/]*\/|\w+:\S)/,
  _ = /(?:^|[\s,])(?![A-Z\s,]|mcp__|$)/,
  d = new Set(["--allowedTools", "--allowed-tools", "--tools"]),
  T = new Set([...fUe, ...Object.keys(dFn), ...XLe]),
  p = /^!?(?:[A-Z]\w*|[^\W_]*_\w*)(?:\*|\(.*\))?$/s;
function f(e) {
  return l.test(e) && !c.test(e) && _.test(e.replace(/\(.*\)/s, ""));
}
function m(e) {
  let t = [],
    n = "",
    s = 0,
    r = !1;
  for (let o of e) {
    if (s === 0 && /[\s,]/.test(o)) {
      (r ||= o !== ","), t.push(n), (n = "");
      continue;
    }
    (s = Math.max(s + (o === "(" ? 1 : o === ")" ? -1 : 0), 0)), (n += o);
  }
  return { items: [...t, n].filter(Boolean), isSpaced: r, isUnclosed: s > 0 };
}
function i(e) {
  let t = e.replace(/^!/, "").replace(/\(.*/s, "");
  return T.has(t) || /^(?:mcp__|preset:)/.test(t);
}
function g(e) {
  let { items: t, isSpaced: n, isUnclosed: s } = m(e),
    r = Yf([e]);
  if ((s && r.length > 1 && r.some(i)) || t.some((o) => Yf([o]).slice(1).some(i))) return !0;
  return (
    !t.every(i) &&
    (f(e) ||
      (n && t.length > 1) ||
      (t.some(i) &&
        t.some((o) => !i(o) && !p.test(o) && (l.test(o) || c.test(o) || /[/?#]/.test(o)))))
  );
}
function O(e) {
  let t = e.slice(1);
  if (t.length === 0) return;
  let n = t.length > 1 && t.flatMap((s) => m(s).items).some((s) => !i(s) && !p.test(s));
  return e.findLast(g) ?? (n ? t.join(" ") : void 0);
}
function* u(e) {
  let t = adn(e);
  if (fRt(t) !== -1) return;
  for (let n = 0; n < t.length; n++) {
    let s = L(t, n),
      r = rle(t, n),
      o = t.slice(n + 1, r + 1).map((A) => A.trim()),
      a = d.has(s) ? O(o) : tft.has(s) ? o.slice(1).slice(-1).find(f) : void 0;
    if (a !== void 0)
      yield {
        option: s,
        problem: `"${Ot(ul(a), 40)}" was read as a value of ${s}, not as a prompt`,
        fix: `put a prompt before ${s} or after --`,
      };
    n = r;
  }
}
function LKt(e = process.argv.slice(2)) {
  let [t] = u(e);
  return t;
}
function nol(e = process.argv.slice(2)) {
  return [...u(e)].find(({ option: t }) => d.has(t));
}
export { LKt, nol };
