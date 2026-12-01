// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
async function Qse() {
  try {
    let s = t();
    if (s.length > 0) await Promise.race([Promise.allSettled(s), G(200)]), (s.length = 0);
    let [
        { settle1PEventLoggingBeforeExit: e, shutdown1PEventLogging: r },
        { shutdownDatadog: n },
        { shutdownErrorTracking: a },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-x6fa667r.js"),
        import("/$bunfs/root/chunk-nz3av9nf.js"),
        import("/$bunfs/root/chunk-cv73mcfc.js"),
      ]),
      i = e(),
      c = [r(), n(), a()];
    await Promise.race([Promise.all(c), G(500)]), await i;
  } catch {}
}
class o {
  tasks = [];
}
var u = new W(() => new o());
function t() {
  return nr(u).tasks;
}
function Cqo(s) {
  t().push(s.catch(() => {}));
}
export { Qse, Cqo };
