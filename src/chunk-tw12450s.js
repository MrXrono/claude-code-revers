// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I, Te } from "/$bunfs/root/chunk-43ad939j.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { boo } from "/$bunfs/root/chunk-53atcq13.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Zm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { PSl } from "/$bunfs/root/chunk-np1fe358.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { dirname as R, join as P } from "path";
var lTs = 3,
  MFi = "Yes, draft the request",
  DFi = "Not now",
  LFi = "Don\u2019t ask again",
  HFi = "confirm",
  NFi = "Adding the request to your prompt\u2026",
  FFi = "Runs can act without asking you and draw down usage, then any usage credits.";
function $Fi(e) {
  return `You\u2019ve run /${e} on ${3} recent days. Have Claude run it on a schedule?`;
}
function UFi(e) {
  return `/schedule run /${e} in this repo`;
}
var Gmt = new W(() => Br({ status: "none" }));
function Lle(e) {
  Gmt.of(e).setState(() => ({ status: "resolved" }));
}
var S = "repeat-command-days",
  p = "repeat-command-mark",
  l = "repeat-command-never",
  x = 14,
  N = 64,
  T = 86400000,
  F = f(() => Te(o(), I(o().regex(/^\d{4}-\d{2}-\d{2}$/))));
function E(e) {
  return ae() ? e : void 0;
}
function w(e) {
  let r = La();
  if (r === null) throw Error("no config directory");
  return P(r, "state", `${e}.json`);
}
async function s(e, r) {
  try {
    return await r();
  } catch (a) {
    return (t(`repeat-command state: ${d(a)}`, { level: "warn" }), e);
  }
}
async function u(e, r) {
  let a = E(r);
  if (a) {
    let n = await a.readText([ut.state(e)]);
    if (!n.ok) throw Error("read failed");
    let i = n.value.items[0];
    return i.found ? i.value : void 0;
  }
  try {
    return await Xn().read(w(e));
  } catch (n) {
    if (q(n)) return;
    throw n;
  }
}
async function A(e, r, a) {
  let n = E(a);
  if (n) {
    if (!(await n.write(ut.state(e), r, { mode: 384 })).ok) throw Error("write failed");
    return;
  }
  let i = w(e);
  await Xn().mkdir(R(i), 448), await Xn().atomicWrite(i, r, 384);
}
async function g(e, r) {
  let a = E(r);
  if (a) {
    if (!(await a.delete(ut.state(e))).ok) throw Error("delete failed");
    return;
  }
  try {
    await Xn().delete(w(e));
  } catch (n) {
    if (!q(n)) throw n;
  }
}
function vSl(e) {
  return s(!0, async () => (await u(p, e)) !== void 0);
}
function ESl(e) {
  return s(!0, async () => (await u(l, e)) !== void 0);
}
function BFi(e) {
  return s(void 0, () => A(l, "", e));
}
function TSl(e) {
  return s(
    !0,
    async () =>
      (await u(p, e)) !== void 0 || (await u(S, e)) !== void 0 || (await u(l, e)) !== void 0,
  );
}
async function ASl(e) {
  let r = y({ day: boo() }),
    a = E(e),
    n = await s(!1, async () => {
      if (a)
        return (await a.write(ut.state(p), r, { mode: 384, precondition: { type: "ifAbsent" } }))
          .ok;
      let i = w(p);
      return (await Xn().mkdir(R(i), 448), await Xn().writeExclusive(i, r, 384), !0);
    });
  return (await dTs(e), n);
}
function k(e) {
  try {
    let r = F().safeParse(te(e ?? "{}"));
    return r.success ? r.data : {};
  } catch {
    return {};
  }
}
function CSl(e, r, a) {
  return s(0, async () => {
    let n = boo(),
      i = new Date(Date.parse(n) - (x - 1) * T).toISOString().slice(0, 10),
      m = Qe(`${e}\x00${r}`),
      c = new Map(),
      h = k(await u(S, a));
    for (let [v, M] of Object.entries(h)) {
      let _ = M.filter((D) => D >= i && D <= n);
      if (_.length > 0) c.set(v, _);
    }
    let O = C([...(c.get(m) ?? []), n]).slice(-lTs);
    return (
      c.delete(m), c.set(m, O), await A(S, y(Object.fromEntries([...c].slice(-N))), a), O.length
    );
  });
}
function dTs(e) {
  return s(void 0, () => g(S, e));
}
async function jFi(e) {
  await dTs(e), await s(void 0, () => g(p, e));
}
async function cTs(e) {
  await jFi(e), await s(void 0, () => g(l, e));
}
function kbr(e) {
  return s(void 0, async () => {
    if ((Zm() || PSl()) && !K()) await cTs(e);
  });
}
export {
  lTs,
  MFi,
  DFi,
  LFi,
  HFi,
  NFi,
  FFi,
  $Fi,
  UFi,
  Gmt,
  Lle,
  vSl,
  ESl,
  BFi,
  TSl,
  ASl,
  CSl,
  dTs,
  jFi,
  cTs,
  kbr,
};
