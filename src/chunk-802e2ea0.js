// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { fxr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { uEa, Yy, fEa } from "/$bunfs/root/chunk-b61y9gkf.js";
import { T9e, rve } from "/$bunfs/root/chunk-tz6y0ezq.js";
import { Mo } from "/$bunfs/root/chunk-n6wq2tta.js";
async function pIi() {
  if (Yy() && fEa()) await ue(Promise.resolve(lt().headlessConnectorsAtStart), rve());
}
async function zws(o, r) {
  if (o.startsWith("claude_ai_")) return pIi();
  let e = Date.now() + Math.min(rve(), T9e());
  try {
    while (
      Yy() &&
      ye() &&
      Date.now() < e &&
      fxr(
        Mo(qe(o, ":")),
        r().filter((t) => !uEa(t.config)),
      )
    )
      await G(50);
  } catch {}
}
function Rfl(o, r, e) {
  if (o === null || !/^\/(claude_ai_|[\w-]+:)/.test(o)) return null;
  try {
    return r() ? zws(o.slice(1), e) : null;
  } catch {
    return zws(o.slice(1), e);
  }
}
export { pIi, zws, Rfl };
