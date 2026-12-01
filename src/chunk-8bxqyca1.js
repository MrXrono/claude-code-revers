// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, x, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { dirname as l, join as w } from "path";
var b = 50,
  D = f(() => u({ version: x(1), sessions: I(u({ id: o(), reason: o(), at: o() })) })),
  m = "device-unbound-creates";
function c() {
  return w(ot(), "state", `${m}.json`);
}
async function p(r) {
  let i = await r.readText();
  if (i === void 0) return [];
  let n = v(i);
  if (!n.success) return [];
  let e = await r.retentionCutoff();
  return e === null ? n.data.sessions : n.data.sessions.filter((s) => !C(s.at, e));
}
function v(r) {
  try {
    return D().safeParse(te(r));
  } catch {
    return { success: !1 };
  }
}
function C(r, i) {
  let n = Date.parse(r);
  return Number.isNaN(n) || n < i.getTime();
}
async function Rzd(r, i, n) {
  try {
    let e = Bn(r),
      a = [
        ...(await p(n)).filter((g) => Bn(g.id) !== e),
        { id: e, reason: i, at: n.now().toISOString() },
      ].slice(-b);
    await n.writeText(
      y({ version: 1, sessions: a }, null, 2) +
        `
`,
    );
  } catch (e) {
    t(`[deviceBind] unbound create not recorded (${d(e)})`);
  }
}
async function RUi(r, i, n) {
  try {
    let e = Bn(r),
      s = (await p(n)).find((a) => Bn(a.id) === e);
    return s !== void 0 && i(s.reason) ? s.reason : void 0;
  } catch (e) {
    t(`[deviceBind] unbound-create record unreadable (${d(e)})`);
    return;
  }
}
function xUi(r) {
  let i = ae() && r !== void 0 ? r : void 0,
    n = ut.state(m);
  return {
    readText: async () => {
      if (i) {
        let e = await i.readText([n]);
        if (!e.ok) throw Error("device unbound-creates read failed");
        let s = e.value.items[0];
        return s.found ? s.value : void 0;
      }
      try {
        return await Xn().read(c());
      } catch (e) {
        if (q(e)) return;
        throw e;
      }
    },
    writeText: async (e) => {
      if (i) {
        if (!(await i.write(n, e, { mode: 384 })).ok)
          throw Error("device unbound-creates write failed");
        return;
      }
      let s = c();
      await Xn().mkdir(l(s), 448), await Xn().atomicWrite(s, e, 384);
    },
    now: () => new Date(),
    retentionCutoff: async () => {
      let e = await import("/$bunfs/root/chunk-dwem71b4.js");
      return (await e.isRetentionCleanupSafe(r, 0)) ? e.getCutoffDate() : null;
    },
  };
}
export { Rzd, RUi, xUi };
