// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bm, zD, K, Wnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, q, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ior } from "/$bunfs/root/chunk-q53r2f9y.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Kd } from "/$bunfs/root/chunk-km97xqf9.js";
import { don } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import {
  tpd,
  npd,
  opd,
  T5o,
  EFe,
  Kat,
  Ytn,
  spd,
  ht,
  Qs,
  J3,
  Mie,
  _ye,
  Gne,
  $K,
  su,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { o, T, M, x, j, I, Ck, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Jn, ve, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { _1, Uae, EV } from "/$bunfs/root/chunk-wc38jjpd.js";
import { Yf } from "/$bunfs/root/chunk-hh04f5zh.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Eoe } from "/$bunfs/root/chunk-92yg74mg.js";
import { ge, yb } from "/$bunfs/root/chunk-xs6bnakv.js";
import { zx, SZ } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { Wlo } from "/$bunfs/root/chunk-d7efc7v9.js";
import { tUt } from "/$bunfs/root/chunk-s0722ngg.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { ARn } from "/$bunfs/root/chunk-js1t4nw2.js";
import { ZHe } from "/$bunfs/root/chunk-qsh1g8sr.js";
import { eQ } from "/$bunfs/root/chunk-bd1pw15c.js";
import { r0, HIe } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { Do } from "/$bunfs/root/chunk-h56r03bj.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { createHash as Be } from "crypto";
import { fileURLToPath as He } from "url";
import { createPublicKey as Fe } from "crypto";
var Me = {
    id: "claude-code-release-signing-key",
    spkiBase64:
      "MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAp28rSV5I8HmK8CK9GixBUZR/gtJxeOCsRXO4EJiej40jzBmQA3cWXGosVO82ZfFsRKVTtMC5iB/HH9sxjncrmYNWGroJNbx29m/FgYQBgkCXT4AfFl6rnnXqRGLZOerj/4AqE4yQ1GZbhBgR55Z7ro0ieKK8RHYUspBKAFHyWRhCCz6THW6YRbf0p/hG/08TOY6Sj3cJ7/AEoTRf9ZmVNX1k0KvbUSiVGpGY9OIHWgxRJUF2pArU4o/hk+sqGAgEUh8Bjvjwvz6+quLXPg+y0Y8Ugb1Fg6BUppam/zydYY/Q/+yNjnuF154gD1jEeeir8R5czs6zUHSbo2yXUpAsIdWYo5End8vGsluVmFExnUWm/fTVMGoM5Wm3v1VRepMydEnJ+atz4oQdmPQcKNAip5GJO2uyk++xFr9CpKvlR5jral92toYV/m+mur3va8ydamWBo/qG7/wt0sdS81IwH6lcu0SQ39rgKD+bdoPLv05EqVMYTFRI2QZEsWGYTMs0DOrfCIJFH50qyD0x4sWw1gEWeG3jDgY8cj2StZz+zjqzUd05CibcCzEAGm1EQg5y9D40tIsAU1OI7bpgQ9V0lC8lrqE7zJY66UK9Z1daA8jrdDi6migNjHFrXfT3V4QvMthCIO05q05SS3x2G3ZpIgmI+CePUPB1pDf+lhPkU1MCAwEAAQ==",
  },
  A = [Me],
  u2r = "managed-model-catalog-public-key";
function teo(e) {
  if (e === void 0) return;
  return e === u2r ? "managed_key" : "compiled_roots";
}
function Ie(e) {
  let n = /^-----BEGIN PUBLIC KEY-----([\s\S]*?)-----END PUBLIC KEY-----$/.exec(e.trim());
  if (n === null || n[1] === void 0) return;
  let r = n[1].replace(/\s+/g, "");
  if (r.length === 0 || !/^[A-Za-z0-9+/]+=*$/.test(r)) return;
  let a = Buffer.from(r, "base64");
  return a.length > 0 && a.toString("base64") === r ? new Uint8Array(a) : void 0;
}
var B = 2048;
function oe(e) {
  let n = Ie(e);
  if (n === void 0) return { ok: !1, reason: "not_spki_pem" };
  let r, a;
  try {
    let l = Fe({ key: Buffer.from(n), format: "der", type: "spki" });
    (r = l.asymmetricKeyType), (a = l.asymmetricKeyDetails?.modulusLength);
  } catch {
    return { ok: !1, reason: "not_spki_pem" };
  }
  if (r !== "rsa") return { ok: !1, reason: "not_rsa" };
  if (a === void 0 || a < B) return { ok: !1, reason: "modulus_too_short" };
  return { ok: !0, der: n };
}
function ie(e) {
  return new Uint8Array(Buffer.from(e.spkiBase64, "base64"));
}
var se = "https://downloads.claude.ai/model-catalog/v1/catalog.json",
  N = ".raw-sig.json";
function z() {
  let e = ge("policySettings");
  return { url: H(e?.modelCatalogUrl), publicKey: H(e?.modelCatalogPublicKey) };
}
function G() {
  let { url: e, publicKey: n } = z();
  if (e === void 0 && n === void 0) return { url: void 0, publicKey: void 0 };
  let r = yb();
  if (!Eoe(r) && !(r === "remote" && Kd()))
    return (
      t(
        `[publishedCatalog] ignoring managed model-catalog source settings from a non-admin policy origin (${r ?? "none"}${r === "remote" ? ", unconfirmed by the server" : ""})`,
      ),
      { url: void 0, publicKey: void 0 }
    );
  return { url: e, publicKey: n };
}
function neo() {
  let { url: e, publicKey: n } = z();
  if (e === void 0 && n === void 0) return !1;
  return yb() === "remote" && !Kd();
}
function hZl() {
  if (!neo()) return !1;
  let { url: e } = z();
  if (e === void 0) return !1;
  try {
    return Y(new URL(e)) === "file";
  } catch {
    return !1;
  }
}
function ae(e = G()) {
  return e.url ?? H(s.CLAUDE_CODE_MODEL_CATALOG_URL);
}
function ama() {
  let e = ae();
  if (e === void 0) return !1;
  try {
    return Y(new URL(e)) === "file";
  } catch {
    return !1;
  }
}
function gZl() {
  let { url: e } = G();
  return e !== void 0 && !zx(e);
}
function H(e) {
  let n = e?.trim();
  return n ? n : void 0;
}
function FJt({ ignoreEnvUrl: e = !1 } = {}) {
  let n = G(),
    r = (e ? n.url : ae(n)) ?? se,
    a;
  try {
    a = new URL(r);
  } catch {
    return (
      t("[publishedCatalog] configured catalog URL is not a URL; published path off"),
      { ok: !1, reason: "invalid_url" }
    );
  }
  let l = Y(a);
  if (l === void 0)
    return (
      t(
        `[publishedCatalog] configured catalog URL has unsupported scheme ${a.protocol}; published path off`,
      ),
      { ok: !1, reason: "invalid_url" }
    );
  if (l !== "file" && _1(a.hostname))
    return (
      t(
        "[publishedCatalog] configured catalog URL names a loopback or metadata host; published path off",
      ),
      { ok: !1, reason: "invalid_url" }
    );
  let d = a.toString();
  return { ok: !0, source: { kind: l, url: d, trust: Ke(l, n), cacheKey: V(d) } };
}
function Y(e) {
  if (e.protocol === "file:")
    return e.hostname === "" || e.hostname === "localhost" ? "file" : void 0;
  if (e.protocol !== "https:" && e.protocol !== "http:") return;
  return e.toString() === se ? "hosted" : "custom_url";
}
function Ke(e, n) {
  if (e === "hosted" || n.publicKey === void 0) return { kind: "compiled_roots", roots: A };
  if (n.url === void 0)
    return (
      t(
        "[publishedCatalog] a managed catalog public key is set but no managed catalog URL is; the env-named URL verifies against the compiled roots only",
      ),
      { kind: "compiled_roots", roots: A }
    );
  let r = oe(n.publicKey);
  if (!r.ok)
    return (
      t(
        `[publishedCatalog] the managed catalog public key is not a PEM SPKI RSA public key of at least ${B} bits (${r.reason}); custom source refused`,
      ),
      { kind: "untrusted", reason: "invalid_public_key" }
    );
  return {
    kind: "managed_key",
    roots: [...A, { id: u2r, spkiBase64: Buffer.from(r.der).toString("base64") }],
  };
}
function V(e) {
  return Be("sha256").update(e).digest("hex").slice(0, 32);
}
function ue(e) {
  return He(e.url);
}
var de = 1e4;
async function H4s(e, { etag: n, noCache: r = !1 } = {}) {
  try {
    return e.kind === "file" ? await je(e) : await Ne(e, { etag: n, noCache: r });
  } catch (a) {
    let { kind: l, status: d } = oa(a);
    switch ((t(`[publishedCatalog] fetch failed: ${l}${d !== void 0 ? ` ${d}` : ""}`), l)) {
      case "timeout":
        return { status: "error", reason: "timeout" };
      case "network":
        return { status: "error", reason: "network" };
      case "auth":
      case "http":
        return d === void 0
          ? { status: "error", reason: Ve(a) ? "too_large" : "network" }
          : { status: "error", reason: "http_status", httpStatus: d };
      case "other":
        return { status: "error", reason: "exception" };
    }
  }
}
async function Ne(e, { etag: n, noCache: r }) {
  let a = ze(e.url),
    l = r ? { "Cache-Control": "no-cache", Pragma: "no-cache" } : void 0,
    d = le(e.url, {
      responseType: "arraybuffer",
      timeout: de,
      maxContentLength: Kat,
      maxBodyLength: Kat,
      validateStatus: () => !0,
      beforeRedirect: a,
      ...((n !== void 0 || l !== void 0) && {
        headers: { ...l, ...(n !== void 0 && { "If-None-Match": n }) },
      }),
    }),
    c = (async () =>
      le($e(e.url), {
        responseType: "arraybuffer",
        timeout: de,
        maxContentLength: Ytn,
        maxBodyLength: Ytn,
        validateStatus: () => !0,
        beforeRedirect: a,
        ...(l !== void 0 && { headers: l }),
      }))().then(
      (E) => ({ response: E }),
      (E) => ({ error: E }),
    ),
    p = await d,
    m = p.status;
  if (m === 304 && n !== void 0)
    return (t("[publishedCatalog] fetch: not modified"), { status: "not_modified", httpStatus: m });
  if (m < 200 || m >= 300)
    return (
      t(`[publishedCatalog] fetch: HTTP ${m}`),
      { status: "error", reason: "http_status", httpStatus: m }
    );
  let S = ce(p.data);
  if (S.length > Kat) return { status: "error", reason: "too_large", httpStatus: m };
  let g = await c;
  if ("error" in g) throw g.error;
  let k = g.response,
    ne = void 0,
    F = !1;
  if (k.status >= 200 && k.status < 300) {
    let E = ce(k.data);
    if (E.length <= Ytn) (F = !0), (ne = tt(Buffer.from(E).toString("utf8"), !1));
  } else t(`[publishedCatalog] sidecar fetch: HTTP ${k.status}`);
  return (
    t(`[publishedCatalog] fetch ok: ${S.length} bytes${F ? ", sidecar present" : ", no sidecar"}`),
    {
      status: "ok",
      documentBytes: S,
      sidecar: ne,
      hasSidecar: F,
      sidecarHttpStatus: k.status,
      etag: qe(p.headers),
      httpStatus: m,
    }
  );
}
async function je(e) {
  if (K())
    return (
      t("[publishedCatalog] file not read: a diskless session"),
      { status: "error", reason: "read_failed" }
    );
  let n = ue(e),
    r = re(),
    a;
  try {
    a = await r.readFileBytes(n, Kat + 1);
  } catch (c) {
    return (
      t(`[publishedCatalog] file read failed${q(c) ? " (no such file)" : ""}`),
      { status: "error", reason: "read_failed" }
    );
  }
  if (a.length > Kat) return { status: "error", reason: "too_large" };
  let l = void 0,
    d = !1;
  try {
    let c = await r.readFileBytes(`${n}${N}`, Ytn + 1);
    if (c.length <= Ytn) (d = !0), (l = tt(c.toString("utf8"), !1));
  } catch (c) {
    if (!q(c)) t("[publishedCatalog] sidecar read failed");
  }
  return (
    t(
      `[publishedCatalog] file read ok: ${a.length} bytes${d ? ", sidecar present" : ", no sidecar"}`,
    ),
    {
      status: "ok",
      documentBytes: new Uint8Array(a),
      sidecar: l,
      hasSidecar: d,
      sidecarHttpStatus: void 0,
      etag: void 0,
      httpStatus: void 0,
    }
  );
}
function le(e, n) {
  return SZ(e) ? eQ.get(e, n) : ec.get(e, n);
}
function ze(e) {
  let n = SZ(e),
    r = e.toLowerCase().startsWith("https:");
  return (a) => {
    let l = Uae(a),
      d = Ge(l),
      c = Ye(l),
      p = EV(e, l),
      m = r ? c === "https:" : p || c === "https:";
    if (!(d !== "" && (n ? SZ(d) : !zx(d)) && m && (p || !_1(d))))
      throw Error(
        "[publishedCatalog] redirect refused: a hop left the host the request was pinned to",
      );
  };
}
function Ge(e) {
  try {
    return new URL(e).hostname.toLowerCase();
  } catch {
    return "";
  }
}
function Ye(e) {
  try {
    return new URL(e).protocol.toLowerCase();
  } catch {
    return "";
  }
}
function $e(e) {
  let n = new URL(e);
  return ((n.pathname += N), n.toString());
}
function ce(e) {
  if (e instanceof Uint8Array) return e;
  if (e instanceof ArrayBuffer) return new Uint8Array(e);
  if (typeof e === "string") return new TextEncoder().encode(e);
  return new Uint8Array(0);
}
function Ve(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "code" in e &&
    (e.code === "ERR_FR_MAX_BODY_LENGTH_EXCEEDED" || e.code === "ERR_BAD_RESPONSE")
  );
}
function qe(e) {
  let n = e?.etag;
  return EFe(n) ? n : void 0;
}
import { join as Xe } from "path";
var lma = "published-floor.json",
  me = 1,
  Qe = 32,
  fe = 65536,
  Ze = f(() =>
    u({
      version: x(me),
      sources: Te(
        o().min(1).max(64),
        u({
          version: T().int().nonnegative(),
          issuedAt: o().max(64),
          recordedAt: T().int().nonnegative(),
        }),
      ),
    }),
  );
function he() {
  return Xe(Gne(), lma);
}
function D() {
  return Jn().publishedCatalogFloorMarks;
}
async function N4s(e) {
  return (await ye(), D().get(e)?.version ?? 0);
}
async function UGo(e, n, r = Date.now()) {
  await ye();
  let a = D().get(e);
  if (a !== void 0 && a.version >= n.version) return;
  D().set(e, { version: n.version, issuedAt: (n.issued_at ?? "").slice(0, 64), recordedAt: r }),
    await Je();
}
function ye() {
  let e = Jn();
  return ((e.publishedCatalogFloorRead ??= _e().then(be)), e.publishedCatalogFloorRead);
}
function be(e) {
  if (e === void 0) return;
  for (let [n, r] of e) {
    let a = D().get(n);
    if (a === void 0 || r.version > a.version) D().set(n, r);
  }
}
async function _e() {
  let e;
  try {
    e = await _ye().readTail(he(), fe + 1, { noFollow: !0 });
  } catch (r) {
    if (!q(r))
      t(
        `[publishedCatalog] floor file read failed: ${b(r) ?? "unknown"}; no persisted version marks this session`,
      );
    return;
  }
  let n = e.length > fe ? void 0 : Ze().safeParse(tt(e.toString("utf8"), !1));
  if (!n?.success) {
    t(
      `[publishedCatalog] floor file ${n === void 0 ? "oversized" : "invalid"}; no persisted version marks this session`,
    );
    return;
  }
  return new Map(Object.entries(n.data.sources));
}
function Je() {
  let e = Jn(),
    n = (e.publishedCatalogFloorWrite ?? Promise.resolve()).then(pe, pe);
  return ((e.publishedCatalogFloorWrite = n), n);
}
async function pe() {
  try {
    be(await _e());
    let e = [...D().entries()].sort(([, r], [, a]) => a.recordedAt - r.recordedAt).slice(0, Qe),
      n = _ye();
    await n.mkdir(Gne()),
      await n.atomicWrite(he(), y({ version: me, sources: Object.fromEntries(e) }), 384);
  } catch (e) {
    t(`[publishedCatalog] floor file write failed: ${b(e) ?? "unknown"}`);
  }
}
var Se = "claude-code-model-catalog-v1\x00",
  Ce = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-512" };
async function BGo({ documentBytes: e, sidecar: n, roots: r, context: a = Se }) {
  let l = spd().safeParse(n);
  if (!l.success) return { ok: !1, reason: "sidecar_invalid" };
  let d = Buffer.from(l.data.signature, "base64");
  if (d.length === 0 || d.toString("base64") !== l.data.signature)
    return { ok: !1, reason: "sidecar_invalid" };
  let c, p;
  for (let g of r) {
    let k = W(ie(g));
    if ((await nt(k)) === l.data.publicKeySha256) {
      (c = g), (p = k);
      break;
    }
  }
  if (c === void 0 || p === void 0) return { ok: !1, reason: "unknown_key" };
  let m;
  try {
    m = await crypto.subtle.importKey("spki", p, Ce, !1, ["verify"]);
  } catch (g) {
    return (
      t(
        `[publishedCatalog] trust root ${c.id} is not an importable RSA key: ${g instanceof Error ? g.name : "error"}`,
      ),
      { ok: !1, reason: "key_unusable" }
    );
  }
  let S;
  try {
    S = await crypto.subtle.verify(Ce.name, m, W(d), et(e, a));
  } catch {
    S = !1;
  }
  return S ? { ok: !0, rootId: c.id } : { ok: !1, reason: "bad_signature" };
}
function et(e, n = Se) {
  let r = new TextEncoder().encode(n),
    a = new Uint8Array(r.length + e.length);
  return (a.set(r), a.set(e, r.length), a);
}
async function nt(e) {
  let n = await crypto.subtle.digest("SHA-256", W(e));
  return Buffer.from(n).toString("hex");
}
function W(e) {
  let n = new Uint8Array(e.byteLength);
  return (n.set(e), n);
}
import { stripVTControlCharacters as rt } from "util";
function R(e) {
  return `Error: --client-data-url: ${e}. Claude Code does not start without the configuration it was given; to start without it, remove the flag, or remove CLAUDE_CODE_CLIENT_DATA_URL from your environment or settings.`;
}
function P(e, { httpStatus: n, minClaudeCodeVersion: r, buildVersion: a } = {}) {
  switch (e) {
    case "invalid_url":
      return "the URL must be the https://downloads.claude.ai/ address Anthropic gave you, exactly as given";
    case "remote_session":
      return "it cannot be used in a cloud, remote-environment or ssh session, which runs Claude Code on another machine";
    case "third_party_provider":
      return "it only works when Claude Code talks to the Anthropic API directly, not through a cloud provider such as Bedrock, Vertex or Foundry, or a cloud gateway";
    case "policy_denied":
      return "your organization's policy does not allow it";
    case "not_found":
      return "there is nothing at that URL; it may have been withdrawn, so ask Anthropic for a new one";
    case "http_status":
    case "timeout":
    case "network":
    case "read_failed":
      return `Claude Code could not fetch the document from downloads.claude.ai (${e === "http_status" ? `HTTP ${n ?? "error"}` : e}); check that your network or proxy allows https://downloads.claude.ai`;
    case "too_large":
      return "the server returned something too large to be a configuration document; try again, and if it keeps happening ask Anthropic";
    case "unsigned":
    case "sidecar_invalid":
    case "bad_signature":
    case "parse_failed":
      return `the document or its signature is not valid (${e}); ask Anthropic for a new URL`;
    case "unknown_key":
    case "key_unusable":
    case "unsupported_schema":
      return `this version of Claude Code cannot read the document (${e}); update Claude Code`;
    case "replayed_version":
      return "the server returned an older document than one already accepted on this machine; a proxy on your network may be serving an old copy; if not, ask Anthropic for a new URL";
    case "below_minimum_version":
      return `the document requires Claude Code ${r} or newer and this build is ${a}; run claude update`;
    case "exception":
      return "Claude Code hit an internal error loading it; run with --debug for details";
  }
}
function ke(e, n) {
  let r = Ee(e);
  return r === ""
    ? "Error: --client-data-url: the document has nothing for any model (its publisher switched it off). Remove --client-data-url or CLAUDE_CODE_CLIENT_DATA_URL, or pass --allow-other-models (CLAUDE_CODE_ALLOW_OTHER_MODELS=1) to start without applying it."
    : `Error: --client-data-url: the document has no entry for ${L(n)}; it has entries for models matching ${r}. Pass a matching --model, or --allow-other-models (CLAUDE_CODE_ALLOW_OTHER_MODELS=1) to start without applying it.`;
}
function Ae(e, n, r) {
  let a = Ee(e),
    l =
      T5o(e, n) !== null
        ? `applied to ${L(n)} (document v${e.version})`
        : a === ""
          ? `loaded (document v${e.version}), nothing in it for any model (its publisher switched it off)`
          : `loaded (document v${e.version}), nothing in it for ${L(n)}; it has entries for models matching ${a}`;
  return r ? `${l}; base URL treated as the Anthropic API` : l;
}
function Ee(e) {
  return L(e.entries.map((n) => n.pattern.source).join(", "));
}
function L(e) {
  return ho(rt(e));
}
import { createHmac as ot } from "crypto";
var it = 99,
  st = 16,
  at = 200,
  X = {
    debug: "--debug",
    disallowedTools: "--disallowedTools",
    effort: "--effort",
    model: "--model",
    permissionMode: "--permission-mode",
    settings: "--settings",
  },
  De = ["enableAutoMode", "strictMcpConfig"],
  we = ["clientDataUrl", "continue", "resume"],
  ut = "CC-SEAT",
  dt = {
    acceptEdits: "e",
    auto: "a",
    bubble: "u",
    bypassPermissions: "b",
    default: "d",
    dontAsk: "n",
    plan: "p",
  },
  Re = f(() => j(["y", "n", "x"])),
  v = f(() => T().int().min(0)),
  lt = f(() =>
    u({
      lineFlags: I(Ck([o(), o()])),
      written: Te(o(), o()),
      via: j(["f", "v"]).optional(),
      free: u({ expected: o(), read: Re() }).optional(),
      launch: u({
        dir: M(),
        url: Re(),
        listed: v(),
        known: v(),
        flags: v(),
        vars: v(),
        overrides: v(),
      }),
    }),
  );
function yZl(e) {
  C((n) => {
    if (Jn().clientDataUrl.document === void 0) return;
    let r = { ok: 0, failed: 0, errors: 0, diffs: 0, countdowns: 0, hookTexts: 0, hookChars: 0 },
      a = n.cited ? [] : [...n.searchLinks];
    for (let l of e)
      if (l.type === "attachment")
        if (l.attachment.type === "total_tokens_reminder" || l.attachment.type === "token_usage")
          r.countdowns++;
        else Q(r, pt(l.attachment));
      else if (zD(l)) r.errors++;
      else if (l.type === "assistant" && !ZHe(l)) {
        let d = Ue(l.message.content);
        n.cited ||= a.some((c) => d.includes(c));
      } else if (l.type === "user") {
        if (((r.diffs += yt(l.toolUseResult) ? 1 : 0), l.isMeta)) {
          let d = Ue(l.message.content);
          if (d.startsWith(`Stop${Wlo}`)) Q(r, d);
        }
        for (let d of O(l.message.content))
          if (d.type === "tool_result") {
            r[d.is_error ? "failed" : "ok"]++;
            let c = gt(d.content);
            if (
              ((n.taskMatched ||= !d.is_error && c.startsWith(ut)),
              d.is_error && /^PreToolUse:\S+ hook error: /.test(c))
            )
              Q(r, c);
          }
      }
    (n.toolStepsOk = Math.max(n.toolStepsOk, r.ok)),
      (n.toolStepsFailed = Math.max(n.toolStepsFailed, r.failed)),
      (n.apiErrors = Math.max(n.apiErrors, r.errors)),
      (n.shellDiffs = Math.max(n.shellDiffs, r.diffs)),
      (n.countdowns = Math.max(n.countdowns, r.countdowns)),
      (n.hookTexts = Math.max(n.hookTexts, r.hookTexts)),
      (n.hookChars = Math.max(n.hookChars, r.hookChars));
  });
}
function dma(e, n, r = []) {
  C((a) => {
    if (Jn().clientDataUrl.document === void 0) return;
    let l = 0,
      d = 0,
      c = !1;
    for (let p of [...e, ...r]) {
      if (bm(p)) continue;
      if (p.type === "attachment") {
        if (p.attachment.type === "silent_turn_reminder") l++, (c = !0);
      } else if (p.type === "assistant") {
        if (c && p.message.model !== Ss && !ZHe(p) && n(p)) d++, (c = !1);
      } else if (p.type === "user" && !p.isMeta)
        c &&= O(p.message.content).some((m) => m.type === "tool_result");
    }
    (a.reminders = Math.max(a.reminders, l)),
      (a.remindersAnswered = Math.max(a.remindersAnswered, d));
  });
}
function f2r() {
  C((e) => e.permissionPrompts++);
}
function _Zl() {
  C((e) => e.allowedByCheck++);
}
function cma() {
  C((e) => e.denied++);
}
function SZl(e) {
  C((n) => {
    n.mode = e;
  });
}
function Bwt(e) {
  C((n) => {
    n.resumed = e > n.resumed ? e : n.resumed;
  });
}
function wZl(e) {
  C((n) => {
    n.searchesWithSource++;
    for (let r of e.slice(0, at - n.searchLinks.size)) n.searchLinks.add(r);
  });
}
function bZl(e) {
  C((n) => {
    n.window = e;
  });
}
function Pe(e) {
  C((n) => {
    n.via = e;
  });
}
function uma() {
  let { handed: e, via: n } = Jn().clientDataUrl.seatActs;
  return e?.via ?? n;
}
function p2r(e) {
  C((n) => {
    n.boot = n.boot === "f" ? "f" : e;
  });
}
function kZl(e) {
  C((n) => {
    n.label = e;
  });
}
function vZl() {
  C((e) => {
    e.box = !0;
  });
}
function EZl(e, n, r = 0) {
  C((a) => {
    a.positional = r;
    let l = Object.keys(e).filter((c) => n(c) === "cli");
    if (
      ((a.typedFlags = l.filter((c) => !(c in X) && !we.includes(c))),
      (a.lineFlags = l.flatMap((c) => {
        let p = X[c];
        return p === void 0 ? [] : [[p, ct(c, e[c])]];
      })),
      (a.knownFlags = De.reduce((c, p, m) => c | (l.includes(p) ? 1 << m : 0), 0)),
      (a.otherFlags = U(l, (c) => !(c in X) && !De.includes(c) && !we.includes(c))),
      (e.continue || e.resume) && a.resumed === 0)
    )
      a.resumed = 1;
    let d = s.CLAUDE_CODE_RELAUNCH_SEAT_LAUNCH;
    if (d !== void 0)
      s.unset("CLAUDE_CODE_RELAUNCH_SEAT_LAUNCH"), (a.handed = lt().safeParse(tt(d, !1)).data);
  });
}
function ct(e, n) {
  if (e === "debug") return ft(process.argv) ?? String(n);
  return Array.isArray(n) ? Yf(n.map(String)).toSorted().join(",") : String(n);
}
function ft(e) {
  return (ior()?.(e) ?? e).find((n) => n.startsWith("--debug="))?.slice(8);
}
function QHe(e, n) {
  return ot("sha256", e).update(n).digest("hex").slice(0, st);
}
function TZl({ shown: e, server: n, kind: r, free: a, launch: l }) {
  let d = Jn().clientDataUrl.seatActs;
  return [
    h(d.toolStepsOk),
    h(d.toolStepsFailed),
    w(d.taskMatched),
    h(d.permissionPrompts),
    h(d.allowedByCheck),
    h(d.denied),
    d.mode === void 0 ? "x" : dt[d.mode],
    n,
    d.resumed,
    h(d.searchesWithSource),
    w(d.cited),
    h(d.apiErrors),
    h(d.shellDiffs),
    h(d.reminders),
    h(d.remindersAnswered),
    h(d.countdowns),
    w(e),
    Math.round(d.window / 1000),
    uma() ?? "x",
    w(l.dir),
    l.url,
    h(l.listed),
    h(l.known),
    h(l.flags),
    h(l.vars),
    w(d.label),
    r,
    d.boot ?? "x",
    w(d.box),
    h(d.hookTexts),
    h(Math.round(d.hookChars / 1000)),
    d.compare.same,
    d.compare.hooks,
    a,
    h(l.overrides),
    d.compare.launcher,
  ].join("-");
}
function C(e) {
  try {
    e(Jn().clientDataUrl.seatActs);
  } catch (n) {
    t(`[clientDataUrl] no note of an act: ${n}`);
  }
}
function h(e) {
  return Math.min(e, it);
}
function w(e) {
  return e ? "y" : "n";
}
function O(e) {
  return Array.isArray(e) ? e : [];
}
function Ue(e) {
  return typeof e === "string"
    ? e
    : O(e)
        .map((n) => (typeof n.text === "string" ? n.text : ""))
        .join("");
}
function pt(e) {
  switch (e.type) {
    case "hook_blocking_error":
      return e.blockingError.blockingError;
    case "hook_additional_context":
      return e.content.length > 0
        ? e.content.join(`
`)
        : void 0;
    case "hook_stopped_continuation":
      return e.message;
    case "hook_success":
      return don.includes(e.hookEvent) && e.content !== "" ? e.content : void 0;
    case "async_hook_response":
      return mt(e.response);
    default:
      return;
  }
}
function mt(e) {
  if (e === null || typeof e !== "object") return;
  let n = "hookSpecificOutput" in e ? e.hookSpecificOutput : void 0,
    r = [
      "systemMessage" in e ? e.systemMessage : void 0,
      typeof n === "object" && n !== null && "additionalContext" in n
        ? n.additionalContext
        : void 0,
    ].filter((a) => typeof a === "string" && a !== "");
  return r.length > 0
    ? r.join(`
`)
    : void 0;
}
function Q(e, n) {
  if (n !== void 0) e.hookTexts++, (e.hookChars += n.length);
}
function gt(e) {
  if (typeof e === "string") return e;
  let n = O(e)[0]?.text;
  return typeof n === "string" ? n : "";
}
function yt(e) {
  if (e === null || typeof e !== "object") return !1;
  let n = "bashEditDiff" in e ? e.bashEditDiff : null;
  return (
    n !== null &&
    typeof n === "object" &&
    "files" in n &&
    Array.isArray(n.files) &&
    n.files.length > 0
  );
}
var bt = {
    id: "claude-code-settings-signing-key",
    spkiBase64:
      "MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAt2ZHa0wHHzgqYgrHv/904Y4nYl675njJ2z8KPoGfQeFdhXErljNEEctLwCkgFqClT6dukctpzQ2YHmhmPEu1zYO1yo7D1tuCH8McGNY0bejSN8mE42NoVqgqMHWKShpGAE4mcEq6w0Rq/1KmmISgbUtqieOdv3ONzrHkMqhn3v6b+m3oCLYL3GRtkK/Ft8yDm4BqPY+PO27uoQH0HQ2ovIZc1hPMuWYL+q/2lhCRIM0DeC36HT6r1qmNsxj9sfdCIMnp0874v5esI3eZjdi2+v6YYZ10stRX5xoRxlTKsnbjfLzr/G9D3dc2hIivqNoZ0wyRWV0ngjv69+cyVLfUqekfQpMw4997URjXdDl7gdePgmS/qMEeDVc1BiqgkopsuG9KElJh53/xokoQVAfMpWn2r5sNXT2eeyx/nMhikqsNb1t1+birL5/hrv0QsN4d19giOqyzSjrjs4yUDe5J5J7If/zuui8vtinQg2Sm2/XsqYsIE1fkOtrvY4KeBO3l7E5aZdW/sPS3lFanjALyMr1Om7nXTtM6gpHcCjcIUH4IX6hU8m5v4H7bG9bXgUFDFZpRxNIq18POp7eApiUsKxnerhS/vO2uGMLGbBfTc4z3+IwJU6fi6wrmeMw9eooAT1TulaSkeTZ1uHJBST9UzPyp6/FCbO31bj0Lak7wzzMCAwEAAQ==",
  },
  _t = [...A, bt],
  Ct = "/claude-code-releases/eap/settings-";
function xe(e) {
  return e.startsWith(Ct) ? _t : A;
}
function Z() {
  let e = s.CLAUDE_CODE_CLIENT_DATA_URL?.trim();
  if (!e) return { kind: "unset" };
  let n;
  try {
    n = new URL(e);
  } catch {
    return { kind: "invalid_url" };
  }
  if (
    n.protocol !== "https:" ||
    n.username !== "" ||
    n.password !== "" ||
    n.port !== "" ||
    !SZ(n.hostname) ||
    /[?#]/.test(e) ||
    !tpd.test(n.pathname)
  )
    return { kind: "invalid_url" };
  return {
    kind: "ok",
    source: {
      url: n.toString(),
      signingContext: npd(n.pathname),
      cacheKey: V(n.pathname),
      roots: xe(n.pathname),
    },
  };
}
function _() {
  return Jn().clientDataUrl;
}
function AZl({
  flagUrl: e,
  runsOnAnotherMachine: n = !1,
  buildVersion: r = {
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
} = {}) {
  try {
    if ((Pe(e === void 0 ? "v" : "f"), e !== void 0)) s.set("CLAUDE_CODE_CLIENT_DATA_URL", e);
    let a = Z();
    if (a.kind === "unset" || !St() || te(a, n) !== void 0) return;
    let l = J(a, n, r);
    l.catch(() => {}), (_().pending = { resolution: a, loaded: l });
  } catch (a) {
    i(a);
  }
}
async function CZl() {
  try {
    let e = _().pending;
    if (e === void 0) return !1;
    let n = await e.loaded;
    return "document" in n && Oe(n.document);
  } catch (e) {
    return (i(e), !1);
  }
}
async function RZl({
  runsOnAnotherMachine: e = !1,
  buildVersion: n = {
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
} = {}) {
  try {
    let r = Z(),
      a = _().pending;
    _().pending = void 0;
    let l = a !== void 0 && At(a.resolution, r) ? a : void 0;
    if (r.kind === "unset") {
      Le();
      return;
    }
    let d = te(r, e);
    if (d !== void 0 || (a !== void 0 && l === void 0)) Le();
    if (d === void 0 && l === void 0 && !Pn("allow_model_catalog")) return R(P("policy_denied"));
    let c = d !== void 0 ? { failure: d } : l !== void 0 ? await l.loaded : await J(r, e, n);
    if (l !== void 0 && "failure" in c && kt.has(c.failure)) c = await J(r, e, n);
    if ("failure" in c) return R(P(c.failure, c));
    if (l !== void 0 && !Pn("allow_model_catalog")) return R(P("policy_denied"));
    if (Oe(c.document)) tUt();
    if (r.kind === "ok") {
      if ((await UGo(r.source.cacheKey, c.document), c.document.seatRound !== void 0))
        _().linkKey = r.source.signingContext;
    }
    (_().document = c.document),
      t(
        `[clientDataUrl] loaded document v${c.document.version} covering ${c.document.entries.length} model pattern(s)`,
      );
    return;
  } catch (r) {
    return (i(r), R(P("exception")));
  }
}
function Oe(e) {
  if (_().assumesFirstPartyBaseUrl) return !1;
  let n = e.entries.find((r) => r.clientData.assume_first_party_base_url === !0);
  if (n === void 0 || _l()) return !1;
  if (s._CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL !== void 0 || ee())
    return (
      t(
        `[clientDataUrl] assume_first_party_base_url in the document not applied: ${ee() ? "the host manages the provider" : "_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL is already set"}`,
      ),
      !1
    );
  return (
    (_().assumesFirstPartyBaseUrl = !0),
    J3(),
    Mie(),
    t(
      `[clientDataUrl] assume_first_party_base_url applied (entry ${n.pattern.source}): the base URL is treated as the Anthropic API from here on`,
    ),
    !0
  );
}
function xZl() {
  let { document: e } = _();
  if (e === void 0 || s.CLAUDE_CODE_ALLOW_OTHER_MODELS) return;
  let n = Do(ht());
  return T5o(e, n) === null ? ke(e, n) : void 0;
}
function PZl(e, n) {
  let { document: r } = _();
  if (r === void 0) return e;
  let a = T5o(r, Do(n ?? ht()));
  return a === null ? e : { ...e, ...a };
}
function OZl(e) {
  return _().document?.entries.some((n) => n.clientData[e] !== void 0) ?? !1;
}
function m2r(e) {
  let { document: n } = _();
  return n !== void 0 && n.entries.length > 0 && T5o(n, Do(e ?? ht())) === null;
}
function IZl() {
  let e = ht(),
    n = _().seatActs.mode ?? "default";
  return {
    shown: Do(Qs(e)) === Do(e),
    server: !ARn(n) ? "d" : Wnr() ? "n" : "e",
    kind: $K() !== "bg" ? "i" : su() ? "u" : "a",
  };
}
function MZl() {
  let { document: e } = _();
  return e === void 0 ? void 0 : Ae(e, Do(ht()), _().assumesFirstPartyBaseUrl);
}
async function J(e, n, r) {
  let a = te(e, n);
  if (a !== void 0 || e.kind !== "ok") return { failure: a ?? "invalid_url" };
  let { source: l } = e,
    d = await H4s(
      {
        kind: "hosted",
        url: l.url,
        trust: { kind: "compiled_roots", roots: l.roots },
        cacheKey: l.cacheKey,
      },
      { noCache: !0 },
    );
  if (d.status !== "ok") {
    let { httpStatus: g } = d;
    if (g === 404 || g === 410) return { failure: "not_found" };
    return { failure: d.status === "error" ? d.reason : "http_status", httpStatus: g };
  }
  if (!d.hasSidecar) {
    let { sidecarHttpStatus: g } = d;
    if (g === void 0 || g === 404 || g === 410) return { failure: "unsigned" };
    return g >= 200 && g < 300
      ? { failure: "too_large" }
      : { failure: "http_status", httpStatus: g };
  }
  let c = await BGo({
    documentBytes: d.documentBytes,
    sidecar: d.sidecar,
    roots: l.roots,
    context: l.signingContext,
  });
  if (!c.ok) return { failure: c.reason };
  let p = opd(d.documentBytes);
  if (!p.ok) return { failure: p.reason };
  let { document: m } = p;
  if (m.version < (await N4s(l.cacheKey))) return { failure: "replayed_version" };
  let { minClaudeCodeVersion: S } = m;
  if (S !== void 0 && r0(HIe(r), S))
    return { failure: "below_minimum_version", minClaudeCodeVersion: S, buildVersion: r };
  return { document: m };
}
function te(e, n) {
  if (e.kind === "invalid_url") return "invalid_url";
  if (n) return "remote_session";
  if (ve() !== "firstParty") return "third_party_provider";
  return;
}
function ee() {
  return s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST || s.CLAUDE_CODE_HOST_AUTH_ENV_VAR !== void 0;
}
function St() {
  return (
    ve() === "firstParty" && !_l() && s._CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL === void 0 && !ee()
  );
}
var kt = new Set(["network", "http_status", "read_failed"]);
function At(e, n) {
  return e.kind === "ok"
    ? n.kind === "ok" && e.source.url === n.source.url
    : n.kind === "invalid_url";
}
function Le() {
  if (!_().assumesFirstPartyBaseUrl) return;
  (_().assumesFirstPartyBaseUrl = !1),
    J3(),
    Mie(),
    t(
      "[clientDataUrl] assume_first_party_base_url withdrawn: the launch does not use the document it came from",
    );
}
export {
  u2r,
  teo,
  neo,
  hZl,
  ama,
  gZl,
  FJt,
  H4s,
  lma,
  N4s,
  UGo,
  BGo,
  yZl,
  dma,
  f2r,
  _Zl,
  cma,
  SZl,
  Bwt,
  wZl,
  bZl,
  uma,
  p2r,
  kZl,
  vZl,
  EZl,
  QHe,
  TZl,
  AZl,
  CZl,
  RZl,
  xZl,
  PZl,
  OZl,
  m2r,
  IZl,
  MZl,
};
