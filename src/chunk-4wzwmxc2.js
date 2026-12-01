// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { $h } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Gk } from "/$bunfs/root/chunk-n15jq2k2.js";
import { BRs } from "/$bunfs/root/chunk-9f9g705y.js";
import { rAl, jRs } from "/$bunfs/root/chunk-06t3r1y1.js";
import { Bge } from "/$bunfs/root/chunk-jt0q412w.js";
import { Readable as u } from "stream";
var d = 360000;
function tPo(e) {
  let t = Bge(e);
  return t?.carriesDownloads === !0 && BRs(t.serverId) && !$h() ? t.serverId : void 0;
}
var c = f(() => {
    let e = Gk();
    return e.record(e.string(), e.string());
  }),
  m = f(() => {
    let e = Gk();
    return e.union([
      e.object({ notFetched: e.string() }),
      e.object({ status: e.number().int(), headers: c(), read: e.string() }),
      e.object({ status: e.number().int(), headers: c(), body: e.string() }),
    ]);
  }),
  a = f(() => {
    let e = Gk();
    return e.object({ bytes: e.string(), done: e.boolean() });
  });
async function hTl(e, t, o) {
  let n = await e.connection(),
    r = m().parse(
      await n.request({ method: rAl, params: { ...t } }, m(), { signal: o, timeout: d }),
    );
  if ("notFetched" in r) return r;
  let { status: s, headers: i } = r;
  return {
    status: s,
    headers: i,
    body: "read" in r ? p(n, r.read, o) : u.from([Buffer.from(r.body)]),
  };
}
function p(e, t, o) {
  let n = !1,
    r = u.from(
      (async function* () {
        while (!n) {
          let { bytes: s, done: i } = a().parse(
            await e.request({ method: jRs, params: { id: t } }, a(), { signal: o, timeout: d }),
          );
          if (((n = i), s !== "")) yield Buffer.from(s, "base64");
        }
      })(),
      { objectMode: !1 },
    );
  return (
    r.once("close", () => {
      if (!n)
        (n = !0),
          e
            .request({ method: jRs, params: { id: t, close: !0 } }, a(), { timeout: d })
            .catch(() => {
              return;
            });
    }),
    r
  );
}
export { tPo, hTl };
