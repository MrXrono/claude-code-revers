// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, Hi, Xi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Oae, Bm } from "/$bunfs/root/chunk-dp4gr656.js";
import { gI } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { e_ } from "/$bunfs/root/chunk-fec5znh0.js";
import { Jt, bo } from "/$bunfs/root/chunk-146dcaqz.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { os, w8s, gne, dD } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Fzn } from "/$bunfs/root/chunk-xynhsntk.js";
import { sn, dne, vke, cne } from "/$bunfs/root/chunk-xqza341a.js";
import { YRo } from "/$bunfs/root/chunk-kdvb1vd0.js";
import { xet, E5, QAe, L1e, QDe } from "/$bunfs/root/chunk-gg4bt52x.js";
import { P4e, $Se, kmt, iOt, g1e, xqt } from "/$bunfs/root/chunk-7a0knnzn.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { unlink as D } from "fs/promises";
import { basename as G, dirname as W, join as M } from "path";
var Z = /^(?:SKILL\.md|artifact-type\/reference\/[A-Za-z0-9][A-Za-z0-9._-]{0,63}\.md)$/,
  B = 1048576,
  C = 8388608,
  N = 100,
  R = 12,
  K = 1500,
  omn = 32,
  U = 8,
  Fbs = [
    "README.md",
    "tokens.json",
    "components/index.d.ts",
    "manifest.json",
    "tokens.css",
    "api/tokens.md",
  ];
function rmn(e, r) {
  return e.find((o) => o.path === `project/${r}`) ?? e.find((o) => o.path === r);
}
var V = /^[A-Za-z0-9_@][A-Za-z0-9._@+-]{0,63}$/,
  q = 160,
  J = /\.(?:woff2?|ttf|otf|eot)$/i,
  Q = /\.(?:png|jpe?g|gif|webp|avif|ico)$/i;
function ee(e) {
  return e.reduce((r, o) => (r + o.sizeBytes > C ? r : r + o.sizeBytes), 0);
}
function k(e) {
  return os(e.normalize("NFC").toUpperCase().toLowerCase());
}
function te(e) {
  let r = k(e).replace(/^project\//, "");
  return Fbs.some((o) => k(o) === r);
}
function LMi(e) {
  return J.test(e);
}
function $Eo(e) {
  return LMi(e.path) || e.contentType.toLowerCase().startsWith("font/");
}
function HMi(e, r) {
  let o = e.contentType.toLowerCase();
  return e.path.length > q || !e.path.split("/").every((i) => V.test(i))
    ? "unusual name"
    : $Eo(e) && (!r || te(e.path))
      ? "font file"
      : Q.test(e.path) || (o.startsWith("image/") && !o.startsWith("image/svg"))
        ? "image file"
        : /^(?:audio|video)\//.test(o) || o === "application/zip" || o === "application/pdf"
          ? "binary file"
          : e.live === !0
            ? "live file"
            : e.sizeBytes > B
              ? "over 1 MB"
              : void 0;
}
async function bpl(e, r, o, i, F, c, f = YRo) {
  let u = await gne().catch(() => null);
  if (u === null) return null;
  let a = [],
    g = Fzn(),
    m = Fbs.flatMap((n) => rmn(r, n) ?? []),
    p = m.concat(r.filter((n) => !m.includes(n))).flatMap((n) => {
      let h = HMi(n, g),
        y = h === void 0 ? z(e, n.path, F) : null;
      if (y === null)
        return (a.push({ path: n.path, reason: h ?? "no allowed place in the scratchpad" }), []);
      return [{ path: n.path, sizeBytes: n.sizeBytes, font: $Eo(n), ...y }];
    }),
    A = p.filter((n) => !n.font),
    O = p.filter((n) => n.font);
  for (let n of O.splice(R)) a.push({ path: n.path, reason: `more than ${R} fonts` });
  let b = [];
  for (let n of O) {
    let h = C - ee(A.slice(0, N - b.length - 1)) - b.reduce((y, L) => y + L.sizeBytes, 0);
    if (n.sizeBytes <= h) b.push(n);
    else a.push({ path: n.path, reason: "over the 8 MB total" });
  }
  for (let n of A.splice(N - b.length)) a.push({ path: n.path, reason: `more than ${N} files` });
  let P = A.concat(b),
    v = 0,
    s = P.filter((n) => {
      if (v + n.sizeBytes > C) return (a.push({ path: n.path, reason: "over the 8 MB total" }), !1);
      return ((v += n.sizeBytes), !0);
    }),
    S = (n) => s.filter((h) => h.font === n).map((h) => h.path),
    w = [...(await T(e, S(!1), o, i, f)), ...(await T(e, S(!0), o, i, f))];
  if (s.length === 0 || !c()) return null;
  let _ = 0,
    E = new Set(),
    H = s.flatMap((n, h) => {
      let y = w[h];
      if (y == null || y === "late" || y.kind !== "ok")
        return (
          a.push({ path: n.path, reason: y === "late" ? "not fetched in time" : "not read" }), []
        );
      let L =
        y.bytes.length > B ? "over 1 MB" : _ + y.bytes.length > C ? "over the 8 MB total" : void 0;
      if (L !== void 0) return (a.push({ path: n.path, reason: L }), []);
      if (E.has(k(n.dest)))
        return (
          a.push({ path: n.path, reason: "same name as another file except for letter case" }), []
        );
      return (E.add(k(n.dest)), (_ += y.bytes.length), [{ ...n, bytes: y.bytes }]);
    }),
    I = await j(e, u, H, a);
  if (I === null) return null;
  let x = (n) => (m.some((h) => h.path === n) ? 0 : P.some((h) => h.font && h.path === n) ? 1 : 2);
  return { ...I, files: I.files.toSorted((n, h) => x(n.path) - x(h.path)) };
}
async function T(e, r, o, i, F) {
  let c = [],
    f = 0;
  return (
    await Promise.all(
      Array.from({ length: Math.min(U, r.length) }, async () => {
        while (f < r.length) {
          let u = f++,
            a = r[u];
          if (a === void 0 || o.aborted) {
            c[u] = "late";
            continue;
          }
          let g = await F(e, a, o, i).catch(() => null);
          c[u] = g?.kind === "ok" ? g : o.aborted ? "late" : null;
        }
      }),
    ),
    c
  );
}
async function kpl(e, r, o, i, F, c, f, u = YRo) {
  let a = (s) => (t(`[artifactOpeningPrefetch] type files of ${e.slug} not saved: ${s}`), null),
    g = await gne().catch(() => null);
  if (g === null) return a("no scratchpad");
  if (o.length > omn) return a(`${o.length} reference pages, over ${omn}`);
  let m = ["SKILL.md"].concat(o),
    l = m.map((s) => ({ path: s, place: Z.test(s) ? z(e, s, c) : null })),
    p = l.filter((s) => s.place === null).map((s) => s.path);
  if (p.length > 0) return a(`no allowed scratchpad destination for ${p.join(", ")}`);
  let A = await T(e, o, i, F, u),
    O = o.filter((s, S) => {
      let w = A[S];
      return w == null || w === "late" || w.kind !== "ok";
    });
  if (O.length > 0) return a(`not read${i.aborted ? " within the budget" : ""}: ${O.join(", ")}`);
  let b = l.flatMap(({ path: s, place: S }, w) => {
      let _ = w === 0 ? void 0 : A[w - 1],
        E =
          w === 0
            ? Buffer.from(r, "utf8")
            : _ != null && _ !== "late" && _.kind === "ok"
              ? _.bytes
              : null;
      return S === null || E === null ? [] : [{ path: s, ...S, bytes: E }];
    }),
    P = b.reduce((s, S) => s + S.bytes.length, 0);
  if (P > C || b.some((s) => s.bytes.length > B)) return a(`over a byte cap (${P} bytes in all)`);
  if (o.length > 0 && !f()) return a("the files consent no longer stands after the reads");
  let v = await j(e, g, b, []);
  return v !== null && v.files.length === m.length
    ? v
    : a("a file did not land (see the line above)");
}
function NMi(e, r, o, i) {
  let F = e.options.tools ?? [],
    c = tn(F, Jt),
    f = { action: "read_file", url: bo(r), path: o };
  try {
    let u = Hi(i);
    return (
      c !== void 0 &&
      tn(F, Ee) !== void 0 &&
      c.getPath?.(f) === i &&
      $Se([u.spellings]) &&
      dD(c, f, Y(e), u).behavior === "allow"
    );
  } catch {
    return !1;
  }
}
function z(e, r, o) {
  let i = P4e({ action: "read_file", url: bo(e), path: r });
  return "reason" in i || i.defaultDir !== !0 || !o(r, i.dest)
    ? null
    : { dest: i.dest, dir: i.base };
}
async function j(e, r, o, i) {
  let F = performance.now() + K,
    c = [],
    f = i.slice(),
    u = [],
    a = sn(e.slug),
    g = xet(Bm(vke(a), Oae(cne(a))) || dne(e.slug));
  for (let l of o) {
    if (performance.now() > F) {
      f.push({ path: l.path, reason: "not saved in time" });
      continue;
    }
    await QAe(l.dest, g);
    try {
      await FMi(r, l.dest, l.bytes, g),
        await E5(l.dest, g),
        c.push({ path: l.path, bytes: l.bytes.length });
    } catch (p) {
      f.push({ path: l.path, reason: "could not be written" }), u.push(`${l.path}: ${d(p)}`);
    }
  }
  if (f.length > 0)
    t(
      `[artifactOpeningPrefetch] files of ${e.slug} not saved: ${f.map((l) => `${l.path} (${l.reason})`).join(", ")}${u.length > 0 ? `; ${u.join("; ")}` : ""}`,
    );
  let m = o[0]?.dir;
  return m === void 0 || c.length === 0 ? null : { dir: m, files: c, skipped: f };
}
async function FMi(e, r, o, i, F = 384) {
  let c = r.slice(e.length + 1),
    u = (w8s() || X("bot_protected_tengu_crispy_meadow", { safe: !0 }) ? [e] : Xi(e)).map((p) =>
      M(p, c),
    ),
    a = await e_(r, u, { createParents: !0, leaf: "replace" }).catch(async (p) => {
      throw (await QDe(r, i), p);
    }),
    g = gI(a.ioPath),
    m = !0,
    l = !1;
  try {
    await kmt(a, g, o, { mode: F }).catch((p) => {
      throw ((m = iOt(p)), p);
    }),
      await a.recheckBeforeWrite(),
      await xqt(g, a.ioPath, ...g1e(a)),
      (l = !0),
      await L1e(r, i),
      (m = !1);
  } catch (p) {
    if (!l) await QDe(r, i);
    throw p;
  } finally {
    if (m) {
      let [, p = D] = g1e(a);
      await p(g)
        .catch(() => E5(M(W(r), G(g)), i))
        .catch(() => {});
    }
    await a.close();
  }
}
export { omn, Fbs, rmn, LMi, $Eo, HMi, bpl, kpl, NMi, FMi };
