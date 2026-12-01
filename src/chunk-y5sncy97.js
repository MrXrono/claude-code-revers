// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Eb, GW, Kz } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { createWriteStream as L } from "fs";
import { rename as f, stat as I, unlink as l } from "fs/promises";
var d = 10485760,
  T = new RegExp(`[${Eb}]`, "gu");
function Hyi(t) {
  let e = Ys(t).trimEnd();
  return e.includes(`
`)
    ? GW(y(e))
    : e.replace(T, Kz);
}
async function ocs(t) {
  let e = process.stdout.isTTY,
    n = await I(t)
      .then((c) => c.size)
      .catch(() => 0);
  if (n > d) await w(t), (n = 0);
  let r = p(t),
    i = null,
    o = null,
    a = !1;
  return {
    write(c, S) {
      let s = `[${new Date().toISOString()}] [${c}] ${Hyi(S)}
`;
      if (e) process.stdout.write(s);
      if (a) return;
      if (((n += Buffer.byteLength(s)), o)) o.push(s);
      else r.write(s);
      if (n > d && !i) {
        let E = r,
          u = [];
        (o = u),
          (i = (async () => {
            try {
              await g(E), await w(t), (r = p(t)), (n = 0);
              for (let m of u) (n += Buffer.byteLength(m)), r.write(m);
            } catch {
            } finally {
              (o = null), (i = null);
            }
          })());
      }
    },
    async close() {
      (a = !0), await i, await g(r);
    },
  };
}
function p(t) {
  let e = L(t, { flags: "a" });
  return (e.on("error", () => {}), e);
}
function g(t) {
  return new Promise((e) => {
    if (t.closed) {
      e();
      return;
    }
    t.once("close", () => e()), t.end();
  });
}
async function w(t) {
  let e = `${t}.1`;
  try {
    await f(t, e);
  } catch (n) {
    if (q(n)) return;
    await l(e).catch(() => {}), await f(t, e).catch(() => l(t).catch(() => {}));
  }
}
export { Hyi, ocs };
