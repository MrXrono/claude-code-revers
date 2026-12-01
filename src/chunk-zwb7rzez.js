// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b, Zo, zH } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { eZt, lne, Iqr, wke, eno, UT } from "/$bunfs/root/chunk-fnbapgj3.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  Bw,
  vHe,
  Tx,
  rVs,
  xWr,
  _jo,
  E8l,
  gQn,
  Sda,
  T8l,
  A8l,
} from "/$bunfs/root/chunk-y7e82nq1.js";
import { aTn, ySt } from "/$bunfs/root/chunk-s834vy69.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function te(e) {
  return !1;
}
var we = !1,
  q = "ERR_IMAGE_DECODING_OFF";
function ne(e) {
  let n = {
    metadata: e,
    resize: () => n,
    rotate: () => n,
    jpeg: () => n,
    png: () => n,
    webp: () => n,
    toBuffer: e,
  };
  return n;
}
function iTn() {
  return !te() && (we || !(K() || Ed()));
}
var ye = 32000000,
  Ie = 30000,
  Y = { last: Promise.resolve() };
function Ee(e) {
  if (!iTn())
    return ne(() =>
      Promise.reject(
        Object.assign(Error("Images are not decoded in a claude-code-server session"), { code: q }),
      ),
    );
  if (typeof Bun.Image !== "function")
    return ne(() =>
      Promise.reject(
        Object.assign(Error("This runtime has no Bun.Image"), { code: "ERR_IMAGE_UNAVAILABLE" }),
      ),
    );
  let n = new Bun.Image(A8l(e) ?? e),
    r = n.toBuffer.bind(n);
  return (
    (n.toBuffer = async () => {
      let { width: o, height: s } = await n.metadata();
      if (o * s < ye) return r();
      let u = Y.last.then(() => r());
      return (
        (Y.last = Y.last.then(() =>
          ue(
            u.then(
              () => {},
              () => {},
            ),
            Ie,
          ),
        )),
        u
      );
    }),
    n
  );
}
function Fde() {
  return Promise.resolve(Ee);
}
var Be = 85,
  re = 5,
  Pe = 10,
  xe = 1398100;
function yBo(e, n, r) {
  if (e > r.maxWidth) (n = Math.round((n * r.maxWidth) / e)), (e = r.maxWidth);
  if (n > r.maxHeight) (e = Math.round((e * r.maxHeight) / n)), (n = r.maxHeight);
  return r.maxImageTokens === void 0 ? [e, n] : eno(e, n, 1 / 0, r.maxImageTokens);
}
async function lzs(e) {
  let n = await Fde(),
    r = Buffer.from(e.buffer, e.byteOffset, e.byteLength),
    o = await n(r).metadata(),
    [s, u] = eno(o.width, o.height),
    m = s !== o.width || u !== o.height,
    f = Be + re,
    g;
  do {
    f -= re;
    let y = n(r);
    if (m) y = y.resize(s, u, { fit: "fill" });
    g = await y.jpeg({ quality: f }).toBuffer();
  } while (g.length * 4 > xe * 3 && f > Pe);
  return { jpeg: g, w: s, h: u };
}
var Se = 2,
  se = 3,
  Me = 4,
  Re = 5,
  Te = 8,
  ze = 9,
  V = 10,
  J = 11,
  Ae = "tengu_parsed_eagle",
  fe = new Set(["png", "jpeg", "gif", "webp"]);
function ce(e) {
  switch (e) {
    case "jpeg":
    case "jpg":
      return "jpeg";
    case "webp":
      return "webp";
    default:
      return "png";
  }
}
class r3 extends Error {
  constructor(e) {
    super(e);
    this.name = "ImageResizeError";
  }
}
function le(e) {
  if (rVs(e) === 4)
    return {
      reason: "it is a CMYK JPEG, which Claude Code cannot decode",
      advice: "Re-save it as an RGB PNG or JPEG and try again.",
    };
  if (gQn(e))
    return {
      reason: "it is an animated WebP whose first frame Claude Code cannot decode",
      advice: "Save its first frame as a PNG or JPEG and try again.",
    };
  return {
    reason:
      "its pixels could not be decoded (the file may be damaged, or use an encoding Claude Code cannot read)",
    advice: "Re-save it as a PNG or JPEG and try again.",
  };
}
function j0t(e) {
  switch (b(e)) {
    case "ERR_IMAGE_DECODE_FAILED":
      return V;
    case q:
      return J;
    case "ERR_IMAGE_UNKNOWN_FORMAT":
      return Se;
    case "ERR_IMAGE_TOO_MANY_PIXELS":
      return Me;
    case "ERR_IMAGE_FORMAT_UNSUPPORTED":
      return ze;
    case "EACCES":
    case "EPERM":
      return Te;
    case "ENOMEM":
      return Re;
    default:
      return se;
  }
}
function W0t(e) {
  return e === se;
}
function de(e) {
  if (!(e instanceof Error)) return { error_name: p(typeof e), error_code: w("") };
  return {
    error_name: zH(e.name !== "Error" ? e.name : e.constructor?.name) ?? w("Error"),
    error_code: Zo(e) ?? w(""),
  };
}
function ge(e) {
  let n = Bw(e);
  return {
    ...(n === "image/jpeg" && { jpeg_components: rVs(e) }),
    ...(n === "image/webp" && { webp_animated: gQn(e) }),
  };
}
function pe(e) {
  let n = 5381;
  for (let r = 0; r < e.length; r++) n = ((n << 5) + n + e.charCodeAt(r)) | 0;
  return n >>> 0;
}
function L(e) {
  return {
    rejectMaxWidth: e.rejectMaxWidth ?? e.maxWidth,
    rejectMaxHeight: e.rejectMaxHeight ?? e.maxHeight,
  };
}
var X = 8000;
async function ie(e, n, r) {
  return (
    _jo(n) &&
    _jo(
      await e(r)
        .resize(256, 256, { fit: "inside", withoutEnlargement: !0 })
        .png({ palette: !0 })
        .toBuffer(),
    )
  );
}
async function p7t(e, n, r, o, { timings: s, directWebpMaxBytes: u, byteBudget: m } = {}) {
  if (e.length === 0) throw new r3("Image file is empty (0 bytes)");
  try {
    let f = await Fde(),
      g = await f(e).metadata(),
      y = g.format ?? r,
      I = y === "jpg" ? "jpeg" : y,
      h = e,
      P = n;
    if (!fe.has(I)) {
      let { width: R, height: M } = g,
        z = R === void 0 || M === void 0 ? void 0 : yBo(R, M, o),
        T = z !== void 0 && z[0] === R && z[1] === M ? (await oe(() => f(e), u)).webp : void 0;
      (h = T ?? (await f(e).png().toBuffer())),
        (P = h.length),
        (g = await f(h).metadata()),
        (I = T ? "webp" : "png");
    }
    if (!g.width || !g.height) {
      let R = Tx(h),
        { rejectMaxWidth: M, rejectMaxHeight: z } = L(o);
      if (R === void 0 || R.width > M || R.height > z)
        throw new r3(
          `Unable to resize image \u2014 could not verify image dimensions are within the ${M}x${z}px API limit.`,
        );
      if (P > o.targetRawSize)
        return (
          l("tengu_image_resize", {
            over_byte_limit: !0,
            over_dimension_limit: !1,
            resized_for_tokens: !1,
            original_size_bytes: P,
          }),
          { buffer: await f(h).jpeg({ quality: 80 }).toBuffer(), mediaType: "jpeg" }
        );
      return { buffer: h, mediaType: I };
    }
    let _ = g.width,
      E = g.height,
      [B, x] = yBo(_, E, o),
      A = B !== _ || x !== E;
    if (P <= o.targetRawSize && !A)
      return {
        buffer: h,
        mediaType: I,
        dimensions: { originalWidth: _, originalHeight: E, displayWidth: B, displayHeight: x },
      };
    let C = I === "png",
      D = C && m !== void 0 && m < o.targetRawSize ? m : void 0,
      F = D ?? o.targetRawSize;
    if (
      (l("tengu_image_resize", {
        over_byte_limit: P > o.targetRawSize,
        over_dimension_limit: _ > o.maxWidth || E > o.maxHeight,
        resized_for_tokens: A && B < o.maxWidth && x < o.maxHeight,
        original_size_bytes: P,
        original_width: _,
        original_height: E,
        target_width: B,
        target_height: x,
        max_width: o.maxWidth,
        max_height: o.maxHeight,
        max_image_tokens: o.maxImageTokens,
      }),
      !A && P > o.targetRawSize)
    ) {
      let R = { originalWidth: _, originalHeight: E, displayWidth: B, displayHeight: x },
        M = D === void 0 ? void 0 : await f(h).png().toBuffer(),
        z = M === void 0 || (M.length > F && (M.length <= o.targetRawSize || (await ie(f, h, M))));
      if (C && z) {
        let T = await ae(() => f(h).png({ compressionLevel: 9, palette: !0 }).toBuffer(), s);
        if (T.length <= F) return { buffer: T, mediaType: "png", dimensions: R };
      }
      if (M !== void 0) return { buffer: M, mediaType: "png", dimensions: R };
      for (let T of [80, 60, 40, 20]) {
        let O = await f(h).jpeg({ quality: T }).toBuffer();
        if (O.length <= o.targetRawSize) return { buffer: O, mediaType: "jpeg", dimensions: R };
      }
    }
    t(`Resizing to ${B}x${x}`);
    let G =
        A && u !== void 0 && _ <= L(o).rejectMaxWidth && E <= L(o).rejectMaxHeight && Sda(h)
          ? "png"
          : ce(I),
      N = f(h).resize(B, x, { fit: "inside", withoutEnlargement: !0 });
    if (G !== I) N = N.png();
    let H =
        G === "png"
          ? await oe(() => f(h).resize(B, x, { fit: "inside", withoutEnlargement: !0 }), u)
          : {},
      U = H.webp ?? (await N.toBuffer()),
      ee = {
        buffer: U,
        mediaType: H.webp ? "webp" : G,
        dimensions: { originalWidth: _, originalHeight: E, displayWidth: B, displayHeight: x },
        losslessWebp: H.lossless,
      };
    if (U.length > o.targetRawSize) {
      if (C && (D === void 0 || (await ie(f, h, U)))) {
        let T = await ae(
          () =>
            f(h)
              .resize(B, x, { fit: "inside", withoutEnlargement: !0 })
              .png({ compressionLevel: 9, palette: !0 })
              .toBuffer(),
          s,
        );
        if (T.length <= F)
          return {
            buffer: T,
            mediaType: "png",
            dimensions: { originalWidth: _, originalHeight: E, displayWidth: B, displayHeight: x },
          };
      }
      if (D !== void 0) return ee;
      for (let T of [80, 60, 40, 20]) {
        let O = await f(h)
          .resize(B, x, { fit: "inside", withoutEnlargement: !0 })
          .jpeg({ quality: T })
          .toBuffer();
        if (O.length <= o.targetRawSize)
          return {
            buffer: O,
            mediaType: "jpeg",
            dimensions: { originalWidth: _, originalHeight: E, displayWidth: B, displayHeight: x },
          };
      }
      let R = Math.min(B, 1000),
        M = Math.round((x * R) / Math.max(B, 1));
      t("Still too large, compressing with JPEG");
      let z = await f(h)
        .resize(R, M, { fit: "inside", withoutEnlargement: !0 })
        .jpeg({ quality: 20 })
        .toBuffer();
      return (
        t(`JPEG compressed buffer size: ${z.length}`),
        {
          buffer: z,
          mediaType: "jpeg",
          dimensions: { originalWidth: _, originalHeight: E, displayWidth: R, displayHeight: M },
        }
      );
    }
    return ee;
  } catch (f) {
    if (f instanceof r3) throw f;
    let g = j0t(f),
      y = d(f);
    if (W0t(g)) i(f);
    else t(`Image resize failed: ${y}`, { level: "error" });
    l("tengu_image_resize_failed", {
      original_size_bytes: n,
      error_type: g,
      error_message_hash: pe(y),
      ...de(f),
      ...ge(e),
    });
    let h = vHe(e).slice(6),
      P = Math.ceil((n * 4) / 3),
      _ = Tx(e);
    if (_ === void 0)
      throw new r3(
        "Unable to resize image \u2014 image processing is unavailable and dimensions could not be read from the file header. " +
          "Please convert the image to PNG, JPEG, GIF, or WebP.",
      );
    let { rejectMaxWidth: E, rejectMaxHeight: B } =
        g === J && Ls() ? { rejectMaxWidth: X, rejectMaxHeight: X } : L(o),
      x = _.width > E || _.height > B;
    if (P <= o.maxBase64Size && !x)
      return (
        l("tengu_image_resize_fallback", {
          original_size_bytes: n,
          base64_size_bytes: P,
          error_type: g,
        }),
        { buffer: e, mediaType: h }
      );
    if (g === J)
      throw new r3(
        x
          ? `Unable to send image \u2014 at ${_.width}x${_.height}px it is over the ${E}x${B}px limit, and this session cannot shrink images. Resize it to fit within ${E}x${B}px and try again.`
          : `Unable to send image \u2014 it is ${wn(P)} in base64, over the API's ${wn(o.maxBase64Size)} limit, and this session cannot shrink images. Make it smaller than ${Math.floor((o.targetRawSize / 1024 / 1024) * 10) / 10}MB and try again.`,
      );
    if (g === V) {
      let { reason: A, advice: C } = le(e),
        D = x
          ? `at ${_.width}x${_.height}px it is over the ${E}x${B}px limit`
          : `it is over the ${wn(o.maxBase64Size)} API limit (${wn(n)} raw, ${wn(P)} base64)`;
      throw new r3(`Unable to resize image \u2014 ${A}, and ${D}, so it cannot be sent. ${C}`);
    }
    throw new r3(
      x
        ? `Unable to resize image \u2014 dimensions exceed the ${E}x${B}px limit and image processing failed. Please resize the image to reduce its pixel dimensions.`
        : `Unable to resize image (${wn(n)} raw, ${wn(P)} base64). The image exceeds the ${wn(o.maxBase64Size)} API limit and compression failed. Please resize the image manually or use a smaller image.`,
    );
  }
}
async function ae(e, n) {
  let r = performance.now();
  try {
    return await e();
  } finally {
    if (n !== void 0) n.pngPaletteMs += performance.now() - r;
  }
}
async function gsa(e, n, r) {
  let o = await Fde(),
    s = (I) => o(e).jpeg({ quality: I }).toBuffer(),
    u = e,
    m = 90;
  if (!/jpe?g/i.test(r)) {
    let I = await s(90);
    if (I.length < u.length) u = I;
    if (I.length <= n) return I;
    m = 89;
  }
  let g = 1,
    y;
  for (let I = 0; I < 5; I++) {
    let h = Math.floor((g + m) / 2),
      P = await s(h);
    if (P.length < u.length) u = P;
    if (P.length <= n) (y = P), (g = h + 1);
    else m = h - 1;
    if (g > m) break;
  }
  return y ?? u;
}
async function UP({ data: e, mediaType: n, limits: r, timings: o, allowWebp: s = !0, from: u }) {
  let m = Buffer.isBuffer(e) ? e : Buffer.from(e, "base64");
  if (K()) {
    let _ = Tx(m),
      E = _ ? Math.max(_.width, _.height) : 0;
    l("tengu_image_input", {
      over_byte_budget: m.length > lne,
      over_byte_limit: m.length > UT.targetRawSize,
      over_many_images_side_limit: E > eZt,
      over_side_limit: E > X,
      from: me(u),
    });
  }
  let f = s && r.allowWebp !== !1,
    g = n?.includes("/") ? n.split("/")[1] || "png" : n || "png",
    y,
    I = performance.now();
  try {
    y = await p7t(m, m.length, g, r, {
      timings: o,
      directWebpMaxBytes: f ? _Bo(lne) : void 0,
      byteBudget: lne,
    });
  } catch (_) {
    if (_ instanceof r3) return j(_.message, "resize_error");
    throw _;
  } finally {
    if (o !== void 0) o.resizeMs = performance.now() - I;
  }
  let h = y.buffer;
  if (h.length > lne) {
    let _ = performance.now();
    try {
      h = await gsa(y.buffer, lne, y.mediaType);
    } catch (E) {
      t(`Image byte-budget compression failed: ${d(E)}`, { level: "error" });
    }
    if (o !== void 0) o.byteBudgetMs = performance.now() - _;
    if (y.mediaType === "png" && h.length > r.targetRawSize)
      return j(
        `it is over the ${Math.floor((r.targetRawSize / 1024 / 1024) * 10) / 10}MB limit and compression failed. Resize it or use a smaller image.`,
        "resize_error",
      );
  }
  return (
    (h = await ysa(m, y.buffer, h, lne, f, y.losslessWebp)),
    {
      block: {
        type: "image",
        source: { type: "base64", media_type: vHe(h), data: h.toString("base64") },
      },
      dimensions: y.dimensions,
    }
  );
}
function Q() {
  if (K()) return "off";
  let e = Ls() ? S(Ae, "off") : "off";
  return e === "lossless" || e === "all" ? e : "off";
}
function _Bo(e) {
  return Q() === "off" ? void 0 : e;
}
async function W(e) {
  try {
    return await e();
  } catch (n) {
    if (W0t(j0t(n))) i(n);
    else t(`WebP step: an encode failed: ${d(n)}`, { level: "error" });
    return;
  }
}
function Z(e, n) {
  return W(async () => {
    let r = await (await e()).webp(n).toBuffer();
    if (n.lossless && !Sda(r))
      throw Error("a lossless WebP encode wrote a file that is not lossless");
    return r;
  });
}
async function he(e) {
  let n = await Z(e, { lossless: !0 });
  if (n === void 0 || !T8l(n)) return n;
  let r = await e(),
    o = r === (await e()) ? void 0 : { compressionLevel: 0 },
    s = await Fde(),
    [u, m] = await Promise.all([W(() => r.png(o).toBuffer()), W(() => s(n).png(o).toBuffer())]);
  if (u === void 0 || m === void 0) return;
  return m.equals(u) ? n : "not_exact";
}
async function De(e, n, r, o) {
  if (n.length <= r / 2) return { result: "lossless", webp: n };
  if (o !== "all") return { result: "too_large" };
  let s = await Z(e, { lossless: !1, quality: 90 });
  if (s === void 0) return { result: "failed" };
  if (s.length > r) return { result: "too_large" };
  let u = await W(() => e().jpeg({ quality: 90 }).toBuffer());
  if (u === void 0) return { result: "failed" };
  if (u.length > r) return { result: "no_yardstick" };
  if (s.length >= u.length) return { result: "not_smaller" };
  return n.length <= s.length ? { result: "lossless", webp: n } : { result: "lossy", webp: s };
}
async function oe(e, n) {
  let r = Q();
  if (n === void 0 || r === "off") return {};
  let o = performance.now(),
    s = await he(e),
    { result: u, webp: m } =
      s === void 0
        ? { result: "failed", webp: void 0 }
        : s === "not_exact"
          ? { result: s, webp: void 0 }
          : await De(e, s, n, r);
  if (
    (l("tengu_image_webp_direct", {
      mode: p(r),
      result: p(u),
      ...(m !== void 0 && { sent_size_bytes: m.length }),
      encode_ms: Math.round(performance.now() - o),
    }),
    m === void 0)
  )
    return { lossless: s };
  return (c("input_image_webp"), { webp: m });
}
async function ysa(e, n, r, o, s, u) {
  let m = Q(),
    f = vHe(n),
    g = f === "image/webp" && vHe(e) !== "image/webp",
    y = n.length > o,
    I = s && f === "image/png" && (y ? m === "all" : m !== "off") && !E8l(n),
    h = performance.now(),
    P = async () => (await Fde())(n),
    _ = !I ? void 0 : y ? await Z(P, { lossless: !1, quality: 90 }) : (u ?? (await he(P))),
    E = _ === "not_exact" ? void 0 : _,
    B = E !== void 0 && E.length < r.length ? E : r,
    x = _ === "not_exact" ? _ : E === void 0 ? "failed" : "not_smaller";
  if (B === E) c("input_image_webp");
  else if (I) a("input_image_webp", x === "failed" ? "encode_failed" : x);
  return (
    l("tengu_image_output", {
      mode: p(m),
      webp_try: p(g ? "direct" : !I ? "none" : y ? "lossy" : "lossless"),
      ...(!g && {
        resized_format: p(f),
        resized_size_bytes: n.length,
        without_webp_size_bytes: r.length,
      }),
      sent_format: p(vHe(B)),
      sent_size_bytes: B.length,
      ...(I && {
        webp_result: p(B === E ? "sent" : x),
        webp_encode_ms: Math.round(performance.now() - h),
      }),
    }),
    B
  );
}
var _e = new WeakSet();
async function SBo(e, n, { timings: r } = {}) {
  let o = Bw(e);
  if (o === null) return null;
  try {
    let { block: s } = await UP({ data: e, mediaType: o, limits: n, timings: r, from: "file" });
    if (s.type !== "image") return null;
    return (_e.add(s), s);
  } catch {
    return null;
  }
}
var _sa = lne,
  be = new WeakSet();
function k4l(e, n, r, o) {
  if (e.length === n.length) return "copy_is_original";
  let s = Tx(e),
    u = rVs(e),
    m = Tx(n);
  if (Bw(e) !== "image/jpeg") return "copy_unusable";
  if ((o !== void 0 && o !== e.length) || e.at(-2) !== 255 || e.at(-1) !== 217)
    return "copy_cut_short";
  if (
    e.length > _sa ||
    !xWr(e) ||
    (u !== 1 && u !== 3) ||
    s === void 0 ||
    s.width > Math.min(r.maxWidth, eZt) ||
    s.height > Math.min(r.maxHeight, eZt) ||
    (r.maxImageTokens !== void 0 && wke(s.width, s.height) > r.maxImageTokens) ||
    m === void 0
  )
    return "copy_unusable";
  let f = yBo(m.width, m.height, r);
  if (
    Math.max(s.width, s.height) < Math.max(...f) - Iqr ||
    Math.min(s.width, s.height) < Math.min(...f) - Iqr
  )
    return "copy_too_small";
  let g = {
    type: "image",
    source: { type: "base64", media_type: "image/jpeg", data: e.toString("base64") },
  };
  return (be.add(g), g);
}
async function G0t(e, n) {
  if (be.has(e)) return (c("bridge_attachment_model_copy_not_resized"), { block: e });
  if (!k(e.source))
    return e.source == null
      ? j("image block has no source object", "no_source")
      : j("image block source must be an object", "malformed_source");
  if (e.source.type !== "base64") return { block: e };
  let r = e.source.media_type;
  if (r != null && typeof r !== "string")
    return j("base64 image media_type must be a string", "malformed_source");
  let o = typeof r === "string" ? r : void 0,
    s = e.source.data,
    u;
  try {
    u = Buffer.isBuffer(s) ? s : Buffer.from(s, "base64");
  } catch (m) {
    return j(d(m), "malformed_source");
  }
  return UP({ data: u, mediaType: o, limits: n, from: _e.has(e) ? "built_block" : "block" });
}
function j(e, n) {
  return (
    l("tengu_image_resize_degraded", { reason: p(n) }),
    { block: { type: "text", text: `[Image could not be processed: ${e}]` } }
  );
}
async function dzs(e, n, r) {
  let o = r?.split("/")[1] || "jpeg",
    s = o === "jpg" ? "jpeg" : o;
  try {
    let u = await Fde(),
      m = await u(e).metadata(),
      f = m.format || s,
      g = e.length,
      y = e;
    if (!fe.has(f === "jpg" ? "jpeg" : f))
      (y = await u(e).png().toBuffer()), (m = await u(y).metadata()), (f = "png");
    let I = { imageBuffer: y, metadata: m, format: f, maxBytes: n, originalSize: g };
    if (y.length <= n) return v(y, f, g);
    let h = await je(I, u);
    if (h) return h;
    if (f === "png") {
      let _ = await Oe(I, u);
      if (_) return _;
    }
    let P = await ke(I, 50, u);
    if (P) return P;
    return await ve(I, u);
  } catch (u) {
    let m = j0t(u),
      f = d(u);
    if (W0t(m)) i(u);
    else t(`Image compression failed: ${f}`, { level: "error" });
    if (
      (l("tengu_image_compress_failed", {
        original_size_bytes: e.length,
        max_bytes: n,
        error_type: m,
        error_message_hash: pe(f),
        ...de(u),
        ...ge(e),
      }),
      e.length <= n)
    ) {
      let g = vHe(e);
      return { base64: e.toString("base64"), mediaType: g, originalSize: e.length };
    }
    if (m === V) {
      let { reason: g, advice: y } = le(e);
      throw new r3(
        `Unable to compress image (${wn(e.length)}) to fit within ${wn(n)} \u2014 ${g}. ${y}`,
      );
    }
    throw new r3(
      `Unable to compress image (${wn(e.length)}) to fit within ${wn(n)}. Please use a smaller image.`,
    );
  }
}
async function v4l(e, n, r) {
  let o = Math.floor(n / 0.125),
    s = Math.floor(o * 0.75);
  return dzs(e, s, r);
}
async function E4l(e, n) {
  if (e.source.type !== "base64") return e;
  let r = Buffer.from(e.source.data, "base64");
  if (r.length <= n) return e;
  let o = await dzs(r, n);
  return { type: "image", source: { type: "base64", media_type: o.mediaType, data: o.base64 } };
}
function v(e, n, r) {
  let o = n === "jpg" ? "jpeg" : n;
  return { base64: e.toString("base64"), mediaType: `image/${o}`, originalSize: r };
}
async function je(e, n) {
  let r = [1, 0.75, 0.5, 0.25];
  for (let o of r) {
    let s = Math.round((e.metadata.width || 2000) * o),
      u = Math.round((e.metadata.height || 2000) * o),
      m = n(e.imageBuffer).resize(s, u, { fit: "inside", withoutEnlargement: !0 }),
      f = ce(e.format);
    m = Ce(m, f);
    let g = await m.toBuffer();
    if (g.length <= e.maxBytes) return v(g, f, e.originalSize);
  }
  return null;
}
function Ce(e, n) {
  switch (n) {
    case "png":
      return e.png({ compressionLevel: 9, palette: !0 });
    case "jpeg":
      return e.jpeg({ quality: 80 });
    case "webp":
      return e.webp({ quality: 80 });
  }
}
async function Oe(e, n) {
  let r = await n(e.imageBuffer)
    .resize(800, 800, { fit: "inside", withoutEnlargement: !0 })
    .png({ compressionLevel: 9, palette: !0, colors: 64 })
    .toBuffer();
  if (r.length <= e.maxBytes) return v(r, "png", e.originalSize);
  return null;
}
async function ke(e, n, r) {
  let o = await r(e.imageBuffer)
    .resize(600, 600, { fit: "inside", withoutEnlargement: !0 })
    .jpeg({ quality: n })
    .toBuffer();
  if (o.length <= e.maxBytes) return v(o, "jpeg", e.originalSize);
  return null;
}
async function ve(e, n) {
  let r = await n(e.imageBuffer)
    .resize(400, 400, { fit: "inside", withoutEnlargement: !0 })
    .jpeg({ quality: 20 })
    .toBuffer();
  return v(r, "jpeg", e.originalSize);
}
function $de(e, n) {
  let { originalWidth: r, originalHeight: o, displayWidth: s, displayHeight: u } = e;
  if (!r || !o || !s || !u || s <= 0 || u <= 0) {
    if (n) return `${ySt}${n}]`;
    return null;
  }
  let m = r !== s || o !== u;
  if (!m && !n) return null;
  let f = [];
  if (n) f.push(`source: ${n}`);
  if (m) {
    let g = r / s;
    f.push(
      `original ${r}x${o}, displayed at ${s}x${u}. Multiply coordinates by ${g.toFixed(2)} to map to original image.`,
    );
  }
  return `${aTn}${f.join(", ")}]`;
}
export {
  iTn,
  Fde,
  yBo,
  lzs,
  r3,
  j0t,
  W0t,
  p7t,
  gsa,
  UP,
  _Bo,
  ysa,
  SBo,
  _sa,
  k4l,
  G0t,
  dzs,
  v4l,
  E4l,
  $de,
};
