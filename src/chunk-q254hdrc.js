// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { YT, Qp } from "/$bunfs/root/chunk-1qref4py.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { randomBytes as g, timingSafeEqual as h } from "crypto";
import { unlinkSync as S } from "fs";
import { mkdir as w, open as R, readdir as b, unlink as m } from "fs/promises";
import { homedir as P } from "os";
import { dirname as v, join as p } from "path";
var z = /^([1-9][0-9]{0,9})\.([0-9a-f]{64})$/,
  c = 4096,
  j = f(() =>
    u({ version: x(1), pid: T().int().positive(), procStart: o().min(1), nonceSha256: o() }),
  );
function l() {
  return p(P(), ".claude", "state", "unattended-serving-runs");
}
function a(n) {
  return p(l(), `${n}.json`);
}
async function bzd() {
  try {
    let n = await YT();
    if (n === void 0) return;
    let e = g(32).toString("hex"),
      r = a(process.pid);
    return (
      await w(v(r), { recursive: !0, mode: 448 }),
      await Po(
        r,
        `${y({ version: 1, pid: process.pid, procStart: n, nonceSha256: Qe(e) })}
`,
        384,
      ),
      await k(),
      process.once("exit", () => {
        try {
          S(r);
        } catch {}
      }),
      {
        token: `${process.pid}.${e}`,
        remove: async () => {
          try {
            await m(r);
          } catch {}
        },
      }
    );
  } catch (n) {
    t(`unattended run grant: not recorded (${d(n)})`, { level: "warn" });
    return;
  }
}
async function n$i(n) {
  try {
    let e = n === void 0 ? null : z.exec(n);
    if (!e) return !1;
    let r = Number(e[1]),
      i = await A(a(r));
    if (i === void 0 || i.pid !== r || !B(i.nonceSha256, Qe(L(e, 2))) || !Oc(r)) return !1;
    return (await Qp(r, { skipCache: !0 })) === i.procStart;
  } catch {
    return !1;
  }
}
async function A(n) {
  let e;
  try {
    e = await R(n, "r");
    let r = Buffer.alloc(c + 1),
      { bytesRead: i } = await e.read(r, 0, r.length, 0);
    if (i > c) return;
    let s = j().safeParse(te(r.subarray(0, i).toString("utf8")));
    return s.success ? s.data : void 0;
  } catch {
    return;
  } finally {
    await e?.close().catch(() => {});
  }
}
function B(n, e) {
  let r = Buffer.from(n),
    i = Buffer.from(e);
  return r.length === i.length && h(r, i);
}
async function k() {
  try {
    for (let n of await b(l())) {
      let e = Number(/^([1-9][0-9]{0,9})\.json$/.exec(n)?.[1]);
      if (Number.isInteger(e) && !Oc(e)) await m(a(e)).catch(() => {});
    }
  } catch {}
}
export { bzd, n$i };
