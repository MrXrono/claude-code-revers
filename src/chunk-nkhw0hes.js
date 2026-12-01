// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, yX, Kr, hP, XCt, s4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, A, Ze, H, d, b, TF } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn, ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { y0n, gZ, _0n } from "/$bunfs/root/chunk-nygg6d2r.js";
import { dP, ATe, RTe } from "/$bunfs/root/chunk-2zt9v3a9.js";
import {
  vin,
  mja,
  hja,
  Cci,
  Kd,
  xZo,
  li,
  x6,
  oTe,
  HVe,
  Xin,
  xH,
  ean,
  Vct,
  tan,
  nan,
  HZo,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, ne, qe, ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { zss } from "/$bunfs/root/chunk-16659z4r.js";
import { o, M, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ir, Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { PKe } from "/$bunfs/root/chunk-td9w3nc8.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  Due,
  VL,
  mH,
  Ern,
  w$e,
  O7o,
  uoe,
  rF,
  H7,
  Nv,
  Sk,
  jye,
  Nri,
  eIe,
  q1t,
  dZr,
  Rrn,
  Fv,
} from "/$bunfs/root/chunk-hw2hbqqy.js";
import { $ri, JT, Wri, $7o, WEt, XHa, JHa, Gri } from "/$bunfs/root/chunk-aaeye8h9.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { iI, moe, Tsi, lXo, ve, Bue, vc, j0n } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Yns, Mdi } from "/$bunfs/root/chunk-gp5zg7y0.js";
import { cF, qAd, YAd, p1, Dae } from "/$bunfs/root/chunk-92yg74mg.js";
import {
  s6,
  Udt,
  Bdt,
  fEe,
  vZr,
  R0n,
  jdt,
  Hue,
  dsi,
  En,
  ge,
  uae,
  Mg,
  N7,
  Y7o,
  iF,
  Uv,
  JL,
  T$e,
  vZ,
  r1,
} from "/$bunfs/root/chunk-xs6bnakv.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { t1 } from "/$bunfs/root/chunk-crexascc.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { TQo } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { iMe, OH } from "/$bunfs/root/chunk-5pa5wwth.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Efe } from "/$bunfs/root/chunk-by6grcr8.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHmac as en, X509Certificate as lt } from "crypto";
import { lookup as at } from "dns/promises";
import { request as tn } from "http";
import { Agent as pt, request as nn } from "https";
import { isIPv4 as Y, isIPv6 as X } from "net";
import { connect as on, checkServerIdentity as sn, rootCertificates as an } from "tls";
import { Agent as zt, request as Yt } from "https";
class Ve {
  seenAt = void 0;
  settledAt = void 0;
}
var $t = new W(() => new Ve());
function Ge() {
  return $t.of(F().host);
}
function Sri(e) {
  let n = Ge(),
    r = Kr()?.url;
  if (r !== void 0 && r !== n.settledAt && typeof e === "string" && e !== "") n.seenAt = r;
}
function Ukd() {
  let e = Ge(),
    n = Kr()?.url;
  if (n === void 0) return !1;
  return ((e.settledAt = n), e.seenAt === n);
}
import { X509Certificate as Lt } from "crypto";
import { request as Dt } from "http";
import { isIP as Ht } from "net";
import { checkServerIdentity as Ft, connect as Mt } from "tls";
import { lookup as kt } from "dns";
import { connect as Ut, isIPv4 as Be, isIPv6 as Ke, Socket as xt } from "net";
var Z = [
    "10.0.0.0/8",
    "172.16.0.0/12",
    "192.168.0.0/16",
    "127.0.0.0/8",
    "169.254.0.0/16",
    "100.64.0.0/10",
  ],
  me = ["192.0.2.0/24", "198.51.100.0/24", "203.0.113.0/24"],
  We = ["198.18.0.0/15", "192.0.0.0/24", ...me],
  ye = ["0.0.0.0/8", "192.88.99.0/24", "224.0.0.0/4"];
function z(e) {
  let n = e.replace(/%.*$/, "").toLowerCase();
  if (Be(n)) return Z.some((g) => iMe(n, g));
  if (!Ke(n)) return !1;
  let r = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(n);
  if (r?.[1]) return z(r[1]);
  if (n === "::1") return !0;
  let l = parseInt(/^([0-9a-f]{1,4}):/.exec(n)?.[1] ?? "0", 16);
  return (l >= 65152 && l <= 65215) || (l >= 64512 && l <= 65023);
}
function we(e, n, r, l) {
  if (!iMe(l, e))
    return new A(
      `${n} answered from ${l || "an unknown address"}, outside its declared network ${e}: the name resolved differently between lookup and connect. Try again.`,
      "gateway login: gateway address outside declared network",
    );
  if (!iMe(r, e))
    return new A(
      `Claude Code only signs in to ${n} from inside its declared network ${e} (managed settings), and this machine is connecting from ${r || "an unknown address"}, outside it. Sign in ` +
        "from the host OS on that network \u2014 not from a container, WSL2, or a " +
        `VPN whose addresses sit outside ${e}.`,
      "gateway login: this machine is outside the declared network",
    );
  return;
}
var wri = "gateway host resolved to a public address";
function _e(e) {
  return Object.assign(Error(wri), { code: "EADDRNOTPRIVATE", ...(e !== void 0 && { cause: e }) });
}
function Ae(e) {
  return function (r, l, g) {
    kt(r, { ...l, all: !0 }, (h, y) => {
      let w = y ?? [],
        _ = w.find((v) => (e ? !iMe(v.address, e) : !z(v.address))),
        R = h ?? (_ ? _e() : null);
      if (l.all) g(R, R ? [] : w);
      else g(R, w[0]?.address ?? "", w[0]?.family);
    });
  };
}
function Ce(e, n, r) {
  e.prependOnceListener("connect", () => {
    let { localAddress: l = "", remoteAddress: g = "" } = e,
      h = we(n, r, l, g);
    if (h) e.destroy(_e(h));
  });
}
function ze(e, n, r) {
  if (r === void 0 && (Be(e) || Ke(e)) && !z(e)) {
    let g = new xt();
    return (process.nextTick((h, y) => h.destroy(y), g, _e()), g);
  }
  let l = Ut({ host: e, port: n, lookup: Ae(r) });
  if (r !== void 0) Ce(l, r, e);
  return l;
}
var JQr = new Set([
    "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
    "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
    "UNABLE_TO_GET_ISSUER_CERT",
  ]),
  Vt = 5000,
  Gt = 8,
  Ye = new WeakMap(),
  Je = new WeakSet();
function Bt(e, n, r, l, g) {
  let h = { Host: r };
  if (e.username || e.password)
    h["Proxy-Authorization"] =
      "Basic " +
      Buffer.from(`${decodeURIComponent(e.username)}:${decodeURIComponent(e.password)}`).toString(
        "base64",
      );
  else if (n) h["Proxy-Authorization"] = n;
  return new Promise((y, w) => {
    let _ = Dt({
      method: "CONNECT",
      path: r,
      headers: h,
      signal: l,
      ...(g
        ? { createConnection: () => g }
        : { host: e.hostname.replace(/^\[|\]$/g, ""), port: Number(e.port) || 80, agent: !1 }),
    });
    _.once("connect", (R, v) => {
      if (R.statusCode === 200) y(v);
      else
        v.destroy(),
          t(`CA certs: The proxy answered CONNECT with ${R.statusCode}`),
          w(Error("proxy CONNECT refused"));
    }),
      _.once("error", w),
      _.end();
  });
}
function Kt(e, n, r, l) {
  return new Promise((g, h) => {
    let y = ze(e, n, r.network),
      w = () => {
        y.destroy(), h(Error("served-chain read: gave up connecting"));
      };
    l.addEventListener("abort", w, { once: !0 }),
      y.once("error", (_) => {
        l.removeEventListener("abort", w), h(_);
      }),
      y.once("connect", () => {
        if (!y.destroyed) l.removeEventListener("abort", w), g(y);
      });
  });
}
function je(e, n, r, l, g = !1) {
  return new Promise((h) => {
    let y = g ? "the https:// proxy's" : "the server's",
      w = JT(),
      _ = Mt({
        host: e,
        port: n,
        ...(Ht(e) === 0 && { servername: e }),
        ...(r && { socket: r }),
        ...(w && { ca: w }),
        rejectUnauthorized: !1,
      }),
      R = new AbortController(),
      v = (E, S = !1) => {
        R.abort(), _.destroy(), r?.destroy(), h({ certificates: E, failed: S });
      };
    l.addEventListener(
      "abort",
      () => {
        t(`CA certs: Gave up reading ${y} certificates`), v([]);
      },
      { once: !0, signal: R.signal },
    );
    for (let E of [_, ...(r ? [r] : [])])
      E.once("error", (S) => {
        if (!R.signal.aborted) t(`CA certs: Could not read ${y} certificates: ${d(S)}`);
        v([], !0);
      }),
        E.once("close", () => v([], !0));
    _.once("secureConnect", () => {
      if (_.authorized) {
        if (g && Ft(e, _.getPeerCertificate()) === void 0) {
          R.abort(), h({ certificates: [], failed: !1, verified: _ });
          return;
        }
        v([]);
        return;
      }
      let E = [],
        S = new Set(),
        T = _.getPeerCertificate(!0);
      while (T?.raw && !S.has(T.fingerprint256) && E.length < Gt) {
        S.add(T.fingerprint256);
        try {
          E.push(new Lt(T.raw));
        } catch {}
        T = T.issuerCertificate === T ? void 0 : T.issuerCertificate;
      }
      v(E);
    });
  });
}
async function Wt(e, n, r, l) {
  let g = AbortSignal.timeout(Vt),
    h,
    y;
  try {
    let w = Nv(),
      _ = dZr();
    if (w === void 0 && jye())
      return (
        t(
          "CA certs: Not reading the server's certificates: a proxy variable is set, but none that the read can use. Set https_proxy, which is read first, to a complete http:// or https:// URL, or try adding the cross-certificate to the NODE_EXTRA_CA_CERTS file",
        ),
        a("api_served_chain_read", "proxy_variable_unusable"),
        "unread"
      );
    let R = w !== void 0 && !Sk(e) ? new URL(w) : void 0;
    if (R && l)
      return (
        t(
          "CA certs: Not reading the server's certificates: a proxy now applies to a request that was bound to its network while no proxy applied",
        ),
        a("api_served_chain_read", "proxy_appeared_while_bound"),
        "unread"
      );
    if (R && R.protocol !== "http:" && R.protocol !== "https:")
      return (
        t(
          "CA certs: Not reading the server's certificates through a proxy that is neither http:// nor https://. Try adding the cross-certificate to the NODE_EXTRA_CA_CERTS file",
        ),
        a("api_served_chain_read", "proxy_not_supported"),
        "nothing"
      );
    t(
      "CA certs: Reading the certificates that the server, or an https:// proxy on the way to it, presents, to see whether the chain needs a system cross-certificate the CA list left out",
    );
    let v = `${n.includes(":") ? `[${n}]` : n}:${r}`,
      E =
        R?.protocol === "https:"
          ? await je(R.hostname.replace(/^\[|\]$/g, ""), Number(R.port) || 443, void 0, g, !0)
          : void 0;
    if (((y = E?.verified), R && (!E || y))) h = await Bt(R, _, v, g, y);
    else if (l) h = await Kt(n, r, l, g);
    let S = E && !y ? E : g.aborted ? void 0 : await je(n, r, h, g);
    if (S === void 0 || g.aborted) return (a("api_served_chain_read", "read_timed_out"), "unread");
    if (S.failed) return (a("api_served_chain_read", "read_failed"), "unread");
    JT();
    let T = Gri();
    if (!XHa(S.certificates)) {
      if (S === E)
        t(
          "CA certs: Not reading the server's certificates: the https:// proxy's own certificate did not verify for the proxy's host, and its chain names no cross-certificate that the CA list left out. Check that the certificate names that host and is in date; if its CA is missing from the list, try adding that CA to the NODE_EXTRA_CA_CERTS file",
        );
      return (
        a("api_served_chain_read", S === E ? "proxy_cert_unverified" : "read_named_nothing"),
        "nothing"
      );
    }
    if ((JT(), Gri() >= T)) return (a("api_served_chain_read", "read_kept_conflicting"), "nothing");
    return (Fv(), c("api_served_chain_read"), "restored");
  } catch (w) {
    return (
      t(
        `CA certs: Could not read the server's certificates (where a proxy is set, the failure may be on the way to it): ${d(w)}`,
      ),
      a("api_served_chain_read", g.aborted ? "read_timed_out" : "read_failed"),
      "unread"
    );
  } finally {
    h?.destroy(), y?.destroy();
  }
}
async function QQr(e, n, { afterModelRequest: r = !1, binding: l } = {}) {
  let g = JT();
  if (!e || !g || n?.aborted || (gt() && !r) || s.ANTHROPIC_UNIX_SOCKET || !JHa()) return !1;
  let h;
  try {
    h = new URL(e);
  } catch {
    return !1;
  }
  if (h.protocol !== "https:") return !1;
  let y = h.hostname.replace(/^\[|\]$/g, ""),
    w = Number(h.port) || 443,
    _ = `${y}:${w}${l ? `@${l.network ?? "private"}` : ""}`,
    R = Ye.get(g) ?? new Map();
  Ye.set(g, R);
  let v = R.get(_);
  if (v === void 0)
    (v = Wt(e, y, w, l).then((O) => {
      if (O === "unread") R.delete(_);
      else if (O === "restored" && l) Je.add(g);
      return O;
    })),
      R.set(_, v);
  if (!n) return (await v) === "restored";
  let E = new AbortController(),
    S = new Promise((O) => {
      n.addEventListener("abort", () => O("unread"), { once: !0, signal: E.signal });
    }),
    T = await Promise.race([v, S]);
  return (E.abort(), T === "restored");
}
function Xe(e) {
  return TF(e, (n) => JQr.has(b(n) ?? "")) !== void 0;
}
async function bri(e, n, r, l, { repeatable: g = !1, binding: h } = {}) {
  let y = $7o();
  try {
    return await n();
  } catch (w) {
    if (!Xe(w) || l?.aborted) throw w;
    let _ = !1;
    if (!Wri(y)) {
      let R = xr(l, { timeoutMs: r, refTimer: !0 });
      _ = await QQr(e, R.signal, { binding: h })
        .catch((v) => (i(v), !1))
        .finally(R.cleanup);
    }
    if (!g || !(_ || (Wri(y) && (h === void 0 || (y !== void 0 && Je.has(y))))) || l?.aborted)
      throw w;
  }
  try {
    return await n();
  } catch (w) {
    if (Xe(w)) a("api_served_chain_read", "retry_failed_again");
    throw w;
  }
}
var qt = "/gateway-api/gateway-hosts/check",
  et = 8192,
  jt = f(() =>
    u({
      host: o(),
      listed: M(),
      served: M().nullable(),
      canonical: o()
        .optional()
        .catch(void 0),
    }),
  );
class G extends A {
  kind;
  constructor(e, n, r) {
    super(e, n);
    this.kind = r;
  }
}
class D extends A {}
async function st(e) {
  let n = e?.pause();
  try {
    return await q1t();
  } finally {
    n?.();
  }
}
async function Re(
  e,
  n,
  { timeoutMs: r, presentClientCertificate: l, authorization: g, helperClock: h },
) {
  let y = new URL(qt, `https://${e}`);
  if ((y.searchParams.set("host", n), g !== void 0 && !/^[\x20-\x7e]+$/.test(g))) g = void 0;
  let w = y.href,
    _ = Nv(),
    R = _ !== void 0 && !Sk(w);
  if (R) await st(h);
  let v = { timedOut: !1 },
    E = await (async () => {
      let O = await Pe(y, {
        proxyUrl: R ? _ : void 0,
        presentClientCertificate: l,
        authorization: g,
        caCerts: JT(),
        timeoutMs: r,
        helperClock: h,
        attempt: v,
      });
      if (O.status === 429 || (O.status >= 500 && O.status <= 599))
        throw new G(
          `HTTP ${O.status}`,
          "gateway host check answered a 429 or 5xx status",
          "http-status",
        );
      if (O.status !== 200)
        throw new D(`HTTP ${O.status}`, "gateway host check answered a non-200 status");
      return O.body;
    })().catch((O) => {
      if (!v.timedOut && (O instanceof D || O instanceof G)) throw O;
      throw new G(v.timedOut ? j : Q(O), "gateway host check got no answer", "no-answer");
    }),
    S;
  try {
    S = te(E);
  } catch {
    throw new D("not a host-check answer (not JSON)", "gateway host check answer was not JSON");
  }
  let T = jt().safeParse(S);
  if (!T.success)
    throw new D(
      "not a host-check answer (unrecognized JSON)",
      "gateway host check answer was not a host-check object",
    );
  if (T.data.host !== n.toLowerCase().replace(/\.$/, ""))
    throw new D(
      "it answered about another hostname",
      "gateway host check answered about another hostname",
    );
  return T.data;
}
var j = "timed out",
  Xt = "answer exceeds size limit",
  tt = () => new D(Xt, "gateway host check answer exceeds size limit"),
  Jt = "the proxy requires authentication, HTTP 407",
  Zt = 160,
  Ee = "TLS connection not accepted";
function Q(e) {
  let n = ne(
      d(e)
        .replace(/\s*For more information, pass `verbose: true`.*$/s, "")
        .replace(/[^\x20-\x7e]/gu, "?")
        .trim(),
      Zt,
    ),
    r = b(e);
  if (r === "ERR_TLS_CERT_ALTNAME_INVALID" || /does not match certificate's altnames/i.test(n))
    return (
      t(`[gateway] certificate for another name: ${n}`),
      `${Ee}: the certificate is for another name`
    );
  if (gZ(r) === "refused") return "connection refused";
  if (r?.startsWith("HPE_") || /^Parse Error/i.test(n)) return "not an HTTP response";
  if (r === "ENOTFOUND" || /ENOTFOUND|getaddrinfo/i.test(n)) return "the name does not resolve";
  if (/timed? ?out|TimedOut/i.test(n)) return j;
  if (_0n(r, n))
    return `${Ee}: certificate signature failure, which two trusted CA certificates with the same name can cause after a CA renewal`;
  if (/certificate|altnames|self[- ]signed|CERT_|SSL|TLS/i.test(n)) return `${Ee}: ${n}`;
  return n;
}
async function Bkd(e, n, r, l) {
  try {
    let g = new URL(`${e.replace(/\/$/, "")}/managed/settings`);
    if (g.protocol !== "https:") return;
    let h = Sk(g.href) ? void 0 : Nv(),
      y = { timedOut: !1 },
      w = await Pe(g, nt(g, h, n, r, y))
        .catch(async (_) => {
          if (y.timedOut || !l || !rt(_)) throw _;
          let R = await QQr(g.href)
            .then((v) => (v ? nt(g, h, n, r, y) : void 0))
            .catch((v) => {
              i(v);
              return;
            });
          if (R === void 0) throw _;
          return Pe(g, R).catch((v) => {
            if (rt(v)) a("api_served_chain_read", "retry_failed_again");
            throw v;
          });
        })
        .catch((_) => ({ unanswered: y.timedOut ? j : Q(_) }));
    if ("unanswered" in w) return w;
    if ((Sri(w.gatewayVersion), w.status === 429 || (w.status >= 500 && w.status <= 599)))
      return { unanswered: `HTTP ${w.status}` };
    return !w.isGatewaysOwnNow ? void 0 : w.status === 304 ? !0 : w.status === 404 ? !1 : void 0;
  } catch {
    return;
  }
}
function nt(e, n, r, l, g) {
  return {
    proxyUrl: n,
    presentClientCertificate: !0,
    authorization: /^[\x20-\x7e]+$/.test(r) ? r : void 0,
    caCerts: Ern(Due(e)),
    timeoutMs: l,
    helperClock: void 0,
    attempt: g,
    statusOnlyAs: `claude-cli/${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION} (external, ${zss})`,
  };
}
function rt(e) {
  return TF(e, (n) => JQr.has(b(n) ?? "")) !== void 0;
}
async function Pe(e, n) {
  try {
    return await ot(e, n);
  } catch (r) {
    let l = rF(r);
    if (l?.connectStatus === 407 && eIe() !== void 0) {
      let g = l.headers["proxy-authenticate"];
      if ((Rrn(Array.isArray(g) ? g[0] : g), (await st(n.helperClock)) !== null))
        return await ot(e, n).catch((y) => {
          throw it(y) ?? y;
        });
    }
    throw it(r) ?? r;
  }
}
async function ot(e, n) {
  let r = AbortSignal.timeout(n.timeoutMs);
  try {
    return await rn(Qt(e, n, r), n.timeoutMs, j);
  } catch (l) {
    if (r.aborted || (l instanceof Error && l.message === j)) n.attempt.timedOut = !0;
    throw l;
  }
}
function it(e) {
  let n = rF(e);
  if (n === void 0) return;
  return n.connectStatus === 407
    ? new G(Jt, "gateway host check met a proxy authentication challenge", "proxy-auth")
    : new G(
        `the proxy did not connect to it, ${uoe(n.connectStatus)}`,
        "gateway host check got no tunnel through the proxy",
        "no-answer",
      );
}
function Qt(
  e,
  { proxyUrl: n, presentClientCertificate: r, authorization: l, caCerts: g, statusOnlyAs: h },
  y,
) {
  let w = { ...(r && mH()), ...(g && { ca: g }) },
    _ = n === void 0 ? new zt({ ...w, keepAlive: !1 }) : Nri(n, w),
    R = e.hostname.replace(/^\[|\]$/g, "");
  return new Promise((v, E) => {
    let S = Yt(
      {
        host: R,
        port: e.port ? Number(e.port) : 443,
        path: `${e.pathname}${e.search}`,
        method: "GET",
        headers: {
          Accept: "application/json",
          "User-Agent": h ?? qi(),
          ...(h !== void 0 && {
            "If-None-Match": "*",
            "Cache-Control": "no-cache",
            Pragma: "no-cache",
          }),
          ...(l !== void 0 && { Authorization: l }),
        },
        agent: _,
        ...w,
        ...O7o(R),
        signal: y,
      },
      (T) => {
        let O = T.statusCode ?? 0;
        if (h !== void 0) {
          let L = T.headers["x-cc-gateway-version"],
            K = Boolean(L) && /\bno-store\b/i.test(T.headers["cache-control"] ?? "");
          T.destroy(), v({ status: O, body: "", isGatewaysOwnNow: K, gatewayVersion: L });
          return;
        }
        if (O !== 200) {
          T.resume(), v({ status: O, body: "" });
          return;
        }
        if (Number(T.headers["content-length"] ?? "0") > et) {
          T.destroy(), E(tt());
          return;
        }
        let I = [],
          x = 0;
        T.on("data", (L) => {
          if (((x += L.length), x > et)) {
            T.destroy(), E(tt());
            return;
          }
          I.push(L);
        }),
          T.once("end", () => {
            if (T.complete) v({ status: O, body: Buffer.concat(I).toString("utf8") });
            else E(Error("response ended early"));
          }),
          T.once("error", (L) => E(H(L))),
          T.once("close", () => E(Error("response ended early")));
      },
    );
    S.once("error", (T) => E(H(T))), S.end();
  }).finally(() => _.destroy());
}
function hZ(e) {
  let n = e.trim();
  if (!/^https?:\/\//i.test(n)) n = `https://${n}`;
  let r = new URL(n);
  if (r.protocol === "http:" && !OH(r.hostname))
    throw Error(
      "Gateway URL must use https:// (got http://). Plain HTTP is only allowed for localhost during development.",
    );
  return r.href.replace(/\/+$/, "");
}
class U extends A {
  unresolved;
  constructor(e, n, r) {
    super(e, n);
    this.unresolved = r;
  }
}
class ee extends A {}
class be extends A {}
var Se = 8,
  dt = 4;
function ht(e) {
  let n = (g) =>
    new A(
      `gatewayInternalNetworks in managed settings ${g}.`,
      "gateway login: invalid gatewayInternalNetworks",
    );
  if (e.includes(Cci))
    throw n("is not a list of CIDR strings; sign-in is refused until it is fixed");
  let r = e.map((g) => {
      let h = g.trim(),
        [y = "", w = ""] = h.split("/"),
        _ = Number(w),
        R = y.split(".").reduce((S, T) => S * 256 + Number(T), 0);
      if (!Y(y) || !iMe(y, h) || _ < Se || R % 2 ** (32 - _) !== 0)
        throw n(
          `entry "${h}" is not an IPv4 block written as first-address/prefix, /${Se} to /32 (like 203.0.113.0/24, but your own)`,
        );
      let v = `${y}/${_}`,
        E = [...Z, ...We, ...ye].find((S) => iMe(y, S) || iMe(qe(S, "/"), v));
      if (E)
        throw n(
          Z.includes(E)
            ? `entry "${h}" overlaps private address space (${E}), where /login accepts a gateway without this key; declare only the public block your network is numbered from`
            : me.includes(E)
              ? `entry "${h}" overlaps ${E}, a documentation example range that is no one's network`
              : ye.includes(E)
                ? `entry "${h}" overlaps ${E}, reserved address space no network is numbered from`
                : `entry "${h}" overlaps ${E}, which VPN and NAT64 clients use locally`,
        );
      return v;
    }),
    l = C(r);
  if (l.length > dt) throw n(`lists ${l.length} blocks; at most ${dt} are accepted`);
  for (let [g, h] of l.entries()) {
    let y = l.find((w, _) => _ > g && (iMe(qe(h, "/"), w) || iMe(qe(w, "/"), h)));
    if (y) throw n(`entries "${h}" and "${y}" overlap; list disjoint blocks`);
  }
  return l;
}
var mt = ["claude.fedstart.com", "claude.palantirfedstart.com"],
  re = new Set([...mt]);
function mHa(e) {
  return mt.includes(e);
}
function m0n(e) {
  return re.has(e);
}
var dn = "fa1b59ed47a63ea89b36bbb033a12fbfc68878f4eba30bf33d02ae50c0078d10",
  Te = [
    {
      facts: ["c028ad45a4a145ff5902a1c6d213d0cc7e26ba7b9980642d5a0f6643dbcc6f40"],
      notAfter: "2027-11-22",
    },
    {
      facts: ["d59c6a89446e53f96f74e8968c737657a9d67fb5ed49a317d7ffc83ec90c2581"],
      notAfter: "2027-11-22",
    },
    {
      facts: ["577e99b203598104658ef51009a6708354a64fc62671e6f8d52c08e0b2c47d91"],
      notAfter: "2027-11-22",
    },
    {
      facts: ["9093115ccf5de088a0ba25ea6f1c6045f856fcc8a2b33a65ee308872b00a3a76"],
      notAfter: "2027-11-22",
    },
  ];
function hHa(
  e = Te,
  n = Date.now(),
  r = Date.parse(
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.BUILD_TIME,
  ),
) {
  return e.filter((l) => {
    let g = /^\d{4}-\d{2}-\d{2}$/.test(l.notAfter) ? Date.parse(l.notAfter) : NaN;
    return n < g && g <= r + 31622400000;
  });
}
function gHa(e) {
  return Qe(
    e.facts.toSorted().join(`
`),
  );
}
function yt(e) {
  return en("sha256", dn).update(e).digest("hex");
}
function Oe(e) {
  try {
    let n = new lt(e).publicKey;
    return `ca:${Qe(n.export({ type: "spki", format: "der" }))}`;
  } catch {
    return "ca:";
  }
}
function cn(e, n = an) {
  try {
    let r = new lt(e),
      { asymmetricKeyType: l, asymmetricKeyDetails: g } = r.publicKey,
      h = Oe(e);
    if (n.length === 0)
      return "this runtime has no built-in root certificates, so Claude Code cannot tell a public CA from a private one and allowlists no root";
    if (n.some((w) => Oe(w) === h)) return "a root the runtime bundles, so a public CA";
    if (!r.ca || !r.verify(r.publicKey)) return "not a self-signed CA certificate";
    return (
      l === "rsa"
        ? (g?.modulusLength ?? 0) >= 2048
        : l === "ec"
          ? ["prime256v1", "secp384r1", "secp521r1"].includes(g?.namedCurve ?? "")
          : l === "ed25519"
    )
      ? void 0
      : "its key is not RSA of 2048 bits or more, ECDSA on P-256, P-384 or P-521, or Ed25519";
  } catch {
    return "it is not a certificate, or its key is of a kind this runtime cannot read";
  }
}
function un(e) {
  let n = new Set(e.flatMap((r) => r.facts));
  return (JT() ?? [])
    .flatMap((r) => r.match(VL) ?? [])
    .map((r) => ({ fact: Oe(r), pem: r }))
    .filter((r) => n.has(yt(r.fact)))
    .filter((r) => {
      let l = cn(r.pem);
      if (l !== void 0) t(`[gateway] customer allowlist: a listed root is skipped: ${l}`);
      return l === void 0;
    });
}
function fn(e = "") {
  let n = e.replace(/^::ffff:/, "");
  if (!Y(n)) return [];
  let r = n.split(".").reduce((l, g) => l * 256 + Number(g), 0);
  return Array.from({ length: 33 - Se }, (l, g) => {
    let h = r - (r % 2 ** g);
    return `cidr:${[24, 16, 8, 0].map((y) => (h >>> y) & 255).join(".")}/${32 - g}`;
  });
}
async function ln(e) {
  if (Te.length === 0 || !e.startsWith("https:")) return;
  let n = hHa();
  if (
    (t(`[gateway] customer allowlist: ${n.length} of ${Te.length} entries count on this date`),
    n.length === 0)
  )
    return;
  for (let r of [void 0, ...un(n)]) {
    let l = await yrn(e, 1e4, void 0, { onlyRoot: r?.pem }).catch((y) => {
      t(
        `[gateway] customer allowlist: no usable connection to ${e}${r ? ", trusting only a listed root" : ""}: ${d(y)}`,
      );
      return;
    });
    if (l === void 0) continue;
    let g = new Set([`host:${l.hostname}`, ...fn(l.remoteAddress), ...(r ? [r.fact] : [])].map(yt)),
      h = n.find((y) => y.facts.every((w) => g.has(w)));
    if (
      (t(
        `[gateway] customer allowlist: ${l.hostname}, answered from ${l.remoteAddress || "an unknown address"}${r ? ", verified under a listed root alone" : ""}: matches ${h ? "an" : "no"} entry`,
      ),
      h)
    )
      return { judged: l, entry: gHa(h) };
  }
  return;
}
function vz(e) {
  return e.hostname.replace(/^\[|\]$/g, "");
}
function pn(e) {
  if (mHa(e)) return !0;
  return !1;
}
var hn = 5000,
  mn = 3000,
  yn = 6000,
  wt = "gateway vouching did not finish in time",
  ct = "gateway lookups did not finish in time",
  ut = "gateway login: could not confirm the host with its vouching gateway",
  _t = "when asked, it did not name a recognized Claude gateway host that serves it";
function wn() {
  let e = 0,
    n,
    r;
  return {
    clock: {
      pause() {
        return (
          (n = Date.now()),
          () => {
            if (n !== void 0) (e += Date.now() - n), (n = void 0);
            let g = r;
            (r = void 0), g?.();
          }
        );
      },
    },
    race(g, h) {
      let y = Date.now();
      return new Promise((w, _) => {
        let R,
          v = () => {
            if (n !== void 0) {
              r = v;
              return;
            }
            let E = h + e - (Date.now() - y);
            if (E <= 0) {
              _(Error(wt));
              return;
            }
            R = setTimeout(v, E);
          };
        v(),
          g.then(
            (E) => {
              clearTimeout(R), (r = void 0), w(E);
            },
            (E) => {
              clearTimeout(R), (r = void 0), _(E);
            },
          );
      });
    },
  };
}
var _n =
  "Claude Code has no credentials this proxy accepts: configure them in the proxy address or a proxyAuthHelper.";
function An(e) {
  return (
    e.length <= 253 &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(e)
  );
}
function At(e, n) {
  return e.protocol === "https:" && e.port === "" && !Y(n) && !X(n) && An(n);
}
async function jkd(e, n = [], r = "developer") {
  try {
    return await Ct(e, n, hn);
  } catch (l) {
    let g = l instanceof be && r === "administrator" ? await ln(e) : void 0;
    if (g === void 0) throw l;
    return { basis: "allowlisted", ...g };
  }
}
async function Ct(e, n, r, l, g, h = { voucherNamed: !1 }, y) {
  let w = new URL(e),
    _ = vz(w),
    R = Y(_) || X(_);
  if (w.protocol === "https:" && re.has(_)) return { basis: "listed" };
  let v = w.protocol === "https:" ? ht(n) : [],
    E = y === void 0 ? void 0 : l,
    S = Date.now(),
    T = { proxyChecked: !1 };
  try {
    let O = Cn(w, _, R, v, T),
      N =
        E === void 0
          ? await O
          : await rn(O, E, ct).catch((I) => {
              if (I instanceof Error && I.message === ct) {
                let x = T.proxyChecked ? `gateway host ${_}` : "the configured HTTP proxy";
                throw new U(
                  `${x} could not be resolved within ${Math.max(1, Math.round(E / 1000))} seconds. Try again.`,
                  "gateway login: lookups did not finish in time",
                  T.proxyChecked ? "gateway" : "proxy",
                );
              }
              throw I;
            });
    return (s4a(_), N === void 0 ? { basis: "network" } : { basis: "network", network: N });
  } catch (O) {
    if (
      !(O instanceof A) ||
      O instanceof ee ||
      (O instanceof U && O.unresolved === "proxy") ||
      !At(w, _)
    )
      throw O;
    let N = Nv() !== void 0 && !Sk(e);
    if (O instanceof U && !N) throw O;
    let I = wn(),
      x = vn(_, r, N, g, O instanceof U ? void 0 : d(O), h, I.clock, y),
      L = E === void 0 ? l : Math.max(E - (Date.now() - S), r),
      K =
        L === void 0
          ? await x
          : await I.race(x, L).catch((he) => {
              if (he instanceof Error && he.message === wt) {
                if (!h.voucherNamed)
                  h.notVouched =
                    "it could not be asked in time whether it is a recognized Claude gateway host";
                throw new U(
                  `${_} could not be confirmed as a recognized Claude gateway host ${E === void 0 ? `within ${Math.max(1, Math.round(L / 1000))} seconds` : "in time"}. Try again.`,
                  "gateway login: vouching did not finish in time",
                  h.voucherNamed ? "voucher" : "host",
                );
              }
              throw he;
            });
    if (K === void 0) throw O;
    return (t(`[gateway] ${_} accepted: vouched for by ${K}`), XCt(_), { basis: "vouched" });
  }
}
async function Cn(e, n, r, l, g = { proxyChecked: !1 }) {
  let h = e.href,
    y = X(n) ? `[${n}]:${e.port || (e.protocol === "http:" ? "80" : "443")}` : n,
    w = H7();
  if (w && !Sk(h)) {
    let E, S;
    try {
      if (((E = new URL(w).hostname.replace(/^\[|\]$/g, "")), !E)) throw Error("no hostname");
      S =
        Y(E) || X(E)
          ? [E]
          : (await rn(at(E, { all: !0 }), 1e4, "DNS resolution timed out")).map((N) => N.address);
    } catch {
      throw new U(
        "Could not resolve the configured HTTP proxy. Connect to your organization's network and try again.",
        "gateway login: could not parse or resolve proxy host",
        "proxy",
      );
    }
    if (S.length === 0 || S.some((O) => !z(O)))
      throw new A(
        `Gateway login would go through proxy ${E}, which is not on a private network. Add ${y} to NO_PROXY for a direct connection, or use a proxy on your organization's private network.`,
        "gateway login: HTTP proxy host is not private",
      );
  }
  g.proxyChecked = !0;
  let _;
  if (r) _ = [n];
  else
    try {
      _ = (await rn(at(n, { all: !0 }), 1e4, "DNS resolution timed out")).map((E) => E.address);
    } catch {
      throw new U(
        `Could not resolve gateway host ${n}. Connect to your organization's network and try again.`,
        "gateway login: could not resolve gateway host",
        "gateway",
      );
    }
  if (_.length === 0)
    throw new U(
      `Could not resolve gateway host ${n}.`,
      "gateway login: gateway host resolved to zero addresses",
      "gateway",
    );
  let R = l.find((E) => _.some((S) => iMe(S, E))),
    v = _.find((E) => (R ? !iMe(E, R) : !z(E)));
  if (v !== void 0 && R)
    throw new ee(
      `Every address for gateway host ${n} must be inside its declared network ${R}, and it also resolves to ${v}. Publish only records inside ${R} for it.`,
      "gateway login: gateway host resolves outside its declared network",
    );
  if (v !== void 0) {
    let E = _.some((S) => z(S));
    throw new be(
      `Gateway hosts must be on your organization's private network; ${n} resolves to the public (or unrecognized) address ${v}` +
        (l.length > 0
          ? `, outside the networks declared in managed settings (${l.join(", ")})`
          : "") +
        ". " +
        (E
          ? "Every address for a gateway host must be private \u2014 if this is " +
            "a dual-stack DNS name, publish only private records for it (for example, remove the public AAAA record)."
          : r
            ? "Use your gateway's private (internal) address or DNS name instead."
            : "Connect to your organization's network and try again."),
      "gateway login: gateway host resolves to a public address",
    );
  }
  if (R && w && !Sk(h))
    throw new ee(
      `${n} is on the declared network ${R}, which Claude Code checks over a direct connection, not through an HTTP proxy. Add ${y} to NO_PROXY and try again.`,
      "gateway login: declared-network gateway behind a proxy",
    );
  return R;
}
var yHa = "http-loopback";
function Et(e, n) {
  if (e instanceof D) return "Try again in a few minutes.";
  switch (e instanceof G ? e.kind : void 0) {
    case "proxy-auth":
      return _n;
    case "http-status":
      return "Try again in a few minutes.";
    case "no-answer":
    case void 0:
      return n;
  }
}
async function vn(e, n, r, l, g, h, y, w) {
  if (w !== void 0) return (await ft(w, e, n, h, y)) ? w : void 0;
  let _ = l !== void 0,
    R;
  try {
    R = await Re(e, e, {
      timeoutMs: n,
      presentClientCertificate: _,
      ...(_ && { authorization: l }),
      helperClock: y,
    });
  } catch (E) {
    if (E instanceof D) {
      t(`[gateway] ${e} not vouched: no host-check answer from it (${d(E)})`),
        (h.notVouched = `it did not say whether it is a recognized Claude gateway host (${d(E)})`);
      return;
    }
    t(`[gateway] ${e} could not be asked which deployment serves it (${d(E)})`, { level: "warn" });
    let S =
      "could not be asked " +
      (r ? "through the configured proxy " : "") +
      `whether it is a recognized Claude gateway host (${d(E)})`;
    throw (
      (h.notVouched = `it ${S}`),
      new U(
        `${e} ${S}. ` +
          Et(E, "Check your network connection and try again.") +
          (g === void 0 ? "" : ` Or, if your organization runs the gateway at ${e} itself: ${g}`),
        "gateway login: could not learn which gateway deployment vouches for the host",
        "host",
      )
    );
  }
  let v = R.listed ? Pn(R.canonical) : void 0;
  if (v === void 0) {
    t(
      `[gateway] ${e} not vouched: its own host-check answer disowns it or names no vouching deployment`,
    ),
      (h.notVouched = _t);
    return;
  }
  return (await ft(v, e, n, h, y)) ? v : void 0;
}
function Pn(e) {
  if (e === void 0) return;
  let n;
  try {
    n = new URL(e);
  } catch {
    return;
  }
  if (n.protocol !== "https:" || n.username !== "" || n.password !== "" || n.port !== "") return;
  return n.hostname.replace(/\.$/, "");
}
async function ft(e, n, r, l, g) {
  if (!pn(e))
    return (
      t(`[gateway] ${n} not vouched: it names no recognized vouching deployment`),
      (l.notVouched = _t),
      !1
    );
  l.voucherNamed = !0;
  let h;
  try {
    h = await Re(e, n, { helperClock: g, timeoutMs: r, presentClientCertificate: !0 });
  } catch (y) {
    throw (
      t(`[gateway] could not confirm ${n} with ${e}: ${d(y)}`, { level: "warn" }),
      new U(
        `${e} could not confirm that ${n} is a recognized Claude gateway host (${d(y)}). ` +
          Et(
            y,
            `Your network must allow HTTPS connections to ${e}, and ${n} must point at it in DNS. Try again.`,
          ),
        ut,
        "voucher",
      )
    );
  }
  if (!h.listed)
    return (
      t(`[gateway] ${n} not vouched: ${e} does not list it`),
      (l.notVouched = `${e} does not list it among the gateway hosts it serves`),
      !1
    );
  if (h.served !== !0)
    throw new U(
      h.served === null
        ? `${e} could not confirm right now that ${n} is a recognized Claude gateway host (it could not check DNS). Try again in a few minutes.`
        : `${e} reports that ${n}, one of its gateway hosts, does not currently point at it in DNS (a record that host's administrator can correct).`,
      ut,
      "voucher",
    );
  return !0;
}
async function _Ha(e, n = [], r, l, g, h = !0) {
  let y = new URL(e);
  if (y.protocol !== "https:") return { verified: !1, reason: "it is not reached over https." };
  let w = { voucherNamed: !1 },
    _ =
      l === void 0
        ? void 0
        : () => ({
            verified: !1,
            reason:
              w.notVouched === void 0 ? l : `${l.replace(/\.\s*$/, "")}, and ${w.notVouched}.`,
          }),
    R = vz(y);
  if (_ && !At(y, R)) return _();
  if (!re.has(R))
    try {
      ht(n);
    } catch (v) {
      return (XCt(R), { unresolvedReason: d(v) });
    }
  try {
    let v = await Ct(e, n, mn, yn, r, w, g);
    if (v.basis === "vouched") return { verified: !0, vouched: !0 };
    if (_) return _();
    let E = v.basis === "network" ? v.network : void 0;
    if (E !== void 0) {
      let S = Nv() !== void 0 && !Sk(e),
        T = 0;
      return (
        await bri(S || !h ? void 0 : e, () => (T++, yrn(e, 1e4, E)), 1e4, void 0, {
          repeatable: !0,
          binding: { network: E },
        }).catch((O) => {
          let N = O instanceof A;
          if (N && T > 1)
            throw (
              t(`[gateway] ${d(O)}`, { level: "warn" }),
              new U(
                `After this machine's certificate list was repaired from the gateway's own certificates, Claude Code connected to gateway host ${R} again, and that connection was outside your organization's network ${E}. Connect to your organization's network and try again.`,
                "gateway session: declared-network probe answered outside the block after a served-chain repair",
                "probe",
              )
            );
          let I = Q(O);
          throw N
            ? O
            : new U(
                `Could not connect to gateway host ${R} to check it` +
                  (I ? ` (${I})` : "") +
                  ". Connect to your organization's network and try again.",
                "gateway session: declared-network probe did not complete",
                "probe",
              );
        }),
        { verified: !0, network: E }
      );
    }
    return { verified: !0 };
  } catch (v) {
    if (v instanceof U) XCt(R);
    if (g !== void 0 && v instanceof U && w.notVouched === void 0)
      return { unresolvedReason: d(v) };
    if (
      v instanceof U &&
      !(v.unresolved === "gateway" && Nv() !== void 0 && !Sk(e)) &&
      !(_ && v.unresolved !== "voucher")
    )
      return { unresolvedReason: d(v) };
    return (
      t(`[gateway] host not accepted as a managed-settings source: ${d(v)}`, { level: "warn" }),
      _?.() ?? { verified: !1, reason: d(v) }
    );
  }
}
async function yrn(e, n = 1e4, r, l) {
  if (l?.onlyRoot !== void 0 && !0 && !TQo("1.4.6", ">=1.4.0"))
    throw Error("this runtime, Bun 1.3 or earlier, trusts its own store beside the one root given");
  let g = new URL(e),
    h = vz(g);
  if (g.protocol !== "https:") return { hostname: h, fingerprint: yHa };
  let y = g.port ? Number(g.port) : 443,
    w = WEt(Due(e)),
    _ = mH(),
    R = Nv(),
    v = R && !Sk(e) ? await Rn(R, h, y, n) : void 0;
  return new Promise((E, S) => {
    let T = on(
      {
        host: h,
        port: y,
        ...O7o(h),
        socket: v,
        timeout: n,
        ...(l === void 0 ? _ : { rejectUnauthorized: !0 }),
        ...(l?.onlyRoot === void 0 ? w && { ca: w } : { ca: [l.onlyRoot] }),
      },
      () => {
        try {
          let O = T.localAddress ?? "",
            N = v ? "" : (T.remoteAddress ?? ""),
            I =
              l?.onlyRoot === void 0 ||
              T.getPeerX509Certificate()?.checkHost(h, { wildcards: !1, subject: "never" }) !==
                void 0,
            x = T.getPeerCertificate(),
            L =
              typeof x?.fingerprint256 === "string"
                ? x.fingerprint256.replaceAll(":", "").toLowerCase()
                : "";
          T.destroy();
          let K = r === void 0 ? void 0 : we(r, h, O, N);
          if (K) S(K);
          else if (!I)
            S(Error("the certificate does not carry the exact DNS hostname in a subjectAltName"));
          else if (!L) S(Error("could not read TLS certificate fingerprint"));
          else E({ hostname: h, fingerprint: L, localAddress: O, remoteAddress: N });
        } catch (O) {
          T.destroy(), S(Error(d(O)));
        }
      },
    );
    T.setTimeout(n),
      T.once("error", S),
      T.once("timeout", () => {
        T.destroy(), v?.destroy(), S(Error("TLS connection timed out"));
      });
  });
}
function Rn(e, n, r, l = 1e4) {
  let g = new URL(e),
    h = g.protocol === "https:",
    y = h ? nn : tn,
    w = n.includes(":") ? `[${n}]` : n,
    _ = { Host: `${w}:${r}` };
  if (g.username) {
    let v = `${decodeURIComponent(g.username)}:${decodeURIComponent(g.password)}`;
    _["Proxy-Authorization"] = "Basic " + Buffer.from(v).toString("base64");
  }
  _.Connection = "keep-alive";
  let R = vz(g);
  return new Promise((v, E) => {
    let S = y({
      host: R,
      port: g.port || (h ? 443 : 80),
      method: "CONNECT",
      path: `${w}:${r}`,
      timeout: l,
      headers: _,
      agent: !1,
      ...(h && { ...w$e(JT()), ...O7o(R) }),
    });
    S.once("connect", (T, O) => {
      if (T.statusCode !== 200) O.destroy(), E(Error(`proxy CONNECT failed: ${T.statusCode}`));
      else v(O);
    }),
      S.once("error", (T) => E(Error(d(T)))),
      S.once("timeout", () => {
        S.destroy(), E(Error("proxy CONNECT timed out"));
      }),
      S.end();
  });
}
var _rn = "gateway TLS pin store refused: the credentials file is a symlink",
  Udo = "gateway TLS pin store unreadable: the credentials file could not be read";
async function nXe(e, n) {
  let r = await Vo().readAsync(n),
    l = r?.gatewayTrust?.[e];
  if (l !== void 0) return l;
  if ((!r || Object.keys(r).length === 0) && ae() && n !== void 0) {
    let h = await n.readCredentialsStrict();
    switch (h.state) {
      case "present":
        return h.data.gatewayTrust?.[e];
      case "refused-symlink":
        throw Error(_rn);
      case "read-failed":
        throw Error(Udo);
      case "absent":
      case "corrupt":
        return;
      default: {
        let y = h;
        throw Error(Udo);
      }
    }
  }
  return;
}
function SHa(e, n) {
  let r = new URL(e),
    l = vz(r),
    g = Y(l) || X(l);
  if (r.protocol !== "https:" || re.has(l) || (g && n === void 0) || (Nv() !== void 0 && !Sk(e)))
    return;
  return { network: n };
}
function ZQr(e, n) {
  if (SHa(e, n) === void 0) return;
  let r = vz(new URL(e)),
    l = new pt({ ...w$e(WEt(Due(e))), lookup: Ae(n) });
  if (n !== void 0) {
    let g = l.createConnection.bind(l);
    l.createConnection = (h, y) => {
      let w = g(h, y);
      if (w) Ce(w, n, r);
      return w;
    };
  }
  return l;
}
var eZr = "gateway TLS certificate does not match the pinned fingerprint";
function h0n(e) {
  let n = typeof e === "object" && e !== null && "cause" in e ? e.cause : void 0;
  for (let r of [e, n])
    if (
      r instanceof Error &&
      r.message.includes(eZr) &&
      "pinnedFingerprint" in r &&
      typeof r.pinnedFingerprint === "string" &&
      "presentedFingerprint" in r &&
      typeof r.presentedFingerprint === "string"
    )
      return {
        pinnedFingerprint: r.pinnedFingerprint,
        presentedFingerprint: r.presentedFingerprint,
      };
  return;
}
function Sn(e, n, r = !1) {
  let l = WEt(Due(n));
  return new pt({
    ...(r ? { rejectUnauthorized: !0 } : mH()),
    ...(l && { ca: l }),
    checkServerIdentity: (g, h) => {
      let y = sn(g, h);
      if (y) return y;
      let w =
        typeof h.fingerprint256 === "string"
          ? h.fingerprint256.replaceAll(":", "").toLowerCase()
          : "";
      if (w !== e) {
        let _ = { pinnedFingerprint: e, presentedFingerprint: w };
        return Object.assign(Error(eZr), _);
      }
      return;
    },
  });
}
function aEe(e, n, r = !1) {
  if (!e || new URL(n).protocol !== "https:") return;
  if (Nv() && !Sk(n)) {
    t(
      `[gateway] ${new URL(n).host} is reached through the HTTPS proxy \u2014 per-request cert pin not applied (known gap; list the gateway in NO_PROXY to pin)`,
      { level: "warn" },
    );
    return;
  }
  return Sn(e, n, r);
}
async function Wkd(e, n, r) {
  let l = await Vo().mutate(
    (g) => ({ ...g, gatewayTrust: { ...(g.gatewayTrust ?? {}), [e]: n } }),
    r,
  );
  if (!l.success)
    throw Error(`Failed to persist gateway TLS pin${l.warning ? `: ${l.warning}` : ""}`);
}
async function Odt(e) {
  let n = Ne();
  if (n === void 0) return !1;
  let r = R0n();
  if (r.inFlight !== void 0) return r.inFlight;
  if (r.failedFor === jdt().mdm && Date.now() - r.failedAt < Mdi) return !1;
  return (
    (r.startedAt = Date.now()),
    (r.inFlight = Tn(n, e, r.startedAt).finally(() => {
      r.inFlight = void 0;
    })),
    r.inFlight
  );
}
function E7o() {
  let e = JL();
  return e.filter((n) => p1(n) && !vZ(n));
}
function kri() {
  let e = E7o().map((n) => n.unreadCause);
  if (e.length === 0 || !e.every((n) => vt(n) && n !== "lint_unfinished")) return;
  return [
    e.every((n) => n === "timeout")
      ? "Reading them timed out, so the settings themselves were not checked."
      : "The read did not finish, so the settings themselves were not checked.",
    "Try again. If it keeps happening, contact your administrator.",
  ];
}
function vt(e) {
  switch (e) {
    case "timeout":
    case "killed":
    case "spawn_busy":
    case "lint_unfinished":
      return !0;
    case "spawn_error":
    case "oversize":
    case "unconvertible":
    case void 0:
      return !1;
  }
}
function Ne() {
  let e = s6();
  return e.loadState === "didNotLoad"
    ? e.errors.find((n) => n.severity !== "warning" && vt(n.unreadCause))?.unreadCause
    : void 0;
}
async function Tn(e, n, r) {
  let l = "reread_threw";
  try {
    let y = await Hue(),
      w = Udt(y).mdm,
      _ = w.userWritable !== !0,
      R = _ && Dae(w),
      v = T$e(w.errors),
      E =
        R || v.some((T) => !vZ(T))
          ? void 0
          : v.length > 0
            ? "plist_denied"
            : _ && w.loadState === "loaded"
              ? "plist_empty"
              : "plist_gone",
      S = E === void 0 && Ne() !== void 0;
    if (S) Bdt(void 0), fEe(y.mdm, y.hkcu, y.wslInherits, y.whereAsked, y.readOutcomes), Bo();
    if (
      ((l =
        Ne() !== void 0
          ? (E ?? "still_unread")
          : s6().loadState === "didNotLoad" || (S && !R)
            ? "not_loaded"
            : "read"),
      S)
    ) {
      if (l !== "still_unread") ir().changed.emit("policySettings");
      Bdt(y.readOutcomes);
    }
  } catch (y) {
    i(Ze(H(y), "MDM re-read failed"));
  }
  let g = l === "read" || l === "not_loaded";
  if (!g) {
    let y = R0n();
    if (
      ((y.failedFor = jdt().mdm),
      (y.failedAt = n === "startup" ? Number.POSITIVE_INFINITY : r),
      l !== "still_unread")
    )
      vZr();
  }
  let h = { cause: p(e), mid_session: n === "session", duration_ms: Date.now() - r };
  if (l === "read") c("managed_settings_os_reread", h);
  else m("managed_settings_os_reread", l, h);
  return g;
}
class bKe extends A {
  constructor(e, n = "API provider not allowed by managed settings") {
    super(e, n);
    this.name = "ProviderNotAllowedError";
  }
}
class G1t extends A {
  constructor(e, n = "Sign-in to Anthropic required by managed settings") {
    super(e, n);
    this.name = "AnthropicSignInRequiredError";
  }
}
var V = {
  wifProfileBaseUrlInUse: void 0,
  settleRemotePolicy: void 0,
  signInRefusal: void 0,
  gatewaySignInRefusal: void 0,
};
function wHa(e) {
  V.gatewaySignInRefusal = e;
}
function F$d() {
  {
    let e = Mg()?.forceLoginOrgUUID === void 0 && uae() === "unset";
    return `Claude Code did not send this request. ${nan}. ${HZo}.${e ? " After you sign out, your own API key also works." : ""}`;
  }
  return "";
}
function vri() {
  return V.gatewaySignInRefusal?.();
}
function bHa(e) {
  V.wifProfileBaseUrlInUse = e;
}
function kHa(e, n) {
  if (((V.settleRemotePolicy = e), n)) V.signInRefusal = n;
}
async function kKe() {
  await V.settleRemotePolicy?.();
}
async function _$e(e) {
  let { settings: n, servedSnapshot: r } = N7();
  if (n?.allowedProviders === void 0 || r || Kd()) return;
  if (pe()) return;
  if (gW(e) !== void 0) await kKe();
}
function S$e() {
  let { machine: e, slot: n } = tZr(),
    r = le(),
    l = (r === void 0 ? e : r.tier)?.allowedProviders,
    g = n?.allowedProviders;
  if (l === void 0) return g;
  if (g === void 0) return l;
  return l.filter((h) => g.includes(h));
}
var Pt = { tier: { allowedProviders: [] }, tiers: [{ allowedProviders: [] }] },
  Le = se({ current: Pt }, (e) => {
    e.current = Pt;
  });
function le() {
  return cF() ? Le.current : void 0;
}
async function vHa() {
  if (le() === void 0) return;
  if (YAd()) {
    Le.current = { tier: null, tiers: [] };
    return;
  }
  let e = dsi();
  if (e.incomplete === "registry_unanswered")
    try {
      let l = await Hue();
      fEe(l.mdm, l.hkcu, l.wslInherits, l.whereAsked, l.readOutcomes),
        Bdt(l.readOutcomes),
        (e = dsi());
    } catch {}
  let { incomplete: n, ...r } = e;
  if (n === void 0) Le.current = r;
  return qAd(n);
}
function Tt() {
  return le()?.tiers ?? Y7o();
}
var $e = se({ current: void 0 }, (e) => {
  e.current = void 0;
});
function tZr() {
  let e = ge("policySettings"),
    n = $e.current;
  if (n === void 0 || n.slot !== e) $e.current = { slot: e, machine: Mg() };
  return { machine: $e.current.machine, slot: e };
}
function ie() {
  return pe()
    ? "this machine's managed settings (MDM or managed-settings.json: a machine source carries an allowedProviders list, so only its env can pin here)"
    : "the same managed source that sets the list";
}
function pe(e = Tt()) {
  return e.some((n) => n.allowedProviders !== void 0);
}
function oe(e, n) {
  return n ? [{ variable: e, envKey: e, value: n, pinVariables: [e] }] : [];
}
function Eri(e) {
  try {
    let n = new URL(e);
    return ((n.hostname = n.hostname.replace(/\.$/, "")), vc(n.href) ? n.protocol : void 0);
  } catch {
    return;
  }
}
function Idt(e) {
  return Eri(e) === "https:";
}
function On() {
  return s.ANTHROPIC_UNIX_SOCKET
    ? [
        {
          variable: "ANTHROPIC_UNIX_SOCKET",
          envKey: "ANTHROPIC_UNIX_SOCKET",
          value: s.ANTHROPIC_UNIX_SOCKET,
          pinVariables: [],
        },
      ]
    : [];
}
function bn(e, n = "inference") {
  if (s.ANTHROPIC_UNIX_SOCKET) return [];
  let r = s.ANTHROPIC_BASE_URL,
    l = s.CLAUDE_CODE_API_BASE_URL;
  if (e !== void 0) {
    if (Idt(e)) return [];
    if (e === r) return oe("ANTHROPIC_BASE_URL", r);
    if (e === V.wifProfileBaseUrlInUse?.())
      return [
        {
          variable: "the base_url of the active WIF profile",
          envKey: void 0,
          value: e,
          pinVariables: ["ANTHROPIC_BASE_URL"],
        },
      ];
    if (e === l)
      return n === "files"
        ? oe("CLAUDE_CODE_API_BASE_URL", l)
        : [
            {
              variable: "CLAUDE_CODE_API_BASE_URL",
              envKey: "CLAUDE_CODE_API_BASE_URL",
              value: l,
              pinVariables: ["ANTHROPIC_BASE_URL"],
            },
          ];
    return [
      {
        variable: "the API base URL this request uses",
        envKey: void 0,
        value: e,
        pinVariables:
          n === "inference"
            ? ["ANTHROPIC_BASE_URL"]
            : ["ANTHROPIC_BASE_URL", "CLAUDE_CODE_API_BASE_URL"],
      },
    ];
  }
  if (r) return Idt(r) ? [] : oe("ANTHROPIC_BASE_URL", r);
  let g = [];
  if (l && !Idt(l)) g.push(...oe("CLAUDE_CODE_API_BASE_URL", l));
  let h = V.wifProfileBaseUrlInUse?.();
  if (h && !Idt(h))
    g.push({
      variable: "the base_url of the active WIF profile",
      envKey: void 0,
      value: h,
      pinVariables: ["ANTHROPIC_BASE_URL"],
    });
  return g;
}
function In() {
  let e = Kr();
  if (!e || Bdo(e.url)) return [];
  return [
    {
      variable: e.unpinned ? "ANTHROPIC_BASE_URL" : "the saved gateway sign-in",
      envKey: e.unpinned ? "ANTHROPIC_BASE_URL" : void 0,
      value: e.url,
      pinVariables: ["ANTHROPIC_BASE_URL"],
      matchesPin: (n) => {
        try {
          return hZ(n) === e.url;
        } catch {
          return !1;
        }
      },
    },
  ];
}
function Bdo(e) {
  let n = le();
  return g0n((n !== void 0 && pe() ? n.tier : Mg())?.forceLoginGatewayUrl, e);
}
function g0n(e, n) {
  if (!e) return !1;
  try {
    return hZ(e) === hZ(n);
  } catch {
    return !1;
  }
}
function Nn(e) {
  return j0n(e, ce).map((n) => ({
    variable: n.variable,
    envKey: n.variable,
    value: ce(n.variable) ?? n.url,
    pinVariables: [n.variable],
  }));
}
function ce(e) {
  let n = s[e];
  return n === void 0 || n === "" || n === !1 ? void 0 : String(n);
}
function $n(e, n, r = "inference") {
  let l = On();
  switch (e) {
    case "firstParty":
      return [...l, ...bn(n, r)];
    case "gateway":
      return [...l, ...In()];
    default:
      return [...l, ...Nn(e)];
  }
}
function Ot(e, n) {
  if (e.variable === "ANTHROPIC_UNIX_SOCKET") return !1;
  if (e.envKey?.startsWith("AWS_ENDPOINT_URL")) return !1;
  return e.envKey !== "CLAUDE_CODE_API_BASE_URL" || n === "files";
}
function fe(e, n, r = "inference") {
  let l = $n(e, n, r),
    g = e !== "gateway" && l.some((h) => Ot(h, r));
  return {
    provider: e,
    name: g ? "customEndpoint" : e === "firstParty" ? "anthropic" : Tsi(e),
    overrides: l,
    dispatch: r,
  };
}
function kn() {
  let e = ge("policySettings"),
    n = Kd(),
    r = Rt.current;
  if (r !== void 0 && r.slot === e && r.verified === n) return r.pins;
  let l = Un();
  return ((Rt.current = { slot: e, verified: n, pins: l }), l);
}
var Rt = se({ current: void 0 }, (e) => {
  e.current = void 0;
});
function Un() {
  if (S$e() === void 0) return;
  let e = new Map(),
    n = Tt();
  for (let w of n) ke(e, w.env);
  let r = pe(n),
    { settings: l, servedSnapshot: g } = N7();
  if (l !== null && (g || Kd()) && !r && l.allowedProviders !== void 0) {
    let w = n.length === 0 && !iF() && hP(Kr()) ? xZo() : void 0;
    ke(e, { ANTHROPIC_BASE_URL: w, ...l.env });
  }
  if (r || l?.allowedProviders !== void 0) return e;
  let y = yX();
  if (y !== null && y.allowedProviders !== void 0) ke(e, k(y.env) ? y.env : void 0);
  return e;
}
function ke(e, n) {
  for (let [r, l] of Object.entries(n ?? {}))
    if (typeof l === "string") {
      let g = e.get(r) ?? new Set();
      g.add(l.trim()), e.set(r, g);
    }
}
function bt(e) {
  let n = kn();
  if (n === void 0) return !1;
  let r = e.matchesPin ?? ((l) => l === e.value);
  return e.pinVariables.some((l) => [...(n.get(l) ?? [])].some(r));
}
function gW(e = ve(), n, r) {
  let l = S$e();
  if (l === void 0) return;
  let g = [fe(e, n, r)],
    h = e === ve() ? Bue() : null;
  if (h !== null && h !== e) g.push(fe(h));
  let y = [];
  for (let w of g) {
    if (!l.includes(w.name)) {
      y.push({ ...w, reason: "not_listed", override: w.overrides[0] });
      continue;
    }
    let _ = w.overrides.find((R) => !bt(R));
    if (_ !== void 0) y.push({ ...w, reason: "endpoint", override: _ });
  }
  if (y.length === 0) return;
  return { refused: y, allowed: l, message: Wn(y, l) };
}
var Ue = /^(?:AWS_|ANTHROPIC_(?:BEDROCK|MANTLE|AWS|SMALL_FAST_MODEL_AWS)_)/i,
  St =
    /^(?:GOOGLE_|GCLOUD_|GCE_METADATA|METADATA_SERVER|CLOUDSDK_|CLOUD_ML_|VERTEX_|ANTHROPIC_(?:VERTEX|GOOGLE_CLOUD)_)/i,
  xn = /^(?:AZURE_|IDENTITY_|IMDS_|MSI_|ANTHROPIC_FOUNDRY_)/i,
  Ln = {
    bedrock: Ue,
    mantle: Ue,
    anthropicAws: Ue,
    vertex: St,
    anthropicGoogleCloud: St,
    foundry: xn,
  };
function Dn(e) {
  return /^CLAUDE_CODE_USE_/i.test(e) && dP.includes(e.toUpperCase());
}
function Hn(e, n) {
  return Ln[e]?.test(n) === !0 && (RTe(n) || /^(?:AZURE_|CLOUDSDK_|IDENTITY_|IMDS_|MSI_)/i.test(n));
}
function Tri(e = ve(), n) {
  if (!s.CLAUDE_CODE_USER_DELEGATED_SESSION_DIRECT_API) return;
  let r = [fe(e, n)],
    l = e === ve() ? Bue() : null;
  if (l !== null) r.push(fe(l));
  let g = PKe(),
    h = g.some(
      (_) =>
        /^(?:(?:HTTPS?|ALL)_PROXY|CLAUDE_CODE_EXTRA_BODY|CLAUDE_CODE_CERT_STORE|CLAUDE_CODE_CLIENT_(?:CERT|KEY|KEY_PASSPHRASE)|ANTHROPIC_CUSTOM_HEADERS|ANTHROPIC_BETAS)$/i.test(
          _,
        ) ||
        /^CLAUDE_CODE_(?:AUTO_?MODE_|TWO_STAGE_)/i.test(_) ||
        Dn(_) ||
        new Set([...$ri, ...Efe]).has(_.toUpperCase()),
    ),
    y =
      e !== "firstParty" &&
      g.some(
        (_) =>
          /^ANTHROPIC_(?:AUTH_TOKEN|API_KEY)$/i.test(_) ||
          ATe.includes(_.toUpperCase()) ||
          Hn(e, _),
      );
  if (h || y) return hja;
  return !["projectSettings", "localSettings"].some((_) => {
    let R = ge(_);
    return (
      R?.modelOverrides !== void 0 ||
      R?.availableModels !== void 0 ||
      (e !== "firstParty" &&
        (R?.awsCredentialExport !== void 0 ||
          R?.awsAuthRefresh !== void 0 ||
          R?.gcpAuthRefresh !== void 0 ||
          R?.apiKeyHelper !== void 0))
    );
  }) && r.every((_) => _.name !== "gateway" && _.overrides.length === 0)
    ? void 0
    : mja;
}
function Fe(e = "") {
  let n = kri();
  return `Unable to read managed policy settings, which may restrict the API providers this machine may use (allowedProviders)${e}. ${n?.join(" ") ?? "Contact your administrator."}`;
}
function aae(e) {
  return jdo() ?? gW(e)?.message;
}
function jdo() {
  return r1() && Me() ? Fe() : void 0;
}
function Me() {
  return (It(), Fn(Nt, r1));
}
function Fn(e, n) {
  let r = Date.now();
  if (r - e.failedAt < Mdi) return !0;
  Bo();
  let l = n();
  return ((e.failedAt = l ? r : 0), l);
}
async function It() {
  if (await Odt("session")) Nt.failedAt = 0;
}
async function Srn(e, n = () => new Ie()) {
  if (r1()) {
    let r = It(),
      { inFlight: l, startedAt: g } = R0n(),
      h = ue(r, Math.max(0, 2 * Yns + 1000 - (l === void 0 ? 0 : Date.now() - g)));
    await (e ? gn(h, e, n) : h);
  }
}
var Nt = se({ failedAt: 0 }, (e) => {
  e.failedAt = 0;
});
function QOe(e, n, r = "inference") {
  Xin();
  let l = Tri(e, n);
  if (l !== void 0) throw new bKe(l, "API route not allowed in a user delegated session");
  if (r1() && Me()) throw new bKe(Fe());
  let g = gW(e, n, r);
  if (g !== void 0) throw new bKe(g.message);
  {
    let h = e === "firstParty" ? xH() : void 0;
    if (h !== void 0) {
      let w = "Claude Code did not send this request.";
      if (h === "settings_not_loaded")
        w =
          "Claude Code did not send this request. Your organization's settings are not applied yet \xB7 Run /status for details";
      else if (h === "connection_unusable")
        w = `Claude Code did not send this request. ${ean} ${Vct} \xB7 Run /status to see which settings, then ask your administrator`;
      else if (h === "no_cloud_provider") w = V.gatewaySignInRefusal?.() ?? F$d();
      else if (h === "gateway_signs") {
        let _ = li(),
          R = _ === null ? void 0 : x6(_)?.ANTHROPIC_BASE_URL,
          v = n ?? s.ANTHROPIC_BASE_URL;
        w =
          R && v && HVe(v, R)
            ? void 0
            : "Claude Code did not send this request. Your organization's gateway signs Claude Code's requests, and this request was for another address.";
      } else if (h === "computer_names_no_organization")
        w = `Claude Code did not send this request. ${tan}`;
      if (w !== void 0) throw new bKe(w);
    }
    let y = V.signInRefusal?.();
    if (y !== void 0) throw (y0n(), y);
  }
}
function Ari() {
  if (r1() && Me()) return Fe(", so the Cloud gateway server will not start here");
  if (S$e() !== void 0)
    return [
      "This machine's managed settings restrict which API providers Claude Code may use (allowedProviders), so it cannot run the Cloud gateway server, whose upstreams are configured outside that policy.",
      "",
      "To continue: run `claude gateway` on a host without an allowedProviders policy, or ask your administrator.",
    ].join(`
`);
  {
    let e = uae();
    if (e === "unreadable" || e === "unloaded")
      return "Unable to read whether this machine's managed settings require a sign-in to Anthropic (enforceAnthropicSignIn), so the Cloud gateway server will not start here. Contact your administrator.";
    if (e === "set")
      return [
        "This machine's managed settings require a sign-in to Anthropic for each Claude Code session (enforceAnthropicSignIn), so it cannot run the Cloud gateway server, whose upstreams are configured outside that policy.",
        "",
        "To continue: run `claude gateway` on a host without an enforceAnthropicSignIn policy, or ask your administrator.",
      ].join(`
`);
  }
  return;
}
function de(e) {
  if (e === void 0) return { managed: !1, files: [], shell: !1 };
  let n = [];
  for (let l of ["flagSettings", "localSettings", "projectSettings", "userSettings"])
    if (ge(l)?.env?.[e]) {
      let g = En(l);
      n.push(
        g === void 0 ? (l === "flagSettings" ? "--settings" : l) : As(g).replace(/[\t\n\r]+/g, " "),
      );
    }
  let r = !!ge("policySettings")?.env?.[e];
  return { managed: r, files: n, shell: !!s[e] && !r && n.length === 0 };
}
var Mn = {
  bedrock:
    "Amazon Bedrock: set CLAUDE_CODE_USE_BEDROCK=1 with AWS credentials (https://code.claude.com/docs/en/amazon-bedrock)",
  vertex:
    "Google Vertex AI: set CLAUDE_CODE_USE_VERTEX=1 with Google Cloud credentials (https://code.claude.com/docs/en/google-vertex-ai)",
  foundry:
    "Microsoft Foundry: set CLAUDE_CODE_USE_FOUNDRY=1 (https://code.claude.com/docs/en/microsoft-foundry)",
  anthropicAws:
    "Claude Platform on AWS: set CLAUDE_CODE_USE_ANTHROPIC_AWS=1 (https://code.claude.com/docs/en/claude-platform-on-aws)",
  gateway:
    'the Cloud gateway: start claude on a machine whose policy requires the gateway sign-in (forceLoginMethod "gateway") and sign in with /login',
};
function Vn(e, n) {
  let { provider: r, name: l, reason: g } = e,
    h =
      l === "customEndpoint" && g === "not_listed"
        ? e.overrides.find((v) => Ot(v, e.dispatch))
        : e.override;
  if (h?.variable === "ANTHROPIC_UNIX_SOCKET")
    return {
      cause:
        "This session sends every request through a local socket (ANTHROPIC_UNIX_SOCKET) \u2014 as a `claude ssh` session does, or to a forwarder of your own \u2014 to a destination this machine cannot verify.",
      steps: [
        "run claude on this machine directly (without ANTHROPIC_UNIX_SOCKET) and sign in here, or ask your administrator.",
      ],
      admin: [
        "no allowedProviders entry admits a tunnelled session, because its destination cannot be verified or pinned; machines that must accept `claude ssh` need allowedProviders unset.",
      ],
    };
  if (
    h !== void 0 &&
    r !== "firstParty" &&
    r !== "gateway" &&
    (l === "customEndpoint" || (g === "endpoint" && h.envKey !== "ANTHROPIC_UNIX_SOCKET"))
  )
    return Gn(e, h, n);
  if (g === "endpoint" && h !== void 0 && l !== "customEndpoint") {
    let v = De(r),
      E = de(h.envKey);
    if (h.envKey === void 0)
      return {
        cause: `This session is signed in to the ${v} at ${q(h.value)}, which is not the gateway your organization's managed settings name.`,
        steps: [
          "run: claude auth logout, then sign in again with /login, or ask your administrator.",
        ],
        admin: [
          "under allowedProviders, a gateway sign-in is admitted only for forceLoginGatewayUrl or an ANTHROPIC_BASE_URL pinned in a managed env block this machine can vouch for (its own administrator sources; the served document only when no machine source sets the list).",
        ],
      };
    return {
      cause: `This session is set up for ${v} with ${h.variable} pointing at ${xe(h.value)}${B(E)}, which differs from any value your organization's managed settings pin.`,
      steps: E.managed
        ? ["ask your administrator."]
        : [`unset ${h.variable}${J(E)} to use ${v}'s own endpoints, then run claude again.`],
      admin: [
        `under allowedProviders, ${h.variable} is honored only when the "env" block of ${ie()} pins the same value; set it there to sanction this endpoint.`,
      ],
    };
  }
  if (l === "anthropic") {
    let v = n.map((S) => Mn[S]).filter((S) => S !== void 0),
      E = e.overrides.find((S) => S.envKey !== void 0 && !bt(S));
    return {
      cause:
        "This session would go to the Anthropic API directly (a claude.ai or Console sign-in, or an Anthropic API key).",
      steps:
        v.length > 0
          ? [
              `configure an allowed provider \u2014 ${v.join("; ")} \u2014 then run claude again, or ask your administrator.`,
            ]
          : ["ask your administrator."],
      admin: [
        'add "anthropic" to allowedProviders to permit it.',
        ...(E
          ? [
              `${E.variable} (${xe(E.value)}) is also set and not pinned: pin it in the "env" block of ${ie()} or have it unset, or it is refused next.`,
            ]
          : []),
      ],
    };
  }
  if (l === "customEndpoint" && h !== void 0) {
    let v = `${q(h.value)}${/^http:/i.test(h.value) ? " over plain http" : ""}`,
      E = h.envKey === void 0,
      S = de(h.envKey),
      T = E ? ` because ${h.variable} points there` : ` because ${h.variable} is set${B(S)}`,
      O = !S.managed && n.includes("anthropic"),
      N = E ? "remove base_url from that WIF profile" : `unset ${h.variable}${J(S)}`,
      I = ie(),
      x = E
        ? `set ANTHROPIC_BASE_URL to it in the "env" block of ${I} (it outranks a profile's base_url)`
        : `pin ${h.variable} in the "env" block of ${I}`;
    if (g === "endpoint")
      return {
        cause: `This session sends requests to ${xe(h.value)}${T}, which differs from the value your organization's managed settings pin (or that pin comes from a source this session cannot vouch for yet).`,
        steps: O
          ? [
              `${N} to use the Anthropic API directly, then run claude again, or ask your administrator.`,
            ]
          : ["ask your administrator."],
        admin: [
          `allowedProviders lists "customEndpoint", but this endpoint is not pinned: ${x} so only your endpoint is admitted.`,
        ],
      };
    return {
      cause: `This session sends requests to ${v}${T}.`,
      steps: O
        ? [`${N} to use the Anthropic API directly, then run claude again.`]
        : ["ask your administrator."],
      admin: S.managed
        ? [
            `managed settings set ${h.variable} but allowedProviders does not list "customEndpoint"; add it or remove the env entry.`,
          ]
        : [`to sanction this endpoint, add "customEndpoint" to allowedProviders and ${x}.`],
    };
  }
  if (l === "gateway") {
    let v = iI.gateway;
    if (t1())
      return {
        cause: `This session is set up for the ${v} because managed settings on this machine require the gateway sign-in (forceLoginMethod "gateway" / forceLoginGatewayUrl).`,
        steps: ["ask your administrator \u2014 this policy cannot be satisfied from here."],
        admin: [
          'managed settings require the Cloud gateway sign-in but allowedProviders does not list "gateway"; add it or remove the gateway requirement.',
        ],
      };
    let E = Kr();
    return {
      cause: E?.unpinned
        ? `This session is set up for a ${v} because CLAUDE_CODE_USE_GATEWAY is set with ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN.`
        : `This session is set up for a ${v} because you are signed in to one.`,
      steps: [
        E?.unpinned
          ? "unset CLAUDE_CODE_USE_GATEWAY, then run claude again."
          : "run: claude auth logout, then run claude again.",
      ],
      admin: ['add "gateway" to allowedProviders to permit it.'],
    };
  }
  let y = Bn(r);
  if (y === void 0)
    return {
      cause: `This session is set up for ${De(r)}.`,
      steps: ["ask your administrator."],
      admin: [`add "${l}" to allowedProviders to permit it.`],
    };
  let { label: w, variable: _ } = y;
  if (oTe().some((v) => v[_] === "1"))
    return {
      cause: `This session is set up for ${w} because your organization's admin console names it.`,
      steps: [
        ...(li() === null
          ? ["if you have signed out, start Claude Code again."]
          : uae() === "unset"
            ? [
                "run: claude auth logout, which signs out of all accounts, to stop using your organization's settings, then run claude again.",
              ]
            : []),
        "ask your IT administrator.",
      ],
      admin: [
        `the managed allowedProviders list does not hold "${l}", which the organization's admin console names; add it, or change the provider in the console.`,
      ],
    };
  let R = de(_);
  return {
    cause: `This session is set up for ${w} because ${_} is set${B(R)}.`,
    steps: R.managed
      ? ["ask your administrator \u2014 nothing on this machine can change it."]
      : [`unset ${_}${J(R)}, then run claude again.`],
    admin: R.managed
      ? [
          `managed settings select ${w} (env.${_}) but allowedProviders does not list "${l}"; add it or remove the env entry.`,
        ]
      : [`add "${l}" to allowedProviders to permit it.`],
  };
}
function Gn(e, n, r) {
  let { provider: l, name: g, reason: h } = e,
    y = De(l),
    w = n.variable,
    _ = j0n(l, ce).find((x) => x.variable === w),
    R = _?.url ?? n.value,
    v = _?.verdict ?? "foreign",
    E = de(n.envKey),
    S =
      v === "unparsable"
        ? `${w} is set${B(E)} to a value that is not a URL, so where this session's ${y} requests would go cannot be told.`
        : v === "insecure"
          ? `This session sends its ${y} requests to ${q(R)} over plain http because ${w} is set${B(E)}; ${y} is only reached over https.`
          : w.startsWith("AWS_ENDPOINT_URL")
            ? `${w} is set${B(E)} and points the AWS SDK's ${y} clients at ${q(R)}; that is not one of ${y}'s own service hosts.`
            : w === "ANTHROPIC_FOUNDRY_RESOURCE"
              ? `ANTHROPIC_FOUNDRY_RESOURCE is set${B(E)} to a value that makes the ${y} endpoint ${q(R)}; that is not one of ${y}'s own service hosts.`
              : `This session sends its ${y} requests to ${q(R)} because ${w} is set${B(E)}; that is not one of ${y}'s own service hosts.`,
    T = !E.managed && r.includes(Tsi(l)),
    O =
      w === "ANTHROPIC_FOUNDRY_RESOURCE"
        ? "set ANTHROPIC_FOUNDRY_RESOURCE to the bare resource name (such as my-resource), not a URL or host, then run claude again."
        : w === "ANTHROPIC_FOUNDRY_BASE_URL" && !ce("ANTHROPIC_FOUNDRY_RESOURCE")
          ? `replace ANTHROPIC_FOUNDRY_BASE_URL${J(E)} with ANTHROPIC_FOUNDRY_RESOURCE set to your Foundry resource name, then run claude again.`
          : `unset ${w}${J(E)} to use ${y}'s own endpoint, then run claude again.`,
    N = T ? [O] : ["ask your administrator."],
    I = `pin ${w} to it in the "env" block of ${ie()}`;
  if (h === "endpoint")
    return {
      cause: `${S} It differs from the value your organization's managed settings pin (or that pin comes from a source this session cannot vouch for yet).`,
      steps: N,
      admin: [
        g === "customEndpoint"
          ? `allowedProviders lists "customEndpoint", but this endpoint is not pinned: ${I} so only your endpoint is admitted.`
          : `under allowedProviders, ${w} is honored only when pinned: ${I}, or have it unset.`,
      ],
    };
  return {
    cause: S,
    steps: N,
    admin: E.managed
      ? [
          `managed settings set ${w} but allowedProviders does not list "customEndpoint"; add it (the managed value is then the pin) or correct the env entry.`,
        ]
      : [
          `under allowedProviders, ${w} may only name ${y}'s own service over https unless "customEndpoint" is listed and the endpoint is pinned; to sanction it, add "customEndpoint" and ${I}.`,
        ],
  };
}
function De(e) {
  return e === "firstParty" ? "the Anthropic API" : iI[e];
}
function Bn(e) {
  switch (e) {
    case "firstParty":
    case "gateway":
      return;
    default:
      return { label: iI[e], variable: moe[e] };
  }
}
function B(e) {
  if (e.managed) return " in your organization's managed settings";
  let n = [
    ...(e.shell ? ["your shell environment"] : []),
    ...e.files.map((r) => `the "env" block of ${r}`),
  ];
  return n.length > 0 ? ` in ${n.join(" and ")}` : "";
}
function J(e) {
  return e.files.length > 0
    ? ` (remove it from ${e.files.join(", ")}${e.shell ? " and your shell" : ""})`
    : "";
}
function q(e) {
  try {
    return e ? new URL(e).host : "a custom endpoint";
  } catch {
    return "a custom endpoint";
  }
}
function xe(e) {
  try {
    if (!e) return "a custom endpoint";
    let n = new URL(e);
    return As(`${n.origin}${n.pathname}`);
  } catch {
    return "a custom endpoint";
  }
}
function Kn() {
  let e = Uv().filter((r) => typeof r.path === "string" && r.path.startsWith("allowedProviders[")),
    n = e[0]?.file;
  return { count: e.length, ...(n !== void 0 && { file: ul(n) }) };
}
function Wn(e, n) {
  let r = Kn(),
    l =
      r.count > 0
        ? [
            `Admins: ${r.count} allowedProviders ${P(r.count, "entry", "entries")}${r.file ? ` in ${r.file}` : ""} ${r.count === 1 ? "is" : "are"} not a known provider name and ${r.count === 1 ? "was" : "were"} ignored; known names: ${vin.join(", ")}.`,
          ]
        : [],
    g = e.map((_) => Vn(_, n)),
    h = g.map((_) => _.cause).join(" ");
  if (n.length === 0)
    return [
      `Your organization's managed settings allow Claude Code to use no API provider at all (allowedProviders ${r.count > 0 ? "lists only unrecognized entries" : "is an empty list"}), so it cannot start on this machine.`,
      h,
      "",
      "To continue: ask your administrator to list at least one provider in allowedProviders.",
      ...l,
    ].join(`
`);
  let y = C(g.flatMap((_) => _.steps)),
    w = C(g.flatMap((_) => _.admin));
  return [
    `Your organization's managed settings allow Claude Code to use: ${n.map(lXo).join(", ")}.`,
    h,
    "",
    `To continue: ${y.join(" Or: ")}`,
    ...w.map((_) => `Admins: ${_}`),
    ...l,
  ].join(`
`);
}
export {
  Sri,
  Ukd,
  wri,
  JQr,
  QQr,
  bri,
  Bkd,
  hZ,
  mHa,
  m0n,
  hHa,
  gHa,
  vz,
  jkd,
  yHa,
  _Ha,
  yrn,
  _rn,
  Udo,
  nXe,
  SHa,
  ZQr,
  eZr,
  h0n,
  aEe,
  Wkd,
  Odt,
  E7o,
  kri,
  bKe,
  G1t,
  wHa,
  F$d,
  vri,
  bHa,
  kHa,
  kKe,
  _$e,
  S$e,
  vHa,
  tZr,
  Eri,
  Idt,
  Bdo,
  g0n,
  gW,
  Tri,
  aae,
  jdo,
  Srn,
  QOe,
  Ari,
};
