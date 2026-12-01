// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ip, RCn } from "/$bunfs/root/chunk-0xh61m10.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ut, nm, t, y, e8 } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { Gse, TVo, MPn, I8e, Git, Z0, D8e, dD } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { o, M, ce, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { m1, zXe, vf } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { lYe, Ex, TN } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wp } from "/$bunfs/root/chunk-mf6byc4a.js";
import { rMn, Cd, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Ege, vs, tr } from "/$bunfs/root/chunk-w7t30t52.js";
import { GVt } from "/$bunfs/root/chunk-q6np2yrq.js";
import { rN, oKi, WF, hDo, O5n } from "/$bunfs/root/chunk-80fdvzwc.js";
import { _js } from "/$bunfs/root/chunk-nmxv13n0.js";
import { zp, QSs, rzn, hgr } from "/$bunfs/root/chunk-fq4v2wyv.js";
import { aul, lul, Yv, LSs, ZPi, ugr, cul, HSs } from "/$bunfs/root/chunk-3za12arx.js";
import { rMi, Zgr, qfl } from "/$bunfs/root/chunk-qkfnq2xq.js";
import { tyr } from "/$bunfs/root/chunk-hpwpww6x.js";
import { EMi } from "/$bunfs/root/chunk-9dzn501b.js";
import { bK, qk, z0, QJ } from "/$bunfs/root/chunk-5geg76xb.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var cs = (e) => (e.kind === "needs-manifest" ? e.draft : void 0);
import { realpath as Xi } from "fs/promises";
import { join as Qi, resolve as Ji } from "path";
import { dirname as gs, join as hs } from "path";
var ke = rN(gs(hs(Ip)));
function Ue(e) {
  let r = e instanceof Error ? e.cause : void 0;
  return [d(e), typeof r === "string" ? r : ""].filter(Boolean);
}
var Ovo = (e) => e.catch((r) => Yv("unreadable", Ue(r)));
import { rm as xs } from "fs/promises";
var bs = 3;
var ys = 100;
async function Y(e, r = bs) {
  let i = await xs(e, { recursive: !0, force: !0 }).then(
    () => {
      return;
    },
    (n) => n,
  );
  if (i === void 0) return;
  if (r > 0) return (await G(ys), Y(e, r - 1));
  t(`A copy made to validate a plugin could not be removed: ${b(i) ?? "no code"}`, {
    level: "warn",
  });
}
var F = () => Error("The copy to validate was ended as the process ends");
var J = (e, r) => e.path.localeCompare(r.path, "en");
import { readdir as Vs } from "fs/promises";
import { join as Xs } from "path";
import { lstat as Ss } from "fs/promises";
var Rs = (e) =>
  (e.isSymbolicLink() && "link") ||
  (e.isDirectory() && "folder") ||
  (e.isFile() && "file") ||
  "special";
async function _s(e) {
  let r = await Ss(e);
  return { path: e, kind: Rs(r), bytes: r.size, mode: r.mode, links: r.nlink };
}
var ee = 32;
import { join as Ls } from "path";
var He = ".gitignore";
import { join as Es } from "path";
var We = (e) =>
  e
    .split(/\r?\n/)
    .map((r, i) => ({ line: r, named: `line ${i + 1}: ${r}` }))
    .find((r) => TVo(r.line) !== null)?.named;
import { lstat as Os } from "fs/promises";
var Ps = Object.freeze(["ENOENT", "ENOTDIR"]);
var qe = (e) => Ps.includes(b(e) ?? "");
var As = (e) =>
  Os(e).then(
    () => Promise.reject(Error("A .gitignore here cannot be read")),
    (r) => (qe(r) ? "" : Promise.reject(r)),
  );
async function Ge(e) {
  let r = Es(e, He),
    i = (await z0(r)) ?? (await As(r)),
    n = We(i);
  if (n !== void 0) throw Error("A .gitignore line cannot be read", { cause: `${r} ${n}` });
  let a = MPn(i);
  return a.length > 0 ? [{ base: e, rules: Gse().add(a) }] : [];
}
async function ws(e, r) {
  let i = Ls(e, He);
  if (r.some((a) => a.path === i && a.kind === "file" && a.links > 1))
    throw Error("A .gitignore here cannot be read", { cause: i });
  return Ge(e);
}
import { relative as Ts } from "path";
var _ = (e, r) => rN(Ts(e, r.path));
import { basename as js } from "path";
import { basename as Ms } from "path";
var _ul = Object.freeze([".mcp.json"]);
var Is = (e, r) => !_ul.includes(r) && (Ex(`/${r}`) || Ex(`/${Ms(e)}/${r}`) || TN(`/${r}`));
import { dirname as Ns, join as ks } from "path";
var Fs = Object.freeze({ file: "", folder: "/", link: "", special: "" });
var Ze = (e, r) =>
  e
    .toReversed()
    .map(({ base: i, rules: n }) => n.test(_(i, r) + Fs[r.kind]))
    .find((i) => i.ignored || i.unignored)?.ignored ?? !1;
function Ds(e, r, i) {
  let n = ks(e, Ip),
    a = Ns(n);
  return (
    !(i.path === n || i.path === a) &&
    (Ze(r.scope, i) ||
      (r.path === a &&
        Ze(
          r.scope.filter((p) => p.base !== a),
          { ...i, path: a, kind: "folder" },
        )))
  );
}
import { basename as sr } from "path";
var Us = [...hDo, ".hg", ".svn", ".jj", ".sl", ".bzr"];
function zs(e) {
  let r = [sr(e.path), ...lYe(sr(e.path))];
  return (
    (e.kind === "folder" && r.some((i) => i.endsWith(".git"))) || r.some((i) => Us.includes(i))
  );
}
var Hs = (e, r, i) =>
  rMi([
    i.kind === "link" && "link",
    i.kind === "special" && "special",
    i.kind === "file" && i.links > 1 && "hard-link",
    js(i.path).includes("\\") && "backslash",
    zs(i) && "never",
    O5n(e, i.path) && "generated",
    Is(e, _(e, i)) && "secret",
    Ds(e, r, i) && "ignored",
  ]);
function Ws(e, r, i) {
  let n = Hs(e, r, i);
  return n === void 0 ? [] : [{ path: _(e, i), why: n }];
}
var pr = 33188;
var Ks = 73;
var Sul = 33261;
function qs(e) {
  return (e.mode & Ks) !== 0 ? Sul : pr;
}
var $s = (e, r) => ({ path: _(e, r), bytes: r.bytes, mode: qs(r) });
function Gs(e, r, i) {
  let n = i.flatMap((m) => Ws(e, r, m)),
    a = new Set(n.map((m) => m.path)),
    p = i.filter((m) => !a.has(_(e, m)));
  return {
    files: p.filter((m) => m.kind === "file").map((m) => $s(e, m)),
    leftOut: n,
    folders: p.filter((m) => m.kind === "folder").map((m) => ({ path: m.path, scope: r.scope })),
  };
}
async function Qs(e, r) {
  let i = Hl(ee, (a) => _s(Xs(r.path, a))),
    n = await Promise.all((await Vs(r.path)).toSorted().map(i));
  return Gs(e, { path: r.path, scope: r.scope.concat(await ws(r.path, n)) }, n);
}
import { lstat as Js } from "fs/promises";
import { join as Zs } from "path";
var ei = (e) =>
  Js(Zs(e, ".git")).then(
    () => !0,
    (r) => (qe(r) ? !1 : Promise.reject(r)),
  );
async function ri(e) {
  let r = _js(e);
  for (let [i, n] of r.entries()) if (await ei(n)) return r.slice(1, i + 1).toReversed();
  return [];
}
var oi = async (e) => (await Promise.all((await ri(e)).map(Ge))).flat();
async function ie(e) {
  let r = [],
    i = [],
    n = [{ path: e, scope: await oi(e) }];
  for (let a of n) {
    if (r.length > ZPi) break;
    let m = await Qs(e, a);
    r.push(...m.files), i.push(...m.leftOut), n.push(...m.folders);
  }
  return { files: r.toSorted(J), leftOut: i.toSorted(J) };
}
import { mkdir as Pi, mkdtemp as vi } from "fs/promises";
import { basename as Oi, join as Fr } from "path";
import { mkdir as hi, writeFile as bi } from "fs/promises";
import { dirname as yi, join as Lr } from "path";
var xr = 448;
var si = 384;
import { join as gi } from "path";
import { lstat as ni, realpath as ai } from "fs/promises";
var ii = !1;
var _r = 1n;
var Pr = Object.freeze({ bigint: !0 });
async function pi(e, r, i) {
  let n = await ai(r).catch(() => e),
    p = Bs(e, n, ii)
      ? await ni(n, Pr).catch(() => {
          return;
        })
      : void 0;
  return p?.ino === i.ino && p.dev === i.dev && p.nlink === _r;
}
import { open as fi } from "fs/promises";
var mi = Object.freeze(["ENOENT", "ENOTDIR", "ELOOP", "EISDIR"]);
var li = (e) => fi(e, vf()).catch((r) => (mi.includes(b(r) ?? "") ? void 0 : Promise.reject(r)));
import { lstat as ui } from "fs/promises";
import { dirname as di } from "path";
var ci = async (e, r) =>
  (await qk(e, di(r))) === "ok" &&
  (
    await ui(r).catch(() => {
      return;
    })
  )?.isFile() === !0;
async function gOi(e, r) {
  let i = gi(e, r.path),
    a = (await ci(e, i)) ? await li(i) : void 0;
  try {
    let p = await a?.stat(Pr),
      c =
        p?.isFile() === !0 && p.size === BigInt(r.bytes) && p.nlink === _r && (await pi(e, i, p))
          ? await a?.readFile()
          : void 0;
    return c?.length === r.bytes ? c : void 0;
  } finally {
    await a?.close();
  }
}
async function xi(e, r, i) {
  let n = await gOi(e, i);
  if (n === void 0) return;
  return (
    await hi(yi(Lr(r, i.path)), { recursive: !0, mode: xr })
      .then(() => bi(Lr(r, i.path), n, { flag: "wx", mode: si }))
      .catch((a) =>
        Promise.reject(
          Error("A file could not be copied to be validated", {
            cause: `${b(a) ?? ""} ${i.path}`.trim(),
          }),
        ),
      ),
    Qe(n)
  );
}
async function Ri(e, r, i) {
  e.abort(), await r, await i();
}
var Si = (e, r) => Object.fromEntries(e.map((i, n) => [i.path, r[n] ?? ""]));
var _i = (e, r, i) => ({ home: e, dir: r, hashes: i });
async function Ai(e, r) {
  if (nm()) return Promise.reject(F());
  let i = await EMi()
      .then((h) => vi(Fr(h, "claude-publish-")))
      .catch((h) =>
        Promise.reject(
          Error("A folder to validate a copy in could not be made", {
            cause: b(h) ?? (h instanceof Error ? h.cause : void 0) ?? "",
          }),
        ),
      ),
    n = Dl(() => Y(i));
  if (nm()) return (await n(), Promise.reject(F()));
  let a = Fr(i, "copy", Oi(e)),
    p = new AbortController(),
    m = Promise.resolve()
      .then(() => Pi(a, { recursive: !0, mode: xr }))
      .catch(() => {
        return;
      })
      .then(() =>
        Promise.allSettled(
          r.map(
            Hl(ee, (h) =>
              p.signal.aborted
                ? Promise.resolve(void 0)
                : xi(e, a, h).catch((w) => (p.abort(), Promise.reject(w))),
            ),
          ),
        ),
      );
  using c = Ut(() => Ri(p, m, n));
  let g = await m,
    x = g.find((h) => h.status === "rejected"),
    L = r.find((h, w) => g[w]?.status === "fulfilled" && !g[w].value);
  if (
    (await (x === void 0 && L === void 0 && !p.signal.aborted ? void 0 : n()),
    x?.status === "rejected")
  )
    return Promise.reject(x.reason);
  if (p.signal.aborted) return (await n(), Promise.reject(F()));
  if (L !== void 0) return { missed: L.path };
  return _i(
    i,
    a,
    Si(
      r,
      g.map((h) => (h.status === "fulfilled" ? h.value : void 0)),
    ),
  );
}
var yOi = (e) => Yv("changed", [`${e.missed} is not the file that was listed`]);
function Ei(e, r) {
  let i = new Set(e.listing.files.map((n) => n.path));
  return [
    ...e.listing.files
      .filter((n) => !Object.hasOwn(r.hashes, n.path))
      .map((n) => "Among the files to send only since the folder was read: " + n.path),
    ...Object.keys(r.hashes)
      .filter((n) => !i.has(n))
      .map((n) => "No longer among the files to send since the folder was read: " + n),
    ...e.listing.files
      .filter((n) => Object.hasOwn(r.hashes, n.path) && e.hashes[n.path] !== r.hashes[n.path])
      .map((n) => `${n.path} is not the file that was listed`),
  ].slice(0, 1);
}
function Li(e, r) {
  let i = e.kind === "ready" ? Ei(e, r) : [];
  return i.length === 0 &&
    (e.kind !== "ready" || e.listing.files.length === Object.keys(r.hashes).length)
    ? e
    : Yv("changed", i);
}
import { basename as wi } from "path";
var D = (e) =>
  e
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "") || "plugin";
function Ti(e) {
  let r = GVt(D(wi(e)));
  return r?.severity === "error" ? [`${r.message} The name comes from the folder: rename it.`] : [];
}
import { basename as Fi } from "path";
var Mi = (e) => e && Xt(e, aul);
var Ii = "0.1.0";
var jr = (e, r) => `${y({ name: D(Fi(e)), version: Ii, description: Mi(r) }, null, 2)}
`;
var Ni = (e, r) => ({ kind: "needs-manifest", root: e, draft: jr(e, r) });
var ki = (e) => e.flatMap((r) => r.errors.map((i) => `${r.filePath}: ${i.path}: ${Ys(i.message)}`));
import { join as zi } from "path";
var Di = (e) => ({ name: e.name, version: e.version, description: e.description });
var Ui = f(() => u({ name: o(), version: o().optional(), description: o().optional() }));
async function Ci(e) {
  let r = await QJ(zi(e, Ip)),
    i = Ui().safeParse(tt(r.kind === "ok" ? r.content : ""));
  if (r.kind === "absent") return "absent";
  return i.success ? Di(i.data) : "unreadable";
}
function ji(e, r) {
  return e !== void 0 && r !== void 0 ? [[e.path, Qe(r)]] : [];
}
async function wul(e, r, i) {
  let n = await Promise.all(e.map(Hl(ee, r))),
    a = e.find((m, c) => n[c] === void 0);
  return a === void 0 ? n.flatMap((m, c) => i(e[c], m)) : { missed: a.path };
}
async function Bi(e, r) {
  let i = await wul(r, (n) => gOi(e, n), ji);
  return "missed" in i ? i : { hashes: Object.fromEntries(i) };
}
var Yr = (e) => e.files.map((r) => r.path).filter((r) => `/${r}`.endsWith(`/${rN(Ip)}`));
function Xr(e, r) {
  let i = Yr(e);
  if (i.length > 1) return Yv("findings", [`More than one manifest: ${i.join(", ")}`]);
  if (e.files.length > ZPi) return Yv("too-many-files");
  return r > LSs ? Yv("too-large") : void 0;
}
async function Qr(e, r) {
  let i = await ie(e),
    n = i.files.reduce((c, g) => c + g.bytes, 0),
    a = Xr(i, n);
  if (a !== void 0) return a;
  let p = await Bi(e, i.files);
  return "missed" in p
    ? yOi(p)
    : { kind: "ready", root: e, manifest: r, listing: i, bytes: n, hashes: p.hashes };
}
import { basename as ro, dirname as oo } from "path";
var Hi = [
  " ",
  "\t",
  `
`,
  '"',
  "'",
  "(",
];
var Wi = (e) => e.slice(0, 1 + Math.max(...Hi.map((r) => e.lastIndexOf(r))));
function Ki(e, r, i) {
  let n = e.split(r);
  return n
    .slice(0, -1)
    .map((a) => Wi(a) + i)
    .concat(n.at(-1) ?? "")
    .join("");
}
function be(e, r, i) {
  let n = oo(r.dir),
    a = oo(i).replace(/[\\/]$/, "");
  return [`${ro(r.home)}/copy`, `${ro(r.home)}\\copy`].reduce(
    (p, m) => Ki(p, m, a),
    e.replaceAll(n, () => a).replaceAll(zp(n, n.length), () => a),
  );
}
var qi = (e, r, i) =>
  e.map((n) => ({
    ...n,
    filePath: be(n.filePath, r, i),
    errors: n.errors.map((a) => ({ ...a, message: be(a.message, r, i) })),
  }));
function $i(e) {
  return e.kind === "ready" && Yr(e.listing).length === 0 ? Yv("unreadable", [rN(Ip)]) : e;
}
async function Gi(e, r, i) {
  let n = await rzn("publish", r.dir),
    { manifest: a, contents: p } =
      typeof n === "string" ? { manifest: hgr(r.dir, n), contents: [] } : n,
    m = a?.errors.some((Fe) => Fe.code === QSs) ?? !0,
    c = ki(qi(m ? p : [a ?? [], p].flat(), r, e)).concat(m ? Ti(e) : []);
  if (!(m ? await RCn(r.dir) : a?.fileType === "plugin")) return Yv("not-a-plugin");
  if (c.length > 0) return Yv("findings", c);
  let x = await Ci(r.dir);
  if (x === "unreadable") return Yv("unreadable", [rN(Ip)]);
  return x === "absent" ? Ni(e, i) : Li($i(await Qr(e, x)), r);
}
function Vi(e) {
  let r = rN(Ip);
  return e.leftOut.some((n) => n.path === r) ? Yv("unreadable", [r]) : void 0;
}
async function Yi(e, r) {
  let i = await ie(e),
    n =
      Vi(i) ??
      Xr(
        i,
        i.files.reduce((c, g) => c + g.bytes, 0),
      );
  if (n !== void 0) return n;
  let a = await Ai(e, i.files);
  if ("missed" in a) return yOi(a);
  let p = Dl(() => Y(a.home));
  using m = Ut(p);
  if (nm()) return (await p(), Promise.reject(F()));
  try {
    return await Gi(e, a, r).catch((c) =>
      Yv(
        "unreadable",
        Ue(c).map((g) => be(g, a, e)),
      ),
    );
  } finally {
    await p();
  }
}
async function bul(e, r) {
  let i = await Xi(Ji(fe(), e)).catch(() => {
    return;
  });
  if (!(i !== void 0 && (await bK(i)))) return Yv("no-folder", [e]);
  return (await qk(i, Qi(i, ke))) === "refused" ? Yv("unreadable", [ke]) : Ovo(Yi(i, r));
}
var Zi = (e) => ({ path: rN(Ip), bytes: Buffer.byteLength(e.draft), mode: pr });
import { basename as en } from "path";
function rn(e) {
  let r = zXe().safeParse(tt(e.draft));
  return {
    name: r.data?.name ?? en(e.root),
    version: r.data?.version,
    description: r.data?.description,
  };
}
var on = (e, r) => ({ files: e.files.concat(r).toSorted(J), leftOut: e.leftOut });
var tn = (e, r, i) => ({ ...e, [r]: Qe(i) });
var sn = (e, r, i) => ({
  ...e,
  bytes: e.bytes + r.bytes,
  listing: on(e.listing, r),
  hashes: tn(e.hashes, r.path, i.draft),
});
async function nn(e) {
  let r = Zi(e),
    i = await Qr(e.root, rn(e));
  return i.kind === "ready" ? sn(i, r, e) : i;
}
async function an(e) {
  return e.kind === "needs-manifest" ? Ovo(nn(e)) : e;
}
async function WSs(e, r) {
  let i = await bul(e.folder, e.description),
    n = await an(i);
  if (n.kind === "refused") return n;
  return n.kind === "ready"
    ? { wanted: e, plan: n, organization: r, draft: cs(i), withheld: !1 }
    : Yv("unreadable");
}
var kul = Object.freeze({
  nothing: "Nothing was sent.",
  uploading:
    "The upload was on its way: look in your uploads on claude.ai, where it may have arrived. Nothing was submitted.",
  shelved: "The upload had arrived on your own shelf, where only you see it. It was not submitted.",
  submitting:
    "The upload had arrived, and its submission was on its way: it may have reached your organization.",
});
function ozn(e, r, i) {
  return e.signal.aborted ? Yv("stopped", [kul[i]]) : r;
}
function yo(e) {
  return e === "." || e === ".."
    ? e.replaceAll(".", "%252E")
    : encodeURIComponent(e).replaceAll(".", "%2E");
}
var mn = (e) => `/api/oauth/organizations/${yo(e.organization.id)}`;
var Se = (e, r) => `${mn(e)}/${r.map(yo).join("/")}`;
var j = (e, r) => ({
  method: "get",
  path: Se(e, r),
  body: void 0,
  headers: {},
  agreed: e.agreed,
  bound: "clock",
  signal: e.signal,
});
var fn = 200;
var ln = 300;
var Ivo = (e) => e.status >= fn && e.status < ln;
var un = 400;
var dn = 405;
var cn = 404;
var gn = 501;
var hn = 422;
var bn = Object.freeze([un, cn, dn, hn, gn]);
var yn = 20;
var xn = 300;
var Rn = Object.freeze(["scan", "other"]);
var Sn = (e, r) =>
  [...r.findings, ...[r.message ?? ""].filter((i) => i !== "" && Rn.includes(e))]
    .slice(0, yn)
    .map((i) => ne(i, xn));
var _n = f(() =>
  u({
    error: u({
      message: o().optional(),
      details: u({
        error_code: o().optional(),
        validation_errors: u({
          message: o().optional(),
          plugins: I(u({ name: o().optional(), error: o().optional() })).optional(),
        }).optional(),
      }).optional(),
    }).optional(),
  }),
);
function _e(e) {
  let r = _n().safeParse(e.data).data?.error,
    i = r?.details?.validation_errors;
  return {
    code: r?.details?.error_code,
    message: r?.message,
    findings: [
      i?.message ?? "",
      ...(i?.plugins ?? []).map((n) => [n.name, n.error].filter(Boolean).join(": ")),
    ].filter(Boolean),
  };
}
function H(e, r) {
  let i = _e(e),
    n = r.codes[i.code ?? ""] ?? r.statuses[e.status] ?? "other";
  return Yv(n, Sn(n, i));
}
var Pn = Object.freeze({});
var vn = 120000;
var On = 15000;
var An = Object.freeze({ get: On, post: vn });
function En(e) {
  return e.bound === "progress" ? { streamUpload: Pn } : { timeout: An[e.method] };
}
var zo = (e) => ({ ...e.headers, "anthropic-beta": Wp });
var Ln = 4194304;
var jo = (e) => ({
  auth: "teleport-org",
  ...(e.agreed && { forPluginsPublish: "agreed" }),
  headers: zo(e),
  ...En(e),
  signal: e.signal,
  maxBodyLength: Buffer.byteLength(e.body ?? ""),
  maxContentLength: Ln,
  maxRedirects: 0,
  validateStatus: () => !0,
});
function wn(e) {
  return e.method === "get" ? Qt.get(e.path, jo(e)) : Qt.post(e.path, e.body, jo(e));
}
var Wo = Object.freeze({ status: 0, data: void 0 });
function Tn(e, r) {
  return (
    t(`plugin publish: ${e.method} ${e.path} got no answer: ` + d(r), { level: "error" }), Wo
  );
}
var Mn = Object.freeze({
  "data-residency": "third-party",
  "essential-traffic-only": "traffic-off",
  "no-auth": "signed-out",
});
async function GSs(e) {
  let r = await wn(e).catch((n) => Tn(e, n));
  return "status" in r ? { status: r.status, data: r.data } : Yv(Mn[r.reason] ?? "other");
}
var In = Object.freeze([
  "plugin_upload_conflict",
  "plugin_previous_save_scanning",
  "plugin_upload_busy",
  "plugin_content_scan_rate_limited",
  "org_library_submission_conflict",
  "org_library_submission_source_changed",
]);
var Fn = 429;
var Nn = 503;
var kn = Object.freeze([Fn, Nn]);
var Dn = (e, r) =>
  (e.method === "get" && r.status === Wo.status) ||
  kn.includes(r.status) ||
  In.includes(_e(r).code ?? "");
var Un = 3;
var zn = 2000;
async function A(e, r = Un) {
  let i = await GSs(e);
  if (!(r > 0 && !e.signal.aborted && "status" in i && Dn(e, i))) return i;
  return (await G(zn, e.signal), A(e, r - 1));
}
var Zo = (e) => [e, ...Object.values(Object(e))].find(Array.isArray) ?? [];
var et = f(() =>
  u({
    uuid: o().optional(),
    plugin_id: o().nullish(),
    plugin_name: o().nullish(),
    status: o().optional(),
    publish_state: o().nullish(),
    updates_published_plugin_id: o().nullish(),
    denial_reason: o().nullish(),
    content_scan: ce().optional(),
    outcome: u({
      published_plugin_id: o().nullish(),
      published_marketplace_id: o().nullish(),
      failure_reason: o().nullish(),
    }).nullish(),
  }),
);
var Cn = (e) =>
  Zo(e).flatMap((r) => [et().safeParse(r)].flatMap((i) => (i.success ? [i.data] : [])));
var jn = Object.freeze({
  oauth_scope_insufficient: "sign-in-scope",
  action_verification_refused: "needs-browser",
  plugin_version_scan_pending: "scan-pending",
  plugin_version_scan_failed: "scan",
  org_library_submission_already_pending: "already-pending",
  org_library_submission_installs_for_members: "installs-for-members",
  org_library_submission_nothing_to_publish: "nothing-new",
  org_library_submission_publish_in_progress: "in-progress",
  org_library_submission_update_needs_admin: "needs-admin",
  org_library_submission_update_needs_org_settings: "needs-org-settings",
  org_library_submission_name_taken: "name-conflict",
  org_library_submission_library_full: "library-full",
  org_library_submission_update_name_mismatch: "busy",
  org_library_submission_update_target_deleted: "busy",
  org_library_submission_install_preference_requires_review: "busy",
  org_library_submission_conflict: "busy",
  org_library_submission_source_changed: "busy",
  plugin_upload_busy: "busy",
  plugin_content_scan_rate_limited: "busy",
  legal_attestation_required: "legal",
});
var Bn = Object.freeze({
  0: "busy",
  401: "signed-out",
  404: "publishing-off",
  429: "busy",
  503: "busy",
});
var nt = Object.freeze({ codes: jn, statuses: Bn });
async function _Oi(e) {
  let r = await A(j(e, ["library_submissions", "me"]));
  if ("kind" in r) return r;
  if (bn.includes(r.status)) return Yv("not-served");
  return Ivo(r) ? Cn(r.data) : H(r, nt);
}
var K = (e, r) =>
  Yv(e.refusal.kind, e.refusal.details.concat(`See or remove the upload: ${ugr(r.id)}`));
var Wn = Object.freeze({
  plugin_version_scan_pending: "scan-pending",
  plugin_version_scan_failed: "scan",
  org_library_submission_publish_not_started: "busy",
  org_library_submission_publish_timed_out: "busy",
  org_library_submission_publisher_unavailable: "busy",
});
var Kn = "claudeai-organization-library";
var qn = f(() => u({ name: o().optional(), marketplace_name: o().optional() }));
function $n(e, r) {
  let i = qn().safeParse(e).data,
    n = oKi(i?.marketplace_name ?? "") ?? Kn;
  return `${i?.name ?? r}@${n}`;
}
async function Gn(e, r, i) {
  let n = await GSs(j(e, ["plugins", r]));
  return $n("status" in n ? n.data : void 0, i);
}
var Vn = 64;
var zSs = (e) => D(D(e.name).slice(0, Vn));
async function Yn(e, r, i, n) {
  let a = await Gn(e, r, zSs(e.manifest));
  return {
    kind: "published",
    manifest: e.manifest,
    isUnscanned: n,
    verdict: i.verdict,
    install: a,
    link: ugr(r),
  };
}
var Xn = (e, r, i, n) => ({
  kind: r,
  manifest: e.manifest,
  isUnscanned: n,
  verdict: i.verdict,
  id: i.id,
});
async function Qn(e, r, i) {
  let n = r.outcome?.published_plugin_id ?? void 0,
    a = r.publish_state === "completed" && n !== void 0,
    p = r.status === "approved" && r.publish_state === "failed",
    m = r.status === "approved";
  if (p) return Yv(Wn[r.outcome?.failure_reason ?? ""] ?? "other");
  let c = m && a,
    g = i.scan === "none" && r.content_scan === null;
  return c ? Yn(e, n, i, g) : Xn(e, m ? "publishing" : "in-review", i, g);
}
var xt = (e, r, i) => e.find((n) => n.plugin_id === r.id && n.status === i);
var Jn = (e) => (e === void 0 ? "available" : void 0);
var Zn = (e) => ({ kind: "plugin", id: e.id });
var ea = (e, r) => ({
  source: Zn(e),
  proposed_install_preference: Jn(xt(r, e, "approved")),
  predecessor_uuid: xt(r, e, "denied")?.uuid,
});
var ra = Object.freeze({ "Content-Type": "application/json" });
var Ot = (e, r, i) => ({
  method: "post",
  path: Se(e, r),
  body: y(i),
  headers: ra,
  agreed: e.agreed,
  bound: "clock",
  signal: e.signal,
});
async function oa(e, r) {
  let i = await A(Ot(e, ["library_submissions"], r));
  if ("kind" in i) return i;
  return Ivo(i) ? (et().safeParse(i.data).data ?? Yv("other")) : H(i, nt);
}
function ta(e, r) {
  if (e.signal.aborted || r.scan === "failed") return K(ozn(e, Yv("scan", cul(r)), "shelved"), r);
  if (r.isAwaitingCurrent) return K(Yv("not-current"), r);
  return r.scan === "processing" ? { kind: "on-shelf", manifest: e.manifest, id: r.id } : void 0;
}
async function VMd(e, r, i) {
  let n = ta(e, r);
  if (n !== void 0) return n;
  let a = await oa(e, ea(r, i));
  return "kind" in a ? K(ozn(e, a, "submitting"), r) : Qn(e, a, r);
}
var Lt = "manual";
var ia = Object.freeze({ name: "My Uploads", source: Lt, source_url: "" });
var na = f(() => u({ id: o().min(1), source: o().optional() }));
var aa = (e) => [e, ...Zo(e)].map((r) => na().safeParse(r).data).find((r) => r?.source === Lt)?.id;
var pa = Object.freeze({
  oauth_scope_insufficient: "sign-in-scope",
  action_verification_refused: "needs-browser",
  oauth_organization_mismatch: "other",
  oauth_workspace_not_default: "other",
  plugin_upload_already_exists: "exists",
  plugin_upload_validation_failed: "invalid",
  plugin_upload_limit_reached: "shelf-full",
  plugin_previous_save_failed_scan: "scan",
  plugin_upload_conflict: "busy",
  plugin_previous_save_scanning: "busy",
  plugin_upload_busy: "busy",
  plugin_content_scan_rate_limited: "busy",
  legal_attestation_required: "legal",
});
var ma = Object.freeze({
  0: "busy",
  401: "signed-out",
  403: "creation-off",
  413: "too-large",
  429: "busy",
  503: "busy",
});
var Nt = Object.freeze({ codes: pa, statuses: ma });
async function kt(e, r) {
  let i = await A(e);
  if ("kind" in i) return i;
  return Ivo(i) ? (aa(i.data) ?? r()) : H(i, Nt);
}
var fa = (e) =>
  kt(Ot(e, ["marketplaces", "create-account-marketplace"], ia), async () => Yv("other"));
var la = 60;
var ua = (e) => ({ "Content-Type": `multipart/form-data; boundary=${e.boundary}` });
var qMd = (e, r, i) => ({ ...i, archive: e, manifest: r.manifest });
var ca = Object.freeze(["pass", "warn", "unknown"]);
function ga(e, r, i) {
  let n = i ? e.content_scan === null : e.content_scan == null,
    a = r === !1 && n,
    p = Boolean(e.pending_version) && e.served !== !0,
    m = ca.includes(e.content_scan?.combined_assessment ?? "");
  return (
    rMi([
      e.content_scan?.status === "errored" && "failed",
      !a && e.content_scan?.status !== "completed" && "processing",
      e.served === !1 && "processing",
      p && "processing",
      a && "none",
      !m && "failed",
    ]) ?? "passed"
  );
}
var ha = (e, r, i) => ({
  id: e,
  name: r.name,
  version: r.version,
  scan: ga(r, r.scan_requested ?? i?.isScanAsked, i !== void 0),
  isScanAsked: r.scan_requested ?? i?.isScanAsked,
  verdict: r.content_scan?.combined_assessment ?? r.content_scan?.status,
  isAwaitingCurrent: r.awaiting_make_current === !0 || i?.isAwaitingCurrent === !0,
});
var ba = f(() =>
  u({
    id: o().min(1).optional(),
    name: o().optional(),
    version: o().optional(),
    marketplace_id: o().optional(),
    served: M().optional(),
    pending_version: o().nullish(),
    scan_requested: M().nullish(),
    awaiting_make_current: ce().optional(),
    content_scan: u({ status: o().optional(), combined_assessment: o().nullish() }).nullish(),
  }),
);
function qt(e, r) {
  let i = ba().safeParse(e).data ?? {},
    n = r?.id ?? i.id;
  return n !== void 0 ? ha(n, i, r) : void 0;
}
var ya = (e, r, i) =>
  `${Se(r, ["marketplaces", e, "plugins", "account-upload"])}?overwrite=${String(i === "replace")}`;
import { randomUUID as Ra } from "crypto";
function xa(e, r) {
  let i = zSs(r);
  return i !== r.name
    ? `\r
--${e}\r
Content-Disposition: form-data; name="new_name"\r
\r
` + i
    : "";
}
function Sa(e, r) {
  let i = `----PluginPublish${Ra()}`,
    n = zSs(r);
  return {
    boundary: i,
    body: Buffer.concat([
      Buffer.from(`--${i}\r
Content-Disposition: form-data; name="file"; filename="${n}.zip"\r
Content-Type: application/zip\r
\r
`),
      e,
      Buffer.from(
        xa(i, r) +
          `\r
--${i}--\r
`,
      ),
    ]),
  };
}
function _a(e, r, i) {
  let n = Sa(r.archive, r.manifest);
  return {
    method: "post",
    path: ya(e, r, i),
    body: n.body,
    headers: ua(n),
    agreed: r.agreed,
    bound: "progress",
    signal: r.signal,
  };
}
async function Jt(e, r, i) {
  let n = await A(_a(e, r, i));
  if ("kind" in n) return n;
  if (_e(n).code === "plugin_upload_already_exists") return "exists";
  return Ivo(n) ? (qt(n.data, void 0) ?? Yv("other")) : H(n, Nt);
}
async function Pa(e, r) {
  let i = await Jt(e, r, "replace");
  return i === "exists" ? Yv("busy") : i;
}
var va = 5000;
async function Oa(e, r) {
  let i = await GSs(j(e, ["plugins", r.id, "scan-status"]));
  return "status" in i && Ivo(i) ? (qt(i.data, r) ?? r) : r;
}
var Aa = 300000;
async function vul(e, r, i = { left: la, until: Date.now() + Aa }) {
  if (
    !(
      r.scan === "processing" &&
      !r.isAwaitingCurrent &&
      !e.signal.aborted &&
      i.left > 0 &&
      Date.now() < i.until
    )
  )
    return r;
  return (await G(va, e.signal), vul(e, await Oa(e, r), { left: i.left - 1, until: i.until }));
}
var YMd = (e) => kt(j(e, ["marketplaces", "list-account-marketplaces"]), () => fa(e));
async function XMd(e, r) {
  let i = await Jt(e, r, "new");
  if (i !== "exists") return i;
  return r.mode === "replace" ? Pa(e, r) : Yv("exists");
}
async function Ma() {
  let e = ct(Zgr() ? s.CLAUDE_CODE_ORGANIZATION_UUID : await rMn()),
    r = Cd(),
    i = r?.organizationUuid === e;
  if (e === null) return;
  return { id: e, name: (i && r?.organizationName) || void 0 };
}
async function SOi(e) {
  return e !== void 0 ? void 0 : Ma();
}
var wOi = () => (Zgr() ? "no-organization" : qfl());
var Mvo = (e) =>
  Qe(
    y([
      e.plan.root,
      e.wanted.destination,
      e.organization.id,
      HSs(e.plan.manifest),
      e.wanted.mode,
      e.plan.listing.files.map((r) => [r.path, r.bytes, r.mode, e.plan.hashes[r.path]]),
    ]),
  );
function bOi(e, r) {
  return e.refusal.kind === "unreadable" && Git(r.permissions())
    ? { ...e, refusal: { ...e.refusal, details: [] } }
    : e;
}
import { join as ss } from "path";
var ka = (e, r, i) =>
  r.files
    .map((n) => n.path)
    .filter((n) =>
      Z0(
        ss(e[0] ?? "", n),
        i.permissions(),
        e.map((a) => ss(a, n)),
      ),
    );
function Eul(e, r, i) {
  return ka(e, r, i).length === 0 ? void 0 : Yv("read-denied");
}
import { realpath as za } from "fs/promises";
import { resolve as Ca } from "path";
var Da = ["bare-deny", "path-deny"];
var Ua = (e, r) => Da.includes(D8e([e], r.permissions(), { refuseAutomounterShapes: !0 }).layer);
async function kOi(e, r) {
  let i = Ca(fe(), e.path);
  if (Ua(i, r)) return Yv("read-denied");
  if (!Git(r.permissions())) return;
  let n = await za(i).catch(() => i),
    a = await Ovo(ie(n));
  return "kind" in a ? a : Eul([i, n], a, r);
}
import { resolve as Ba } from "path";
var ms = (e, r, i) => I8e(i.tool, { path: e }, i.permissions(), r) !== null;
function Ha(e, r) {
  if (ms(e.path, [e.path], r)) return "network-path";
  let i = Ba(fe(), e.path),
    n = e8(i);
  return ms(i, n.paths, r) ? "network-path" : n.vetted ? void 0 : "unreadable";
}
var vOi = (e, r) => (tyr() ? Ha(e, r) : "flag-off");
var mgr = (e) => Qe(y(m1(e)));
var EOi = (e) => mgr(lul().safeParse(e).data ?? e);
var TOi = (e) => ({
  folder: e.path,
  destination: e.destination ?? "organization",
  description: e.description,
  mode: e.replace === !0 ? "replace" : "new",
});
import { join as Ya } from "path";
var Ga = (e, r) => dD(WF, { file_path: e, content: "" }, r).behavior === "deny" || Z0(e, r);
var Va = Object.freeze(
  [Bt, st].map((e) =>
    Object.freeze({
      name: e,
      mcpInfo: void 0,
      familyParentToolName: void 0,
      aliasSkillToolNames: void 0,
      packagingAliasSkillToolNames: void 0,
    }),
  ),
);
function AOi(e, r) {
  let i = r.permissions(),
    n = vs(i).filter((a) => !Ege.includes(a.source));
  return Va.some((a) => tr(i, a, n) !== null) || C(e).some((a) => Ga(Ya(a, Ip), i));
}
export {
  Ovo,
  _ul,
  Sul,
  gOi,
  yOi,
  wul,
  bul,
  WSs,
  kul,
  ozn,
  Ivo,
  GSs,
  _Oi,
  zSs,
  VMd,
  qMd,
  vul,
  YMd,
  XMd,
  SOi,
  wOi,
  Mvo,
  bOi,
  Eul,
  kOi,
  vOi,
  mgr,
  EOi,
  TOi,
  AOi,
};
