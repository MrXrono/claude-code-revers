// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { uU } from "/$bunfs/root/chunk-km97xqf9.js";
import { tc, vp } from "/$bunfs/root/chunk-x6psp7ab.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Q5e } from "/$bunfs/root/chunk-6yqcjgc6.js";
import { wc } from "/$bunfs/root/chunk-txv8ydw0.js";
import { jOe } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { sF } from "/$bunfs/root/chunk-xs6bnakv.js";
import { p6 } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function KHd(r) {
  let o = r ?? fe();
  return sF(o) ?? lo(o) ?? ke();
}
var fot = "cc-plugin-diff";
var Z = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i;
var O = 64;
var N = 12;
var S = {
  realpath: !1,
  retries: { retries: 10, minTimeout: 5, maxTimeout: 100 },
  onCompromised: (r) => {
    t(`$.store lock compromised: ${d(r)}`, { level: "warn" });
  },
};
function F() {
  let r = new Map();
  return (o) => {
    let e = r.get(o) ?? jOe();
    return (r.set(o, e), e);
  };
}
var or = /^[a-z0-9._-]+$/;
var WBl = F();
import { mkdir as ir } from "fs/promises";
import { dirname as ar } from "path";
import { join as nr } from "path";
import { createHash as tr } from "crypto";
function L(r) {
  if (or.test(r) && !Z.test(r) && r.length <= O && r !== "." && r !== "..") return `${r}.json`;
  let e = r.replace(/[^a-zA-Z0-9_-]/g, "_"),
    s = tr("sha256").update(r).digest("hex").slice(0, N);
  return `${e.slice(0, O) || "plugin"}-${s}.json`;
}
var r_t = (r) => nr(wc(), "store", L(r));
async function oQi(r, o = r_t(r)) {
  return (await ir(ar(o), { recursive: !0, mode: 448 }), o);
}
import {
  mkdir as A,
  promises as R,
  rmdir as T,
  rmdirSync as fr,
  stat as mr,
  utimes as cr,
} from "fs";
var C = 1e4,
  pr = { mkdir: A, rmdir: T, rmdirSync: fr, stat: mr, utimes: cr };
async function lr(r) {
  let o = await tc(r, { ...S, lockfilePath: `${r}.takeover`, retries: 0 });
  try {
    if ((await R.stat(r)).mtimeMs < Date.now() - C) await R.rmdir(r);
  } finally {
    await vp(o, `$.store takeover (${r})`);
  }
}
async function GBl(r) {
  let o = !1,
    e = {
      mkdir: (s, n) =>
        A(s, (i) => {
          (o = !i), n(i);
        }),
      rmdir: (s, n) => (o ? T(s, n) : void lr(s).then(() => n(), n)),
    };
  return tc(r, {
    ...S,
    lockfilePath: `${r}.lock`,
    stale: C,
    fs: new Proxy(pr, { get: (s, n) => Reflect.get(n in e ? e : s, n) }),
  });
}
import { stat as dr, utimes as ur } from "fs/promises";
var xr = 60000;
async function gr(r, o) {
  let e = new Date();
  try {
    if (Math.abs(e.getTime() - (await dr(o)).mtimeMs) > xr) await ur(o, e, e);
  } catch (s) {
    t(`$.store (${r}): could not touch ${o}: ${d(s)}`, { level: "warn" });
  }
}
import { randomUUID as kr } from "crypto";
import { constants as Sr } from "fs";
import {
  copyFile as hr,
  link as $r,
  mkdir as Er,
  unlink as Pr,
  writeFile as vr,
} from "fs/promises";
import { dirname as Ir } from "path";
import { readFile as wr } from "fs/promises";
async function H(r) {
  let o = await wr(r_t(r), "utf8").catch((e) => {
    if (q(e)) return;
    throw e;
  });
  return o === void 0 ? void 0 : [r, o];
}
async function _(r) {
  let o = await uU(r).reduce(async (f, a) => (await f) ?? H(a), Promise.resolve(void 0));
  if (o === void 0) return !1;
  let [e, s] = o,
    n = r_t(r),
    i = `${n}.carry-${kr()}`;
  try {
    if (!k(te(s))) return !1;
    return (
      await Er(Ir(n), { recursive: !0 }),
      await vr(i, s, { flag: "wx" }),
      await $r(i, n).catch(async (f) => {
        if (b(f) === "EEXIST") throw f;
        await hr(i, n, Sr.COPYFILE_EXCL);
      }),
      !0
    );
  } catch (f) {
    let a = b(f) === "EEXIST";
    return (
      t(
        `$.store (${r}): ` +
          (a
            ? `${e}'s store was carried by another session`
            : `could not carry ${e}'s store: ${d(f)}`),
        { level: a ? "debug" : "warn" },
      ),
      a
    );
  } finally {
    await Pr(i).catch(() => {
      return;
    });
  }
}
import { readFile as D } from "fs/promises";
async function zBl(r, o) {
  try {
    return await D(o, "utf8");
  } catch (e) {
    if (!q(e)) throw e;
  }
  if (!(await _(r))) return;
  try {
    return await D(o, "utf8");
  } catch (e) {
    if (q(e)) return;
    throw e;
  }
}
var U = Symbol("versions"),
  rQi = (r) => Reflect.get(r, U) ?? new Map();
function _Hr(r, o) {
  return Object.defineProperty(r, U, { value: o });
}
import { createHash as Mr } from "crypto";
var V = (r) => r.toString(2).replaceAll("0", " ").replaceAll("1", "\t"),
  Q = (r, o) => V(Mr("sha256").update(`${r}\x00${o}`).digest().readUIntBE(0, 6));
function Or(r, o, e, s) {
  if (s.size === 0) return "";
  let n = e.map((i) => {
    let f = s.get(i);
    return f === void 0 ? "" : V(f);
  });
  return `${[Q(r, o), ...n].join(`
`)}
`;
}
function Fr(r, o, e) {
  let s = o.trimEnd(),
    [n, ...i] = o.slice(s.length + 1).split(`
`),
    f = i.length === e.length + 1 && n === Q(r, s);
  return new Map(
    (f ? e : []).flatMap((a, c) => {
      let m = i[c]?.replaceAll(" ", "0").replaceAll("\t", "1");
      return m ? [[a, parseInt(m, 2)]] : [];
    }),
  );
}
var Xkn = {
  async read(r) {
    let o = r_t(r),
      e;
    try {
      e = await zBl(r, o);
    } catch (n) {
      throw new je(`${r}: store file ${o} is unreadable (${d(n)})`);
    }
    if (e === void 0) return {};
    let s;
    try {
      s = te(e);
    } catch (n) {
      throw new je(`${r}: store file ${o} is malformed (${d(n)})`);
    }
    if (!k(s)) throw new je(`${r}: store file ${o} is malformed (the JSON is not an object)`);
    return (await gr(r, o), _Hr(s, Fr(r, e, Object.keys(s))));
  },
  async write(r, o) {
    let e = y(o, null, 2),
      s = Or(r, e, Object.keys(o), rQi(o));
    await Po(
      await oQi(r),
      `${e}
${s}`,
      384,
    );
  },
  lock: async (r) => GBl(await oQi(r)),
};
function K() {
  let r = ko();
  return { setBackend: r.set, backendOverride: r.get };
}
var KBl = K();
var Y = () => KBl.backendOverride() ?? Xkn;
var E = 256;
import { randomInt as X } from "crypto";
var G = 281474976710656;
async function P(r, o, e, s = !1) {
  try {
    if (r.event !== "keys" && r.key.length > E)
      throw new je(
        `${o}: $.store.${r.event}: the key is ${r.key.length} characters, over the ${E} limit`,
      );
    let n = Y(),
      i = r.event === "set" || r.event === "delete" || s,
      f = i ? await n.lock?.(o) : void 0;
    try {
      await ao()
        .carrySeenMarks?.(o, i)
        .catch((p) => t(`$.store (${o}): seen marks not carried: ` + d(p), { level: "warn" })),
        e?.();
      let a = await n.read(o);
      if (r.event === "keys") return Object.keys(a);
      let { event: c, key: m } = r,
        w = Object.hasOwn(a, m),
        v = w ? a[m] : void 0;
      if (c === "get" && !r.isVersioned) return v;
      let l = new Map(rQi(a)),
        u = w ? l.get(m) : 0,
        x = c !== "get" && r.ifVersion !== void 0;
      if (c === "get" || (x && r.ifVersion !== u)) {
        if (u === void 0 && !i) return await P(r, o, void 0, !0);
        let p = u ?? X(1, G);
        if (u === void 0) await n.write(o, _Hr({ ...a }, l.set(m, p)));
        return c === "get"
          ? { value: v, version: p }
          : { [c === "set" ? "isSet" : "isDeleted"]: !1, version: p };
      }
      if ((l.delete(m), c === "delete")) {
        if (w) {
          let p = { ...a };
          delete p[m], await n.write(o, _Hr(p, l));
        }
        return x ? { isDeleted: !0, version: 0 } : void 0;
      }
      let I = { ...a, [m]: r.value },
        M = y(I).length;
      if (M > p6)
        throw new je(`${o}: $.store.set: the store would be ${M} characters, over the ${p6} limit`);
      if (x) l.set(m, X(1, G));
      return (
        await n.write(o, _Hr(I, l)),
        t(`$.store.set (${o}): ${m}`),
        x ? { isSet: !0, version: l.get(m) } : void 0
      );
    } finally {
      await vp(f, `$.store.${r.event} (${o})`);
    }
  } catch (n) {
    if (n instanceof je) throw n;
    throw new je(`${o}: $.store.${r.event} failed: ${d(n)}`);
  }
}
function pot(r, o) {
  let e = Q5e.getStore(),
    s = performance.now();
  return WBl(o)(() => P(r, o, () => e?.waited(performance.now() - s)));
}
export { KHd, fot, WBl, r_t, oQi, GBl, zBl, rQi, _Hr, Xkn, KBl, pot };
