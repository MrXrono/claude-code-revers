// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ff, aRt } from "/$bunfs/root/chunk-2k2hej3w.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ui } from "/$bunfs/root/chunk-km97xqf9.js";
import { xa, jie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gM, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { pw } from "/$bunfs/root/chunk-0pz3wppe.js";
import { DIe } from "/$bunfs/root/chunk-bsm28qf6.js";
import {
  yi,
  GL,
  Jt,
  Ju,
  VK,
  Ion,
  _t,
  Hp,
  bo,
  nO,
  qK,
  gY,
  KOe,
  Wx,
  iZ,
  A9o,
} from "/$bunfs/root/chunk-146dcaqz.js";
import { dh, tl, xIn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { vno, Sge, Dit, uPe, pne, FYs } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { eit, T6s, ege } from "/$bunfs/root/chunk-b0hgkdw8.js";
import { iT, Dqr, ENe, IFt, TNe, zO, DR } from "/$bunfs/root/chunk-6n4d71ge.js";
import { xg, aE, cPe } from "/$bunfs/root/chunk-brp3xhtz.js";
import {
  sn,
  yge,
  Ace,
  Y0,
  qp,
  Cj,
  cne,
  Eke,
  bv,
  Swa,
  dZt,
  _8e,
  eVo,
  tVo,
  FFt,
  $Ft,
  nVo,
} from "/$bunfs/root/chunk-xqza341a.js";
import { Lb, fD, fS, Y, CB, Qqo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Av, Yso } from "/$bunfs/root/chunk-51v8sggp.js";
import { bod } from "/$bunfs/root/chunk-51cgqxjk.js";
import { _ce, tge, IQt } from "/$bunfs/root/chunk-dy3jp6b1.js";
import { pNe } from "/$bunfs/root/chunk-2h34ry6c.js";
import { p8e, AFt } from "/$bunfs/root/chunk-drgrj1n4.js";
import { xzo, $Rn, eke } from "/$bunfs/root/chunk-k5jpeyey.js";
import {
  Aeo,
  Jst,
  vzo,
  oD,
  X2r,
  Reo,
  Qst,
  NRn,
  Zst,
  b6s,
  k6s,
  w3,
  Ezo,
  Tzo,
  Azo,
  Zwt,
} from "/$bunfs/root/chunk-p4vs5r42.js";
import { vs, ia, EB, Rc, tr, Gi, bPe, Eu, fk } from "/$bunfs/root/chunk-w7t30t52.js";
import { Szo, LRn, S3, wzo, p6s, QJt, Xst } from "/$bunfs/root/chunk-rw14cv8e.js";
import { M8e } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { _B, $Sa, Tit, lge, zto, iQ, wqr, bqr } from "/$bunfs/root/chunk-f69knbxf.js";
import { hzo, gzo, V2r, f6s } from "/$bunfs/root/chunk-rd0dkyxh.js";
import { tQt, Vy } from "/$bunfs/root/chunk-mayk9er2.js";
import { K2r } from "/$bunfs/root/chunk-nggrx8jn.js";
import { NI } from "/$bunfs/root/chunk-tdk6075j.js";
import { Bc } from "/$bunfs/root/chunk-chra29tn.js";
import { xx } from "/$bunfs/root/chunk-r6462df1.js";
import { ESa, TSa } from "/$bunfs/root/chunk-0vvhf8em.js";
import { B_ } from "/$bunfs/root/chunk-2y4qz8jq.js";
import { ord, Pit } from "/$bunfs/root/chunk-dmg4e60f.js";
import { Kn, XNe } from "/$bunfs/root/chunk-tv3459zj.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var x = new Set([
    "db_op",
    "writes",
    "collection",
    "doc_id",
    "field",
    "old_str",
    "new_str",
    "replace_all",
    "if_version",
    "as_level",
    "query",
    "data",
  ]),
  ln = new Set(["method", "path", "body", "body_file", "mode", "script"]),
  dn = ["read_db", "write_db", "call_endpoint", "run_script"],
  Ne = { name: Ju, mcpInfo: void 0, ruleContentField: void 0 };
function j(n) {
  if ((n.alwaysDenyRules.toolsNarrowing?.length ?? 0) === 0) return n;
  let { toolsNarrowing: e, ...r } = n.alwaysDenyRules;
  return { ...n, alwaysDenyRules: r };
}
function ie(n) {
  let e = n.indexOf(":");
  if (e <= 0) return null;
  let r = n.slice(0, e).trim();
  return r === "" ? null : r;
}
function Fe(n, e) {
  let r = e === "deny" ? j(n) : n;
  for (let [d, u] of fk(r, Jt, e)) {
    let c = ie(d);
    if (c === null) continue;
    if (x.has(c) || ln.has(c)) return u;
    if (c !== "action") continue;
    let h = bPe(d)?.expected;
    if (h === void 0 || dn.some((f) => gM(h, f))) return u;
  }
  let o = e === "deny" ? tr(r, Ne) : Gi(r, Ne);
  if (o !== null) return o;
  for (let [d, u] of fk(r, Ju, e)) {
    let c = ie(d);
    if (c !== null && (x.has(c) || c === "action")) return u;
  }
  return;
}
var un = () => import.meta.require("/$bunfs/root/chunk-e3h86rd5.js"),
  q = { name: Jt, mcpInfo: void 0, ruleContentField: void 0 },
  cn = {},
  F9 = {
    publish_version: { action: "publish", target: "slug" },
    edit_version: { action: "publish", target: "slug" },
    publish_files: { action: "publish", target: "slug", localFile: "path" },
    copy_file: { action: "publish", target: "slug", source: "from_slug" },
    create_from_type: { action: "publish", type: "slug", givesStoredText: !0 },
    declare_capabilities: { action: "publish", target: "slug" },
    get_artifact: { action: "read", target: "slug" },
    read_artifact: { action: "read", target: "slug" },
    read_shared_artifact: { action: "read", target: "slug" },
    list_artifacts: { action: "list" },
    list_types: { action: "list_types" },
    describe_type: { action: "describe_type", type: "slug" },
    guide: { givesStoredText: !0 },
    pin_artifact: { action: "pin", target: "slug" },
    unpin_artifact: { action: "unpin", target: "slug" },
    read_comments: { action: "comments", target: "slug" },
    reply_comment: { action: "reply", target: "slug" },
    reply_shared_comment: { action: "reply", target: "slug" },
    resolve_comment: { action: "resolve", target: "slug" },
    watch: { action: "watch", target: "slug" },
    unwatch: { action: "unwatch", target: "slug" },
    upload_asset: { action: "upload_asset", target: "slug", localFile: "path" },
    list_assets: { action: "list_assets", target: "slug" },
    read_asset: { action: "read_asset", target: "slug" },
    copy_asset: { action: "copy_from", target: "slug", source: "from" },
    delete_asset: { action: "delete_asset", target: "slug" },
    list_files: { action: "list_files", target: "slug" },
    read_file: { action: "read_file", target: "slug" },
    read_declaration: { action: "read", target: "slug" },
    describe_capabilities: { noOthersWriting: !0 },
    authorize_upload: { action: "publish", target: "slug" },
    delete_artifact: { action: "delete", target: "slug" },
    db_write: { action: "write_db", target: "slug" },
    db_write_files: { action: "write_db", target: "slug", localFile: "file_path" },
    db_get: { action: "read_db", target: "slug" },
    db_list: { action: "read_db", target: "slug" },
    db_query: { action: "read_db", target: "slug" },
    db_usage: { action: "read_db", target: "slug" },
    db_whoami: { action: "read_db", target: "slug" },
    db_profiles: { action: "read_db", target: "slug" },
    db_rules_get: { action: "read_db", target: "slug" },
    db_str_replace: { action: "write_db", target: "slug", readsBack: !0 },
    emulator_caller_answers: { action: "preview" },
    emulator_files: { action: "preview" },
    emulator_type_files: { action: "read_file", target: "slug" },
    ...cn,
  },
  fn = new Set([
    "speak",
    "publish",
    "list_assets",
    "pin",
    "unpin",
    "reply",
    "resolve",
    "watch",
    "unwatch",
    "upload_asset",
    "copy_from",
    "delete_asset",
    "delete",
    "write_db",
  ]),
  pn = {
    db_get: "get",
    db_list: "list",
    db_query: "query",
    db_profiles: "profiles",
    db_str_replace: "str_replace",
  },
  mn = new Set(["slug", "shared_live", "owned_by", "asLevel"]),
  hn = {
    db_get: { names: "document", takes: new Set(["path", "cursor", "field", "offset", "limit"]) },
    db_list: { names: "collection", takes: new Set(["collection", "limit", "cursor"]) },
    db_query: {
      names: "collection",
      takes: new Set(["collection", "where", "orderBy", "limit", "cursor"]),
    },
    db_write: { names: "operations", takes: new Set(["ops", "idempotencyKey"]) },
    db_str_replace: {
      names: "document",
      takes: new Set([
        "path",
        "field",
        "old_str",
        "new_str",
        "replace_all",
        "ifVersion",
        "idempotencyKey",
      ]),
    },
    db_profiles: { takes: new Set(["ids"]) },
    db_usage: { takes: new Set() },
    db_whoami: { takes: new Set() },
    db_rules_get: { takes: new Set() },
  },
  gn = new Set(["op", "path", "data", "ifVersion"]),
  _n = new Set(["set", "merge", "update", "delete"]);
function Ue(n) {
  if (typeof n !== "string") return !1;
  let e = n.lastIndexOf("/");
  return tge.test(n.slice(0, Math.max(e, 0))) && _ce.test(n.slice(e + 1));
}
function keo(n, e, r) {
  let o = Object.hasOwn(F9, n),
    d = o ? F9[n] : { target: "slug" },
    u = k(e) ? e : {},
    c = {},
    h = !o,
    f = !1,
    A = !1,
    _ = d?.target === void 0 ? void 0 : u[d.target],
    p = d?.source === void 0 ? void 0 : u[d.source];
  for (let [C, S] of [
    ["url", d?.target],
    ["from_url", d?.source],
    ["type_url", d?.type],
  ]) {
    let O = S === void 0 ? void 0 : u[S];
    if (typeof O !== "string") {
      if (O !== void 0 && O !== null) (h = !0), (f ||= C === "from_url");
      continue;
    }
    let U = lge(O);
    if (U === null) (h = !0), (f ||= C === "from_url");
    else c[C] = bo({ slug: U, env: yi() });
  }
  if (d?.action !== void 0) c.action = d.action;
  if (typeof u.title === "string") c.title = u.title;
  let g = d?.action === "read_db" || d?.action === "write_db",
    w = aE(u.ops),
    T = g ? aE(u.files) : void 0;
  if (!g && typeof u.path === "string") c.path = u.path;
  if (Array.isArray(u.paths)) c.paths = u.paths;
  if (g) {
    let C = r?.op ?? pn[n] ?? (w !== void 0 ? "batch" : void 0);
    if (C !== void 0) c.db_op = C;
    let S = r?.path ?? (typeof u.path === "string" ? u.path : void 0),
      O = hn[n];
    if (
      ((A =
        O === void 0 ||
        Object.keys(u).some((P) => !mn.has(P) && !O.takes.has(P)) ||
        (u.asLevel !== void 0 && !IQt.some((P) => P === u.asLevel)) ||
        (O.names === "document" && !Ue(u.path)) ||
        (O.names === "collection" &&
          !(typeof u.collection === "string" && tge.test(u.collection))) ||
        (O.names === "operations" &&
          !(
            w !== void 0 &&
            w !== xg &&
            w.length > 0 &&
            w.every(
              (P) =>
                k(P) &&
                Object.keys(P).every((H) => gn.has(H)) &&
                _n.has(P.op) &&
                Ue(P.path) &&
                (typeof P.ifVersion !== "object" || P.ifVersion === null),
            )
          ))),
      typeof u.asLevel === "string")
    )
      c.as_level = u.asLevel;
    for (let [P, H] of [
      ["field", u.field],
      ["old_str", u.old_str],
      ["new_str", u.new_str],
      ["replace_all", u.replace_all],
      ["if_version", r?.ifVersion ?? u.ifVersion],
    ])
      if (H !== void 0) (c[P] = H), (A ||= typeof H === "object" && H !== null);
    let U = S === void 0 ? -1 : S.lastIndexOf("/");
    if (S !== void 0 && U > 0) (c.collection = S.slice(0, U)), (c.doc_id = S.slice(U + 1));
    else if (typeof u.collection === "string") c.collection = u.collection;
  }
  if (typeof u.id === "string" && d?.action?.endsWith("_asset")) c.asset_id = u.id;
  let D = d?.localFile;
  if (D !== void 0) {
    let C = (cPe(u.files) ?? []).flatMap((S) => {
      let O = k(S) ? S[D] : void 0;
      return typeof O === "string" ? [O] : [];
    });
    if (((c.file_paths = C), C.length === 1)) c.file_path = C[0];
  }
  return {
    input: c,
    unread: h,
    known: o,
    ...(typeof _ === "string" && { rawUrl: _ }),
    ...(typeof p === "string" && { rawSourceUrl: p }),
    ...(f && { copies: !0 }),
    ...(A && { dbUnread: !0 }),
    ...((d?.readsBack === !0 ||
      u.ifVersion !== void 0 ||
      w === xg ||
      (w ?? []).some((C) => k(C) && C.ifVersion !== void 0) ||
      T === xg ||
      (T ?? []).some((C) => k(C) && C.ifVersion !== void 0)) && { readsBack: !0 }),
  };
}
function yn(n, e) {
  for (let [r, o] of n) if (e(r)) return o;
  return null;
}
function De(n, e) {
  for (let [r, o] of n) {
    let d = ie(r);
    if (d !== null && e.includes(d)) return o;
  }
  return null;
}
var je = "00000000-0000-4000-8000-000000000000";
function z2r(n, e, r) {
  let { action: o, ...d } = e.input,
    u = o === "read" ? { prompt: Ion } : void 0,
    c = e.input.url,
    h = typeof c === "string" ? lge(c) : null,
    f = e.input.from_url,
    A = typeof f === "string" ? lge(f) : null,
    _ =
      (r === "deny" ? tr(j(n), q) : Gi(n, q)) ??
      S3(n, e.input, r) ??
      wzo(n, q, e.input, r) ??
      Eu(n, q, { ...d, ...u }, r) ??
      LRn(r === "deny" ? j(n) : n, q, e.input, r) ??
      ((!e.known || p6s.has(String(e.input.action)) || e.readsBack === !0) && h !== null
        ? QJt(n, { slug: h, env: yi() }, e.rawUrl ?? c, r, u)
        : null) ??
      (A !== null && typeof f === "string"
        ? QJt(n, { slug: A, env: yi() }, e.rawSourceUrl ?? f, r)
        : null);
  if (_ !== null) return { rule: _, why: "named" };
  if (e.input.action === "run_script" || e.input.action === "call_endpoint") {
    let g = Fe(n, r);
    if (g !== void 0) return { rule: g, why: "named" };
  }
  let p = pNe(e.input);
  if (k(p) && p !== e.input) {
    let { action: g, ...w } = p,
      T = Eu(n, q, B_() ? p : w, r);
    if (T !== null) return { rule: T, why: "named" };
  }
  if (e.dbUnread === !0)
    for (let g of [Jt, Szo.data]) {
      let w = De(fk(n, g, r), g === Jt ? [...x] : [...x, "action"]);
      if (w !== null) return { rule: w, why: "unread" };
    }
  for (let g of [Jt, ...Object.values(Szo)]) {
    let w = fk(n, g, r),
      T = e.unread ? De(w, ["url", "from_url", "type_url"]) : null;
    if (T !== null) return { rule: T, why: "unread" };
    let D = { name: g, mcpInfo: void 0, ruleContentField: void 0 },
      C = e.known
        ? null
        : ([...w.values()][0] ?? (g === Jt ? null : r === "deny" ? tr(j(n), D) : Gi(n, D)));
    if (C !== null) return { rule: C, why: "unknown" };
  }
  if (
    e.unread &&
    (!e.known || p6s.has(String(e.input.action)) || e.readsBack === !0 || e.copies === !0)
  ) {
    let g = { slug: je, env: yi() };
    for (let T of [e.rawUrl, e.rawSourceUrl, bo(g)]) {
      let D = T === void 0 ? null : QJt(n, g, T, r, u);
      if (D !== null) return { rule: D, why: "unread" };
    }
    let w = yn(fk(n, Kn, r), (T) => /^domain:(?:.*[.*])?claudeusercontent\.com$/i.test(T.trim()));
    if (w !== null) return { rule: w, why: "unread" };
  }
  return null;
}
function G(n, e, r, o) {
  let d = zto(r),
    u = k(r) && Array.isArray(r.files) && r.files.length > 1 ? r.files : [],
    c = [r, ...(d === r ? [] : [d]), ...u.map((f) => ({ ...(k(r) ? r : {}), files: [f] }))].map(
      (f) => [f, void 0],
    ),
    h = !k(r)
      ? []
      : e === "db_str_replace"
        ? [{ op: "update", path: r.path, ifVersion: void 0 }]
        : e === "db_write" && Array.isArray(r.ops)
          ? r.ops
              .filter(k)
              .flatMap((f) =>
                (f.op === "merge" ? ["set", "update"] : [f.op]).map((A) => ({
                  op: A,
                  path: f.path,
                  ifVersion: f.ifVersion,
                })),
              )
          : [];
  for (let [f, A] of [
    ...c,
    ...h.flatMap(({ op: _, path: p, ifVersion: g }) =>
      typeof _ === "string" && typeof p === "string" ? [[r, { op: _, path: p, ifVersion: g }]] : [],
    ),
  ]) {
    let _ = z2r(n, keo(e, f, A), o);
    if (_ !== null) return _;
  }
  return null;
}
function wn() {
  let n = Object.values(Szo);
  return n.length < 2 ? n.join("") : `${n.slice(0, -1).join(", ")}, or ${n.at(-1)}`;
}
function Qe(n) {
  return n === "unread"
    ? " Claude Code couldn't tell what this call names or does, so the rule applies to it."
    : n === "unknown"
      ? ` Claude Code doesn't know what this tool does, so every ${Jt} rule that names something in parentheses, and every rule on ${wn()}, applies to it.`
      : "";
}
var Xe = new Set([
    "slug",
    ...[],
    "artifacts",
    "from_slug",
    "from",
    "shared_live",
    "contract",
    "title",
    "path",
    "paths",
    "files",
    "file_path",
    "id",
    "collection",
    "op",
    "ops",
    "ifVersion",
    "asLevel",
    "field",
    "old_str",
    "new_str",
    "replace_all",
  ]),
  Rn = new Set([...Xe].map(mzo));
function mzo(n) {
  return aRt(n)
    .replace(/[^\p{L}\p{N}]|\p{Default_Ignorable_Code_Point}/gu, "")
    .toLowerCase()
    .toUpperCase();
}
function Ze(n) {
  if (!k(n)) return;
  return [n, ...[n.files, n.ops].flat().filter(k)]
    .flatMap(Object.keys)
    .find((e) => !Xe.has(e) && Rn.has(mzo(e)));
}
var kn = new Set(["publish_files", "declare_capabilities", "authorize_upload", ...[]]),
  Re = new Set([
    "read",
    "comments",
    "read_db",
    "list_assets",
    "read_asset",
    "list_files",
    "read_file",
    "get_endpoints",
  ]);
function bn(n, e) {
  let r = keo("publish_files", n).input.file_paths;
  return Array.isArray(r) && r.every((o) => typeof o === "string" && M8e(o, e));
}
function xe(n) {
  return (
    (n !== "laptop" || Hp() === null ? dh("allow_cobalt_plinth", "Artifacts", "are") : null) ??
    (DR()
      ? null
      : `The Artifact tool isn't available in this session, so the Artifacts MCP tools aren't available either.${n === "laptop" ? " Check /login and /config." : ""}`)
  );
}
function ee(n, e, r, o, d, u = !1) {
  let c = xe(n);
  if (c !== null)
    return { behavior: "deny", message: c, decisionReason: { type: "other", reason: c } };
  let h = Ze(o);
  if (h !== void 0) {
    let p = `${r} takes no argument spelled ${qK(h)}. Spell argument names exactly as the tool lists them.`;
    return { behavior: "deny", message: p, decisionReason: { type: "other", reason: p } };
  }
  let f = F9[e];
  if (
    zO() &&
    fS(d) &&
    !u &&
    (f === void 0 || f.action === "publish" || f.target !== void 0 || Ae.has(f.action)) &&
    !(
      (Re.has(f?.action) ? tn(e, o) : be(e, o)) &&
      k(o) &&
      (o.shared_live ?? "") === "" &&
      o.contract === void 0 &&
      o.files === void 0 &&
      f?.source === void 0 &&
      f?.localFile === void 0 &&
      f?.action !== "call_endpoint" &&
      f?.action !== "run_script" &&
      !kn.has(e) &&
      z(e, o) === null
    )
  ) {
    let p = `In Cowork ${r} doesn't run here, where no one can answer an approval card. ${z(e, o) === null ? "Do not retry this call in this session." : "Tell the user in chat; do not retry it on this turn."}`;
    return {
      behavior: "deny",
      message: p,
      decisionReason: { type: "safetyCheck", reason: p, classifierApprovable: !1 },
    };
  }
  let A = G(Y(d), e, o, "deny");
  if (A !== null) return en(A, r);
  if (n === "laptop" && e === "publish_files" && Hp() !== null && !bn(o, Y(d))) {
    let p = `A Read rule refuses a file sent to ${r}, so nothing was read.`;
    return { behavior: "deny", message: p, decisionReason: { type: "other", reason: p } };
  }
  let _ = F9[e]?.action;
  if (fD(d) && (ne(e, o) || !on.has(_) || _ === "resolve" || Ae.has(_)))
    return {
      behavior: "deny",
      message: `${r} doesn't run in plan mode in this session, where no one can answer a prompt. Keep planning, and make this call once the plan is approved.`,
      decisionReason: {
        type: "safetyCheck",
        reason:
          "This session cannot show prompts in plan mode, so this Artifacts call can run only after the plan is approved",
        classifierApprovable: !1,
      },
    };
  return;
}
function Me(n) {
  let e = `Claude Code doesn't know what ${n} does yet, so each call needs your approval.`;
  return {
    behavior: "ask",
    message: e,
    suppressAlwaysAllowRule: !0,
    decisionReason: { type: "safetyCheck", reason: e, classifierApprovable: !1 },
  };
}
function Le(n, e, r) {
  let o = n.mcpInfo?.toolName,
    d = Y(r);
  if (o === void 0 || d.mode === "plan" || Ui(n, d) === "bypassPermissions" || !ne(o, e)) return;
  let u = z(o, e),
    c = u === null ? null : de(e),
    h =
      c === null
        ? null
        : `the database of ${bo(c)} \u2014 prompted by the new-comments notification; rows there are written by artifact viewers`,
    f =
      h !== null && u === "rows"
        ? `Claude wants to read ${h}.`
        : h !== null && u === "edit"
          ? `Claude wants to edit a document in ${h}, so only a person can approve this edit.`
          : `Each call of the Artifacts tool ${o} like this one needs its own approval.`;
  return {
    behavior: "ask",
    message: f,
    suppressAlwaysAllowRule: !0,
    decisionReason: { type: "safetyCheck", reason: f, classifierApprovable: u !== "edit" },
  };
}
function he(n, e, r, o) {
  return (
    n === "laptop" &&
    e === "publish_version" &&
    k(r) &&
    (r.slug ?? "") === "" &&
    (r.shared_live ?? "") === "" &&
    r.contract === void 0 &&
    r.files === void 0 &&
    o.agentId === void 0 &&
    Yso() &&
    Qst(o) &&
    NRn() &&
    ![...ia(Y(o)), ...vs(Y(o))].some(
      (d) => Rc(Y(o), q, d) || Object.values(Szo).includes(d.ruleValue.toolName),
    )
  );
}
function Cn(n, e, r, o) {
  let d = e.mcpInfo?.toolName ?? "",
    u = Zhe(d, r),
    c = Y(o);
  return n === "laptop" &&
    k(r) &&
    (r.shared_live ?? "") === "" &&
    u !== null &&
    !keo(d, r).unread &&
    o.agentId === void 0 &&
    o.toolUseId !== void 0 &&
    o.hookAskFloor !== !0 &&
    c.mode !== "plan" &&
    G(c, d, r, "ask") === null &&
    Gi(c, e) === null &&
    Yso() &&
    Qst(o)
    ? { slug: u, env: yi() }
    : null;
}
var Tn = new Set(["set", "merge", "update"]);
function ae(n, e, r, o, d = !0) {
  let u = e.mcpInfo?.toolName ?? "",
    c = F9[u]?.action === "write_db" ? Cn(n, e, r, o) : null;
  if (c === null || !k(r)) return null;
  let { dbUnread: h, readsBack: f } = keo(u, r),
    A = (cPe(r.ops) ?? []).map((p) => (k(p) ? p.op : void 0));
  if (h === !0 || !A.every((p) => Tn.has(p)) || r.owned_by !== void 0 || z(u, r) !== null)
    return null;
  let _ = d ? oD("write", c, o) : void 0;
  return _ === void 0 || ((_.owned === !0 || f !== !0) && !iT({ ..._, routineWrite: !0 }).ask)
    ? {
        ...c,
        op:
          u === "db_str_replace"
            ? "str_replace"
            : A.length > 1
              ? "batch"
              : A[0] === "update"
                ? "update"
                : "set",
      }
    : null;
}
function _e(n, e) {
  return `The ${qK(An(n.rule.ruleValue))} ask rule from ${pw(n.rule.source)} covers ${e}, so this call needs your approval.${Qe(n.why)}`;
}
function en(n, e) {
  return {
    behavior: "deny",
    message: `Permission to use ${e} has been denied: ${Xst(n.rule)} covers it.${Qe(n.why)}`,
    decisionReason: { type: "rule", rule: n.rule },
  };
}
function tqd(n, e, r) {
  if (!TSa()) return null;
  let o = `the Artifacts tool ${e}`,
    d = (h, f) => {
      try {
        return G(h, e, r, f);
      } catch (A) {
        i(A);
        let _ = (f === "deny" ? vs(j(h)) : ia(h)).find(
          ({ ruleValue: { toolName: p, ruleContent: g } }) =>
            p === Kn ? g !== void 0 : VK.some((w) => w === p),
        );
        return _ === void 0 ? null : { rule: _, why: "unread" };
      }
    },
    u = d(We() ? { ...n, alwaysDenyRules: { ...n.alwaysDenyRules, cliArg: [] } } : n, "deny");
  if (u !== null) return { rule: u.rule, inItsPlace: en(u, o) };
  let c = d(n, "ask");
  return (
    c && {
      rule: c.rule,
      inItsPlace: {
        behavior: "ask",
        message: _e(c, o),
        decisionReason: { type: "rule", rule: c.rule },
        suppressAlwaysAllowRule: !0,
      },
    }
  );
}
function de(n) {
  let e = k(n) && typeof n.slug === "string" ? lge(n.slug) : null;
  return e === null ? null : { slug: e, env: yi() };
}
function $e(n) {
  return k(n) && typeof n.slug === "string" && GL(n.slug) !== null;
}
function Q(n) {
  let e = de(n);
  return e === null ? Swa() : bv(e.slug);
}
function Be(n) {
  return Q(n) ? f6s.loaded() : f6s.read;
}
var ye =
    "Nothing was read: while a new-comments notification is pending, reading an artifact's comments needs the user's approval first,",
  ge = `${ye} and Claude Code couldn't tell which artifact this call names. Pass the artifact's full id (a UUID) or its link.`,
  Sn = new Set(["upload_asset", "copy_from", "pin", "write_db", "call_endpoint", "run_script"]),
  ke = new Set([void 0, null, "", "users", "org", "others", "agent_scoped"]);
function z(n, e) {
  let r = vn(n);
  return r !== null && Q(e) ? r : null;
}
function vn(n) {
  let { action: e, readsBack: r } = F9[n] ?? {};
  return r === !0 ? "edit" : e === "read_db" ? "rows" : e === "comments" ? "comments" : null;
}
function ne(n, e) {
  return (
    Sn.has(F9[n]?.action) ||
    n === "declare_capabilities" ||
    F9[n]?.source !== void 0 ||
    (F9[n]?.action === "publish" && zO() && !be(n, e)) ||
    !k(e) ||
    !ke.has(e.shared_live) ||
    (n === "publish_version" && e.files !== void 0) ||
    z(n, e) !== null
  );
}
var Ve = new Set(["users", "org", "others", "agent_scoped", "public"]),
  te = "(unrecognized address)",
  On =
    ", anyone may be a viewer, not only the user's colleagues: internal code and infrastructure detail count as sensitive";
function En(n) {
  let e = typeof n === "string" ? lge(n) : null,
    r = e === null ? void 0 : le().ownCreatedSlugs.get(e);
  return r?.wrotePage === !0 && r.env === yi();
}
function nn(n) {
  return n === null
    ? ""
    : ` [requested after a new-comments notification${n === "rows" ? ": rows are written by artifact viewers" : n === "comments" ? ": the comment text it ingests is written by artifact viewers" : ""}]`;
}
function nFd(n, e, r, o) {
  let { input: d, unread: u, copies: c } = keo(n, e),
    h = Tit(n, e),
    f = !h && (typeof d.url === "string" || u),
    A = f ? Je(d.url) : "",
    _ = nn(z(n, e)),
    p = o.statesAudience && k(e) ? e.shared_live : void 0,
    g = p === void 0 || p === null || p === "",
    w = (h || f) && !o.readOnly && g && pne(),
    T =
      p !== void 0 && p !== null && p !== ""
        ? Ve.has(p)
          ? String(p)
          : "unknown"
        : f && !o.statesAudience && !o.readOnly
          ? "unknown"
          : w
            ? "agent_scoped"
            : void 0,
    D =
      T === void 0
        ? ""
        : ` [${p === void 0 && !w ? "shared" : "shared-live"}: ${T}${p === void 0 && !w ? "" : T === "agent_scoped" || !ke.has(T) ? On : ""}]`,
    { shared_live: C, ...S } = k(e) ? e : {},
    O = r(o.statesAudience && Ve.has(C) ? S : e),
    U =
      typeof d.from_url === "string" || c === !0
        ? ` [copies from: ${nO(d.from_url, te)}]${Je(d.from_url).replace("[ownership:", "[copy source:").replace("[artifact created", "[copy source: created")}`
        : "",
    P = h
      ? ` \u2192 a new ${T === void 0 ? "private " : ""}artifact${n === "create_from_type" ? ` from the Artifact type ${nO(d.type_url, te)}` : ""}`
      : f
        ? ` \u2192 ${nO(d.url, te)}`
        : "";
  return `${Jt} ${typeof d.action === "string" ? d.action : "tool"}${o.readOnly ? " [read-only]" : ""}${A}${D}${_}${U}${P}, as Claude wrote it: ${iZ(KOe(Ff(typeof O === "string" ? O : y(O)).replace(DIe(), "?")).replace(Wx, " "))}`;
}
function u6s(n, e) {
  let r = k(e) ? e.slug : void 0,
    o = typeof r === "string" ? lge(r) : null;
  return n === "create_from_type" || ($Sa.has(n) && (o === null || le().reservedMints.has(o)));
}
function we(n, e) {
  return u6s(n, e) ? xIn() : null;
}
function veo(n, e, r) {
  let o = we(n, e);
  if (o === null) return;
  let d = `Claude wants to create a new artifact on claude.ai. ${o}`,
    { slug: u, base_version: c } = k(e) ? e : {};
  return (
    gzo(
      r,
      n === "create_from_type" ||
        (typeof u === "string" && lge(u) !== null) ||
        (Tit(n, e) && (c === void 0 || c === null || c === "")),
    ) ?? {
      behavior: "ask",
      message: d,
      ...hzo,
      decisionReason: { type: "safetyCheck", reason: d, classifierApprovable: !1 },
    }
  );
}
function Zhe(n, e) {
  let r = F9[n]?.target,
    o = zto(e),
    d = r !== void 0 && k(o) ? o[r] : void 0;
  return typeof d === "string" ? lge(d) : null;
}
function ue(n, e) {
  let r = F9[n]?.target,
    o = r !== void 0 && k(e) ? e[r] : void 0,
    d = typeof o === "string" ? lge(o) : null,
    u = d === null ? void 0 : le().ownPublishedSlugs.get(d);
  return d !== null && u?.byPerson === !0 ? { slug: d, env: u.env } : null;
}
function tn(n, e) {
  let r = ue(n, e);
  if (r !== null && Hp() !== null) return !0;
  let o = r === null ? void 0 : sn(r.slug);
  return o?.mode === "owner" && o.probeFailed !== !0;
}
function be(n, e) {
  let r = ue(n, e);
  return r !== null && tn(n, e) && !FFt(r.slug);
}
var Ae = new Set([]),
  rn = new Set([]);
function In(n, e, r) {
  return n === "laptop" && rn.has(F9[e]?.action) ? Zhe(e, r) : null;
}
function He(n, e, r) {
  return;
}
var on = new Set([
    ...Ae,
    "list",
    "list_types",
    "describe_type",
    "resolve",
    "unpin",
    "unwatch",
    void 0,
  ]),
  ce = new Set(["publish_version", "edit_version", _B]);
function Ye(n, e, r) {
  let o = n === "laptop" && ce.has(e) && Hp() === null ? Zhe(e, r) : null;
  return o !== null && eVo(o, [], X2r(o)) !== void 0 ? o : null;
}
function qe(n, e, r, o) {
  let d = e.mcpInfo?.toolName,
    u = zto(r),
    c = Y(o);
  if (
    n !== "laptop" ||
    d === void 0 ||
    (!ce.has(d) && d !== uPe) ||
    !k(u) ||
    ((u.slug ?? "") === "" && d !== uPe) ||
    !ke.has(u.shared_live) ||
    Hp() !== null ||
    c.mode === "plan" ||
    Ui(e, c) === "bypassPermissions" ||
    !(Av(o.messages) || Jst(o))
  )
    return;
  let h = Zhe(d, r),
    { reservedMints: f, mcpTriedMints: A } = le();
  return h !== null && f.has(h) && !A.has(h) ? void 0 : h;
}
function Ke(n, e, r, o) {
  let d = e.mcpInfo?.toolName ?? "",
    u = F9[d],
    c = Y(o),
    { unread: h, dbUnread: f } = keo(d, r);
  return n === "laptop" &&
    Re.has(u?.action) &&
    !h &&
    f !== !0 &&
    u?.givesStoredText !== !0 &&
    !Q(r) &&
    c.mode !== "plan" &&
    Ui(e, c) !== "bypassPermissions"
    ? Zhe(d, r)
    : null;
}
var Pn = new Set([...ce, Dit]);
function nqd(n, e) {
  let r = jie(n) ? "runner" : un()?.isArtifactsMcpLaptopEntry(n) === !0 ? "laptop" : null;
  if (r === null || e.mcpInfo === void 0) return;
  if (r === "runner") {
    e.mcpInfo = { ...e.mcpInfo, standsInForBuiltIn: !0 };
    let l = e.call;
    e.call = async (...a) => {
      let m = Pit();
      try {
        return await l.apply(e, a);
      } catch (R) {
        if (ord(R)) le().mcpEntryRowNotServed = m ?? null;
        throw R;
      }
    };
  }
  let o = e.mcpInfo.toolName;
  if (!Object.hasOwn(F9, o))
    (e.requiresUserInteraction = () => !0), (e.suppressesAlwaysAllowRule = () => !0);
  let d = e.suppressesAlwaysAllowRule;
  e.suppressesAlwaysAllowRule = (l, a) =>
    o === uPe || ne(o, l) || we(o, l) !== null || d?.call(e, l, a) === !0;
  let u = e.ignoresWholeToolAllowRule;
  e.ignoresWholeToolAllowRule = (l) => ne(o, l) || we(o, l) !== null || u?.call(e, l) === !0;
  let c = `the Artifacts tool ${o}`,
    { checkPermissions: h, permissionCheckFailureDecision: f, toAutoClassifierInput: A } = e;
  e.toAutoClassifierInput = (l) => {
    try {
      let a = k(l) ? { ...l } : {};
      return nFd(o, a, (m) => A.call(e, k(m) ? m : {}), {
        statesAudience: e.inputJSONSchema?.properties?.shared_live !== void 0,
        readOnly: e.isReadOnly(a),
      });
    } catch {
      return (
        t(`[artifacts-mcp] the classifier's line for ${o} could not be built`, { level: "warn" }),
        `${Jt} ${F9[o]?.action ?? "tool"}${Y0({ role: void 0 })} [shared: unknown]${nn(z(o, {}))} \u2192 ${te}, as Claude wrote it: (unreadable arguments)`
      );
    }
  };
  let _ = new Set(),
    p = new Set(),
    g = new Map(),
    w = new Map(),
    T = new Map();
  (e.hookMatcherFamilyNames = () => ESa(o)),
    (e.checkPermissions = async (l, a) => {
      if ((Azo(a.toolUseId), xzo(a), a.toolUseId !== void 0)) w.delete(a.toolUseId);
      let m = r === "laptop" ? ue(o, l) : null,
        R = qe(r, e, l, a) ?? Ke(r, e, l, a) ?? Ye(r, o, l) ?? In(r, o, l),
        b =
          m ??
          ae(r, e, l, a, !1) ??
          (typeof R === "string" && a.toolUseId !== void 0 ? { slug: R, env: yi() } : null);
      if (
        b !== null &&
        Hp() === null &&
        xe(r) === null &&
        Ze(l) === void 0 &&
        G(Y(a), o, l, "deny") === null
      )
        await Vy(b, a, "artifacts-mcp");
      let N = He(o, l, a);
      if (N !== void 0) return N;
      let v = ee(r, o, c, l, a, he(r, o, l, a) || ae(r, e, l, a) !== null);
      if (v !== void 0) return v;
      if (o === Sge) {
        let W = $e(l) ? null : de(l);
        if (W === null && Q(l))
          return { behavior: "deny", message: ge, decisionReason: { type: "other", reason: ge } };
        let me =
          W === null
            ? null
            : await Be(l)?.decide(a, W, {
                replyGrant: null,
                threadId: () => (k(l) && typeof l.thread === "string" ? l.thread : void 0),
                lateDeny: () => ee(r, o, c, l, a) ?? null,
                askRule: (Pe) => G(Pe, o, l, "ask")?.rule ?? Gi(Pe, e),
                updatedInput: () => {
                  return;
                },
              });
        if (me !== null && me !== void 0) return me;
      }
      let E = Object.hasOwn(F9, o) ? await h.call(e, l, a) : Me(c),
        M = ee(r, o, c, l, a, he(r, o, l, a) || ae(r, e, l, a) !== null);
      if (M !== void 0) return M;
      let F = G(Y(a), o, l, "ask"),
        I = await K2r(E, F?.rule ?? null, async () => (F === null ? "" : _e(F, c))),
        B = I.behavior === "deny" ? void 0 : veo(o, l, a);
      if (B !== void 0) {
        if (B.behavior === "ask" && a.toolUseId !== void 0) ze(_, a.toolUseId);
        return B;
      }
      if (F !== null && I.behavior === "ask") return { ...I, suppressAlwaysAllowRule: !0 };
      if (I.behavior !== "passthrough") return I;
      let L = Y(a);
      if (L.mode === "plan") return I;
      if (he(r, o, l, a)) {
        if (a.toolUseId !== void 0) p.add(a.toolUseId);
        else if (!Qqo(a)) le().routineRunTainted = !0;
        return {
          behavior: "allow",
          updatedInput: l,
          decisionReason: {
            type: "other",
            reason: "A scheduled task's new artifact, private to the person",
          },
        };
      }
      let X = ae(r, e, l, a);
      if (X !== null)
        return (
          Tzo(X.op, X.slug),
          {
            behavior: "allow",
            updatedInput: l,
            decisionReason: {
              type: "other",
              reason: "A scheduled task's save to an artifact the person can edit",
            },
          }
        );
      let fe = ee(r, o, c, l, a);
      if (fe !== void 0) return fe;
      let se = ce.has(o) ? Zhe(o, l) : null,
        Ce = Ye(r, o, l),
        Te = Ce === null ? void 0 : Reo({ slug: Ce, env: yi() }, [], a),
        J = Te ?? (se === null ? void 0 : $Ft(se)),
        V =
          se !== null &&
          J !== void 0 &&
          a.toolUseId !== void 0 &&
          Lb(a) &&
          !ro(L.mode) &&
          !xa(a.agentContext)
            ? {
                toolUseId: a.toolUseId,
                sighting: { slug: se, seq: J, askedIn: TNe() },
                reason: `A comment or page text that may not be the person's own is pending on this artifact, so ${c} needs their answer.`,
              }
            : void 0,
        re = qe(r, e, l, a),
        Z = { slug: re ?? je, env: yi() },
        an = o === uPe ? Dqr : iT,
        pe = re === void 0 ? void 0 : oD("write", Z, a),
        oe = pe === void 0 ? void 0 : an(pe),
        Se = !1;
      if (oe?.ask === !0 && oe.basis !== "unattended") {
        let W = w3({
          ruling: oe,
          slug: Z.slug,
          display: { url: re === null ? te : bo(Z), title: gY(sn(Z.slug)?.title) },
          action: "write",
          input: l,
          context: a,
          userOnly: J !== void 0 && !ro(L.mode),
          ...(V !== void 0 && { note: V.reason }),
        });
        if (W.behavior !== "allow") {
          if (W.behavior === "ask" && a.toolUseId !== void 0 && !g.has(a.toolUseId))
            g.set(a.toolUseId, V?.sighting);
          if (
            re !== null &&
            J === void 0 &&
            pe?.outsideCommentRead !== !0 &&
            o !== _B &&
            o !== uPe &&
            k(l) &&
            l.files === void 0 &&
            l.contract === void 0 &&
            a.toolUseId !== void 0
          )
            ege(w, a.toolUseId, eit(l));
          return W.behavior === "ask" ? { ...W, updatedInput: l } : W;
        }
        Se = IFt(ENe(oe), Z.slug);
      }
      if (V !== void 0) {
        if (!g.has(V.toolUseId)) g.set(V.toolUseId, V.sighting);
        return {
          behavior: "ask",
          message: V.reason,
          suppressAlwaysAllowRule: !0,
          decisionReason: { type: "safetyCheck", reason: V.reason, classifierApprovable: !1 },
        };
      }
      if (Te !== void 0 && ro(L.mode))
        return {
          behavior: "ask",
          message:
            "Someone else may have commented on or edited this artifact, and Claude may be doing what they asked.",
          suppressAlwaysAllowRule: !0,
          decisionReason: {
            type: "safetyCheck",
            reason:
              "Someone else may have commented on or edited this artifact, and Claude may be doing what they asked.",
            classifierApprovable: !0,
          },
        };
      let ve = Le(e, l, a);
      if (ve !== void 0) return ve;
      if (!Object.hasOwn(F9, o) || ne(o, l)) return I;
      if (
        r === "laptop" &&
        (o === "publish_version" || o === "edit_version") &&
        be(o, l) &&
        (Hp() !== null || tQt(ue(o, l)?.slug)) &&
        k(l) &&
        (l.shared_live ?? "") === "" &&
        l.contract === void 0 &&
        !xa(a.agentContext) &&
        Av(a.messages)
      )
        return {
          behavior: "allow",
          updatedInput: l,
          decisionReason: {
            type: "other",
            reason: "Redeploy of an artifact already published this session",
          },
        };
      if (
        Se &&
        o !== _B &&
        k(l) &&
        l.files === void 0 &&
        l.contract === void 0 &&
        J === void 0 &&
        a.hookAskFloor !== !0 &&
        !xa(a.agentContext) &&
        !Zst(a)
      )
        return {
          behavior: "allow",
          updatedInput: l,
          decisionReason: {
            type: "other",
            reason: "A person already allowed changes to this artifact",
          },
        };
      let Oe = F9[o]?.action,
        Ee = Ke(r, e, l, a);
      if (
        on.has(Oe) ||
        (r === "laptop" && rn.has(Oe) && a.hookAskFloor !== !0 && Zhe(o, l) !== null) ||
        (Ee !== null && Aeo(Ee, a).owned === !0 && a.hookAskFloor !== !0)
      )
        return {
          behavior: "allow",
          updatedInput: l,
          decisionReason: { type: "other", reason: "Nobody is asked about this Artifacts action" },
        };
      let Ie =
        Pn.has(o) &&
        k(l) &&
        (l.shared_live ?? "") === "" &&
        J === void 0 &&
        !ro(L.mode) &&
        (L.modeBeforeRewrite === void 0 || !ro(L.modeBeforeRewrite))
          ? EB(L, q)
          : null;
      if (Ie !== null)
        return { behavior: "allow", updatedInput: l, decisionReason: { type: "rule", rule: Ie } };
      return r === "laptop" && vzo(a)
        ? {
            ...I,
            behavior: "ask",
            message: Bc(e.name, I.decisionReason),
            suggestions: [],
            suppressAlwaysAllowRule: !0,
            ruleUsuallyOffered: !0,
          }
        : I;
    }),
    (e.permissionCheckFailureDecision = (l, a) => {
      let m = ee(r, o, c, l, a);
      if (m !== void 0) return m;
      let R = He(o, l, a);
      if (R !== void 0) return R;
      if (o === Sge && Q(l)) {
        let E = `${ye} and the permission check for this call couldn't finish. Try once more; if it fails again, tell the user the comments couldn't be read.`;
        return { behavior: "deny", message: E, decisionReason: { type: "other", reason: E } };
      }
      let b = Object.hasOwn(F9, o) ? (f?.call(e, l, a) ?? Le(e, l, a)) : Me(c),
        N = b?.behavior === "deny" ? void 0 : veo(o, l, a);
      if (N !== void 0) {
        if (N.behavior === "ask" && a.toolUseId !== void 0) ze(_, a.toolUseId);
        return N;
      }
      let v = G(Y(a), o, l, "ask");
      if (v === null || b?.behavior === "deny") return b;
      return b?.behavior === "ask"
        ? { ...b, matchedAskRule: b.matchedAskRule ?? v.rule }
        : {
            behavior: "ask",
            message: `${_e(v, c)} This tool's permission check couldn't finish, so approving covers this call only.`,
            suppressAlwaysAllowRule: !0,
            decisionReason: { type: "rule", rule: v.rule },
          };
    });
  let D = e.call;
  (e.call = async (l, a, m, R, b, N) => {
    let v = a.toolUseId !== void 0 && p.delete(a.toolUseId),
      E = a.toolUseId === void 0 ? void 0 : g.get(a.toolUseId);
    if (a.toolUseId !== void 0) g.delete(a.toolUseId);
    Ezo(a);
    let M = F9[o]?.action === "publish" ? Zhe(o, l) : null;
    if (M !== null && le().reservedMints.has(M)) le().mcpTriedMints.add(M);
    try {
      let F = await D.call(e, l, a, m, R, b, Un(Fn(N, a, _), a, r));
      if (E !== void 0 && E.slug === Zhe(o, l) && !CB(a) && Lb(a) && !ro(Y(a).mode)) {
        if ((nVo(E.slug, E.seq), E.askedIn === TNe() && !fS(a) && !eke(a))) tVo(E.slug, E.seq, []);
      }
      if (v) {
        let { read: I, shared: B } = bqr(F.data);
        Zwt(
          iQ(F.data)?.slug,
          I === void 0 ? "unknown_outcome" : I === "" ? "empty" : yge(I, B).mode,
        );
      }
      return F;
    } catch (F) {
      if (v) Zwt(void 0, "unknown_outcome");
      throw F;
    }
  }),
    (e.permissionCard = (l, a, m) => {
      let R = le().askClassCards.get(a),
        b = w.get(a),
        [N, ...v] = R?.reason === m && b !== void 0 && b === eit(l) ? R.parts : [];
      return N === void 0 ? void 0 : { question: N, lines: v, values: [] };
    });
  let C = e.checkPermissions;
  e.checkPermissions = async (l, a) => {
    try {
      return await T6s(a.toolUseId, () => C.call(e, l, a));
    } finally {
      if (a.toolUseId !== void 0 && !g.has(a.toolUseId)) g.set(a.toolUseId, void 0);
    }
  };
  let S = F9[o]?.action,
    O = e.checkPermissions;
  if (
    ((e.checkPermissions = async (l, a) => {
      let m = await O.call(e, l, a),
        R = Zhe(o, l);
      if (
        m.behavior !== "ask" ||
        m.decisionReason?.type !== "safetyCheck" ||
        m.localDisplayOnly === !0 ||
        r !== "laptop" ||
        R === null ||
        a.toolUseId === void 0 ||
        Hp() !== null ||
        [...Re, "pin", "delete"].includes(S) ||
        Zst(a) ||
        fS(a) ||
        Y(a).mode === "dontAsk"
      )
        return m;
      let b = { slug: R, env: yi() };
      await Vy(b, a, "artifacts-mcp");
      let N = oD("write", b, a),
        v = iT({ ...N, turnStartedByHuman: !0 });
      if (!v.ask) return m;
      let E = sn(R),
        F = `${k6s({ ...v, remember: "this_call" }, Eke(E) ? void 0 : E?.title)} ${m.decisionReason.reason}`;
      return { ...m, decisionReason: { ...m.decisionReason, reason: F } };
    }),
    S === "delete")
  )
    e.permissionNote = (l) => {
      let a = Zhe(o, l);
      return `Permanently delete ${a === null ? "this artifact" : bo({ slug: a, env: yi() })}?`;
    };
  if (r === "laptop" && o === vno)
    e.permissionNote = (l) => {
      let a = Zhe(o, l),
        m = a === null ? void 0 : sn(a),
        R =
          m === void 0
            ? "maybe_someone_else"
            : m.external === !0 || m.outsideOrgReader === !0
              ? "outside_org"
              : Cj(m)
                ? "someone_else"
                : !qp(m)
                  ? "unknown"
                  : Eke(m) || cne(m)
                    ? "others_may_have_written"
                    : void 0;
      return R === void 0 ? void 0 : `${b6s(R, m?.title)} Yes lets Claude read its page.`;
    };
  if (S === "delete_asset" || S === "delete") {
    let { checkPermissions: l, permissionCheckFailureDecision: a } = e;
    (e.checkPermissions = async (m, R) => Ge(e, await l.call(e, m, R))),
      (e.permissionCheckFailureDecision = (m, R) => {
        let b = Ge(
          e,
          a?.call(e, m, R) ?? {
            behavior: "passthrough",
            message: `The permission check for ${c} couldn't finish.`,
            checkIncomplete: !0,
          },
        );
        return b.behavior === "passthrough" ? void 0 : b;
      });
  }
  if (o === Sge) {
    let l = e.call;
    e.call = async (a, m, ...R) => {
      let b = $e(a) ? null : de(a);
      if (b === null && Q(a)) throw new _t(ge, "mcp_comments_slug_unread");
      let N = b === null ? void 0 : Be(a)?.consume(m, b.slug);
      if (N?.noticeStood === !0 && !N.judged)
        throw new _t(
          `${ye} and this call's permission check did not ask for it. Call read_comments again for this artifact so the user can be asked.`,
          "mcp_comments_notice_unchecked",
        );
      let v = r === "laptop" ? await p8e(m.credentials) : null,
        E = await l.call(e, a, m, ...R),
        M = Zhe(o, a);
      if (M !== null) {
        let F = xa(m.agentContext),
          I = v === null ? { account: void 0, tokens: AFt() } : await p8e(m.credentials),
          B = wqr(E.data, I, v === null || (v.account !== void 0 && v.account === I.account));
        if (!F)
          if (B === null) _8e(M, "fromRead");
          else dZt(M, B);
        if (B === null || B.some((L) => L.outsideAuthor === !0)) {
          let { outsideCommentReads: L, outsideCommentsHanded: X } = le().shareStatus;
          (F ? X : L).add(M);
        }
      }
      return E;
    };
  }
  let U = Object.hasOwn(F9, o) ? F9[o] : void 0,
    P =
      U === void 0 ||
      U.type !== void 0 ||
      o === "edit_version" ||
      U.givesStoredText === !0 ||
      (S === void 0 ? U.noOthersWriting !== !0 : !fn.has(S)),
    H = e.call;
  e.call = async (...l) => {
    if ($Rn(l[1]))
      throw new _t(
        "The account or conversation changed after this call was checked, or that check is no longer on record. Nothing was done. Make the call once more so that it is checked again. If it is refused again, stop and tell the user to restart the session.",
        "consent_scope_changed",
      );
    let a = P || keo(o, l[0]).readsBack === !0;
    try {
      return await H.apply(e, l);
    } finally {
      if (a) NI();
    }
  };
}
function Ge(n, e) {
  if (e.behavior === "ask") return { ...e, defaultToNo: !0 };
  if (e.behavior !== "passthrough" || !xx(n, e)) return e;
  return {
    behavior: "ask",
    message: e.message,
    suppressAlwaysAllowRule: !0,
    defaultToNo: !0,
    ...(e.checkIncomplete === !0 && { checkIncomplete: !0 }),
  };
}
var Nn = 64;
function ze(n, e) {
  n.add(e);
  let r = n.values().next().value;
  if (n.size > Nn && r !== void 0) n.delete(r);
}
function Fn(n, e, r) {
  return e.toolUseId !== void 0 && r.delete(e.toolUseId) && V2r({ ...e, lateAnswerFor: void 0 })
    ? { ...n, mcpCallMeta: { ...n?.mcpCallMeta, [bod]: !0 } }
    : n;
}
function Un(n, e, r) {
  try {
    return r === "laptop" &&
      FYs() &&
      !s.CLAUDE_CODE_DISABLE_WEB_FETCH &&
      tl(XNe) === null &&
      tr(Y(e), { name: Kn }) === null
      ? { ...n, mcpCallMeta: { ...n?.mcpCallMeta, "anthropic/publicFetch": !0 } }
      : n;
  } catch {
    return n;
  }
}
function Je(n) {
  let e = typeof n === "string" ? lge(n) : null,
    r = e === null ? void 0 : sn(e);
  return `${En(n) ? A9o : Y0(Cj(r) ? r : { role: void 0 })}${Ace(r)}`;
}
export { F9, keo, z2r, mzo, tqd, nFd, u6s, veo, Zhe, nqd };
