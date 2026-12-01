// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hh, z1t, Uye } from "/$bunfs/root/chunk-nygg6d2r.js";
import { Ni, kI } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { b, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, OM, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Uan, tb } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { qXe, Aa, vf, tP, EWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { see } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { I6 } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { qWt, YWt } from "/$bunfs/root/chunk-9vsf23pf.js";
import { DOe } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _s, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Cht, TWi } from "/$bunfs/root/chunk-eegp99qh.js";
import { Sp, Ku } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Mbe } from "/$bunfs/root/chunk-y7e82nq1.js";
import { Pjr } from "/$bunfs/root/chunk-m1qxtex9.js";
import { hwt, R7l, XHt, GXt, Zca, nqs, Bbe } from "/$bunfs/root/chunk-5x3sy33y.js";
import { ZZt } from "/$bunfs/root/chunk-wevvc4bk.js";
import { BZt } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { tVs, kHe } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { hTl } from "/$bunfs/root/chunk-4wzwmxc2.js";
import { c$t } from "/$bunfs/root/chunk-tebcn70n.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { u5o } from "/$bunfs/root/chunk-4xaaaf2a.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as Ee, randomBytes as sn } from "crypto";
import { constants as Ie } from "fs";
import {
  lstat as R,
  mkdir as ae,
  open as K,
  readdir as dn,
  readlink as un,
  realpath as Q,
  rename as ln,
  stat as fn,
  unlink as _e,
} from "fs/promises";
import {
  basename as q,
  dirname as B,
  isAbsolute as _n,
  join as D,
  parse as J,
  relative as mn,
  resolve as wn,
  sep as Oe,
} from "path";
import { Readable as gn } from "stream";
import { parse as tn } from "path";
var rn = [100, 500, 2000, 5000];
async function fe(e, n, r, o) {
  let a = await e.look(n);
  if (a !== "download")
    return { name: void 0, refusal: void 0, left: a === "unknown" ? { maybeAt: n } : "gone" };
  let i;
  for (let s of r) {
    if (De(s) === i?.form) continue;
    try {
      await e.take(s);
    } catch (d) {
      if (b(d) !== "EEXIST") i = { form: De(s), error: d };
      continue;
    }
    let u;
    try {
      await on(() => e.rename(n, s), o);
    } catch (d) {
      u = d;
      let _ = await e.look(n);
      if (["download", "other", "empty"].includes(_) && (await e.look(s)) === "empty")
        await e
          .unlink(s)
          .then(() => (_ === "download" && !o.aborted ? e.rename(n, s) : void 0))
          .catch(() => {});
    }
    return Re(e, n, s, u);
  }
  return Re(e, n, void 0, i?.error);
}
function De(e) {
  let { name: n, ext: r } = tn(e);
  return `${n.replace(/-\d{1,2}$/, "")}${r}`;
}
async function Re(e, n, r, o) {
  let a = r === void 0 ? "nothing" : await e.look(r);
  if (r !== void 0 && a === "download") return { name: r };
  let i = await e.look(n);
  return {
    name: void 0,
    refusal: o,
    left:
      i === "download"
        ? "at_part"
        : i === "unknown"
          ? { maybeAt: n }
          : r === void 0 || a === "nothing"
            ? "gone"
            : { maybeAt: r },
  };
}
async function on(e, n) {
  for (let r = 0; ; r++)
    try {
      await e();
      return;
    } catch (o) {
      let a = b(o) ?? "",
        i = rn[r];
      if (i === void 0 || E() !== "windows" || !(I6.has(a) || a === "WORKING_FILE_HELD")) throw o;
      if ((await G(i, n), n.aborted)) throw o;
    }
}
class N extends Error {
  reason;
  facts;
  constructor(e, n) {
    super("the rest of the file did not come");
    this.reason = e;
    this.facts = n;
  }
}
var an = 5;
async function* xe({ first: e, size: n, isDigestStated: r, signal: o, askFrom: a }) {
  let i = 0,
    s = 0,
    u = e;
  for (;;) {
    let d = i,
      _ = !1;
    if (u !== void 0) {
      if (u.etag !== e.etag) throw (u.body.destroy(), new N("changed_meanwhile"));
      let c = i - u.start,
        l = u.length ?? 1 / 0;
      try {
        for await (let m of u.body) {
          let w = Buffer.isBuffer(m) ? m : Buffer.from(m);
          if (((l -= w.length), l < 0)) throw new N("contents_mismatch");
          let f = w.subarray(Math.min(c, w.length));
          if (((c -= w.length - f.length), f.length > 0)) (i += f.length), yield f;
        }
      } catch (m) {
        if (m instanceof N) throw m;
        _ = !0;
      }
    }
    if (i >= n) return;
    if (((s = i > d ? 0 : s + 1), s === an || (!r && e.etag === void 0))) throw new N("cut_off");
    if (_ || s > 0) await G(OM({ baseMs: 1000, attempt: s }), o);
    if (o.aborted) throw new N("cut_off");
    u = await a(i, e.etag);
  }
}
var Ae = 300000,
  PRs = 20971520,
  Ne = 65536,
  hn = 100,
  pn = ".part";
async function yn(e, n, r, o, a, i, s) {
  if (e.refusal === void 0 && e.direct !== void 0) return await En(e, e.direct, i, r);
  if (e.refusal !== void 0 || e.token === void 0) return C({ via: "terminal" }, "failed");
  let { token: u, size: d } = e,
    _ = n === void 0 ? void 0 : Zca(n),
    c = s !== void 0 ? Sn(s) : _ !== void 0 ? vn(_, o) : void 0;
  if (c === void 0) return C({ via: "terminal" }, "failed");
  let l = d !== void 0 && d > bn,
    m = { relay: c, token: u, signal: r, stopped: a },
    w = { ...m, notAfter: e.expiresAt },
    f = await me(l ? { ...w, from: 0 } : w);
  if (f.kind === "answered" && f.isPart && He(f) === void 0 && e.sha256Hex === void 0) {
    if (
      (f.body.destroy(),
      (f = await me(w)),
      f.kind === "failed" && f.reason === "relay_too_large" && d !== void 0 && d > GXt)
    )
      f = { ...f, reason: "storage_without_ranges" };
  }
  if (f.kind === "failed") {
    let { reason: y, facts: F } = f;
    return { kind: "failed", reason: y, facts: F };
  }
  let h = Ce(f, 0, d);
  if (h === void 0) return (f.body.destroy(), C(f.facts, "contents_mismatch"));
  let p = je(
    c.via,
    e,
    u,
    f.isPart ? { ...f.headers, "content-length": String(d) } : f.headers,
    f.body,
    f.deadline,
  );
  if (p.kind === "failed" || !l) return p;
  let P = AbortSignal.any([r, AbortSignal.timeout(Ae + Math.ceil((d / kn) * 1000))]),
    O = f.deadline,
    L = Object.assign(
      xe({
        first: h,
        size: d,
        isDigestStated: e.sha256Hex !== void 0,
        signal: P,
        askFrom: async (y, F) => {
          if (a?.() === !0) throw new N("relay_busy");
          let g = await me({ ...m, signal: P, from: y, etag: F });
          if (g.kind === "failed") {
            if (g.mayWorkLater) return;
            let x =
              g.reason === "address_used_or_gone" ||
              g.reason === "link_expired" ||
              (g.reason === "storage_without_ranges" && d <= GXt);
            throw new N(
              !x ? g.reason : h.length === void 0 && O.aborted ? "ran_out_of_time" : "cut_off",
              g.facts,
            );
          }
          let v = Ce(g, y, d),
            S = g.headers["content-encoding"] !== void 0;
          if (v === void 0 || S)
            throw (g.body.destroy(), new N(S ? "compressed" : "contents_mismatch", g.facts));
          return v;
        },
      }),
      { destroy: () => h.body.destroy() },
    );
  return { ...p, facts: { ...p.facts, httpStatus: f.facts.httpStatus }, body: L, deadline: P };
}
var bn = 16777216,
  kn = 2097152;
function vn(e, n) {
  return {
    via: "terminal",
    get: async ({ token: r, from: o, etag: a }, i) => {
      let s = await Qt.get(e, {
        host: "mcp-proxy",
        auth: R7l,
        refreshOAuth: !0,
        credentials: n?.credentials,
        storageV5: n?.storageV5,
        responseType: "stream",
        maxRedirects: 0,
        validateStatus: () => !0,
        timeout: Ae,
        signal: i,
        headers: {
          [hwt]: r.reveal(),
          "accept-encoding": "identity",
          ...(o !== void 0 && { range: `bytes=${o}-` }),
          ...(a !== void 0 && { "if-range": a }),
        },
      });
      return s.ok
        ? { ok: !0, status: s.status, headers: s.response.headers, body: s.data }
        : { ok: !1, reason: s.reason === "no-auth" ? "no_sign_in" : "not_allowed_here" };
    },
  };
}
function Sn(e) {
  return {
    via: "desktop",
    get: async ({ token: n, from: r, etag: o }, a) => {
      let i = await hTl(
        e,
        {
          token: n.reveal(),
          ...(r !== void 0 && { from: r }),
          ...(o !== void 0 && { ifRange: o }),
        },
        a,
      );
      if ("notFetched" in i)
        switch (i.notFetched) {
          case "sign_in":
            return { ok: !1, reason: "app_sign_in" };
          case "busy":
            return {
              ok: !0,
              status: 429,
              headers: { "x-should-retry": "true" },
              body: gn.from([]),
            };
          case "no_connection":
            throw Error("the desktop app had no connection");
          default:
            return { ok: !1, reason: "app_refused" };
        }
      return { ok: !0, ...i };
    },
  };
}
function He(e) {
  let { etag: n } = e.headers;
  return typeof n === "string" && /^"[\x21\x23-\x7e\x80-\xff]*"$/.test(n) ? n : void 0;
}
function Ce(e, n, r) {
  let { body: o, headers: a, isPart: i } = e,
    s = He(e);
  if (!i) return { body: o, start: 0, length: void 0, etag: s };
  let u = a["content-range"],
    [, d, _, c] = (typeof u === "string" && /^bytes (\d+)-(\d+)\/(\d+|\*)$/.exec(u)) || [],
    l = Number(_) - n + 1;
  return Number(d) === n && l > 0 && (c === "*" || Number(c) === r)
    ? { body: o, start: n, length: l, etag: s }
    : void 0;
}
async function me({ relay: e, token: n, from: r, etag: o, notAfter: a, signal: i, stopped: s }) {
  let { via: u } = e,
    d = ke(i),
    _ = Date.now() + Fn,
    c;
  for (;;) {
    try {
      c = await e.get({ token: n, from: r, etag: o }, d);
    } catch (p) {
      return { ...C({ via: u }, se(i, d), p), mayWorkLater: !0 };
    }
    let h = c.ok ? $n(c.status, c.headers) : void 0;
    if (!c.ok || h === void 0 || Date.now() + h > Math.min(_, a ?? 1 / 0)) break;
    if ((c.body.destroy(), await G(h, i), i.aborted))
      return { ...C({ via: u, httpStatus: 429 }, se(i, d)), mayWorkLater: !1 };
    if (s?.() === !0) return { ...C({ via: u, httpStatus: 429 }, "relay_busy"), mayWorkLater: !1 };
    d = ke(i);
  }
  if (!c.ok) return { ...C({ via: u }, c.reason), mayWorkLater: !1 };
  let { body: l, headers: m } = c,
    w = { via: u, httpStatus: c.status, requestId: u5o(n, m["request-id"]) };
  if (!(c.status === 200 || (c.status === 206 && r !== void 0))) {
    let h = [],
      p = 0;
    try {
      for await (let g of l) {
        let v = Buffer.isBuffer(g) ? g : Buffer.from(g);
        if ((h.push(v), (p += v.length), p >= Ne)) break;
      }
    } catch {}
    l.destroy();
    let P, O, L;
    try {
      let g = te(Buffer.concat(h).subarray(0, Ne).toString("utf8")),
        v = k(g) ? g.error : void 0,
        S = k(v) ? v.details : void 0;
      (P = k(S) ? pe(S.error_code) : void 0),
        (O = k(S) ? pe(S.reason) : void 0),
        (L = k(S) && typeof S.partner_status === "number" ? S.partner_status : void 0);
    } catch {}
    let y = Ve(m["x-should-retry"]),
      F = zn(c.status, P ?? pe(m["x-mcp-error-code"]), O, y, L);
    return {
      ...C(w, u === "desktop" && F === "sign_in_refused" ? "app_sign_in" : F),
      mayWorkLater: c.status >= 500 && y === !0,
    };
  }
  return (
    l.on("error", I),
    { kind: "answered", isPart: c.status === 206, headers: m, body: l, deadline: d, facts: w }
  );
}
async function En(e, n, r, o) {
  let a = ke(o),
    { url: i, headers: s } = n.reveal(),
    u;
  try {
    let d = n.withCredential ? await r?.() : void 0;
    u = await TWi(
      i,
      { ...s, "accept-encoding": "identity", ...(d !== void 0 && { authorization: d }) },
      a,
      { underServer: n.underServer, withCredential: n.withCredential },
    );
  } catch (d) {
    return C({ via: "direct" }, d instanceof Cht ? "address_not_allowed" : se(o, a), d);
  }
  if (u.status !== 200)
    return (u.body.destroy(), C({ via: "direct", httpStatus: u.status }, An(u.status)));
  return je("direct", e, { isIn: () => !0 }, u.headers, u.body, a);
}
function An(e) {
  if (e >= 300 && e < 400) return "redirect_not_followed";
  switch (e) {
    case 404:
      return "storage_not_found";
    case 410:
      return "link_expired";
    case 429:
      return "storage_error";
    default:
      return e >= 500 ? "storage_error" : e >= 400 ? "storage_refused" : "partner_failed";
  }
}
function C(e, n, r) {
  let o = r === void 0 ? "" : `, error ${r instanceof Error ? r.name : typeof r}`;
  return (
    t(`Connector downloads: no file (${n}): ${ze(e)}${o}`), { kind: "failed", reason: n, facts: e }
  );
}
function ze(e) {
  return [
    `via ${e.via}`,
    e.httpStatus === void 0 ? "" : `status ${e.httpStatus}`,
    e.bytesExpected === void 0 ? "" : `${e.bytesExpected} bytes expected`,
    e.bytesReceived === void 0 ? "" : `${e.bytesReceived} received`,
    e.requestId === void 0 ? "" : `Request-ID ${e.requestId}`,
  ]
    .filter(Boolean)
    .join(", ");
}
var Fn = 240000;
function je(e, n, r, o, a, i) {
  let s = Pjr(e === "direct" ? n.mimeType : o["content-type"]) || "application/octet-stream",
    u = o["content-length"],
    d =
      typeof u === "string" && /^\d+$/.test(u)
        ? Number(u)
        : u === void 0 && n.size !== void 0
          ? n.size
          : NaN,
    _ = {
      via: e,
      httpStatus: 200,
      ...(Number.isSafeInteger(d) && { bytesExpected: d }),
      requestId: u5o(r, o["request-id"]),
    },
    c;
  if (o["content-encoding"] !== void 0) c = "compressed";
  else if (!Number.isSafeInteger(d) || d < 0) c = "no_usable_length";
  else if (n.size !== void 0 && d !== n.size) c = "contents_mismatch";
  else if (d > XHt) c = "over_download_limit";
  if (c !== void 0) return (a.destroy(), C(_, c));
  return { kind: "ready", body: a, length: d, mimeType: s, deadline: i, facts: _ };
}
var ye = `*
`,
  Tn = 1e4,
  Ge = 3,
  Pn = [
    "set -C",
    '[ "$(pwd -P)" = "$1" ] || exit 4',
    '[ -z "$2" ] || ! command -v ls >/dev/null || ls -di . | { read -r id _; [ "$id" = "$2" ]; } || exit 4',
    `if [ -e .gitignore ] || [ -h .gitignore ]; then exit ${Ge}; fi`,
    "printf '*\\n' > .gitignore || exit 5",
  ].join(`
`);
async function We(e, n, r, o) {
  if (E() === "windows") return o === null ? In(e, n, r) : xn(o);
  let a = await Q(e).catch(() => {
      return;
    }),
    i =
      a === void 0
        ? void 0
        : await R(a, { bigint: !0 }).catch(() => {
            return;
          });
  if (
    a === void 0 ||
    i === void 0 ||
    !i.isDirectory() ||
    i.dev !== r.dev ||
    (Ni(r.ino)
      ? a !==
        D(
          (await Q(B(e)).catch(() => {
            return;
          })) ?? "",
          q(e),
        )
      : i.ino !== r.ino)
  )
    return;
  let { code: s } = await dt("/bin/sh", ["-c", Pn, "sh", a, Ni(r.ino) ? "" : r.ino.toString()], {
    cwd: a,
    env: {
      PATH: "/usr/bin:/bin:/run/current-system/sw/bin:/run/current-system/profile/bin",
      USER_TYPE: "external",
      NODE_ENV: "production",
    },
    extendEnv: !1,
    timeout: Tn,
    preserveOutputOnError: !1,
  });
  return s === 0 ? !0 : s === Ge ? !1 : void 0;
}
var Be = !1;
function Dn(e) {
  if (!Be)
    (Be = !0),
      t(
        `Connector downloads: can't hold the downloads folder open on this machine (${e}); saving files by path instead, which guards less well against the folder being swapped for a link`,
      );
}
var Rn = Dl(async () => {
  let [e, n] = await Promise.all([
    import("/$bunfs/root/chunk-ymf4g0pg.js"),
    import("/$bunfs/root/chunk-xycqngtv.js"),
  ]);
  return { anchored: e, host: n.createDeviceTreeHost() };
});
async function Ue(e, n) {
  let r;
  try {
    let o = await Q(B(e)),
      { anchored: a, host: i } = await Rn(),
      s = await a.openTreeAnchor(i, { gitRoot: o, realRoot: o });
    if ("unavailable" in s) return (Dn(s.unavailable), s);
    r = s;
  } catch (o) {
    return (
      t(
        `Connector downloads: the downloads folder's parent could not be opened (${b(o) ?? "unknown error"}), so nothing is downloaded`,
      ),
      "moved"
    );
  }
  try {
    let o = await r.anchorBeneath(q(e)),
      a = await o.lstat("").catch(() => {
        return;
      });
    if (a === void 0 || a.dev !== n.dev || (!Ni(a.ino) && !Ni(n.ino) && !c$t(a.ino, n.ino)))
      return (
        await o.close().catch(I),
        t(
          "Connector downloads: the folder held open is not the downloads folder that was checked, so nothing is downloaded",
        ),
        "moved"
      );
    let i = await r.lstat("").catch(() => {
      return;
    });
    return {
      anchor: o,
      idsLast: i?.dev === a.dev,
      [Symbol.asyncDispose]: () => o.close().catch(I),
    };
  } catch (o) {
    return (
      t(
        `Connector downloads: the downloads folder could not be reached from its parent (${b(o) ?? "unknown error"}), so nothing is downloaded`,
      ),
      "moved"
    );
  } finally {
    await r.close().catch(I);
  }
}
async function xn(e) {
  try {
    return (await e.anchor.create(".gitignore", Buffer.from(ye), 420), !0);
  } catch (n) {
    return b(n) === "EEXIST" ? !1 : void 0;
  }
}
async function In(e, n, r) {
  let o = await K(n, "wx", 420).catch((a) => (b(a) === "EEXIST" ? null : void 0));
  if (o === null || o === void 0) return o === null ? !1 : void 0;
  try {
    let a = await o.stat({ bigint: !0 });
    if (!(await Bbe(e, r))) return;
    let i = await R(n, { bigint: !0 }).catch(() => {
      return;
    });
    if (
      i === void 0 ||
      !i.isFile() ||
      kI(i, a) ||
      a.nlink !== 1n ||
      i.nlink !== 1n ||
      !(await Bbe(e, r))
    )
      return;
    let { bytesWritten: s } = await o.write(ye);
    return s === ye.length ? !0 : void 0;
  } catch {
    return;
  } finally {
    await o.close().catch(I);
  }
}
var Le = 47;
async function $e(e, n) {
  let r = E();
  if (r !== "linux" && r !== "wsl") return !1;
  let o;
  try {
    o = await un(`/proc/self/fd/${e.fd}`, { encoding: "buffer" });
  } catch (s) {
    let u = b(s);
    return u !== "ENOENT" && u !== "EACCES" && u !== "EPERM";
  }
  let a = o.lastIndexOf(Le);
  if (o[0] !== Le || a < 0) return !0;
  let i = await R(o.subarray(0, Math.max(a, 1)), { bigint: !0 }).catch(() => {
    return;
  });
  return i === void 0 || !i.isDirectory() || i.dev !== n.dev || (!Ni(n.ino) && i.ino !== n.ino);
}
async function ie(e) {
  try {
    return (await e, !0);
  } catch (n) {
    return b(n) === "ENOENT";
  }
}
async function Xe(e, n, { size: r, sha256Hex: o, pinned: a, idsLast: i }) {
  let s;
  try {
    s = await e();
  } catch (d) {
    return b(d) === "ENOENT" ? "nothing" : "unknown";
  }
  if (!s.isFile() || s.size !== BigInt(r)) return s.isFile() && s.size === 0n ? "empty" : "other";
  if (r === 0 || (i && !Ni(s.ino) && s.ino === a?.ino && s.dev === a.dev)) return "download";
  let u = await n().catch(() => {
    return;
  });
  if (u === void 0) return "unknown";
  try {
    let d = await u.stat({ bigint: !0 });
    if (!d.isFile() || (i && kI(s, d))) return "other";
    let _ = Ee("sha256"),
      c = 0;
    for await (let m of u.createReadStream({ autoClose: !1 })) {
      if (((c += m.length), c > r)) return "other";
      _.update(m);
    }
    let l = await e();
    return _.digest("hex") === o && l.isFile() && l.size === s.size && l.dev === s.dev && !kI(l, s)
      ? "download"
      : "other";
  } catch {
    return "unknown";
  } finally {
    await u.close().catch(I);
  }
}
async function Ye(e, n) {
  try {
    await n();
  } catch (r) {
    await e.close(),
      await n().catch(() => {
        throw r;
      });
  }
}
async function On(e, n, r) {
  let o = await K(e, "wx", 420),
    a,
    i = 0,
    s = !0,
    u = {
      path: e,
      write: async (d) => {
        for (let _ = 0; _ < d.length; ) {
          let { bytesWritten: c } = await o.write(d, _, d.length - _);
          if (c <= 0) throw Error("the write made no progress");
          (_ += c), (i += c);
        }
      },
      isElsewhere: () => $e(o, n),
      place: async (d, _, c) => {
        let l = await o.stat({ bigint: !0 }).catch(() => {
          return;
        });
        a = (w) => {
          let f = j(e, w);
          return Xe(
            () => R(f, { bigint: !0 }),
            () => K(f, vf()),
            { size: i, sha256Hex: c, pinned: s ? l : void 0, idsLast: r },
          );
        };
        let m = await fe(
          {
            take: async (w) => {
              await (await K(j(e, w), "wx", 420)).close().catch(I);
            },
            rename: (w, f) => Ye(u, () => ln(j(e, w), j(e, f))),
            unlink: (w) => _e(j(e, w)),
            look: a,
          },
          q(e),
          d,
          _,
        );
        if (s && (await $e(o, n))) return { name: void 0, refusal: void 0, left: "moved" };
        if (m.name !== void 0) u.path = j(e, m.name);
        return m;
      },
      close: () => ((s = !1), o.close().catch(I)),
      remove: () => ie(_e(u.path)),
      removeAt: async (d) => (await a?.(d)) === "download" && (await ie(_e(j(e, d)))),
    };
  return u;
}
async function Nn(e, n, r) {
  let o = await e.anchor.createAndOpen(n, 420),
    a,
    i = 0,
    s = !0,
    u = n,
    d = {
      path: r,
      write: async (_) => {
        if (o.write === void 0) throw Error("this file cannot be written in parts");
        for (let c = 0; c < _.length; ) {
          let { bytesWritten: l } = await o.write(_, c, _.length - c, i);
          if (l <= 0) throw Error("the write made no progress");
          (c += l), (i += l);
        }
      },
      isElsewhere: async () => {
        let _ = await o.stat({ bigint: !0 }).catch(() => {
            return;
          }),
          c = await e.anchor.lstat(u).catch(() => {
            return;
          });
        return _ === void 0 || c === void 0 || !c.isFile() || kI(c, _);
      },
      place: async (_, c, l) => {
        let m = await o.stat({ bigint: !0 }).catch(() => {
          return;
        });
        a = (f) =>
          Xe(
            () => e.anchor.lstat(f),
            () => e.anchor.open(f, Ie.O_RDONLY | Ie.O_NONBLOCK),
            { size: i, sha256Hex: l, pinned: s ? m : void 0, idsLast: e.idsLast },
          );
        let w = await fe(
          {
            take: async (f) => {
              await (await e.anchor.createAndOpen(f, 420)).close().catch(I);
            },
            rename: (f, h) => Ye(d, () => e.anchor.rename(f, h)),
            unlink: (f) => e.anchor.unlink(f),
            look: a,
          },
          n,
          _,
          c,
        );
        if (w.name !== void 0) (u = w.name), (d.path = j(r, u));
        return w;
      },
      close: () => ((s = !1), o.close().catch(I)),
      remove: () => ie(e.anchor.unlink(u)),
      removeAt: async (_) => (await a?.(_)) === "download" && (await ie(e.anchor.unlink(_))),
    };
  return d;
}
async function kWi(e, n) {
  for (let r of new Set([await nqs(e), ZZt(e)])) await qe(D(r, tP), n);
}
async function U2d(e, n) {
  await ae(e, { recursive: !0, mode: 448 }), await qe(e, n);
}
async function qe(e, n) {
  try {
    await ae(e).catch((i) => {
      if (b(i) !== "EEXIST") throw i;
    });
    let r = await R(e, { bigint: !0 });
    if (
      !r.isDirectory() ||
      (await dn(e)).length > 0 ||
      (await Se(e, n, !1)).found !== "none" ||
      !(await Bbe(e, r))
    )
      return;
    let o = await Ue(e, r);
    if (o === "moved") return;
    await using a = "unavailable" in o ? null : o;
    if ((await We(e, D(e, ".gitignore"), r, a)) === !0) EWt();
  } catch {}
}
async function vWi({
  offer: e,
  connectorId: n,
  folder: r,
  signal: o,
  toolUseContext: a,
  progress: i,
  stopped: s,
  ownName: u,
  authorization: d,
  carrier: _,
  onFolderReady: c,
}) {
  try {
    await BZt(B(r), Xn()), await ae(B(r), { recursive: !0, mode: 448 }), await ae(r);
  } catch (A) {
    if (b(A) !== "EEXIST") return { kind: "failed", reason: be(A) };
  }
  let l = await R(r, { bigint: !0 }).catch(() => {
    return;
  });
  if (l === void 0 || !l.isDirectory() || l.isSymbolicLink())
    return { kind: "failed", reason: "could_not_save" };
  let m = await Se(r, o, !0);
  if (m.found !== "none") return { kind: "failed", reason: re[m.found] };
  if (m.missing.some((A) => q(A).toLowerCase() === ".gitignore"))
    return { kind: "failed", reason: re.tracked };
  if (!(await Bbe(r, l))) return { kind: "failed", reason: "could_not_save" };
  let w = await Ue(r, l);
  if (w === "moved") return { kind: "failed", reason: "could_not_save" };
  let f = "unavailable" in w,
    h =
      f &&
      w.unavailable === "no_procfs" &&
      (
        await fn(B(r), { bigint: !0 }).catch(() => {
          return;
        })
      )?.dev === l.dev;
  await using p = f ? null : w;
  let P = D(r, ".gitignore"),
    O = await We(r, P, l, p);
  if (O === !0) EWt();
  if (O === void 0 || !(await Bbe(r, l))) return { kind: "failed", reason: "could_not_save" };
  let L = await R(P, { bigint: !0 }).catch(() => {
      return;
    }),
    y =
      L?.isFile() === !0
        ? await K(P, vf()).catch(() => {
            return;
          })
        : void 0,
    F = await y?.stat({ bigint: !0 }).catch(() => {
      return;
    }),
    g =
      L !== void 0 &&
      F !== void 0 &&
      F.isFile() &&
      !kI(L, F) &&
      F.size <= 3n &&
      [
        "*",
        `*
`,
        `*\r
`,
      ].includes((await y?.readFile({ encoding: "utf8" }).catch(() => "")) ?? "");
  if ((await y?.close().catch(I), !g))
    return { kind: "failed", reason: O ? "could_not_save" : "folder_not_kept_out_of_git" };
  if (!(await Bbe(r, l))) return { kind: "failed", reason: "could_not_save" };
  c?.();
  let v = await yn(e, n, o, a, s, d, _);
  if (v.kind === "failed") return v;
  let { body: S, length: x, mimeType: W, deadline: V } = v,
    T,
    Fe = "could_not_save",
    de = jn(W),
    Te = u ? await Yn().catch(I) : void 0,
    en = [
      ...(Te === void 0 ? [] : he(qn(e.name, W, (A) => Te.taskFileDiskName(A, J(de).name)))),
      ...he(de),
    ];
  if (await Bbe(r, l))
    for (let A of he(de)) {
      let z = `.${A}${pn}`;
      try {
        T = p === null ? await On(D(r, z), l, h) : await Nn(p, z, D(r, z));
        break;
      } catch (ee) {
        if (b(ee) !== "EEXIST") {
          Fe = be(ee);
          break;
        }
      }
    }
  if (T !== void 0 && (!(await Bbe(r, l)) || (await T.isElsewhere())))
    return (await T.close(), S.destroy(), { kind: "failed", reason: "could_not_save" });
  if (T === void 0) return (S.destroy(), { kind: "failed", reason: Fe });
  await tVs(T.path);
  let nn = Object.hasOwn(Mbe, W) && x <= PRs,
    M = await Cn(
      S,
      x,
      e.sha256Hex,
      o,
      V,
      nn,
      X(Bn, { safe: !0 }),
      i === void 0 ? T.write : i.counting(T.write, x),
    );
  if (M.kind === "failed") {
    await T.close();
    let A = { ...v.facts, ...M.facts, bytesReceived: M.received };
    t(`Connector downloads: the file's body was not kept (${M.reason}): ${ze(A)}`);
    let z = await Bbe(r, l),
      ee = z && (await T.remove());
    return {
      kind: "failed",
      reason: M.reason,
      facts: A,
      ...(!ee && M.received > 0 && { leftBehind: { path: z ? T.path : void 0, whole: !1 } }),
    };
  }
  let U = (await Bbe(r, l))
    ? await T.place(en, o, M.sha256Hex)
    : { name: void 0, refusal: void 0, left: "moved" };
  await T.close();
  let Z = { ...v.facts, bytesReceived: x };
  if (U.name === void 0)
    (Z.errno = Zo(U.refusal)),
      t(
        `Connector downloads: a finished file was not given its saved name (${typeof U.left === "string" ? U.left : "maybe at a name"}, ${b(U.refusal) ?? "no error code"})`,
      );
  let H = U.name === void 0 ? U.left : void 0;
  if (H === "moved" || !(await Bbe(r, l))) return we("could_not_save", o, Z, { path: void 0 });
  if (H === "gone" || (H === "at_part" && o.aborted && (await T.remove())))
    return we("could_not_save", o, Z);
  let ce = typeof H === "object" ? D(r, H.maybeAt) : T.path,
    Y = await Se(r, o, !1),
    le = Y.found === "none" && m.index !== Y.index,
    Pe =
      Y.found !== "none" || le
        ? !1
        : await ue(
            Promise.all(
              m.missing.map((A) =>
                R(A).then(
                  () => !0,
                  () => !1,
                ),
              ),
            ).then((A) => A.includes(!0)),
            ve,
          );
  if (Y.found !== "none" || le || Pe !== !1) {
    let A = await Bbe(r, l),
      z = A && (typeof H === "object" ? await T.removeAt(H.maybeAt) : await T.remove());
    return {
      kind: "failed",
      reason:
        Y.found !== "none"
          ? re[Y.found]
          : le
            ? "saved_path_tracked"
            : Pe === !0
              ? "saved_path_already_tracked"
              : re.unknown,
      ...(!z && x > 0 && { leftBehind: { path: A ? ce : void 0, whole: !0 } }),
    };
  }
  if (H !== void 0)
    return we(H === "at_part" ? "could_not_name" : "could_not_save", o, Z, { path: ce });
  return {
    kind: "saved",
    path: ce,
    bytes: M.bytes,
    mimeType: W,
    size: x,
    sha256Hex: M.sha256Hex,
    folder: l,
  };
}
function be(e) {
  switch (b(e)) {
    case "ENOSPC":
    case "EDQUOT":
      return "disk_full";
    case "EACCES":
    case "EPERM":
    case "EROFS":
      return "write_refused";
    default:
      return "could_not_save";
  }
}
function we(e, n, r, o) {
  return {
    kind: "failed",
    reason: n.aborted ? "aborted" : e,
    facts: r,
    ...(o !== void 0 && r.bytesReceived !== 0 && { leftBehind: { ...o, whole: !0 } }),
  };
}
function j(e, n) {
  return D(B(e), n);
}
async function Cn(e, n, r, o, a, i, s, u) {
  let d = Ee("sha256"),
    _ = i ? Buffer.alloc(n) : void 0,
    c = Buffer.alloc(0),
    l = 0,
    m,
    w;
  try {
    for await (let h of e) {
      let p = Buffer.isBuffer(h) ? h : Buffer.from(h);
      if (((l += p.length), l > n)) {
        m = "contents_mismatch";
        break;
      }
      if (s && c.length < ge) {
        if (
          ((c = Buffer.concat([c, p.subarray(0, ge - c.length)])),
          c.length === ge && c.subarray(8, 12).equals(Ln) && c.readUInt32LE(16) === 0)
        ) {
          m = "duckdb_database";
          break;
        }
      }
      d.update(p), _?.set(p, l - p.length);
      try {
        await u(p);
      } catch (P) {
        m = be(P);
        break;
      }
    }
  } catch (h) {
    let p = h instanceof N ? h : void 0;
    (w = p?.facts), (m = a.aborted ? se(o, a) : (p?.reason ?? "cut_off"));
  }
  if ((e.destroy(), m === void 0 && l !== n)) m = "cut_off";
  if (m === "cut_off" && r !== void 0 && n > Me && l >= n - Me) m = "ended_unchecked";
  let f = d.digest("hex");
  if (m === void 0 && r !== void 0 && f !== r) m = "contents_mismatch";
  return m === void 0
    ? { kind: "read", bytes: _, sha256Hex: f }
    : { kind: "failed", reason: m, received: l, facts: w };
}
var Bn = "tengu_lexical_crane",
  Ln = Buffer.from("DUCK"),
  ge = 20,
  Me = 65536;
function ke(e) {
  return AbortSignal.any([e, AbortSignal.timeout(Ae)]);
}
function $n(e, n) {
  if (e !== 429 || Ve(n["x-should-retry"]) !== !0) return;
  let r = DOe(hh(n["retry-after"]) ?? 5000, 1000, 30000),
    o = Uye() ? 0 : Math.random() * z1t;
  return Math.round(r * (1 + o));
}
function Ve(e) {
  switch (e) {
    case "true":
      return !0;
    case "false":
      return !1;
  }
  return;
}
var Mn = new Set([
    "sign_in_not_checked",
    "organization_not_checked",
    "request_token_expired",
    "availability_not_checked",
    "connector_not_checked",
    "connector_read_failed",
    "listing_read_failed",
    "connector_read_refused",
    "store_error",
    "key_not_available",
  ]),
  Hn = new Set([
    "request_token_missing",
    "availability_unknown",
    "connector_not_readable",
    "listing_not_readable",
    "listing_unusable",
    "listing_address_unusable",
    "address_check_too_long",
    "address_not_compared",
    "key_refused",
    "not_ready",
  ]);
function zn(e, n, r, o, a) {
  switch (n) {
    case "not_found":
      return "address_used_or_gone";
    case "link_expired":
      return "link_expired";
    case "partner_too_slow":
      return "partner_too_slow";
    case "too_large":
      return "relay_too_large";
    case "check_failed":
      switch (r) {
        case "web_page_not_file":
          return "web_page_not_file";
        case "type_mismatch":
          return "type_mismatch";
        default:
          return "contents_mismatch";
      }
    case "downloads_not_available":
      switch (r) {
        case "organization_setting":
          return "downloads_blocked_by_admin";
        case "sign_in_not_accepted":
          return "sign_in_not_accepted";
        default:
          return "downloads_not_available";
      }
    case "partner_refused":
      switch (r) {
        case "redirect":
          return "storage_redirected";
        case "content_encoded":
          return "compressed";
        case void 0:
          if (a === 404) return "storage_not_found";
          return a !== void 0 && a >= 400 ? "storage_refused" : "partner_failed";
        default:
          return "partner_failed";
      }
    case "range_not_supported":
      return "storage_without_ranges";
    case "file_changed":
      return "changed_meanwhile";
    case "partner_error":
      return "storage_error";
    case "partner_unreachable":
      return "storage_unreachable";
    case "link_unreadable":
    case "link_address_blocked":
    case "header_not_allowed":
      return "link_refused";
    case "connector_not_listed":
    case "connector_not_verified":
    case "connector_not_eligible":
      return "connector_not_allowed";
    case "connector_locked":
      return "connector_locked";
    case "connector_not_visible":
    case "connector_not_found":
      return "connector_no_access";
    case "ip_not_in_allowed_range":
      return "network_not_allowed";
    case "busy":
      return "relay_busy";
    case "caller_not_allowed":
    case "bad_request":
    case "method_not_allowed":
      return "service_fault";
    case "internal_error":
      switch (r) {
        case "route_not_set_up":
        case "no_size_cap":
        case "server_host_not_set_up":
          return "service_fault";
        default:
          return "failed";
      }
    case "unavailable":
      switch (r) {
        case "connector_changed":
          return "connector_changed";
        case "listing_changed":
          return "directory_changed";
        default:
          break;
      }
      if (r !== void 0 && Mn.has(r)) return "service_unavailable";
      if (r !== void 0 && Hn.has(r)) return "service_fault";
      if (o !== void 0) return o ? "service_unavailable" : "service_fault";
      return "failed";
    case void 0:
      break;
  }
  switch (e) {
    case 401:
      return "sign_in_refused";
    case 429:
    case 503:
      return "relay_busy";
    case 504:
      return "partner_too_slow";
  }
  return o === !1 ? "refused" : "failed";
}
function jn(e) {
  return `download-${ORs.next()}${Qe(e)}`;
}
var Gn = 80,
  ne = 200,
  Wn = { ".jpeg": ".jpg", ".tif": ".tiff" },
  Un =
    /\.json$|^(cmakecache|cmakelists|conanfile|constraints|requirements|test.*)\.txt$|^download-[\da-f]{8}(-\d+)?\.\w+$/i,
  Yn = () => import("/$bunfs/root/chunk-z259ddx0.js");
function qn(e, n, r) {
  let o = e.split(/[/\\]/).at(-1) ?? "",
    { name: a, ext: i } = J(o),
    s = r(
      Buffer.byteLength(o) <= ne - 20 || i.length > 16
        ? see(o, ne - 20)
        : `${see(a, ne - 20 - i.length)}${i}`,
    )
      .replace(/[\u200c\u200d\ufe0e\ufe0f]/g, "")
      .replace(qWt, "_")
      .replace(YWt, "_")
      .replace(/(\p{M}{8})\p{M}+/gu, "$1_"),
    u = J(s),
    d = Qe(n),
    _ = u.ext.toLowerCase(),
    c = Wn[_] ?? _,
    l =
      c === d ||
      (d === ".txt" && Kn.has(c.slice(1))) ||
      (d === ".bin" && !Jn.has(c) && (Ke.has(c.slice(1)) || [...Je.values()].includes(c))),
    m = l ? u.ext : d,
    f = see([...(l ? u.name : s)].slice(0, Gn).join(""), ne - m.length)
      .replace(/[. ]+$/, "")
      .replace(Vn, "_")
      .replace(/(?<=[^._])[._]+$/, ""),
    h = r(`${f}${m}`);
  return Un.test(Aa(h)) && J(h).name !== r("") ? `connector-${h}` : h;
}
var Vn = new RegExp(`(?:_|(?!${qXe})[^])+`, "gu");
function he(e) {
  let { name: n, ext: r } = J(e);
  return Array.from({ length: hn }, (o, a) => (a === 0 ? e : `${n}-${a}${r}`));
}
var ORs = {
    next() {
      return sn(4).toString("hex");
    },
  },
  Ke = new Set([
    "pdf",
    "csv",
    "txt",
    "md",
    "json",
    "zip",
    "docx",
    "xlsx",
    "pptx",
    "png",
    "jpg",
    "gif",
    "webp",
    "ico",
    "mp3",
    "wav",
    "ogg",
    "mp4",
    "webm",
    "woff2",
    "woff",
    "ttf",
    "otf",
    "tsv",
    "log",
    "rtf",
    "doc",
    "xls",
    "ppt",
    "odt",
    "ods",
    "odp",
    "epub",
    "ics",
    "vcf",
    "eml",
    "srt",
    "vtt",
    "gz",
    "tar",
    "tgz",
    "bz2",
    "xz",
    "7z",
    "rar",
    "bmp",
    "avif",
    "m4a",
    "aac",
    "flac",
    "aiff",
    "opus",
    "m4v",
    "avi",
    "mkv",
    "parquet",
    "psd",
    "pages",
    "numbers",
    "ndjson",
    "geojson",
    "gpx",
    "mbox",
    "sqlite",
    "sqlite3",
    "db",
    "arrow",
    "feather",
    "zst",
    "mpg",
    "mpeg",
    "3gp",
    "aif",
  ]),
  Kn = new Set([
    "csv",
    "tsv",
    "md",
    "json",
    "log",
    "srt",
    "vtt",
    "ics",
    "vcf",
    "eml",
    "ndjson",
    "geojson",
    "gpx",
    "mbox",
  ]),
  Jn = new Set([".doc", ".xls", ".ppt", ".rtf"]),
  Je = new Map([
    ["image/heic", ".heic"],
    ["image/heif", ".heif"],
    ["image/tiff", ".tiff"],
    ["video/quicktime", ".mov"],
    ["application/vnd.ms-powerpoint", ".ppt"],
    ["application/rtf", ".rtf"],
  ]);
function Qe(e) {
  let n = Je.get(e);
  if (n !== void 0) return n;
  let r = kHe(e === "application/csv" ? "text/csv" : e);
  if (Ke.has(r)) return `.${r}`;
  return /^text\/|[/+](json|xml|javascript)$/.test(e) ? ".txt" : ".bin";
}
async function EWi(e) {
  try {
    let n = await R(e);
    return n.isDirectory() && !n.isSymbolicLink();
  } catch (n) {
    return b(n) === "ENOENT";
  }
}
var re = {
    tracked: "folder_tracked_by_git",
    own_repository: "folder_is_repository",
    not_checkable: "repository_not_checkable",
    unknown: "git_check_failed",
    aborted: "aborted",
  },
  ve = 1e4;
async function Se(e, n, r) {
  let o = [],
    a = await Ze(e);
  if (a !== "no") return { found: a === "yes" ? "own_repository" : "unknown", missing: o };
  let i = await Zn(B(e));
  if (i === null) return { found: "none", missing: o };
  if (i === "unknown") return { found: "unknown", missing: o };
  let s = _s(B(e));
  if (s === null || cn(s) !== cn(i) || Sp(s) === null)
    return { found: "not_checkable", missing: o };
  let [u, d] = await Promise.all([
    Q(s).catch(() => {
      return;
    }),
    Q(B(e)).catch(() => {
      return;
    }),
  ]);
  if (u === void 0 || d === void 0) return { found: "not_checkable", missing: o };
  let _ = mn(u, D(d, q(e)));
  if (_ === "" || _ === ".." || _.startsWith(`..${Oe}`) || _n(_))
    return { found: "not_checkable", missing: o };
  let c = _.split(Oe).join("/"),
    l = Qn(c),
    m = await dt(
      Wt(),
      [...tb, Uan, "ls-files", "-z", "--", `:(glob,icase)${l}`, `:(glob,icase)${l}/**`],
      {
        cwd: u,
        preserveOutputOnError: !1,
        abortSignal: n,
        timeout: ve,
        encoding: "utf8-keep-bom",
        env: Ku(s, {
          GIT_LITERAL_PATHSPECS: "0",
          GIT_GLOB_PATHSPECS: "0",
          GIT_NOGLOB_PATHSPECS: "0",
          GIT_ICASE_PATHSPECS: "0",
        }),
      },
    );
  if (n.aborted) return { found: "aborted", missing: o };
  if (m.code !== 0) return { found: "unknown", missing: o };
  if (m.stdout.split("\x00").some((y) => y !== "")) return { found: "tracked", missing: o };
  let w = await dt(Wt(), [...tb, Uan, "ls-files", "-z"], {
    cwd: u,
    preserveOutputOnError: !1,
    abortSignal: n,
    timeout: ve,
    encoding: "utf8-keep-bom",
    env: Ku(s, {
      GIT_LITERAL_PATHSPECS: "0",
      GIT_GLOB_PATHSPECS: "0",
      GIT_NOGLOB_PATHSPECS: "0",
      GIT_ICASE_PATHSPECS: "0",
    }),
  });
  if (n.aborted) return { found: "aborted", missing: o };
  if (w.code !== 0) return { found: "unknown", missing: o };
  let f = Ee("sha256").update(w.stdout).digest("hex");
  if (!r) return { found: "none", missing: o, index: f };
  let h = await R(D(d, q(e)), { bigint: !0 }).catch(() => {
    return;
  });
  if (h === void 0) return { found: "unknown", missing: o };
  let p = oe(B(c)),
    P = new Map();
  for (let y of w.stdout.split("\x00")) {
    let F = y.lastIndexOf("/"),
      g = F === -1 ? "" : y.slice(0, F),
      v = g.lastIndexOf("/"),
      S = g.slice(v + 1),
      x = y.slice(F + 1);
    if (
      g === "" ||
      [S, x].some((V) => V === "." || V === ".." || V.includes("\\")) ||
      oe(g) === oe(c) ||
      oe(v === -1 ? "." : g.slice(0, v)) !== p
    )
      continue;
    let W = P.get(S);
    if (W === void 0) P.set(S, [x]);
    else W.push(x);
  }
  let O = (
    await Promise.all(
      [...P].map(async ([y, F]) => {
        let g = await R(D(d, y), { bigint: !0 }).catch(() => {
          return;
        });
        return g !== void 0 &&
          g.isDirectory() &&
          !g.isSymbolicLink() &&
          !Ni(g.ino) &&
          g.dev === h.dev &&
          g.ino === h.ino
          ? F.map((v) => D(d, y, v))
          : [];
      }),
    )
  ).flat();
  if (
    (
      await Promise.all(
        O.map((y) =>
          R(y).then(
            () => !0,
            () => !1,
          ),
        ),
      )
    ).includes(!0)
  )
    return { found: "tracked", missing: o };
  return { found: "none", missing: O, index: f };
}
function Qn(e) {
  return e
    .split("/")
    .map((n) => (/[^\u0000-\u007f]/u.test(n) ? "*" : n.replace(/[*?[\\\]]/g, "?")))
    .join("/");
}
function oe(e) {
  return e.normalize("NFC").toLowerCase();
}
async function Ze(e) {
  return R(D(e, ".git")).then(
    () => "yes",
    (n) => {
      let r = b(n);
      return r === "ENOENT" || r === "ENOTDIR" ? "no" : "unknown";
    },
  );
}
async function Zn(e) {
  let n = wn(e);
  for (;;) {
    let r = await Ze(n);
    if (r === "yes") return n;
    if (r === "unknown") return "unknown";
    let o = B(n);
    if (o === n) return null;
    n = o;
  }
}
function pe(e) {
  return typeof e === "string" && /^[a-z0-9_]{1,64}$/.test(e) ? e : void 0;
}
function se(e, n) {
  if (e.aborted) return "aborted";
  return n.aborted ? "ran_out_of_time" : "failed";
}
function I() {}
export { PRs, kWi, U2d, vWi, ORs, EWi };
