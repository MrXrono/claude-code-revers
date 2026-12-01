// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Tf, M, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var t = 1,
  m = 65536,
  r = f(() => Tf().min(0).default(0)),
  p = f(() => u({ version: Tf() })),
  n = f(() =>
    u({
      version: x(t),
      generation: Tf().min(1),
      appliedBeforeFirstAsk: M(),
      outcome: j(["applied", "partial"]),
      filesApplied: r(),
      filesRefused: r(),
      settingsWritten: M().default(!1),
      replacedForeign: r(),
      writtenAtMs: Tf().min(0),
    }),
  );
function OUi(o) {
  let e = n().safeParse({ ...o, version: t });
  if (!e.success) throw Error("home ready row is off-schema");
  return Buffer.from(y(e.data));
}
function Ukr(o) {
  if (o.length > m) return { ok: !1, reason: "oversize" };
  let e = tt(o.toString("utf8"), !1),
    s = p().safeParse(e);
  if (s.success && s.data.version !== t) return { ok: !1, reason: "unsupported_version" };
  let a = n().safeParse(e);
  if (!a.success) return { ok: !1, reason: "malformed" };
  let { version: l, ...i } = a.data;
  return { ok: !0, ready: i };
}
export { OUi, Ukr };
