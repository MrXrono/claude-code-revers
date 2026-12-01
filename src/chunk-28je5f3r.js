// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zpn } from "/$bunfs/root/chunk-4b56fdr2.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var r = 2000,
  i = /^(?:GH_|GITHUB_|XDG_|DBUS_|PATH|HOME$|APPDATA$)/i;
class a {
  #t;
  async read(n) {
    let o = y(Object.entries(process.env).filter(([t]) => i.test(t))),
      e = this.#t;
    if (e?.env === o && (e.settledAt === void 0 || n.monotonicNow() - e.settledAt <= r)) {
      let t = await e.status.catch(() => {
        return;
      });
      if (t?.status === "authenticated" || t?.status === "not_authenticated") return t;
    }
    let s = { env: o, status: zpn({ allowNetworkFallbackForOldGh: !1 }), settledAt: void 0 };
    this.#t = s;
    try {
      return await s.status;
    } finally {
      s.settledAt = n.monotonicNow();
    }
  }
}
var Opr = new W(() => new a());
export { Opr };
