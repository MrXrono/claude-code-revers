// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { o, ce, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { hwo, Sms, ywo } from "/$bunfs/root/chunk-9xcnqht1.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { zqe } from "/$bunfs/root/chunk-w8me1z0h.js";
import { d5 } from "/$bunfs/root/chunk-t446q6w4.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { stat as C } from "fs/promises";
import { basename as w, dirname as D, normalize as y } from "path";
function h(e) {
  return pt([e, I(e)])
    .optional()
    .transform((n) => (n === void 0 ? [] : Array.isArray(n) ? n : [n]));
}
var p = f(() => {
  let e = qn(zqe, (n) => h(n.schema()));
  return u({ $schema: o().optional(), [ywo]: ce().optional(), ...e });
});
function Ucs() {
  return p().parse({});
}
async function Qzt(e, n) {
  let i;
  if (ae() && n !== void 0 && e === d5()) {
    let r = await x(n, e);
    if (!r.ok) return r.result;
    i = r.raw;
  } else
    try {
      let r = await C(e).catch((m) => (b(m) === "ENOENT" ? null : Promise.reject(m)));
      if (r && (!r.isFile() || r.size > hwo))
        return { ok: !1, error: `${e} is not a regular file (or exceeds 1MiB)` };
      i = await Xn().read(e);
    } catch (r) {
      if (b(r) === "ENOENT") return { ok: !0, config: Ucs(), unknownKeys: [] };
      return { ok: !1, error: `failed to read ${e}: ${d(r)}` };
    }
  let s = tt(i, !1);
  if (s === null) return { ok: !1, error: `failed to parse ${e} as JSON` };
  let c = p().safeParse(s);
  if (!c.success) return { ok: !1, error: `config validation failed: ${c.error.message}` };
  let a = new Set(Object.keys(p().shape)),
    l = typeof s === "object" && s !== null ? Object.keys(s).filter((r) => !a.has(r)) : [];
  return { ok: !0, config: c.data, unknownKeys: l };
}
async function x(e, n) {
  let i = await Sms(e);
  switch (i.kind) {
    case "text":
      return { ok: !0, raw: i.text };
    case "absent":
      return { ok: !1, result: { ok: !0, config: Ucs(), unknownKeys: [] } };
    case "refused":
      return { ok: !1, result: { ok: !1, error: `${n} is not a regular file (or exceeds 1MiB)` } };
    case "failed":
      return { ok: !1, result: { ok: !1, error: `failed to read ${n}: ${i.error.code}` } };
    case "threw":
      return { ok: !1, result: { ok: !1, error: `failed to read ${n}: ${d(i.error)}` } };
  }
}
function Bcs(e, n) {
  let i = D(e),
    s = y(i),
    c = w(e),
    a = PL.watch(i, {
      persistent: !0,
      ignoreInitial: !0,
      depth: 0,
      usePolling: E() === "macos",
      interval: 100,
      ignored: (l) => {
        let r = y(l);
        return r !== s && w(r) !== c;
      },
      awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 100 },
      atomic: !0,
      ignorePermissionErrors: !0,
    });
  return (
    a.on("add", n),
    a.on("change", n),
    a.on("unlink", n),
    a.on("error", (l) => t(`[daemon-config] watcher error: ${d(l)}`, { level: "warn" })),
    () => void a.close().catch(() => {})
  );
}
function fXa(e, n) {
  let i = { stop: [], start: [], restart: [] };
  for (let s of uc(zqe)) {
    let c = e[s] ?? [],
      a = n[s] ?? [],
      l = Math.max(c.length, a.length);
    for (let r = 0; r < l; r++) {
      let m = `${s}:${r}`,
        g = c[r],
        k = a[r];
      if (g !== void 0 && k === void 0) i.stop.push({ id: m, kind: s, previousConfig: g });
      else if (g === void 0 && k !== void 0) i.start.push({ id: m, kind: s, config: k });
      else if (!Lt(g, k)) i.restart.push({ id: m, kind: s, config: k, previousConfig: g });
    }
  }
  return i;
}
export { Ucs, Qzt, Bcs, fXa };
