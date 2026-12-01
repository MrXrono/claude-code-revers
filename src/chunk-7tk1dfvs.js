// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Gp, I_, Wtr, Gtr, Nln, Kmo, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Go, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { PCt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { qXe } from "/$bunfs/root/chunk-km97xqf9.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { HA, Sse, oQn } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Vne, Ux } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Ba, iz, Y3, ht, N4, Ive } from "/$bunfs/root/chunk-jcvt2azr.js";
import { S6 } from "/$bunfs/root/chunk-dp4gr656.js";
import { IGe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ac } from "/$bunfs/root/chunk-c0s22hs4.js";
import {
  wCr,
  cPs,
  uPs,
  ELd,
  x6e,
  Ttt,
  D8,
  cgt,
  QRr,
  Mre,
  gDt,
  UFs,
  C5e,
  HYn,
  mx,
  sRe,
  cf,
  Yme,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { pdd } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { Rso, ow, Yud, Xud, iUt } from "/$bunfs/root/chunk-x38cttzz.js";
import { PK, Du } from "/$bunfs/root/chunk-51v8sggp.js";
import { Ln } from "/$bunfs/root/chunk-xdmk0evh.js";
import { Kde } from "/$bunfs/root/chunk-zj3ykcev.js";
import { bHd } from "/$bunfs/root/chunk-hgve582x.js";
import { wx } from "/$bunfs/root/chunk-g2q6t19a.js";
import { Fso, AJs } from "/$bunfs/root/chunk-qq7bzm8v.js";
import { _Md } from "/$bunfs/root/chunk-t2bn4b7v.js";
import { WT } from "/$bunfs/root/chunk-z6fv0pba.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { OXe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { xp, Eas, XGt, rRt, znr, Tas, vOd, EOd, Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { U, C, No } from "/$bunfs/root/chunk-g9vxew3r.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var Mbo = {};
yo(Mbo, { createTurnEventTail: () => wAi, default: () => Mbo });
import { basename as re, extname as be } from "path";
var se = import.meta.require("/$bunfs/root/chunk-dtmcv3yw.js");
function Ffn(e, n, { hideBefore: r = 0, earlier: o = [], onDisk: h = [], onCut: g } = {}) {
  let f = new Set(),
    T = new Set();
  try {
    let x = ue(n),
      E = new Set(n),
      I = [...o, ...e],
      P = [...cPs(I), ...h, ...fe(I, n, [])];
    for (let F of P) if (x.has(F.file_uuid.toLowerCase())) f.add(F.path);
    let B = new Set(P.map((F) => F.path)),
      A = r > 0 ? [HA(), ...Sse()] : [],
      M = De(I, f),
      L = 0,
      s = 0,
      w = 0,
      O = new Set(),
      k = [];
    for (let [F, u] of e.entries()) {
      let b = r > 0 && !(Date.parse(u.timestamp) >= r);
      if (u.type === "user") {
        let _ = U(No(u.withdrawnFilesBefore), (D) => x.has(D)),
          S = Math.max(
            u.withdrawnResults ?? 0,
            U(No(u.withdrawnResultsBefore), (D) => E.has(D)),
          ),
          v = _ === (u.withdrawnFiles ?? 0) && S === (u.withdrawnResults ?? 0),
          R = u.message?.content;
        if (!Array.isArray(R)) {
          if (!v) k.push([F, { ...u, withdrawnFiles: _, withdrawnResults: S, [PK]: wx(u) }]);
          continue;
        }
        let j = U(R, (D) => ne(D, M, E)),
          N = Q(u.imageFileUuids, x),
          q =
            b &&
            u.isMeta !== !0 &&
            Du(u.origin ?? void 0) &&
            !R.some((D) => D?.type === "tool_result"),
          Y = ee(R, "image", N, !q),
          ie = Q(u.documentFileUuids, x),
          J = ee(Y, "document", ie).map((D) =>
            ne(D, M, E) ? { ...D, content: E.has(D.tool_use_id) ? znr : rRt } : D,
          ),
          z = R.length - Y.length,
          Z = Y.length - J.length;
        if (z === 0 && Z === 0 && j === 0 && v) continue;
        w += j + Z;
        for (let D of R) if (ne(D, M, E) && E.has(D.tool_use_id)) O.add(D.tool_use_id);
        let G = Math.min(
          z,
          U(N, (D) => !D),
        );
        (L += G),
          (s += z - G),
          k.push([
            F,
            {
              ...u,
              message: { ...u.message, content: J.length > 0 ? J : [{ type: "text", text: xp }] },
              withdrawnFiles: _,
              withdrawnResults: S,
              withdrawnImages: (u.withdrawnImages ?? 0) + G,
              hiddenPictures: (u.hiddenPictures ?? 0) + z - G,
              withdrawnDocuments: (u.withdrawnDocuments ?? 0) + Z,
              imageFileUuids: W(u.imageFileUuids, N),
              documentFileUuids: W(u.documentFileUuids, ie),
              imagePasteIds: W(u.imagePasteIds, N, !q),
              [PK]: wx(u),
            },
          ]);
      } else if (u.type !== "attachment") continue;
      else if (u.attachment?.type === "inlined_image_paths") {
        let { attachment: _ } = u;
        if (!Array.isArray(_.paths)) continue;
        let S = Q(_.fileUuids, x),
          v = W(_.paths, S, !b) ?? [];
        if (v.length === _.paths.length) continue;
        k.push([
          F,
          {
            ...Yme(u, { ..._, paths: v, fileUuids: W(_.fileUuids, S), names: W(_.names, S, !b) }),
            [PK]: wx(u),
          },
        ]);
      } else if (u.attachment?.type === "file") {
        let { filename: _ } = u.attachment,
          S = f.has(_),
          v = u.attachment.content?.type === "image";
        if (!(S || (v && b && typeof _ === "string" && !B.has(_) && A.some((R) => Bs(R, _, !1)))))
          continue;
        (L += S && v ? 1 : 0),
          (w += v ? 0 : 1),
          (s += S ? 0 : 1),
          k.push([
            F,
            {
              ...Yme(
                u,
                v
                  ? { type: "critical_system_reminder", content: S ? Eas : XGt }
                  : ae(I, o.length + F, _),
              ),
              [PK]: wx(u),
            },
          ]);
      } else if (
        ((u.attachment?.type === "pdf_reference" ||
          u.attachment?.type === "compact_file_reference" ||
          u.attachment?.type === "edited_text_file") &&
          f.has(u.attachment.filename)) ||
        (u.attachment?.type === "at_mention_reference" &&
          Array.isArray(u.attachment.mentions) &&
          u.attachment.mentions.some((_) => f.has(_)))
      )
        w++,
          k.push([
            F,
            {
              ...Yme(
                u,
                ae(
                  I,
                  o.length + F,
                  u.attachment.type !== "at_mention_reference"
                    ? u.attachment.filename
                    : u.attachment.mentions.length === 1
                      ? u.attachment.mentions[0]
                      : void 0,
                ),
              ),
              [PK]: wx(u),
            },
          ]);
      else if (u.attachment?.type === "message_pdf_reads") {
        let { attachment: _ } = u,
          S = Kde(_) ?? [],
          v = S.filter((R) => !f.has(R.path));
        if (v.length === S.length) continue;
        (w += S.length - v.length), k.push([F, { ...Yme(u, { ..._, reads: v }), [PK]: wx(u) }]);
      } else if (u.attachment?.type === "read_truncation_notice") {
        let { attachment: _ } = u;
        if (!M.has(_.toolUseID) || _.banner === rRt) continue;
        w++, k.push([F, { ...Yme(u, { ..._, banner: rRt }), [PK]: wx(u) }]);
      } else if (u.attachment?.type === "queued_command") {
        let { attachment: _ } = u;
        if (!Array.isArray(_.prompt)) continue;
        let S = Q(_.imageFileUuids, x),
          v = b && _.isMeta !== !0 && Du(_.origin ?? void 0),
          R = ee(_.prompt, "image", S, !v),
          j = _.prompt.length - R.length;
        if (j === 0) continue;
        let N = Math.min(
          j,
          U(S, (q) => !q),
        );
        (L += N),
          (s += j - N),
          k.push([
            F,
            {
              ...Yme(u, {
                ..._,
                prompt: R.length > 0 ? R : xp,
                withdrawnImages: (_.withdrawnImages ?? 0) + N,
                hiddenPictures: (_.hiddenPictures ?? 0) + j - N,
                imageFileUuids: W(_.imageFileUuids, S),
                inlinedImagePaths: W(_.inlinedImagePaths, S, !v),
                inlinedImageNames: W(_.inlinedImageNames, S, !v),
              }),
              [PK]: wx(u),
            },
          ]);
      }
    }
    for (let [F, u] of k) e[F] = u;
    if (k.length > 0) {
      try {
        g?.();
      } catch (F) {
        i(F), m("bridge_attachment_withdraw", "on_cut_failed");
      }
      if (se?.getTeleportCacheState().status === "active")
        se.revertTeleportCache("context_reduced", "main");
      D8(er(), "pictures_withdrawn"), cgt("sdk");
    }
    if (
      (c("bridge_attachment_withdraw", {
        listed_count: x.size,
        cut_picture_count: L,
        hidden_picture_count: s,
        cut_read_count: w,
      }),
      s > 0)
    )
      a("bridge_attachment_withdraw", "pictures_with_no_id_hidden");
    for (let F of QRr(O.size > 0 ? [...o, ...e] : [], O)) {
      let u = Ca(F);
      if (u !== null) T.add(u);
    }
  } catch (x) {
    i(x), m("bridge_attachment_withdraw", "cut_failed");
  }
  return [...f, ...T];
}
var ve = /^[0-9a-f]{8}-(?![0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
function Yrl(e) {
  return e.some((n) => {
    let r = wCr(n);
    if ((Array.isArray(r) ? r.length > 0 : r != null) || le(n).length > 0) return !0;
    if (Ln(n)) return n.compactMetadata?.picturesToHide !== void 0;
    if (n.type === "user")
      return (
        n.picturesToHide !== void 0 ||
        (n.imageFileUuids?.length ?? 0) > 0 ||
        (n.documentFileUuids?.length ?? 0) > 0 ||
        n.withdrawnBefore !== void 0 ||
        n.withdrawnFilesBefore !== void 0 ||
        n.withdrawnResultsBefore !== void 0 ||
        n.hiddenBefore !== void 0
      );
    if (n.type !== "attachment") return !1;
    switch (n.attachment?.type) {
      case "inlined_image_paths":
      case "message_pdf_reads":
        return !0;
      case "queued_command":
        return (
          (n.attachment.imageFileUuids?.length ?? 0) > 0 ||
          (n.attachment.inlinedImagePaths?.length ?? 0) > 0
        );
      default:
        return !1;
    }
  });
}
function Xrl(e) {
  return e.some((n) => {
    let r = wCr(n);
    if (Array.isArray(r) ? r.length > 0 : r != null) return !0;
    if (le(n).length > 0) return !0;
    if (n.type === "user")
      return (
        (n.imageFileUuids?.length ?? 0) > 0 ||
        de(n.message?.content) ||
        _e(n.message?.content, "document")
      );
    if (n.type !== "attachment") return !1;
    switch (n.attachment?.type) {
      case "file":
        return n.attachment.content?.type !== "text";
      case "inlined_image_paths":
      case "message_pdf_reads":
      case "pdf_reference":
        return !0;
      case "queued_command":
        return (n.attachment.imageFileUuids?.length ?? 0) > 0 || de(n.attachment.prompt);
      default:
        return !1;
    }
  });
}
function le(e) {
  return [
    ...ce(e).flatMap((n) => {
      let r = y(n ?? {});
      return /[0-9a-f]{8}-/i.test(r) ? r.split(ge) : [];
    }),
    ...pe(e).map(K),
  ].filter((n) => ve.test(n));
}
function Jrl(e) {
  return e.some((n) => n.type === "user" && _e(n.message?.content, "image"));
}
var Ee = 4,
  we = 32,
  Fe = 3145728,
  ke = "mcp__browser__";
function Qrl(e) {
  try {
    let n = new Map(
      e.flatMap((r) =>
        r.type === "assistant" && Array.isArray(r.message?.content)
          ? r.message.content.flatMap((o) => (o?.type === "tool_use" ? [[o.id, o.name]] : []))
          : [],
      ),
    );
    return e.some((r) => {
      let o = r.type === "user" ? r.message?.content : void 0;
      if (!Array.isArray(o)) return !1;
      let h = o.flatMap((f) =>
        f?.type === "tool_result" && Array.isArray(f.content)
          ? [{ block: f, pictures: f.content.filter(Ie) }]
          : [],
      );
      return (
        h.reduce((f, { pictures: T }) => f + T.length, 0) > we ||
        h.some(({ block: f, pictures: T }) => {
          let x = n.get(f.tool_use_id);
          return (
            T.length > 0 &&
            (T.length > Ee ||
              (f.is_error ?? !1) !== !1 ||
              typeof x !== "string" ||
              x.startsWith(ke) ||
              !T.every(Re))
          );
        })
      );
    });
  } catch (n) {
    return (i(H(n)), !0);
  }
}
function Ie(e) {
  return e?.type === "image";
}
function Re({ source: e }) {
  return (
    e?.type === "base64" &&
    typeof e.data === "string" &&
    e.data !== "" &&
    (e.data.length / 4) * 3 <= Fe
  );
}
function Zrl(e, n, r = []) {
  try {
    let o = Array.from(new Map(e.map((M) => [M.uuid, M])).values()),
      h = ue(n),
      g = new Set(n),
      f = new Set(
        o.flatMap((M) =>
          M.type === "user"
            ? [
                ...No(M.withdrawnBefore),
                ...No(M.withdrawnFilesBefore),
                ...No(M.withdrawnResultsBefore),
              ]
            : [],
        ),
      ),
      T = o.map((M) => wx(M)),
      x = [...cPs(T), ...r],
      E = fe(T, n, x),
      I = uPs(T),
      P = 0,
      B = 0,
      A = 0;
    for (let M of o)
      if (M.type === "user") (P += te(M.hiddenPictures)), (A += te(M.hiddenBefore));
      else if (M.type !== "attachment") continue;
      else if (M.attachment?.type === "queued_command") P += te(M.attachment.hiddenPictures);
      else if (M.attachment?.type === "critical_system_reminder" && M.attachment.content === XGt)
        B++;
    return {
      withdrawnBefore: Array.from(I).filter((M) => h.has(M) && !f.has(M)),
      withdrawnFilesBefore: C(
        [...x.filter((M) => !OXe.has(be(M.path).slice(1).toLowerCase())), ...E]
          .map((M) => M.file_uuid)
          .concat(T.flatMap((M) => (M.type === "user" ? No(M.documentFileUuids) : [])))
          .map((M) => M.toLowerCase()),
      ).filter((M) => h.has(M) && !f.has(M) && !I.has(M)),
      withdrawnResultsBefore: C(
        o.flatMap((M) =>
          M.type === "user" && Array.isArray(M.message?.content)
            ? M.message.content.flatMap((L) => (L?.type === "tool_result" ? [L.tool_use_id] : []))
            : [],
        ),
      ).filter((M) => g.has(M) && !f.has(M)),
      hiddenBefore: Math.max(0, (P || B) - A),
    };
  } catch (o) {
    return (
      i(o),
      m("bridge_attachment_withdraw", "stamp_failed"),
      { withdrawnBefore: [], withdrawnFilesBefore: [], withdrawnResultsBefore: [], hiddenBefore: 0 }
    );
  }
}
function esl(
  e,
  n,
  { withdrawnBefore: r, withdrawnFilesBefore: o, withdrawnResultsBefore: h, hiddenBefore: g },
) {
  try {
    if (r.length === 0 && o.length === 0 && h.length === 0 && g === 0) return;
    let f = e.find((T) => T.uuid === n);
    if (f?.type === "user" && f.taskDelivery === void 0 && f.origin?.kind !== "voice-call")
      for (let T of [f, wx(f)]) {
        if (r.length > 0) T.withdrawnBefore = r;
        if (o.length > 0) T.withdrawnFilesBefore = o;
        if (h.length > 0) T.withdrawnResultsBefore = h;
        if (g > 0) T.hiddenBefore = g;
      }
    else a("bridge_attachment_withdraw", "deletion_note_not_kept");
  } catch (f) {
    i(f), m("bridge_attachment_withdraw", "stamp_failed");
  }
}
function ae(e, n, r) {
  let o = e
      .slice(0, n)
      .findLast((g) => g.type !== "attachment" || g.attachment?.type === "queued_command"),
    h = o && wCr(o);
  if (r !== void 0 && Array.isArray(h) && h.some((g) => g?.path === r)) {
    if (h.length === 1) return { type: "critical_system_reminder", content: vOd };
    if (PCt(re(r)))
      return { type: "critical_system_reminder", content: EOd(re(r)), namesAnUpload: !0 };
  }
  return { type: "critical_system_reminder", content: Tas };
}
function ue(e) {
  return new Set(e.filter((n) => n !== "").map((n) => n.toLowerCase()));
}
function Q(e, n) {
  return Array.isArray(e) ? e.map((r) => typeof r !== "string" || !n.has(r.toLowerCase())) : [];
}
function W(e, n, r = !0) {
  return Array.isArray(e) ? e.filter((o, h) => n[h] ?? r) : void 0;
}
function ee(e, n, r, o = !0) {
  let h = 0;
  return e.filter((g) => g?.type !== n || (r[h++] ?? o));
}
function te(e) {
  return typeof e === "number" && e > 0 ? Math.floor(e) : 0;
}
function fe(e, n, r) {
  try {
    let o = new Map(r.map((T) => [K(T.path), T.file_uuid])),
      h = new Map(n.map((T) => [`${oQn(T)}-`, T])),
      g = [...o.keys(), ...h.keys()],
      f = e.flatMap((T) => [...ce(T).flatMap((x) => he(x, g)), ...pe(T)]);
    return C(f).flatMap((T) => {
      let x = K(T),
        E = o.get(x) ?? h.get(x.slice(0, 9));
      return E === void 0 ? [] : [{ file_uuid: E, path: T }];
    });
  } catch (o) {
    return (i(o), a("bridge_attachment_withdraw", "call_scan_failed"), []);
  }
}
function ce(e) {
  return e.type === "assistant" && Array.isArray(e.message?.content)
    ? e.message.content.flatMap((n) => (n?.type === "tool_use" ? [n.input] : []))
    : [];
}
function pe(e) {
  if (e.type !== "attachment") return [];
  switch (e.attachment?.type) {
    case "file":
    case "pdf_reference":
    case "compact_file_reference":
    case "edited_text_file":
      return No([e.attachment.filename]);
    case "at_mention_reference":
      return No(e.attachment.mentions);
    default:
      return [];
  }
}
var ge = /(?:\\(?:u[0-9a-fA-F]{4}|.)|[^\w.-])+/,
  Pe = new RegExp(String.raw`(?:\\(?:u[0-9a-fA-F]{4}|.)|(?!${qXe})[^])+`, "u");
function he(e, n) {
  let r = y(e ?? {});
  return n.some((o) => r.includes(o)) ? [...r.split(ge), ...r.split(Pe)].map(ye) : [];
}
function K(e) {
  return ye(re(e));
}
function De(e, n) {
  let r = new Set();
  try {
    let o = new Set([...n].map(K).filter((g) => g !== "")),
      h = [...o];
    for (let g of o.size > 0 ? e : []) {
      if (g.type !== "assistant" || !Array.isArray(g.message?.content)) continue;
      for (let f of g.message.content)
        if (f?.type === "tool_use" && he(f.input, h).some((T) => o.has(T))) r.add(f.id);
    }
  } catch (o) {
    i(o), a("bridge_attachment_withdraw", "call_scan_failed");
  }
  return r;
}
function ye(e) {
  let n = e.length;
  while (n > 0 && e[n - 1] === ".") n--;
  return e.slice(0, n);
}
function ne(e, n, r) {
  return (
    e?.type === "tool_result" &&
    (n.has(e.tool_use_id) || r.has(e.tool_use_id)) &&
    e.content !== rRt &&
    e.content !== znr
  );
}
function _e(e, n) {
  return (
    Array.isArray(e) &&
    e.some(
      (r) =>
        r?.type === "tool_result" &&
        Array.isArray(r.content) &&
        r.content.some((o) => o?.type === n),
    )
  );
}
function de(e) {
  return Array.isArray(e) && e.some((n) => n?.type === "image" || n?.type === "document");
}
var tsl = (e) => x6e.has(e);
function xpt({ getAppState: e, setAppState: n }) {
  return {
    lastWritten: Gp,
    resolvedModel: ht,
    endStaleEffortHold: pdd,
    automaticModels() {
      let r = N4();
      return [IGe()?.fallbackModel, Gp() === r ? r : void 0].filter((o) => o != null);
    },
    moveTo(r, o) {
      let h = e();
      if (o.kind === "refusal") {
        if (o.isCyber) Wtr(o.requestId ?? void 0);
        Gtr({
          fallbackModel: r,
          previousOverride: Gp(),
          previousAppStateModel: h.mainLoopModel,
          previousModelForSession: h.mainLoopModelForSession,
          carriedEffort: o.carriedEffort,
        });
      }
      let g = !!h.fastMode;
      try {
        if (Ba()) g = iz(r, h.fastMode) && (g || o.kind === "refusal" || !o.keepsFastModeOff);
        Y3(h.fastMode, g);
      } catch (f) {
        i(f);
      }
      n((f) => ({ ...f, mainLoopModel: r, mainLoopModelForSession: null, fastMode: g })), I_(r);
    },
  };
}
import { randomUUID as Oe } from "crypto";
var Le = 7200000,
  NWn = new Set([ac]);
function X(e) {
  return /\S/.test(e);
}
function zrl(e) {
  return e.type === "content_block_delta" && e.delta.type === "text_delta" && X(e.delta.text);
}
function Me(e) {
  return !e.isApiErrorMessage && e.message.model !== Ss;
}
function vfr(e, n) {
  if (!Me(e)) return !1;
  let { content: r } = e.message;
  if (typeof r === "string") return X(r);
  return r.some(
    (o) => (o.type === "text" && X(o.text)) || (o.type === "tool_use" && n?.has(o.name) === !0),
  );
}
function Ue(e) {
  return e === "tool_use" || e === "server_tool_use" || e === "mcp_tool_use";
}
function SAi({
  queryChainId: e,
  observesUserWait: n,
  promptTiming: r,
  textToolNames: o,
  now: h = () => performance.now(),
  schedule: g = (f, T) => {
    let x = setTimeout(f, T);
    return (x.unref?.(), () => clearTimeout(x));
  },
}) {
  let f = h(),
    T,
    x = !1,
    E,
    I = new Map(),
    P = 0,
    B = 0,
    A,
    M = !1,
    L = [],
    s = g(() => k("cap", void 0), Le);
  function w(u, b) {
    try {
      b();
    } catch (_) {
      t(`tengu_turn_first_text: ${u} failed: ${d(_)}`, { level: "error" });
    }
  }
  function O(u, b) {
    let _ = 0,
      S = 0;
    for (let v of L) {
      let R = Math.min(v.toMs ?? b, b) - Math.max(v.fromMs, u);
      if (R > 0) (_ += R), (S += 1);
    }
    return { ms: _, count: S };
  }
  function k(u, b) {
    if (M) return;
    (M = !0), s();
    let _ = T ?? f,
      S = A?.atMs ?? h(),
      v = Math.max(0, Math.round(S - _)),
      R = O(_, S),
      j = A && I.get(A.messageId),
      N = j?.toolCallsBefore ?? A?.toolCallsBefore ?? 0;
    try {
      l("tengu_turn_first_text", {
        first_text_wait_end: p(A ? "painted" : u),
        ...(A && {
          ttfvt_first_text_paint_ms: v,
          first_text_path: p(N > 0 ? "after_tool_use" : "direct"),
          requests_before_first_text: j?.order ?? A.order,
          tool_calls_before_first_text: N,
          first_text_assistant_message_id: Ce(A.messageId),
          first_text_request_id: Ce(j?.requestId),
          first_text_render_path: p(A.renderPath),
        }),
        ...(n && {
          user_wait_before_first_text_ms: Math.min(Math.round(R.ms), v),
          user_waits_before_first_text: R.count,
        }),
        queryChainId: Ce(e),
        terminal_reason: me(A ? void 0 : b),
        ...(r &&
          x &&
          T !== void 0 && {
            prompt_submit_to_send_ms: Math.max(0, Math.round(T - r.submittedAtMs)),
            prompt_queued_ms: Math.max(0, Math.round(r.dequeuedAtMs - r.submittedAtMs)),
          }),
      });
    } catch (q) {
      t(`tengu_turn_first_text: analytics sink threw, event dropped: ${d(q)}`, { level: "error" });
    }
  }
  function F(u) {
    if (M || !Me(u)) return;
    let { message: b, requestId: _ } = u,
      S = I.get(b.id) ?? {};
    if (
      (I.set(b.id, S),
      (S.requestId ??= _ ?? void 0),
      S.order === void 0 &&
        (typeof b.content === "string" ||
          b.content.some((v) => v.type !== "thinking" && v.type !== "redacted_thinking")))
    )
      (P += 1), (S.order = P);
    if (typeof b.content === "string") S.toolCallsBefore ??= B;
    else
      for (let v of b.content)
        if ((v.type === "text" && X(v.text)) || (v.type === "tool_use" && o?.has(v.name) === !0))
          S.toolCallsBefore ??= B;
        else if (Ue(v.type)) B += 1;
    if (A !== void 0 && A.messageId === b.id) k("painted", void 0);
  }
  return {
    onStreamEvent({ event: u, requestSentAtMs: b }) {
      w("stream event", () => {
        if (M || u.type !== "message_start") return;
        if (T === void 0) (T = b ?? f), (x = b !== void 0);
        if (A !== void 0 && A.messageId !== u.message.id) {
          k("painted", void 0);
          return;
        }
        E = u.message.id;
      });
    },
    onAssistantMessage(u) {
      w("assistant message", () => F(u));
    },
    setUserWaiting(u) {
      w("user wait", () => {
        if (M) return;
        let b = L.at(-1);
        if (u && (b === void 0 || b.toMs !== void 0)) L.push({ fromMs: h(), toMs: void 0 });
        else if (!u && b !== void 0 && b.toMs === void 0) b.toMs = h();
      });
    },
    markFirstTextPainted(u, b) {
      w("paint stamp", () => {
        if (M || A) return;
        let _ = b ?? E;
        if (_ === void 0) return;
        let S = I.get(_);
        if (
          ((A = {
            atMs: h(),
            messageId: _,
            order: S?.order ?? P + 1,
            toolCallsBefore: S?.toolCallsBefore ?? B,
            renderPath: u,
          }),
          S)
        )
          k("painted", void 0);
      });
    },
    end(u, b = WT(u)) {
      w("settle", () => k(b ? "interrupted" : "no_text", u));
    },
  };
}
function Krl({ toolUseContext: e, sessionState: n }) {
  let r = Oe();
  e.queryTracking = { chainId: r, depth: -1 };
  let o = SAi({ queryChainId: r, observesUserWait: n !== void 0, textToolNames: NWn });
  o.setUserWaiting(n?.userDecisionPending ?? !1);
  let h = n?.userDecisionPendingChanged.subscribe((g) => o.setUserWaiting(g));
  return {
    ...o,
    dispose() {
      h?.();
    },
  };
}
import { randomUUID as V } from "crypto";
var He = 10,
  Te = 1000 / He,
  xe = 3,
  Se = 1e4;
function Vrl({
  session: e,
  sessionHooks: n,
  onStreamingDisplay: r,
  onStreamingRewrite: o,
  onMessageDisplay: h,
  storageV5: g,
  credentials: f,
}) {
  let T = V(),
    x = null;
  function E(s) {
    if (s.abandoned) return;
    if (s.isLive) {
      I(s);
      return;
    }
    if (s.done) h(s.apiMessageId, s.output);
    else r(s.output);
  }
  function I(s) {
    if (!s.isRewritten) return;
    if (!s.done) {
      o({ original: s.raw.slice(0, s.resolvedOffset), text: s.output });
      return;
    }
    if ((h(s.apiMessageId, s.output + ow(s.raw.slice(s.resolvedOffset))), !s.finalized))
      o(null), r("");
  }
  function P(s, w, O, k, F) {
    s.inFlight++;
    let u = Date.now(),
      b = (async () => {
        let _ = k;
        try {
          for await (let S of UFs(
            e,
            { turnId: s.turnId, messageId: s.messageId, index: w, final: O, delta: k },
            n,
            s.abortController.signal,
            Se,
            g,
            f,
          )) {
            if (
              S.message?.type === "attachment" &&
              (S.message.attachment.type === "hook_non_blocking_error" ||
                S.message.attachment.type === "hook_cancelled")
            )
              s.stats.errorCount++;
            if (S.displayContent !== void 0) _ = S.displayContent;
          }
        } catch (S) {
          s.stats.errorCount++,
            t(
              `MessageDisplay hook flush ${w} failed; displaying original delta: ${S instanceof Error ? S.message : String(S)}`,
              { level: "error" },
            );
        } finally {
          let S = Date.now() - u;
          (s.stats.totalDurationMs += S),
            (s.stats.maxDurationMs = Math.max(s.stats.maxDurationMs, S)),
            s.inFlight--,
            B(s);
        }
        return _;
      })();
    s.appendChain = s.appendChain.then(async () => {
      let _ = await b;
      (s.output += _), (s.resolvedOffset = F), (s.isRewritten ||= _ !== k), E(s);
    });
  }
  function B(s) {
    if (s.abandoned) return;
    if (s.finalized) {
      if (!s.finalDispatched) A(s, !0);
      else if (s.inFlight === 0)
        l("tengu_message_display_hooks", {
          flushCount: s.index,
          errorCount: s.stats.errorCount,
          totalDurationMs: s.stats.totalDurationMs,
          maxDurationMs: s.stats.maxDurationMs,
        });
      return;
    }
    M(s);
  }
  function A(s, w) {
    if (s.flushTimer !== null) clearTimeout(s.flushTimer), (s.flushTimer = null);
    if (s.inFlight >= xe) return;
    let O = w
        ? s.raw.length
        : s.raw.lastIndexOf(`
`) + 1,
      k = s.raw.slice(s.flushedOffset, O);
    if (!w && k === "") return;
    if (w) s.finalDispatched = !0;
    (s.flushedOffset = O), (s.lastFlushAt = Date.now());
    let F = s.index;
    s.index++, P(s, F, w, ow(k), O);
  }
  function M(s) {
    if (s.flushTimer !== null) return;
    if (s.inFlight >= xe) return;
    if (
      s.raw.lastIndexOf(`
`) +
        1 <=
      s.flushedOffset
    )
      return;
    let O = Date.now() - s.lastFlushAt;
    if (O >= Te) {
      A(s, !1);
      return;
    }
    s.flushTimer = setTimeout(
      (k, F) => {
        if (((k.flushTimer = null), !k.finalized && !k.abandoned)) F(k, !1);
      },
      Te - O,
      s,
      A,
    );
  }
  function L(s) {
    if (((s.abandoned = !0), s.flushTimer !== null))
      clearTimeout(s.flushTimer), (s.flushTimer = null);
    s.abortController.abort();
  }
  return {
    newTurn() {
      if (x && !x.finalized) L(x);
      (x = null), (T = V());
    },
    begin(s) {
      if (x && !x.finalized) L(x);
      if ((o(null), !C5e("MessageDisplay", n, e.id))) {
        (x = null), r(null);
        return;
      }
      let w = !mx("MessageDisplay", n, e.id) && !ELd("MessageDisplay");
      (x = {
        apiMessageId: s,
        messageId: V(),
        turnId: T,
        raw: "",
        flushedOffset: 0,
        index: 0,
        output: "",
        isLive: w,
        resolvedOffset: 0,
        isRewritten: !1,
        appendChain: Promise.resolve(),
        lastFlushAt: 0,
        flushTimer: null,
        inFlight: 0,
        abortController: new AbortController(),
        finalized: !1,
        finalDispatched: !1,
        done: !1,
        abandoned: !1,
        stats: { totalDurationMs: 0, maxDurationMs: 0, errorCount: 0 },
      }),
        r(w ? null : "");
    },
    delta(s) {
      if (x === null || x.finalized) return;
      (x.raw += s), M(x);
    },
    entryLanded(s) {
      Ae(Ttt.of(e), s, "repl");
      let w = x;
      if (w === null || w.apiMessageId !== s.message.id) return;
      if (w.raw === "" || !s.message.content.some((O) => O.type === "text")) return;
      if (((w.done = !0), E(w), !w.isLive)) r("");
    },
    finalize() {
      let s = x;
      if (s === null) return;
      if (((s.finalized = !0), (x = null), r(null), o(null), s.raw === "" && s.index === 0)) return;
      (s.done = !0), A(s, !0), E(s);
    },
  };
}
function Ae(e, n, r) {
  for (let o of n.message.content) {
    let h =
      o.type === "text"
        ? { name: "text", source: o.text }
        : o.type === "thinking"
          ? { name: "thinking", source: o.thinking }
          : null;
    if (h === null) continue;
    let g = Yud(h.source);
    if (g.openTagCount === 0 && g.closeTagCount === 0) continue;
    let f = Xud(h.source, (T) => e.citedStatus(T));
    l("tengu_cc_memory_tag_stripped", {
      surface: p(h.name),
      seam: p(r),
      open_tag_count: g.openTagCount,
      close_tag_count: g.closeTagCount,
      tagged_content_chars: g.taggedContentChars,
      block_chars: h.source.length,
      memory_file_count: g.memoryFileCount,
      missing_filenames_attr: g.missingFilenamesAttr,
      open_tag_chars_bucket: g.openTagCharsBucket,
      cited_resolved_count: f.resolved,
      cited_unknown_count: f.unknown,
      cited_read_count: f.read,
      cited_written_count: f.written,
      cited_injected_body_count: f.injectedBody,
      cited_surfaced_count: f.surfaced,
      cited_listed_count: f.listed,
      request_id: Ce(n.requestId),
      messageID: Ce(n.message.id),
    });
  }
}
function Efr(e, n) {
  if (Object.keys(e.displayedMessageContent).length === 0) return e;
  let r = new Set();
  for (let g of n) if (g.type === "assistant") r.add(g.message.id);
  let o = {},
    h = !1;
  for (let [g, f] of Object.entries(e.displayedMessageContent))
    if (r.has(g)) o[g] = f;
    else h = !0;
  if (!h) return e;
  return { ...e, displayedMessageContent: o };
}
async function qrl(e, n, r, o, h, g, f) {
  Ae(Ttt.of(e), n, "sdk");
  let T = iUt(n.message.content),
    x = T === n.message.content ? n : { ...n, message: { ...n.message, content: T } },
    E = { message: x, hookOutputApplied: !1 };
  if (!C5e("MessageDisplay", o, e.id)) return E;
  let I = x.message.content.map((A) => (A.type === "text" ? A.text : "")).join("");
  if (I === "" || Ux(n) || HYn("MessageDisplay", o, e.id)) return E;
  let P;
  try {
    for await (let A of UFs(
      e,
      { turnId: r, messageId: V(), index: 0, final: !0, delta: I },
      o,
      h,
      Se,
      g,
      f,
    ))
      if (A.displayContent !== void 0) P = A.displayContent;
  } catch (A) {
    return (
      t(
        `MessageDisplay hook failed for completed message; emitting original text: ${A instanceof Error ? A.message : String(A)}`,
        { level: "error" },
      ),
      E
    );
  }
  if (P === void 0) return E;
  let B = !0;
  return {
    hookOutputApplied: !0,
    message: {
      ...x,
      message: {
        ...x.message,
        content: x.message.content.map((A) => {
          if (A.type !== "text") return A;
          let M = B ? P : "";
          return ((B = !1), Rso(A, M));
        }),
      },
    },
  };
}
import { randomUUID as je } from "crypto";
function wAi(e) {
  let n = Promise.resolve(),
    r = 0,
    o = 0,
    h = -1;
  return {
    enqueue(g, f) {
      let T = r,
        x = o;
      n = n
        .then(() => {
          if (x <= h)
            return (
              t(
                `${g}: not dispatched, the tail was severed while it waited behind an event that never settled`,
              ),
              []
            );
          return f();
        })
        .then((E) => {
          if (E.length === 0) return;
          if (T !== r) {
            t(
              `${g}: ${E.length} note(s) dropped, the conversation was reset while it ran (${T} to ${r})`,
            );
            return;
          }
          e(E);
        })
        .catch((E) => t(`${g} failed: ${d(E)}`));
    },
    reset: () => {
      r += 1;
    },
    settled: () => n,
    sever: () => {
      (r += 1), (h = o), (o += 1), (n = Promise.resolve());
    },
  };
}
function gMd(e) {
  let n = wAi(e);
  return { begin: je, enqueue: n.enqueue, settled: n.settled, sever: n.sever };
}
var ze = [
  `<${S6}>`,
  "I hit my usage limit while you were working, but it has reset now. Please continue from where you left off.",
  "My computer went to sleep while you were working. Please continue from where you left off.",
];
function bAi(e) {
  let { newMessages: n, input: r, signal: o, abort: h } = e,
    g = n.findLast((A) => A.type === "user" && !A.isMeta),
    f = g && g.type === "user",
    T = (f ? cf(g.message.content) : null) ?? r ?? "",
    x = e.turnEvents.begin(),
    E = Promise.withResolvers(),
    I = Mre({ signal: o });
  e.turnEvents.enqueue("turn.start", () =>
    I.turn
      .start({ text: T, turnId: x })
      .then(() => [])
      .finally(E.resolve),
  );
  let P = f === !0 && Du(g.origin),
    B = n[sRe(n)];
  return (
    bHd({
      turnId: x,
      abort: h,
      started: E.promise,
      startedBy: P ? "person" : "automatic",
      openedAs: B?.type === "user" ? B.turnOrigin : void 0,
      openedOnLocalStdin: e.openedOnLocalStdin === !0 && !ze.some((A) => T.includes(A)),
    }),
    _Md(n),
    x
  );
}
function yMd(e, n) {
  return (
    x6e.prune(e.getCommandQueue()),
    new Promise((r) => {
      let o = () => x6e.isAnyAside() || e.peek((h) => x6e.has(h.uuid)) !== void 0;
      if (o()) {
        r();
        return;
      }
      n.addEventListener(
        "abort",
        e.subscribe(() => {
          if (o()) r();
        }),
        { once: !0 },
      );
    })
  );
}
class kAi {
  display;
  config;
  resetAnchor;
  holdsDefault = !0;
  constructor(e, n) {
    (this.display = e && e.type !== "disabled" ? e.display : void 0),
      (this.config = e),
      (this.resetAnchor = n);
  }
  current() {
    return this.config;
  }
  apply(e, n) {
    if (n !== void 0) (this.display = n ?? void 0), Nln(n !== null);
    if (e === void 0) this.config = Cfr(null, this.display, this.config);
    else (this.holdsDefault = e === null), (this.config = Cfr(e, this.display, this.resetAnchor));
  }
  refreshDefault() {
    if (this.holdsDefault) this.config = Cfr(null, this.display, this.resetAnchor);
  }
}
var tt = {
  experimentalBetasOff: oe(
    "experimental betas are off (CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS or organization policy)",
  ),
  model: oe("this session's model does not support it on this API provider"),
  apiRejected: oe('the API has already rejected "highlights"'),
};
function vAi(e) {
  if (e !== "highlights") return;
  let n = tt;
  if (gDt(ht())) return Kmo() ? { ok: !1, error: n.apiRejected } : void 0;
  if (Vne()) return { ok: !1, error: n.experimentalBetasOff };
  return { ok: !1, error: n.model };
}
function Tfr(e, n, r) {
  let o = vAi(r);
  if (!o) return e.apply(n, r);
  if (n === void 0) return o;
  return e.apply(n, void 0) ?? o;
}
var Afr = (e, n) => {
  if (!Fso(e)) throw new Go(AJs);
  let r = Tfr(n.thinkingBudget, e.max_thinking_tokens, e.thinking_display);
  if (r) throw new Go(r.error, "set_max_thinking_tokens: part of the request refused");
};
function Cfr(e, n, r) {
  if (e === null) {
    if (r) return r.type !== "disabled" ? { ...r, display: n } : r;
    return n !== void 0 && Ive() ? { type: "adaptive", display: n } : void 0;
  }
  if (e === 0) return { type: "disabled" };
  return { type: "enabled", budgetTokens: e, display: n };
}
function oe(e) {
  return `set_max_thinking_tokens: thinking_display "highlights" was not applied because ${e}; the display stays as it was. max_thinking_tokens was applied if the request carried it. "summarized" and "omitted" are accepted.`;
}
export {
  xpt,
  NWn,
  zrl,
  vfr,
  SAi,
  Krl,
  Vrl,
  Efr,
  qrl,
  Ffn,
  Yrl,
  Xrl,
  Jrl,
  Qrl,
  Zrl,
  esl,
  wAi,
  Mbo,
  gMd,
  bAi,
  tsl,
  yMd,
  kAi,
  vAi,
  Tfr,
  Afr,
  Cfr,
};
