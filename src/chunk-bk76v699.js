// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qu } from "/$bunfs/root/chunk-j1694q4f.js";
import { zt, AR, nLt, VE, gYt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Lq } from "/$bunfs/root/chunk-va1dhz3w.js";
import { randomUUID as c } from "crypto";
function y(t) {
  let o = gYt([...t]).findLast((e) => e.type !== "attachment" && !Qu(e));
  if (
    !(
      o?.type === "user" &&
      Array.isArray(o.message.content) &&
      o.message.content.some((e) => e.type === "tool_result")
    )
  )
    return "beside";
  return AR("PostToolUse") === "none" ? "system" : void 0;
}
function qil(t, o, s) {
  let e = y(o);
  return t.map(({ rowUuid: r, plugin: i, content: d, pluginRow: a, isRestored: m }) => {
    let n = m && e === "system" ? void 0 : e,
      l = zt(
        {
          type: "plugin_note",
          ...(i !== void 0 && { plugin: i }),
          rowUuid: r,
          content: [...d],
          ...(n !== void 0 && { sentAs: n }),
        },
        { now: s, uuid: () => (m ? c() : r) },
      );
    return a ? { ...l, pluginRow: a } : l;
  });
}
function pko(t, o, { tools: s, model: e }) {
  let r = gYt([...o]),
    i = r.findLast((n) => n.type === "assistant" && !Qu(n)),
    d = r.slice(
      Math.max(
        0,
        r.findIndex(
          (n) => n.type === "assistant" && i?.type === "assistant" && n.message.id === i.message.id,
        ),
      ),
    ),
    a = nLt(o),
    m = (n) => {
      let l = VE(n, s, e, { reminderFold: a }).findLast((p) => p.type !== "api_system");
      return (
        l?.type === "user" &&
        Array.isArray(l.message.content) &&
        l.message.content.at(-1)?.type === "tool_result"
      );
    };
  return !m([...d, ...t]) && m(d);
}
function Cpr(t) {
  let { agentId: o, notes: s } = t;
  if (s.isServed() || s.waiting().length === 0 || (o === void 0 && Lq(t.rows()))) return;
  let e = s
    .takenToHold()
    .map(({ rowUuid: r, plugin: i, content: d, pluginRow: a }) => ({
      ...zt({
        type: "plugin_note",
        ...(i !== void 0 && { plugin: i }),
        rowUuid: r,
        content: [],
        heldContent: [...d],
      }),
      ...(a && { pluginRow: a }),
    }));
  if (e.length > 0) (t.keepArrived ?? t.keep)(e);
}
export { qil, pko, Cpr };
