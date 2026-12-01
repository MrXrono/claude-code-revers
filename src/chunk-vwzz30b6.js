// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, TF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { hh, nZr } from "/$bunfs/root/chunk-nygg6d2r.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  Dpd,
  tnn,
  Tio,
  xQs,
  Hpd,
  Fpd,
  UB,
  bc,
  S,
  Jgd,
  Qgd,
  SOa,
  Bvt,
  Y7r,
  N2e,
  X7r,
  $L,
  Qt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Tn, Ef, pR } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Sd, Mc } from "/$bunfs/root/chunk-3az1ma9k.js";
import { rF, w0n, Nv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { ZA } from "/$bunfs/root/chunk-sbae8g7x.js";
import { roe, mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { Pod, Jto, NKo, Ood } from "/$bunfs/root/chunk-sdefdqdr.js";
import { FG } from "/$bunfs/root/chunk-ex6chwz6.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var we = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/,
  Ae = /^(?:0x[0-9a-f]*|[0-9]+)$/;
function Oe(e) {
  if (e === void 0) return;
  let n;
  for (let r of e.split(",")) {
    let l = r.trim().toLowerCase();
    if (l === "") continue;
    let u = l.split(".");
    if (l.length > 253 || !u.every((f) => we.test(f)) || u.every((f) => Ae.test(f))) return;
    n ??= l;
  }
  return n;
}
function ee(e) {
  if (rF(e) !== void 0) return !0;
  return (
    TF(e, (n) => {
      let r = b(n);
      return r === "ECONNREFUSED" || r === "ConnectionRefused" || (r !== void 0 && roe.has(r));
    }) !== void 0
  );
}
class te {
  builtFor = void 0;
  agent = void 0;
  warnedMalformed = void 0;
  agentFor(e) {
    if (this.agent === void 0 || this.builtFor !== e) {
      let n = new w0n(e.proxyUrl, { ca: e.gatewayCa });
      (n.options = { ...n.options, ca: e.gatewayCa }), (this.builtFor = e), (this.agent = n);
    }
    return this.agent;
  }
  warnMalformedOnce(e) {
    if (this.warnedMalformed === e) return;
    (this.warnedMalformed = e),
      t("[frame-tunnel] CCR_AGENT_PROXY_FRAME_HOSTS is malformed; keeping the gateway routes", {
        level: "warn",
      });
  }
}
var Pe = new W(() => new te());
function ne() {
  if (!Tn()) return;
  let e = s.CCR_AGENT_PROXY_FRAME_HOSTS;
  if (e === void 0) return;
  let n = Pe.of(F().host),
    r = Oe(e);
  if (r === void 0) {
    n.warnMalformedOnce(e);
    return;
  }
  let l = Pod();
  if (l === void 0 || Nv() !== void 0) return;
  return { host: r, agent: n.agentFor(l) };
}
var z = 60,
  ke = 180,
  xe = 32768,
  ve = 1048576,
  re = 262144,
  Me = 1.25,
  oe = { "Content-Encoding": "gzip", "Content-Type": "application/json" };
function oYs(e) {
  if (e === void 0 || e <= 0) return z;
  return Math.min(ke, z + Math.floor(e / xe));
}
function Ce(e, n) {
  return n * oYs(e) <= e * z;
}
async function Le({ url: e, body: n, storageV5: r }) {
  let l = y(n),
    u = l.length,
    f = Jto(e, l, r, "frame_publish");
  if (f === void 0) return { gzipped: null, encoding: void 0, jsonChars: u };
  let g = Buffer.byteLength(l),
    R = (h) => ({
      gzipped: null,
      jsonChars: u,
      encoding: { json_bytes: g, wire_bytes: g, body_gzip: !1, gzip_skip: h },
    });
  if (!f.gzip) return R(f.reason);
  let d = oYs(g) / z;
  if (g >= ve) {
    let h = l.slice(0, re),
      P = Buffer.byteLength(h) / (await Jgd(h)).length;
    if (P * Me < d)
      return (
        t(
          `[artifact] publish body sent uncompressed: its first ${re} characters compress only ${P.toFixed(2)}x, and a body of ${g} bytes needs ${d.toFixed(2)}x to finish inside the server's 60-second read limit for a compressed upload`,
        ),
        R("deadline_ratio")
      );
  }
  let _ = await Qgd(l);
  if (!Ce(g, _.length))
    return (
      t(
        `[artifact] publish body sent uncompressed: gzip only got ${g} bytes down to ${_.length}, too little to finish inside the server's 60-second read limit for a compressed upload`,
      ),
      R("deadline_ratio")
    );
  return {
    gzipped: _,
    jsonChars: u,
    encoding: { json_bytes: g, wire_bytes: _.length, body_gzip: !0 },
  };
}
function Be(e) {
  if (typeof e !== "object" || e === null || Array.isArray(e)) return !1;
  let n = Object.getPrototypeOf(e);
  return n === Object.prototype || n === null;
}
function Ge(e) {
  if (!e.ok)
    return {
      status: 0,
      header: () => {
        return;
      },
      bodyText: async () => "",
    };
  return {
    status: e.status,
    header: (n) => {
      let r = e.response?.headers?.[n];
      return typeof r === "string" ? r : void 0;
    },
    bodyText: async () =>
      typeof e.data === "string" ? e.data : e.data === void 0 ? "" : y(e.data),
  };
}
async function ae({ url: e, body: n, storageV5: r, signal: l, send: u, onEncoding: f }) {
  if (!Be(n)) return u(null);
  let { gzipped: g, encoding: R, jsonChars: d } = await Le({ url: e, body: n, storageV5: r });
  if (R !== void 0) f?.(R);
  if (g === null || R === void 0) return u(null);
  NKo("frame_publish");
  let _ = await u(g);
  return Ood({
    answer: _,
    facts: Ge,
    resendIdentity: () => (
      f?.({
        json_bytes: R.json_bytes,
        wire_bytes: R.json_bytes,
        body_gzip: !1,
        gzip_fallback_status: _.ok ? _.status : 0,
      }),
      u(null)
    ),
    aborted: () => l?.aborted === !0,
    bodyChars: d,
    storageV5: r,
    rollout: "frame_publish",
  });
}
import { Agent as Ne } from "http";
function Ue(e) {
  if (!ZA(e) || !Sd(e)) return !1;
  return nZr(mh(e)?.code) && k(e.request) && e.request.reusedSocket === !0;
}
function Ie(e) {
  if (!Sd(e) || !k(e.request)) return;
  let { agent: n } = e.request,
    r = URL.parse(e.config?.url ?? "", e.config?.baseURL);
  if (!(n instanceof Ne) || r === null) return;
  let l = r.port || (r.protocol === "https:" ? "443" : "80"),
    f = `${r.hostname.replace(/^\[(.*)\]$/, "$1")}:${l}:`;
  for (let [g, R] of Object.entries(n.freeSockets))
    if (g.startsWith(f)) for (let d of R?.slice() ?? []) d.destroy();
}
async function se({ isRead: e, send: n, signal: r, timeoutMs: l }) {
  let u = performance.now();
  try {
    return await n(!1);
  } catch (f) {
    if (!Ue(f)) throw f;
    try {
      Ie(f);
    } catch (d) {
      i(d);
    }
    let g = FG(f, u);
    if (!e || r?.aborted)
      throw (a("artifact_stale_socket", e ? "read_cancelled" : "write_not_resent", g), f);
    let R = l === void 0 || !Number.isFinite(l) || l <= 0 ? void 0 : l - (performance.now() - u);
    if (R !== void 0 && R < 1) throw (m("artifact_stale_socket", "no_time_to_resend", g), f);
    t(
      "[artifact] a read-only request failed because the server had already closed its reused connection \u2014 sending it once more on a new connection",
    );
    try {
      let d = await n(!0, R === void 0 ? void 0 : Math.floor(R));
      return (c("artifact_stale_socket", g), d);
    } catch (d) {
      if (!Mc(d)) m("artifact_stale_socket", "resend_failed", FG(d, u));
      throw d;
    }
  }
}
function RFt(e) {
  return !e.ok && (e.reason === "relay-unavailable" || e.reason === "relay-not-served");
}
var Ye = "x-ccr-relay-upstream",
  ze = "x-ccr-sandbox-egress",
  je = new Set(["disabled", "restricted", "unrestricted"]);
function BSa(e) {
  if (!e.ok || e.route !== "relay" || !cge(e)) return;
  let n = e.response.headers?.[ze];
  return typeof n === "string" && je.has(n) ? n : void 0;
}
var Use = "forbidden: CCR agent tokens",
  He = "Artifacts can't accept a person's own sign-in from an Anthropic-hosted sandbox";
function dge(e, n) {
  return e === 403 && typeof n === "string" && n.trimStart().startsWith(He);
}
var Bse =
  "Artifacts refused this sign-in because Claude Code is using a person's own login or token inside an Anthropic-hosted sandbox with restricted network access. That doesn't show whether any artifact exists or who can open it. The user can remove the login or token they added and let the cloud session make the call under its own sign-in, or run Claude Code outside the sandbox. Tell the user, and don't retry or try another way from this session";
function _ke(e) {
  if (typeof e === "string") return e.trim() === "not found";
  return De(e) && e.error === "not_found";
}
function jSa(e) {
  return typeof e === "string" && e.trim() === "no version";
}
var $e = new Set([401, 403, 404, 413]),
  We = new Set([
    "organization network policy denies artifact storage reads for this session",
    "organization network policy could not be determined for this session; artifact storage reads denied",
  ]),
  Ve = new Set([
    "organization network policy denies artifact storage writes for this session",
    "organization network policy could not be determined for this session; artifact storage writes denied",
  ]);
function ie(e) {
  if (!e.ok || cge(e) || e.status !== 403 || typeof e.data !== "string") return !1;
  let n = e.data.trim();
  return We.has(n) || (C3() && Ve.has(n));
}
var qe = "relay approval required: this change was not approved by the person for this session";
function ue(e) {
  return e.ok && !cge(e) && e.status === 403 && typeof e.data === "string" && e.data.trim() === qe;
}
var Xe = new Set([
    "organization network policy denies artifact reads for this session",
    "organization network policy could not be determined for this session",
  ]),
  XQt =
    "this cloud session's network access is turned off for the organization, or could not be confirmed, so the session gateway does not serve artifact pages or files to it";
function JQt(e, n) {
  return (
    e === 403 &&
    n !== void 0 &&
    n.byteLength <= 256 &&
    Xe.has(Buffer.from(n).toString("utf8").trim())
  );
}
var j = 300000,
  Ke = 15000,
  Ze = 65536,
  ye = new WeakSet(),
  Je = /^(?:x-frame-[a-z0-9-]+|x-ccr-relay-[a-z0-9-]+|accept|if-match)$/i;
function Qe(e) {
  if (!e) return e;
  return io(e, (n, r) => Je.test(r));
}
var Aqr = w("boot"),
  jse = w("blobs"),
  Vto = w("comments"),
  xKo = w("subscriptions"),
  pe = w("types"),
  me = w("type_files"),
  PKo = w("type_create"),
  ge = w("db"),
  rYs = w("sharing"),
  Re = w("publish"),
  _e = w("frames_external"),
  et = w("artifacts_listing"),
  qto = w("content"),
  tt = 256,
  nt = new Set([Vto, xKo, Aqr, _e, pe, me, PKo, ge, Re, jse]),
  rt = "tengu_cobalt_plinth_burnet",
  ot = [
    ...A(Aqr, ["GET /{slug}", "GET /versions/{slug}", "GET /frames", "POST /track"]),
    ...A(_e, ["GET /frames/external"]),
    ...A(et, ["GET /artifacts"]),
    ...A(Re, [
      "POST /deploy/direct",
      "POST /deploy/prepare",
      "POST /upload",
      "GET /contract/latest",
      "GET /contract/{v}",
      "GET /contract/{v}/{file}",
      "GET /contract/{v}/prompt",
      "GET /read/{slug}",
    ]),
    ...A(Vto, [
      "GET /comments/{slug}",
      "POST /comments/{slug}/{thread}",
      "POST /comments/{slug}/{thread}/resolve",
      "POST /comments/{slug}/{thread}/summon-status",
    ]),
    ...A(ge, ["POST /db/agent"]),
    ...A(pe, ["GET /types", "GET /types/{slug}"]),
    ...A(PKo, ["POST /types/{slug}/create"]),
    ...A(w("type_instances"), ["GET /types/{slug}/instances"]),
    ...A(me, [
      "GET /types/{slug}/files/{a}",
      "GET /types/{slug}/files/{a}/{b}",
      "GET /types/{slug}/files/{a}/{b}/{c}",
      "GET /types/{slug}/files/{a}/{b}/{c}/{d}",
      "GET /types/{slug}/files/{a}/{b}/{c}/{d}/{e}",
    ]),
    ...A(qto, [
      "GET /content/{slug}/_f/{ver}/_files.json",
      "GET /content/{slug}/_f/{ver}/_blob/{id}",
    ]),
    ...A(qto, ["GET /content/{slug}/_f/{ver}/_src/{a}"], tt - 1),
    ...A(xKo, ["POST /subscribe/{slug}", "POST /unsubscribe/{slug}"]),
    ...A(w("delete"), ["DELETE /{slug}"]),
    ...A(rYs, ["GET /perm/{slug}", "PATCH /perm/{slug}"]),
    ...A(w("favorites"), ["POST /favorite/{slug}", "DELETE /favorite/{slug}"]),
    ...[],
  ].sort((e, n) => fe(e) - fe(n));
function A(e, n, r = 0) {
  return n.map((l) => {
    let [u, f] = l.split(" ");
    return { method: u, pattern: f.split("/"), family: e, deeper: r };
  });
}
function fe(e) {
  return U(e.pattern, (n) => n.startsWith("{"));
}
function qxn(e, n) {
  let r = n
    .slice(10)
    .replace(/[?#].*$/s, "")
    .split("/");
  return (
    ot.find(
      (u) =>
        u.method === e &&
        u.pattern.length <= r.length &&
        r.length <= u.pattern.length + u.deeper &&
        r.every((f, g) => {
          let R = u.pattern[g];
          return R === void 0 || R.startsWith("{") ? f !== "" : R === f;
        }),
    )?.family ?? null
  );
}
var sYs = "tengu_cobalt_plinth_madder";
function Ske() {
  if (!pR()) return !1;
  if (Bvt() !== void 0) return !1;
  if (!S("tengu_cobalt_plinth_sorrel", !0)) return !1;
  if (!Tn() && !S(sYs, !0)) return !1;
  return Dpd();
}
function C3() {
  return K();
}
function SB(e = null) {
  return Ske() && !he(e);
}
function he(e) {
  if (!tnn() && !be()) return !1;
  if (e !== null && Xxn(e)) return !1;
  let n = le().frameRelay;
  if (!n.botContextNoted)
    (n.botContextNoted = !0), a("artifact_frame_relay", "bot_context_not_served", { hosted: Tn() });
  return !0;
}
function rPe() {
  return Tn() && Ske();
}
var at = "tengu_cobalt_plinth_medlar";
function be() {
  return Ef() && S(at, !1) && xQs();
}
function Yxn() {
  if (Tn()) return tnn() && Tio();
  return be();
}
function xFt() {
  return pR() && S("tengu_cobalt_plinth_fennel", !1) && Yxn();
}
var st = "tengu_cobalt_plinth_comfrey";
function OKo() {
  return Ef() && S(st, !1) && xFt();
}
function Xxn(e) {
  return nt.has(e) && Tn() && S(rt, !1) && Hpd();
}
function V9(e) {
  return (le().frameRelay.declinedUntil.get(e) ?? 0) > Date.now();
}
function sPe(e, n = !1) {
  let r = le().frameRelay,
    l = Date.now() + j;
  if ((r.declinedUntil.set(e, l), n)) r.hopFailedUntil.set(e, l);
  else r.hopFailedUntil.delete(e);
}
function Yto(e) {
  return (le().frameRelay.hopFailedUntil.get(e) ?? 0) > Date.now();
}
function Jxn(e) {
  return (le().frameRelay.servedUntil.get(e) ?? 0) > Date.now();
}
function bNe(e) {
  let n = le().frameRelay;
  n.declinedUntil.delete(e), n.servedUntil.set(e, Date.now() + j), n.vouched.add(e);
}
function PFt(e) {
  return le().frameRelay.vouched.has(e);
}
function iYs(e) {
  le().frameRelay.vouched.delete(e);
}
function it(e) {
  return (le().frameRelay.directRefusedUntil.get(e) ?? 0) > Date.now();
}
function IKo(e) {
  return e.ok && e.status === 403 && aYs(e.data);
}
function aYs(e) {
  return typeof e === "string" && e.trimStart().startsWith(Use);
}
function de(e, n) {
  if (!n.ok) return;
  let { directRefusedUntil: r } = le().frameRelay;
  if (IKo(n)) r.set(e, Date.now() + j);
  else r.delete(e);
}
function QQt(e) {
  if (rPe() || !(e === 401 || e === 403 || e === 404)) return !1;
  if (PFt(UB)) {
    if (e !== 404) iYs(UB);
    return !1;
  }
  return (sPe(UB), !0);
}
function Cit(e) {
  if (rPe() || PFt(UB)) return;
  if (e === void 0 || e === 499) sPe(UB, !0);
}
var Te = () => !0;
function H(e, n, r) {
  le().frameRelay.tunnelDeclinedUntil.set(e, Date.now() + j),
    a("artifact_frame_relay", "tunnel_declined", { family: e, cause: p(n), status: r });
}
var Se = new WeakSet();
function ce(e) {
  return typeof e === "object" && e !== null && Se.has(e);
}
async function Cqr(e, n, r, l, u) {
  let g = (le().frameRelay.tunnelDeclinedUntil.get(u) ?? 0) > Date.now() ? void 0 : ne();
  if (g !== void 0) {
    let d = 0;
    try {
      let _ = await B(e, n, r, {
        ...l,
        host: "frame",
        auth: "session-jwt",
        frameTunnel: g,
        maxRedirects: 0,
      });
      if (!_.ok || cge(_)) return { res: _, tunnelled: !0 };
      if (((d = _.status), d >= 500 || d === 499))
        return (H(u, "hop_failed", d), { res: _, tunnelled: !0 });
    } catch (_) {
      if (Mc(_)) throw _;
      if (!ee(_)) {
        if ((H(u, "threw", 0), typeof _ === "object" && _ !== null)) Se.add(_);
        throw _;
      }
    }
    H(u, d === 0 ? "never_opened" : "refused", d);
  }
  return {
    res: await B(e, Fpd(n), r, { ...l, host: "ccr-gateway", auth: "session-jwt", maxRedirects: 0 }),
    tunnelled: !1,
  };
}
function B(e, n, r, l) {
  switch (e) {
    case "GET":
      return Qt.get(n, l);
    case "POST":
      return Qt.post(n, r, l);
    case "PATCH":
      return Qt.patch(n, r, l);
    case "DELETE":
      return Qt.delete(n, r, l);
  }
}
function lt(e, n, r, l) {
  if (C3()) throw Error("frameApi: this session may not make the direct call");
  let { recoverOAuth401: u, gzipBody: f, ...g } = l,
    R = {
      ...g,
      host: "frame",
      auth: "claude-ai-oauth",
      maxRedirects: 0,
      validateStatus: Te,
      ...(u && !s.CLAUDE_CODE_REMOTE && !s.CLAUDE_CODE_REMOTE_SESSION_ID && { recoverOAuth401: u }),
    },
    { streamUpload: d } = g;
  return se({
    isRead: e === "GET",
    signal: g.signal,
    timeoutMs: R.timeout ?? SOa,
    send: (_, h) => {
      let P = { ...R, ...(_ && { freshConnection: _ }), ...(h !== void 0 && { timeout: h }) };
      if (e !== "POST" || f === void 0 || d === void 0) return B(e, n, r, P);
      return ae({
        url: `${Y7r()}${n}`,
        body: r,
        storageV5: g.storageV5,
        signal: g.signal,
        onEncoding: f.onEncoding,
        send: (M) =>
          M === null
            ? B(e, n, r, P)
            : B(e, n, M, {
                ...P,
                headers: { ...P.headers, ...oe },
                streamUpload: { ...d, tailFloorMs: () => f.tailFloorMs },
              }),
      });
    },
  });
}
function ut() {
  return Bvt() !== void 0 ? s.CLAUDE_CODE_ARTIFACTS_API_TOKEN : void 0;
}
function Rqr() {
  let e = ut();
  if (e) return N2e(`Bearer ${e}`);
  return X7r();
}
async function WSa(e) {
  if (!$L()) return;
  try {
    await bc({ credentials: e });
  } catch {}
}
function cge(e) {
  return e.ok && e.response.headers?.[Ye] !== void 0;
}
function V(e) {
  return e.ok && !cge(e) && $e.has(e.status);
}
function lYs(e) {
  return { refused: V(e), vouched: cge(e) || (e.ok && e.status < 300) };
}
function Xto() {
  return Ske() && !Tn();
}
function Ee(e, n, r, l = !1) {
  let u = r !== "fallback",
    f = r === "strict" && pR(),
    g = C3(),
    R = Ske(),
    d = R ? qxn(e, n) : null;
  if (R && he(d))
    return g || f || (r === "only" && Tn())
      ? { leg: "not-served", relaying: !1, family: null }
      : { leg: "direct", relaying: !1, family: null };
  let _ = R;
  if (d === null)
    return { leg: g || f || (u && Tn() && _) ? "unsent" : "direct", relaying: _, family: d };
  let h = (r === "fallback" || (r === "bound" && !Fe(d))) && !(l && Tn() && it(d));
  if (!g && V9(d) && (h || (!Tn() && !f && Yto(d))))
    return { leg: "direct", relaying: _, family: d };
  return { leg: "relay", relaying: !0, family: d };
}
function Fe(e) {
  return C3() || (Tn() && (e === null || !Xxn(e)));
}
function ft(e, n) {
  switch (e) {
    case "strict":
      return pR();
    case "only":
      return Tn();
    case "bound":
      return Fe(n);
    case "fallback":
      return !1;
  }
}
function MKo(e, n, r = "fallback") {
  return C3() || Ee(e, n, r).leg === "relay" ? "relay" : "direct";
}
async function x(e, n, r, l, u = "fallback") {
  let f = C3() || ft(u, qxn(e, n)),
    { relayProbe: g, relayOnCredentialRefusal: R, ...d } = l,
    _ = async () => ({ ...(await lt(e, n, r, d)), route: "direct", fromFrame: !0 }),
    h = Ee(e, n, u, R),
    P = h.relaying && !Tn(),
    M = (o, O) =>
      u === "fallback"
        ? {
            ok: !1,
            reason: "no-auth",
            detail: `its artifact connection did not carry the request${O ? ` (HTTP ${O})` : ""}, so nothing was sent${o === "relay-unavailable" ? "; one retry is safe" : ""}`,
            route: "relay",
            fromFrame: !1,
          }
        : { ok: !1, reason: o, status: O, route: "relay", fromFrame: !1 },
    C = (o, O) => (
      a("artifact_frame_relay", "relay_only_unavailable", {
        ...(h.family !== null && { family: h.family }),
        status: o,
        probed: O,
        ...(P && { runner: !0 }),
      }),
      M("relay-unavailable", o)
    );
  if (h.leg === "not-served") return M("relay-not-served", 0);
  if (h.leg === "unsent") return C(0, !1);
  let G, E;
  if (h.leg === "relay") E = h.family;
  else {
    let o = await _();
    if (h.family === null || !Tn()) return o;
    if ((de(h.family, o), !o.ok || !IKo(o))) return o;
    if (
      (a("artifact_frame_relay", "direct_refused", {
        family: h.family,
        status: o.status,
        reoffered: R === !0,
      }),
      !R)
    )
      return o;
    (E = h.family), (G = o);
  }
  let N = !1,
    v = () => ({
      ...(P && { runner: !0 }),
      ...(N && { tunnel: !0 }),
      ...(G !== void 0 && { reoffered: !0 }),
    }),
    I = async () => {
      if (G !== void 0) return G;
      let o = await _();
      if (!P) {
        if ((de(E, o), o.ok && IKo(o)))
          a("artifact_frame_relay", "direct_refused", {
            family: E,
            status: o.status,
            reoffered: !1,
          });
      }
      return o;
    },
    {
      refreshOAuth: dt,
      isBackground: ct,
      credentials: yt,
      recoverOAuth401: pt,
      gzipBody: mt,
      ...q
    } = d,
    X = async (o, O, L, D) => {
      let Q = await Cqr(o, O, L, { ...D, headers: Qe(D.headers), validateStatus: Te }, E);
      return ((N = Q.tunnelled), Q.res);
    },
    Y = async (o, O) => {
      if ((sPe(E, o === 0 || o >= 500), f)) return C(o, O);
      let L;
      try {
        let D = await I();
        return ((L = D.ok ? D.status : void 0), { ...D, gatewayDeclined: o });
      } finally {
        a("artifact_frame_relay", "relay_unavailable", {
          family: E,
          status: o,
          probed: O,
          ...(L !== void 0 && { direct_status: L }),
          ...v(),
        });
      }
    };
  if (g !== void 0 && !Jxn(E)) {
    let o;
    try {
      o = await X("GET", g, void 0, { signal: q.signal, timeout: Ke, maxContentLength: Ze });
    } catch (O) {
      if (Mc(O)) throw O;
      return ((N = ce(O)), Y(0, !0));
    }
    if (!o.ok) return f ? C(0, !0) : I();
    if (ie(o))
      a("artifact_frame_relay", "relay_policy_refused", {
        family: E,
        status: o.status,
        probed: !0,
        ...v(),
      });
    else if (V(o) || (!cge(o) && (o.status >= 500 || o.status === 499))) return Y(o.status, !0);
    else if (!cge(o) && o.status >= 300) return f ? C(o.status, !0) : I();
    bNe(E);
  }
  let T;
  try {
    T = await X(e, n, r, q);
  } catch (o) {
    if (!Mc(o)) {
      if (((N = ce(o)), rF(o) !== void 0)) return Y(0, !1);
      if (
        (sPe(E, !0),
        m("artifact_frame_relay", "request_error", { family: E, ...v() }),
        typeof o === "object" && o !== null)
      )
        ye.add(o);
    }
    throw o;
  }
  if (!T.ok) return f ? C(0, !1) : I();
  if (ie(T) || ue(T)) {
    let o = ue(T);
    return (
      bNe(E),
      a("artifact_frame_relay", o ? "relay_approval_refused" : "relay_policy_refused", {
        family: E,
        status: T.status,
        ...v(),
      }),
      { ...T, route: "relay", fromFrame: !1, gatewayPolicy: o ? "unapproved" : "network-off" }
    );
  }
  if (V(T)) return Y(T.status, !1);
  let Z = cge(T),
    J = Z || T.status < 300;
  if (J) bNe(E), c("artifact_frame_relay", { family: E, status: T.status, upstream: Z, ...v() });
  else if (T.status >= 500 || T.status === 499) {
    let o = u !== "fallback" && T.status === 503 ? hh(T.response.headers?.["retry-after"]) : void 0;
    if (o !== void 0)
      return (
        a("artifact_frame_relay", "relay_busy", {
          family: E,
          status: T.status,
          retry_after_ms: o,
          ...v(),
        }),
        { ...T, route: "relay", fromFrame: !1, gatewayRetryAfterMs: o }
      );
    sPe(E, !0), m("artifact_frame_relay", "relay_error", { family: E, status: T.status, ...v() });
  } else a("artifact_frame_relay", "relay_refused", { family: E, status: T.status, ...v() });
  return { ...T, route: "relay", fromFrame: J };
}
function wB(e) {
  return typeof e === "object" && e !== null && ye.has(e);
}
function kNe(e) {
  return e.route === "relay" ? w("relay") : w("http");
}
function gze(e) {
  return wB(e) ? w("relay") : w("http");
}
var Hh = {
  get(e, n) {
    return x("GET", e, void 0, n);
  },
  post(e, n, r) {
    return x("POST", e, n, r);
  },
  postRelayOnly(e, n, r) {
    return x("POST", e, n, r, "only");
  },
  postRelayStrict(e, n, r) {
    return x("POST", e, n, r, "strict");
  },
  getRelayStrict(e, n) {
    return x("GET", e, void 0, n, "strict");
  },
  getRelayOnly(e, n) {
    return x("GET", e, void 0, n, "only");
  },
  postRelayBound(e, n, r) {
    return x("POST", e, n, r, "bound");
  },
  getRelayBound(e, n) {
    return x("GET", e, void 0, n, "bound");
  },
  patchRelayOnly(e, n, r) {
    return x("PATCH", e, n, r, "only");
  },
  deleteRelayOnly(e, n) {
    return x("DELETE", e, void 0, n, "only");
  },
};
export {
  oYs,
  RFt,
  BSa,
  Use,
  dge,
  Bse,
  _ke,
  jSa,
  XQt,
  JQt,
  Aqr,
  jse,
  Vto,
  xKo,
  PKo,
  rYs,
  qto,
  qxn,
  sYs,
  Ske,
  C3,
  SB,
  rPe,
  Yxn,
  xFt,
  OKo,
  Xxn,
  V9,
  sPe,
  Yto,
  Jxn,
  bNe,
  PFt,
  iYs,
  IKo,
  aYs,
  QQt,
  Cit,
  Cqr,
  Rqr,
  WSa,
  cge,
  lYs,
  Xto,
  MKo,
  wB,
  kNe,
  gze,
  Hh,
};
