// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ys } from "/$bunfs/root/chunk-jcvt2azr.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Jp } from "/$bunfs/root/chunk-s0722ngg.js";
import { YP } from "/$bunfs/root/chunk-88t0xg7c.js";
import { EMr, L3t, TMr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { T2 } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { lce } from "/$bunfs/root/chunk-0n058epa.js";
var d = 3000;
function kvi(e = {}) {
  let r = e.firstFlagFetchWaitMs ?? d,
    o = !1,
    n;
  return {
    get ready() {
      return o;
    },
    whenReady: () =>
      (n ??= f(r).then(() => {
        (o = !0), c();
      })),
  };
}
async function f(e) {
  let r = performance.now();
  try {
    YP();
  } catch (a) {
    i(H(a));
  }
  let o = !1,
    [n, m, l, g] = await Promise.all([
      s("the plugin-hook registration pass", async () => {
        await L3t();
      }),
      s("the remote managed-settings load", T2),
      s("the policy-limits load", Jp),
      s("the first flag fetch", async () => {
        let { timedOut: a } = await lce({ initialize: ys, budgetMs: e });
        o = !a;
      }),
    ]);
  t(
    `[remote-tools] ready to judge calls after ${Math.round(performance.now() - r)}ms: waited ${n}ms for plugin hooks, ${m}ms for remote managed settings, ${l}ms for policy limits, ${g}ms for the first flag fetch (${o ? "landed" : "not heard in time"})`,
  );
}
async function s(e, r) {
  let o = performance.now();
  try {
    await r();
  } catch (n) {
    t(`[remote-tools] waiting for ${e} failed; serving goes on without it`, { level: "error" }),
      i(H(n));
  }
  return Math.round(performance.now() - o);
}
async function c() {
  try {
    let e = (await EMr()) ?? (await TMr());
    if (e !== void 0)
      t(
        `[remote-tools] plugin-delivered hooks are missing from the calls this machine serves, as from its own: ${e}`,
        { level: "error" },
      );
  } catch (e) {
    i(H(e));
  }
}
export { kvi };
