// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ke, K, We, pc } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, b, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qo, hl, Vv } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Jf, vg } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Blt, vti, RDn, Mv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { t, Ao, Hi, Xi, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { El, Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { iut, _Ue, KZ } from "/$bunfs/root/chunk-fec5znh0.js";
import { Dt, Oui } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Zw, IAt } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Tn, $D } from "/$bunfs/root/chunk-2an4mg8z.js";
import { V9o } from "/$bunfs/root/chunk-c0s22hs4.js";
import { iE } from "/$bunfs/root/chunk-qg8922hf.js";
import { $A, Oke, cm } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { b8l } from "/$bunfs/root/chunk-y7e82nq1.js";
import { Tpn } from "/$bunfs/root/chunk-ckc2m15q.js";
import { bcl, kcl } from "/$bunfs/root/chunk-1341jq0w.js";
import { pPo } from "/$bunfs/root/chunk-dsq13ze4.js";
import { rGe } from "/$bunfs/root/chunk-4bf375b1.js";
import { fxe } from "/$bunfs/root/chunk-1t400mez.js";
import { Hl, $Ne } from "/$bunfs/root/chunk-va8axssx.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
import { mX } from "/$bunfs/root/chunk-7j8074g4.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { stat as J } from "fs/promises";
import { basename as Y, isAbsolute as Te, join as Pe } from "path";
var _e = "bot_protected_tengu_woolly_fountain";
function gSs(e, n) {
  if (!Oui(e) || !X(_e, { safe: !0 })) return;
  let r = `Nothing was sent: "${vg(e)}" has ".." after a folder name.`;
  return n !== void 0 && vg(n) === n && !Oui(n)
    ? `${r} Send this path instead: "${n}".`
    : `${r} Send the full path, with no "..".`;
}
var ye = [
    "image_dimensions_too_large",
    "image_processing_failed",
    "unsupported_file_format",
    "image_format_mismatch",
    "image_too_large",
    "file_too_large",
    "file_limit_exceeded",
    "upload_busy",
    "upload_timeout",
  ],
  p4e = 8000;
function we(e) {
  return ye.some((n) => n === e);
}
function MVt(e) {
  return we(e) ? e : void 0;
}
function ee(e) {
  switch (e) {
    case "image_dimensions_too_large":
      return {
        cause: `the image is more than ${p4e} pixels wide or tall`,
        remedy: `send a copy scaled to at most ${p4e} pixels on its longer side, or send it in a non-image format such as a .zip`,
      };
    case "image_processing_failed":
      return {
        cause:
          "the server could not process this image (it may be damaged, truncated, not an image format it can decode, or took too long to convert)",
        remedy: "re-export it as PNG or JPEG, or send it inside a .zip",
      };
    case "unsupported_file_format":
      return {
        cause:
          "the file's contents are an image format the server does not accept, whatever its extension says (it accepts PNG, JPEG, GIF and WebP)",
        remedy: "convert it to one of those or send it inside a .zip",
      };
    case "image_format_mismatch":
      return {
        cause:
          "the image's contents do not match its file extension (for example JPEG data in a .png file)",
        remedy: "rename or re-export it so the two agree",
      };
    case "image_too_large":
      return {
        cause: "images have a lower size limit than other files",
        remedy: "reduce this image's file size, or send it in a non-image format such as a .zip",
      };
    case "file_too_large":
      return {
        cause: "the file is larger than the server's upload size limit",
        remedy: "send a smaller or compressed copy",
      };
    case "file_limit_exceeded":
      return {
        cause:
          "this account has uploaded as many files as it is allowed for now (a count of files, not a size)",
        remedy:
          "sending again, even a smaller file, will fail the same way until the allowance resets, so tell the user instead of retrying",
        stop: !0,
      };
    case "upload_busy":
      return {
        cause: "the server is busy with other large uploads",
        remedy: "try again shortly",
        passes: !0,
      };
    case "upload_timeout":
      return { cause: "the server timed out receiving the file", remedy: "try again", passes: !0 };
  }
}
var j = /^upload failed: server returned (\d+)$/,
  Ee = {
    cause:
      "this session's cloud environment is not signed in to send files, most likely because its sign-in has expired",
    remedy: `an expired sign-in is renewed once this turn has ended and the environment has then run no tool call or ${is} watch for about five minutes, so do not send again or run sleep now; tell the user to wait at least five minutes without sending anything else in this chat, and then to ask for the file again. If a send after such a wait fails like this too, tell the user instead that sending files may not work in this chat for now`,
    stop: !0,
  };
function te(e, n) {
  return MVt(n) === void 0 && j.exec(e)?.[1] === "401" && We();
}
var ne =
    /^upload failed: (?:network error \(|the connection closed before the server answered$|the server did not answer within \d|the transfer stalled \()/,
  oe = /\bInvalid URL\b|certificate/i,
  Ae = new Set([429, 500, 502, 503, 504, 507, 520, 521, 522, 523, 524, 529]);
function V(e, n, r = !1) {
  let i = MVt(n),
    d = i !== void 0 ? ee(i) : te(e, n) ? Ee : void 0;
  if (d === void 0) return e;
  let { cause: l, remedy: h, stop: R } = d,
    v = [...(j.test(e) ? [l] : []), ...(r && !R ? [] : [h])];
  return v.length === 0 ? e : `${e} \u2014 ${v.join("; ")}`;
}
var bhr = 31457280;
function wPi(e) {
  let n = e / 1048576;
  return `${Number.isInteger(n) ? n : n.toFixed(1)} MiB`;
}
var be = new Set([502, 503, 504, 507, 520, 524]);
function ySs(e, n) {
  if (MVt(n) !== void 0) return !1;
  return be.has(Number(j.exec(e)?.[1])) || (ne.test(e) && !oe.test(e));
}
var Re = /^(?:the file|[\d.]+ MiB) exceeds the (?:[\d.]+ MiB )?upload limit/;
function gcl(e, n) {
  return n === "image_dimensions_too_large" || Re.test(e ?? "");
}
function bPi(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e > 0;
}
function ve(e) {
  return (
    bPi(e.upload_suspected_limit_bytes) && e.size > bhr && ySs(e.upload_error, e.upload_error_code)
  );
}
var Q = "upload aborted";
function khr(e) {
  if (e.upload_error === Q)
    return `${Q} \u2014 the turn was stopped before the upload finished, which says nothing about the file or the network. Send the file again if the user still wants it`;
  return ve(e)
    ? `${e.upload_error} \u2014 the cause is unknown and may pass. If the same file fails like this again, it may be over the upload limit that applies to this session, which was not named and is never under ${wPi(bhr)}`
    : V(e.upload_error, e.upload_error_code);
}
function Se(e, n) {
  let r = MVt(n);
  if (r !== void 0) return ee(r).passes === !0;
  return Ae.has(Number(j.exec(e)?.[1])) || (ne.test(e) && !oe.test(e));
}
function WGn(e) {
  let n = e.filter((l) => Se(l.upload_error, l.upload_error_code));
  if (n.length === 0 || e.some((l) => te(l.upload_error, l.upload_error_code))) return "";
  let r = P(n.length, "failure"),
    i = `also tell the user they can ask you to send ${P(n.length, "it", "them")} again in a few minutes.`;
  if (n.length === e.length) return ` The ${r} may be temporary, so ${i}`;
  return ` For ${new Intl.ListFormat("en", { type: "conjunction" }).format(n.map((l) => l.path))}, whose ${r} may be temporary, ${i}`;
}
function kPi() {
  return S("tengu_ticklish_coral", !0);
}
var ae = 3,
  Ce = 32,
  Ie = 131072,
  Oe = 300,
  $e = 10485760,
  vhr = f(() =>
    u({
      path: o(),
      size: T(),
      isImage: M(),
      file_uuid: o().optional(),
      content_sha256: o()
        .regex(gh)
        .optional()
        .catch(void 0),
      media_type: o().optional(),
      pathValidated: M().optional(),
      upload_error: o().optional(),
      upload_error_code: o().optional(),
      upload_suspected_limit_bytes: T().optional(),
      scaled: u({ width: T(), height: T(), original_width: T(), original_height: T() }).optional(),
      thumbnail: u({ width: T(), height: T() }).optional(),
      image_width: T().optional(),
      image_height: T().optional(),
    }),
  );
function Vpt(e) {
  if (s.CLAUDE_CODE_ATTACHMENTS_BY_PATH) return "none";
  if (e.replBridgeEnabled) return "repl";
  if (s.CLAUDE_CODE_BRIEF_UPLOAD) return "env_brief_upload";
  if (s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE) return "env_ccr";
  if (s.CLAUDE_CODE_REMOTE) return "env_byoc";
  if (iE() !== null && pc())
    return S("tengu_async_goblet", !0) ? "sdk_hosted" : "sdk_hosted_disabled";
  return "none";
}
function Ehr(e) {
  return e === "sdk_hosted" && Ru();
}
function vPi(e) {
  return (
    e.pathValidated === !0 &&
    e.file_uuid !== void 0 &&
    (e.media_type === "image/png" || e.media_type === "image/jpeg") &&
    e.media_type !== rGe(e.path)
  );
}
function Ne(e) {
  return {
    path: e.file_name,
    size: e.size,
    isImage: e.is_image,
    file_uuid: e.file_uuid,
    media_type: e.media_type ?? rGe(e.file_name),
    pathValidated: !1,
  };
}
function de(e) {
  return typeof e !== "string";
}
async function Ue(e, n, r) {
  let i = await _Ue(n);
  if (i) return i;
  if (!Te(e)) {
    let [d, ...l] = e.split(/[\\/]+/);
    if (d === Y(r) && l.length > 0) {
      let h = Pe(r, ...l);
      try {
        if ((await J(h)).isFile()) return l.join("/");
      } catch {}
    }
  }
  return await iut(n);
}
function EPi(e) {
  let n = vg(e);
  if (/^[a-z][a-z0-9+.-]+:\/\//i.test(e))
    return {
      result: !1,
      message: `Attachment "${n}" looks like a URL, not a local file path. This tool can only send files that exist on the local filesystem \u2014 download or write the content to a local file first, then pass that path.`,
      errorCode: 1,
    };
  let r = Dt(e);
  if (Qo(r))
    return {
      result: !1,
      message: `Attachment "${n}" is a UNC network path, which is not supported.`,
      errorCode: 1,
    };
  if (Vv(r))
    return {
      result: !1,
      message: `Attachment "${n}" is under /net, /Network, /.vol, /.file, /.nofollow or /.resolve, which could trigger a network mount, so it is not supported. Copy the file to an ordinary local path and pass that path instead.`,
      errorCode: 1,
    };
  let i = Blt({ spellings: [r], unresolved: !1 });
  if (i !== void 0)
    return {
      result: !1,
      message: `Attachment "${n}" is ${i === "links" ? vti : "a device or process file, which this tool does not send"}.`,
      errorCode: 1,
    };
  let d = gSs(e, r);
  if (d !== void 0) return { result: !1, message: d, errorCode: 1 };
  return;
}
var le = "A file path cannot be attached here: this tool cannot read files in this session.";
function vpn(e, n) {
  return G(e, n, void 0);
}
async function ycl(e, n) {
  if (!n.restricted && !Zw(n)) return { verdict: await G(e, n, void 0), judged: void 0 };
  let r = [],
    i = new Map();
  return {
    verdict: await G(e, n, { paths: r, identities: i }),
    judged: { paths: r, identities: i, doorChannel: void 0 },
  };
}
async function G(e, n, r) {
  for (let i of e) {
    if (de(i)) {
      let m = se(i.file_name, i.file_name, "Give a file_name without such characters.");
      if (m !== void 0) return m;
      continue;
    }
    if (K()) return { result: !1, message: le, errorCode: 1 };
    let d = EPi(i);
    if (d !== void 0) return d;
    let l = vg(i),
      h = Dt(i),
      R = se(
        Y(h),
        h,
        "If a file is really named so, copy or rename it to a name without such characters and send that; otherwise correct the path.",
      );
    if (R !== void 0) return R;
    let v = r !== void 0 || n.restricted || Zw(n) ? Xi(h) : void 0;
    if (n.restricted && !cm(h, n, v))
      return {
        result: !1,
        message: `Attachment "${l}" is outside the working directory; --restricted only sends files from inside it.`,
        errorCode: 1,
      };
    if (Oke(h, n, v))
      return {
        result: !1,
        message: `Attachment "${l}" is outside the working directories; reads outside them are blocked (${IAt(n)}).`,
        errorCode: 1,
      };
    try {
      if (!(await J(h)).isFile())
        return { result: !1, message: `Attachment "${l}" is not a regular file.`, errorCode: 1 };
    } catch (m) {
      let w = b(m);
      if (w === "ENOENT") {
        let N = fe(),
          I = await Ue(i, h, N),
          z = vg(I);
        return {
          result: !1,
          message:
            `Attachment "${l}" does not exist. Current working directory: ${vg(N)}.` +
            (I && z === I ? ` Did you mean "${z}"?` : ""),
          errorCode: 1,
        };
      }
      if (ka(m))
        return { result: !1, message: `Attachment "${l}" is not accessible (${w}).`, errorCode: 1 };
      throw m;
    }
    if (r !== void 0 && v !== void 0) r.paths.push(...v), r.identities.set(h, await KZ(v));
  }
  return { result: !0 };
}
async function Epn(e, n) {
  let r = [],
    i = [];
  for (let _ of e) {
    if (de(_)) {
      r.push(Ne(_));
      continue;
    }
    if (K()) throw new A(le, "attachment path refused in a diskless session");
    let y = Dt(_);
    if (hl(y))
      throw Error(
        `Attachment "${vg(_)}" is a network path (UNC or /net autofs), which is not supported.`,
      );
    let C = await J(y).catch((c) => {
      if (c instanceof Error) c.message = vg(c.message);
      throw c;
    });
    i.push(r.length),
      r.push({
        path: y,
        size: C.size,
        isImage: Tpn.test(y),
        media_type: rGe(y),
        pathValidated: !0,
      });
  }
  let { lane: d } = n,
    l = Xr().projectFilesDoor?.() ?? null,
    h = l !== null && l.channelId === n.projectFilesChannel ? l : null,
    R = d !== "none" && d !== "sdk_hosted_disabled";
  if (i.length === 0 || (h === null && !R)) {
    for (let _ of i) {
      let y = W(L(r, _).path, n.judged?.paths);
      if (typeof y !== "string") r[_] = { ...r[_], upload_error: y.error };
    }
    if ($D())
      for (let _ of i)
        r[_] = {
          ...r[_],
          upload_error:
            l === null
              ? "not delivered: this session is not on a project thread, so it has nowhere to place a file"
              : "not delivered: the project folder is not written in plan mode until the plan is approved",
        };
    return ie(r, n);
  }
  let { uploadBriefAttachment: v, writeAttachmentToProjectFolder: m } = await import(
      "/$bunfs/root/chunk-64kh7ax5.js"
    ),
    w = mX(),
    N = { upload_lane: p(d) },
    I = !S("tengu_playful_panda", !0),
    z = !S("tengu_level_wren", !0),
    F = S("tengu_zany_flask", 2),
    O = Tn() && s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE !== "self_hosted" && S("tengu_deep_plum", !0),
    me = $Ne(ae),
    B = () => {},
    he = new Promise((_) => {
      B = _;
    });
  n.signal?.addEventListener("abort", B, { once: !0 });
  let pe = Hl(Ce, async (_) => {
      let { path: y, size: C } = L(r, _),
        c = W(y, n.judged?.paths);
      if (typeof c !== "string") return { folder: { error: c.error }, chat: void 0 };
      let g = Y(y),
        x = ce(y, n.judged?.identities),
        D,
        k = async () => {
          await Promise.race([(D ??= me.acquire()), he]);
        },
        Z = n.refuseUnsaveableSkills && R && bcl(y) ? (U) => ze(y, U, d) : void 0;
      try {
        let [U, H] = await Promise.allSettled([
          h
            ? m(c, C, h, {
                filename: g,
                identity: x,
                signal: n.signal,
                telemetry: N,
                waitForTurn: k,
                refusalOf: Z,
              })
            : void 0,
          R
            ? v(c, C, {
                lane: d,
                filename: g,
                saysIfReceived: O && /^(image|audio|video)\//.test(rGe(g) ?? ""),
                identity: x,
                signal: n.signal,
                credentials: n.credentials,
                copyLock: w,
                waitForTurn: k,
                refusalOf: Z,
                originalsOnly: n.originalsOnly,
                noPreviewCopies: I,
                noScaledCopies: z,
                maxPosts: F,
              })
            : void 0,
        ]);
        if (U.status === "rejected") throw U.reason;
        if (H.status === "rejected") throw H.reason;
        return { folder: U.value, chat: H.value };
      } finally {
        D?.then((U) => U());
      }
    }),
    q = i.map(pe);
  Promise.allSettled(q).then(() => n.signal?.removeEventListener("abort", B));
  let ge = await Promise.all(q);
  return (
    i.forEach((_, y) => {
      let { folder: C, chat: c } = L(ge, y),
        g = { ...r[_] };
      if (typeof C === "string") g.project_path = C;
      if (c !== void 0 && !("error" in c)) {
        if (((g.file_uuid = c.file_uuid), c.content_sha256 !== void 0 && kPi()))
          g.content_sha256 = c.content_sha256;
        if (c.copy !== void 0) (g.isImage = c.copy.isImage), (g.media_type = c.copy.mediaType);
        if (c.scaled !== void 0) g.scaled = c.scaled;
        if (c.thumbnail !== void 0 && g.media_type?.startsWith("video/")) g.thumbnail = c.thumbnail;
      }
      let x = C !== void 0 && typeof C !== "string",
        D = c !== void 0 && "error" in c;
      if (g.project_path === void 0 && g.file_uuid === void 0) {
        let k = x ? C : D ? c : void 0;
        if (k !== void 0) {
          if (((g.upload_error = k.error), k.errorCode !== void 0))
            g.upload_error_code = k.errorCode;
          if (k.suspectedLimitBytes !== void 0)
            g.upload_suspected_limit_bytes = k.suspectedLimitBytes;
        }
      } else if (x) g.partial_error = `not placed in the project folder (${C.error})`;
      else if (D) g.partial_error = `not sent to the chat viewers (${V(c.error, c.errorCode, !0)})`;
      r[_] = g;
    }),
    ie(r, n)
  );
}
async function ie(e, { judged: n, permissions: r, signal: i }) {
  let d = e.filter((m) => m.isImage && m.pathValidated && m.file_uuid === void 0 && m.size <= $e);
  if (d.length === 0 || r === void 0 || !El()) return e;
  let l = new Map(),
    h = new AbortController(),
    R = i ? AbortSignal.any([i, h.signal]) : h.signal,
    v = Hl(ae, async (m) => {
      try {
        R.throwIfAborted();
        let w = W(m.path, n?.paths),
          N = $A(),
          I = r();
        if (
          typeof w !== "string" ||
          !cm(w, I, void 0, [
            ke(),
            ...[...I.additionalWorkingDirectories.values()]
              .filter((O) => O.source === "cliArg" || O.source === "session")
              .map((O) => O.path),
            ...(N === null ? [] : [N]),
          ])
        )
          return;
        let { openJudged: z } = await import("/$bunfs/root/chunk-64kh7ax5.js"),
          { handle: F } = await z(w, ce(m.path, n?.identities), R);
        try {
          R.throwIfAborted();
          let { bytes: O } = await Mv(F, Ie);
          l.set(m, b8l(O));
        } finally {
          await F.close();
        }
      } catch (w) {
        t(`[brief:attachments] no picture size: ${w}`);
      }
    });
  return (
    await ue(Promise.all(d.map(v)), Oe),
    h.abort(),
    e.map((m) => {
      let w = l.get(m);
      return w === void 0 ? m : { ...m, image_width: w.width, image_height: w.height };
    })
  );
}
function ze(e, n, r) {
  let i = kcl(e, n);
  if (!i) return;
  return (
    a("bridge_attachment_upload", `unsaveable_skill_${i.rule}`, { upload_lane: p(r) }),
    `not sent: claude.ai would refuse to save it as a skill, because ${i.why}. Fix the file and send it again; to send it only as a download, give the file a name that is not SKILL.md and does not end in .skill`
  );
}
function W(e, n) {
  let { resolvedPath: r } = Ao(re(), e),
    i = Hi(e),
    d = Blt({
      spellings: i.spellings,
      unresolved: i.unresolved || (r !== i.landing && r !== i.spellings.at(-1)),
    });
  if (d !== void 0 && (d !== "unresolved" || E() !== "windows"))
    return { error: `not sent: it ${RDn[d]}` };
  if (n === void 0) return r;
  return n.includes(r) ? r : { error: "not sent: it now resolves to what was not approved" };
}
function se(e, n, r) {
  if (!pPo(e)) return;
  return {
    result: !1,
    message: `Cannot send ${fxe(n)}: its name contains a line break, another control character or a character that changes text direction. ${r}`,
    errorCode: 1,
  };
}
function ce(e, n) {
  return n === void 0 || n.has(e) ? n?.get(e) : null;
}
function Thr(e) {
  let n = e.flatMap(({ path: i, scaled: d, project_path: l }) =>
      d === void 0 ? [] : [{ path: Jf(i), scaled: d, inFolder: l !== void 0 }],
    ),
    r = n.length;
  if (r === 0) return;
  return (
    `${r} ${P(r, "image was sent to the chat as a scaled-down copy", "images were sent to the chat as scaled-down copies")}, ${V9o} ${p4e} pixels wide or tall:
` +
    n
      .map(
        ({ path: i, scaled: d, inFolder: l }) =>
          `  ${i}: sent at ${d.width}\xD7${d.height} pixels; the original (${d.original_width}\xD7${d.original_height}) is ${l ? "in the project folder" : "unchanged on disk"}`,
      )
      .join(`
`) +
    `
Tell the user they are seeing ${P(r, "a scaled-down copy", "scaled-down copies")}; ` +
    (n.every((i) => i.inFolder)
      ? `the project folder has ${P(r, "the full-size original", "the full-size originals")}.`
      : `if they need ${P(r, "the full-size original", "a full-size original")}, offer to send it inside a .zip.`)
  );
}
export {
  gSs,
  p4e,
  MVt,
  bhr,
  wPi,
  ySs,
  gcl,
  bPi,
  khr,
  WGn,
  kPi,
  vhr,
  Vpt,
  Ehr,
  vPi,
  EPi,
  vpn,
  ycl,
  Epn,
  Thr,
};
