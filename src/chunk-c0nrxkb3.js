// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { oA } from "/$bunfs/root/chunk-km97xqf9.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { fu } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  Jt,
  X_,
  fEt,
  _t,
  Yn,
  idt,
  nf,
  bo,
  _z,
  hY,
  zni,
  qK,
  Kf,
  gY,
  Wx,
  C9o,
} from "/$bunfs/root/chunk-146dcaqz.js";
import { le, gPn } from "/$bunfs/root/chunk-jzqawf6h.js";
import { K_a, S3s, ak } from "/$bunfs/root/chunk-vdhp21md.js";
import { rge, bce, iSa, aSa, uKo, lSa } from "/$bunfs/root/chunk-psw496zp.js";
import { Bse, Hh } from "/$bunfs/root/chunk-vwzz30b6.js";
import { xg, aE } from "/$bunfs/root/chunk-brp3xhtz.js";
import { UFt, zC } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { Lh } from "/$bunfs/root/chunk-51cgqxjk.js";
import { V0, y_a } from "/$bunfs/root/chunk-r3xes2v1.js";
import { vze } from "/$bunfs/root/chunk-t357ka0x.js";
import { sn, uno, Ace, cS, g8e, Y0, qp } from "/$bunfs/root/chunk-xqza341a.js";
import { Lb, fD, fS, Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { ane } from "/$bunfs/root/chunk-drgrj1n4.js";
import { tge, aD, ybt, cke, Txn } from "/$bunfs/root/chunk-dy3jp6b1.js";
import { iPe, Y9 } from "/$bunfs/root/chunk-6n4d71ge.js";
import { Kzo } from "/$bunfs/root/chunk-eb9c54h2.js";
import { Ieo, Kxe, Mse, tQ, Dse, YGe, Ib, MN, nQ } from "/$bunfs/root/chunk-k5jpeyey.js";
import { Eod } from "/$bunfs/root/chunk-f69knbxf.js";
import { Wq } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { Ise, Peo } from "/$bunfs/root/chunk-p4vs5r42.js";
import { wzo, m$, Xst } from "/$bunfs/root/chunk-rw14cv8e.js";
import { v8, Fmt } from "/$bunfs/root/chunk-8nqg8crt.js";
import { mto, pya, mya, hya, gya, g$, P2o, O2o } from "/$bunfs/root/chunk-9zcckg9a.js";
import { b2, GOt, Cet } from "/$bunfs/root/chunk-n6s92vn2.js";
import { wme, Tre } from "/$bunfs/root/chunk-80fdvzwc.js";
import { sOt } from "/$bunfs/root/chunk-te2k6tfv.js";
import { Kmn } from "/$bunfs/root/chunk-m44b5sj0.js";
import { h1e } from "/$bunfs/root/chunk-pyrbkvk4.js";
import { FSe } from "/$bunfs/root/chunk-7a0knnzn.js";
import { Dee } from "/$bunfs/root/chunk-mfkm79kr.js";
import { q0 } from "/$bunfs/root/chunk-ckdsrzb5.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { lFe } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { k, De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function JLi(e, n, r) {
  let o = le();
  if (
    n.agentId !== void 0 ||
    !nQ(n).hasInteractiveUI ||
    o.accountEpoch !== r.account ||
    o.conversationEpoch !== r.conversation
  )
    return;
  o.deferredSurface.set(e.slug, { slug: e.slug, url: e.url });
}
function QLi(e, n) {
  let r = le(),
    o = r.deferredSurface.get(n);
  if (o === void 0) return;
  if (r.remoteControlSkippedSlugs.has(n) && Wq(e.options.messageClientPlatform)) return;
  if ((r.deferredSurface.delete(n), Umn(e, !0, o, !1) === "auto_open_skipped_remote_control"))
    r.deferredSurface.set(n, o);
}
function Umn(e, n, r, o, i) {
  if (!n) return null;
  let l = K_a(),
    a = Kmn(),
    u = Wq(e.options.messageClientPlatform),
    d = le(),
    p =
      o && !d.remoteControlSkippedSlugs.has(r.slug)
        ? "auto_open_skipped_redeploy"
        : a !== null
          ? `auto_open_skipped_${a}`
          : u
            ? "auto_open_skipped_remote_control"
            : ui(s.CLAUDE_CODE_ARTIFACT_AUTO_OPEN)
              ? "auto_open_skipped_env"
              : null;
  if (p !== null) {
    if (p === "auto_open_skipped_remote_control") d.remoteControlSkippedSlugs.add(r.slug);
    return (
      S3s("frame_surfaced", { slug: r.slug, via: l, mode: p, credentials: e.credentials }), p
    );
  }
  gPn(r.slug);
  let g = r.url;
  try {
    let c = new URL(r.url);
    c.searchParams.set("via", "auto_preview"), (g = c.toString());
  } catch {}
  return (
    lFe(g).then((c) => {
      if (!c.ok) t(`[artifact] auto-open failed (${c.reason}): ${c.detail ?? ""}`);
      i?.(c.ok),
        S3s("frame_surfaced", {
          slug: r.slug,
          via: l,
          mode: c.ok ? "auto_open_ok" : `auto_open_failed_${c.reason}`,
          credentials: e.credentials,
        });
    }),
    null
  );
}
import { join as T } from "path";
function Ahl(e, n) {
  return e.getAppState().frameUrls[n];
}
function g2n(e, n) {
  return e
    ? { type: "safetyCheck", reason: n, classifierApprovable: !1 }
    : { type: "other", reason: n };
}
function lv(e, n) {
  let r = gY(
    sn(e.slug)?.title ||
      Tre(n.getAppState().frameUrls).find(([, o]) => o.title && nf(o.url) === e.slug)?.[1].title,
  );
  return { url: bo(e), ...(r && { title: r }) };
}
function ZLi(e, n, r, { mcpPublished: o = !1 } = {}) {
  let i = `${wme}${n.slug}`,
    l = i,
    a = !1,
    u = !1,
    d;
  if (
    (e.setAppState((f) => {
      let [p, g] = Object.entries(f.frameUrls).find(([, h]) => nf(h.url) === n.slug) ?? [];
      if (
        ((a = p !== void 0 && g?.dismissed !== !0),
        (l = p !== void 0 && p !== i ? p : i),
        (u = f.frameOpenFailedPath === l),
        o && p !== void 0 && p !== i && g !== void 0)
      ) {
        let { [p]: h, ...A } = f.frameUrls,
          { dismissed: Z, ...F } = g;
        return ((d = { ...A, [p]: { ...F, updatedAt: Date.now() } }), { ...f, frameUrls: d });
      }
      if (p !== void 0 && g?.dismissed === !0) {
        let { dismissed: h, ...A } = g;
        return { ...f, frameUrls: { ...f.frameUrls, [p]: A } };
      }
      if (a && f.frameUrls[i] === void 0) return f;
      let { [i]: c, ...R } = f.frameUrls;
      return (
        (d = {
          ...R,
          [i]: {
            url: bo(n),
            updatedAt: Date.now(),
            ...((r ?? c?.title) !== void 0 && { title: r ?? c?.title }),
            ...((o || c?.mcpPublished === !0) && { mcpPublished: !0 }),
            ...((o || c?.mcpPublishedHere === !0) && { mcpPublishedHere: !0 }),
          },
        }),
        { ...f, frameUrls: d }
      );
    }),
    o && d !== void 0)
  )
    Dee(d);
  return { rowKey: l, alreadyShown: a, lastOpenFailed: u };
}
function I(e, n) {
  sOt(n, { updateAppState: e.setAppState, context: e });
}
function qTo(e, n, r) {
  e.setAppState((o) => {
    if (r) return o.frameOpenFailedPath === n ? { ...o, frameOpenFailedPath: null } : o;
    if (o.frameOpenFailedPath === n) return o;
    return { ...o, frameOpenFailedPath: n, frameOpenFailedSeen: !1 };
  });
}
function Bmn(e, n) {
  return qp(e) && Mse(e) && !Dse(e)
    ? " (yours; a co-writer has also published to it)"
    : n === "files" && qp(e) && tQ(e)
      ? " (yours; its files come from an Artifact type its publisher wrote)"
      : cS(e);
}
function Dks(e, n) {
  return qp(e) && Mse(e) && !Dse(e)
    ? " [ownership: yours, co-written: a non-owner has also published to it]"
    : n === "files" && qp(e) && tQ(e)
      ? C9o
      : `${Y0(e)}${Ace(e)}`;
}
function v(e) {
  return y([e.path, e.from.slug, e.from.path, e.from.ver ?? ""]);
}
function e0i(e) {
  return C(e.map(v))
    .sort()
    .join(`
`);
}
function Lks(e, n) {
  return (e ?? "") === e0i(n);
}
function jmn(e, n) {
  let { mode: r, modeBeforeRewrite: o } = Y(e);
  if (r === "auto" || o === "auto") return !1;
  return iPe(
    e.getAppState(),
    r === "plan" ? "artifactAssetUploadHumanConsentSlugs" : "artifactAssetUploadConsentSlugs",
    n,
  );
}
function Hks(e, n, r, o, i, l, a = !1) {
  let u = i && !Dse(sn(r.slug));
  if (
    Ise(n) &&
    (u || a) &&
    o &&
    !Kxe(e, n) &&
    !Fmt(n, r, qp(sn(r.slug))) &&
    (Lb(n) || fD(n) || v8(n))
  )
    throw (
      m("artifact_cowritten_consent", "refused_unasked", {
        assets: l === "assets",
        ...(!u && { from_type: !0 }),
      }),
      new _t(
        u
          ? `a co-writer has published to this artifact, so its ${l} are someone else's content \u2014 nothing was returned; retry the same action so it is checked again (the user is asked once where a prompt can reach them)`
          : `this artifact was created from an Artifact type, so its ${l} are the type publisher's content \u2014 nothing was returned; retry the same action so it is checked again (the user is asked once where a prompt can reach them)`,
        `${l === "files" ? "file" : "asset"}_${u ? "cowritten" : "from_type"}_unasked`,
      )
    );
}
function YTo(e, n, r) {
  return (
    m("artifact_outside_org_consent", "refused_unasked", { assets: n === "asset_copy" }),
    new _t(Peo(e, !0, n === "file_copy" ? { retryUrl: r } : void 0), `${n}_outside_org_unasked`)
  );
}
function eSr(e, n, r) {
  if (e === vze) U(n, r);
}
function U(e, n) {
  throw (
    m("artifact_outside_org_consent", "refused_unasked", { assets: n !== "files" }),
    new _t(Peo(e), `${n === "files" ? "file" : "asset"}_outside_org_unasked`)
  );
}
function Aqt(e) {
  let { assetId: n, outDir: r } = YGe(e);
  if (n === void 0 || !X_.test(n)) return;
  let o,
    i = !1;
  try {
    if (r === void 0 || r === "") {
      let { url: l } = e,
        a = typeof l === "string" ? Yn(l) : null,
        u = a !== null ? FSe(a.slug) : null;
      (i = u !== null), (o = u ?? fe());
    } else o = Dt(r);
  } catch {
    return;
  }
  return { stem: T(o, n), ...(i && { defaultDir: !0 }) };
}
function h5(e, n = "", r = "url") {
  if (idt(e) === void 0) return;
  let o = Yn(e),
    i = o !== null ? ` (${bo(o)})` : "";
  return {
    result: !1,
    message: `\`${r}\` names a path inside the artifact \u2014 pass the artifact's own URL${i} as \`${r}\`${n}.`,
    errorCode: 4,
  };
}
function Dpe(e) {
  let n = (d) => {
      let f = it(e, d);
      return typeof f === "string" ? f : void 0;
    },
    r = it(e, "data"),
    o = k(r) ? r : void 0,
    i = it(e, "replace_all"),
    l = it(e, "if_version"),
    a = it(e, "query"),
    u = a !== null && typeof a === "object" && !Array.isArray(a) ? a : void 0;
  return {
    dbOp: n("db_op"),
    collection: n("collection"),
    docId: n("doc_id"),
    data: o,
    query: u,
    outDir: n("out_dir"),
    filePath: n("file_path"),
    strReplace: {
      field: n("field"),
      oldStr: n("old_str"),
      newStr: n("new_str"),
      replaceAll: i === void 0 ? void 0 : oA(i) === !0,
    },
    ifVersion: Nks(l) ? l : void 0,
  };
}
function Nks(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e >= 1;
}
var t0i = ["set", "update", aD, "delete"];
function HSe(e) {
  let n = n0i(e);
  return n === xg ? [] : n;
}
function n0i(e) {
  let n = aE(it(e, "writes"));
  if (n === void 0 || n === xg) return n ?? [];
  return n.map((r) => {
    let o = (g) => (De(r) ? r[g] : void 0),
      i = {
        db_op: o("op"),
        collection: o("collection"),
        doc_id: o("doc_id"),
        data: o("data"),
        file_path: o("file_path"),
        if_version: o("if_version"),
      },
      { dbOp: l, collection: a, docId: u, data: d, filePath: f, ifVersion: p } = Dpe(i);
    return {
      op: l,
      collection: a,
      docId: u,
      data: d,
      filePath: f,
      ifVersion: p,
      ifVersionGiven: i.if_version !== void 0,
    };
  });
}
function N(e) {
  return it(e, "db_op") === g$ ? HSe(e).map((n) => n.ifVersion) : [];
}
function o0i(e) {
  return Dpe(e).ifVersion !== void 0 || N(e).some((n) => n !== void 0);
}
function Fks(e) {
  return De(e) && e.action === "write_db" && e.db_op === g$;
}
function XTo(e) {
  return zni(Kf(zC(e.ruleValue.ruleContent ?? "", { max: 1024 }).replace(Wx, " ")));
}
function nL(e) {
  let n = it(e, "type_url");
  return typeof n === "string" ? n : void 0;
}
function Wmn(e) {
  let n = it(e, "type");
  return typeof n === "string" ? n : void 0;
}
function tSr(e) {
  return `type_url: not an Artifact type's link: ${qK(e)} \u2014 pass a ${fEt()} link from a list_types result`;
}
function $ks(e) {
  return it(e, "auto_open") === "after_first_write" ? "after_first_write" : "at_create";
}
function bmt(e) {
  let { outDir: n, collection: r } = Dpe(e);
  if (n === void 0) return { kind: "inline" };
  let o;
  try {
    o = Dt(n === "" ? fe() : n);
  } catch {
    return { kind: "unresolvable" };
  }
  let i = r !== void 0 && tge.test(r) ? T(o, ...r.split("/").map(r0i)) : o;
  return { kind: "dir", outDir: o, dir: i };
}
function r0i(e) {
  let n = e.replaceAll("~", "@"),
    r = E();
  return r === "windows" || r === "wsl" ? n.replaceAll(":", "%3A") : n;
}
function s0i(e, n) {
  return `${e}\x00${An(n)}`;
}
var Chl = {
  changed:
    "file_path no longer names the file that was approved (it moved, was replaced, or was rewritten) \u2014 retry the write so it is checked again",
  via_link:
    "file_path reaches its file through a symbolic link that resolves somewhere this session may not read without asking \u2014 pass the resolved path, or copy the file under the working directory first",
  hard_link:
    "file_path is one of several hard links to its file, and this approval did not examine that \u2014 copy the file to a fresh path under the working directory and pass the copy",
  read_denied:
    "reading where file_path resolves is blocked by a Read permission rule \u2014 the write was not attempted",
  no_identity: O2o,
  not_a_file: P2o,
  size: `file_path is empty or larger than ${Txn} bytes \u2014 write_db reads at most that much JSON, and the document must serialize to ${cke} bytes or fewer`,
};
function Gmn(e) {
  return De(e) && e.action === "read_db" && typeof e.out_dir === "string";
}
function y2n(e) {
  if (!De(e) || e.action !== "write_db") return !1;
  if (typeof e.file_path === "string") return !0;
  return HSe(e).some((n) => n.filePath !== void 0);
}
var i0i = 3000;
function Uks(e) {
  try {
    return Buffer.byteLength(y(e), "utf8");
  } catch {
    return null;
  }
}
var B = 1024,
  Rhl = 49152,
  L = /data:[a-z0-9.+-]+\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*;base64,[A-Za-z0-9+/_-]{1000,}/gi,
  D = /^[A-Za-z0-9+/_-]+$/,
  O = /^[A-Za-z0-9+/_-]+={0,2}$/,
  j = new Set([60, 64, 76]);
function M(e) {
  let n = e.trim(),
    r = n.indexOf(`
`),
    o = n.slice(r + 1, r + 513);
  if (!/[A-Z]/.test(o) || !/[a-z]/.test(o) || !/[0-9]/.test(o)) return !1;
  if (r === -1) return O.test(n);
  let i = _h(n.slice(0, r), "\r");
  if (!D.test(i)) return !1;
  let l = n
      .slice(r + 1)
      .replaceAll(
        `\r
`,
        `
`,
      )
      .split(`
`),
    a = l.pop() ?? "",
    u = l[0]?.length ?? i.length;
  return (
    j.has(u) &&
    i.length <= u &&
    a.length <= u &&
    O.test(a) &&
    l.every((d) => d.length === u && D.test(d))
  );
}
function H(e) {
  if (M(e)) return e.length;
  let n = 0;
  for (let r of e.matchAll(L)) n += r[0].length;
  return n;
}
function xhl(e) {
  let n = 0,
    r = 0,
    o = [...e];
  while (o.length > 0) {
    let i = o.pop();
    if (typeof i === "string") {
      let l = i.length >= B ? H(i) : 0;
      if (l > 0) n++, (r += l);
    } else if (typeof i === "object" && i !== null) for (let l of Object.values(i)) o.push(l);
  }
  return { strings: n, chars: r };
}
function Phl(e, n, r, o, i, l) {
  let a = ane(e, r),
    u = i.get(e),
    d = `${u ?? "viewer"}${!a && l.has(e) ? ", outside your organization" : ""} ${e.slice(0, 8)}`,
    f =
      n === "assistant"
        ? a
          ? "Claude (via the user)"
          : `Claude (via ${d})`
        : n !== void 0 && n !== ""
          ? `viewer ${e.slice(0, 8)} (unverified lane)`
          : a
            ? u !== void 0
              ? `the user (${u})`
              : "the user"
            : d;
  return o ? `${f}, posted by the artifact` : f;
}
var Ohl = 5,
  a0i = 10;
function Bks(e, n) {
  let r = e.length > n ? ` and ${e.length - n} more` : "";
  return `${e.slice(0, n).join(", ")}${r}`;
}
var b = (e) => e.outsideAsk || e.flaggedOutside;
function nSr(e) {
  let [n] = e;
  if (e.length === 1 && n !== void 0) {
    let a = [];
    if (b(n))
      a.push(
        n.resolvesOutside
          ? "reaches, through a symbolic link, a file outside the folders this session can read"
          : "is outside the folders this session can read",
      );
    if (n.linkNote !== "" && !b(n))
      a.push("is a hard link to a file that may also live elsewhere on this machine");
    return a.length === 0 ? "" : ` The local file "${fu(n.askPath, 256)}" ${a.join(" and ")}.`;
  }
  let r = (a) =>
      ` (${Bks(
        a.map((u) => `"${fu(u.askPath, 256)}"`),
        a0i,
      )})`,
    o = [
      {
        group: e.filter((a) => b(a) && !a.resolvesOutside),
        one: "is outside the folders this session can read",
        many: "are outside the folders this session can read",
      },
      {
        group: e.filter((a) => a.resolvesOutside),
        one: "reaches, through a symbolic link, a file outside the folders this session can read",
        many: "reach, through symbolic links, files outside the folders this session can read",
      },
      {
        group: e.filter((a) => a.linkNote !== "" && !b(a)),
        one: "is a hard link to a file that may also live elsewhere on this machine",
        many: "are hard links to files that may also live elsewhere on this machine",
      },
    ].filter((a) => a.group.length > 0),
    [i] = o;
  if (i === void 0) return "";
  if (o.length === 1 && i.group.length === e.length)
    return ` ${e.length === 2 ? "Both" : `All ${e.length}`} local files being copied ${i.many}${r(i.group)}.`;
  let l = o.map((a) => `${a.group.length} ${a.group.length === 1 ? a.one : a.many}${r(a.group)}`);
  return ` Of the ${e.length} local files being copied, ${l.join("; ")}.`;
}
function R4e(e) {
  if (e === void 0) return "";
  try {
    let n = y(e);
    return `${zC(n, { max: 300 }).replace(Wx, " ")}${oSr(n, 300)}`;
  } catch {
    return "(unserializable payload)";
  }
}
function oSr(e, n) {
  return Array.from(e.slice(0, 2 * n + 2)).length <= n
    ? ""
    : `\u2026 [truncated \u2014 ${Buffer.byteLength(e, "utf8")} bytes total]`;
}
function Ihl({ field: e, oldStr: n, newStr: r, replaceAll: o }) {
  let i = (l, a) => {
    if (l === void 0) return "(missing)";
    let u = y(l);
    return `${zC(u, { max: a }).replace(Wx, " ").replace(_z, "'").replace(hY, "'")}${oSr(u, a)}`;
  };
  return `field ${i(e, ybt)}: replace ${o === !0 ? "every " : ""}${i(n, 200)} with ${i(r, 200)}`;
}
function V(e) {
  return De(e) && e.live === !1 && Object.keys(e).length === 1;
}
var P = new Set([...aSa, ...uKo]);
function S(e, n) {
  if (typeof n === "string") return P.has(bce(n));
  return typeof e === "string" && P.has(rge(e) ?? "");
}
function l0i(e) {
  if (!De(e)) return 0;
  let { file_path: n, files: r } = e,
    o = S(n) ? 1 : 0,
    i = aE(r);
  if (i === xg) return xg;
  if (i !== void 0)
    for (let l of i)
      o += S(typeof l === "string" ? l : it(l, "path"), it(l, "contentType")) ? 1 : 0;
  else if (r !== null && typeof r === "object")
    for (let [l, a] of Object.entries(r)) {
      if (a === null || V(a)) continue;
      let u =
        typeof a === "object" && typeof it(a, "artifact") === "string" ? it(a, "path") : void 0;
      o += (u !== void 0 ? S(l) || S(u) : S(l, it(a, "contentType"))) ? 1 : 0;
    }
  return o;
}
var G = new Set([...lSa, ...iSa]);
function _(e, n, r) {
  if (typeof e !== "string") return !1;
  let o = rge(e);
  if (o === void 0 || !r.has(bce(o))) return !1;
  return n === void 0 || (typeof n === "string" && r.has(bce(n)));
}
function W(e, n, r) {
  return _(e, void 0, r) && _(n, void 0, r);
}
function w(e) {
  return it(e, "live") !== void 0 || it(e, "reseed") !== void 0;
}
function Mhl(e) {
  return e !== null && typeof e === "object" && Object.hasOwn(e, "mcp");
}
function d0i(e, n) {
  if (!De(e)) return !1;
  let r = n.documents ? G : lSa,
    { file_path: o, files: i } = e;
  if (w(e) || !_(o, void 0, r)) return !1;
  if (i === void 0) return !0;
  let l = aE(i);
  if (l === xg) return !1;
  if (l !== void 0)
    return l.every((a) =>
      typeof a === "string" ? _(a, void 0, r) : De(a) && !w(a) && _(a.path, a.contentType, r),
    );
  if (i === null || typeof i !== "object") return !1;
  return Object.entries(i).every(([a, u]) => {
    if (u === null) return !0;
    if (typeof u === "string") return _(a, void 0, r);
    if (!k(u)) return !1;
    if (w(u)) return !1;
    let d = u;
    if (typeof d.from === "string" && d.artifact !== void 0) return !1;
    if (typeof d.artifact === "string") return W(a, it(u, "path"), r);
    return _(a, it(u, "contentType"), r);
  });
}
function c0i() {
  return Cet(b2().shape.action, "read_file");
}
function u0i() {
  return Cet(b2().shape.action, "delete");
}
function zmn() {
  return Cet(b2().shape.action, "open");
}
function _2n() {
  return Cet(b2().shape.action, "pin");
}
function JTo() {
  return Cet(b2().shape.action, "share");
}
function f0i() {
  return "version" in b2().shape;
}
function Dhl(e, n) {
  if (e?.title === void 0) return;
  if (n === void 0) return e.title;
  let r = nf(n);
  return r !== null && nf(e.url) === r ? e.title : void 0;
}
var Lhl = new Set([".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp"]);
function Cqt(e) {
  if (Y(e).mode === "plan") return "plan";
  if (v8(e)) return "cowork_no_surface";
  if (fS(e)) return "no_surface";
  return null;
}
function x(e, n, r) {
  let o = r
      ? "Copying from this artifact is"
      : e.ruleValue.toolName === Kn
        ? "Artifact reads are"
        : "Reading this artifact is",
    i = n === "" ? "" : ` \u2014 ${n}`;
  return `${o} blocked by ${Xst(e)}${i}`;
}
function g5(e, n = "", r = !1) {
  return { behavior: "deny", message: `${x(e, n, r)}.`, decisionReason: { type: "rule", rule: e } };
}
function NSe(e, n, r, o, i) {
  let l = m$(Y(e), n, r, "deny", i);
  return l === null ? void 0 : new _t(x(l, o, i.copySource === !0), "read_denied");
}
function m1e(e) {
  return e.ruleValue.toolName === Kn
    ? ` (your ${Kn} ask rule covers artifact reads)`
    : ` (your ${e.ruleValue.toolName} ask rule covers this url)`;
}
function QTo(e) {
  if (!GOt() || e === null || e === void 0) return !1;
  if (e.action !== void 0 && e.action !== "publish") return !1;
  let n = UFt(e);
  if (n !== void 0) return k(n) && n.room !== void 0;
  let r = nL(e);
  if (r !== void 0) {
    let l = Yn(r);
    return l !== null && Ieo(l.slug);
  }
  let o = typeof e.url === "string" ? Yn(e.url) : null,
    i;
  try {
    i = o !== null ? sn(o.slug) : typeof e.file_path === "string" ? uno(Dt(e.file_path)) : void 0;
  } catch {
    i = void 0;
  }
  return i?.capabilities?.room !== void 0;
}
var jks = { threadIds: new Set(), commentIds: new Set() };
function p0i(e) {
  return { url: ak(e.slug), release: e.current };
}
function zX(e) {
  let n = typeof e === "string" ? Yn(e) : null;
  if (!n) throw new _t(`not an artifact URL: ${qK(String(e))}`, "invalid_url");
  return n;
}
function rSr(e, n, r, o) {
  if (!De(r) || !Fks(r)) return;
  let { writes: i, ...l } = r;
  for (let [a, u] of HSe(r).entries()) {
    let d = wzo(
      n,
      e,
      {
        ...l,
        db_op: u.op,
        collection: u.collection,
        doc_id: u.docId,
        ...(u.data !== void 0 && { data: u.data }),
        ...(u.filePath !== void 0 && { file_path: u.filePath }),
      },
      o,
    );
    if (d) return { index: a, rule: d };
  }
  return;
}
function Wks(e, n, r, o) {
  if (!De(r) || r.db_op !== aD) return;
  return wzo(n, e, { ...r, db_op: "update" }, o) ?? void 0;
}
function b8(e) {
  return e.ruleValue.ruleContent === void 0
    ? e.ruleValue.toolName
    : `${e.ruleValue.toolName}(${XTo(e)})`;
}
function sSr(e, n, r) {
  let o = rSr(e, n, r, "deny");
  return o === void 0
    ? void 0
    : {
        behavior: "deny",
        message: `Permission to use ${Jt} has been denied by your rule ${b8(o.rule)} (writes[${o.index}] of this batch matches it), so nothing in the batch was written.`,
        decisionReason: { type: "rule", rule: o.rule },
      };
}
function Hhl(e, n, r) {
  let o = Wks(e, n, r, "deny");
  return o === void 0
    ? void 0
    : {
        behavior: "deny",
        message: `Permission to use ${Jt} has been denied by your rule ${b8(o)} (a str_replace is an update of one field), so nothing was written.`,
        decisionReason: { type: "rule", rule: o },
      };
}
function Nhl(e, n, r, o) {
  let i = rSr(e, r, o, "ask");
  if (i === void 0 || typeof o !== "object" || o === null) return;
  let l = Reflect.get(o, "url"),
    a = typeof l === "string" ? Yn(l) : null;
  return {
    behavior: "ask",
    message: `Claude wants to write a batch to this artifact's database, and writes[${i.index}] matches your ask rule ${b8(i.rule)} \u2014 the full permission check could not complete, so approving covers only this call.`,
    updatedInput: { ...o, [Ib]: !1, [MN]: a === null ? null : lv(a, n) },
    suppressAlwaysAllowRule: !0,
    decisionReason: { type: "rule", rule: i.rule },
  };
}
function LF(e, n) {
  let r = sn(e.slug);
  if (y_a(r))
    return {
      behavior: "deny",
      message: `${n}. ${Bse}.`,
      decisionReason: { type: "other", reason: mya },
      toolResultRemedy: q0("restricted_sandbox"),
    };
  if (!g8e(r)) return null;
  return {
    behavior: "deny",
    message: `${bo(e)}: ${mto}. ${n}; tell the user.`,
    decisionReason: { type: "other", reason: pya },
    toolResultRemedy: q0("other_org"),
  };
}
function m0i(e, n) {
  let r = LF(e, n);
  if (r !== null) return r;
  if (!Y9(sn(e.slug))) return null;
  return {
    behavior: "deny",
    message: `${bo(e)}: ${hya}. ${n}; tell the user.`,
    decisionReason: { type: "other", reason: gya },
  };
}
function ZTo(e, n, r) {
  let o = h1e(e, n, ["action", "url"]);
  if (o !== void 0) return o;
  if (r === void 0) {
    if (e === "status") return { result: !0 };
    if (e === "verify") return { result: !0 };
    return {
      result: !1,
      message: `action "${e}" requires \`url\` \u2014 the artifact's claude.ai URL (find it with action: "list" or action: "status").`,
      errorCode: 7,
    };
  }
  let i = h5(r);
  if (i) return i;
  let l = V0(r);
  if (!l.ok) return { result: !1, message: l.message, errorCode: l.errorCode };
  return { result: !0 };
}
Eod({
  addOpenedFrameRow: ZLi,
  forgetArtifactDeletedThroughMcp: I,
  markFrameOpenOutcome: qTo,
  derivePublishContext: nQ,
  surfacePublishedArtifact: Umn,
});
var $mn = 64,
  z = 15000,
  K = 65536;
async function Thl(e, n, r, o) {
  let i = le(),
    l = i.accountEpoch,
    a = i.profileIdsForgets.get(e) ?? 0,
    u;
  try {
    u = await Hh.postRelayBound(
      `/api/frame/user/profiles/${encodeURIComponent(e)}`,
      { ids: n },
      {
        refreshOAuth: !0,
        credentials: o,
        headers: Lh(),
        timeout: z,
        maxContentLength: K,
        signal: r,
      },
    );
  } catch (c) {
    if (Mc(c)) throw c;
    return { ok: !1 };
  }
  if (!u.ok) return { ok: !1 };
  let d = () => le() === i && i.accountEpoch === l && (i.profileIdsForgets.get(e) ?? 0) === a;
  if (!u.fromFrame || u.status < 200 || u.status >= 300) {
    if (u.fromFrame && d() && u.status === 403 && k(u.data) && u.data.error === "not_declared")
      i.profileIdsServed.set(e, !1);
    return { ok: !1 };
  }
  let f = k(u.data) ? u.data.profiles : void 0;
  if (!k(f)) return { ok: !1 };
  let p = new Set(n),
    g = {};
  for (let [c, R] of Object.entries(f)) {
    if (!p.has(c)) continue;
    let h = XLi(R);
    if (h.name !== void 0 || h.guest === !0) g[c] = h;
  }
  if (d())
    i.profileIdsServed.set(e, !0), Q(e, { ...Object.fromEntries(n.map((c) => [c, {}])), ...g });
  return { ok: !0, profiles: g };
}
function XLi(e) {
  if (!k(e)) return {};
  let n = Kzo(e.name);
  return { ...(n !== void 0 && { name: n }), ...(e.guest === !0 && { guest: !0 }) };
}
var X = 512;
function q(e, n) {
  return `${e}\x00${n}`;
}
function Q(e, n) {
  let r = le().profileNames;
  for (let [o, i] of Object.entries(n)) {
    let l = q(e, o);
    r.delete(l), r.set(l, i.name === void 0 ? { ...i, at: Date.now() } : i);
  }
  while (r.size > X) {
    let o = r.keys().next().value;
    if (o === void 0) break;
    r.delete(o);
  }
}
export {
  $mn,
  Thl,
  XLi,
  JLi,
  QLi,
  Umn,
  Ahl,
  g2n,
  lv,
  ZLi,
  qTo,
  Bmn,
  Dks,
  e0i,
  Lks,
  jmn,
  Hks,
  YTo,
  eSr,
  Aqt,
  h5,
  Dpe,
  Nks,
  t0i,
  HSe,
  n0i,
  o0i,
  Fks,
  XTo,
  nL,
  Wmn,
  tSr,
  $ks,
  bmt,
  r0i,
  s0i,
  Chl,
  Gmn,
  y2n,
  i0i,
  Uks,
  Rhl,
  xhl,
  Phl,
  Ohl,
  a0i,
  Bks,
  nSr,
  R4e,
  oSr,
  Ihl,
  l0i,
  Mhl,
  d0i,
  c0i,
  u0i,
  zmn,
  _2n,
  JTo,
  f0i,
  Dhl,
  Lhl,
  Cqt,
  g5,
  NSe,
  m1e,
  QTo,
  jks,
  p0i,
  zX,
  rSr,
  Wks,
  b8,
  sSr,
  Hhl,
  Nhl,
  LF,
  m0i,
  ZTo,
};
