// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { o, x, j, I, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import { eP } from "/$bunfs/root/chunk-km97xqf9.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { rFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { readdir as F, realpath as h, stat as z } from "fs/promises";
import { posix as S } from "path";
var M = "/dev/shm/rclone-vfscache/vfsMeta",
  k = 65536,
  L = 26214400,
  N = 6000,
  W = 2000,
  v = 40000,
  C = ["grew", "shrank", "gone"],
  D = f(() =>
    Ne({
      inProjectFolder: x(!0).optional(),
      names: I(
        o()
          .min(1)
          .max(1024)
          .refine((t) => !t.includes("\x00") && S.join("/", t) === `/${t}`),
      )
        .min(1)
        .max(50),
    }),
  ),
  tt = f(() => u({ status: j(["none_waiting", "stored", "still_waiting", "no_records"]) }));
async function nt(t) {
  let [{ getServedSession: n }, { sourcesTurningTelemetryOff: e }] = await Promise.all([
    import("/$bunfs/root/chunk-9dr242vp.js"),
    import("/$bunfs/root/chunk-h0g5cz85.js"),
  ]);
  return n(t) !== void 0 && e().length === 0;
}
async function et(t, n, e, s = M) {
  let { names: c, inProjectFolder: a } = D().parse(t),
    [d, l] = a ? ["_project-files", ""] : ["_outputs", "outputs"],
    m = (
      await Promise.all(
        (
          await F(s).catch(() => [])
        )
          .filter((r) => r.endsWith(d))
          .map((r) => h(S.join(s, r, l)).catch(() => [])),
      )
    ).flat();
  if (m.length === 0) return { summary: "no_records", output: { status: "no_records" } };
  let p = await T(c, m, !a);
  if (p.length === 0) return { summary: "none_waiting", output: { status: "none_waiting" } };
  if (a) return { summary: "still_waiting", output: { status: "still_waiting" } };
  let { MOST_FSYNCS_NOT_ENDED: A, settleOnMount: E } = await import(
      "/$bunfs/root/chunk-m3yqgqjx.js"
    ),
    _ = AbortSignal.any([n, AbortSignal.timeout(N)]),
    g = await h(eP).catch(() => {
      return;
    }),
    { filesBeingWritten: P } = await import("/$bunfs/root/chunk-swebxeq0.js"),
    R =
      g === void 0
        ? void 0
        : await P(
            p.map((r) => `${g}/${r}`),
            _,
          ),
    y = p.filter((r) => R?.has(`${g}/${r}`) === !1),
    O = y.map((r) => `${g}/${r}`);
  await Promise.all(
    Array.from({ length: Math.max(1, A - 1) }, async () => {
      for (let r = y.shift(); r !== void 0 && !_.aborted; r = y.shift())
        await E(`${g}/${r}`, L, AbortSignal.any([_, AbortSignal.timeout(W)]));
    }),
  );
  let w = (await T(c, m, !0)).length === 0 ? "stored" : "still_waiting";
  if (w === "stored" && O.length > 0) G(O, e);
  return { summary: w, output: { status: w } };
}
async function b(t) {
  let n = [];
  for (let e of t)
    n.push(
      await z(e).then(
        ({ size: s }) => s,
        () => {
          return;
        },
      ),
    );
  return n;
}
async function G(t, n) {
  try {
    if (await n()) {
      let e = await b(t);
      setTimeout(B, v, t, e, n).unref();
    }
  } catch (e) {
    i(H(e));
  }
}
function U(t, n) {
  if (n === void 0) return "gone";
  if (n === t) return;
  return n > t ? "grew" : "shrank";
}
async function B(t, n, e) {
  try {
    if (!(await e())) return;
    let s = await b(t),
      c = n.flatMap((m, p) => (m === void 0 ? [] : [U(m, s[p])]));
    if (c.length === 0) return;
    let { logFeatureOk: a, logFeatureSad: d } = await import("/$bunfs/root/chunk-hc4xe4bz.js"),
      l = C.find((m) => c.includes(m));
    if (l === void 0) a("stored_outputs_looked_again");
    else d("stored_outputs_looked_again", l);
  } catch (s) {
    i(H(s));
  }
}
async function T(t, n, e) {
  let { readValidatedFileWithin: s } = await import("/$bunfs/root/chunk-sskgbbxf.js"),
    c = [];
  for (let a of t)
    for (let d of n) {
      let l = await s(S.join(d, a), k);
      if (
        "buf" in l
          ? !l.buf.includes('"Dirty": false')
          : l.refusal !== "not_regular" || (e && rFr(a))
      ) {
        c.push(a);
        break;
      }
    }
  return c;
}
export { nt as daemonMayLogForSession, et as storeOutputsHere, D as storeOutputsInput };
