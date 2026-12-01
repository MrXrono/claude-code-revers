// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { up } from "/$bunfs/root/chunk-8e8ebty4.js";
import { _F, RE, t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { cl, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Fp } from "/$bunfs/root/chunk-y3ygk339.js";
import { QSt, ZSt, ewt } from "/$bunfs/root/chunk-42d244n7.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomBytes as w } from "crypto";
import { rmSync as x } from "fs";
import {
  chmod as C,
  lstat as v,
  readdir as E,
  readFile as k,
  rm as m,
  stat as _,
  writeFile as b,
} from "fs/promises";
import { dirname as y, join as p } from "path";
function mN() {
  return s.CLAUDE_CODE_PLUGIN_USE_ZIP_CACHE;
}
function fFo() {
  if (!mN()) return;
  let e = s.CLAUDE_CODE_PLUGIN_CACHE_DIR;
  return e ? up(e) : void 0;
}
function P1s() {
  let e = fFo();
  if (!e) throw Error("Plugin zip cache is not enabled");
  return p(e, "known_marketplaces.json");
}
function AQi() {
  let e = fFo();
  if (!e) throw Error("Plugin zip cache is not enabled");
  return p(e, "marketplaces");
}
function CQi() {
  let e = fFo();
  if (!e) throw Error("Plugin zip cache is not enabled");
  return p(e, "plugins");
}
var T8t = "cli";
class P {
  keyOf = () => T8t;
  statesByKey = new Map();
  useKey(e) {
    this.keyOf = e;
  }
  key() {
    return this.keyOf();
  }
  existing(e) {
    return this.statesByKey.get(e);
  }
  current() {
    let e = this.keyOf(),
      i = this.statesByKey.get(e);
    if (i) return i;
    let n = {
      path: null,
      promise: null,
      extractions: {
        byDir: new Map(),
        inFlight: new Map(),
        previews: new Map(),
        pruning: new Map(),
        nextSeq: 0,
      },
      cleanupHandle: null,
    };
    return (
      this.statesByKey.set(e, n),
      this.removeAtForcedExit(),
      (n.cleanupHandle = RE(async () => {
        let { path: r } = n;
        if (r) {
          n.path = null;
          try {
            await rn(
              m(r, { recursive: !0, force: !0 }),
              _F,
              "session plugin cache removal timeout",
            ),
              t(`Cleaned up session plugin cache at ${r}`);
          } catch (a) {
            t(`Failed to clean up session plugin cache: ${a}`);
          }
        }
      })),
      n
    );
  }
  isExitWatched = !1;
  removeAtForcedExit() {
    if (this.isExitWatched) return;
    (this.isExitWatched = !0),
      process.on("exit", () => {
        let e = this.statesByKey.get(T8t)?.path;
        try {
          if (e) x(e, { recursive: !0, force: !0 });
        } catch {}
      });
  }
  forget(e) {
    let i = this.statesByKey.get(e);
    return (this.statesByKey.delete(e), i);
  }
  reset() {
    for (let e of this.statesByKey.values()) e.cleanupHandle?.();
    this.statesByKey.clear(), (this.keyOf = () => T8t);
  }
}
var Z = new W(() => new P());
function g() {
  return Z.of(F().host);
}
function VHr() {
  return g().current().extractions;
}
async function A8t() {
  let e = g().current();
  if (e.path) return e.path;
  if (!e.promise)
    e.promise = (async () => {
      let i = w(8).toString("hex"),
        n = p(Fp(), `claude-plugin-session-${i}`);
      return (
        await re().mkdir(n, { mode: 448 }),
        (e.path = n),
        t(`Created session plugin cache at ${n}`),
        n
      );
    })();
  return e.promise;
}
function pFo() {
  let e = g();
  return e.existing(e.key())?.path ?? null;
}
async function O1s() {
  let e = g(),
    i = e.existing(e.key());
  if (!i?.path) return;
  try {
    await m(i.path, { recursive: !0, force: !0 }),
      t(`Cleaned up session plugin cache at ${i.path}`);
  } catch (n) {
    t(`Failed to clean up session plugin cache: ${n}`);
  } finally {
    (i.path = null), (i.promise = null);
  }
}
async function mFo(e) {
  let i = g().forget(e);
  if (!i) return;
  if ((i.cleanupHandle?.(), i.promise && !i.path)) await i.promise.catch(() => {});
  if (i.path)
    try {
      await m(i.path, { recursive: !0, force: !0 }),
        t(`Cleaned up session plugin cache at ${i.path}`);
    } catch (n) {
      t(`Failed to clean up session plugin cache: ${n}`);
    }
}
async function qHr(e, i) {
  await re().mkdir(y(e)), await Po(e, i);
}
async function M(e) {
  let i = {};
  await S(e, "", i, new Set());
  let { zipSync: r } = await import("/$bunfs/root/chunk-vb56ppjy.js"),
    a = r(i);
  return (t(`Created ZIP from ${e}: ${Object.keys(i).length} files, ${a.length} bytes`), a);
}
async function S(e, i, n, r) {
  let a = i ? p(e, i) : e,
    h;
  try {
    h = await E(a);
  } catch {
    return;
  }
  try {
    let o = await _(a, { bigint: !0 });
    if (o.dev !== 0n || o.ino !== 0n) {
      let u = `${o.dev}:${o.ino}`;
      if (r.has(u)) {
        t(`Skipping symlink cycle at ${a}`);
        return;
      }
      r.add(u);
    }
  } catch {
    return;
  }
  for (let o of h) {
    if (o === ".git") continue;
    let u = p(a, o),
      l = i ? `${i}/${o}` : o,
      c;
    try {
      c = await v(u);
    } catch {
      continue;
    }
    if (c.isSymbolicLink()) continue;
    if (c.isDirectory()) await S(e, l, n, r);
    else if (c.isFile())
      try {
        let f = await k(u);
        n[l] = [new Uint8Array(f), { os: 3, attrs: (c.mode & 65535) << 16 }];
      } catch (f) {
        t(`Failed to read file for zip: ${l}: ${f}`);
      }
  }
}
async function hFo(e, i, n) {
  let r = await re().readFileBytes(e);
  await q9n(r, i, n);
}
async function q9n(e, i, n) {
  let r = await QSt(e),
    a = ewt(e);
  await re().mkdir(i);
  let h = [];
  for (let [o, u] of Object.entries(r)) {
    if (n?.skipEntry?.(o)) continue;
    if (o.endsWith("/")) {
      await re().mkdir(p(i, o));
      continue;
    }
    let l = p(i, o);
    await re().mkdir(y(l)), await b(l, u), h.push(o);
    let c = a[o];
    if (c && c & 73) await C(l, c & ZSt).catch(() => {});
  }
  return (t(`Extracted ZIP to ${i}: ${Object.keys(r).length} entries`), h);
}
async function YHr(e, i) {
  let n = await M(e);
  await qHr(i, n),
    await cl(e).catch((r) => {
      t(`Failed to remove ${e} after publishing its zip archive: ${d(r)}`, { level: "warn" });
    });
}
function RQi(e) {
  let i = e.replace(/[^a-zA-Z0-9\-_]/g, "-");
  return p("marketplaces", `${i}.json`);
}
function xQi(e) {
  return ["github", "git", "url", "settings"].includes(e.source);
}
export { mN, fFo, P1s, AQi, CQi, T8t, VHr, A8t, pFo, O1s, mFo, qHr, hFo, q9n, YHr, RQi, xQi };
