// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po, fX } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { SBs, wBs, K5 } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHash as D } from "crypto";
import { mkdir as h, readdir as w, rm as z, unlink as P } from "fs/promises";
import { join as p } from "path";
var l = 86400000,
  d = 8388608;
function c(t) {
  return D("sha256").update(t).digest("hex").slice(0, 8);
}
function a(t) {
  return p(K5(), `.draft-${c(t)}`);
}
function m(t) {
  return y({ ...t, ...!1, ts: Date.now() });
}
async function Fkr(t, r, e) {
  await SAs(t, r, e);
}
async function SAs(t, r, e) {
  if (ae() && e)
    return (
      (
        await e
          .write(ut.jobDraft(c(t)), m(r), {
            publishDiscipline: "atomic",
            mode: 438 & ~process.umask(),
          })
          .catch(() => {
            return;
          })
      )?.ok === !0
    );
  try {
    return (await h(K5(), { recursive: !0 }), await Po(a(t), m(r)), !0);
  } catch {
    return !1;
  }
}
function kUi(t, r) {
  try {
    fX(a(t), m(r));
  } catch {}
}
async function obl(t, r) {
  if (r) {
    await r.delete(ut.jobDraft(c(t))).catch(() => {});
    return;
  }
  await P(a(t)).catch(() => {});
}
var S = f(() => u({ q: o(), collapsed: I(o()).optional(), ts: T() }));
async function rbl(t, r) {
  let e = r ? await k(r, t) : await kp(a(t), d);
  if (e === null) return;
  let n;
  try {
    n = S().safeParse(te(e));
  } catch {
    return;
  }
  if (!n.success) return;
  let { q: i, collapsed: s, ts: g } = n.data;
  if (Date.now() - g > l) return;
  return { q: i, collapsed: s ?? [] };
}
async function k(t, r) {
  return wBs(t, ut.jobDraft(c(r)), { cap: d, screens: x(), screenKey: a(r) });
}
function x() {
  return SBs.of(F().host).drafts;
}
async function $kr() {
  return ps("job_sweep_drafts", async () => {
    let t;
    try {
      t = await w(K5());
    } catch {
      return;
    }
    let r = Date.now();
    await Promise.all(
      t
        .filter((e) => e.startsWith(".draft-"))
        .map(async (e) => {
          let n = p(K5(), e),
            i = await kp(n, d);
          if (i !== null)
            try {
              let s = S().safeParse(te(i));
              if (s.success && r - s.data.ts <= l) return;
            } catch {}
          await z(n, { recursive: !0, force: !0 }).catch(() => {});
        }),
    );
  });
}
export { Fkr, SAs, kUi, obl, rbl, $kr };
