// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { T, u } from "/$bunfs/root/chunk-43ad939j.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Pd } from "/$bunfs/root/chunk-02075ryk.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { $de } from "/$bunfs/root/chunk-zwb7rzez.js";
import { uv, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ij } from "/$bunfs/root/chunk-nmxv13n0.js";
import { m4 } from "/$bunfs/root/chunk-brp3xhtz.js";
import { qpr } from "/$bunfs/root/chunk-xwv92c1c.js";
import { VB } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe, OXe } from "/$bunfs/root/chunk-r55fmbq0.js";
import b from "path";
var I = 4,
  C = 15000,
  k = 200,
  M = (e) => `${VB}: ${Ei(e, k, !0)} was not shown. ${xe} it if you still need it.`,
  P = (e) =>
    `${VB}: ${Ei(e, k, !0)} was not shown: its permission check did not pass. ${xe} it if you still need it.`,
  E = `${VB}: no pictures were shown, because the command is still running in the background. ${xe} them when it has finished.`,
  U = `${VB}: no pictures were shown, because the list was too long. ${xe} the ones you need.`,
  v = f(() =>
    u({
      file: u({
        dimensions: u({
          originalWidth: T().optional(),
          originalHeight: T().optional(),
          displayWidth: T().optional(),
          displayHeight: T().optional(),
        }),
      }),
    }),
  );
function S(e) {
  return b.isAbsolute(e) && OXe.has(b.extname(e).slice(1).toLowerCase());
}
async function N(e, o, s, p, a, n, l) {
  let m = tn(s.options.tools, xe);
  if (m === void 0 || !S(e)) return [];
  let {
    result: d,
    attachments: h,
    checkFailed: t,
  } = await qpr({
    tool: m,
    input: { file_path: e },
    id: `${s.toolUseId}_view_${o}`,
    toolUseContext: s,
    recordsRefusal: !0,
    canUseTool: l,
  });
  if ((p.push(...h), t)) a.add(e);
  let r = d?.message.content,
    g = Array.isArray(r) ? r.find((A) => A.type === "tool_result") : void 0;
  if (
    g?.is_error === !0 ||
    !Array.isArray(g?.content) ||
    !g.content.every((A) => A.type === "image")
  )
    return [];
  let w = v().safeParse(d?.toolUseResult),
    _ = w.success && $de(w.data.file.dimensions);
  if (_) n[o] = _;
  return g.content;
}
async function R(e, o, s, p) {
  let a = [],
    n = new Set(),
    l = [],
    m = e.slice(0, o),
    d = m.map(() => []),
    h;
  try {
    let t = Pd(s.abortController);
    (h = setTimeout((r) => r.abort(), C, t)),
      (d = await Promise.all(
        m.map((r, g) =>
          N(r, g, { ...s, abortController: t }, a, n, l, p).catch((w) => (i(H(w)), [])),
        ),
      ));
  } catch (t) {
    i(H(t));
  } finally {
    clearTimeout(h);
  }
  return {
    viewedImages: {
      blocks: d.flat(),
      notes: [
        ...m.filter((t, r) => d[r]?.length === 0).map((t) => (n.has(t) ? P(t) : M(t))),
        ...(e.length > o
          ? [`${VB}: only the first ${o} were looked at. ${xe} the others if you still need them.`]
          : []),
      ],
    },
    shown: m.filter((t, r) => d[r]?.length !== 0),
    newMessages: [...a, ...l.filter(Boolean).map((t) => Be({ content: t, isMeta: !0 }))],
  };
}
function y(e, o, s) {
  c("bash_view_images", {
    asked_count: e === m4 ? 0 : e.length,
    shown_count: o,
    wait_ms: Math.round(s),
  });
}
function Khs(e, { checksFirst: o = !1 } = {}) {
  let s = Promise.resolve();
  return async (p, a, n, l, m, d) => {
    if (d !== void 0) return d;
    let h = Y(n).shouldAvoidPermissionPrompts === !0;
    if (e === void 0 || o || !h || ij()) {
      let t = s
        .then(() => uv(p, a, { ...n, permissionRound: void 0 }, l, m))
        .finally(() => n.session.outsideReadPrompt.closeFor(m));
      s = Promise.allSettled([t]);
      let r = await t;
      if (r.behavior !== "allow" || e === void 0) return r;
    }
    return e(
      p,
      a,
      h
        ? n
        : { ...n, permissionLayers: [...(n.permissionLayers ?? []), { kind: "avoid_prompts" }] },
      l,
      m,
    );
  };
}
async function Yjd({ named: e, output: o, toolUseContext: s, canUseTool: p }) {
  let a = { shown: [], newMessages: [] };
  if (o.backgroundTaskId !== void 0)
    return (y(e, 0, 0), { ...a, viewedImages: { blocks: [], notes: [E] } });
  if (o.interrupted === !0 || o.timedOutAfterMs !== void 0 || s.abortController.signal.aborted)
    return (y(e, 0, 0), a);
  if (e === m4) return (y(e, 0, 0), { ...a, viewedImages: { blocks: [], notes: [U] } });
  let n = performance.now(),
    l = await R(
      e,
      o.isImage === !0 ? I - 1 : I,
      { ...s, requestDialog: void 0, preserveToolUseResults: !0 },
      Khs(p),
    );
  return (y(e, l.viewedImages.blocks.length, performance.now() - n), l);
}
export { Khs, Yjd };
