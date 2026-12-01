// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Re, so, la, tQr, Ic, sp, ms, qt, Bb } from "/$bunfs/root/chunk-262h6c8g.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { bc, GB, S, hb, N2e, $L } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { lQ } from "/$bunfs/root/chunk-63ex2r81.js";
import { oVo } from "/$bunfs/root/chunk-xzdcfcp4.js";
import { S$ } from "/$bunfs/root/chunk-xqza341a.js";
import { $fd } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { Lh, Eit } from "/$bunfs/root/chunk-51cgqxjk.js";
import { KVr, VVr, P3s, qVr, lKo } from "/$bunfs/root/chunk-09mytjgy.js";
import { Use, dge, Bse, C3, MKo, wB, Hh } from "/$bunfs/root/chunk-vwzz30b6.js";
import { gZt, BT } from "/$bunfs/root/chunk-rn28h404.js";
import { aco } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomBytes as Qe } from "crypto";
function git() {
  return s.CLAUDE_CODE_ARTIFACT_DB ?? !0;
}
function gbt() {
  return git() && (s.CLAUDE_CODE_ARTIFACT_DB_STR_REPLACE ?? S("tengu_umber_stile", !1)) === !0;
}
var $e = "/api/frame/db/agent",
  Ze = 5000;
class Y extends Ie {}
var oe = String.raw`(?!\.\.?(?:/|$))[A-Za-z0-9_\-.~:@+]{1,200}`,
  _ce = new RegExp(`^${oe}$`),
  tge = new RegExp(`^${oe}(?:/${oe}){0,14}$`);
function gto(e) {
  return (It(e, "/") + 1) % 2 === 1;
}
function EVr(e) {
  let t = (n) => (n.length > 120 ? `${n.slice(0, 60)}\u2026${n.slice(-40)}` : n),
    r = e.split("/"),
    l = r.length,
    i = t(r.slice(0, -1).join("/")),
    o = t(r[l - 1]);
  return `collection '${t(e)}' has ${l} segments, which makes it a document path, not a collection: collection paths have an odd number of segments (collection/document/collection/\u2026) and the document is collection + doc_id. For that document use collection '${i}' with doc_id '${o}'; for a collection inside it, add one more segment. Per-user data follows the same rule \u2014 collection 'data/users/<id>' (3 segments) holds that user's documents, so 'data/users/<id>/decks' is one document and 'data/users/<id>/decks/cards' a collection.`;
}
var sQ = 1000,
  OQt = ["get", "list", "query"],
  r8e = ["set", "update", "delete"],
  aD = "str_replace",
  dr = [...r8e, aD],
  IQt = ["view", "interact", "admin"];
function lnd() {
  return Qe(16).toString("base64url");
}
var ybt = 200,
  TVr = /^(?!__.*__$)[^\p{Cc}\p{Cf}\p{Zl}\p{Zp}"\\./[\]]{1,200}$/u,
  cke = 262144,
  Txn = 4 * cke,
  et = 4194304,
  ue = 16384,
  $2o = 1000,
  t_a = 100,
  j9 = 50,
  AVr = 1048576,
  Ae = [
    "edit_no_match",
    "edit_ambiguous",
    "edit_field_missing",
    "edit_field_not_string",
    "version_mismatch",
  ];
function ce(e) {
  return Ae.some((t) => t === e);
}
var tt = new Map([
    ["not_found", "not_found"],
    ["invalid_argument", "invalid_argument"],
    ["quota_or_rate", "quota_or_rate"],
    ["busy", "busy"],
    ["upstream_auth", "upstream_auth"],
    ["store_unavailable", "store_unavailable"],
    ["not_declared", "not_declared"],
    ["too_large", "too_large"],
    ["quota_exceeded", "quota_exceeded"],
    ["store_read_only", "store_read_only"],
    ["invalid-argument", "invalid_argument"],
    ["not-found", "not_found"],
    ["resource-exhausted", "quota_or_rate"],
    ["resource_exhausted", "quota_or_rate"],
    ["data-unavailable", "store_unavailable"],
    ["unavailable", "store_unavailable"],
    ["upstream-error", "store_unavailable"],
    ...Ae.map((e) => [e, e]),
  ]),
  rt = new Set([
    "an OAuth access token is required",
    "a directly presented OAuth access token is required",
    "db verbs require a user-scoped OAuth token, not an org service key",
  ]);
function nt(e, t) {
  if (e !== 403 || typeof t !== "string") return;
  let r = t.trim();
  if (rt.has(r)) return { code: "credential_rejected", reason: "custody_403" };
  if (r.startsWith(Use)) return { code: "cloud_unavailable", reason: "ccr_credential_refused" };
  if (dge(e, r)) return { code: "restricted_sandbox", reason: "restricted_sandbox" };
  return;
}
function at(e) {
  if (e === 404 || e === 403) return "not_found";
  if (e === 400 || e === 422) return "invalid_argument";
  if (e === 413) return "too_large";
  if (e === 429) return "quota_or_rate";
  if (e === 409 || e === 412) return "busy";
  if (e === 401) return "upstream_auth";
  return "store_unavailable";
}
function O(e) {
  switch (e) {
    case "not_found":
    case "invalid_argument":
    case "too_large":
    case "not_declared":
      return "invalid_argument";
    case "quota_or_rate":
      return "resource_exhausted";
    case "quota_exceeded":
      return "quota_exceeded";
    case "busy":
    case "upstream_auth":
    case "store_unavailable":
    case "credential_rejected":
    case "cloud_unavailable":
    case "vm_unavailable":
    case "restricted_sandbox":
    case "network_off":
      return "unavailable";
    case "edit_no_match":
    case "edit_ambiguous":
    case "edit_field_missing":
    case "edit_field_not_string":
    case "version_mismatch":
    case "store_read_only":
      return e;
  }
}
var dnd = ["eq", "ne", "in", "not-in", "lt", "lte", "gt", "gte", "array-contains"],
  cnd = ["==", "!=", "<", "<=", ">", ">="],
  Ee = { "==": "eq", "!=": "ne", "<": "lt", "<=": "lte", ">": "gt", ">=": "gte" };
function ot(e) {
  return Object.hasOwn(Ee, e);
}
function it(e) {
  return ot(e) ? Ee[e] : e;
}
var X = f(() =>
    sp(!0)
      .optional()
      .catch(void 0),
  ),
  Fe = f(() =>
    la()
      .optional()
      .catch(void 0),
  ),
  st = f(() =>
    qt({
      exists: la(),
      data: Bb(Re(), Ic()).optional(),
      version: so().int().optional(),
      updatedAt: Re().optional(),
      authoredByOthers: X(),
      [lQ]: X(),
      outside_writer: Fe(),
    }),
  ),
  dt = f(() =>
    qt({
      docs: ms(
        qt({
          id: Re(),
          data: Bb(Re(), Ic()),
          version: so().int().optional(),
          updatedAt: Re().optional(),
        }),
      ),
      nextCursor: Re().optional(),
      authoredByOthers: X(),
      [lQ]: X(),
      outside_writer: Fe(),
    }),
  ),
  Se = f(() =>
    qt({ documents: so().int().safe().nonnegative(), maxDocuments: so().int().safe().positive() })
      .optional()
      .catch(void 0),
  );
function xe(e, t) {
  if (t === void 0 && De(e) && e.usage !== void 0) a("artifact_db_write", "malformed_usage");
}
var Ce = 4,
  ut = 600;
function Oe(e) {
  let t = De(e) ? e.warnings : void 0;
  if (!Array.isArray(t)) return [];
  let r = [];
  for (let l of t) {
    if (r.length >= Ce) break;
    if (typeof l !== "string") continue;
    let i = oVo(l, ut);
    if (i !== void 0) r.push(i);
  }
  return r;
}
var lt = f(() => qt({ version: so().int().optional(), usage: Se() })),
  ct = f(() => qt({ results: ms(qt({ version: so().int().optional() })), usage: Se() })),
  ft = f(() =>
    qt({
      error: qt({
        code: sp("invalid_argument"),
        message: sp("invalid argument"),
        verb: tQr().optional(),
      }),
    }),
  );
function J(e, t) {
  return e === 400 && ft().safeParse(t).success;
}
class Z {
  refusedAt = void 0;
  get unsupported() {
    return this.refusedAt !== void 0 && Date.now() - this.refusedAt < ht;
  }
}
var ht = 3600000,
  n_a = new W(() => new Z()),
  Be = new W(() => new Z()),
  mt = new W(() => new Z());
function _t(e, t) {
  if (!J(e, t)) return !1;
  let { reason: r } = t.error;
  return r === void 0 || r === "bad_json";
}
var bt = f(() =>
    qt({
      error: qt({
        code: Re().optional(),
        reason: Ic().optional(),
        kind: Ic().optional(),
        limit: Ic().optional(),
        version: Ic().optional(),
        index: Ic().optional(),
        required: Ic().optional(),
      }).optional(),
    }),
  ),
  qe = new Set(["docs_per_collection", "docs_per_database", "databases_per_org"]);
function und(e) {
  return qe.has(e);
}
var pt = {
  quota_exceeded: new Set([...qe, "bytes_per_database"]),
  quota_or_rate: new Set([
    "active_leases",
    "rate_limited",
    "write_capacity",
    "scan_budget",
    "response_budget",
    "refused_writes",
  ]),
};
function gt(e, t) {
  let r = pt[e];
  return r !== void 0 && r.has(t);
}
function ge(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e > 0 ? e : void 0;
}
function we(e) {
  return typeof e === "number" && Number.isSafeInteger(e) && e >= 0 ? e : void 0;
}
var wt = /^[a-z][a-z_-]{0,63}$/;
function ee(e, t) {
  if ($fd(e, t)) return { code: "vm_unavailable", reason: "vm_route_not_served" };
  let r = nt(e, t);
  if (r !== void 0) return r;
  let l = bt().safeParse(t),
    i = l.success ? l.data.error : void 0,
    o = i?.code,
    n = o !== void 0 ? tt.get(o) : void 0;
  if (o !== void 0 && n !== void 0) {
    let u = i?.kind;
    if (n === "store_read_only") {
      let _ =
        u === void 0
          ? "files_content"
          : u === "page_only_document" || u === "page_only_unjudged"
            ? u
            : "unrecognized";
      return {
        code: n,
        reason: _ === "page_only_document" || _ === "page_only_unjudged" ? _ : o,
        readOnly: _,
        index: we(i?.index),
      };
    }
    if (gt(n, u))
      return {
        code: n,
        reason: u === "refused_writes" ? o.replace(/-/g, "_") : u,
        kind: u,
        limit: ge(i?.limit),
      };
    let b = n === "version_mismatch" && i?.required === !0,
      w = typeof i?.reason === "string" && wt.test(i.reason) ? i.reason : void 0;
    return {
      code: n,
      reason: b ? "version_required" : o.replace(/-/g, "_"),
      ...(ce(n) && { version: ge(i?.version), index: we(i?.index), ...(b && { required: !0 }) }),
      ...(w !== void 0 && { serverReason: w }),
      ...(o === "not-found" && { storeNotFound: !0 }),
    };
  }
  let d = at(e);
  return { code: d, reason: d };
}
var fnd = [
    `db write failed (${O("version_mismatch")}): `,
    `db batch write failed (${O("version_mismatch")}): `,
  ],
  o_a = {
    write:
      "Not saved: Claude needs to read the latest version of this document before changing it.",
    delete:
      "Not deleted: Claude needs to read the latest version of this document before deleting it.",
  };
function Me(e, t, r) {
  switch (e) {
    case "page_only_document":
      return `${t} is kept by the artifact's own page. You can read it with read_db, but not write or delete it. Trying again will not help, so do not try to write it another way or under another name.${r ? " The batch's other writes can be sent again without that one." : ""} If the task can be done by changing the artifact's other content, do that; if not, ask the user to change this document on the artifact's page`;
    case "page_only_unjudged":
      return "This artifact keeps some documents for its own page, and the server could not work out which documents this call writes. This is a server bug, not a problem with the call, and a retry will fail the same way. Tell the user that the write failed because of a server error";
    case "files_content":
      return "This artifact keeps its content in files under project/, not in its database, so do not retry the write. read_db still works, but its rows are not what the artifact shows now. Publish the content as files under project/ instead. If project/ has no index file yet (project/deck.json, project/canvas.json or project/design-system.json) and the database already holds earlier content, read ALL of that content first and include it in the files you publish; never publish only part of it or only new content onto such an artifact. If you cannot carry all of it over, publish nothing and tell the user their earlier content is still in the artifact's database";
    case "unrecognized":
      return "The artifact's database refused this write for good: the same change sent another way will be refused too. Tell the user it could not be saved";
  }
}
function H(e, t, r, l, i, o, n, d) {
  let u = `field '${i ?? "?"}'`,
    b = o?.current !== void 0 ? ` The document is at version ${o.current}.` : "",
    w = o?.pinned !== void 0 && o.current === o.pinned,
    _ = `db ${t} failed (${O(e)})`;
  switch (e) {
    case "not_found": {
      if (o?.storeNotFound !== !0)
        return `${_}: no such artifact, collection, or document (or no access \u2014 the two are deliberately indistinguishable), and the same call gets the same answer until the link or the access changes`;
      let g = o.op;
      if (g === "update" || g === "str_replace")
        return `${_}: no such artifact, collection, or document \u2014 the artifact's database refused this ${g}. Most often there is no document at its path; otherwise the database's access rules or your access level do not let you write it. This write was not applied. ${g} only changes an existing document. If you read this document earlier and it was there, read it again before anything else rather than re-creating it. Otherwise, if it should exist, create it with set (if set is refused the same way, you may not write there); if not, stop \u2014 resending this ${g} will not succeed`;
      return g === "delete"
        ? `${_}: the artifact's database refused this delete: the database has never been written to (so there is nothing to delete), the database's access rules or your access level do not let you delete there, or, less often, this artifact's data cannot be written right now; do not retry it`
        : `${_}: the artifact's database refused this write at its path, most often because the database's access rules or your access level do not allow it (less often, this artifact's data cannot be written right now); this write was not applied \u2014 do not retry it`;
    }
    case "invalid_argument":
      return `${_}: the server could not accept the request as shaped${n !== void 0 ? ` (reason: ${n})` : ""}, and the same call gets the same answer`;
    case "too_large":
      return `${_}: the request body exceeds the server's size limit \u2014 send less per call`;
    case "quota_or_rate":
      return `${_}: ${ye(r, l) ?? "over a rate or storage limit \u2014 retry later or write less"}`;
    case "quota_exceeded":
      return `${_}: ${ye(r, l) ?? "a storage limit on this artifact's database has been reached \u2014 delete documents; retrying won't help"}`;
    case "busy":
      return `${_}: lost to a concurrent change \u2014 re-read and retry deliberately`;
    case "upstream_auth":
      return `${_}: could not authenticate \u2014 the session's credential may need a refresh; try again`;
    case "store_unavailable":
      return `${_}: the store is unavailable right now \u2014 try again`;
    case "not_declared":
      return `${_}: the version of this artifact served to this session does not declare the database capability`;
    case "store_read_only":
      return `${_}${N}. ${Me(d ?? "unrecognized", "This document", !1)}`;
    case "credential_rejected":
      return `${_}: the server refused this session's credential at the artifact-db door \u2014 not an artifact-access or existence answer; report this as a client/server integration fault`;
    case "cloud_unavailable":
      return `${_}: reading and editing artifact data isn't available in this cloud session right now; this says nothing about the artifact or its data, and if the user has access, Claude Code on their own machine can still read and edit it`;
    case "vm_unavailable":
      return `${_}: artifact data isn't available here`;
    case "restricted_sandbox":
      return `${_}: ${Bse}`;
    case "network_off":
      return t === "read"
        ? `${_}: this cloud session's network access is turned off (or could not be confirmed), so it cannot read artifact data${C3() ? "" : " \u2014 writes still work"}; do not retry the read here`
        : `${_}: this cloud session's network access is turned off (or could not be confirmed), and the gateway did not accept this call as a write it allows \u2014 do not retry it here`;
    case "edit_no_match":
      return w
        ? `${_}: old_str does not occur in ${u} of that document, so nothing was written by this call. The document is still at version ${o?.current}, the one this edit was pinned to, so nothing changed under you: old_str itself does not match the stored text \u2014 copy it exactly as it appears in the field's value (the decoded string, not JSON-escaped source)`
        : `${_}: old_str does not occur in ${u} of that document, so nothing was written by this call.${b} Copy the text exactly as it appears in the field's value (the decoded string, not JSON-escaped source). If you were retrying after a call whose outcome you did not see, that earlier call may already have applied \u2014 read the document back before trying again. If someone else changed that text, re-read and re-plan the edit`;
    case "edit_ambiguous":
      return `${_}: old_str occurs more than once in ${u} of that document; nothing was written.${b} Include more surrounding text so it is unique, or pass replace_all to change every occurrence`;
    case "edit_field_missing":
      return `${_}: the document has no top-level ${u}; nothing was written.${b} str_replace edits an existing top-level string field \u2014 read the document to see its fields, or use update to add one`;
    case "edit_field_not_string":
      return `${_}: ${u} is not a string (str_replace edits top-level string fields only); nothing was written \u2014 use update for structured fields.${b}`;
    case "version_mismatch":
      if (o?.required === !0) {
        let g = o.path ?? "that document",
          v =
            "Read it back with read_db, base the change on what it holds now, and resend with if_version set to the version that read returns";
        switch (o.op) {
          case "delete":
            return `${_}: ${g} is an existing document and this delete carried no if_version \u2014 nothing was deleted. Read it back and, if it should still be deleted, resend the delete with if_version set to the version that read returns`;
          case "update":
            return `${_}: ${g} is an existing document and this update carried no if_version \u2014 nothing was written. ${"Read it back with read_db, base the change on what it holds now, and resend with if_version set to the version that read returns"}`;
          default:
            return `${_}: ${g} already exists and this write carried no if_version \u2014 nothing was written. ${"Read it back with read_db, base the change on what it holds now, and resend with if_version set to the version that read returns"}`;
        }
      }
      return o?.current !== void 0
        ? `${_}: the document is no longer at version ${o.pinned ?? "?"}, the one this write was pinned to \u2014 it is now at version ${o.current}; nothing was written. Read it back, re-plan the write against what it holds now, and pin to that version`
        : `${_}: the document is no longer at version ${o?.pinned ?? "?"}, the one this write was pinned to \u2014 it has changed or may have been deleted; nothing was written. Read it back: if it still exists, re-plan the write against what it holds now and pin to its version; if it is gone, ${o?.op === "delete" ? "a delete has nothing left to do" : 're-create it with a "set" and no if_version only if it should exist again'}`;
  }
}
var yt = 3600000,
  ie = "not_declared_remembered";
function pnd(e, t) {
  return (
    t.code === "not_declared" &&
    (t.reason === "not_declared" || t.reason === ie) &&
    le().dbUndeclaredAt.has(e)
  );
}
function fe(e, t, r, l = "") {
  let { dbUndeclaredAt: i } = le(),
    o = i.get(t);
  if (o === void 0) return;
  if (Date.now() - o >= yt) {
    i.delete(t);
    return;
  }
  return (
    m(e, `${l}${ie}`),
    {
      kind: "error",
      code: "not_declared",
      message: `${r} (this repeats the server's answer from earlier in this session; the call was not sent. The server is asked again an hour after that answer, or sooner if this session publishes the artifact, sees a new version of it, or sees its capabilities include a database)`,
      reason: ie,
    }
  );
}
function he(e, t) {
  let r = le();
  r.dbUndeclaredAt.delete(e);
  let l = r.dbUndeclaredDroppedAt.get(e);
  if (l === void 0 || l < t) r.dbUndeclaredDroppedAt.set(e, t);
}
function me(e, t, r, l) {
  if (t !== 404 || r !== "not_declared") return;
  let i = le(),
    o = i.dbUndeclaredDroppedAt.get(e);
  if (S$(l) || (o !== void 0 && l <= o)) return;
  i.dbUndeclaredAt.set(e, Date.now());
}
function ye(e, t) {
  let r = t === void 0 ? "document limit" : `limit of ${t} documents`,
    l = t === void 0 ? "storage limit" : `storage limit of ${aco(t)}`;
  switch (e) {
    case "docs_per_collection":
      return `this collection has reached its ${r} \u2014 delete documents; retrying won't help`;
    case "docs_per_database":
      return `this artifact's database has reached its ${r} \u2014 delete documents before adding more; retrying won't help`;
    case "bytes_per_database":
      return `this artifact's database has reached its ${l} (the total size of its documents, not their count) \u2014 delete documents or make them smaller; a write that makes an existing document larger can be refused too, and retrying won't help`;
    case "databases_per_org":
      return "this organization has reached its limit on artifact databases; retrying won't help";
    case "active_leases":
      return "this database has too many active leases \u2014 retry after some expire or are released";
    case "rate_limited":
      return "rate-limited \u2014 retry shortly";
    case "write_capacity":
      return "too many concurrent writes to this database \u2014 retry shortly";
    case "scan_budget":
      return "this collection holds too much data to sort, whatever `query.where` or `query.limit` you pass \u2014 drop `query.order_by`, page with `query.cursor` and sort the results yourself; an ordered query will keep failing until the collection holds fewer or smaller documents";
    case "response_budget":
      return "the query's result is too large \u2014 request fewer documents; retrying won't help";
    case "refused_writes":
      return "the server refused this operation on this path earlier (a missing document, a path you may not write, or an invalid argument), and after repeated refused writes to this artifact it is briefly turning away repeats of it, whatever data they carry; this write was not applied. Do not resend it unchanged now: use a different operation or path (for example set, to create a document that should exist); if it was refused for its data, fix the data and send it again in a few minutes; otherwise stop";
    case void 0:
      return;
  }
}
var ne = "data/users/me",
  Te = "whoami",
  vt = f(() => qt({ id: Re().min(1) }));
function Le(e, t) {
  return `${e}:${t}`;
}
function Q() {
  return MKo("POST", $e, "bound") === "relay";
}
async function kt(e, t) {
  if (Q()) return null;
  let r = (await gZt(t))?.accountUuid;
  return r ? Le(r, e) : null;
}
async function se(e, t, r) {
  let l = await hb(r);
  return l?.accountUuid !== void 0 && Le(l.accountUuid, e) === t;
}
function de() {
  let e = GB().headers.Authorization;
  return e === void 0 ? null : N2e(e);
}
async function Pe(e) {
  if (!$L()) return;
  for (let t = 0; t < 2; t++)
    try {
      await bc({ credentials: e });
    } catch {}
}
function mnd(e) {
  let { resolvedMeIds: t, inFlightMeIds: r } = He.of(e);
  t.clear(), r.clear();
}
function We(e, t) {
  if (e === ne || e.startsWith(ne + "/"))
    return (r) => ({ collection: "data/users/" + r + e.slice(ne.length), docId: t });
  return null;
}
var K = Symbol("contested-me-key");
class ze {
  resolvedMeIds = new Map();
  inFlightMeIds = new Map();
}
var He = new W(() => new ze());
function Ne(e, t, r, l, i) {
  if (t === "malformed_whoami_echo")
    return `db ${r} failed (unavailable): resolving 'me' returned an unreadable response \u2014 the artifact db service may need an update`;
  if (e === "not_declared")
    return `db ${r} failed (${O(e)}): resolving 'me' needs this artifact's published version to declare the db and user capabilities \u2014 republish with both declared, then retry`;
  return H(e, r, l, i) + (r === "write" && Ue.has(e) ? N : "");
}
var N = "; nothing was written",
  Ue = new Set([
    "too_large",
    "credential_rejected",
    "cloud_unavailable",
    "vm_unavailable",
    "restricted_sandbox",
    "network_off",
  ]);
async function _e(e, t, r, l, i, o) {
  let n = He.of(e),
    { resolvedMeIds: d, inFlightMeIds: u } = n,
    b = await kt(r, o),
    w = null;
  if (b !== null && (d.has(b) || u.has(b))) {
    if (await se(r, b, i)) {
      if (d.has(b)) await Pe(o);
      w = b;
    }
  }
  let _ = w === null ? void 0 : d.get(w);
  if (w !== null && _ !== void 0 && !Q()) {
    if (_.fingerprint === de()) return { ok: !0, id: _.id };
    if (d.get(w) === _) d.delete(w);
  }
  let g;
  if (b === null) g = await ae(n, t, r, l, b, i, o);
  else {
    let h = w === null ? void 0 : u.get(w);
    if (!h)
      (h = (async () => {
        if (!(await se(r, b, i))) return (a(t, "contested_me_key"), K);
        return ae(n, t, r, l, b, i, o);
      })()),
        u.set(b, h),
        h
          .finally(() => {
            if (u.get(b) === h) u.delete(b);
          })
          .catch(() => {});
    let p = await h;
    g = p === K ? await ae(n, t, r, l, null, i, o) : p;
  }
  if (g.ok) return g;
  if ("composed" in g) return { ok: !1, result: g.composed };
  let v = t === "artifact_db_read" ? "read" : "write";
  return (
    m(t, g.reason),
    {
      ok: !1,
      result: {
        kind: "error",
        code: g.code,
        message: Ne(g.code, g.reason, v, g.kind, g.limit),
        reason: g.reason,
      },
    }
  );
}
async function ae(e, t, r, l, i, o, n) {
  let d = null;
  if (i !== null) {
    if ((await Pe(n), (d = de()), d === null || Q())) return K;
  }
  let u = await te(
    t,
    r,
    Te,
    {},
    { timeout: 15000, maxContentLength: ue, credentials: n, reportSentAuth: i !== null },
    l,
  );
  if (!u.ok) return { ok: !1, composed: u.result };
  if (u.status !== 200) {
    let { code: w, reason: _, kind: g, limit: v } = ee(u.status, u.data);
    return { ok: !1, code: w, reason: `whoami_${_}`, kind: g, limit: v };
  }
  let b = vt().safeParse(u.data);
  if (!b.success || !_ce.test(b.data.id))
    return { ok: !1, code: "store_unavailable", reason: "malformed_whoami_echo" };
  if (i !== null) {
    if (d === null || d !== u.sentAuthFingerprint || d !== de() || !(await se(r, i, o)))
      return (a(t, "auth_unstable_me_key"), K);
    if (Q()) return K;
    e.resolvedMeIds.set(i, { id: b.data.id, fingerprint: d });
  }
  return { ok: !0, id: b.data.id };
}
async function te(e, t, r, l, i, o) {
  let n = r === "batch" ? "batch_" : "",
    d = r === Te,
    u = e === "artifact_db_read" ? "read" : "write",
    b = i.requestId !== void 0 ? mt.of(i.requestId.host) : void 0,
    w = {
      slug: t,
      verb: r,
      args: l,
      ...(i.asLevel !== void 0 && { asLevel: i.asLevel }),
      ...(i.requireVersion === !0 && { requireVersion: !0 }),
      ...(e === "artifact_db_write" && !d && KVr()),
      ...(e === "artifact_db_write" &&
        !d &&
        i.requestId !== void 0 &&
        b !== void 0 &&
        !b.unsupported &&
        Eit(i.requestId.id)),
    },
    _ = () =>
      Hh.postRelayBound($e, w, {
        refreshOAuth: !0,
        credentials: i.credentials,
        headers: Lh(),
        timeout: i.timeout,
        maxContentLength: i.maxContentLength,
        signal: o,
        reportSentAuth: i.reportSentAuth,
      }),
    g = !1,
    v = async () => {
      let p = await _();
      if (p.ok && p.gatewayRetryAfterMs !== void 0 && !g) {
        if (
          ((g = !0),
          await G(Math.min(p.gatewayRetryAfterMs, Ze), o, { abortError: () => new Y() }),
          (p = await _()),
          p.ok && p.route === "relay" && p.fromFrame)
        )
          a(e, `${n}${d ? "whoami_" : ""}relay_busy_recovered`);
      }
      return p;
    },
    h;
  try {
    h = await v();
    let p = h.ok && h.fromFrame ? qVr(h.status, h.data, w) : [];
    if (p.length > 0) {
      if (p.includes("request_id") && b !== void 0)
        a(e, `${n}request_id_rejected`), (b.refusedAt = Date.now());
      if (lKo(p)) a(e, `${n}session_hints_rejected`), VVr();
      (w = hn(w, lKo(p) ? P3s : p)), (h = await v());
    }
    if (b !== void 0 && w.request_id !== void 0 && h.ok && h.fromFrame && _t(h.status, h.data)) {
      let { request_id: k, ...x } = w;
      if (((w = x), (h = await v()), h.ok && h.fromFrame && h.status >= 200 && h.status < 300))
        (b.refusedAt = Date.now()), a(e, `${n}request_id_unsupported`);
    }
  } catch (p) {
    if (Mc(p) || p instanceof Y) throw p;
    let k = e !== "artifact_db_read" && !d && wB(p);
    return (
      m(e, `${n}${k ? "relay_request_error" : "request_error"}`),
      {
        ok: !1,
        result: {
          kind: "error",
          code: "store_unavailable",
          message: k
            ? "db write outcome unknown (relay request failed) \u2014 it may have applied; read back before retrying"
            : `db ${u} failed (network error)`,
          reason: k ? "relay_request_error" : "request_error",
        },
      }
    );
  }
  if (!h.ok) {
    if (h.reason === "relay-unavailable" || h.reason === "relay-not-served") {
      let p = `${d ? "whoami_" : ""}${h.reason.replace(/-/g, "_")}`;
      return (
        m(e, `${n}${p}`, { status: h.status }),
        {
          ok: !1,
          result: {
            kind: "error",
            code: "store_unavailable",
            message: `db ${u} failed (${O("store_unavailable")}): ${d ? "resolving 'me' failed \u2014 " : ""}this cloud session's artifact connection did not carry the request${h.status ? ` (HTTP ${h.status})` : ""}, so nothing ran; this says nothing about the artifact or its data, and if the user has access, Claude Code on their own machine can still read and edit it${u === "write" ? N : ""}`,
            reason: p,
          },
        }
      );
    }
    return (
      m(e, `${n}${h.reason.replace(/-/g, "_")}`),
      {
        ok: !1,
        result: {
          kind: "error",
          code: "store_unavailable",
          message: h.reason === "no-auth" ? BT(h.detail) : `db ${u} unavailable: ${h.reason}`,
          reason: "transport",
        },
      }
    );
  }
  if (h.gatewayPolicy === "network-off") {
    let p = d ? "whoami_network_off" : "network_off";
    return (
      a(e, `${n}${p}`),
      {
        ok: !1,
        result: {
          kind: "error",
          code: "network_off",
          message: d ? Ne("network_off", p, u) : H("network_off", u) + (u === "write" ? N : ""),
          reason: p,
        },
      }
    );
  }
  if (h.gatewayRetryAfterMs !== void 0) {
    let p = `${d ? "whoami_" : ""}relay_busy_retried`,
      k = r === aD;
    return (
      m(e, `${n}${p}`, { status: h.status }),
      {
        ok: !1,
        result: {
          kind: "error",
          code: "store_unavailable",
          message: `db ${u} failed (${O("store_unavailable")}): ${d ? "resolving 'me' failed \u2014 " : ""}this cloud session's artifact connection was temporarily unavailable (HTTP ${h.status}, after one retry); ${k ? "the edit may or may not have applied \u2014 read it back before retrying" : `this is transient and nothing ran \u2014 retry shortly${u === "write" ? N : ""}`}`,
          reason: p,
        },
      }
    );
  }
  if (!h.fromFrame)
    return (
      m(e, `${n}${d ? "whoami_relay_error" : "relay_error"}`, { status: h.status }),
      {
        ok: !1,
        result: {
          kind: "error",
          code: "store_unavailable",
          message: d
            ? `db ${u} failed: resolving 'me' failed (relay HTTP ${h.status}) \u2014 try again`
            : e === "artifact_db_read"
              ? `db read failed (relay HTTP ${h.status}) \u2014 try again`
              : `db write outcome unknown (relay HTTP ${h.status}) \u2014 it may have applied; read back before retrying`,
          reason: d ? "whoami_relay_error" : "relay_error",
        },
      }
    );
  return {
    ok: !0,
    status: h.status,
    data: h.data,
    sentAuthFingerprint: h.sentAuthFingerprint,
    ...(h.route === "relay" && h.response.headers?.[Rt] === "session" && { sessionScoped: !0 }),
    ...(i.asLevel !== void 0 && { levelConfirmed: Dt(h.data) === i.asLevel }),
  };
}
var Rt = "x-frame-relay-read-scope-applied",
  $t = `db read failed (${O("not_found")}): nothing this session can read at that address \u2014 with the organization's cloud network access turned off, this session can read the data only of artifacts it published itself (or there is no such artifact, collection, or document); do not retry the read here`;
function Dt(e) {
  if (e === null || typeof e !== "object") return;
  let t = Reflect.get(e, "asLevel");
  if (typeof t === "string") return t;
  let r = Reflect.get(e, "error"),
    l = r !== null && typeof r === "object" ? Reflect.get(r, "asLevel") : void 0;
  return typeof l === "string" ? l : void 0;
}
var ve = new Map([
  [
    "where_field",
    "the field in a `query.where` clause is a top-level field name, not empty and with no dot",
  ],
  ["order_by_field", "`query.order_by.field` is a top-level field name, with no dot"],
  ["where_in_needs_list", '"in" and "not-in" take a list as their value'],
  ["where_in_too_long", 'an "in" or "not-in" list holds at most 30 values'],
  [
    "where_in_element",
    'each value in an "in" or "not-in" list is null, a boolean, a number or a string',
  ],
  [
    "where_range_value",
    '"lt", "lte", "gt" and "gte" compare with null, a boolean, a number or a string',
  ],
  [
    "where_value",
    'a list or object compared with "eq", "ne" or "array-contains" holds at most 30 values, nested at most one level',
  ],
  [
    "cursor",
    "`query.cursor` is the `next_cursor` of the previous page of the same read, unchanged; without it the read starts from the first page",
  ],
]);
async function CVr(e, t, r, l, i) {
  let { slug: o, op: n, query: d } = t,
    { collection: u, docId: b } = t;
  if (!$r.test(o))
    return (
      m("artifact_db_read", "invalid_slug"),
      {
        kind: "error",
        code: "invalid_argument",
        message: "not a valid artifact id",
        reason: "invalid_slug",
      }
    );
  let w = t.askFrame ? void 0 : fe("artifact_db_read", o, H("not_declared", "read"));
  if (w !== void 0) return w;
  if (!tge.test(u) || (b !== void 0 && !_ce.test(b)))
    return (
      m("artifact_db_read", "invalid_segment"),
      {
        kind: "error",
        code: "invalid_argument",
        message:
          'collection must be a path of 1-15 "/"-separated segments and doc_id one segment (letters, digits, _ - . ~ : @ + per segment; "." and ".." reserved)',
        reason: "invalid_segment",
      }
    );
  if (!gto(u))
    return (
      m("artifact_db_read", "parity"),
      { kind: "error", code: "invalid_argument", message: EVr(u), reason: "parity" }
    );
  if (n === "get" && b === void 0)
    return (
      m("artifact_db_read", "missing_doc_id"),
      {
        kind: "error",
        code: "invalid_argument",
        message: "doc_id is required for a get",
        reason: "missing_doc_id",
      }
    );
  let _ = We(u, b),
    g;
  if (_ !== null) {
    let R = await _e(e, "artifact_db_read", o, r, l, i);
    if (!R.ok) return R.result;
    (g = R.id), ({ collection: u, docId: b } = _(R.id));
  }
  let v = b !== void 0 ? `${u}/${b}` : u;
  if (v.length > sQ)
    return (
      m("artifact_db_read", "path_too_long"),
      {
        kind: "error",
        code: "invalid_argument",
        message: `the composed document path is ${v.length} bytes \u2014 the limit is ${sQ}`,
        reason: "path_too_long",
      }
    );
  let h =
      n === "get"
        ? { path: v }
        : {
            collection: u,
            ...(d?.limit !== void 0 && { limit: d.limit }),
            ...(d?.cursor !== void 0 && { cursor: d.cursor }),
            ...(n === "query" &&
              d?.where !== void 0 && {
                where: d.where.map(([R, A, U]) => ({ field: R, op: it(A), value: U })),
              }),
            ...(n === "query" &&
              d?.order_by !== void 0 && {
                orderBy: {
                  field: d.order_by.field,
                  ...(d.order_by.direction !== void 0 && { direction: d.order_by.direction }),
                },
              }),
          },
    p = Date.now(),
    k = await te(
      "artifact_db_read",
      o,
      n,
      h,
      {
        timeout: 15000,
        maxContentLength: et,
        credentials: i,
        ...(t.asLevel !== void 0 && { asLevel: t.asLevel }),
      },
      r,
    );
  if (!k.ok) return k.result;
  if (k.status === 200) {
    if ((he(o, p), n === "get")) {
      let A = st().safeParse(k.data);
      if (!A.success)
        return (
          m("artifact_db_read", "malformed_echo"),
          {
            kind: "error",
            code: "store_unavailable",
            message: "db read returned an unreadable response \u2014 try again",
            reason: "malformed_echo",
          }
        );
      let U = {
        ...(k.levelConfirmed !== void 0 && { levelConfirmed: k.levelConfirmed }),
        ...(g !== void 0 && { meId: g }),
      };
      if (!A.data.exists) return (a("artifact_db_read", "not_found"), { kind: "not_found", ...U });
      return (
        c("artifact_db_read"),
        {
          kind: "ok",
          ...U,
          docs: [
            {
              id: b ?? "",
              data: A.data.data ?? {},
              ...(A.data.version !== void 0 && { version: A.data.version }),
              ...(A.data.updatedAt !== void 0 && { updatedAt: A.data.updatedAt }),
            },
          ],
          ...(A.data.version !== void 0 && { version: A.data.version }),
          ...(A.data[lQ] ? { markReads: !0 } : A.data.authoredByOthers && { authoredByOthers: !0 }),
          ...(A.data.outside_writer !== void 0 && { outsideWriter: A.data.outside_writer }),
        }
      );
    }
    let R = dt().safeParse(k.data);
    if (!R.success)
      return (
        m("artifact_db_read", "malformed_echo"),
        {
          kind: "error",
          code: "store_unavailable",
          message: "db read returned an unreadable response \u2014 try again",
          reason: "malformed_echo",
        }
      );
    return (
      c("artifact_db_read"),
      {
        kind: "ok",
        ...(k.levelConfirmed !== void 0 && { levelConfirmed: k.levelConfirmed }),
        ...(g !== void 0 && { meId: g }),
        docs: R.data.docs,
        ...(R.data.nextCursor !== void 0 &&
          R.data.nextCursor !== "" && { nextCursor: R.data.nextCursor }),
        ...(R.data[lQ] ? { markReads: !0 } : R.data.authoredByOthers && { authoredByOthers: !0 }),
        ...(R.data.outside_writer !== void 0 && { outsideWriter: R.data.outside_writer }),
      }
    );
  }
  let { code: x, reason: I, kind: T, limit: E, serverReason: F } = ee(k.status, k.data);
  me(o, k.status, x, p);
  let P = x === "not_found" && k.sessionScoped === !0;
  m("artifact_db_read", P ? "not_found_session_scoped" : I);
  let D = ve.get(F ?? ""),
    B =
      D !== void 0
        ? `. The rule: ${D}`
        : n === "query" && F === "upstream_invalid_argument"
          ? `. The server did not name the rule. The rules for \`query\` are: ${[...ve.values()].join("; ")}`
          : "";
  return {
    kind: "error",
    code: x,
    ...(k.levelConfirmed !== void 0 && { levelConfirmed: k.levelConfirmed }),
    message: P ? $t : H(x, "read", T, E, void 0, void 0, F) + B,
    reason: P ? "not_found_session_scoped" : I,
  };
}
function z(e, t, r = "") {
  return (
    m("artifact_db_write", `${r}${e}`),
    { kind: "error", code: "invalid_argument", message: t, reason: e }
  );
}
async function je(e, t, r = "") {
  let { collection: l, docId: i } = e;
  if (!tge.test(l) || !_ce.test(i))
    return {
      ok: !1,
      result: z(
        "invalid_segment",
        'collection must be a path of 1-15 "/"-separated segments and doc_id one segment (letters, digits, _ - . ~ : @ + per segment; "." and ".." reserved)',
        r,
      ),
    };
  if (!gto(l)) return { ok: !1, result: z("parity", EVr(l), r) };
  let o = We(l, i);
  if (o !== null) {
    let d = await t();
    if (!d.ok) return d;
    ({ collection: l, docId: i } = o(d.id));
  }
  let n = `${l}/${i}`;
  if (n.length > sQ)
    return {
      ok: !1,
      result: z(
        "path_too_long",
        `the composed document path is ${n.length} bytes \u2014 the limit is ${sQ}`,
        r,
      ),
    };
  return { ok: !0, path: n };
}
function Ke(e, t, r, l, i) {
  let o = i !== void 0 && { ifVersion: i };
  switch (e) {
    case "delete":
      return { path: t, ...o };
    case "set":
      return { path: t, data: r, replace: !0, ...o };
    case "update":
      return { path: t, data: r, ...o };
    case "str_replace":
      return {
        path: t,
        field: l?.field,
        old_str: l?.oldStr,
        new_str: l?.newStr,
        ...(l?.replaceAll === !0 && { replace_all: !0 }),
        idem: l?.idem,
        ...o,
      };
  }
}
async function hnd(e, t, r, l, i) {
  let { slug: o, op: n, data: d, edit: u } = t;
  if (!$r.test(o)) return z("invalid_slug", "not a valid artifact id");
  let b = fe("artifact_db_write", o, H("not_declared", "write"));
  if (b !== void 0) return b;
  let w = await je(t, () => _e(e, "artifact_db_write", o, r, l, i));
  if (!w.ok) return w.result;
  return be(
    o,
    n,
    w.path,
    d,
    r,
    i,
    t.asLevel,
    u,
    t.ifVersion,
    t.requireVersion === !0 && n !== "str_replace"
      ? { host: e, address: `${t.collection}/${t.docId}` }
      : void 0,
    t.requestId !== void 0 ? { host: e, id: t.requestId } : void 0,
  );
}
async function be(e, t, r, l, i, o, n, d, u, b, w) {
  let _ = b !== void 0 ? Be.of(b.host) : void 0,
    g = _ !== void 0 && !_.unsupported,
    v = Date.now(),
    h = await te(
      "artifact_db_write",
      e,
      t,
      Ke(t, r, l, d, u),
      {
        timeout: 30000,
        ...(n !== void 0 && { asLevel: n }),
        ...(g && { requireVersion: !0 }),
        ...(w !== void 0 && { requestId: w }),
        maxContentLength: ue,
        credentials: o,
      },
      i,
    );
  if (!h.ok) return h.result;
  if (g && _ !== void 0 && J(h.status, h.data)) {
    let B = await be(e, t, r, l, i, o, n, d, u, void 0, w);
    if (At(B)) (_.refusedAt = Date.now()), a("artifact_db_write", "require_version_unsupported");
    return B;
  }
  if (h.status === 200) {
    he(e, v);
    let B = h.levelConfirmed !== void 0 && { levelConfirmed: h.levelConfirmed },
      R = lt().safeParse(h.data);
    if (!R.success) return (a("artifact_db_write", "malformed_echo"), { kind: "ok", ...B });
    c("artifact_db_write"), xe(h.data, R.data.usage);
    let A = Oe(h.data);
    return {
      kind: "ok",
      ...B,
      ...(R.data.version !== void 0 && { version: R.data.version }),
      ...(R.data.usage !== void 0 && { usage: R.data.usage }),
      ...(A.length > 0 && { warnings: A }),
    };
  }
  let {
    code: p,
    reason: k,
    kind: x,
    limit: I,
    version: T,
    required: E,
    serverReason: F,
    storeNotFound: P,
    readOnly: D,
  } = ee(h.status, h.data);
  return (
    me(e, h.status, p, v),
    (ce(p) ? a : m)("artifact_db_write", Ve(k, x, P)),
    {
      kind: "error",
      code: p,
      ...(h.levelConfirmed !== void 0 && { levelConfirmed: h.levelConfirmed }),
      message:
        H(
          p,
          "write",
          x,
          I,
          d?.field,
          { pinned: u, current: T, op: t, required: E, path: b?.address, storeNotFound: P },
          F,
          D,
        ) +
        (Ue.has(p) ? N : "") +
        (p === "invalid_argument" && (u !== void 0 || d?.replaceAll === !0)
          ? `. If this server does not yet accept \`${u !== void 0 ? "if_version" : "replace_all"}\`, that alone explains the refusal \u2014 nothing was written; retry without it only if an unconditional ${u !== void 0 ? "write" : "single replacement"} is acceptable here`
          : ""),
      reason: k,
    }
  );
}
function At(e) {
  if (e.kind !== "error") return !0;
  switch (e.code) {
    case "invalid_argument":
    case "store_unavailable":
    case "quota_or_rate":
    case "quota_exceeded":
    case "upstream_auth":
    case "credential_rejected":
    case "cloud_unavailable":
    case "vm_unavailable":
    case "restricted_sandbox":
    case "network_off":
      return !1;
    default:
      return !0;
  }
}
async function gnd(e, t, r, l, i) {
  let { slug: o, ops: n, asLevel: d } = t;
  if (!$r.test(o)) return z("invalid_slug", "not a valid artifact id", "batch_");
  let u = fe("artifact_db_write", o, H("not_declared", "batch write"), "batch_");
  if (u !== void 0) return u;
  if (n.length === 0 || n.length > j9)
    return z("batch_size", `a batch takes 1-${j9} writes \u2014 ${n.length} were given`, "batch_");
  let b,
    w = () => (b ??= _e(e, "artifact_db_write", o, r, l, i)),
    _ = [],
    g = new Set();
  for (let [q, C] of n.entries()) {
    let M = await je(C, w, "batch_");
    if (!M.ok)
      return { ...M.result, message: `write ${q + 1} of ${n.length}: ${M.result.message}` };
    if (g.has(M.path))
      return z(
        "duplicate_path",
        `write ${q + 1} of ${n.length} addresses ${M.path}, which an earlier write in this batch already addresses \u2014 a batch writes each document at most once`,
        "batch_",
      );
    g.add(M.path),
      _.push({
        op: C.op,
        path: M.path,
        ...(C.data !== void 0 && { data: C.data }),
        ...(C.ifVersion !== void 0 && { ifVersion: C.ifVersion }),
      });
  }
  let v = _.some((q) => q.ifVersion !== void 0),
    h = {
      ops: _.map(({ op: q, path: C, data: M, ifVersion: V }) => ({
        op: q,
        ...Ke(q, C, M, void 0, V),
      })),
    },
    p;
  try {
    p = Buffer.byteLength(y({ slug: o, verb: "batch", args: h }), "utf8");
  } catch {
    return z(
      "data_invalid",
      "every document in the batch must be a JSON-serializable object",
      "batch_",
    );
  }
  if (p > AVr)
    return z(
      "batch_too_large",
      `the batch serializes to ${p} bytes \u2014 the limit for one request is ${AVr}; split it into smaller batches`,
      "batch_",
    );
  let k = n_a.of(e),
    x = t.requireVersion === !0 ? e : void 0,
    I = t.requestId !== void 0 ? { host: e, id: t.requestId } : void 0;
  if (k.unsupported && !v) return ke(o, _, r, i, d, x, I);
  let T = Be.of(e),
    E = t.requireVersion === !0 && !T.unsupported,
    F = Date.now(),
    P = (q) =>
      te(
        "artifact_db_write",
        o,
        "batch",
        h,
        {
          timeout: 60000,
          maxContentLength: ue,
          credentials: i,
          ...(d !== void 0 && { asLevel: d }),
          ...(q && { requireVersion: !0 }),
          ...(I !== void 0 && { requestId: I }),
        },
        r,
      ),
    D = await P(E);
  if (!D.ok) return D.result;
  if (E && J(D.status, D.data)) {
    if (((D = await P(!1)), !D.ok)) return D.result;
    if (d === void 0)
      (T.refusedAt = Date.now()), a("artifact_db_write", "batch_require_version_unsupported");
  }
  if (d === void 0 && J(D.status, D.data))
    return ((k.refusedAt = Date.now()), v ? Et() : ke(o, _, r, i, void 0, x, I));
  if (D.status === 200) {
    he(o, F);
    let q = D.levelConfirmed !== void 0 && { levelConfirmed: D.levelConfirmed },
      C = ct().safeParse(D.data);
    if (!C.success || C.data.results.length !== n.length)
      return (
        a("artifact_db_write", "malformed_batch_echo"),
        { kind: "ok", ...q, results: n.map(() => ({})) }
      );
    c("artifact_db_write"), xe(D.data, C.data.usage);
    let M = Oe(D.data);
    return {
      kind: "ok",
      ...q,
      results: C.data.results.map((V) => (V.version !== void 0 ? { version: V.version } : {})),
      ...(C.data.usage !== void 0 && { usage: C.data.usage }),
      ...(M.length > 0 && { warnings: M }),
    };
  }
  let {
    code: B,
    reason: R,
    kind: A,
    limit: U,
    version: Ye,
    index: re,
    required: Xe,
    serverReason: Ge,
    storeNotFound: pe,
    readOnly: Je,
  } = ee(D.status, D.data);
  me(o, D.status, B, F), (ce(B) ? a : m)("artifact_db_write", `batch_${Ve(R, A, pe)}`);
  let j = re !== void 0 && re < _.length ? re : void 0;
  return {
    kind: "error",
    code: B,
    ...(D.levelConfirmed !== void 0 && { levelConfirmed: D.levelConfirmed }),
    message: Ft(B, A, U, {
      pinned: v,
      stale:
        j !== void 0
          ? {
              index: j,
              path: `${L(n, j).collection}/${L(n, j).docId}`,
              op: L(n, j).op,
              ifVersion: L(n, j).ifVersion,
              total: n.length,
            }
          : void 0,
      version: Ye,
      required: Xe,
      serverReason: Ge,
      storeNotFound: pe,
      readOnly: Je,
    }),
    reason: R,
  };
}
function Et() {
  return (
    a("artifact_db_write", "batch_pinned_unsupported"),
    {
      kind: "error",
      code: "invalid_argument",
      reason: "batch_pinned_unsupported",
      message: `db batch write failed (${O("invalid_argument")}): this server does not take batch writes yet (nor, most likely, \`if_version\`), and a batch with \`if_version\` pins is never applied one write at a time \u2014 nothing was written. Resend it without the pins only if unconditional writes are acceptable here`,
    }
  );
}
function Ft(e, t, r, l) {
  if (e === "store_read_only") {
    let n = l?.stale,
      d =
        n === void 0
          ? "One of the batch's documents (the server did not say which)"
          : `${y(n.path)} (writes[${n.index}], write ${n.index + 1} of ${n.total})`;
    return `db batch write failed (${O(e)}): the batch is atomic, so nothing was written. ${Me(l?.readOnly ?? "unrecognized", d, n !== void 0 && n.total > 1)}`;
  }
  if (e === "too_large")
    return `db batch write failed (${O(e)}): the batch body exceeds the server's 1 MiB request limit \u2014 nothing was written; split it into smaller write_db calls`;
  if (e === "version_mismatch" && l?.required === !0) {
    let n = `db batch write failed (${O(e)})`,
      d =
        "Other unpinned entries that write existing documents would be refused the same way \u2014 read and pin those too before resending",
      u = l.stale;
    return u !== void 0
      ? `${n}: writes[${u.index}] (write ${u.index + 1} of ${u.total}) targets ${u.path}, which already exists, and carried no if_version \u2014 the whole batch wrote nothing. Read that document back, re-plan its ${u.op === "delete" ? "delete (if it should still be deleted)" : "write on what it holds now"} with if_version set to the version the read returns, then resend the batch. ${"Other unpinned entries that write existing documents would be refused the same way \u2014 read and pin those too before resending"}`
      : `${n}: one of the writes targets a document that already exists and carried no if_version \u2014 the whole batch wrote nothing. Read the existing documents this batch writes, re-plan those entries on what they hold now with if_version set to the versions the reads return, then resend the batch`;
  }
  if (e === "version_mismatch") {
    let n = `db batch write failed (${O(e)}): the batch is atomic, so nothing was written \u2014 none of the writes applied`,
      d = l?.stale;
    if (d === void 0 || d.ifVersion === void 0)
      return `${n}. A document one of the writes was pinned to with if_version is no longer at that version (or no longer exists). Re-read the pinned documents, re-plan those writes against what they hold now with fresh pins, then resend the batch`;
    let u = `writes[${d.index}] (write ${d.index + 1} of ${d.total}, ${y(d.path)})`,
      b =
        "It is the first stale pin the server met; later pinned entries were not checked, so re-read any pinned document you are unsure of too, then resend the batch";
    return l?.version !== void 0
      ? `${n}. ${u} was pinned to version ${d.ifVersion} and that document is now at version ${l.version}: read it back, re-plan its write against what it holds now and pin to that version. ${b}`
      : `${n}. ${u} was pinned to version ${d.ifVersion} and that document has changed or may have been deleted (the server named no current version): read it back \u2014 if it still exists, re-plan its write against what it holds now and pin to its version; if it is gone, drop that entry, or re-create it with a "set" entry and no if_version only if it should exist again. ${b}`;
  }
  if (t === "refused_writes")
    return `db batch write failed (${O(e)}): one of the writes repeats an operation on a path the server refused earlier (a missing document, a path you may not write, or an invalid argument), and after repeated refused writes to this artifact it is briefly turning such repeats away, whatever data they carry; the batch is atomic, so nothing was written. Do not resend the batch as it is: drop or change the entry that was refused before (the server does not say which; for example, use set to create a document that should exist), or stop`;
  if (e === "not_found" && l?.storeNotFound === !0)
    return `db batch write failed (${O(e)}): the artifact's database refused one of the writes: most often it updates a document that does not exist (update needs an existing one), deletes from a database that has never been written to (nothing to delete), or the database's access rules or your access level do not let you write its path; the batch is atomic, so nothing was written. Read back any document you expected to exist before re-creating it; create documents that should exist with set, and drop the entries that have nothing to do or that you may not write`;
  let i = H(e, "batch write", t, r, void 0, void 0, l?.serverReason),
    o =
      e === "invalid_argument" && l?.pinned === !0
        ? ". If this server does not yet accept `if_version` on batch writes, that alone explains the refusal \u2014 resend without the pins only if unconditional writes are acceptable here"
        : "";
  return Q5s(e)
    ? `${i}; the batch is atomic, so nothing was written${o}`
    : `${i}; the batch's outcome is unknown \u2014 it applies all-or-nothing and may have committed; read back before retrying`;
}
function Ve(e, t, r) {
  if (r === !0) return "store_not_found";
  return t === "refused_writes" ? t : e;
}
function Q5s(e) {
  return e !== "store_unavailable";
}
async function ke(e, t, r, l, i, o, n) {
  a("artifact_db_write", "batch_fallback_sequential");
  let d = [],
    u,
    b = [],
    w,
    _ = (v) =>
      i !== void 0 && v > 0 && w !== !0
        ? ` (as_level '${i}' unconfirmed for them \u2014 they may have run at your own level)`
        : "",
    g =
      "this server does not take batch writes yet, so the batch was applied one write at a time and is NOT atomic";
  for (let [v, { op: h, path: p, data: k }] of t.entries()) {
    let x = `${v} ${v === 1 ? "entry" : "entries"} before it already committed`,
      I = t.length - v - 1,
      T = (F) => ({
        kind: "error",
        code: "store_unavailable",
        reason: "batch_fallback_aborted",
        message: `${g}: interrupted at writes[${v}] (write ${v + 1} of ${t.length}). The ${x}${_(v)}; writes[${v}] itself ${F ? "may or may not have applied" : "did not run"}; the ${I} after it did not run.`,
        fallback: "sequential",
        results: d,
        failedIndex: v,
      });
    if (r.aborted) return T(!1);
    let E;
    try {
      E = await be(e, h, p, k, r, l, i, void 0, void 0, o && { host: o, address: p }, n);
    } catch (F) {
      if (Mc(F)) return T(!0);
      if (F instanceof Y) return T(!1);
      throw F;
    }
    if (E.kind === "error")
      return {
        kind: "error",
        code: E.code,
        reason: E.reason,
        message: `${g}: writes[${v}] (write ${v + 1} of ${t.length}) failed \u2014 ${E.message.replace(N, `; writes[${v}] was not applied`)}. The ${x}${_(v)}; the ${I} after it did not run.`,
        fallback: "sequential",
        results: d,
        failedIndex: v,
      };
    d.push(E.version !== void 0 ? { version: E.version } : {}),
      (u = E.usage ?? (h === "delete" ? void 0 : u));
    for (let F of E.warnings ?? []) if (b.length < Ce && !b.includes(F)) b.push(F);
    if (E.levelConfirmed !== void 0) w = (w ?? !0) && E.levelConfirmed;
  }
  return {
    kind: "ok",
    results: d,
    ...(u !== void 0 && { usage: u }),
    ...(b.length > 0 && { warnings: b }),
    fallback: "sequential",
    ...(w !== void 0 && { levelConfirmed: w }),
  };
}
export {
  git,
  gbt,
  _ce,
  tge,
  gto,
  EVr,
  sQ,
  OQt,
  r8e,
  aD,
  IQt,
  lnd,
  ybt,
  TVr,
  cke,
  Txn,
  $2o,
  t_a,
  j9,
  AVr,
  dnd,
  cnd,
  n_a,
  und,
  fnd,
  o_a,
  pnd,
  mnd,
  CVr,
  hnd,
  gnd,
  Q5s,
};
