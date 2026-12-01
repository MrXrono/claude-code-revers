// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Re, so, la, sp, ms, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { Ie, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, x_, WD, wis, N_e, kg, Xi, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { UB, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { uoe, rF } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { X_, $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import {
  dge,
  Bse,
  XQt,
  JQt,
  jse,
  SB,
  rPe,
  xFt,
  OKo,
  Xxn,
  V9,
  sPe,
  bNe,
  PFt,
  iYs,
  QQt,
  Cit,
  Cqr,
  lYs,
  Xto,
} from "/$bunfs/root/chunk-vwzz30b6.js";
import { bFe, Ine, zIn, KIn, VIn, kFe } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { _it, cze } from "/$bunfs/root/chunk-vdhp21md.js";
import { jto, sge, vFt, Lh } from "/$bunfs/root/chunk-51cgqxjk.js";
import {
  MQt,
  y$,
  Tj,
  one,
  gFt,
  Sto,
  wto,
  bto,
  kto,
  yFt,
  vto,
  Eto,
  UQt,
} from "/$bunfs/root/chunk-r3xes2v1.js";
import { w$, vze, aVo } from "/$bunfs/root/chunk-t357ka0x.js";
import { Abt, pno, lPn } from "/$bunfs/root/chunk-xqza341a.js";
import { Avr } from "/$bunfs/root/chunk-gtxedkry.js";
import { hZt, BT } from "/$bunfs/root/chunk-rn28h404.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import {
  closeSync as te,
  constants as Z,
  fstatSync as me,
  lstatSync as j,
  openSync as ye,
  read as be,
  realpathSync as he,
} from "fs";
import { extname as Ae } from "path";
import { promisify as ke } from "util";
function XRo() {
  return s.CLAUDE_CODE_ARTIFACT_ASSETS ?? (xFt() || (Avr().capabilities?.includes("assets") ?? !1));
}
function akl() {
  if (s.CLAUDE_CODE_ARTIFACT_ASSETS !== void 0) return "env";
  return xFt() ? "agent" : Avr().source;
}
var H = "image/svg+xml",
  vvr = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  Se = 2097152;
function bVn(e) {
  return e === H ? Se : jto;
}
var X = new Map([
    [".png", "image/png"],
    [".jpg", "image/jpeg"],
    [".jpeg", "image/jpeg"],
    [".gif", "image/gif"],
    [".webp", "image/webp"],
    [".svg", H],
    [".mp4", "video/mp4"],
    [".webm", "video/webm"],
    [".pdf", "application/pdf"],
    [".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
    [".woff2", "font/woff2"],
    [".woff", "font/woff"],
    [".ttf", "font/ttf"],
    [".otf", "font/otf"],
    [".csv", "text/csv"],
    [".md", "text/markdown"],
    [".markdown", "text/markdown"],
    [".json", "application/json"],
    [".txt", "text/plain"],
    [".ts", "text/plain"],
    [".css", "text/css"],
    [".js", "text/javascript"],
    [".mjs", "text/javascript"],
    [".cjs", "text/javascript"],
    [".xlsx", vvr],
  ]),
  lkl = C(X.values()).flatMap((e) => hCs(e) ?? []),
  JRo = [...X.keys()].map((e) => e.slice(1)).join(", ");
function uht(e) {
  return X.get(Ae(e).toLowerCase());
}
var we = new Set(["text/csv", "text/markdown", "application/json", "text/plain", vvr]);
function kVn(e) {
  return e !== void 0 && we.has(e);
}
var L =
    "file_path no longer names the file that was approved (it moved, was replaced, or was rewritten) \u2014 retry the upload so it is checked again",
  ue =
    "reading where file_path resolves is blocked by a Read permission rule \u2014 the upload was not attempted",
  ce =
    "file_path reaches its file through a symbolic link that resolves somewhere this session may not read without asking \u2014 upload the file by its resolved path, or copy it under the working directory first",
  QRo = "file_path must name a regular file to upload",
  ZRo = "the file is empty \u2014 nothing to upload";
function exo(e, r) {
  return `too large: ${Math.ceil((Number(e) * 10) / 1024 / 1024) / 10}MB (max ${r / 1024 / 1024}MB)`;
}
var Evr =
  "file_path is on a volume that reports no usable file identity (some network, FUSE, and virtual-disk mounts), so the approved file cannot be told apart from a replacement \u2014 copy it to an ordinary local directory and upload the copy";
function N(e) {
  if (q(e)) return { kind: "missing" };
  let r = b(e);
  return {
    kind: "error",
    reason: "read_error",
    message: `cannot read file_path (${r ?? "unexpected error"})`,
    errnoCode: r,
  };
}
function bgn(e) {
  return `${e.dev}:${e.ino}:${e.size}:${e.mtimeNs}`;
}
function dkl(e) {
  let r = e.split(":");
  if (r.length !== 4 || !r.every((o) => /^\d+$/.test(o))) return;
  return Number(r[2]);
}
var txo =
  "upload_asset reads only local files \u2014 file_path names a network path (UNC share, /net automount, or device-style path), reaches one through a link on the way, or has a directory or link on the way that could not be examined; if the file is on a network location, copy it onto a local disk first";
function hre(e) {
  if (MQt(e)) return { kind: "network" };
  let r = kg(re(), e, N_e());
  if (r === x_) return { kind: "unresolved", error: wis(e) };
  if (r === WD || (r !== void 0 && MQt(r)) || y$(e)) return { kind: "network" };
  let o;
  try {
    o = he(e);
  } catch (u) {
    return { kind: "unresolved", error: u };
  }
  return MQt(o) ? { kind: "network" } : { kind: "resolved", real: o };
}
function kgn(e) {
  try {
    let r = j(e, { bigint: !0 });
    return { real: e, identity: bgn(r), ...(r.isFile() && r.nlink > 1n && { linked: !0 }) };
  } catch {
    return { real: e, identity: null };
  }
}
function Tvr(e, r = hre(e), o = r.kind !== "network" && xe(e)) {
  return kVn(uht(e)) || (r.kind === "resolved" && kVn(uht(r.real))) || o;
}
function xe(e) {
  return fht(e).link;
}
function fht(e) {
  try {
    return { link: j(e).isSymbolicLink(), unreadable: null };
  } catch (r) {
    return { link: !0, unreadable: b(r) ?? "unexpected error" };
  }
}
var fe = ke(be);
function BBi(e, r, o, u) {
  let n = r,
    p =
      typeof n === "object" && n !== null && typeof n.real === "string"
        ? {
            real: n.real,
            identity:
              typeof n.identity === "string" &&
              (n.digest === void 0 || typeof n.digest === "string")
                ? n.identity
                : null,
            ...(typeof n.digest === "string" && { digest: n.digest }),
          }
        : void 0,
    i = hre(e);
  if (i.kind === "network") return { kind: "error", reason: "network", message: txo };
  if (i.kind === "unresolved") {
    if (p !== void 0 && p.identity !== null)
      return { kind: "error", reason: "changed", message: L };
    let _ = Xi(e).slice(1).map(o);
    return _.includes("deny")
      ? { kind: "error", reason: "read_denied", message: ue }
      : _.some((R) => R !== "allow")
        ? { kind: "error", reason: "via_link", message: ce }
        : N(i.error);
  }
  let { real: d } = i,
    l = d === e ? void 0 : o(d);
  if (l === "deny") return { kind: "error", reason: "read_denied", message: ue };
  if (p !== void 0) {
    if (d !== p.real) return { kind: "error", reason: "changed", message: L };
  } else if (l !== void 0 && l !== "allow")
    return { kind: "error", reason: "via_link", message: ce };
  let k;
  try {
    k = j(d, { bigint: !0 });
  } catch (_) {
    return p !== void 0 && q(_) ? { kind: "error", reason: "changed", message: L } : N(_);
  }
  if (k.isSymbolicLink()) return { kind: "error", reason: "changed", message: L };
  if (!k.isFile()) return { kind: "error", reason: "not_a_file", message: QRo };
  if (p === void 0 && k.nlink > 1n)
    return {
      kind: "error",
      reason: "hard_link",
      message:
        "file_path is one of several hard links to its file, and this approval did not examine that \u2014 copy the file to a fresh path under the working directory and upload the copy",
    };
  let h = Z.O_NOFOLLOW | Z.O_NONBLOCK,
    E;
  try {
    E = ye(d, Z.O_RDONLY | Ho | h);
  } catch (_) {
    if (b(_) === "ELOOP") return { kind: "error", reason: "changed", message: L };
    return N(_);
  }
  let v = !1;
  try {
    let _ = me(E, { bigint: !0 });
    if (!_.isFile()) return { kind: "error", reason: "not_a_file", message: QRo };
    if (Ni(_.ino)) return { kind: "error", reason: "no_identity", message: Evr };
    if (bgn(_) !== (p !== void 0 ? p.identity : bgn(k)))
      return { kind: "error", reason: "changed", message: L };
    {
      let z = null;
      try {
        z = he(`/proc/self/fd/${E}`);
      } catch {}
      if (z !== null && z !== d) return { kind: "error", reason: "changed", message: L };
    }
    try {
      let z = hre(e);
      if (z.kind !== "resolved" || z.real !== d)
        return { kind: "error", reason: "changed", message: L };
      let D = j(d, { bigint: !0 });
      if (D.dev !== _.dev || D.ino !== _.ino)
        return { kind: "error", reason: "changed", message: L };
    } catch {
      return { kind: "error", reason: "changed", message: L };
    }
    let R = Number(_.size);
    if (R === 0 || R > u)
      return { kind: "error", reason: "size", message: R === 0 ? ZRo : exo(R, u), sizeBytes: R };
    return (
      (v = !0), { kind: "opened", fd: E, size: R, real: d, identity: bgn(_), digest: p?.digest }
    );
  } catch (_) {
    return N(_);
  } finally {
    if (!v) te(E);
  }
}
async function jBi(e) {
  let { fd: r, size: o, identity: u, digest: n } = e;
  try {
    if (bgn(me(r, { bigint: !0 })) !== u) return { kind: "error", reason: "changed", message: L };
    let p = Buffer.allocUnsafe(o),
      i = 0;
    while (i < o) {
      let { bytesRead: l } = await fe(r, p, i, o - i, i);
      if (l === 0) break;
      i += l;
    }
    let { bytesRead: d } = await fe(r, Buffer.alloc(1), 0, 1, o);
    if (i !== o || d !== 0) return { kind: "error", reason: "changed", message: L };
    if (n !== void 0 && Qe(p) !== n) return { kind: "error", reason: "changed", message: L };
    return { kind: "ok", bytes: p };
  } catch (p) {
    return N(p);
  } finally {
    te(r);
  }
}
function WBi(e) {
  try {
    te(e.fd);
  } catch {}
}
async function vVn(e, r, o, u) {
  let n = BBi(e, r, o, u);
  return n.kind === "opened" ? jBi(n) : n;
}
var Ee = new Set([
    "invalid_request",
    "too_large",
    "unsupported_type",
    "quota_or_state",
    "rate_limited",
    "capability_disabled",
    "store_unavailable",
    "upstream_error",
    "credential_rejected",
    "not_found",
    "asset_not_found",
    "not_copyable",
  ]),
  Q4e = /^\/?_blob\/[0-9a-f]{32}$/;
function se(e, r) {
  return r === `_blob/${e}` || r === `/_blob/${e}` ? r : `/_blob/${e}`;
}
var C8 = /^[0-9a-f]{64}$/,
  ve = 50,
  GBi = 40,
  zBi = 73,
  JDe = /^[A-Za-z0-9_=-]{1,4096}$/,
  KBi = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/,
  k2 = /^[a-z0-9]{1,24}\/[a-z0-9.+-]{1,80}$/,
  I1e = 10,
  uq = 25,
  M1e = 1024,
  _e = f(() =>
    qt({
      opaque_id: Re().regex(X_),
      url: Re()
        .optional()
        .catch(void 0),
      size_bytes: so().int().nonnegative(),
      content_type: Re().regex(k2),
      sha256: Re().regex(C8).optional(),
    }),
  ),
  Te = f(() =>
    qt({
      assets: ms(
        qt({
          opaque_id: Re().regex(X_),
          url: Re()
            .optional()
            .catch(void 0),
          content_type: Re().regex(k2).max(zBi),
          size_bytes: so().int().nonnegative().max(vFt),
          sha256: Re().regex(C8).optional(),
          created_at: Re().regex(KBi).max(GBi),
        }),
      ).max(1000),
      usage: qt({
        files: so().int().nonnegative(),
        bytes: so().int().nonnegative(),
        max_files: so().int().nonnegative(),
        max_bytes: so().int().nonnegative(),
      }),
      next: Re()
        .regex(JDe)
        .or(sp(""))
        .nullish()
        .transform((e) => e || void 0),
      cowritten: sp(!0)
        .optional()
        .catch(void 0),
      outside_writer: la()
        .optional()
        .catch(void 0),
    }),
  ),
  Fe = f(() => qt({ deleted: la() })),
  $e = f(() => qt({ error: qt({ code: Re(), message: Re().optional() }) })),
  Oe = f(() => qt({ error: Re(), reason: Re() })),
  Ce = 20000,
  ae = 30000,
  Le = 90000;
function ze(e) {
  return `/api/frame/blob/${e}/agent-upload`;
}
function ge(e) {
  return `/api/frame/blob/${e}/agent-list`;
}
function De(e, r) {
  return `/api/frame/blob/${e}/${r}/agent-delete`;
}
function Me(e) {
  return `/api/frame/blob/${e}/agent-copy`;
}
function Y(e, r) {
  let o = $e().safeParse(r);
  if (o.success) {
    let u = o.data.error.code;
    if (Ee.has(u)) {
      let n = o.data.error.message && ee(o.data.error.message);
      return { code: u, reason: u, ...(n && { detail: n }) };
    }
    return { code: "upstream_error", reason: "unknown_code" };
  }
  if (e === 403 || e === 503) {
    let u = Oe().safeParse(r);
    if (u.success)
      return { code: "policy_denied", reason: "policy_denied", detail: ee(u.data.error) };
  }
  if (e === 403) {
    if (typeof r === "string" && r.trim() === "not a writer")
      return { code: "not_writer", reason: "not_writer" };
    if (typeof r === "string" && /^\s*</.test(r))
      return { code: "upstream_error", reason: "http_403_page" };
    return { code: "credential_rejected", reason: dge(e, r) ? "restricted_sandbox" : "http_403" };
  }
  if (e === 404)
    return typeof r === "string" && r.trim() === "not found"
      ? { code: "not_found", reason: "http_404" }
      : {
          code: "store_unavailable",
          reason: "unrouted",
          detail:
            "this asset route is not served on this path yet (an older deployment, or a cloud session whose gateway does not relay it) \u2014 nothing changed; retry later",
        };
  if (e === 401) return { code: "upstream_auth", reason: "http_401" };
  if (e === 409) return { code: "quota_or_state", reason: "http_409" };
  if (e === 413) return { code: "too_large", reason: "http_413" };
  if (e === 415) return { code: "unsupported_type", reason: "http_415" };
  if (e === 429) return { code: "rate_limited", reason: "http_429" };
  if (e === 502 || e === 503 || e === 504)
    return { code: "store_unavailable", reason: `http_${e}` };
  return { code: "upstream_error", reason: `http_${e}` };
}
function ee(e, r = 200) {
  return ne(e.replace(/[\p{Cc}\p{Cf}\p{Co}]/gu, " "), r);
}
function Pe(e, r, o = "upload", u) {
  let n = `asset ${o} failed (${e})`;
  switch (e) {
    case "invalid_request":
      return `${n}: ${r ?? "the server could not accept the request as shaped"}`;
    case "too_large":
      return `${n}: ${r ?? "rejected as too large by the server or an intermediary although under the client limit \u2014 compress or split it"}`;
    case "unsupported_type":
      return `${n}: ${r ?? "the server or an intermediary on this path refused the content type, which this client supports \u2014 a retry will not help"}`;
    case "quota_or_state":
      return `${n}: ${r ?? (o === "upload" || o === "copy" ? "the Artifact cannot take uploads right now \u2014 it is a live document, unpublished, retired, being deleted, or over its asset storage quota" : "the Artifact has no asset store right now \u2014 it is a live document, unpublished, retired, or being deleted")}`;
    case "rate_limited":
      return `${n}: calling too often \u2014 wait${r ? ` ${r}` : ""} before retrying, and never loop`;
    case "upstream_auth":
      return `${n}: could not authenticate \u2014 the session's credential may need a refresh; try again`;
    case "capability_disabled":
      return `${n}: the Artifact's published version does not declare the assets capability \u2014 republish it with assets: {} added to its declared capabilities, then retry`;
    case "store_unavailable":
      return `${n}: ${r ?? `the asset store is unavailable right now \u2014 retry once after a short wait${o === "upload" ? " (an upload that timed out upstream may already be stored; a duplicate costs quota)" : ""}`}`;
    case "upstream_error":
      return `${n}: unexpected answer from the server${r ? ` (${r})` : ""}`;
    case "not_found":
      return o === "copy" && u === "not_found"
        ? `${n}: the SOURCE Artifact (from_url) does not exist, is not one this session can open, or cannot be copied from \u2014 the cases are deliberately indistinguishable; check from_url with action "list", scope "shared"`
        : `${n}: no such Artifact, or artifact assets are not available to this account or Artifact \u2014 the cases are deliberately indistinguishable; check the url with action "list"`;
    case "asset_not_found":
      return `${n}: ${r ?? "the source Artifact holds no asset with one of the given ids"} \u2014 run action "list_assets" on from_url for its current ids; nothing was copied`;
    case "not_copyable":
      return `${n}: ${r ?? "this source cannot be copied from"}; nothing was copied`;
    case "not_writer":
      return `${n}: this account can open the Artifact but not edit it \u2014 only writers can ${o === "copy" ? "copy assets into it" : `${o} assets`}`;
    case "credential_rejected":
      if (u === "restricted_sandbox") return `${n}: ${Bse}`;
      return `${n}: the server refused this session's credential at the asset door \u2014 not an access or existence answer; report this as a client/server integration fault${r ? ` (${r})` : ""}`;
    case "policy_denied":
      return `${n}: ${r ?? "blocked by the organization's artifact policy"}`;
    case "unavailable_to_account":
      return `${n}: artifact assets are not available to this account`;
  }
}
function V(e, r) {
  return (o, u, n) => (e(u), { kind: "error", code: o, message: Pe(o, n, r, u), reason: u });
}
var Be =
  "asset uploads, copies, listing, and deletes from an agent session (one with no user account) aren't enabled on the server for this organization; retrying from here will not help";
async function W(e, r) {
  let { verb: o, route: u, body: n, contentType: p, marks: i, fail: d } = e,
    l = (T) => ({ replied: !1, failure: T }),
    k = xFt();
  if (k) i.agent_direct = !0;
  let h = Xto() || (rPe() && Xxn(jse)),
    E = !k && h && (o === "speak" || !V9(jse)),
    v = (!k && !h && rPe()) || E,
    _ = () =>
      l(
        d(
          "store_unavailable",
          "relay_unavailable",
          "asset uploads, copies, listing, and deletes run only from a local session or an Anthropic-hosted cloud session with its gateway relay enabled; retrying from here will not help",
        ),
      );
  if (!v && !k && s.CLAUDE_CODE_REMOTE) return _();
  if (v && !SB(jse))
    return l(
      d(
        "store_unavailable",
        "relay_not_served",
        "asset uploads, copies, listing, and deletes aren't available from this kind of session; retrying from here will not help",
      ),
    );
  let R = le();
  if (!R.assetsOnRoster) {
    let T = R.accountEpoch,
      x = R.roster === void 0,
      F = R.roster ?? (await cze({ timeoutMs: 5000, signal: r, credentials: e.credentials }));
    if ("err" in F) i[`roster_${F.cause}`] = !0;
    else if (x && !_it({ session: R, epoch: T, roster: F, storageV5: void 0 }).adopted)
      i.roster_outlived = !0;
    else if (!F.capabilities.includes("assets"))
      if (!v) return l(d("unavailable_to_account", "roster_no_assets"));
      else i.roster_no_assets = !0;
  }
  let z = {
      maxRedirects: 0,
      headers: { ...Lh(), "Content-Type": p, Accept: "application/json" },
      ...(e.verb === "upload"
        ? {
            streamUpload: {
              tailFloorMs: () => Le,
              onSettled: (T) => {
                if (T.stalled) i.stalled = !0;
              },
            },
          }
        : { timeout: e.timeoutMs }),
      ...(e.maxBodyLength !== void 0 && { maxBodyLength: e.maxBodyLength }),
      maxContentLength: 262144,
      validateStatus: () => !0,
      signal: r,
    },
    D = async () =>
      v
        ? (await Cqr("POST", u, n, z, jse)).res
        : Qt.post(u, n, {
            ...z,
            host: "frame",
            auth: "claude-ai-oauth",
            refreshOAuth: !0,
            credentials: e.credentials,
          }),
    S;
  try {
    if (E && e.verb === "upload" && !PFt(jse)) {
      let x;
      try {
        x = (
          await Cqr(
            "POST",
            e.probeRoute,
            y({ limit: 1 }),
            {
              maxRedirects: 0,
              headers: { ...Lh(), "Content-Type": "application/json", Accept: "application/json" },
              timeout: ae,
              maxContentLength: 262144,
              validateStatus: () => !0,
              signal: r,
            },
            jse,
          )
        ).res;
      } catch (M) {
        if (Mc(M) || M instanceof Ie) throw M;
        return (
          sPe(jse, !0),
          l(
            d(
              "store_unavailable",
              "probe_request_error",
              "the session gateway did not answer; nothing was uploaded \u2014 one retry is safe",
            ),
          )
        );
      }
      let F = lYs(x);
      if (F.refused) return (sPe(jse), _());
      if (!F.vouched) {
        if (!x.ok || x.status >= 500 || x.status === 499) sPe(jse, !0);
        return l(
          d(
            "store_unavailable",
            "probe_unvouched",
            "the session gateway could not confirm the asset route; nothing was uploaded \u2014 retry later",
          ),
        );
      }
      bNe(jse);
    }
    let T = (x) => {
      if (!E) return !1;
      if (o === "speak" && x.ok && x.status === 403) return !1;
      let F = lYs(x);
      if (F.refused && !(x.ok && x.status === 413)) {
        if (o !== "speak") sPe(jse), iYs(jse);
        return !0;
      }
      if (F.vouched) bNe(jse);
      else if (o !== "speak" && !PFt(jse) && (!x.ok || x.status >= 500 || x.status === 499))
        sPe(jse, !0);
      return !1;
    };
    if (((S = await D()), T(S))) return _();
    if (
      o !== "speak" &&
      S.ok &&
      (S.status === 429 || S.status === 503) &&
      Y(S.status, S.data).code !== "policy_denied"
    ) {
      let x = hh(S.response.headers?.["retry-after"]);
      if (x !== void 0 && x <= Ce) {
        if ((await G(x, r), r.aborted)) throw new Ie();
        if (((i.retried = !0), (S = await D()), T(S))) return _();
      }
    }
  } catch (T) {
    if (Mc(T) || T instanceof Ie) throw T;
    if (E && o !== "speak" && !PFt(jse)) sPe(jse, !0);
    if (rF(T) !== void 0)
      return l(
        d(
          "store_unavailable",
          "proxy_refused",
          "a network proxy refused the connection; nothing was sent \u2014 one retry is safe",
        ),
      );
    return l(
      d(
        "store_unavailable",
        "request_error",
        o === "upload"
          ? "the request failed in transit or timed out \u2014 a timed-out upload may already be stored; one retry is safe (a duplicate costs quota)"
          : o === "copy"
            ? 'the request failed in transit or timed out \u2014 a timed-out copy may already have landed; run action "list_assets" on the destination before retrying, or the assets may be copied twice'
            : "the request failed in transit or timed out \u2014 one retry is safe",
      ),
    );
  }
  if (!S.ok)
    return l({
      ...d("store_unavailable", S.reason.replace(/-/g, "_")),
      message:
        S.reason === "no-auth"
          ? v
            ? hZt(S.detail)
            : BT(S.detail)
          : `asset ${o} unavailable: ${S.reason}`,
    });
  if (k && S.status === 403 && Y(S.status, S.data).reason === "credential_rejected")
    return l({
      ...d("credential_rejected", "agent_not_enabled"),
      message: `asset ${o} failed (credential_rejected): ${Be}`,
    });
  return {
    replied: !0,
    status: S.status,
    data: S.data,
    retryAfter: S.response.headers?.["retry-after"],
    ...(v && { relayed: !0 }),
  };
}
function K(e, r) {
  let { code: o, reason: u, detail: n } = Y(e.status, e.data),
    p = hh(e.retryAfter);
  return r(
    o,
    u,
    o === "rate_limited"
      ? p !== void 0
        ? `${Math.max(1, Math.ceil(p / 1000))}s`
        : void 0
      : o === "upstream_error" && n === void 0
        ? `HTTP ${e.status}`
        : n,
  );
}
async function mCs(e, r) {
  let { slug: o, bytes: u, contentType: n } = e,
    p = {},
    i = V((E) => m("artifact_asset_upload", E, p), "upload");
  if (!$r.test(o)) return i("invalid_request", "invalid_slug", "not a valid artifact id");
  let d = bVn(n);
  if (u.length === 0 || u.length > d)
    return u.length === 0
      ? i("invalid_request", "size", "the file is empty")
      : i(
          "too_large",
          "size",
          n === H
            ? `the SVG exceeds the ${d >> 20} MiB limit for SVG assets \u2014 simplify or rasterize it`
            : `the file exceeds the ${d >> 20} MiB per-asset limit \u2014 compress or split it`,
        );
  let l = await W(
      {
        verb: "upload",
        route: ze(o),
        probeRoute: ge(o),
        body: u,
        contentType: n,
        maxBodyLength: jto + 4096,
        marks: p,
        fail: i,
        credentials: e.credentials,
      },
      r,
    ),
    k = (E) => (p.retried === !0 ? { ...E, resent: !0 } : E);
  if (!l.replied) return k(l.failure);
  if (l.status !== 200) return k(K(l, i));
  let h = _e().safeParse(l.data);
  if (
    !h.success ||
    h.data.content_type !== n ||
    (n === H ? h.data.size_bytes === 0 || h.data.size_bytes > jto : h.data.size_bytes !== u.length)
  )
    return k(
      i(
        "upstream_error",
        "malformed_echo",
        "the upload probably succeeded but the reply was unreadable \u2014 retry at most once; if it repeats, stop and report it",
      ),
    );
  return (
    (le().assetsOnRoster = !0),
    c("artifact_asset_upload", { ...p, size_bytes: h.data.size_bytes }),
    {
      kind: "ok",
      id: h.data.opaque_id,
      url: se(h.data.opaque_id, h.data.url),
      sizeBytes: h.data.size_bytes,
      contentType: h.data.content_type,
      ...(h.data.sha256 !== void 0 && { sha256: h.data.sha256 }),
      ...(p.retried === !0 && { resent: !0 }),
    }
  );
}
async function ckl(e, r) {
  let { slug: o, after: u } = e,
    n = {},
    p = V((l) => m("artifact_asset_list", l, n), "list");
  if (!$r.test(o)) return p("invalid_request", "invalid_slug", "not a valid artifact id");
  if (u !== void 0 && !JDe.test(u))
    return p(
      "invalid_request",
      "invalid_cursor",
      "after must be the next value from an earlier list_assets result",
    );
  let i = await W(
    {
      verb: "list",
      route: ge(o),
      body: y({ ...(u !== void 0 && { after: u }), limit: ve }),
      contentType: "application/json",
      timeoutMs: ae,
      marks: n,
      fail: p,
      credentials: e.credentials,
    },
    r,
  );
  if (!i.replied) return i.failure;
  if (i.status !== 200) return K(i, p);
  let d = Te().safeParse(i.data);
  if (!d.success) return p("upstream_error", "malformed_reply", "the listing was unreadable");
  return (
    (le().assetsOnRoster = !0),
    pno(o, d.data.cowritten),
    lPn(o, d.data.outside_writer),
    c("artifact_asset_list", { ...n, count: d.data.assets.length }),
    {
      kind: "ok",
      assets: d.data.assets.map((l) => ({
        id: l.opaque_id,
        url: se(l.opaque_id, l.url),
        contentType: l.content_type,
        sizeBytes: l.size_bytes,
        ...(l.sha256 !== void 0 && { sha256: l.sha256 }),
        createdAt: ee(l.created_at),
      })),
      usage: {
        files: d.data.usage.files,
        bytes: d.data.usage.bytes,
        maxFiles: d.data.usage.max_files,
        maxBytes: d.data.usage.max_bytes,
      },
      ...(d.data.next !== void 0 && { next: d.data.next }),
      ...(d.data.cowritten && { cowritten: !0 }),
      ...(d.data.outside_writer !== void 0 && { outsideWriter: d.data.outside_writer }),
    }
  );
}
async function ukl(e, r) {
  let { slug: o, id: u } = e,
    n = {},
    p = V((l) => m("artifact_asset_delete", l, n), "delete");
  if (!$r.test(o)) return p("invalid_request", "invalid_slug", "not a valid artifact id");
  if (!X_.test(u)) return p("invalid_request", "invalid_id", "not a valid asset id");
  let i = await W(
    {
      verb: "delete",
      route: De(o, u),
      body: "{}",
      contentType: "application/json",
      timeoutMs: ae,
      marks: n,
      fail: p,
      credentials: e.credentials,
    },
    r,
  );
  if (!i.replied) return i.failure;
  if (i.status !== 200) return K(i, p);
  let d = Fe().safeParse(i.data);
  if (!d.success)
    return p(
      "upstream_error",
      "malformed_reply",
      "the delete may have succeeded but the reply was unreadable \u2014 list the assets to check",
    );
  return (
    (le().assetsOnRoster = !0),
    c("artifact_asset_delete", { ...n, deleted: d.data.deleted }),
    { kind: "ok", deleted: d.data.deleted }
  );
}
var Ne = f(() => qt({ assets: ms(_e().extend({ from_id: Re().regex(X_) })).max(I1e) })),
  Ue = 120000;
async function fkl(e, r) {
  let { slug: o, fromSlug: u, ids: n } = e,
    p = e.crossOrgOk === !0,
    i = {},
    d = V((h) => m("artifact_asset_copy", h, i), "copy");
  if (!$r.test(o) || !$r.test(u))
    return d("invalid_request", "invalid_slug", "not a valid artifact id");
  if (o === u)
    return d(
      "invalid_request",
      "same_artifact",
      "from_url names the destination itself \u2014 its assets are already there",
    );
  if (
    n.length === 0 ||
    n.length > I1e ||
    !n.every((h) => X_.test(h)) ||
    new Set(n).size !== n.length
  )
    return d(
      "invalid_request",
      "invalid_ids",
      `asset_ids must be 1\u2013${I1e} distinct asset ids`,
    );
  let l = await W(
    {
      verb: "copy",
      route: Me(o),
      body: y({ from: u, ids: n, ...(p && { cross_org_ok: !0 }) }),
      contentType: "application/json",
      timeoutMs: Ue,
      marks: i,
      fail: d,
      credentials: e.credentials,
    },
    r,
  );
  if (!l.replied) return l.failure;
  if (l.status !== 200)
    return p && l.status === 400 && Y(400, l.data).detail === "invalid request body"
      ? d(
          "not_copyable",
          "predates_cross_org",
          "this server doesn't support copying from another organization's artifact yet, so don't retry the copy, and tell the user cross-organization copies aren't supported yet",
        )
      : K(l, d);
  let k = Ne().safeParse(l.data);
  if (
    !k.success ||
    k.data.assets.length !== n.length ||
    k.data.assets.some((h, E) => h.from_id !== n[E])
  )
    return d(
      "upstream_error",
      "malformed_reply",
      'the copy probably succeeded but the reply was unreadable \u2014 run action "list_assets" on the destination before retrying, or the assets may be copied twice',
    );
  return (
    (le().assetsOnRoster = !0),
    c("artifact_asset_copy", { ...i, count: n.length }),
    {
      kind: "ok",
      assets: k.data.assets.map((h) => ({
        fromId: h.from_id,
        id: h.opaque_id,
        url: se(h.opaque_id, h.url),
        sizeBytes: h.size_bytes,
        contentType: h.content_type,
        ...(h.sha256 !== void 0 && { sha256: h.sha256 }),
      })),
    }
  );
}
var Q = 90000;
function hCs(e) {
  for (let [r, o] of X) if (o === e) return r;
  return;
}
var pe =
  "asset reads run only from a local session or an Anthropic-hosted cloud session with its gateway relay enabled; retrying from here will not help";
async function pkl(e, r, o, u, { admitPublicRead: n, probeToolUseId: p } = {}) {
  let i = (g, w) => (
    m("artifact_asset_read", g), { kind: "error", message: `asset read failed: ${w}`, reason: g }
  );
  if (!$r.test(e.slug)) return i("invalid_slug", "not a valid artifact id");
  if (!X_.test(r)) return i("invalid_id", "not a valid asset id");
  let d = OKo(),
    l = xFt(),
    k = !d && (rPe() || (Xto() && !V9(UB)));
  if (!k && !d && s.CLAUDE_CODE_REMOTE) return i("relay_unavailable", pe);
  let h = await Tj(e, "artifact_asset_read", o, {
    gatePublicRead: !1,
    credentials: u,
    probeToolUseId: p,
  });
  if (h.err !== null)
    return {
      kind: "error",
      message: h.err.replace(/^artifact read/, "asset read"),
      reason: h.status === 404 ? "boot_404" : "boot",
    };
  let { ver: E, assetToken: v } = h,
    _ = v === void 0;
  if (_ && !w$())
    return i(
      "tokenless",
      "this artifact is served to you as a public (non-member) reader, and assets are not readable that way",
    );
  if (_ && n?.() !== !0)
    return (
      a("artifact_asset_read", vze),
      { kind: "error", reason: vze, message: `asset read failed: ${aVo}` }
    );
  let R = `/_f/${E}/_blob/${r}`,
    z = `frame.${e.env === "staging" ? "staging." : ""}claudeusercontent.com`,
    { host: D, base: S, headers: T } = vto(e),
    x = () => (
      le().contentHostEgressDenied.add(e.env),
      i(
        "egress_blocked",
        `this environment's network allowlist blocks ${D}, so the asset cannot be fetched (access to the artifact itself is fine). ${_ ? `Public artifacts from outside your organization are fetched from that host directly, so it must be on this session's network allowlist. ${Eto(e.env)}` : s.CLAUDE_CODE_REMOTE ? "This is a restriction of where this session runs; retrying from here will not help." : `To allow it, add *.${z} to the network allowlist this session runs behind (the sandbox's allowed domains, or the Claude desktop app's network settings).`}`,
      )
    ),
    F = (g, w) => (
      t(`[artifact] asset fetch: egress proxy denied (${w})`),
      i(
        "egress_denied",
        `artifact content fetch refused by the environment's egress proxy (${uoe(g)})`,
      )
    ),
    M = (g, w) => {
      if (w !== void 0) t(`[artifact] asset fetch: proxy refused, marker ${w}`);
      return i(
        "proxy_refused",
        `the proxy refused the connection to the artifact's content host (${uoe(g)})`,
      );
    },
    P = !1,
    I;
  if (v !== void 0 && bto(h.data)) {
    try {
      I = await kto(e.slug, R, {
        token: v,
        timeout: Q,
        maxContentLength: sge + 1,
        signal: o,
        credentials: u,
      });
    } catch (g) {
      if (Mc(g) || g instanceof Ie) throw g;
      if (!k || _)
        return i(
          "request_error",
          `the content fetch failed in transit, timed out, or exceeded the ${sge >> 20} MiB limit`,
        );
    }
    P = I?.kind === "answer";
  }
  let O = k && !_ && !P,
    A;
  try {
    if (I?.kind === "answer") A = I;
    else if (O) {
      if (v === void 0)
        return i(
          "internal",
          "internal error: a public artifact read was routed where it cannot be served \u2014 this is a bug in this build; do not retry",
        );
      let g = await wto(e.slug, R, {
        token: v,
        timeout: Q,
        maxContentLength: sge + 1,
        signal: o,
        retryBudget: gFt(),
      });
      if (!g.ok)
        return i(
          g.reason.replace(/-/g, "_"),
          g.reason === "no-auth"
            ? hZt(g.detail)
            : `artifact content is unreachable from this session (${g.reason})`,
        );
      A = { status: g.status, headers: g.response.headers, data: g.data };
    } else {
      let g = v === void 0 ? "" : `?__frame_t=${encodeURIComponent(v)}`,
        w = await ec.get(`${S}${R}${g}`, {
          signal: o,
          timeout: Q,
          responseType: "arraybuffer",
          maxRedirects: 0,
          maxContentLength: sge + 1,
          validateStatus: () => !0,
          ...(T && { headers: T }),
        });
      if (Ine(w.status, w.headers)) return x();
      let B = kFe(w.headers);
      if (B !== void 0 && (w.status < 200 || w.status >= 300)) return F(w.status, B);
      le().contentHostEgressDenied.delete(e.env),
        (A = { status: w.status, headers: w.headers, data: w.data });
    }
  } catch (g) {
    if (Mc(g) || g instanceof Ie) throw g;
    if (O) Cit();
    let w = O ? void 0 : rF(g);
    if (w !== void 0) {
      if (Ine(w.connectStatus, w.headers)) return x();
      let B = kFe(w.headers);
      if (B !== void 0) return F(w.connectStatus, B);
      return M(w.connectStatus, VIn(w.headers));
    }
    return i(
      "request_error",
      `the content fetch failed in transit, timed out, or exceeded the ${sge >> 20} MiB limit`,
    );
  }
  if (O && QQt(A.status)) return i("relay_unavailable", pe);
  if (O && JQt(A.status, A.data))
    return i("network_off", `${XQt}; retrying from here will not help`);
  if (O && one(A.status)) return i(`http_${A.status}`, Sto(A.status));
  if (O) Cit(A.status);
  if (A.status === 404)
    return i(
      "http_404",
      `${O ? "not found through this cloud session's artifact mount \u2014 no asset with that id exists, asset reads are not enabled for this session yet," : "not found \u2014 no asset with that id exists in this artifact (it may have been deleted),"} or the asset is a kind that only the artifact's own page can open. A writer of the artifact can check the id by running action "list_assets" through its last page; any asset still listed there has not been deleted, so this error alone is no reason to recreate or re-upload it`,
    );
  if (
    _ &&
    A.status === 403 &&
    Abt(
      A.headers,
      bFe(A.headers, A.data, (g) => g),
    )
  )
    return i(
      "public_refused",
      "this public artifact serves no asset with that id to readers outside its organization, or it is no longer public",
    );
  let J = O
    ? void 0
    : zIn({
        status: A.status,
        headers: A.headers,
        data: A.data,
        redact: (g) => UQt(g, v),
        label: "[artifact] asset fetch",
      });
  if (J !== void 0) return i(J, KIn[J]);
  if (A.status === 401 || A.status === 403)
    return i(
      `http_${A.status}`,
      O
        ? "the cloud session's artifact mount refused the read \u2014 asset reads may not be enabled for this session, or the artifact was unshared or taken down"
        : "access to the artifact content was refused \u2014 the artifact may have been unshared or taken down since the id was listed",
    );
  if (A.status !== 200)
    return i(
      `http_${A.status}`,
      `unexpected answer from the ${P ? "artifact service" : "content host"} (HTTP ${A.status})`,
    );
  if (O) bNe(UB);
  let oe = A.headers,
    ie = O || P ? yFt(oe) : oe?.["content-type"],
    de = typeof ie === "string" ? qe(ie, ";").trim().toLowerCase() : "";
  if (hCs(de) === void 0)
    return i(
      "unexpected_type",
      `the ${P ? "artifact service" : "content host"} served a type this tool does not save`,
    );
  let U = Buffer.from(A.data ?? new ArrayBuffer(0));
  if (U.length === 0 || U.length > sge)
    return i(
      "size",
      U.length === 0 ? "the asset is empty" : `the asset exceeds the ${sge >> 20} MiB limit`,
    );
  return { kind: "ok", bytes: U, contentType: de, relay: O, agentDirect: l, publicRead: _ };
}
export {
  XRo,
  akl,
  vvr,
  bVn,
  lkl,
  JRo,
  uht,
  kVn,
  QRo,
  ZRo,
  exo,
  Evr,
  bgn,
  dkl,
  txo,
  hre,
  kgn,
  Tvr,
  fht,
  BBi,
  jBi,
  WBi,
  vVn,
  Q4e,
  C8,
  GBi,
  zBi,
  JDe,
  KBi,
  k2,
  I1e,
  uq,
  M1e,
  mCs,
  ckl,
  ukl,
  fkl,
  hCs,
  pkl,
};
