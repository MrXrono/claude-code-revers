// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { b, q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import { cn, Nf, Ua } from "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import { oP, Wv } from "/$bunfs/root/chunk-w4a9fxt3.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-damdrea3.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-fec5znh0.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-k5vzsefg.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import { Ho, iP, dA } from "/$bunfs/root/chunk-jrsqz6tb.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import { hoo, r6r } from "/$bunfs/root/chunk-6jg5rae5.js";
import { vqo } from "/$bunfs/root/chunk-wy9pj4p7.js";
import { E6r } from "/$bunfs/root/chunk-c8jpzctp.js";
import "/$bunfs/root/chunk-x6psp7ab.js";
import "/$bunfs/root/chunk-qzb3872a.js";
import { GGl, zGl, KGl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { c$t } from "/$bunfs/root/chunk-tebcn70n.js";
import "/$bunfs/root/chunk-mm5hvx9m.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-7jg200t7.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { constants as v } from "fs";
import {
  basename as I,
  dirname as k,
  isAbsolute as G,
  join as w,
  parse as z,
  resolve as y,
  sep as F,
} from "path";
var B = 90000,
  S = "writer-locks";
function R(e) {
  return Date.now() - e < B;
}
var h = 8192,
  L = ".git",
  U = F === "\\" ? /[\\/]+/ : /\/+/;
async function xe(e, n, t = vqo()) {
  let r = { removed: 0, errors: 0, newestKeptMs: null };
  try {
    let s = await H(
      t,
      w(e, r6r, "objects", "info", "alternates"),
      e,
      (a) => a.split(/\r?\n/, 1)[0] ?? "",
    );
    if (
      s === "absent" ||
      s === "leads_nowhere" ||
      s === "malformed" ||
      (s !== "refused" && I(s) !== "objects")
    )
      return r;
    if (s === "refused") return (l(r), r);
    let i = k(s),
      o = await t.fs.lstat(i, { bigint: !0 }),
      c = await t.fs.lstat(w(i, "HEAD")).catch(() => null);
    if (!c?.isFile() && !c?.isSymbolicLink()) return (l(r), r);
    await x(
      t,
      { kind: "git_dir", dir: i, identity: o },
      { cutoffMs: n, isLive: await A(t, e, k(i)), tally: r },
    );
    for (let a of await V(t, i, r))
      await x(t, a, { cutoffMs: n, isLive: await A(t, e, a.dir), tally: r }).catch(() => l(r));
  } catch {
    l(r);
  }
  return r;
}
function g(e) {
  e.newestKeptMs = Date.now();
}
function _(e, n, t = F) {
  let [r, s] = [e, n].map((i) =>
    cn((t === "\\" ? i.replaceAll("/", t) : i).replace(/^[a-z](?=:)/, (o) => o.toUpperCase())),
  );
  return r === s;
}
function J(e, n) {
  let t = (r) => r.replace(/[A-Z]/g, (s) => s.toLowerCase());
  return _(e, n) || _(t(e), t(n));
}
function l(e) {
  e.errors++, g(e);
}
var W = (e) => e.replace(/(?<![\r\n])[\r\n]+$/, "");
async function H(e, n, t, r, s) {
  let i = await M(e, n, r);
  if (i === "absent" || i === "malformed" || i === "refused") return i;
  if (Ua(i, t)) return "refused";
  let o = s === void 0 ? i : y(s, i);
  if (!G(o)) return "refused";
  let c = await E(e, o);
  return c === "plainly" ? o : c === "missing" && !/[\r\n]/.test(i) ? "leads_nowhere" : "refused";
}
async function E(e, n) {
  let { root: t } = z(n),
    r = t;
  for (let s of n.slice(t.length).split(U)) {
    if (s === "") continue;
    r = w(r, s);
    try {
      if ((await e.fs.lstat(r)).isSymbolicLink()) return "refused";
    } catch (i) {
      return dn(i) ? "missing" : "refused";
    }
  }
  return "plainly";
}
async function M(e, n, t) {
  try {
    let r = await re().readFileFdGated(n, h);
    if (r === null) {
      let i = await e.fs.lstat(n);
      return i.isFile() && i.size <= h ? "refused" : "malformed";
    }
    let s = t(r.content);
    return s === "" || s.includes("\x00") ? "malformed" : s;
  } catch (r) {
    return q(r) ? "absent" : "refused";
  }
}
async function A(e, n, t) {
  let r = k(k(n)),
    s = w(oP(await Wv(t, void 0), r), hoo),
    i = await Promise.all([...C([n, s]).map((o) => Q(e, o)), ...[]]);
  return (o) => i.some((c) => c(o));
}
async function Q(e, n) {
  let t = w(n, S),
    r;
  try {
    r = await e.fs.readdir(t);
  } catch (i) {
    return q(i) ? () => !1 : () => !0;
  }
  let s = new Set();
  for (let i of r) {
    let o = i.endsWith(".writer") ? await e.fs.lstat(w(t, i)).catch(() => null) : null;
    if (o !== null && R(o.mtimeMs)) s.add(i.slice(0, -7));
  }
  return (i) => s.has(i);
}
async function V(e, n, t) {
  let r = w(n, "worktrees"),
    s = await e.fs.lstat(r).catch((c) => (q(c) ? "absent" : null));
  if (s === "absent") {
    if (!(await e.fs.lstat(n).catch(() => null))?.isDirectory()) l(t);
    return [];
  }
  let i =
    s?.isDirectory() && (await E(e, r)) === "plainly"
      ? await e.fs.readdir(r).catch(() => null)
      : null;
  if (i === null) return (l(t), []);
  let o = [];
  for (let c of i) {
    let a = w(r, c),
      u = await e.fs.lstat(a).catch(() => null);
    if (u === null || u.isSymbolicLink()) {
      l(t);
      continue;
    }
    if (!u.isDirectory()) continue;
    let f = await H(e, w(a, "gitdir"), a, (p) => p.trimEnd(), a);
    if (f === "leads_nowhere") continue;
    if (f === "absent" || f === "refused" || f === "malformed" || I(f) !== L) {
      l(t);
      continue;
    }
    let d = k(f);
    if (Nf(d)) {
      l(t);
      continue;
    }
    let m = await M(e, f, W);
    if (m === "absent" || m === "refused") {
      l(t);
      continue;
    }
    if (m === "malformed" || !m.startsWith("gitdir: ")) {
      g(t);
      continue;
    }
    let T = m.slice(8);
    if (Ua(T, d)) {
      g(t);
      continue;
    }
    let P = await E(e, y(d, T));
    if (P === "refused") {
      l(t);
      continue;
    }
    if (P === "missing") {
      g(t);
      continue;
    }
    if (_(y(d, T), a)) o.push({ kind: "linked_worktree", dir: d, gitFileLine: m });
    else {
      let [p, O] = await Promise.all(
        [y(d, T), a].map((Y) => e.fs.lstat(Y, { bigint: !0 }).catch(() => null)),
      );
      if (p?.ino && p.dev === O?.dev && p.ino === O.ino) l(t);
      else g(t);
    }
  }
  return o;
}
async function X(e, n) {
  switch (n.kind) {
    case "git_dir": {
      let t = await e.lstat("");
      return t.dev === n.identity.dev && c$t(t.ino, n.identity.ino);
    }
    case "linked_worktree":
      return ee(e, n.gitFileLine);
  }
}
var Z = {
  git_dir: { trashName: GGl, ignoreFile: void 0 },
  linked_worktree: { trashName: zGl, ignoreFile: KGl },
};
async function ee(e, n) {
  let t = await e.open(L, v.O_RDONLY | v.O_NONBLOCK).catch(() => null);
  if (t === null) return !1;
  try {
    let [r, s] = await Promise.all([t.stat({ bigint: !0 }), e.lstat(L)]);
    if (r.dev !== s.dev || r.ino !== s.ino) return !1;
    let i = Buffer.alloc(h + 1),
      { bytesRead: o } = await t.read(i, 0, i.length, 0);
    return o <= h && W(i.toString("utf8", 0, o)) === n;
  } catch {
    return !1;
  } finally {
    await t.close().catch(() => {});
  }
}
function te(e, n, t) {
  let { root: r, dir: s, base: i } = e.path.parse(e.path.normalize(t));
  return n.holdOutside(
    r,
    [...s.slice(r.length).split(e.path.sep), i].filter((o) => o !== "").join("/"),
    !0,
  );
}
async function N(e, n, t = n.realRoot, r) {
  let s = v.O_DIRECTORY | Ho,
    i = s | dA | v.O_NOFOLLOW,
    o = await (n.backend === "win32_handle"
      ? te(e, n, t)
      : n.backend === "darwin_at"
        ? e.fs.open(t, s | iP)
        : t
            .split("/")
            .filter((c) => c !== "")
            .reduce(
              async (c, a) => {
                let u = await c;
                return e.fs
                  .open(`/proc/self/fd/${u.fd}/${a}`, i)
                  .finally(() => u.close().catch(() => {}));
              },
              e.fs.open("/", i),
            )
    ).catch(() => null);
  if (o === null) return !1;
  try {
    let [c, a] = await Promise.all([
      "fd" in o ? o.stat({ bigint: !0 }) : o.stat(),
      r ?? n.lstat(""),
    ]);
    return !Ni(a.ino) && c.dev === a.dev && c.ino === a.ino;
  } catch {
    return !1;
  } finally {
    await o.close().catch(() => {});
  }
}
async function x(e, n, { cutoffMs: t, isLive: r, tally: s }) {
  let i = n.dir,
    { trashName: o, ignoreFile: c } = Z[n.kind];
  try {
    if (!(await e.fs.lstat(e.path.join(i, o))).isDirectory()) {
      l(s);
      return;
    }
  } catch (m) {
    if (!q(m) || (await E(e, i)) !== "plainly") l(s);
    return;
  }
  let a = await e.fs.realpath(i).catch(() => null);
  if (a === null || !J(a, i)) {
    l(s);
    return;
  }
  let u = e.path.join(a, o),
    f = await E6r(e, { gitRoot: i, realRoot: a }).catch(() => null);
  if (f === null || "unavailable" in f) {
    l(s);
    return;
  }
  let d = f;
  try {
    if (
      !(await N(e, d)) ||
      (!_(a, i) && !(await N(e, d, i))) ||
      !(await X(d, n)) ||
      !(await d.lstat(o)).isDirectory()
    ) {
      l(s);
      return;
    }
    await ie(e, d, o, u, { cutoffMs: t, isLive: r, tally: s }), await ne(e, d, o, u, s, c);
  } catch (m) {
    if (!q(m)) l(s);
  } finally {
    await d.close().catch(() => {});
  }
}
async function ie(e, n, t, r, { cutoffMs: s, isLive: i, tally: o }) {
  let c = await e.fs.readdir(r);
  for (let a of c) {
    let u = `${t}/${a}`;
    try {
      if (!(await n.lstat(u)).isDirectory()) continue;
      if (i(a.replace(/\.(?:staging|set-aside)$/, ""))) {
        g(o);
        continue;
      }
      let f = await j(e, e.path.join(r, a));
      if (f < s) await K(n, e, u, s), o.removed++;
      else o.newestKeptMs = Math.max(o.newestKeptMs ?? -1 / 0, f);
    } catch (f) {
      if (f instanceof D) g(o);
      else if (!q(f)) l(o);
    }
  }
}
async function ne(e, n, t, r, s, i) {
  let o = await e.fs.readdir(r).catch(() => ["?"]);
  try {
    if (i !== void 0 && o.length === 1 && o[0] === i) {
      if ((await n.lstat(`${t}/${i}`)).isFile())
        await n.unlink(`${t}/${i}`),
          await n.rmdir(t).catch(async (c) => {
            if (b(c) !== "ENOTEMPTY") throw c;
            await n.create(
              `${t}/${i}`,
              Buffer.from(`*
`),
              384,
            );
          });
    } else if (o.length === 0) await n.rmdir(t);
  } catch (c) {
    if (!q(c) && b(c) !== "ENOTEMPTY") s.errors++;
  }
}
async function j(e, n) {
  let t = (await e.fs.lstat(n)).mtimeMs,
    r = await e.fs.readdir(n);
  for (let s of r) {
    let i = e.path.join(n, s);
    try {
      let o = await e.fs.lstat(i);
      if (((t = Math.max(t, o.mtimeMs)), o.isDirectory())) t = Math.max(t, await j(e, i));
    } catch (o) {
      if (!q(o)) throw o;
    }
  }
  return t;
}
class D extends Error {}
async function K(e, n, t, r) {
  if (!(Number((await e.lstat(t)).mtimeMs) < r)) throw new D();
  let s = await n.fs.readdir(n.path.join(e.realRoot, ...t.split("/"))).catch(() => []),
    i = [];
  for (let o of s) {
    let c = `${t}/${o}`;
    try {
      if ((await e.lstat(c)).isDirectory()) await K(e, n, c, r);
      else await e.unlink(c);
    } catch (a) {
      if (a instanceof D || b(a) === "ENOTEMPTY") throw a;
      if (!q(a)) i.push(a);
    }
  }
  if (i.length > 0) throw i[0];
  await e.rmdir(t);
}
export { xe as sweepCheckoutSessionTrash };
