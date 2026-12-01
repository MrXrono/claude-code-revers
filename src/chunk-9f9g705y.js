// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { mst } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { Gk } from "/$bunfs/root/chunk-n15jq2k2.js";
import { oAl, cGi } from "/$bunfs/root/chunk-06t3r1y1.js";
import { Bge } from "/$bunfs/root/chunk-jt0q412w.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { randomUUID as w } from "crypto";
var aGi = "anthropic/connectorFiles",
  v = 1080000,
  A = 5000,
  S = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
function awe(e) {
  let r = Bge(e);
  return r?.carriesFiles === "bytes" && BRs(r.serverId) ? r.serverId : void 0;
}
function BRs(e) {
  return typeof e === "string" && S.test(e);
}
function lGi(e) {
  let r = e.serverInfo?.name;
  return r && BRs(e.name) && e.name === Bge(e)?.serverId
    ? { name: r, id: e.name.slice(0, 8) }
    : void 0;
}
function lyn(e) {
  let r = lGi(e);
  return r ? `${r.name} (${r.id})` : e.name;
}
function QTr(e) {
  return mst(e) || awe(e) !== void 0;
}
var l = f(() => {
    let e = Gk();
    return e.union([
      e.object({ notSent: e.string() }),
      e.object({
        status: e.number().int(),
        headers: e.record(e.string(), e.string()),
        body: e.string(),
        handedOver: e.boolean(),
      }),
    ]);
  }),
  g = f(() => {
    let e = Gk();
    return e.object({ stop: e.literal(!0).optional() });
  });
async function nAl(e, { parts: r, ...o }, b) {
  let i = w(),
    d = new AbortController(),
    t = { signal: AbortSignal.any([b, d.signal]), timeout: v },
    p = e.request({ method: oAl, params: { transfer: i, ...o } }, l(), t).then((n) => l().parse(n)),
    u = p.then(
      () => ({ stop: !0 }),
      () => ({ stop: !0 }),
    );
  try {
    let n = 0;
    for await (let y of r()) {
      let s = new AbortController(),
        c = () => s.abort();
      t.signal.addEventListener("abort", c, { once: !0 });
      try {
        t.signal.throwIfAborted();
        let m = e
          .request(
            { method: cGi, params: { transfer: i, index: n, bytes: y.toString("base64") } },
            g(),
            { ...t, signal: s.signal },
          )
          .then((a) => g().parse(a));
        m.catch(() => {});
        let { stop: C } = await Promise.race([m, u]).catch(async (a) => {
          let h = G(A, t.signal);
          if ((await Promise.race([u, h])) === void 0) throw a;
          return { stop: !0 };
        });
        if (C) {
          s.abort();
          break;
        }
      } finally {
        t.signal.removeEventListener("abort", c);
      }
      n++;
    }
  } catch (n) {
    throw (d.abort(), n);
  }
  return p;
}
function dGi(e) {
  let r = Oe(e) ? e._meta : void 0,
    o = Oe(r) ? r[aGi] : void 0;
  return Oe(o) ? o.inputRequired : void 0;
}
export { aGi, awe, BRs, lGi, lyn, QTr, nAl, dGi };
