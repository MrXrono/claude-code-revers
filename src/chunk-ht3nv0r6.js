// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { rT } from "/$bunfs/root/chunk-2rwddpb1.js";
var l = f(() =>
    Fn({
      eval: T().refine(Number.isSafeInteger),
      status: o()
        .optional()
        .catch(void 0),
    }),
  ),
  m = f(() => Fn({ kind: x(rT), fields: l() }));
function C4t(n, r) {
  if (!pe()) return;
  let t = m().safeParse(r);
  if (t.success) return u(t.data.fields);
  let a = /^<event\b([^>]*)>(?:\n(\{[^\n]*\})\n<\/event(?: nonce="([A-Za-z0-9_-]+)")?>$)?/,
    [, e, d, c] = a.exec(n) ?? [];
  if (e === void 0 || !e.includes(` kind="${rT}"`)) return;
  let s = / eval="(\d+)"/.exec(e)?.[1];
  if (s !== void 0) return { evalId: Number(s), status: / status="([^"]*)"/.exec(e)?.[1] };
  if (d === void 0 || c !== / nonce="([A-Za-z0-9_-]+)"/.exec(e)?.[1]) return;
  let i = l().safeParse(tt(d, !1));
  return i.success ? u(i.data) : void 0;
}
function Zwl(n) {
  if (!pe()) return [];
  let r = /<event\b[^>]*>(?:\n\{[^\n]*\}\n<\/event(?: nonce="[A-Za-z0-9_-]+")?>)?/g,
    t = [];
  for (let [a] of n.matchAll(r)) {
    let e = C4t(a, void 0);
    if (e !== void 0) t.push(e);
  }
  return t;
}
function u(n) {
  return { evalId: n.eval, status: n.status };
}
export { C4t, Zwl };
