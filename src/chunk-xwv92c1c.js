// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { kre, uv, OI, yG, il } from "/$bunfs/root/chunk-80fdvzwc.js";
async function qpr({
  tool: r,
  input: a,
  id: t,
  toolUseContext: s,
  canUseTool: i = uv,
  recordsRefusal: g = !1,
  synthesizedBy: l,
}) {
  let T = structuredClone(a),
    d = { type: "tool_use", id: t, name: r.name, input: a, caller: { type: "direct" } },
    m,
    c = !1,
    p = [];
  for await (let u of yG(
    d,
    il({ content: "", isVirtual: !0 }),
    l === void 0
      ? i
      : (e, o, n, y, f, ...h) =>
          i(e, o, f === t && Lt(o, T) ? { ...n, synthesizedBy: l } : n, y, f, ...h),
    {
      ...s,
      innerCall: !0,
      options: {
        ...s.options,
        tools: s.options.tools.map((e) =>
          e.name === r.name ? { ...e, maxResultSizeChars: 1 / 0 } : e,
        ),
      },
      onPermissionDenial: (e, o, n) => {
        if (o !== t || s.abortController.signal.aborted) return;
        if (((c = !0), g)) s.onPermissionDenial?.(e, o, n);
      },
      localDenialTracking: kre(),
    },
    () => new Date().toISOString(),
  )) {
    if (OI(u)) continue;
    let { message: e } = u;
    if (e.type === "attachment") {
      if (e.attachment.type !== "hook_deferred_tool") p.push(e);
    } else if (
      e.type === "user" &&
      Array.isArray(e.message.content) &&
      e.message.content.some((o) => o.type === "tool_result" && o.tool_use_id === t)
    )
      m = e;
  }
  return { result: m, attachments: p, checkFailed: c };
}
export { qpr };
