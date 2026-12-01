// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hf, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Re, so, la, qt, Bb } from "/$bunfs/root/chunk-262h6c8g.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { bFe, Ine, zIn, KIn, VIn, kFe } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { X_, $r, Iye } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { UB } from "/$bunfs/root/chunk-jcvt2azr.js";
import { uoe, rF } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { m3s, Dxn, nPe } from "/$bunfs/root/chunk-vdhp21md.js";
import {
  _ke,
  XQt,
  JQt,
  Aqr,
  SB,
  rPe,
  xFt,
  OKo,
  V9,
  Jxn,
  bNe,
  QQt,
  Cit,
  Xto,
} from "/$bunfs/root/chunk-vwzz30b6.js";
import { aQ, Rj } from "/$bunfs/root/chunk-63ex2r81.js";
import { vFt } from "/$bunfs/root/chunk-51cgqxjk.js";
import {
  gf,
  K0,
  Z5s,
  W9,
  xVr,
  t3s,
  Tj,
  one,
  rne,
  s8e,
  gFt,
  Sto,
  wto,
  bto,
  o3s,
  kto,
  yFt,
  r3s,
  s3s,
  FVr,
  i3s,
  $Vr,
  vto,
  Eto,
  UQt,
} from "/$bunfs/root/chunk-r3xes2v1.js";
import { w$, vze, aVo } from "/$bunfs/root/chunk-t357ka0x.js";
import { Abt, Oit, HFt, sn, Mit, yge } from "/$bunfs/root/chunk-xqza341a.js";
import { C8, k2 } from "/$bunfs/root/chunk-akj0nqhc.js";
import { hZt } from "/$bunfs/root/chunk-rn28h404.js";
import { createHash as j } from "crypto";
var wVn = 4096,
  X = 16777216,
  D = 90000,
  Q = "x-frame-doc-sha256",
  Z = "x-frame-doc-seq",
  J = f(() =>
    qt({
      ver: Re(),
      files: Bb(
        qt({
          sha256: Re().regex(C8),
          size: so().int().nonnegative().max(vFt),
          contentType: Re().regex(k2),
        }),
      ),
      narrowed: la().optional(),
    }),
  );
function x(r) {
  return r === "file list" ? "artifact_file_list" : "artifact_file_read";
}
function k(r, n, h, p = !0) {
  if (p) m(x(r), n);
  return { kind: "error", message: `${r} failed: ${h}`, reason: n };
}
function M(r) {
  let n = r - 1;
  return n >= 1048576 ? `${n >> 20} MiB` : `${n >> 10} KiB`;
}
var W =
    "published-file reads run only from a local session or an Anthropic-hosted cloud session with its gateway relay enabled; retrying from here will not help",
  ee =
    "published-file reads aren't available from this kind of session; retrying from here will not help";
async function N(r, n, h, p, { admitPublicRead: e, probeToolUseId: u }) {
  if (!$r.test(r.slug)) return k(n, "invalid_slug", "not a valid artifact id");
  let l = OKo(),
    b = !l && (rPe() || (Xto() && !V9(UB)));
  if (!b && !l && s.CLAUDE_CODE_REMOTE) return k(n, "relay_unavailable", W);
  let o = l || (Tn() && xFt());
  if (b && !SB(Aqr) && !o) return k(n, "relay_not_served", ee);
  let i = await Tj(r, x(n), h, {
    gatePublicRead: !1,
    relayOnly: !o,
    credentials: p,
    probeToolUseId: u,
  });
  if (i.err !== null) {
    let E = i.errorCode === "boot_relay_error";
    if (E && (i.status === 403 || i.status === 404))
      return {
        kind: "error",
        reason: "relay_refused",
        message: `${n} failed: published-file reads from a cloud session go through the session gateway's artifact relay, which is not enabled for this session yet; retrying from here will not help`,
      };
    if (E && i.status === 401)
      return {
        kind: "error",
        reason: "relay_unauthorized",
        message: `${n} failed: the session gateway did not accept this session's credential for the artifact relay; retrying from here will not help`,
      };
    return { kind: "error", message: i.err.replace(/^artifact read/, n), reason: i.errorCode };
  }
  let y = i.assetToken === void 0;
  if (y && !w$())
    return k(
      n,
      "tokenless",
      "this artifact is served to you as a public (non-member) reader, and its files are not readable that way",
    );
  if (y && e?.() !== !0) return (a(x(n), vze), k(n, vze, aVo, !1));
  let R =
      i.data.cowritten === !0 ||
      i.data.artifactKind === Rj ||
      sn(r.slug)?.cowritten === !0 ||
      sn(r.slug)?.artifactKind === Rj,
    S = Mit(r.slug, i.data.type),
    w = s3s(i),
    F = y ? "public" : FVr(w) ? void 0 : i.data.perm?.mode || void 0,
    T = HFt(i.data.perm?.role === "owner", Oit(i.data.outsideWriter), sn(r.slug)?.outsideWriter);
  return {
    kind: "ok",
    target: r,
    ver: i.ver,
    assetToken: i.assetToken,
    publicRead: y,
    relay: b && !y,
    frameContent: !y && bto(i.data),
    credentials: p,
    agentDirect: o,
    cowritten: R,
    typeLocked: S,
    writerClass: rne(i.data.perm?.role),
    owner: i.data.perm?.role === "owner",
    ...(F !== void 0 && { audience: yge(F, i.data.shared).mode }),
    foreign:
      i.data.authoredByOthers === !0 ||
      sn(r.slug)?.authoredByOthers === !0 ||
      aQ(i.data.outsidersMayHaveWritten) ||
      sn(r.slug)?.outsidersMayHaveWritten === !0 ||
      i.data.perm?.role !== "owner" ||
      R ||
      S ||
      T,
    outsideOrg: T,
    orgRelation: w,
    livePaths: m3s(i.data).map((E) => E.path),
    typePaths: t3s(i.data.files)?.type ?? [],
    source: r3s(i),
    ...(typeof i.data.title === "string" && { title: i.data.title }),
    ...(i.data.favicon !== void 0 && { favicon: i.data.favicon }),
    ...(i.data.publishPreconditions === !0 && { publishPreconditions: !0 }),
    filesCounted:
      typeof i.data.fileCount === "number" &&
      Number.isSafeInteger(i.data.fileCount) &&
      i.data.fileCount > 0,
    reused: i.reused === !0,
  };
}
async function I(r, n, h, p, e, u, l = !0, b = !1) {
  let o = (g, _) => k(h, g, _, l),
    i = (g) => ({ kind: "status", status: g }),
    { target: y, assetToken: R } = r,
    { host: S, base: w, headers: F } = vto(y),
    T = () => (
      le().contentHostEgressDenied.add(y.env),
      o(
        "egress_blocked",
        `this environment's network allowlist blocks ${S}, so the file cannot be fetched (access to the artifact itself is fine). ${r.publicRead ? `Public artifacts from outside your organization are fetched from that host directly, so it must be on this session's network allowlist. ${Eto(y.env)}` : s.CLAUDE_CODE_REMOTE ? "This is a restriction of where this session runs; retrying from here will not help." : `To allow it, add *.frame.${y.env === "staging" ? "staging." : ""}claudeusercontent.com to the environment's allowed domains.`}`,
      )
    ),
    E = (g, _) => (
      t(`[artifact] ${h}: egress proxy denied (${_})`),
      o("egress_denied", `artifact content fetch refused by the environment's egress proxy (${g})`)
    ),
    A = !1,
    P;
  if (r.frameContent && o3s() && R !== void 0) {
    try {
      P = await kto(y.slug, n, {
        token: R,
        timeout: D,
        maxContentLength: p,
        signal: e,
        credentials: r.credentials,
      });
    } catch (g) {
      if (Mc(g) || g instanceof Ie) throw g;
      if (!r.relay)
        return b
          ? i(0)
          : o(
              "request_error",
              `the content fetch failed in transit, timed out, or exceeded the ${M(p)} limit`,
            );
    }
    A = P?.kind === "answer";
  }
  let v = r.relay && !A,
    d;
  try {
    if (P?.kind === "answer") d = P;
    else if (v) {
      if (R === void 0)
        return o(
          "internal",
          "internal error: a public artifact read was routed where it cannot be served \u2014 this is a bug in this build; do not retry",
        );
      let g = await wto(y.slug, n, {
        token: R,
        timeout: D,
        maxContentLength: p,
        signal: e,
        retryBudget: u,
      });
      if (!g.ok)
        return o(
          g.reason.replace(/-/g, "_"),
          g.reason === "no-auth"
            ? hZt(g.detail)
            : `artifact content is unreachable from this session (${g.reason})`,
        );
      d = { status: g.status, headers: g.response.headers, data: g.data };
    } else {
      let g = R === void 0 ? "" : `?__frame_t=${encodeURIComponent(R)}`,
        _ = await ec.get(`${w}${n}${g}`, {
          signal: e,
          timeout: D,
          responseType: "arraybuffer",
          maxRedirects: 0,
          maxContentLength: p,
          validateStatus: () => !0,
          ...(F && { headers: F }),
        });
      if (Ine(_.status, _.headers)) return T();
      let B = kFe(_.headers);
      if (B !== void 0 && (_.status < 200 || _.status >= 300)) return E(`HTTP ${_.status}`, B);
      d = { status: _.status, headers: _.headers, data: _.data };
    }
  } catch (g) {
    if (Mc(g) || g instanceof Ie) throw g;
    if (v && !b) Cit();
    let _ = v ? void 0 : rF(g);
    if (_ !== void 0) {
      if (Ine(_.connectStatus, _.headers)) return T();
      let B = kFe(_.headers);
      if (B !== void 0) return E(uoe(_.connectStatus), B);
      let Y = VIn(_.headers);
      if (Y !== void 0) t(`[artifact] ${h}: proxy refused, marker ${Y}`);
      return b
        ? i(0)
        : o(
            "proxy_refused",
            `the proxy refused the connection to the artifact's content host (${uoe(_.connectStatus)})`,
          );
    }
    return b
      ? i(0)
      : o(
          "request_error",
          `the content fetch failed in transit, timed out, or exceeded the ${M(p)} limit`,
        );
  }
  if (b && d.status !== 200) return i(d.status);
  if (!v && !A) le().contentHostEgressDenied.delete(y.env);
  if (v && QQt(d.status)) return o("relay_unavailable", W);
  if (v && JQt(d.status, d.data))
    return o("network_off", `${XQt}; retrying from here will not help`);
  if (v && one(d.status)) return o(`http_${d.status}`, Sto(d.status));
  if (v) Cit(d.status);
  if (d.status === 404)
    return {
      kind: "status",
      status: 404,
      frameNotFound:
        d.data !== void 0 && d.data.byteLength <= 256 && _ke(Buffer.from(d.data).toString("utf8")),
    };
  if (
    R === void 0 &&
    d.status === 403 &&
    Abt(
      d.headers,
      bFe(d.headers, d.data, (g) => g),
    )
  )
    return { kind: "status", status: 403 };
  let L = v
    ? void 0
    : zIn({
        status: d.status,
        headers: d.headers,
        data: d.data,
        redact: (g) => UQt(g, R),
        label: `[artifact] ${h}`,
      });
  if (L !== void 0) return o(L, KIn[L]);
  if (d.status === 401 || d.status === 403)
    return o(
      `http_${d.status}`,
      v
        ? "the cloud session's artifact mount refused the read \u2014 file reads may not be enabled for this session, or the artifact was unshared or taken down"
        : "access to the artifact content was refused \u2014 the artifact may have been unshared or taken down",
    );
  if (d.status !== 200)
    return o(
      `http_${d.status}`,
      `unexpected answer from the ${A ? "artifact service" : "content host"} (HTTP ${d.status})`,
    );
  if (v) bNe(UB);
  let C = d.headers,
    O = v || A ? yFt(C) : C?.["content-type"],
    U = String(C?.[Q] ?? "").toLowerCase(),
    z = String(C?.[Z] ?? "");
  return {
    kind: "ok",
    status: 200,
    bytes: Buffer.from(d.data ?? new ArrayBuffer(0)),
    contentType: typeof O === "string" ? qe(O, ";").trim().toLowerCase() : "",
    ...(C8.test(U) && { docSha256: U }),
    ...(/^\d{1,15}$/.test(z) && { docSeq: Number(z) }),
  };
}
function q(r, n, h, p) {
  let e;
  try {
    e = J().safeParse(te(r.toString("utf8")));
  } catch {
    return k(
      h,
      "bad_json",
      "the artifact service answered with something other than a file list",
      p,
    );
  }
  if (!e.success)
    return k(
      h,
      "bad_shape",
      "the artifact service answered with a file list this version of the tool cannot read",
      p,
    );
  if (e.data.ver !== n)
    return k(
      h,
      "bad_shape",
      "the artifact service answered with the file list of another version of this artifact; try again",
      p,
    );
  return e.data;
}
async function H(r, n, h, p, e = !0) {
  let u = await I(r, `/_f/${r.ver}/${Iye}`, n, X + 1, h, p, e);
  if (u.kind !== "ok") return u;
  let l = q(u.bytes, r.ver, n, e);
  if ("kind" in l) return l;
  let b = Object.entries(l.files);
  if (b.length > wVn) return k(n, "too_many", `the file list names more than ${wVn} files`, e);
  return {
    kind: "ok",
    files: b
      .filter(
        ([i]) => i.length <= K0 && !/[\p{Cc}\p{Cf}\p{Co}\p{Zl}\p{Zp}]/u.test(i) && Hf(i) && !Z5s(i),
      )
      .map(([i, y]) => ({
        path: i,
        contentType: y.contentType,
        sizeBytes: y.size,
        sha256: y.sha256,
      }))
      .sort((i, y) => (i.path < y.path ? -1 : i.path > y.path ? 1 : 0)),
    narrowed: l.narrowed === !0,
  };
}
async function QSe(r, n, h, p = {}) {
  let e = await N(r, "file list", n, h, p);
  if (e.kind === "error") return e;
  let u = await H(e, "file list", n, gFt());
  if (u.kind === "error") return u;
  if (u.kind === "status") {
    if (u.status === 404 && !e.filesCounted && (!e.relay || u.frameNotFound === !0))
      return (
        a("artifact_file_list", "single_page"),
        {
          kind: "error",
          reason: "single_page",
          message:
            "this artifact is a single page with no separately published files, so there is no file list; read the page itself",
          ver: e.ver,
          cowritten: e.cowritten,
          typeLocked: e.typeLocked,
        }
      );
    if (e.publicRead && u.status === 403) {
      if (await re(e, n))
        return (
          a("artifact_file_list", "single_page"),
          {
            kind: "error",
            reason: "single_page",
            message:
              "this public artifact is a single page with no separately published files, so there is no file list; read the page itself",
            ver: e.ver,
            cowritten: e.cowritten,
            typeLocked: e.typeLocked,
          }
        );
      return k(
        "file list",
        "public_refused",
        "this public artifact's files are not available to readers outside its organization right now \u2014 it may no longer be public, or it was taken down",
      );
    }
    return (
      m("artifact_file_list", `http_${u.status}`),
      k(
        "file list",
        `http_${u.status}`,
        e.relay
          ? e.filesCounted
            ? "not found through this cloud session's artifact mount \u2014 the artifact has published files, but file reads are not enabled for this session yet or the artifact service does not offer their list yet; retrying from here will not help"
            : "not found through this cloud session's artifact mount \u2014 this artifact is a single page with no separate files, or file reads are not enabled for this session yet"
          : "the artifact has published files, but the artifact service does not offer their list yet; retrying from here will not help",
        !1,
      )
    );
  }
  return (
    c("artifact_file_list", {
      relay: e.relay,
      files: u.files.length,
      ...(e.agentDirect && { agent_direct: !0 }),
      ...(e.publicRead && { public: !0 }),
      ...(e.reused && { boot_reused: !0 }),
    }),
    {
      kind: "ok",
      ver: e.ver,
      files: u.files.map((l) => (e.livePaths.includes(l.path) ? { ...l, live: !0 } : l)),
      relay: e.relay,
      agentDirect: e.agentDirect,
      cowritten: e.cowritten,
      typeLocked: e.typeLocked,
      writerClass: e.writerClass,
      owner: e.owner,
      ...(e.audience !== void 0 && { audience: e.audience }),
      foreign: e.foreign,
      outsideOrg: e.outsideOrg,
      publicRead: e.publicRead,
      narrowed: e.publicRead && u.narrowed,
      ...(e.typePaths.length > 0 && { typePaths: e.typePaths }),
      ...(e.title !== void 0 && { title: e.title }),
      ...(e.favicon !== void 0 && { favicon: e.favicon }),
      ...(e.publishPreconditions === !0 && { publishPreconditions: !0 }),
    }
  );
}
function G(r) {
  return {
    ver: r.ver,
    relay: r.relay,
    agentDirect: r.agentDirect,
    cowritten: r.cowritten,
    typeLocked: r.typeLocked,
    writerClass: r.writerClass,
    foreign: r.foreign,
    outsideOrg: r.outsideOrg,
    ...(r.orgRelation === "external" && { external: !0 }),
    offOrgRamp: FVr(r.orgRelation),
    publicRead: r.publicRead,
    ...(r.title !== void 0 && { title: r.title }),
  };
}
function V(r, n, h = !0) {
  let p = r.relay && !(n.frameNotFound === !0 && Jxn(UB));
  return k(
    "file read",
    `http_${n.status}`,
    p
      ? `not found through this cloud session's artifact mount \u2014 no file is published at that path in the served version, or file reads are not enabled for this session yet; action "list_files" shows the paths`
      : r.publicRead
        ? 'this public artifact serves no file at that path to readers outside its organization \u2014 action "list_files" shows the paths it does serve (or the artifact is no longer public)'
        : 'no file is published at that path in the served version \u2014 action "list_files" shows the paths',
    h,
  );
}
async function re(r, n) {
  let { base: h, headers: p } = vto(r.target);
  try {
    return (
      (
        await ec.head(`${h}/_f/${r.ver}/`, {
          signal: n,
          timeout: $Vr,
          maxRedirects: 0,
          validateStatus: () => !0,
          ...(p && { headers: p }),
        })
      ).status === 200
    );
  } catch (e) {
    if (Mc(e) || e instanceof Ie) throw e;
    return !1;
  }
}
async function K(r, n, h, p, e, u = !0) {
  let l = n.split("/").map(encodeURIComponent).join("/"),
    b = r.source ? await I(r, i3s(r.ver, l), "file read", s8e, h, p, u, !0) : void 0;
  if (b?.kind === "error") return b;
  let o = b?.kind === "ok" ? b : await I(r, `/_f/${r.ver}/${l}`, "file read", s8e, h, p, u),
    i = o === b;
  if (o.kind !== "ok") return o;
  if (!k2.test(o.contentType))
    return k(
      "file read",
      "unexpected_type",
      "the content host served the file with a type this tool does not save",
      u,
    );
  if (o.bytes.length >= s8e)
    return k("file read", "size", `the file exceeds the ${M(s8e)} limit`, u);
  let y = (v) => j("sha256").update(v).digest("hex"),
    R = o.bytes,
    S = y(R),
    w = !0,
    F = "unused",
    T = !1,
    E,
    A,
    P = r.livePaths.includes(n);
  if (o.contentType === "text/html") {
    let v = await e(),
      d = v.kind === "ok" ? v.files.find((L) => L.path === n)?.sha256 : void 0;
    if (((A = d), d === void 0)) (F = P ? "live" : "missing"), (w = !1);
    else if (S === d) F = "verified";
    else {
      let L = i ? void 0 : Dxn(o.bytes, (C) => y(C) === d);
      if (L !== void 0) (R = L), (S = d), (F = "verified");
      else (F = P ? "live" : "unverified"), (w = !1);
    }
  }
  return {
    kind: "ok",
    path: n,
    bytes: R,
    contentType: o.contentType,
    sha256: S,
    asPublished: w,
    listing: F,
    ...(A !== void 0 && { listedSha256: A }),
    docVerified: T,
    ...(E !== void 0 && { docSeq: E }),
    ...(i && { source: !0 }),
  };
}
async function YRo(r, n, h, p, e = {}) {
  let u = e.mayNameFileList ? xVr(n) : W9(n);
  if ("errMsg" in u) return k("file read", "invalid_path", u.errMsg);
  let l = await N(r, "file read", h, p, e);
  if (l.kind === "error") return l;
  let b = gFt(),
    o = await K(l, u.key, h, b, () => H(l, "file read", h, b, !1));
  if (o.kind === "error") return o;
  if (o.kind === "status")
    return u.key === Iye
      ? k(
          "file read",
          `http_${o.status}`,
          'no list of files is served for this version (a single-page artifact has none) \u2014 action "list_files" says why',
        )
      : V(l, o);
  if (u.key === Iye) {
    let i = q(o.bytes, l.ver, "file read", !0);
    if ("kind" in i) return i;
  }
  return { ...o, ...G(l) };
}
var UBi = 4,
  ie = nPe;
async function ikl(r, n, h, p, { byteBudget: e = ie, ...u } = {}) {
  let l = await N(r, "file read", h, p, u);
  if (l.kind === "error") return l;
  let b = gFt(),
    o,
    i = () =>
      (o ??= H(l, "file read", h, b, !1).then((S) => {
        if (S.kind !== "ok") o = void 0;
        return S;
      })),
    y = 0;
  return {
    kind: "ok",
    files: await ne(n, UBi, async (S) => {
      let w = W9(S);
      if ("errMsg" in w) return { ...k("file read", "invalid_path", w.errMsg, !1), path: S };
      if (y >= e)
        return {
          kind: "error",
          reason: "batch_budget",
          message: `not fetched: the files read before it in this call already hold ${Math.floor(e / 1048576)}MB, the most one read carries \u2014 read it, and any after it, in another call`,
          path: w.key,
        };
      if (l.livePaths.includes(w.key))
        return {
          kind: "error",
          reason: "live_path",
          message:
            "this is a live file: read it by itself with `path`, which returns its current state",
          path: w.key,
        };
      let F = await K(l, w.key, h, gFt(), i, !1);
      if (F.kind === "status" && F.status === 404 && X_.test(w.key))
        return {
          ...k(
            "file read",
            "http_404",
            `no published file was found at that path. It has the form of an uploaded asset's id, and an asset is read one per call, ${gf('with action "read_asset" and the id as `asset_id`', () => "with the id as `path`")}`,
            !1,
          ),
          path: w.key,
        };
      if (F.kind === "status") return { ...V(l, F, !1), path: w.key };
      if (F.kind === "ok") y += F.bytes.length;
      return F.kind === "error" ? { ...F, path: w.key } : F;
    }),
    ...G(l),
  };
}
async function ne(r, n, h) {
  let p = Array(r.length),
    e = 0,
    u = async () => {
      while (e < r.length) {
        let l = e++;
        p[l] = await h(r[l]);
      }
    };
  return (await Promise.all(Array.from({ length: Math.min(n, r.length) }, () => u())), p);
}
export { wVn, QSe, YRo, UBi, ikl };
