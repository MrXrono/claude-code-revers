// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { GBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ho, gI, jD } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { createHash as y } from "crypto";
import { constants as c } from "fs";
import { lstat as g, open as F, readdir as S, rm as w } from "fs/promises";
import { basename as m, join as f } from "path";
var E = 300000;
async function mBi(a, e, n = 384, s = !0) {
  let o = s ? await S(a.at).catch(() => []) : [];
  await Promise.all(
    o
      .filter((t) => jD(t, m(e)))
      .map(async (t) => {
        let l = f(a.at, t),
          d = await g(l).catch(() => {
            return;
          });
        if (d !== void 0 && d.mtimeMs < Date.now() - E) await w(l, { force: !0 }).catch(() => {});
      }),
  );
  let r = f(a.at, m(gI(e))),
    i = await F(r, c.O_WRONLY | c.O_CREAT | c.O_EXCL | Ho, 384).catch(async (t) => {
      throw (await a.release(), t);
    }),
    h = y("sha256"),
    p = 0,
    u = !1;
  return {
    async write(t) {
      h.update(t), (p += t.byteLength), await i.writeFile(t);
    },
    async finish() {
      if (n !== 384) await i.chmod(n);
      let { dev: t, ino: l } = await i.stat();
      return (
        await i.close(),
        (u = !0),
        {
          path: r,
          placeAt: f(a.at, m(e)),
          target: e,
          size: p,
          sha256: h.digest("hex"),
          identity: `${t}:${l}`,
          release: a.release,
        }
      );
    },
    async discard() {
      if (!u)
        await i.close().catch(() => {}),
          await w(r, { force: !0 }).catch(() => {}),
          await a.release();
    },
  };
}
async function ggn(a, e, n) {
  let s = await GBt(a).catch(() => null);
  if (s === null) return null;
  try {
    let o = await s.stat();
    if (!o.isFile() || o.size !== e) return null;
    let r = y("sha256");
    for await (let i of s.createReadStream({ autoClose: !1, end: e - 1, highWaterMark: 1048576 })) {
      if (n?.aborted) return null;
      r.update(i);
    }
    return r.digest("hex");
  } catch {
    return null;
  } finally {
    await s.close().catch(() => {});
  }
}
export { mBi, ggn };
