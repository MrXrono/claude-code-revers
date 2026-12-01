// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { o, T, ce, u } from "/$bunfs/root/chunk-43ad939j.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, TF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { wi, G, OM, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ND, yV, JEe, cU, wAt, ZEe, YXe, Hae, sfe, wZo, kWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { RDn, xDn, Mv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { NFn } from "/$bunfs/root/chunk-fec5znh0.js";
import { S, Fvt, xYo, PYo, vei, Eei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Oye } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { roe } from "/$bunfs/root/chunk-vsyqv80r.js";
import { cb } from "/$bunfs/root/chunk-x9w33qz0.js";
import { gYe } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { h7t, u9, bN } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { nvt } from "/$bunfs/root/chunk-wmezjsmf.js";
import { dh, tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { AN } from "/$bunfs/root/chunk-nx5sdkmr.js";
import { Bw, Tx, gQn } from "/$bunfs/root/chunk-y7e82nq1.js";
import { Fde, j0t, W0t } from "/$bunfs/root/chunk-zwb7rzez.js";
import { hbe, lTn } from "/$bunfs/root/chunk-gd4qmfay.js";
import { fJl } from "/$bunfs/root/chunk-6gsfse17.js";
import { ggn } from "/$bunfs/root/chunk-kk861d5f.js";
import { Sse } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { Dke } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { p4e, MVt, bhr, wPi, ySs } from "/$bunfs/root/chunk-f77tmzx5.js";
import { vRo } from "/$bunfs/root/chunk-pt97mxde.js";
import { rGe } from "/$bunfs/root/chunk-4bf375b1.js";
import { LR } from "/$bunfs/root/chunk-rm6a714h.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomUUID as Ar } from "crypto";
import { constants as Z } from "fs";
import { request as Br } from "http";
import { request as Tr } from "https";
import { basename as be, extname as le } from "path";
var te = 20971520,
  Te = /^[^\\/\p{Cc}\p{Cf}\uFE00-\uFE0F]{1,255}$/u;
function Oe(e) {
  return (
    e
      .trim()
      .replace(/:.*$/su, "")
      .replace(/[. ]+$/, "")
      .trim()
      .toLowerCase()
      .replace(/\u0131/g, "i") === "architecture.md"
  );
}
import { lstat as dr, opendir as sr, realpath as Re } from "fs/promises";
import { join as Pe } from "path";
var ur = 16,
  lr =
    /^\/(?:(?:root|home\/[^/]+)\/claude-science-work\/[^/]+|home\/claude\/results)\/(?!(?:[^/]+\/)*\.cache\/)./s;
function fr(e) {
  let r = e;
  return lr.test(r) && S("tengu_whimsical_marble", !0);
}
async function Ce(e, r, n) {
  let l = !1;
  try {
    if (r > lTn) return { received: !0, cause: "too_large" };
    let m = await Re(e),
      g = wZo()[1];
    if (g === void 0 || (!kWt(g, m) && !kWt(yV, m) && !fr(m)))
      return { received: !0, cause: "outside_outputs" };
    l = !0;
    let _ = new Set(),
      h = !1;
    for (let C of [
      h ? null : ND,
      cU(),
      ...Sse(),
      wAt(),
      Hae(),
      h ? null : sfe,
      ZEe(),
      ...YXe.map((R) => R.root()),
      Pe(LR(), B(), vRo),
      Dke(),
      h ? null : JEe,
    ])
      try {
        if (C !== null) _.add(await Re(C));
      } catch (R) {
        if (b(R) !== "ENOENT") throw R;
      }
    let P = ur,
      O,
      w = "no_match";
    for (let C of _) {
      if (n.aborted) return { received: !1, cause: "deadline" };
      for await (let { name: R } of await sr(C)) {
        if (n.aborted) return { received: !1, cause: "deadline" };
        let v = Pe(C, R),
          U = await dr(v);
        if (U.isDirectory()) _.add(v);
        else if (U.isSymbolicLink()) {
          if (w === "no_match") w = "no_match_link_skipped";
        } else if (U.isFile() && U.size === r) {
          if (P-- === 0) return { received: !1, cause: "hashes_limit" };
          if (((O ??= await ggn(m, r, n)), O === null))
            return { received: !1, cause: "own_file_unhashed" };
          let F = await ggn(v, r, n);
          if (F === O) return { received: !0, cause: "match" };
          if (F === null) w = "no_match_file_unhashed";
        }
      }
    }
    return { received: !1, cause: w };
  } catch (m) {
    return (
      t(`isReceivedFile failed, so it answers ${!l}: ${b(m) ?? "no error code"}`, {
        level: "error",
      }),
      l ? { received: !1, cause: "error" } : { received: !0, cause: "error_before_search" }
    );
  }
}
import { createHash as cr } from "crypto";
import { constants as fe } from "fs";
import { open as pr } from "fs/promises";
import { extname as mr, isAbsolute as _r, join as gr } from "path";
var Fe = 8388608,
  hr = 1000,
  Ue = Buffer.from("%PDF-");
function pe(e, r) {
  a(e === "docx" ? "bridge_attachment_office_pdf_docx" : "bridge_attachment_office_pdf_pptx", r);
}
function Ie() {
  let e = s.SANDBOX_OFFICE_PDF_DIR;
  return e !== void 0 && _r(e) && E() !== "windows" ? e : void 0;
}
function Le(e) {
  if (Ie() === void 0) return;
  let r = mr(e).toLowerCase();
  return r === ".docx" ? "docx" : r === ".pptx" ? "pptx" : void 0;
}
async function yr(e) {
  let r;
  try {
    r = await pr(e, fe.O_RDONLY | fe.O_NOFOLLOW | fe.O_NONBLOCK | Ho);
  } catch (n) {
    return b(n) === "ENOENT" ? "miss" : "unreadable";
  }
  try {
    let n = await r.stat();
    if (!n.isFile() || n.nlink !== 1) return "unreadable";
    if (n.size > Fe) return "too_large";
    let { bytes: l, overLimit: m } = await Mv(r, Fe, n.size);
    if (m) return "too_large";
    return l.subarray(0, Ue.length).equals(Ue) ? l : "unreadable";
  } catch (n) {
    return (t(`could not read a kept PDF: ${b(n) ?? "unknown error"}`), "unreadable");
  } finally {
    await r.close().catch(() => {});
  }
}
async function $e(e, r) {
  let n = Ie();
  if (n === void 0) return;
  let l = cr("sha256").update(e).digest("hex"),
    m = (await ue(yr(gr(n, `${l}.pdf`)), hr)) ?? "unreadable";
  if (typeof m === "string") {
    pe(r, m);
    return;
  }
  return (
    c(r === "docx" ? "bridge_attachment_office_pdf_docx" : "bridge_attachment_office_pdf_pptx"),
    (s.SANDBOX_OFFICE_PDF_SEND ?? "").split(",").some((_) => _.trim() === r) ? m : void 0
  );
}
var ke = 40000000;
function Me(e) {
  switch (e) {
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpeg";
    case "image/webp":
      return "webp";
    default:
      return;
  }
}
function De(e) {
  return Me(e) !== void 0;
}
function ne(e) {
  let r = Tx(e);
  return r !== void 0 && (r.width > p4e || r.height > p4e);
}
async function _e(e, r, n, l) {
  let m = Me(r);
  if (m === void 0 || gQn(e)) return;
  let g = Tx(e);
  if (g === void 0 || !ne(e) || g.width * g.height > ke) return;
  let _ = await Xr().imageScaleLock.acquire();
  try {
    return await br(e, m, n, l);
  } finally {
    _();
  }
}
async function br(e, r, n, l) {
  if (l?.aborted) return;
  try {
    let m = await Fde(),
      g = await m(e).metadata();
    if (g.width * g.height > ke) return;
    let _ = await m(e).resize(p4e, p4e, { fit: "inside", withoutEnlargement: !0 })[r]().toBuffer(),
      h = Tx(_);
    if (h === void 0 || ne(_) || _.length > n) return;
    return {
      buffer: _,
      width: h.width,
      height: h.height,
      originalWidth: g.width,
      originalHeight: g.height,
    };
  } catch (m) {
    if (
      (t(`[brief:upload] could not scale an oversize image, sending it unscaled: ${m}`),
      W0t(j0t(m)))
    )
      i(m);
    return;
  }
}
import { createHash as wr, randomUUID as Er } from "crypto";
function Sr(e) {
  return e
    .replace(/[\r\n]/g, "")
    .replaceAll("\\", "\\\\")
    .replaceAll('"', '\\"');
}
function oe(e, r) {
  let n = `----FormBoundary${Er()}`;
  return {
    boundary: n,
    head: Buffer.from(`--${n}\r
Content-Disposition: form-data; name="file"; filename="${Sr(e)}"\r
Content-Type: ${r}\r
\r
`),
    tail: Buffer.from(`\r
--${n}--\r
`),
  };
}
function xe(e) {
  return Buffer.from(`\r
--${e}\r
Content-Disposition: form-data; name="office_preview"; filename="preview.pdf"\r
Content-Type: application/pdf\r
\r
`);
}
class Q extends Error {
  constructor(e, r) {
    super(e, r);
    this.name = "UploadSourceError";
  }
}
function Ne(e, r, n) {
  let { boundary: l, head: m, tail: g } = oe(r, n);
  async function* _() {
    yield m;
    for (let h = 0; h < e.length; h += Fvt) yield e.subarray(h, h + Fvt);
    yield g;
  }
  return {
    boundary: l,
    contentLength: m.length + e.length + g.length,
    slices: _(),
    finished: () => Promise.resolve(),
    fileSha256: () => Qe(e),
  };
}
function je(e, r, n, l) {
  let { boundary: m, head: g, tail: _ } = oe(n, l),
    h = !1,
    P = () => {},
    O = new Promise((v) => {
      P = v;
    }),
    w = wr("sha256"),
    C;
  async function* R() {
    h = !0;
    try {
      yield g;
      let v = 0;
      while (v < r) {
        let U = Buffer.allocUnsafe(Math.min(Fvt, r - v)),
          F;
        try {
          F = (await e.read(U, 0, U.length, v)).bytesRead;
        } catch (k) {
          throw new Q(`could not read file (${d(k)})`, { cause: k });
        }
        if (F === 0) throw new Q("the file became shorter while it was being uploaded");
        v += F;
        let I = F === U.length ? U : U.subarray(0, F);
        w.update(I), yield I;
      }
      (C = w.digest("hex")), yield _;
    } finally {
      P();
    }
  }
  return {
    boundary: m,
    contentLength: g.length + r + _.length,
    slices: R(),
    finished: () => (h ? O : Promise.resolve()),
    fileSha256: () => C,
  };
}
var W = 1048576,
  D = hbe,
  He = lTn,
  he = W,
  Or = 600000,
  Rr = 4 * Fvt;
function We(e) {
  return `${(e / W).toFixed(1)} MiB`;
}
function V(e, r) {
  let n = e === void 0 ? "the file" : We(e);
  if (r === void 0) return `${n} exceeds the upload limit`;
  return `${n} exceeds the ${wPi(r)} upload limit`;
}
var ge = 35000,
  vr = ["network_error", "connection_lost", "http_5xx"],
  Pr = new Set([502, 503, 504, 507, 520, 521, 522, 523, 524]),
  Xe = new Set(["ENOTFOUND", "ERR_INVALID_URL", ...roe]),
  Cr = 2,
  de = 30 * W,
  Fr = 4096,
  Ur = new Set(["http_401", "http_403", "http_413", "http_4xx"]),
  Ir = 250,
  Lr = 1000,
  $r = 40000,
  kr = 150000,
  ze = 60000,
  Mr = 3,
  Dr = 60000,
  xr = /^(image\/(png|jpeg|gif|webp)|video\/(mp4|quicktime|webm|x-m4v|x-matroska))$/;
function K(e) {
  let r = rGe(e) ?? "";
  return xr.test(r) ? r : "application/octet-stream";
}
var Ge = {
    ".bmp": "png",
    ".tif": "png",
    ".tiff": "png",
    ".heic": "jpeg",
    ".heif": "jpeg",
    ".avif": "jpeg",
  },
  Nr = 90,
  jr = 5000,
  Hr = new Set(["http_413", "http_5xx", "network_error"]);
function zr(e) {
  return (
    e.includes("urn:mpeg:hevc:2015:auxid:1") ||
    e.includes("urn:mpeg:avc:2015:auxid:1") ||
    e.includes("urn:mpeg:mpegB:cicp:systems:auxiliary:alpha")
  );
}
function Yr(e) {
  if (e.length < 30 || e[0] !== 66 || e[1] !== 77) return !1;
  let r = e.readUInt32LE(14),
    n = r === 12;
  if (!n && (r < 40 || r === 64 || e.length < 34)) return !1;
  let l = Math.abs(n ? e.readUInt16LE(18) : e.readInt32LE(18)),
    m = Math.abs(n ? e.readUInt16LE(20) : e.readInt32LE(22)),
    g = e.readUInt16LE(n ? 24 : 28),
    _ = n ? 0 : e.readUInt32LE(30),
    h = e.length - e.readUInt32LE(10);
  if (_ === 1 || _ === 2) return l * m > 127.5 * h;
  if (_ !== 0 && _ !== 3 && _ !== 6) return !1;
  let P = Math.floor((l * g + 31) / 32) * 4,
    O = Math.ceil((l * g) / 8);
  return m > 0 && P * (m - 1) + O > h;
}
function q(e, r, n, l) {
  let m = [],
    g = r;
  while (g + 8 <= n) {
    let _ = e.readUInt32BE(g),
      h = 8;
    if (_ === 1) {
      if (g + 16 > n) break;
      (_ = Number(e.readBigUInt64BE(g + 8))), (h = 16);
    } else if (_ === 0) _ = n - g;
    if (_ < h || g + _ > n) break;
    let P = { type: e.toString("latin1", g + 4, g + 8), start: g + h, end: g + _ };
    if (l === void 0) m.push(P);
    else if (P.type === l) return [P];
    g += _;
  }
  return m;
}
function Wr(e) {
  let [r] = q(e, 0, e.length, "meta");
  if (r === void 0) return;
  let [n] = q(e, r.start + 4, r.end, "pitm"),
    [l] = q(e, r.start + 4, r.end, "iprp");
  if (n === void 0 || l === void 0) return;
  let m = e[n.start] === 0;
  if (n.start + (m ? 6 : 8) > n.end) return;
  let g = m ? e.readUInt16BE(n.start + 4) : e.readUInt32BE(n.start + 4),
    [_] = q(e, l.start, l.end, "ipco"),
    [h] = q(e, l.start, l.end, "ipma");
  if (_ === void 0 || h === void 0) return;
  let P = q(e, _.start, _.end),
    O = e[h.start],
    w = (e[h.start + 3] & 1) === 1,
    C = O < 1 ? 2 : 4,
    R = w ? 2 : 1,
    v = h.start + 4;
  if (v + 4 > h.end) return;
  let U = e.readUInt32BE(v);
  v += 4;
  let F = 0,
    I = !1;
  for (let k = 0; k < U; k++) {
    if (v + C + 1 > h.end) return;
    let M = C === 2 ? e.readUInt16BE(v) : e.readUInt32BE(v),
      X = e[v + C];
    v += C + 1;
    for (let H = 0; H < X; H++) {
      if (v + R > h.end) return;
      let x = R === 2 ? e.readUInt16BE(v) & 32767 : e[v] & 127;
      if (((v += R), M !== g || x === 0)) continue;
      let N = P[x - 1];
      if (N === void 0) return;
      if (N.type === "imir") I = !0;
      else if (N.type === "irot" && N.start < N.end) F = ((4 - (e[N.start] & 3)) % 4) * 90;
    }
  }
  return { clockwise: F, mirrored: I };
}
function Gr(e) {
  if (e.length < 8) return !1;
  let r = e[0] === 73 && e[1] === 73;
  if (!r && !(e[0] === 77 && e[1] === 77)) return !1;
  let n = new DataView(e.buffer, e.byteOffset, e.byteLength);
  if (n.getUint16(2, r) !== 42) return !1;
  let l = n.getUint32(4, r);
  if (l + 2 > e.length) return !1;
  let m = l + 2 + n.getUint16(l, r) * 12;
  return m + 4 <= e.length && n.getUint32(m, r) !== 0;
}
async function qr(e, r, n, l, m) {
  let g = Ge[le(r).toLowerCase()];
  if (e.length === 0 || g === void 0 || Bw(e) !== null) return;
  let _ = g === "jpeg" && zr(e) ? "png" : g;
  if (Gr(e)) {
    a("bridge_attachment_preview_copy", "multi_page", l);
    return;
  }
  if (Yr(e)) {
    a("bridge_attachment_preview_copy", "truncated", l);
    return;
  }
  let h = 0;
  if (e.toString("latin1", 4, 8) === "ftyp") {
    let [O] = q(e, 0, e.length, "ftyp"),
      w =
        O === void 0
          ? ""
          : e.toString("latin1", O.start, Math.min(O.start + 4, O.end)) +
            e.toString("latin1", O.start + 8, O.end),
      C = /avi[fs]/.test(w),
      R;
    try {
      R = Wr(e);
    } catch {
      R = void 0;
    }
    if (R === void 0 || R.mirrored || (R.clockwise !== 0 && (C || E() !== "macos"))) {
      a(
        "bridge_attachment_preview_copy",
        R === void 0 ? "unreadable_properties" : "turned_or_mirrored",
        l,
      );
      return;
    }
    h = R.clockwise;
  }
  if (n?.aborted) return;
  let P = await m.acquire();
  try {
    if (n?.aborted) return;
    let O = await Fde(),
      { width: w, height: C } = await O(e).metadata();
    if (w > p4e || C > p4e) {
      L(
        `${r} is ${w}x${C} pixels, over the ${p4e}-pixel side the server previews; uploading the original, not a preview copy`,
      ),
        a("bridge_attachment_preview_copy", "over_preview_size", l);
      return;
    }
    let R = h === 0 ? O(e) : O(e).rotate(h),
      v = await (_ === "png" ? R.png() : R.jpeg({ quality: Nr })).toBuffer();
    if (v.length > D) {
      L(
        `the copy of ${r} is ${v.length} bytes, over the ${D}-byte limit for a copy; uploading the original`,
      ),
        a("bridge_attachment_preview_copy", "copy_over_upload_limit", l);
      return;
    }
    return { bytes: v, format: _ };
  } catch (O) {
    if ((L(`could not make a preview copy of ${r} (${d(O)}); uploading the original`), W0t(j0t(O))))
      i(O);
    let w = b(O);
    a(
      "bridge_attachment_preview_copy",
      w?.startsWith("ERR_IMAGE_") ? w.toLowerCase() : "convert_failed",
      l,
    );
    return;
  } finally {
    P();
  }
}
function L(e) {
  t(`[brief:upload] ${e}`);
}
function J(e) {
  if (ve() !== "firstParty")
    return (
      a("bridge_attachment_upload", "not_first_party", e),
      {
        error:
          "upload disabled: uploading file contents to Anthropic servers is not permitted on this API provider",
      }
    );
  if (gt())
    return (
      a("bridge_attachment_upload", "essential_traffic", e),
      {
        error:
          "upload disabled: uploading file contents to Anthropic servers is not permitted under this privacy configuration",
      }
    );
  let r = tl("allow_send_file");
  if (r !== null)
    return (
      AN("allow_send_file", "tool"),
      a("bridge_attachment_upload", r === "org_denied" ? "policy_denied" : `policy_${r}`, e),
      { error: "upload disabled: " + dh("allow_send_file", "File upload", "is") }
    );
  return null;
}
function Vr() {
  return Oye() ?? s.ANTHROPIC_BASE_URL ?? mn().BASE_API_URL;
}
async function we(e) {
  let r = ae() && e !== void 0 ? await bN(e) : u9();
  return r ? { token: r } : Xr().sessionUploadRoute;
}
function qe(e, r) {
  let n = e.url ?? `${Vr()}/api/oauth/file_upload`;
  return r === void 0 ? n : `${n}?session_received=${r ? "yes" : "no"}`;
}
function Kr(e, r) {
  return e.protocol === "http:"
    ? Br(Object.assign(e, { agent: !1 }), r)
    : Tr(Object.assign(e, { rejectUnauthorized: !0 }), r);
}
function Ve(e) {
  return e.url === void 0 ? {} : { proxy: !1, transport: { request: Kr } };
}
function Ke(e) {
  return e.url === void 0 && h7t(void 0, e.token);
}
function Jr(e) {
  if (e === 401 || e === 403 || e === 413) return `http_${e}`;
  if (e >= 500) return "http_5xx";
  if (e >= 400) return "http_4xx";
  return "http_other";
}
var Qr = f(() =>
    u({
      file_uuid: o(),
      file_kind: ce().optional(),
      thumbnail_asset: u({ image_width: T().int().positive(), image_height: T().int().positive() })
        .optional()
        .catch(void 0),
    }),
  ),
  Zr = f(() => u({ error: u({ details: u({ max_bytes: T().int().positive() }) }) }));
async function nOi(e, r, n, l, m, g) {
  let _ = await ee(e, r, n, l, m, g);
  return "error" in _ ? _ : _.file_uuid;
}
function se(e, r, n) {
  a("bridge_attachment_upload", e, n === void 0 ? r : { ...r, server_error_code: p(n) });
}
function Je(e) {
  return {
    file_uuid: e.file_uuid,
    content_sha256: e.content_sha256,
    ...(e.thumbnail_asset !== void 0 && {
      thumbnail: { width: e.thumbnail_asset.image_width, height: e.thumbnail_asset.image_height },
    }),
  };
}
function Ze(e, r, n, l, m) {
  if (e.status === 201) {
    let O = Qr().safeParse(e.data);
    if (!O.success)
      return (
        L(`unexpected response shape for ${r}: ${O.error.message}`),
        m("bad_response"),
        { error: "upload failed: unexpected server response" }
      );
    return (
      L(`uploaded ${r} \u2192 ${O.data.file_uuid} (${n} bytes)`),
      c("bridge_attachment_upload", l),
      O.data
    );
  }
  L(`upload failed for ${r}: status=${e.status} body=${y(e.data ?? null).slice(0, 200)}`);
  let g = nvt(e.data),
    _ = MVt(g),
    h =
      g === "upload_busy" ||
      g === "upload_timeout" ||
      e.status === 529 ||
      (e.status === 503 &&
        typeof e.headers === "object" &&
        e.headers !== null &&
        "retry-after" in e.headers);
  m(
    Jr(e.status),
    _,
    e.status === 429
      ? "any_post"
      : e.status < 500
        ? void 0
        : h
          ? "any_post"
          : g !== void 0
            ? "reason_not_temporary"
            : Pr.has(e.status)
              ? void 0
              : "status_not_temporary",
  );
  let P = (O) => ({ error: O, ...(_ !== void 0 && { errorCode: _ }) });
  if (e.status === 413) {
    let O = Zr().safeParse(e.data),
      w = O.success ? O.data.error.details : void 0;
    if (g === "image_too_large") return P(`${V(n, w?.max_bytes)} for images`);
    if (w !== void 0) Xr().uploadLimitTold = { maxBytes: w.max_bytes, atMs: Date.now() };
    return P(V(n, w?.max_bytes));
  }
  return P(`upload failed: server returned ${e.status}`);
}
function er(e, r, n, l) {
  return {
    "User-Agent": qi(),
    "anthropic-client-version": {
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
    Authorization: `Bearer ${e}`,
    "Content-Type": `multipart/form-data; boundary=${r}`,
    "Content-Length": n.toString(),
    ...(l !== void 0 && { "x-claude-code-upload-lane": l }),
  };
}
async function ee(e, r, n, l, m, g, _ = (P, O) => se(P, m, O), h) {
  let P = J(m);
  if (P) return (L(`skip ${r}: policy/provider gate denied`), P);
  if (e.length > D)
    return (
      L(`skip ${r}: ${e.length} bytes exceeds ${D} limit`),
      _("too_large"),
      { error: V(e.length, D) }
    );
  let O = await we(g);
  if (!O)
    return (
      L("skip: no oauth token"), _("no_token"), { error: "upload failed: no OAuth token available" }
    );
  if (Ke(O)) return (_("stored_login_refused"), { error: new cb(gYe()).message });
  let { boundary: w, head: C, tail: R } = oe(r, n),
    v = Buffer.concat([C, e, ...(h === void 0 ? [] : [xe(w), h]), R]),
    U = new AbortController(),
    F = vei(U, ge);
  try {
    let I = qe(O, m?.session_received),
      k = await On.post(I, v, {
        headers: er(O.token, w, v.length, m?.upload_lane),
        timeout: ge,
        ...Ve(O),
        signal: l === void 0 ? U.signal : AbortSignal.any([l, U.signal]),
        validateStatus: () => !0,
        maxRedirects: 0,
      }),
      M = Ze(k, r, e.length, m, _);
    return "error" in M ? M : { ...M, content_sha256: Qe(e) };
  } catch (I) {
    L(`upload threw for ${r}: ${I}`);
    let k = F.fired() && l?.aborted !== !0,
      M = !k && On.isCancel(I);
    return (
      _(
        M ? "aborted" : "network_error",
        void 0,
        Xe.has(b(I)) || (k && h !== void 0 && e.length > he) ? "cause_not_temporary" : void 0,
      ),
      {
        error: M
          ? "upload aborted"
          : `upload failed: network error (${k ? `timeout of ${ge}ms exceeded` : d(I)})`,
      }
    );
  } finally {
    F.clear();
  }
}
function et(e, r = wi) {
  return {
    made: 0,
    max: e !== void 0 && Number.isInteger(e) ? Math.min(Math.max(e, 1), Cr) : 1,
    firstAtMs: void 0,
    clock: r,
  };
}
function Ee(e) {
  e.made++, (e.firstAtMs ??= e.clock.monotonicNow());
}
function Ye(e, r) {
  let { underWay: n, lastFailedAtMs: l } = Xr().uploadResends,
    m = e.clock.monotonicNow();
  if (m > e.firstAtMs + (r > de ? kr : $r)) return "past_deadline";
  if (l !== void 0 && m - l < Dr) return "cooling_down";
  return n >= Mr ? "too_many_at_once" : void 0;
}
async function rt(e, r, n) {
  let l = Ye(e, r);
  if (l !== void 0) return l;
  if (
    (await G(OM({ baseMs: Lr, attempt: e.made - 1, floorMs: Ir }), n, { clock: e.clock }),
    n?.aborted)
  )
    return "aborted";
  let m = Ye(e, r);
  if (m !== void 0) return m;
  let g = Xr().uploadResends;
  return (
    g.underWay++,
    () => {
      g.underWay--;
    }
  );
}
async function Se(e, r, n, l, m, g = e) {
  let _ = m,
    h,
    P = g;
  for (;;) {
    let O, w;
    try {
      Ee(n),
        (w = await P(_, (k, M, X, H) => {
          O = { code: k, serverCode: M, bars: X, bytesHanded: H };
        })),
        (P = e);
    } finally {
      h?.(), (h = void 0);
    }
    if (O === void 0) return w;
    let { code: C, serverCode: R, bars: v, bytesHanded: U } = O,
      F = vr.find((k) => k === C),
      I =
        F === void 0 || v === "any_post" || n.made >= n.max
          ? void 0
          : (v ?? (r.size > (ie() ?? 1 / 0) ? "over_size_limit" : await rt(n, r.size, l)));
    if (typeof I === "function") {
      (h = I),
        L(`posting ${r.filename} again after ${C} (post ${n.made + 1} of at most ${n.max})`),
        (_ = { ...m, post_number: n.made + 1, failed_before: me(F) });
      continue;
    }
    if (I === "aborted")
      return (se("aborted", { ..._, failed_before: me(F) }, void 0), { error: "upload aborted" });
    if (n.max > 1 && n.made > 1 && F !== void 0)
      Xr().uploadResends.lastFailedAtMs = n.clock.monotonicNow();
    return (
      se(
        C,
        {
          ..._,
          ...(I !== void 0 && { resend_withheld: p(I) }),
          ...("error" in w &&
            nr(C, v, U) &&
            ySs(w.error, w.errorCode) && { answer_may_be_lost: !0 }),
          ...(U !== void 0 && { bytes_handed: U }),
        },
        R,
      ),
      w
    );
  }
}
async function lGd(e, r, n, l) {
  let { telemetry: m } = l,
    g = J(m);
  if (g) return (L(`skip ${e}: policy/provider gate denied`), g);
  if (r > te)
    return (
      a("bridge_attachment_upload", "too_large", m),
      { error: `${We(r)} exceeds the ${te / 1048576} MiB limit for the project folder` }
    );
  let _ = l.filename ?? be(e);
  if (!Te.test(_) || _ === ".." || Oe(_))
    return (
      a("bridge_attachment_upload", "project_name_rejected", m),
      { error: `not sent: the file name '${_}' cannot be placed in the project folder` }
    );
  let h;
  try {
    h = await nt(e, l.identity, l.signal, te, l.waitForTurn);
  } catch (w) {
    return (
      a("bridge_attachment_upload", "read_failed", m),
      { error: `upload failed: could not read file (${w instanceof Error ? w.message : w})` }
    );
  }
  let P = J(m);
  if (P) return (L(`skip ${e}: policy/provider gate denied after the wait for a turn`), P);
  let O = l.refusalOf?.(h);
  if (O !== void 0) return { error: O };
  for (let w of [_, ot(_)]) {
    if (l.signal?.aborted)
      return (a("bridge_attachment_upload", "aborted", m), { error: "upload aborted" });
    let C = await fJl({ door: n, items: [{ path: `/${w}`, content: h }], signal: l.signal });
    if (!C.ok)
      switch ((a("bridge_attachment_upload", C.reason, m), C.reason)) {
        case "aborted":
          return { error: "upload aborted" };
        case "http_error":
          return {
            error: `upload failed: the project folder refused the file (${(C.code ?? `status ${C.status}`).replaceAll("_", " ")})`,
          };
        case "no_token":
          return { error: "upload failed: this session has no credential to send with" };
        case "invalid_channel":
        case "bad_response":
        case "request_failed":
          return {
            error: "upload failed: the request to the project folder did not complete; try again",
          };
      }
    let R = C.results.length === 1 ? C.results[0] : void 0;
    if (R === void 0)
      return (
        a("bridge_attachment_upload", "bad_response", m),
        { error: "upload failed: the project folder gave no answer for the file" }
      );
    let v = R.error_reason;
    if (v === void 0) return (c("bridge_attachment_upload", m), `${sfe}/${w}`);
    if (v !== "project_file_write_rejected")
      return (
        a("bridge_attachment_upload", "project_write_refused", m),
        { error: `upload failed: the project folder refused the file (${v.replaceAll("_", " ")})` }
      );
  }
  return (
    a("bridge_attachment_upload", "project_name_taken", m),
    { error: `upload failed: a file named ${_} is already in the project folder` }
  );
}
async function uul(e, r, n) {
  if (r === null) throw Error("the file at this path could not be vouched for");
  let l = E(),
    m = l === "windows" ? Z.O_RDONLY : Z.O_RDONLY | Z.O_NOFOLLOW | Z.O_NONBLOCK | (Z.O_NOCTTY ?? 0),
    g = r !== void 0,
    _ = await NFn(e, m, l, g, n);
  try {
    let h = await _.stat({ bigint: !0 });
    if (!h.isFile()) throw Error("not a regular file");
    if (r && (h.dev !== r.dev || h.ino !== r.ino))
      throw Error("the file at this path is not the one approved");
    let { landed: P, cause: O } = await xDn(e, _, l);
    if (O === "file")
      throw Error("it leads to a device or process file, which this tool does not send");
    if (g && P !== void 0 && P !== e) throw Error("it opened at a different path than approved");
    if (g && P === void 0) {
      let w = Ao(re(), e);
      if (!w.isCanonical || w.resolvedPath !== e)
        throw Error("it re-resolved elsewhere once opened");
    }
    if (O !== void 0)
      throw new A(`it ${RDn[O]}`, "attachment refused by the device guard once opened");
    return { handle: _, size: Number(h.size) };
  } catch (h) {
    throw (await _.close(), h);
  }
}
var tt = 65536;
async function rr(e) {
  return Number((await e.stat({ bigint: !0 })).size);
}
async function ye({ handle: e, size: r }, n) {
  let l = r > n ? void 0 : await Mv(e, n, Math.max(r, tt));
  if (l === void 0 || l.overLimit) throw Error("the file is over the size limit");
  return l.bytes;
}
async function nt(e, r, n, l, m) {
  let g = await uul(e, r, n);
  try {
    return (await m(), n?.throwIfAborted(), (g.size = await rr(g.handle)), await ye(g, l));
  } finally {
    await g.handle.close();
  }
}
function ot(e) {
  let r = le(e),
    n = r ? e.slice(0, -r.length) : e,
    l = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15);
  return `${n}-${l}-${Ar().slice(0, 4)}${r}`;
}
var it = 524288;
async function at(e, r, n) {
  if (!De(r) || e.size > D) return;
  try {
    let { bytes: l } = await Mv(e.handle, Math.min(e.size, it));
    if (!ne(l)) return;
    let m = l.length === e.size ? l : (await Mv(e.handle, e.size)).bytes;
    return await _e(m, r, D, n);
  } catch (l) {
    L(`could not read ${e.size} bytes to scale an image: ${l}`);
    return;
  }
}
async function tr(e, r, n, l, m) {
  let g = K(r),
    _ = await Se(
      (C, R) =>
        xYo()
          ? ir(Ne(e.buffer, r, g), e.buffer.length, r, n, C, R)
          : ee(e.buffer, r, g, n.signal, C, n.credentials, R),
      { filename: r, size: e.buffer.length },
      m,
      n.signal,
      { ...l, image_scaled: !0 },
    );
  if ("error" in _) return _;
  let { width: h, height: P, originalWidth: O, originalHeight: w } = e;
  return (
    L(`sent ${r} scaled to ${h}x${P} from ${O}x${w}`),
    {
      file_uuid: _.file_uuid,
      content_sha256: _.content_sha256,
      scaled: { width: h, height: P, original_width: O, original_height: w },
    }
  );
}
async function dGd(e, r, n) {
  let l = {
      upload_lane: p(n.lane),
      size_bucket: p(
        r <= W
          ? "le_1m"
          : r <= 30 * W
            ? "le_30m"
            : r <= 100 * W
              ? "le_100m"
              : r <= 400 * W
                ? "le_400m"
                : r <= 500 * W
                  ? "le_500m"
                  : "gt_500m",
      ),
      server_max_known: ie() !== void 0,
    },
    m = J(l);
  if (m) return (L(`skip ${e}: policy/provider gate denied`), m);
  if (n.signal?.aborted)
    return (a("bridge_attachment_upload", "aborted", l), { error: "upload aborted" });
  if (!(await we(n.credentials)))
    return (
      L("skip: no oauth token"),
      a("bridge_attachment_upload", "no_token", l),
      { error: "upload failed: no OAuth token available" }
    );
  let g = n.filename ?? be(e),
    _ = et(n.maxPosts, n.clock),
    h = !n.originalsOnly && !n.noPreviewCopies && Ge[le(g).toLowerCase()] !== void 0,
    P = r <= D,
    O = xYo(),
    w = Le(g);
  if (w !== void 0 && !P) pe(w, "too_large");
  if (h && !P && O) a("bridge_attachment_preview_copy", "original_over_copy_limit", l);
  let C = !O || r <= he || ((h || w !== void 0) && P);
  if (C && !P)
    return (
      L(`skip ${e}: ${r} bytes exceeds ${D} limit`),
      a("bridge_attachment_upload", "too_large", l),
      { error: V(r, D) }
    );
  let R;
  try {
    R = await uul(e, n.identity, n.signal);
  } catch (v) {
    L(`open failed for ${e}: ${v}`);
    let U = n.signal?.aborted === !0;
    return (
      a("bridge_attachment_upload", U ? "aborted" : "read_failed", l),
      { error: U ? "upload aborted" : `upload failed: could not read file (${d(v)})` }
    );
  }
  try {
    await n.waitForTurn();
    let v = ie();
    l = { ...l, server_max_known: v !== void 0 };
    let U = J(l);
    if (U) return (L(`skip ${e}: policy/provider gate denied after the wait for a turn`), U);
    if (n.signal?.aborted)
      return (a("bridge_attachment_upload", "aborted", l), { error: "upload aborted" });
    let F;
    try {
      if (((R.size = await rr(R.handle)), C)) F = await ye(R, D);
    } catch (j) {
      return (
        L(`read failed for ${e}: ${j}`),
        a("bridge_attachment_upload", "read_failed", l),
        { error: `upload failed: could not read file (${d(j)})` }
      );
    }
    if (n.refusalOf) {
      let j =
          F ??
          (await ye(R, D).catch((Y) => {
            L(`no refusal check for ${e}: could not read it whole: ${Y}`);
            return;
          })),
        z = j && n.refusalOf(j);
      if (z !== void 0) return { error: z };
    }
    if (n.saysIfReceived) {
      let j = Date.now(),
        z = new AbortController(),
        Y = (await ue(
          Ce(
            e,
            F?.length ?? R.size,
            n.signal === void 0 ? z.signal : AbortSignal.any([n.signal, z.signal]),
          ),
          jr,
        )) ?? { received: !1, cause: "deadline" };
      if ((z.abort(), n.signal?.aborted))
        return (a("bridge_attachment_upload", "aborted", l), { error: "upload aborted" });
      l = {
        ...l,
        session_received: Y.received,
        cause: p(Y.cause),
        wait_ms: Date.now() - j,
        timed_out: Y.cause === "deadline",
      };
    }
    let I;
    if (F !== void 0 && w !== void 0) {
      if (((I = await $e(F, w)), n.originalsOnly)) I = void 0;
      else if (I !== void 0 && F.length + I.length + Fr >= Math.min(de, v ?? de))
        a("bridge_attachment_office_pdf_send", "over_body_limit"), (I = void 0);
    }
    if (F !== void 0 && (w === void 0 || !O || r <= he)) return await dt(F, g, n, l, _, I);
    let k = Math.min(He, v ?? He);
    if (R.size > k)
      return (
        L(
          `skip ${e}: ${R.size} bytes exceeds the ${k} limit ${k === v ? "the store reported" : "of this client"}`,
        ),
        a("bridge_attachment_upload", "too_large", l),
        { error: V(R.size, k) }
      );
    let M = n.originalsOnly || n.noScaledCopies ? void 0 : await at(R, K(g), n.signal);
    if (M !== void 0) return await tr(M, g, n, l, _);
    let X = !1,
      H = (j, z) => (
        (X = !1),
        ir(je(R.handle, R.size, g, K(g)), R.size, g, n, j, (Y, ar, Ae, Be) => {
          (X = nr(Y, Ae, Be)), z(Y, ar, Ae, Be);
        })
      ),
      x = await Se(
        H,
        { filename: g, size: R.size },
        _,
        n.signal,
        l,
        F !== void 0 && I !== void 0 ? or(F, I, g, n, _, H) : H,
      );
    if (!("error" in x)) return Je(x);
    if (!X || !ySs(x.error, x.errorCode)) return x;
    let N = ie() ?? v;
    if (N !== void 0) return R.size > N ? { error: V(R.size, N) } : x;
    return R.size > bhr ? { ...x, suspectedLimitBytes: bhr } : x;
  } finally {
    await R.handle.close().catch((v) => {
      L(`close failed for ${e}: ${v}`);
    });
  }
}
function nr(e, r, n) {
  return e === "http_5xx"
    ? r !== "any_post" && r !== "reason_not_temporary"
    : n !== void 0 && n > Rr;
}
function ie() {
  let e = Xr().uploadLimitTold;
  return e !== void 0 && Date.now() - e.atMs < Or ? e.maxBytes : void 0;
}
async function dt(e, r, n, l, m, g) {
  let _ = n.originalsOnly || n.noPreviewCopies ? void 0 : await qr(e, r, n.signal, l, n.copyLock);
  if (_ !== void 0) {
    let w, C, R;
    Ee(m);
    let v = await ee(
      _.bytes,
      `${be(r, le(r))}.${_.format === "png" ? "png" : "jpg"}`,
      "application/octet-stream",
      n.signal,
      l,
      n.credentials,
      (U, F, I) => {
        (w = U), (C = F), (R = I);
      },
    );
    if (!("error" in v)) {
      let U = v.file_kind === "image";
      if (U) c("bridge_attachment_preview_copy", l);
      else a("bridge_attachment_preview_copy", "no_preview", l);
      return {
        file_uuid: v.file_uuid,
        content_sha256: v.content_sha256,
        copy: { isImage: U, mediaType: _.format === "png" ? "image/png" : "image/jpeg" },
      };
    }
    if (w === void 0 || !Hr.has(w) || (m.max > 1 && R === "any_post")) {
      if (w !== void 0) se(w, l, C);
      return v;
    }
    L(`upload of the copy of ${r} failed (${w}); uploading the original`),
      a("bridge_attachment_preview_copy", `upload_failed_${w}`, l);
  }
  let h = n.originalsOnly || n.noScaledCopies ? void 0 : await _e(e, K(r), D, n.signal);
  if (h !== void 0) return tr(h, r, n, l, m);
  let P = (w, C) => ee(e, r, K(r), n.signal, w, n.credentials, C),
    O = await Se(
      P,
      { filename: r, size: e.length },
      m,
      n.signal,
      l,
      g === void 0 ? P : or(e, g, r, n, m, P),
    );
  return "error" in O ? O : Je(O);
}
function or(e, r, n, l, m, g) {
  return async (_, h) => {
    let P = !1,
      O = await ee(
        e,
        n,
        K(n),
        l.signal,
        _,
        l.credentials,
        (w, C, R, v) => {
          if (
            ((P = R === "reason_not_temporary" || (Ur.has(w) && R !== "any_post")),
            a("bridge_attachment_office_pdf_send", P ? "refused" : "post_failed"),
            !P)
          )
            h(w, C, R, v);
        },
        r,
      );
    if (P) return (Ee(m), g({ ..._, post_number: m.made }, h));
    if (!("error" in O)) c("bridge_attachment_office_pdf_send");
    return O;
  };
}
async function ir(e, r, n, l, m, g) {
  let _ = await we(l.credentials);
  if (!_)
    return (
      L("skip: no oauth token"), g("no_token"), { error: "upload failed: no OAuth token available" }
    );
  return st(e, r, _, { filename: n, signal: l.signal, telemetry: m, logSad: g });
}
async function st(e, r, n, { filename: l, signal: m, telemetry: g, logSad: _ }) {
  let h = J(g);
  if (h) return (L(`skip ${l}: policy/provider gate denied`), h);
  if (Ke(n)) return (_("stored_login_refused"), { error: new cb(gYe()).message });
  let P = new AbortController(),
    O = g.post_number !== void 0 && r > de ? vei(P, ze) : void 0,
    w = Eei(e.slices, e.contentLength, {
      signal: m === void 0 ? P.signal : AbortSignal.any([m, P.signal]),
    });
  try {
    let C = qe(n, g.session_received),
      R = await On.post(C, w.body, {
        headers: er(n.token, e.boundary, e.contentLength, g.upload_lane),
        timeout: 0,
        ...Ve(n),
        signal: w.signal,
        validateStatus: () => !0,
        maxRedirects: 0,
      }),
      v = Ze(R, l, r, g, _);
    return "error" in v ? v : { ...v, content_sha256: e.fileSha256() };
  } catch (C) {
    L(`upload threw for ${l}: ${C}`);
    let R =
      O?.fired() === !0 && m?.aborted !== !0
        ? {
            code: "network_error",
            error: `upload failed: network error (timeout of ${ze}ms exceeded)`,
          }
        : ut(C, w, m?.aborted === !0);
    return (
      _(
        R.code,
        void 0,
        R.code === "network_error" && Xe.has(b(C)) ? "cause_not_temporary" : void 0,
        w.seen().bytes_handed,
      ),
      { error: R.error }
    );
  } finally {
    O?.clear(),
      w.dispose(),
      w.body.on("error", () => {}),
      w.body.destroy(Error("the upload has already been answered")),
      await e.finished();
  }
}
function ut(e, r, n) {
  if (n) return { code: "aborted", error: "upload aborted" };
  let l = r.signal.reason;
  if (l instanceof PYo) {
    let _ = r.seen(),
      h = Math.round(l.waitedMs / 1000);
    return {
      code: "stalled",
      error:
        _.bytes_handed === _.body_bytes
          ? `upload failed: the server did not answer within ${h} seconds of receiving the file`
          : `upload failed: the transfer stalled (nothing moved for ${h} seconds)`,
    };
  }
  let m = TF(e, (_) => _ instanceof Q);
  if (m) return { code: "read_failed", error: `upload failed: ${m.message}` };
  let g = b(e);
  if (g === "ECONNRESET" || g === "EPIPE" || g === "ERR_STREAM_PREMATURE_CLOSE")
    return {
      code: "connection_lost",
      error: "upload failed: the connection closed before the server answered",
    };
  return { code: "network_error", error: `upload failed: network error (${d(e)})` };
}
export { nOi, lGd, uul, dGd };
