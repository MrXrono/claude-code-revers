// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import { Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-804jst39.js";
import "/$bunfs/root/chunk-td9w3nc8.js";
import "/$bunfs/root/chunk-q25ar9dv.js";
import "/$bunfs/root/chunk-yn9vr3pb.js";
import "/$bunfs/root/chunk-3az1ma9k.js";
import "/$bunfs/root/chunk-sbae8g7x.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import "/$bunfs/root/chunk-43ad939j.js";
import "/$bunfs/root/chunk-rp9hb2e8.js";
import {
  rzt,
  mor,
  hor,
  Kas,
  nft,
  ldn,
  G5a,
  Vas,
  Q$n,
  z5a,
  qas,
  K5a,
  V5a,
  Smi,
  wmi,
  bmi,
  z6,
  q5a,
  Y5a,
  kmi,
  J5a,
} from "/$bunfs/root/chunk-8c1qr2pa.js";
import { tc, vp } from "/$bunfs/root/chunk-x6psp7ab.js";
import "/$bunfs/root/chunk-9vsf23pf.js";
import "/$bunfs/root/chunk-2f28sjd2.js";
import "/$bunfs/root/chunk-97d0q4ja.js";
import "/$bunfs/root/chunk-h74qjyr6.js";
import "/$bunfs/root/chunk-5pa7dvgf.js";
import { Jyr } from "/$bunfs/root/chunk-apeg3zs0.js";
import { JSt, QSt, ewt } from "/$bunfs/root/chunk-42d244n7.js";
import { $ke } from "/$bunfs/root/chunk-3z3czdbc.js";
import "/$bunfs/root/chunk-e2x4a3q7.js";
import "/$bunfs/root/chunk-mm5hvx9m.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { Mns, Nz } from "/$bunfs/root/chunk-8xgdh2e3.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { constants as pe } from "fs";
import { access as we, lstat as z, readFile as ye, realpath as Xe, stat as Xn } from "fs/promises";
import { homedir as ui } from "os";
import { isatty as li } from "tty";
import { dirname as J, isAbsolute as fi, join as R, resolve as me } from "path";
import { lstat as ie, readlink as $t } from "fs/promises";
import { dirname as nn, isAbsolute as Je, join as At } from "path";
var en = 40,
  bt = ["/dev", "/proc", "/run", "/var/log"];
function tn(e) {
  return nn(e) === "/" || bt.some((n) => e === n || e.startsWith(`${n}/`));
}
function Rt(e, n, t) {
  if (n.uid !== 0) return { message: `${e} is owned by uid ${n.uid}, not root`, elsewhere: !1 };
  if (n.isSymbolicLink() || n.isCharacterDevice()) return;
  if (n.isDirectory() && (n.mode & 512) !== 0) return;
  let i = (n.mode & 4095).toString(8),
    o = t && !tn(e);
  if ((n.mode & 2) !== 0)
    return {
      message: `${e} can be written by any account (mode ${i}${o ? `; chmod o-w ${e}` : ""})`,
      elsewhere: !o,
    };
  return (n.mode & 16) !== 0
    ? {
        message: `${e} can be written by its group, ${n.gid} (mode ${i}${o ? `; chmod g-w ${e}` : ""})`,
        elsewhere: !o,
      }
    : void 0;
}
async function rn(e, n, t) {
  if (!Je(e))
    return {
      message: `${e} is not an absolute path, so what it names depends on where root runs it`,
      elsewhere: !0,
    };
  let i = (c, f, g) => {
      if (n.has(c)) return;
      return (n.add(c), Rt(c, f, g));
    },
    o = n.has("/") ? void 0 : i("/", await ie("/"), t);
  if (o !== void 0) return o;
  let r = e.split("/").filter((c) => c !== ""),
    s = "/",
    a = 0;
  while (r.length > 0) {
    let [c = "", ...f] = r;
    if (((r = f), c === ".")) continue;
    if (c === "..") {
      s = nn(s);
      continue;
    }
    let g = At(s, c);
    if (g === "/proc")
      return {
        message: `${e} goes through /proc, so what it names depends on the process that opens it`,
        elsewhere: !0,
      };
    let m;
    try {
      m = await ie(g);
    } catch (l) {
      let S = b(l);
      if (S !== "ENOENT")
        return { message: `${g} cannot be checked (${S ?? "error"})`, elsewhere: !1 };
      let N = await ie(s),
        H = (N.mode & 4095).toString(8);
      if ((N.mode & 2) !== 0)
        return {
          message: `${g} does not exist, and any account can create it in ${s}`,
          elsewhere: !0,
        };
      let X = t && !tn(s);
      return (N.mode & 16) !== 0
        ? {
            message: `${g} does not exist, and accounts in ${s}'s group, ${N.gid}, can create it there (mode ${H}${X ? `; chmod g-w ${s}` : ""})`,
            elsewhere: !X,
          }
        : void 0;
    }
    let P = r.length === 0 && !m.isSymbolicLink(),
      E = i(g, m, t || P);
    if (E !== void 0) return E;
    if (!m.isSymbolicLink()) {
      s = g;
      continue;
    }
    if ((a++, a > en)) return { message: `${e} goes through more than ${en} links`, elsewhere: !0 };
    let A = await $t(g);
    if (((r = [...A.split("/").filter((l) => l !== ""), ...r]), Je(A))) s = "/";
  }
  let u = await ie(s);
  if (u.isDirectory() && (u.mode & 512) !== 0 && (u.mode & 18) !== 0)
    return {
      message: `${s} lets ${(u.mode & 2) !== 0 ? "any account" : `its group, ${u.gid},`} add to it (mode ${(u.mode & 4095).toString(8)})`,
      elsewhere: !0,
    };
  return;
}
async function re(e) {
  let n = new Set();
  for (let t of e) {
    let i = await rn(t, n, !0);
    if (i !== void 0) return i;
  }
  return;
}
function on(e) {
  return rn(e, new Set(), !1);
}
import { readFile as Et } from "fs/promises";
var j = { passwd: "/etc/passwd", group: "/etc/group" };
async function oe(e) {
  try {
    return (await Et(e, "utf8"))
      .split(`
`)
      .filter((n) => n !== "");
  } catch (n) {
    return b(n) === "ENOENT" ? [] : "unreadable";
  }
}
function B(e) {
  let [n = "", , t = "", i = "", , o = "", r = ""] = e.split(":");
  return n !== "" && /^\d+$/.test(t) && /^\d+$/.test(i)
    ? { name: n, uid: Number(t), gid: Number(i), home: o, shell: r }
    : void 0;
}
function sn(e) {
  let [n = "", , t = "", i = ""] = e.split(":");
  return n !== "" && /^\d+$/.test(t)
    ? { name: n, gid: Number(t), members: i.split(",").filter((o) => o !== "") }
    : void 0;
}
async function se(e, n, t = j) {
  let i = await n("passwd", String(e)),
    o = i === void 0 ? void 0 : B(i);
  if (o?.uid === e) return o;
  let r = await oe(t.passwd);
  return r === "unreadable" ? void 0 : r.map(B).find((s) => s?.uid === e);
}
async function an(e, n, t = j) {
  let i = await n("passwd", e),
    o = i === void 0 ? void 0 : B(i);
  if (o?.name === e) return o;
  let r = await oe(t.passwd);
  if (r === "unreadable") return "unknown";
  return r.map(B).find((s) => s?.name === e) ?? "missing";
}
async function dn(e, n, t = j) {
  let i = await n("group", String(e.gid)),
    o = i === void 0 ? void 0 : sn(i),
    r = await oe(t.group),
    s = await oe(t.passwd);
  if (r === "unreadable" || s === "unreadable") return "lookup failed";
  let a = [...(o?.gid === e.gid ? [o] : []), ...r.map(sn).filter((c) => c?.gid === e.gid)];
  if (a.length === 0) return "lookup failed";
  if (a.some((c) => c.name !== e.name)) return "other name";
  return s.map(B).some((c) => c?.gid === e.gid && c.name !== e.name) ||
    a.some((c) => c.members.some((f) => f !== e.name))
    ? "other members"
    : void 0;
}
import { createHash as Kt, randomBytes as le } from "crypto";
import { constants as Wt } from "fs";
import {
  copyFile as Bt,
  lstat as ue,
  mkdir as bn,
  mkdtemp as jt,
  open as Sn,
  readdir as Ce,
  readFile as Fe,
  readlink as qt,
  realpath as vn,
  rename as K,
  rm as D,
  stat as zt,
} from "fs/promises";
import { dirname as Rn, join as p } from "path";
import { constants as fn } from "fs";
import {
  lstat as Ee,
  mkdir as Ot,
  open as gn,
  readdir as hn,
  realpath as Tt,
  stat as Lt,
} from "fs/promises";
import { dirname as ae, join as T, relative as Ct } from "path";
var v = "agent-proxy-standalone",
  O = "skills.zip",
  St = 536870912,
  vt = 67108864,
  cn = /^[0-9a-f]{64}$/;
class q extends Error {}
class un extends q {}
function kt(e, n, t, i) {
  return {
    version: e,
    platform: n,
    binary: { sha256: t, maxBytes: St },
    skills: { sha256: i, maxBytes: vt },
  };
}
function _t(e, n, t) {
  if (n !== e.version || !ldn(n)) return;
  let i = t === "linux-x64" || t === "linux-arm64" ? e.sha256?.[t] : void 0,
    o = e.sha256?.["skills.zip"];
  if (i === void 0 || o === void 0 || !cn.test(i) || !cn.test(o))
    throw new q(
      `this build of Claude Code has no usable hashes for agent proxy ${n} on ${t}, so it cannot install or check it. Update Claude Code with \`claude update\``,
    );
  return kt(n, t, i, o);
}
function Ae(e, n, t) {
  let i = _t(e, n, t);
  if (i !== void 0) return i;
  throw new un(
    !ldn(e.version)
      ? `this build of Claude Code carries no agent proxy release yet, so it cannot install ${n}. Update Claude Code with \`claude update\` to get one`
      : `this Claude Code can only download agent proxy ${e.version}, not ${n}. Run \`claude update\` and try again`,
  );
}
var Se = "claude-agent-proxy";
class w extends Error {}
async function ve(e, n, t = {}) {
  if (e.uid !== 0 && e.uid !== n.uid) return !1;
  if (t.sticky === !0) return !0;
  if ((e.mode & 2) !== 0) return !1;
  return (e.mode & 16) === 0 || n.groupWriteAllowed(e.gid);
}
function h(e) {
  return e.replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu, "\uFFFD");
}
var Ft = ".claude-agent-proxy";
function ke(e, n) {
  return {
    root: e,
    owners: n,
    marker: T(e, Ft),
    versions: T(e, "versions"),
    staging: T(e, "staging"),
    lock: T(e, "install.lock"),
    runs: T(e, "runs"),
  };
}
function V(e, n) {
  return T(e.versions, n);
}
async function mn(e) {
  let n;
  try {
    n = await hn(e.versions);
  } catch (i) {
    if (b(i) === "ENOENT") return [];
    throw i;
  }
  let t = [];
  for (let i of n)
    if (
      Nz(i) &&
      (await Ee(T(e.versions, i, v)).then(
        () => !0,
        () => !1,
      ))
    )
      t.push(i);
  return t.sort((i, o) => Mns(o, i));
}
async function be(e, n) {
  let t = [];
  for (let i = e; ; i = ae(i)) {
    let o = await Lt(i).catch((r) => {
      if (b(r) === "ENOENT") return;
      throw r;
    });
    if (o !== void 0) {
      if (!o.isDirectory()) throw new w(`${i} is not a folder`);
      break;
    }
    if ((t.unshift(i), ae(i) === i)) break;
  }
  for (let i of t) {
    try {
      await Ot(i);
    } catch (o) {
      let r = b(o);
      if (r === "EEXIST") continue;
      throw new w(
        r === "EACCES" || r === "EPERM"
          ? `this user cannot create ${i}`
          : `cannot create ${i} (${r ?? "error"})`,
      );
    }
    await pn(i, i === e ? n : 493);
  }
  return t.includes(e);
}
async function I(e, n, t, i = (o) => new w(`${e} changed while installing (${o})`)) {
  let { O_DIRECTORY: o, O_NOFOLLOW: r, O_NONBLOCK: s, O_RDONLY: a } = fn,
    u = await gn(e, a | r | s | (t === "folder" ? o : 0)).catch((c) => {
      throw i(b(c) ?? "error");
    });
  try {
    let c = await u.stat(),
      f = process.geteuid?.();
    if (f !== void 0 && c.uid !== f) throw i("another owner");
    if (t === "file" && (!c.isFile() || c.nlink !== 1)) throw i("not a file of its own");
    await u.chmod(n);
  } finally {
    await u.close();
  }
}
async function pn(e, n, t = !1) {
  await I(e, n, "folder", (i) =>
    t
      ? new w(`${e} is not a folder of this user's (${i}). Remove it and run the command again`)
      : new w(`${e} changed after it was made (${i})`),
  );
}
async function wn(e) {
  let n = await be(e.root, 493);
  if ((await Re(e.root, e.owners), !n)) {
    let i = (
        await hn(e.root).catch((r) => {
          throw new w(`cannot read ${e.root} (${b(r) ?? "error"})`);
        })
      ).some((r) => r !== "lost+found"),
      o =
        i &&
        (await Ee(e.marker).then(
          (r) => r.isFile(),
          () => !1,
        ));
    if (i && !o)
      throw new w(
        `${e.root} is not empty and is not an agent proxy install folder. Move what is in it elsewhere, then run this again`,
      );
  }
  try {
    await Nt(e.marker);
  } catch (t) {
    if (t instanceof w) throw t;
    let i = b(t);
    throw new w(
      i === "EACCES" || i === "EPERM"
        ? `this user cannot write ${e.root}`
        : `cannot write ${e.root} (${i ?? "error"})`,
    );
  }
  await be(e.versions, 493),
    await be(e.staging, 448),
    await pn(e.staging, 448, !0),
    await Re(e.versions, e.owners),
    await Re(e.staging, e.owners);
}
async function Nt(e) {
  let { O_APPEND: n, O_CREAT: t, O_NOFOLLOW: i, O_NONBLOCK: o, O_WRONLY: r } = fn,
    s = await gn(e, r | t | n | i | o, 420);
  try {
    let a = await s.stat();
    if (!a.isFile() || a.nlink !== 1) throw new w(`${e} is not a file of its own`);
    await s.chmod(420);
  } finally {
    await s.close();
  }
}
async function ln(e, n, t) {
  let i = n,
    o;
  for (let r = e; ; r = ae(r)) {
    let s = await Ee(r).catch((a) => {
      if (b(a) === "ENOENT") return;
      throw new w(`cannot read ${r} (${b(a) ?? "error"})`);
    });
    if (s === void 0) i = !0;
    else {
      o ??= r;
      let a = (s.mode & 512) !== 0 && r !== e && !i,
        u = s.isSymbolicLink() ? s.mode & -19 : s.mode;
      if (!(await ve({ uid: s.uid, gid: s.gid, mode: u }, t, { sticky: a })))
        throw new w(
          `${r} is not owned by root or by this user, or can be written by others, so another user could change the cache under it. Make it this user's and writable by its owner alone (chmod go-w), then run this again`,
        );
      i = !1;
    }
    if (ae(r) === r) return o ?? r;
  }
}
async function de(e, n) {
  let t = await ln(e, !1, n),
    i = await Tt(t).catch((o) => {
      throw new w(`cannot read ${t} (${b(o) ?? "error"})`);
    });
  return (await ln(i, t !== e, n), T(i, Ct(t, e)));
}
async function Re(e, n) {
  if ((await de(e, n)) !== e)
    throw new w(`${e} became a link while installing. Make it a folder again, then run this again`);
}
import { createHash as It } from "crypto";
import { mkdir as Dt, open as Ut } from "fs/promises";
import { dirname as _e, join as Mt } from "path";
var yn = "SHA256SUMS",
  xn = 61440,
  Gt = 32768;
class F extends Error {}
function Ht(e) {
  let n = new Map();
  for (let t of e.split(`
`)) {
    if (t === "") continue;
    let i = /^([0-9a-f]{64}) [ *](.+)$/.exec(t);
    if (i === null || n.has(L(i, 2))) throw new F("skills.zip has a malformed SHA256SUMS");
    n.set(L(i, 2), L(i, 1));
  }
  return n;
}
async function Pn(e, n) {
  let t = await QSt(e),
    i = ewt(e),
    o = `agent-proxy-standalone-${n}/`,
    r = new Map();
  for (let [u, c] of Object.entries(t)) {
    if (!u.startsWith(o) || !JSt(u))
      throw new F(`skills.zip holds an entry outside ${o.slice(0, -1)}`);
    let f = i[u],
      g = u.endsWith("/");
    if (f !== void 0 && (f & xn) !== 0 && (f & xn) !== (g ? 16384 : Gt))
      throw new F("skills.zip holds an entry that is not a regular file or folder");
    let m = u.slice(o.length);
    if (g || m === "") continue;
    r.set(m, c);
  }
  let s = r.get(yn);
  if (s === void 0) throw new F("skills.zip has no SHA256SUMS");
  let a = Ht(new TextDecoder().decode(s));
  for (let [u, c] of r) {
    if (u === yn) continue;
    let f = a.get(u);
    if (f === void 0 || It("sha256").update(c).digest("hex") !== f)
      throw new F("skills.zip does not match its own SHA256SUMS");
  }
  if (a.size !== r.size - 1) throw new F("SHA256SUMS lists a file skills.zip lacks");
  return { files: r, modes: i, root: o };
}
var Oe = "LICENSE.txt",
  Xt = [
    { installed: Oe, entry: "LICENSE" },
    { installed: "THIRD_PARTY_NOTICES.txt", entry: "THIRD_PARTY_NOTICES.txt" },
  ];
async function ce(e, n) {
  let { files: t } = await Pn(e, n),
    i = new Map();
  for (let { installed: o, entry: r } of Xt) {
    let s = t.get(r);
    if (s === void 0 || s.length === 0)
      throw new F(`skills.zip of agent proxy ${n} has no ${r}, so it cannot be installed`);
    i.set(o, s);
  }
  return i;
}
async function $n({ data: e, version: n, destination: t }) {
  let { files: i, modes: o, root: r } = await Pn(e, n),
    s = new Set();
  for (let [a, u] of i) {
    let c = Mt(t, a);
    for (let m = _e(c); m.startsWith(`${t}/`) && !s.has(m); m = _e(m)) s.add(m);
    await Dt(_e(c), { recursive: !0 });
    let f = ((o[`${r}${a}`] ?? 0) & 73) !== 0,
      g = await Ut(c, "wx", 420);
    try {
      await g.writeFile(u), await g.chmod(f ? 493 : 420);
    } finally {
      await g.close();
    }
  }
  for (let a of s) await I(a, 493, "folder");
}
import { writeSync as Vt } from "fs";
var An = 200,
  Yt = 5;
function Y(e, n, t = Vt) {
  let i = Buffer.from(n, "utf8"),
    o = 0,
    r = 0;
  while (o < i.length)
    try {
      let s = t(e, i, o, i.length - o);
      if (s === 0 && ++r > An) return;
      o += s;
    } catch (s) {
      let a = b(s);
      if ((a !== "EAGAIN" && a !== "EINTR") || ++r > An) return;
      if (a === "EAGAIN") Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Yt);
    }
}
var Zt = 3600000,
  Qt = "version",
  kn = ".old-",
  Te = "skills",
  Jt = /^[0-9A-Za-z.+-]+-[0-9A-Za-z]{6}$/;
class x extends Error {
  reinstall;
  constructor(e, n) {
    super(e);
    this.reinstall = n;
  }
}
class Ne extends x {}
async function En(e, n, t) {
  return ei(e, n, t).catch((i) => {
    throw i instanceof x
      ? i
      : new x(`cannot check where agent proxy ${n} is installed (${b(i) ?? "error"})`);
  });
}
async function ei(e, n, t) {
  let i = await vn(e).catch(() => {
    return;
  });
  for (let o = i; o !== void 0; o = Rn(o)) {
    let r = await ue(o),
      s = r.isDirectory() && (r.mode & 512) !== 0;
    if (!(await ve(r, t, { sticky: s })))
      throw new x(
        `agent proxy ${n} is cached under ${o}, which is neither root's nor this user's, or which others can write. Make it this user's and writable by its owner alone (chmod go-w)`,
      );
    if (Rn(o) === o) break;
  }
  return i;
}
async function _n(e, n, t) {
  let { version: i } = n,
    o = await En(e, i, t),
    r =
      o === void 0
        ? void 0
        : await ue(o).catch(() => {
            return;
          });
  if (
    o === void 0 ||
    r === void 0 ||
    !r.isFile() ||
    r.size > n.binary.maxBytes ||
    (await kmi(o).catch(() => "")) !== n.binary.sha256
  )
    throw new Ne(
      `the installed agent proxy ${i} does not match this Claude Code's hashes for it`,
      i,
    );
  if ((await En(e, i, t)) !== o)
    throw new x(`agent proxy ${i} moved while it was checked. Run the command again`);
  return o;
}
async function fe(e, n) {
  let t = await Sn(e, "r");
  try {
    if ((await t.stat()).size > n.maxBytes) return;
    let i = await t.readFile();
    return Kt("sha256").update(i).digest("hex") === n.sha256 ? i : void 0;
  } finally {
    await t.close();
  }
}
async function On({ layout: e, release: n, legalTexts: t = "require" }) {
  let { version: i } = n,
    o = V(e, i),
    r = await _n(p(o, v), n, e.owners),
    s = await fe(p(o, O), n.skills).catch(() => {
      return;
    });
  if (s === void 0)
    throw new Ne(
      `the installed skills of agent proxy ${i} do not match this Claude Code's hashes for it`,
      i,
    );
  let a = await Tn(o, i, s);
  if (a !== void 0 && t === "require") throw new x(a, i);
  return { version: i, dir: o, binaryPath: r, release: n, legalTextsProblem: a };
}
async function ni(e, n) {
  let { version: t } = n,
    i = V(e, t);
  try {
    let o = await fe(p(i, O), n.skills);
    if (o === void 0) return;
    for (let [r, s] of await ce(o, t)) {
      let a = p(i, r);
      if (
        (
          await Fe(a).catch(() => {
            return;
          })
        )?.equals(s) === !0
      )
        continue;
      let c = `${a}.tmp.${process.pid}.${le(4).toString("hex")}`;
      try {
        await Ie(c, s, 420), await K(c, a);
      } finally {
        await D(c, { force: !0 });
      }
    }
  } catch {}
}
async function Ie(e, n, t) {
  let i = await Sn(e, "wx", t);
  try {
    await i.writeFile(n), await i.chmod(t);
  } finally {
    await i.close();
  }
}
async function Tn(e, n, t) {
  let i;
  try {
    i = await ce(t, n);
  } catch (o) {
    return d(o);
  }
  for (let [o, r] of i) {
    let s = await Fe(p(e, o)).catch(() => {
      return;
    });
    if (s === void 0 || !s.equals(r))
      return `${o} of agent proxy ${n} is missing beside the binary or is not its release's`;
  }
  return;
}
async function Ln(e, n) {
  let { version: t } = n,
    i = V(e, t),
    o;
  try {
    o = await fe(p(i, O), n.skills);
  } catch (r) {
    if (b(r) === "ENOENT") return `agent proxy ${t} has no skills.zip to check them against`;
  }
  if (o === void 0)
    return `the skills.zip of agent proxy ${t} does not match this Claude Code's hashes for it, so they cannot be checked`;
  return Tn(i, t, o);
}
async function De({ layout: e, release: n }) {
  let t = V(e, n.version),
    i = await _n(p(t, v), n, e.owners);
  return { version: n.version, dir: t, binaryPath: i };
}
async function ti(e, n, t) {
  let i = `${n}.tmp.${process.pid}.${le(4).toString("hex")}`;
  try {
    if ((await Bt(e, i, Wt.COPYFILE_EXCL), await I(i, 493, "file"), (await kmi(i)) !== t.sha256))
      throw new x("the staged agent proxy changed after it was verified. Nothing was installed");
    await K(i, n);
  } finally {
    await D(i, { force: !0 });
  }
}
async function ii(e, n) {
  let t = await zt(e).catch(() => {
    return;
  });
  return t !== void 0 && n - t.mtimeMs > Zt;
}
async function Ue(e, n = "/proc") {
  let t = await vn(e.versions).catch(() => e.versions),
    i = new Set();
  for (let o of await Ce(n).catch(() => [])) {
    if (!/^\d+$/.test(o)) continue;
    let r = (await qt(p(n, o, "exe")).catch(() => "")).replace(/ \(deleted\)$/, ""),
      [s, a, u] = r.slice(t.length + 1).split("/");
    if (r.startsWith(`${t}/`) && s !== void 0 && a === v && u === void 0) i.add(s);
  }
  return i;
}
async function ri(e, n, t) {
  let i = Date.now(),
    o = await Ue(e, t),
    r = await Ce(e.versions).catch(() => []);
  for (let s of await Ce(e.staging).catch(() => [])) {
    let a = p(e.staging, s);
    if (Jt.test(s) && (await ii(a, i))) await D(a, { recursive: !0, force: !0 });
  }
  for (let s of r) {
    let a = p(e.versions, s),
      u = await ue(a).catch(() => {
        return;
      });
    if (u === void 0 || !u.isDirectory()) continue;
    if (
      (await ue(p(a, v)).catch(() => {
        return;
      })) !== void 0 &&
      (s.startsWith(kn) || (Nz(s) && !n.has(s) && !o.has(s)))
    )
      await D(a, { recursive: !0, force: !0 });
  }
}
async function oi({ layout: e, release: n, files: t, download: i, announce: o }) {
  let r = await jt(p(e.staging, `${n.version}-`)),
    s = p(r, Qt);
  try {
    let a = p(r, v),
      u = p(r, O);
    await i(t.skills, n.skills, u);
    let c = await fe(u, n.skills);
    if (c === void 0)
      throw new x("the downloaded skills.zip changed after it was checked. Nothing was installed");
    let f = await ce(c, n.version).catch((g) => {
      throw new x(`${d(g)}. Nothing was installed`);
    });
    o(new TextDecoder().decode(f.get(Oe))),
      await i(t.binary, n.binary, a),
      await bn(s),
      await I(s, 493, "folder"),
      await bn(p(s, Te)),
      await I(p(s, Te), 493, "folder"),
      await $n({ data: c, version: n.version, destination: p(s, Te) });
    for (let [g, m] of [[O, c], ...f]) await Ie(p(s, g), m, 420);
    return (await ti(a, p(s, v), n.binary), { staging: r, built: s });
  } catch (a) {
    throw (await D(r, { recursive: !0, force: !0 }), a);
  }
}
async function si(e, n, t) {
  let i = V(e, t),
    o = p(e.versions, `${kn}${t}-${process.pid}-${le(4).toString("hex")}`),
    r = await K(i, o).then(
      () => !0,
      (s) => {
        if (b(s) === "ENOENT") return !1;
        throw s;
      },
    );
  try {
    await K(n, i);
  } catch (s) {
    if (r)
      await K(o, i).catch(() => {
        return;
      });
    if (b(s) === "EXDEV")
      throw new x(
        `${e.staging} and ${e.versions} are on different file systems. Nothing was installed, so keep the install folder on one file system`,
      );
    throw s;
  }
}
async function Cn(e) {
  return (await Fe(e.runs, "utf8").catch(() => ""))
    .split(`
`)
    .filter(Nz);
}
async function Fn(e, n) {
  let t = [n, ...(await Cn(e)).filter((o) => o !== n)].slice(0, 2),
    i = `${e.runs}.tmp.${process.pid}.${le(4).toString("hex")}`;
  try {
    await Ie(
      i,
      `${t.join(`
`)}
`,
      420,
    ),
      await K(i, e.runs);
  } catch {
  } finally {
    await D(i, { force: !0 });
  }
}
async function ai(e, n, t, i) {
  let { version: o } = n;
  await On({ layout: e, release: n }),
    t(),
    await Cn(e)
      .then((r) => ri(e, new Set([o, ...r.filter((s) => s !== o).slice(0, 1)]), i))
      .catch((r) =>
        Y(
          2,
          `claude self-hosted-agent-proxy: note: old versions were not all removed (${b(r) ?? "error"})
`,
        ),
      );
}
var di = 240;
async function ci(e, n) {
  await wn(e);
  let t, i;
  try {
    i = await tc(e.root, {
      lockfilePath: e.lock,
      stale: 600000,
      retries: { retries: di, factor: 1, minTimeout: 500 },
      onCompromised: (o) => {
        t = o;
      },
    });
  } catch (o) {
    if (b(o) === "ELOCKED")
      throw new x("another download of the agent proxy is still running. Try again when it ends");
    throw o;
  }
  try {
    return await n(() => {
      if (t !== void 0)
        throw new x(
          `the install lock was lost while installing (${b(t) ?? "error"}), so another install may have run at the same time. Run the command again`,
        );
    });
  } finally {
    await vp(i, "agent proxy install lock");
  }
}
async function Nn({
  layout: e,
  release: n,
  files: t,
  download: i,
  announce: o,
  proc: r = "/proc",
}) {
  if (!Nz(n.version)) throw new x("the release names an unusable version");
  return ci(e, async (s) => {
    await ni(e, n);
    let a = await On({ layout: e, release: n }).then(
      () => !0,
      () => !1,
    );
    if (!a) {
      let { staging: u, built: c } = await oi({
        layout: e,
        release: n,
        files: await t(),
        download: i,
        announce: o,
      });
      try {
        await si(e, c, n.version);
      } finally {
        await D(u, { recursive: !0, force: !0 });
      }
    }
    return (await ai(e, n, s, r), { version: n.version, downloaded: !a });
  });
}
var In = {
  version: "0.2.1",
  sha256: {
    "linux-x64": "b239f398f2b1c2781b63ec4dfdf898da228b4dd32dc119b93d9f4056c199b20c",
    "linux-arm64": "b3d9ec95a51acb51d7b17c76ce832ab45c72b60fb1b99289f83fcea3b37bfbd6",
    "skills.zip": "690bbcf75d60d2cc224d48377cea2c76346e96f3265838c2e7d6a4b4e2f3a4a0",
  },
};
var Me = "agent-proxy",
  ge = 78,
  Dn =
    "--property=LoadState,ActiveState,MainPID,Environment,EnvironmentFiles,ExecStart,FragmentPath";
function Un(e, n) {
  let t = new Map(),
    i = [];
  for (let o of n.split(`
`)) {
    let r = o.indexOf("=");
    if (r > 0) {
      let s = o.slice(r + 1).trim();
      if ((t.set(o.slice(0, r), s), o.slice(0, r) === "EnvironmentFiles" && s !== ""))
        i.push(s.replace(/ \(ignore_errors=\w+\)$/, ""));
    }
  }
  if (t.get("LoadState") !== "loaded") return;
  return {
    kind: e,
    active: t.get("ActiveState") ?? "",
    mainPid: Number.parseInt(t.get("MainPID") ?? "0", 10) || 0,
    program: /\bpath=(.*?) ;/.exec(t.get("ExecStart") ?? "")?.[1],
    environment: t.get("Environment") ?? "",
    environmentFiles: i,
    fragmentPath: t.get("FragmentPath") ?? "",
  };
}
function he(e, n) {
  let t;
  for (let i of e.matchAll(/"((?:[^"\\]|\\.)*)"|((?:[^\s"\\]|\\.)+)/g)) {
    let o = (i[1] ?? i[2] ?? "").replace(/\\(.)/g, "$1");
    if (o.startsWith(`${n}=`)) t = o.slice(n.length + 1);
  }
  return t;
}
function Mn(e) {
  let n =
    e
      .split(`
`)
      .map((t) => t.split(":").slice(2).join(":"))
      .find((t) => t.startsWith("/")) ?? "";
  if (/\/user@\d+\.service(\/|$)/.test(n)) return "user-manager";
  if (/\/session-[^/]+\.scope(\/|$)/.test(n)) return "login-session";
  return "other";
}
var k = "claude self-hosted-agent-proxy",
  gi = "This is a beta service provided under your organization\u2019s agreement with Anthropic.";
function hi(e) {
  return `${As(e).trimEnd()}

${gi}`;
}
var Z = "SELF_HOSTED_AGENT_PROXY_LOG_FILE",
  mi = "SELF_HOSTED_AGENT_PROXY_HOOKS_DIR",
  pi = ["HTTPS_PROXY", "https_proxy", "NO_PROXY", "no_proxy", "SSL_CERT_FILE", "SSL_CERT_DIR"],
  wi =
    "The proxy reads only HTTPS_PROXY, NO_PROXY, SSL_CERT_FILE, and SSL_CERT_DIR: behind ALL_PROXY alone it needs HTTPS_PROXY, a CA from NODE_EXTRA_CA_CERTS must be in the system trust store or SSL_CERT_FILE, and a proxy set only in Claude's settings does not reach it.",
  yi = "agent-proxy.env";
function Ve(e) {
  return e !== void 0 && e.trim() !== "";
}
async function xi(e, n, t) {
  let i;
  try {
    i = await z(e);
  } catch (r) {
    let s = b(r);
    if (s === "ENOENT") return { state: "missing" };
    return s === "EACCES" || s === "EPERM"
      ? {
          state: "unchecked",
          message: `cannot check ${e}: its folder cannot be entered`,
          enterable: !1,
        }
      : { state: "unchecked", message: `cannot check ${e} (${s ?? "error"})`, enterable: !0 };
  }
  let o = (r, s) => ({ state: "bad", message: `${e} ${r}`, copyFirst: s });
  if (i.uid !== 0 && i.uid !== n) return o("is owned by another account", !1);
  if (!i.isFile()) return o("is a link or not a file", !1);
  if (i.uid !== (t === "system" ? 0 : n))
    return o(
      `is ${i.uid === 0 ? "root's" : "the login's"}, not ${t === "system" ? "root's" : "the login's"} as a ${t} service reads it`,
      !0,
    );
  if ((i.mode & 63) !== 0) return o("is open to other accounts", (i.mode & 511) === 416);
  return { state: "good" };
}
async function Pi(e, n) {
  let t = await Xn(e).catch(() => {
    return;
  });
  if (t === void 0) return;
  if (t.uid !== 0 && t.uid !== n) return `${e} is owned by another account`;
  return (t.mode & 18) !== 0 ? `${e} can be written by others` : void 0;
}
async function $i(e, n) {
  let t = Vn(e);
  if (n === t) return !0;
  let i = (o) => Xe(o).catch(() => me(o));
  return (await i(n)) === (await i(t));
}
function Vn(e) {
  return R(J(ee(e)), yi);
}
var Ge = 20000,
  Ai = 120000,
  bi = 30000,
  Ri = `Usage: ${k} <command> [options]

Runs the self-hosted agent proxy at the version this Claude Code pins, as if
it came with Claude Code, on its own Linux machine or in a container. The
self-hosted agent proxy setup guide says how to set it up, update it and roll
it back. Nothing switches back by itself.

Commands:
  run         Run the pinned version in place of this process: from
              ~/.local/share/${Se} ($XDG_DATA_HOME) when it
              is there and matches the sha256 this Claude Code carries for
              it, else downloaded there first with the key. Exits
              ${ge} on a refusal no retry fixes (a missing or
              refused key, a version no longer supported, no pin, this
              platform, a usage error) and 1, after a wait, on anything
              worth retrying.
  download    Download the pinned version into that cache, as run would,
              and exit, so a restart has nothing left to fetch.
  status      Show the pin, the cached versions, the key, the proxy's
              service, a running proxy and whether it reports ready.
  doctor      Check them, the API, the update host and the service's
              settings. From another login than the proxy's account, that
              account's cache, key, and Claude settings are left to its own
              doctor:
              sudo -u agent-proxy -H <its claude> self-hosted-agent-proxy doctor

Options:
  --key-file <path>     The agent proxy key (${rzt}),
                        default ${Kas}.
  --api-url <url>       The Anthropic API (${mor}).
  -h, --help            Show this help.

Behind an egress proxy, set HTTPS_PROXY (and NO_PROXY) for run, download and
doctor, and in the proxy's service: the proxy does not read ALL_PROXY.
These commands are Linux only and need no Claude login.
`;
class Yn extends Error {}
class M extends Yn {}
function Kn() {
  return "linux-x64";
}
function Ke() {
  let e = Kn();
  if (e === void 0)
    throw new M(
      "the self-hosted agent proxy is published for Linux on x86-64 and arm64 only (this is linux-x64)",
    );
  return e;
}
function Ye(e) {
  return `update this claude (${h(e.claudeCommand.join(" "))}) with \`claude update\`, or replace a copy of it with the updated binary`;
}
function Wn(e) {
  return `this build of Claude Code carries no self-hosted agent proxy release yet. To get one, ${Ye(e)}`;
}
function We(e) {
  return ldn(e.pinned.version) ? e.pinned.version : void 0;
}
function Bn(e, n) {
  let t = We(e);
  if (t === void 0) throw new M(Wn(e));
  return Ae(e.pinned, t, n);
}
function Ei(e) {
  let n = e.env.XDG_DATA_HOME;
  return n !== void 0 && fi(n) ? n : void 0;
}
function Be(e) {
  return R(Ei(e) ?? R(e.user.home, ".local", "share"), Se);
}
function ee(e) {
  return e.defaultKeyFile ?? Kas;
}
var Gn = new WeakMap();
function je(e) {
  let n = Gn.get(e.getent);
  if (n === void 0) (n = se(e.user.uid, e.getent, e.accountFiles)), Gn.set(e.getent, n);
  return n;
}
function Si(e, n) {
  return dn(n, e.getent, e.accountFiles ?? j);
}
function jn(e) {
  if (e.user.uid === 0) return { uid: 0, groupWriteAllowed: async () => !1 };
  let n;
  return {
    uid: e.user.uid,
    groupWriteAllowed: async (t) => (
      (n ??= je(e).then(async (i) =>
        i !== void 0 && (await Si(e, i)) === void 0 ? i.gid : void 0,
      )),
      (await n) === t
    ),
  };
}
function qn(e, n, t) {
  let i;
  return () => ((i ??= K5a({ apiOrigin: t, keyFile: e.keyFile, api: n.api })), i);
}
async function vi({ apiOrigin: e, credential: n, version: t, platform: i, deps: o }) {
  let r = await n(),
    s = `${Ye(o).replace(/^u/, "U")}, then restart the proxy`,
    a = (u) => ({
      url: V5a({ apiOrigin: e, version: t, platform: i, file: u, cliVersion: o.cliVersion }),
      authorization: r,
      version: t,
      nextStep: s,
      missingNextStep: `If a newer Claude Code pins another version, ${Ye(o)}, then try again; otherwise contact Anthropic`,
    });
  return { binary: a(v), skills: a(O) };
}
function U(e) {
  return /^[\w@%+=:,./-]+$/.test(e) ? e : `'${e.replaceAll("'", "'\\''")}'`;
}
function Hn(e, n) {
  let t = [...n.claudeCommand.map(U), "self-hosted-agent-proxy", "run"];
  if (e.keyFile !== ee(n)) t.push("--key-file", U(e.keyFile));
  if (e.apiUrl !== void 0) t.push("--api-url", U(e.apiUrl.value));
  return t.join(" ");
}
function zn(e) {
  return `claude: ${h(e.claudeCommand.join(" "))}, version ${e.cliVersion}`;
}
async function ki(e) {
  return mn(e).then(
    (n) => ({ versions: n, problem: void 0 }),
    (n) => ({ versions: [], problem: `cannot list ${h(e.versions)} (${b(n) ?? "error"})` }),
  );
}
async function Zn(e, n, t, i, o, r) {
  let s = jn(n),
    a = ke(await de(Be(n), s), s),
    u = await Nn({
      layout: a,
      release: i,
      files: async () => (
        await lt(n),
        vi({ apiOrigin: o, credential: r ?? qn(e, n, o), version: i.version, platform: t, deps: n })
      ),
      download: n.download,
      announce: (f) => n.err(hi(f)),
      proc: n.proc,
    }),
    { binaryPath: c } = await De({ layout: a, release: i });
  return { layout: a, binaryPath: c, downloaded: u.downloaded };
}
function Qn(e) {
  let n = h(e);
  return `warning: the self-hosted agent proxy runs in ${n}'s own systemd manager and lingering is off, so it stops when ${n} logs out. Turn lingering on with \`sudo loginctl enable-linger ${U(n)}\`, or run it as a system service with User=${n}`;
}
async function _i(e) {
  try {
    if (await e.inContainer()) return;
    let n = await ye(R(e.proc, "self", "cgroup"), "utf8");
    switch (Mn(n)) {
      case "user-manager": {
        let t = (await se(e.user.uid, Oi, e.accountFiles))?.name ?? e.env.USER;
        return t !== void 0 && t !== "" && (await e.lingering(t)) === !1 ? Qn(t) : void 0;
      }
      case "login-session":
        return `warning: the self-hosted agent proxy runs in a login session, so it stops when that session ends. Run \`${k} run\` as a systemd service`;
      case "other":
        return;
    }
  } catch {
    return;
  }
}
var Oi = async () => {
  return;
};
function Jn(e) {
  return e instanceof M || e instanceof nft || e instanceof Q$n || e instanceof q || q5a(e);
}
async function Ti(e, n) {
  let t = Vas(e),
    i = Ke(),
    o = Bn(n, i),
    r = (f) => n.err(`${k}: ${f}`);
  r(`self-hosted agent proxy ${o.version}, the version this Claude Code (${n.cliVersion}) pins`),
    await tt(e, n, "then restart the self-hosted agent proxy"),
    await qas(e.keyFile);
  let s;
  try {
    s = await Zn(e, n, i, o, t);
  } catch (f) {
    if (Jn(f)) throw f;
    let g = Y5a(f) ? Ai + Math.floor(Math.random() * bi) : Ge;
    return (
      r(`${W(f)}. Exiting in ${Math.round(g / 1000)}s, so restarts do not crowd the API`),
      await n.sleep(g),
      1
    );
  }
  if (s.downloaded) r(`downloaded it to ${h(J(s.binaryPath))}`);
  await Fn(s.layout, o.version);
  let a = await _i(n);
  if (a !== void 0) n.alert(`${k}: ${a}`);
  let u = n.exec(s.binaryPath, [s.binaryPath], { ...n.env, [rzt]: e.keyFile, [mor]: t }),
    c = `could not start self-hosted agent proxy ${o.version}: ${u === void 0 ? "this platform cannot replace a process" : d(u)}`;
  if (u === void 0 || ["EACCES", "EPERM", "ENOEXEC"].includes(b(u) ?? ""))
    throw new M(
      `${c}. Keep ${h(Be(n))} on a file system that allows running programs, or set XDG_DATA_HOME to one`,
    );
  return (r(`${c}. Exiting in ${Ge / 1000}s`), await n.sleep(Ge), 1);
}
async function et(e, n = "the agent proxy key") {
  let t;
  try {
    t = await z(e);
  } catch (o) {
    return b(o) === "ENOENT" ? void 0 : `cannot read ${e} (${b(o) ?? "error"})`;
  }
  let i = `${e}, which holds ${n},`;
  if (!t.isDirectory()) return `${i} is a link or not a folder. Make it a real folder of root's`;
  if (t.uid !== 0 || (t.mode & 18) !== 0)
    return `${i} is not root's or can be written by others, so another user could swap what it holds. Make it root's and writable by root alone (chown root and chmod go-w)`;
  return;
}
async function Li(e, n) {
  let t = await z(e).catch(() => {
    return;
  });
  if (t === void 0) return;
  if (!t.isFile()) return { kind: "link", message: `${e} is a link or not a file` };
  if (t.uid !== 0 && n.uid !== void 0 && t.uid !== n.uid)
    return {
      kind: "open",
      message: `${e} is owned by uid ${t.uid}; it must be ${n.name}'s own at 600`,
    };
  if ((t.mode & 63) !== 0)
    return {
      kind: "open",
      message: `${e} is open to other accounts; it must be ${n.name}'s own at 600`,
    };
  return;
}
async function Ci(e, n) {
  return (await et(J(e))) ?? (await Li(e, n))?.message;
}
function Fi({ host: e, port: n }) {
  return `${e.includes(":") ? `[${e}]` : e}:${n}`;
}
function nt(e) {
  return `this Claude Code's pinned version: ${We(e) ?? "none in this build"}`;
}
async function tt(e, n, t) {
  if (!n.isRoot) return;
  let i = rt(Object.keys(n.env), (r) => n.env[r]),
    o = await qe(n, [me(e.keyFile), ...i.paths], i.log);
  if (o !== void 0) throw new M(`${o.problem}, ${o.reason}. ${o.fix}, ${t}`);
}
async function qe(e, n = [], t, i = it((r) => e.env[r]), o = e.claudeCommand) {
  let r = o.filter((u) => !u.startsWith("-")),
    s = await re([...r, ...i, ...n]);
  if (s !== void 0)
    return {
      problem: s.message,
      reason: "so another account could change what root runs or reads",
      fix: s.elsewhere ? "Use a path only root can change" : "Make it root's alone",
    };
  let a = t === void 0 ? void 0 : await on(t);
  return a === void 0
    ? void 0
    : {
        problem: a.message,
        reason: "so another account could aim root's log at another file",
        fix: `Unset ${Z} to log to the journal, or name a file in a folder only root can write, such as /var/lib/agent-proxy`,
      };
}
function it(e) {
  return ["XDG_DATA_HOME", "XDG_CONFIG_HOME"].flatMap((n) => {
    let t = e(n);
    return t !== void 0 && Ve(t) ? [t] : [];
  });
}
function rt(e, n) {
  let t = [];
  for (let i of C(e).sort()) {
    let r =
      Ii.has(i) || (/^SELF_HOSTED_AGENT_PROXY_\w+_FILE$/.test(i) && i !== rzt && i !== Z)
        ? n(i)?.trim()
        : void 0;
    if (r) t.push(...(i === "SSL_CERT_DIR" ? r.split(":").filter((s) => s !== "") : [r]));
  }
  return { paths: t, log: n(Z)?.trim() || void 0 };
}
function ot(e) {
  return [...e.matchAll(/^[ \t]*(?:export[ \t]+)?(\w+)[ \t]*=(.*)$/gm)].map((n) => {
    let t = (n[2] ?? "").trim();
    return [n[1] ?? "", /^(["'])(.*)\1$/.exec(t)?.[2] ?? t];
  });
}
function Ni(e) {
  let n = new Map();
  for (let t of e.matchAll(/(?:^|[\s"])(\w+)=/g)) {
    let i = t[1] ?? "",
      o = he(e, i);
    if (o !== void 0) n.set(i, o);
  }
  return n;
}
var Ii = new Set([
  mi,
  "SSL_CERT_FILE",
  "SSL_CERT_DIR",
  "GOOGLE_APPLICATION_CREDENTIALS",
  "AWS_CONFIG_FILE",
  "NODE_EXTRA_CA_CERTS",
  "AWS_SHARED_CREDENTIALS_FILE",
  "AWS_WEB_IDENTITY_TOKEN_FILE",
  "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
  "AWS_CA_BUNDLE",
]);
function st(e, n) {
  return e.elsewhere === void 0
    ? `readable at ${n}`
    : `at ${n}, ${h(e.elsewhere.account)}'s to read`;
}
function at(e) {
  let n = h(e.account);
  return `not checked from this login, since the self-hosted agent proxy runs as ${n}: its cache, the key's contents, the API and its Claude settings. Check them with \`sudo -u ${U(n)} -H ${h(U(e.program))} self-hosted-agent-proxy doctor\``;
}
async function ct(e, n, t) {
  let i = t.unit?.user ?? "";
  if (!ze(i)) return { state: "not root", user: i };
  let o = (f, g, m) => ({
      when: f,
      key:
        e.keyFileFlag === void 0
          ? me(t.unit === void 0 ? "." : "/", g(rzt)?.trim() || ee(n))
          : me(e.keyFileFlag),
      xdg: it(g),
      files: rt(m, g),
    }),
    r = [];
  if (t.unit !== void 0) {
    let f = Ni(t.unit.environment);
    for (let g of t.unit.environmentFiles) {
      let m = await ye(g, "utf8").catch(() => "");
      for (let [P, E] of ot(m)) f.set(P, E);
    }
    r.push(o("next start", (g) => f.get(g), f.keys()));
  }
  let s = t.running;
  if (s !== void 0) {
    let f = o("running now", (m) => s.get(m), s.keys()),
      g = (m) => [m.key, m.files.log ?? "", ...m.xdg, "", ...m.files.paths].join("\x00");
    if (!r.some((m) => g(m) === g(f))) r.push(f);
  }
  if (r.length === 0) r.push(o(void 0, (f) => n.env[f], Object.keys(n.env)));
  let a = t.unit?.program,
    u =
      a === void 0
        ? void 0
        : a === n.claudeCommand[0] && n.claudeCommand.length > 1
          ? n.claudeCommand
          : [a];
  for (let { when: f, key: g, xdg: m, files: P } of r) {
    let E = await qe(n, [g, ...P.paths], P.log, m, u);
    if (E !== void 0) return { state: "refused", refused: E, when: f };
  }
  let c = t.unit === void 0 ? void 0 : await re(t.unit.environmentFiles);
  return c === void 0 ? { state: "passed" } : { state: "unit file", refusal: c };
}
class Q extends M {
  problem;
  constructor(e) {
    super(`${e}, so another account could read or redirect what ${k} sends`);
    this.problem = e;
  }
}
function ut(e) {
  return ["NODE_EXTRA_CA_CERTS", "SSL_CERT_FILE", "SSL_CERT_DIR"].flatMap((n) =>
    (e(n)?.trim() ?? "").split(n === "SSL_CERT_DIR" ? ":" : "\x00").filter((t) => t !== ""),
  );
}
async function Di(e) {
  if (!e.isRoot) return;
  let n = e.env.CLAUDE_CONFIG_DIR?.trim(),
    t = n || R(e.user.home, ".claude");
  return (
    await qe(e, [
      t,
      R(t, "settings.json"),
      R(n || e.user.home, ".claude.json"),
      R(t, ".config.json"),
      ...ut((i) => e.env[i]),
    ])
  )?.problem;
}
async function lt(e) {
  let n = await Di(e);
  if (n !== void 0) throw new Q(n);
  let t = await e.prepareNetwork();
  if (e.isRoot) {
    let i = await re(ut((o) => t[o]));
    if (i !== void 0) throw new Q(i.message);
  }
}
function ft(e) {
  return `${e.message}, so another account could set what root runs; \`run\` does not check this file. ${e.elsewhere ? "Use a path only root can change" : "Make it and every folder above it root's alone"}`;
}
var gt = "only root can change this claude, the key, and the files the proxy's settings name";
async function Ui(e, n) {
  let t = Ke(),
    i = Bn(n, t);
  await tt(e, n, "then run download again");
  let { binaryPath: o, downloaded: r } = await Zn(e, n, t, i, Vas(e));
  return (
    n.out(
      `${k}: ${r ? "downloaded" : "already cached:"} self-hosted agent proxy ${i.version} in ${h(J(o))}`,
    ),
    0
  );
}
function ze(e) {
  return e === "" || e === "root" || e === "0";
}
async function Mi(e, n) {
  let t = await je(e);
  if (n !== void 0 && !ze(n.user) && n.user !== t?.name && n.user !== String(t?.uid)) {
    if (/^\d+$/.test(n.user)) {
      let o = Number(n.user);
      return { name: (await se(o, e.getent, e.accountFiles))?.name ?? n.user, uid: o };
    }
    let i = await an(n.user, e.getent, e.accountFiles);
    return typeof i === "string" ? { name: n.user, uid: void 0 } : { name: i.name, uid: i.uid };
  }
  return { name: t?.name ?? "the login", uid: t?.uid ?? e.user.uid };
}
async function Gi(e) {
  for (let n of ["system", "user"]) {
    let t = await e
        .systemctl([
          ...(n === "user" ? ["--user"] : []),
          "show",
          `${Me}.service`,
          Dn,
          "--property=User",
        ])
        .catch(() => {
          return;
        }),
      i = t?.code === 0 ? Un(n, t.stdout) : void 0;
    if (t !== void 0 && i !== void 0)
      return { ...i, user: /^User=(.*)$/m.exec(t.stdout)?.[1]?.trim() ?? "" };
  }
  return;
}
async function Hi(e, n) {
  if (n <= 0) return;
  let t = await ye(R(e.proc, String(n), "environ"), "utf8").catch(() => {
    return;
  });
  if (t === void 0) return;
  let i = new Map();
  for (let o of t.split("\x00")) {
    let r = o.indexOf("=");
    if (r > 0) i.set(o.slice(0, r), o.slice(r + 1));
  }
  return i;
}
async function Xi(e, n) {
  let t = h(n.name),
    i = `make it ${t}'s own at 600`,
    o;
  try {
    o = await Xn(e);
  } catch (r) {
    return b(r) === "ENOENT"
      ? { problem: `no key at ${e}; install it there and ${i}` }
      : {
          unchecked: `cannot look at ${e} from this login (${b(r) ?? "error"}); run doctor as ${t}`,
        };
  }
  if (n.uid === void 0)
    return {
      unchecked: `the proxy's account ${t} could not be looked up, so who can read ${e} was not checked`,
    };
  if (!o.isFile()) return { problem: `${e} is not a file; ${i}` };
  if (o.uid === n.uid) {
    if ((o.mode & 63) !== 0)
      return { problem: `${e} is open to other accounts; it must be ${t}'s own at 600` };
    return (o.mode & 256) !== 0
      ? {}
      : {
          problem: `${e} is ${t}'s at ${(o.mode & 511).toString(8).padStart(3, "0")}, which ${t} cannot read; ${i}`,
        };
  }
  if ((o.mode & 63) === 0)
    return {
      problem: `${e} is uid ${o.uid}'s at ${(o.mode & 511).toString(8)}, so ${t}, the proxy's account, cannot read it; ${i}`,
    };
  return {
    unchecked: `${e} is uid ${o.uid}'s and open to its group or others, which ${t} may be among; run doctor as ${t}`,
  };
}
async function ht(e, n, t) {
  let i = jn(n),
    o = ke(Be(n), i),
    r = We(n),
    s = await Gi(n),
    a = await Mi(n, s),
    u =
      s !== void 0 && !n.isRoot && !ze(s.user) && a.uid !== n.user.uid
        ? { account: a.name, program: s.program ?? "claude" }
        : void 0,
    { versions: c, problem: f } = await ki(o),
    g;
  if (u === void 0 && r !== void 0 && t !== void 0 && f === void 0)
    try {
      let A = Ae(n.pinned, r, t);
      if (!c.includes(r))
        g = {
          passed: !1,
          line: `pinned version: ${r} is not cached; \`${Hn(e, n)}\` downloads it`,
        };
      else {
        await de(o.root, i), await De({ layout: o, release: A });
        let l = await Ln(o, A);
        g = {
          passed: l === void 0,
          line:
            l === void 0
              ? `pinned version: ${r} cached, sha256 ${A.binary.sha256.slice(0, 12)}\u2026, matching this Claude Code's hash for it, with its license texts`
              : `pinned version: ${r} cached, but ${l}. \`${Hn(e, n)}\` restores them`,
        };
      }
    } catch (A) {
      g = { passed: !1, line: `pinned version: ${W(A)}` };
    }
  let m = e.keyFile === ee(n) ? await Ci(e.keyFile, a) : void 0,
    P = u === void 0 ? {} : await Xi(e.keyFile, a),
    E =
      m ??
      (u !== void 0
        ? P.problem
        : await qas(e.keyFile).then(
            () => {
              return;
            },
            (A) => W(A),
          ));
  return {
    elsewhere: u,
    pin: r,
    layout: o,
    cached: c,
    cacheProblem: f,
    pinCache: g,
    key: E,
    keyUnchecked: P.unchecked,
    unit: s,
    running: s === void 0 ? void 0 : await Hi(n, s.mainPid),
    runningVersions: [...(await Ue(o, n.proc))].sort(),
  };
}
function xe(e, n, t) {
  return (e.running?.get(t) ?? (e.unit && he(e.unit.environment, t)) ?? n.env[t])?.trim() || void 0;
}
function mt(e, n) {
  let t = xe(e, n, Z);
  if (t !== void 0) return `Logs: ${h(t)}`;
  return e.unit === void 0
    ? void 0
    : `Logs: journalctl ${e.unit.kind === "user" ? "--user " : ""}-u ${Me} -f`;
}
function pt(e) {
  let n = e.runningVersions.filter((t) => t !== e.pin);
  if (e.pin === void 0 || n.length === 0) return;
  return `running ${n.join(", ")}, pinned ${e.pin}, restart`;
}
function wt(e) {
  return e.unit === void 0
    ? "service: systemd has no agent-proxy service, for the system or for you"
    : `service: ${h(e.unit.fragmentPath)} (${e.unit.kind}, ${e.unit.active})`;
}
async function yt(e, n) {
  let t = new Set(
      [
        ...Object.keys(n.env),
        ...(e.running?.keys() ?? []),
        ...(e.unit?.environment.match(/SELF_HOSTED_AGENT_PROXY_\w+_FILE/g) ?? []),
      ].filter((o) => /^SELF_HOSTED_AGENT_PROXY_\w+_FILE$/.test(o) && o !== rzt && o !== Z),
    ),
    i = [];
  for (let o of [...t].sort()) {
    let r = xe(e, n, o);
    if (r !== void 0) {
      let s = await we(r, pe.R_OK).then(
        () => !0,
        () => !1,
      );
      i.push(`${o}: ${h(r)}${s ? "" : " (this user cannot read it)"}`);
    }
  }
  return i;
}
async function Vi(e, n) {
  let t = Ke(),
    i = await ht(e, n, t),
    o = [zn(n), nt(n), i.elsewhere === void 0 ? `cache: ${h(i.layout.root)}` : at(i.elsewhere)];
  if (n.isRoot) {
    let c = await ct(e, n, i);
    o.push(
      c.state === "passed"
        ? `run as root: ${gt}`
        : c.state === "not root"
          ? `run as root: not checked: the proxy runs as ${h(c.user)}; run status as ${h(c.user)}`
          : c.state === "unit file"
            ? `run as root: service EnvironmentFile: ${h(ft(c.refusal))}`
            : `run as root${c.when === void 0 ? "" : ` (${c.when})`}: refused: ${h(`${c.refused.problem}, ${c.refused.reason}. ${c.refused.fix}`)}`,
    );
  }
  if (i.cacheProblem !== void 0) o.push(`cached versions: ${i.cacheProblem}`);
  else if (i.pinCache !== void 0) o.push(i.pinCache.line);
  let r = i.cached.filter((c) => c !== i.pin);
  o.push(
    ...(i.elsewhere === void 0
      ? [`other cached versions: ${r.length === 0 ? "none" : r.join(", ")}`]
      : []),
    `agent proxy key: ${i.key ?? (i.keyUnchecked === void 0 ? st(i, e.keyFile) : `not checked: ${i.keyUnchecked}`)}`,
    ...(await yt(i, n)),
    wt(i),
  );
  let s = pt(i);
  if (s !== void 0) o.push(s);
  let a = await wmi(Smi(xe(i, n, hor)), n.localGet);
  o.push(`proxy on this machine: ${bmi(a)}`);
  let u = mt(i, n);
  if (u !== void 0) o.push(u);
  return o.join(`
`);
}
function Yi(e, n) {
  return `${e ? "\u2713" : "\u2717"} ${n}`;
}
async function Ki(e, n) {
  for (let t of (e.env.PATH ?? "").split(":")) {
    if (t === "") continue;
    let i = R(t, n);
    if (
      await we(i, pe.X_OK).then(
        () => !0,
        () => !1,
      )
    )
      return i;
  }
  return;
}
async function Wi(e, n) {
  let t = [],
    i = [],
    o = Kn();
  t.push({ passed: o !== void 0, line: `platform: ${o ?? "linux-x64 (not published)"}` });
  let r = await ht(e, n, o);
  if (n.isRoot) {
    let l = await ct(e, n, r);
    if (l.state === "not root")
      i.push(
        `  run as root: not checked: the proxy runs as ${h(l.user)}; run doctor as ${h(l.user)}`,
      );
    else
      t.push({
        passed: l.state === "passed",
        line:
          l.state === "passed"
            ? `run as root: ${gt}`
            : l.state === "unit file"
              ? `run as root: service EnvironmentFile: ${h(ft(l.refusal))}`
              : `run as root${l.when === void 0 ? "" : ` (${l.when})`}: ${h(`${l.refused.problem}, ${l.refused.reason}; ${l.when === "running now" ? "the running proxy uses it until a restart" : "`run` refuses to start"}. ${l.refused.fix}`)}`,
      });
  }
  if (
    (i.push(
      `  ${zn(n)}`,
      `  ${nt(n)}`,
      `  ${r.elsewhere === void 0 ? `cache: ${h(r.layout.root)}` : at(r.elsewhere)}`,
    ),
    r.elsewhere !== void 0)
  );
  else if (r.cacheProblem !== void 0) t.push({ passed: !1, line: `cache: ${r.cacheProblem}` });
  else if (r.pin === void 0) t.push({ passed: !1, line: `pinned version: ${Wn(n)}` });
  else if (r.pinCache !== void 0) t.push(r.pinCache);
  let s = r.cached.filter((l) => l !== r.pin);
  if (r.elsewhere === void 0)
    i.push(`  other cached versions: ${s.length === 0 ? "none" : s.join(", ")}`);
  let a = await je(n);
  if (a === void 0)
    t.push({
      passed: !1,
      line: `login: no account has uid ${n.user.uid} (getent passwd, then /etc/passwd)`,
    });
  else t.push({ passed: !0, line: `login: ${h(a.name)} (uid ${a.uid}, gid ${a.gid})` });
  if (r.key !== void 0 || r.keyUnchecked === void 0)
    t.push({ passed: r.key === void 0, line: `agent proxy key: ${r.key ?? st(r, e.keyFile)}` });
  if (r.keyUnchecked !== void 0) i.push(`  agent proxy key: not checked: ${r.keyUnchecked}`);
  for (let l of await yt(r, n)) i.push(`  ${l}`);
  let u = await lt(n).then(
    () => {
      return;
    },
    (l) => l,
  );
  if (u instanceof Q)
    t.push({ passed: !1, line: `API and update host: not checked, since ${h(u.message)}` });
  else if (o !== void 0 && r.key === void 0 && r.elsewhere === void 0)
    try {
      if (u !== void 0) throw u;
      let l = Vas(e);
      await qn(e, n, l)(),
        t.push({
          passed: !0,
          line: `API: ${new URL(l).host} answered and took the agent proxy key`,
        });
    } catch (l) {
      t.push({ passed: !1, line: `API: ${W(l)}` });
    }
  if (!(u instanceof Q))
    try {
      if (u !== void 0) throw u;
      let l = new URL(await n.updateHost.url()).host,
        S = await n.updateHost.probe();
      t.push({
        passed: S === void 0,
        line:
          S === void 0
            ? `update host: ${l} answered, so \`claude update\` can reach it`
            : `update host: ${l} did not answer (${S}), so \`claude update\` cannot move the pin from this machine`,
      });
    } catch (l) {
      t.push({ passed: !1, line: `update host: ${W(l)}` });
    }
  if (r.elsewhere !== void 0);
  else if (!n.isRoot || u === void 0) {
    let l =
        r.unit === void 0
          ? "this process's environment or your Claude settings"
          : "your Claude settings",
      S =
        (r.unit === void 0 && Le(n.env.DISABLE_AUTOUPDATER)) ||
        (await n.autoUpdater.disabledInSettings());
    t.push({
      passed: S,
      line: S
        ? `DISABLE_AUTOUPDATER is set in ${l}`
        : `DISABLE_AUTOUPDATER is not set in ${l}, so Claude Code updates itself and the proxy moves to a new pin at its next restart. Set it under env in this account's ~/.claude/settings.json, or in a container's environment`,
    });
  } else
    t.push({
      passed: !1,
      line: "DISABLE_AUTOUPDATER: not checked, since root loads no Claude settings until a request can go out",
    });
  let c = await Ki(n, "claude"),
    f = n.claudeCommand[0];
  if (r.elsewhere !== void 0);
  else if (c !== void 0 && f !== void 0 && n.claudeCommand.length === 1) {
    let l = (await Xe(c).catch(() => c)) === (await Xe(f).catch(() => f));
    t.push({
      passed: l,
      line: l
        ? `PATH: the first claude is this one (${h(c)})`
        : `PATH: the first claude is ${h(c)}, not this one, so \`claude update\` may update another claude than the proxy runs`,
    });
  } else if (c === void 0)
    i.push(
      `  PATH: no claude on this login's PATH, so update this one by its full path: ${h(n.claudeCommand.map(U).join(" "))} update`,
    );
  if ((i.push(`  ${wt(r)}`), r.unit !== void 0)) {
    let l = r.unit.program,
      S =
        l !== void 0 &&
        !l.split("/").includes("versions") &&
        (r.elsewhere !== void 0 ||
          (await we(l, pe.X_OK).then(
            () => !0,
            () => !1,
          )));
    if (
      (t.push({
        passed: S,
        line: S
          ? `service ExecStart: ${h(l)}`
          : `service ExecStart: ${h(l ?? "none")} is missing or inside a versions folder, which an update removes. Point it at the claude launcher, ${h(n.claudeCommand.join(" "))}`,
      }),
      r.unit.kind === "user" && a !== void 0)
    ) {
      let y = await n.lingering(a.name);
      if (y !== void 0)
        t.push({
          passed: y,
          line: y
            ? `lingering is on for ${h(a.name)}, so the user service runs with no login`
            : Qn(a.name).replace(/^warning: /, ""),
        });
    }
    let N = new Set(),
      H = !1,
      X = r.unit.kind;
    for (let y of r.unit.environmentFiles) {
      let Ze = await $i(n, y),
        Qe = Ze ? await et(J(Vn(n)), "the proxy's network settings file") : await Pi(y, a?.uid);
      if (Qe !== void 0) t.push({ passed: !1, line: `service EnvironmentFile: ${h(Qe)}` });
      let _ = Ze ? await xi(y, a?.uid, X) : void 0;
      if (_?.state === "bad")
        t.push({ passed: !1, line: `service EnvironmentFile: ${h(_.message)}` });
      if (_?.state === "unchecked") i.push(`  service EnvironmentFile: ${h(_.message)}`);
      let Pt = await ye(y, "utf8").catch((Pe) => {
        let te = b(Pe),
          $e = te === "EACCES" || te === "EPERM",
          Qi = "its settings are checked through the running proxy's own environment";
        if ($e && X === "system" && _?.state === "good")
          (H = !0),
            i.push(
              `  service EnvironmentFile: ${h(y)}: only root can read it, as intended; its settings are checked through the running proxy's own environment`,
            );
        else if ($e && (_?.state === "bad" || _?.state === "unchecked")) H = !0;
        else if ($e && X === "system" && _ === void 0)
          (H = !0),
            i.push(
              `  service EnvironmentFile: ${h(y)} cannot be read by this login; its settings are checked through the running proxy's own environment`,
            );
        else
          t.push({
            passed: !1,
            line: `service EnvironmentFile: ${h(y)} ${te === "ENOENT" ? "is missing" : `cannot be read (${te ?? "error"})`}`,
          });
        return "";
      });
      for (let [Pe] of ot(Pt)) N.add(Pe);
    }
    let xt = r.unit,
      ne = pi.filter(
        (y) =>
          Ve(n.env[y]) &&
          (r.running !== void 0
            ? !r.running.has(y)
            : !H && he(xt.environment, y) === void 0 && !N.has(y)),
      );
    if (ne.length > 0)
      t.push({
        passed: !1,
        line: `network settings: ${ne.join(", ")} ${ne.length === 1 ? "is" : "are"} set here but not for the proxy. Add ${ne.length === 1 ? "it" : "them"} to the service's EnvironmentFile=`,
      });
  }
  if (["ALL_PROXY", "all_proxy", "NODE_EXTRA_CA_CERTS"].some((l) => Ve(n.env[l])))
    i.push(`  ${wi}`);
  let g = pt(r);
  if (g !== void 0) t.push({ passed: !1, line: g });
  let m = Smi(xe(r, n, hor)),
    P = await wmi(m, n.localGet),
    E = `proxy on this machine (${Fi(m)}): ${bmi(P)}`;
  if (P === "not_probed") i.push(`  ${E}`);
  else t.push({ passed: P === "ready", line: E });
  let A = mt(r, n);
  if (A !== void 0) i.push(`  ${A}`);
  return {
    text: [...t.map((l) => Yi(l.passed, l.line)), ...i].join(`
`),
    ok: t.every((l) => l.passed),
  };
}
async function Bi(e, n) {
  let t = { ...n, out: He(n.out), err: He(n.err), alert: He(n.alert) },
    i = e[0] === "run" ? ge : 2,
    o;
  try {
    o = G5a(e, t.env, ee(t));
  } catch (r) {
    return (
      t.err(`${k}: ${d(r)}
Run '${k} --help' for usage.`),
      i
    );
  }
  if (o.help || o.command === void 0) return (t.out(Ri), 0);
  try {
    switch (o.command) {
      case "run":
        return await Ti(o, t);
      case "download":
        return await Ui(o, t);
      case "status":
        return (t.out(await Vi(o, t)), 0);
      case "doctor": {
        let { text: r, ok: s } = await Wi(o, t);
        return (t.out(r), s ? 0 : 1);
      }
    }
  } catch (r) {
    return (t.err(`${k}: ${W(r)}`), r instanceof nft ? i : Jn(r) ? ge : 1);
  }
}
function He(e) {
  return (n) => {
    try {
      e(As(n));
    } catch {}
  };
}
function W(e) {
  let n = d(e);
  return e instanceof x || e instanceof w || e instanceof z6 || b(e) !== void 0 ? h(n) : n;
}
function ji() {
  let { cmd: e, prefixArgs: n } = $ke();
  return [e, ...n];
}
async function fo(e, n, t, i) {
  let o = await Bi(e, Zi(i, n, t));
  process.exit(o);
}
async function qi(e) {
  for (let n of ["/usr/bin", "/bin"]) {
    let t = R(n, e);
    if (
      await we(t, pe.X_OK).then(
        () => !0,
        () => !1,
      )
    )
      return t;
  }
  return R("/usr/bin", e);
}
async function zi(e, n) {
  let t = await dt("/usr/bin/getent", [e, n], { timeout: 3000, cwd: "/" });
  return t.code === 0 ? Co(t.stdout) || void 0 : void 0;
}
function Zi(e, n, t) {
  let i = async (r, s) => (await t()).openReleaseFile(r, s),
    o = e.INVOCATION_ID !== void 0;
  return {
    env: { ...e },
    isRoot: process.geteuid?.() === 0,
    cliVersion: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
    claudeCommand: ji(),
    pinned: In,
    api: async (r) => (await t()).firstPartyApiRequest(r),
    localGet: z5a,
    download: (r, s, a) => J5a(r, s, a, i),
    out: (r) =>
      Y(
        1,
        `${r}
`,
      ),
    err: (r) =>
      Y(
        2,
        `${r}
`,
      ),
    alert: (r) =>
      Y(
        2,
        `${o ? "<3>" : ""}${li(2) ? `\x1B[31m${r}\x1B[0m` : r}
`,
      ),
    user: { home: e.HOME || ui(), uid: process.geteuid?.() ?? -1 },
    getent: zi,
    proc: "/proc",
    inContainer: async () =>
      e.container !== void 0 ||
      (
        await Promise.all(
          ["/.dockerenv", "/run/.containerenv"].map((r) =>
            z(r).then(
              () => !0,
              () => !1,
            ),
          ),
        )
      ).includes(!0),
    lingering: (r) =>
      z(R("/var/lib/systemd/linger", r)).then(
        () => !0,
        (s) => (b(s) === "ENOENT" ? !1 : void 0),
      ),
    systemctl: async (r) => {
      let s = await dt(await qi("systemctl"), r, { timeout: 1e4, cwd: "/" });
      return { code: s.code, stdout: s.stdout, stderr: s.stderr };
    },
    sleep: G,
    prepareNetwork: async () => (await t()).prepareNetwork(n),
    exec: (r, s, a) => Jyr(r, s, a),
    autoUpdater: { disabledInSettings: async () => (await t()).autoUpdaterDisabledInSettings() },
    updateHost: {
      url: async () => (await t()).UPDATE_URL,
      probe: async () => (await t()).probeUpdateHost(),
    },
  };
}
export { fo as selfHostedAgentProxyMain };
