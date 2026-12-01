// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pL, kJ } from "/$bunfs/root/chunk-hgve582x.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { sa } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { Ln, x8r } from "/$bunfs/root/chunk-xdmk0evh.js";
function p() {
  i(Error("session.append: a compaction's rows are kept as made"));
}
function UVt(c, m, { owner: l, before: f, answerOrigin: u, signal: r, ...s } = { isHookable: !0 }) {
  let o;
  try {
    let t = pL(
      kJ({ ...s, keep: () => {}, rows: () => m }),
      c.filter((n) => !(x8r in n)),
      { fills: !0, answerOrigin: u },
    );
    if (!(t instanceof Promise)) return;
    (o = t.catch(p)), (o = r ? gn(o, r, Error).catch(() => {}) : o);
    let e = l ?? sa()?.conversation?.(s.agentId),
      a = (n = e?.rows()) => n?.findLast(Ln)?.uuid,
      [g, y] = [e?.cuts(), a(f)],
      d = Promise.withResolvers();
    return (
      e?.inOrder(() => d.promise),
      { stands: o.then(() => e?.cuts() === g && a() === y), [Symbol.dispose]: d.resolve }
    );
  } catch {
    return (p(), o && { stands: o.then(() => !0), [Symbol.dispose]: () => {} });
  }
}
export { UVt };
