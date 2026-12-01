// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { _Y } from "/$bunfs/root/chunk-pjr6yk99.js";
import { f7r } from "/$bunfs/root/chunk-jcvt2azr.js";
import { join as f } from "path";
var p = 5;
class R9e extends Error {
  constructor() {
    super("OAuth refresh lock contention: another process is holding the refresh lock");
    this.name = "OauthSlotLockContendedError";
  }
}
async function Okt(o, n) {
  if (K())
    throw (
      m("oauth_token_refresh", "oauth_slot_refresh_diskless"),
      Error("This hosted session (claude-code-server) cannot refresh an OAuth token")
    );
  let s = _Y();
  await re().mkdir(s);
  let i = f(s, o),
    a = !1,
    r,
    l = 0;
  while (!r) {
    l++;
    try {
      r = await tc(i, {
        lockfilePath: i,
        realpath: !1,
        stale: 60000,
        update: 5000,
        onCompromised: (e) => {
          (a = !0), t(`OAuth refresh lock ${o} compromised: ${e.message}`, { level: "error" });
        },
      });
    } catch (e) {
      if (b(e) === "ELOCKED") {
        if (l < p) {
          await G(1000 + Math.random() * 1000);
          continue;
        }
        throw new R9e();
      }
      throw e;
    }
  }
  let c = { isCompromised: () => a },
    h = f7r();
  try {
    return await n(c);
  } finally {
    try {
      try {
        await r();
      } catch (e) {
        t(`OAuth refresh lock ${o} release failed: ${d(e)}`, { level: "error" });
      }
    } finally {
      h();
    }
  }
}
export { R9e, Okt };
