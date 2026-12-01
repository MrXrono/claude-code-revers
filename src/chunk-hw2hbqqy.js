// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On, N7o, F7o } from "/$bunfs/root/chunk-3az1ma9k.js";
import { F, ye, fP, VCt, Kr, r4a, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Uae, EV } from "/$bunfs/root/chunk-wc38jjpd.js";
import { KHa, jEt, k0n, JT, WEt } from "/$bunfs/root/chunk-aaeye8h9.js";
import { c6 } from "/$bunfs/root/chunk-fpen4vnx.js";
import { ixd } from "/$bunfs/root/chunk-804jst39.js";
import { Wrn, eU } from "/$bunfs/root/chunk-q25ar9dv.js";
import { xrn, uvd, fvd, Prn, pvd, mvd, Orn } from "/$bunfs/root/chunk-ess5gmzy.js";
import { hH } from "/$bunfs/root/chunk-k7e28v9r.js";
import { Qdt } from "/$bunfs/root/chunk-c6y93mns.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { bM } from "/$bunfs/root/chunk-7j8074g4.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Et, he, Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var _k = he(function (mt) {
  var lt = Qdt(),
    dt = (e) => ({
      setHttpHandler(n) {
        e.httpHandler = n;
      },
      httpHandler() {
        return e.httpHandler;
      },
      updateHttpClientConfig(n, r) {
        e.httpHandler?.updateHttpClientConfig(n, r);
      },
      httpHandlerConfigs() {
        return e.httpHandler.httpHandlerConfigs();
      },
    }),
    pt = (e) => ({ httpHandler: e.httpHandler() });
  class le {
    name;
    kind;
    values;
    constructor({ name: e, kind: n = lt.FieldPosition.HEADER, values: r = [] }) {
      (this.name = e), (this.kind = n), (this.values = r);
    }
    add(e) {
      this.values.push(e);
    }
    set(e) {
      this.values = e;
    }
    remove(e) {
      this.values = this.values.filter((n) => n !== e);
    }
    toString() {
      return this.values.map((e) => (e.includes(",") || e.includes(" ") ? `"${e}"` : e)).join(", ");
    }
    get() {
      return this.values;
    }
  }
  class de {
    entries = {};
    encoding;
    constructor({ fields: e = [], encoding: n = "utf-8" }) {
      e.forEach(this.setField.bind(this)), (this.encoding = n);
    }
    setField(e) {
      this.entries[e.name.toLowerCase()] = e;
    }
    getField(e) {
      return this.entries[e.toLowerCase()];
    }
    removeField(e) {
      delete this.entries[e.toLowerCase()];
    }
    getByType(e) {
      return Object.values(this.entries).filter((n) => n.kind === e);
    }
  }
  class D {
    method;
    protocol;
    hostname;
    port;
    path;
    query;
    headers;
    username;
    password;
    fragment;
    body;
    constructor(e) {
      (this.method = e.method || "GET"),
        (this.hostname = e.hostname || "localhost"),
        (this.port = e.port),
        (this.query = e.query || {}),
        (this.headers = e.headers || {}),
        (this.body = e.body),
        (this.protocol = e.protocol
          ? e.protocol.slice(-1) !== ":"
            ? `${e.protocol}:`
            : e.protocol
          : "https:"),
        (this.path = e.path ? (e.path.charAt(0) !== "/" ? `/${e.path}` : e.path) : "/"),
        (this.username = e.username),
        (this.password = e.password),
        (this.fragment = e.fragment);
    }
    static clone(e) {
      let n = new D({ ...e, headers: { ...e.headers } });
      if (n.query) n.query = ft(n.query);
      return n;
    }
    static isInstance(e) {
      if (!e) return !1;
      let n = e;
      return (
        "method" in n &&
        "protocol" in n &&
        "hostname" in n &&
        "path" in n &&
        typeof n.query === "object" &&
        typeof n.headers === "object"
      );
    }
    clone() {
      return D.clone(this);
    }
  }
  function ft(e) {
    return Object.keys(e).reduce((n, r) => {
      let o = e[r];
      return { ...n, [r]: Array.isArray(o) ? [...o] : o };
    }, {});
  }
  class pe {
    statusCode;
    reason;
    headers;
    body;
    constructor(e) {
      (this.statusCode = e.statusCode),
        (this.reason = e.reason),
        (this.headers = e.headers || {}),
        (this.body = e.body);
    }
    static isInstance(e) {
      if (!e) return !1;
      let n = e;
      return typeof n.statusCode === "number" && typeof n.headers === "object";
    }
  }
  function ht(e) {
    return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(e);
  }
  mt.Field = le;
  mt.Fields = de;
  mt.HttpRequest = D;
  mt.HttpResponse = pe;
  mt.getHttpHandlerExtensionConfiguration = dt;
  mt.isValidHostname = ht;
  mt.resolveHttpHandlerRuntimeConfig = pt;
});
var OHa = he(function (_t) {
  var fe = (e) => encodeURIComponent(e).replace(/[!'()*]/g, Pt),
    Pt = (e) => `%${e.charCodeAt(0).toString(16).toUpperCase()}`,
    wt = (e) => e.split("/").map(fe).join("/");
  _t.escapeUri = fe;
  _t.escapeUriPath = wt;
});
var aZr = he(function (Lt) {
  var K = OHa();
  function vt(e) {
    let n = [];
    for (let r of Object.keys(e).sort()) {
      let o = e[r];
      if (((r = K.escapeUri(r)), Array.isArray(o)))
        for (let i = 0, c = o.length; i < c; i++) n.push(`${r}=${K.escapeUri(o[i])}`);
      else {
        let i = r;
        if (o || typeof o === "string") i += `=${K.escapeUri(o)}`;
        n.push(i);
      }
    }
    return n.join("&");
  }
  Lt.buildQueryString = vt;
});
var SY = he(function (Wt) {
  var Ce = _k(),
    Ae = aZr(),
    U = Gt("http"),
    M = Gt("https"),
    Ee = Gt("stream"),
    Y = Gt("http2"),
    Dt = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
    Se = (e) => {
      let n = {};
      for (let r of Object.keys(e)) {
        let o = e[r];
        n[r] = Array.isArray(o) ? o.join(",") : o;
      }
      return n;
    },
    A = { setTimeout: (e, n) => setTimeout(e, n), clearTimeout: (e) => clearTimeout(e) },
    me = 1000,
    Ut = (e, n, r = 0) => {
      if (!r) return -1;
      let o = (i) => {
        let c = A.setTimeout(() => {
            e.destroy(),
              n(
                Object.assign(
                  Error(
                    `@smithy/node-http-handler - the request socket did not establish a connection with the server within the configured timeout of ${r} ms.`,
                  ),
                  { name: "TimeoutError" },
                ),
              );
          }, r - i),
          u = (l) => {
            if (l?.connecting)
              l.on("connect", () => {
                A.clearTimeout(c);
              });
            else A.clearTimeout(c);
          };
        if (e.socket) u(e.socket);
        else e.on("socket", u);
      };
      if (r < 2000) return (o(0), 0);
      return A.setTimeout(o.bind(null, me), me);
    },
    Mt = (e, n, r = 0, o, i) => {
      if (r)
        return A.setTimeout(() => {
          let c = `@smithy/node-http-handler - [${o ? "ERROR" : "WARN"}] a request has exceeded the configured ${r} ms requestTimeout.`;
          if (o) {
            let u = Object.assign(Error(c), { name: "TimeoutError", code: "ETIMEDOUT" });
            e.destroy(u), n(u);
          } else
            (c +=
              " Init client requestHandler with throwOnRequestTimeout=true to turn this into an error."),
              i?.warn?.(c);
        }, r);
      return -1;
    },
    $t = 3000,
    Ft = (e, { keepAlive: n, keepAliveMsecs: r }, o = $t) => {
      if (n !== !0) return -1;
      let i = () => {
        if (e.socket) e.socket.setKeepAlive(n, r || 0);
        else
          e.on("socket", (c) => {
            c.setKeepAlive(n, r || 0);
          });
      };
      if (o === 0) return (i(), 0);
      return A.setTimeout(i, o);
    },
    ge = 3000,
    Bt = (e, n, r = 0) => {
      let o = (i) => {
        let c = r - i,
          u = () => {
            e.destroy(),
              n(
                Object.assign(
                  Error(
                    `@smithy/node-http-handler - the request socket timed out after ${r} ms of inactivity (configured by client requestHandler).`,
                  ),
                  { name: "TimeoutError" },
                ),
              );
          };
        if (e.socket)
          e.socket.setTimeout(c, u), e.on("close", () => e.socket?.removeListener("timeout", u));
        else e.setTimeout(c, u);
      };
      if (0 < r && r < 6000) return (o(0), 0);
      return A.setTimeout(o.bind(null, r === 0 ? 0 : ge), ge);
    },
    xe = 6000;
  async function Te(e, n, r = xe, o = !1) {
    let i = n.headers ?? {},
      c = i.Expect || i.expect,
      u = -1,
      l = !0;
    if (!o && c === "100-continue")
      l = await Promise.race([
        new Promise((p) => {
          u = Number(A.setTimeout(() => p(!0), Math.max(xe, r)));
        }),
        new Promise((p) => {
          e.on("continue", () => {
            A.clearTimeout(u), p(!0);
          }),
            e.on("response", () => {
              A.clearTimeout(u), p(!1);
            }),
            e.on("error", () => {
              A.clearTimeout(u), p(!1);
            });
        }),
      ]);
    if (l) jt(e, n.body);
  }
  function jt(e, n) {
    if (n instanceof Ee.Readable) {
      n.pipe(e);
      return;
    }
    if (n) {
      if (Buffer.isBuffer(n) || typeof n === "string") {
        e.end(n);
        return;
      }
      let r = n;
      if (
        typeof r === "object" &&
        r.buffer &&
        typeof r.byteOffset === "number" &&
        typeof r.byteLength === "number"
      ) {
        e.end(Buffer.from(r.buffer, r.byteOffset, r.byteLength));
        return;
      }
      e.end(Buffer.from(n));
      return;
    }
    e.end();
  }
  var qt = 0;
  class B {
    config;
    configProvider;
    socketWarningTimestamp = 0;
    externalAgent = !1;
    metadata = { handlerProtocol: "http/1.1" };
    static create(e) {
      if (typeof e?.handle === "function") return e;
      return new B(e);
    }
    static checkSocketUsage(e, n, r = console) {
      let { sockets: o, requests: i, maxSockets: c } = e;
      if (typeof c !== "number" || c === 1 / 0) return n;
      let u = 15000;
      if (Date.now() - u < n) return n;
      if (o && i)
        for (let l in o) {
          let p = o[l]?.length ?? 0,
            f = i[l]?.length ?? 0;
          if (p >= c && f >= 2 * c)
            return (
              r?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${p} and ${f} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`),
              Date.now()
            );
        }
      return n;
    }
    constructor(e) {
      this.configProvider = new Promise((n, r) => {
        if (typeof e === "function")
          e()
            .then((o) => {
              n(this.resolveDefaultConfig(o));
            })
            .catch(r);
        else n(this.resolveDefaultConfig(e));
      });
    }
    resolveDefaultConfig(e) {
      let {
          requestTimeout: n,
          connectionTimeout: r,
          socketTimeout: o,
          socketAcquisitionWarningTimeout: i,
          httpAgent: c,
          httpsAgent: u,
          throwOnRequestTimeout: l,
        } = e || {},
        p = !0,
        f = 50;
      return {
        connectionTimeout: r,
        requestTimeout: n,
        socketTimeout: o,
        socketAcquisitionWarningTimeout: i,
        throwOnRequestTimeout: l,
        httpAgent: (() => {
          if (c instanceof U.Agent || typeof c?.destroy === "function")
            return ((this.externalAgent = !0), c);
          return new U.Agent({ keepAlive: !0, maxSockets: 50, ...c });
        })(),
        httpsAgent: (() => {
          if (u instanceof M.Agent || typeof u?.destroy === "function")
            return ((this.externalAgent = !0), u);
          return new M.Agent({ keepAlive: !0, maxSockets: 50, ...u });
        })(),
        logger: console,
      };
    }
    destroy() {
      this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy();
    }
    async handle(e, { abortSignal: n, requestTimeout: r } = {}) {
      if (!this.config) this.config = await this.configProvider;
      return new Promise((o, i) => {
        let c = this.config,
          u = void 0,
          l = [],
          p = async (m) => {
            await u, l.forEach(A.clearTimeout), o(m);
          },
          f = async (m) => {
            await u, l.forEach(A.clearTimeout), i(m);
          };
        if (n?.aborted) {
          let m = Error("Request aborted");
          (m.name = "AbortError"), f(m);
          return;
        }
        let h = e.protocol === "https:",
          x = e.headers ?? {},
          S = (x.Expect ?? x.expect) === "100-continue",
          O = h ? c.httpsAgent : c.httpAgent;
        if (S && !this.externalAgent)
          O = new (h ? M.Agent : U.Agent)({ keepAlive: !1, maxSockets: 1 / 0 });
        l.push(
          A.setTimeout(
            () => {
              this.socketWarningTimestamp = B.checkSocketUsage(
                O,
                this.socketWarningTimestamp,
                c.logger,
              );
            },
            c.socketAcquisitionWarningTimeout ??
              (c.requestTimeout ?? 2000) + (c.connectionTimeout ?? 1000),
          ),
        );
        let T = Ae.buildQueryString(e.query || {}),
          k = void 0;
        if (e.username != null || e.password != null) {
          let m = e.username ?? "",
            g = e.password ?? "";
          k = `${m}:${g}`;
        }
        let b = e.path;
        if (T) b += `?${T}`;
        if (e.fragment) b += `#${e.fragment}`;
        let P = e.hostname ?? "";
        if (P[0] === "[" && P.endsWith("]")) P = e.hostname.slice(1, -1);
        else P = e.hostname;
        let H = {
            headers: e.headers,
            host: P,
            method: e.method,
            path: b,
            port: e.port,
            agent: O,
            auth: k,
          },
          C = (h ? M.request : U.request)(H, (m) => {
            let g = new Ce.HttpResponse({
              statusCode: m.statusCode || -1,
              reason: m.statusMessage,
              headers: Se(m.headers),
              body: m,
            });
            p({ response: g });
          });
        if (
          (C.on("error", (m) => {
            if (Dt.includes(m.code)) f(Object.assign(m, { name: "TimeoutError" }));
            else f(m);
          }),
          n)
        ) {
          let m = () => {
            C.destroy();
            let g = Error("Request aborted");
            (g.name = "AbortError"), f(g);
          };
          if (typeof n.addEventListener === "function") {
            let g = n;
            g.addEventListener("abort", m, { once: !0 }),
              C.once("close", () => g.removeEventListener("abort", m));
          } else n.onabort = m;
        }
        let v = r ?? c.requestTimeout;
        l.push(Ut(C, f, c.connectionTimeout)),
          l.push(Mt(C, f, v, c.throwOnRequestTimeout, c.logger ?? console)),
          l.push(Bt(C, f, c.socketTimeout));
        let L = H.agent;
        if (typeof L === "object" && "keepAlive" in L)
          l.push(Ft(C, { keepAlive: L.keepAlive, keepAliveMsecs: L.keepAliveMsecs }));
        u = Te(C, e, v, this.externalAgent).catch((m) => (l.forEach(A.clearTimeout), i(m)));
      });
    }
    updateHttpClientConfig(e, n) {
      (this.config = void 0),
        (this.configProvider = this.configProvider.then((r) => ({ ...r, [e]: n })));
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
  }
  class Pe {
    sessions = [];
    constructor(e) {
      this.sessions = e ?? [];
    }
    poll() {
      if (this.sessions.length > 0) return this.sessions.shift();
    }
    offerLast(e) {
      this.sessions.push(e);
    }
    contains(e) {
      return this.sessions.includes(e);
    }
    remove(e) {
      this.sessions = this.sessions.filter((n) => n !== e);
    }
    [Symbol.iterator]() {
      return this.sessions[Symbol.iterator]();
    }
    destroy(e) {
      for (let n of this.sessions)
        if (n === e) {
          if (!n.destroyed) n.destroy();
        }
    }
  }
  class we {
    constructor(e) {
      if (((this.config = e), this.config.maxConcurrency && this.config.maxConcurrency <= 0))
        throw RangeError("maxConcurrency must be greater than zero.");
    }
    config;
    sessionCache = new Map();
    lease(e, n) {
      let r = this.getUrlString(e),
        o = this.sessionCache.get(r);
      if (o) {
        let l = o.poll();
        if (l && !this.config.disableConcurrency) return l;
      }
      let i = Y.connect(r);
      if (this.config.maxConcurrency)
        i.settings({ maxConcurrentStreams: this.config.maxConcurrency }, (l) => {
          if (l)
            throw Error(
              "Fail to set maxConcurrentStreams to " +
                this.config.maxConcurrency +
                "when creating new session for " +
                e.destination.toString(),
            );
        });
      i.unref();
      let c = () => {
        i.destroy(), this.deleteSession(r, i);
      };
      if (
        (i.on("goaway", c),
        i.on("error", c),
        i.on("frameError", c),
        i.on("close", () => this.deleteSession(r, i)),
        n.requestTimeout)
      )
        i.setTimeout(n.requestTimeout, c);
      let u = this.sessionCache.get(r) || new Pe();
      return (u.offerLast(i), this.sessionCache.set(r, u), i);
    }
    deleteSession(e, n) {
      let r = this.sessionCache.get(e);
      if (!r) return;
      if (!r.contains(n)) return;
      r.remove(n), this.sessionCache.set(e, r);
    }
    release(e, n) {
      let r = this.getUrlString(e);
      this.sessionCache.get(r)?.offerLast(n);
    }
    destroy() {
      for (let [e, n] of this.sessionCache) {
        for (let r of n) {
          if (!r.destroyed) r.destroy();
          n.remove(r);
        }
        this.sessionCache.delete(e);
      }
    }
    setMaxConcurrentStreams(e) {
      if (e && e <= 0) throw RangeError("maxConcurrentStreams must be greater than zero.");
      this.config.maxConcurrency = e;
    }
    setDisableConcurrentStreams(e) {
      this.config.disableConcurrency = e;
    }
    getUrlString(e) {
      return e.destination.toString();
    }
  }
  class X {
    config;
    configProvider;
    metadata = { handlerProtocol: "h2" };
    connectionManager = new we({});
    static create(e) {
      if (typeof e?.handle === "function") return e;
      return new X(e);
    }
    constructor(e) {
      this.configProvider = new Promise((n, r) => {
        if (typeof e === "function")
          e()
            .then((o) => {
              n(o || {});
            })
            .catch(r);
        else n(e || {});
      });
    }
    destroy() {
      this.connectionManager.destroy();
    }
    async handle(e, { abortSignal: n, requestTimeout: r } = {}) {
      if (!this.config) {
        if (
          ((this.config = await this.configProvider),
          this.connectionManager.setDisableConcurrentStreams(
            this.config.disableConcurrentStreams || !1,
          ),
          this.config.maxConcurrentStreams)
        )
          this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams);
      }
      let { requestTimeout: o, disableConcurrentStreams: i } = this.config,
        c = r ?? o;
      return new Promise((u, l) => {
        let p = !1,
          f = void 0,
          h = async (y) => {
            await f, u(y);
          },
          x = async (y) => {
            await f, l(y);
          };
        if (n?.aborted) {
          p = !0;
          let y = Error("Request aborted");
          (y.name = "AbortError"), x(y);
          return;
        }
        let { hostname: S, method: O, port: T, protocol: k, query: b } = e,
          P = "";
        if (e.username != null || e.password != null) {
          let y = e.username ?? "",
            w = e.password ?? "";
          P = `${y}:${w}@`;
        }
        let H = `${k}//${P}${S}${T ? `:${T}` : ""}`,
          ae = { destination: new URL(H) },
          C = this.connectionManager.lease(ae, {
            requestTimeout: this.config?.sessionTimeout,
            disableConcurrentStreams: i || !1,
          }),
          v = (y) => {
            if (i) this.destroySession(C);
            (p = !0), x(y);
          },
          L = Ae.buildQueryString(b || {}),
          m = e.path;
        if (L) m += `?${L}`;
        if (e.fragment) m += `#${e.fragment}`;
        let g = C.request({
          ...e.headers,
          [Y.constants.HTTP2_HEADER_PATH]: m,
          [Y.constants.HTTP2_HEADER_METHOD]: O,
        });
        if (
          (C.ref(),
          g.on("response", (y) => {
            let w = new Ce.HttpResponse({
              statusCode: y[":status"] || -1,
              headers: Se(y),
              body: g,
            });
            if (((p = !0), h({ response: w }), i))
              C.close(), this.connectionManager.deleteSession(H, C);
          }),
          c)
        )
          g.setTimeout(c, () => {
            g.close();
            let y = Error(`Stream timed out because of no activity for ${c} ms`);
            (y.name = "TimeoutError"), v(y);
          });
        if (n) {
          let y = () => {
            g.close();
            let w = Error("Request aborted");
            (w.name = "AbortError"), v(w);
          };
          if (typeof n.addEventListener === "function") {
            let w = n;
            w.addEventListener("abort", y, { once: !0 }),
              g.once("close", () => w.removeEventListener("abort", y));
          } else n.onabort = y;
        }
        g.on("frameError", (y, w, ut) => {
          v(Error(`Frame type id ${y} in stream id ${ut} has failed with code ${w}.`));
        }),
          g.on("error", v),
          g.on("aborted", () => {
            v(
              Error(
                `HTTP/2 stream is abnormally aborted in mid-communication with result code ${g.rstCode}.`,
              ),
            );
          }),
          g.on("close", () => {
            if ((C.unref(), i)) C.destroy();
            if (!p) v(Error("Unexpected error: http2 request did not get a response"));
          }),
          (f = Te(g, e, c));
      });
    }
    updateHttpClientConfig(e, n) {
      (this.config = void 0),
        (this.configProvider = this.configProvider.then((r) => ({ ...r, [e]: n })));
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
    destroySession(e) {
      if (!e.destroyed) e.destroy();
    }
  }
  class _e extends Ee.Writable {
    bufferedBytes = [];
    _write(e, n, r) {
      this.bufferedBytes.push(e), r();
    }
  }
  var Kt = (e) => {
      if (Yt(e)) return Xt(e);
      return new Promise((n, r) => {
        let o = new _e();
        e.pipe(o),
          e.on("error", (i) => {
            o.end(), r(i);
          }),
          o.on("error", r),
          o.on("finish", function () {
            let i = new Uint8Array(Buffer.concat(this.bufferedBytes));
            n(i);
          });
      });
    },
    Yt = (e) => typeof ReadableStream === "function" && e instanceof ReadableStream;
  async function Xt(e) {
    let n = [],
      r = e.getReader(),
      o = !1,
      i = 0;
    while (!o) {
      let { done: l, value: p } = await r.read();
      if (p) n.push(p), (i += p.length);
      o = l;
    }
    let c = new Uint8Array(i),
      u = 0;
    for (let l of n) c.set(l, u), (u += l.length);
    return c;
  }
  Wt.DEFAULT_REQUEST_TIMEOUT = qt;
  Wt.NodeHttp2Handler = X;
  Wt.NodeHttpHandler = B;
  Wt.streamCollector = Kt;
});
var kt = /^(sk-ant-|sk-[\w-]{86}$)/,
  Ht = /sk-ant-|sk-[\w-]{86}(?![\w-])/;
var Nt = new Set(["authorization", "x-api-key"]);
function rvd(e) {
  return typeof e === "string" && kt.test(e.trim());
}
function rXe(e) {
  return typeof e === "string" && e.startsWith("fig_");
}
function It([e, n]) {
  return (
    Nt.has(e.trim().toLowerCase()) &&
    rXe(
      String(n)
        .trim()
        .replace(/^bearer\s+/i, ""),
    )
  );
}
function V1t(e, n) {
  try {
    let r = n === void 0 ? [] : Symbol.iterator in n ? [...n] : Object.entries(n);
    return r.some(It) ||
      [e, ...r.flatMap(([, o]) => [String(o), JSON.stringify(o)])].some((o) => Ht.test(o))
      ? void 0
      : e;
  } catch {
    return;
  }
}
var oe = Et(SY(), 1);
import { homedir as Nn } from "os";
var Zt = [
    "ant.dev",
    "anthropic.dev",
    "clau.de",
    "claude-staging.ai",
    "claude.app",
    "claude.dev",
    "claude.site",
    "claudemcpcontent.com",
    "claudeusercontent.com",
    "datadoghq.com",
    "browser-intake-us5-datadoghq.com",
    "amazonaws.com",
    "amazonaws.com.cn",
    "amazonaws.eu",
    "api.aws",
    "api.amazonwebservices.com.cn",
    "api.amazonwebservices.eu",
    "c2s.ic.gov",
    "api.aws.ic.gov",
    "sc2s.sgov.gov",
    "api.aws.scloud",
    "cloud.adc-e.uk",
    "api.cloud-aws.adc-e.uk",
    "csp.hci.ic.gov",
    "api.aws.hci.ic.gov",
    "googleapis.com",
    "azure.com",
    "azure.us",
    "azure.cn",
  ],
  en = new Set([
    "claude.fedstart.com",
    "claude-staging.fedstart.com",
    "claude.palantirfedstart.com",
    "claude-staging.palantirfedstart.com",
    "access-claude.palantirfedstart.com",
    "api.interface.feedback",
  ]),
  tn = new Set([
    "9fe882b0c4259bcf890a100ab941d8299915e50c2e982d9a4dc16a28285894f0",
    "c146462ee17c2c62a74202469d65a9e79e246f7f1b0b9db872e045f6331271c2",
  ]);
function Oe(e) {
  return e.replace(/\.$/, "");
}
function be(e) {
  try {
    return new URL(e);
  } catch {
    return null;
  }
}
function ve(e, n) {
  let r = be(e);
  return r === null || Oe(r.hostname) === n;
}
function nn(e) {
  let n = qd.atStartup;
  return Boolean(n) && ve(n ?? "", e) && (qd.isSessionIngressUrlSet || hH());
}
function rn(e) {
  let n = Kr();
  return (
    n !== null &&
    (n.vouchedAtLogin === !0 ||
      (n.hostVerdict !== void 0 && "vouched" in n.hostVerdict) ||
      rXe(n.jwt)) &&
    ve(n.url, e)
  );
}
function on(e) {
  let n = e.split(".").slice(-4);
  return (
    N7o.test(e) ||
    en.has(e) ||
    Zt.some((r) => e === r || e.endsWith(`.${r}`)) ||
    n.some((r, o) => tn.has(Qe(n.slice(o).join(".")))) ||
    nn(e) ||
    rn(e) ||
    r4a(e)
  );
}
function sn(e) {
  let n = e.split(".");
  return n.length >= 2 && n.every((r) => r !== "") && !n.every((r) => /^\d+$/.test(r));
}
var cn = Symbol("madeByParse");
function Due(e) {
  let n = e === void 0 ? null : be(e);
  if (n === null || !["https:", "wss:"].includes(n.protocol)) return;
  let r = Oe(n.hostname);
  return sn(r) && !on(r) ? { hostname: r, [cn]: !0 } : void 0;
}
import * as G from "tls";
var z = se({ list: void 0 }, (e) => {
  e.list = void 0;
});
function Iri(e) {
  return (e ?? []).flatMap(k0n);
}
function IHa(e) {
  return V([e]);
}
function Le() {
  let e = JT();
  if (e === z.list || typeof G.setDefaultCACertificates !== "function") return;
  let n = Iri(e);
  if (n.length === 0) return;
  if (V(n)) {
    z.list = e;
    return;
  }
  let r = n.filter(IHa);
  if (
    (t(
      `CA certs: ${n.length - r.length} certificate(s) in the CA list could not be read and are skipped for connections that pass no CA. Check the NODE_EXTRA_CA_CERTS file, or the OS certificate store, for a damaged or cut-off certificate.`,
      { level: "warn" },
    ),
    r.length > 0 && V(r))
  )
    z.list = e;
}
function V(e) {
  try {
    return (G.setDefaultCACertificates(e), !0);
  } catch {
    return !1;
  }
}
import { Agent as an } from "http";
class Q extends an {
  constructor() {
    super({ keepAlive: !0, scheduling: "lifo", timeout: 5000 });
  }
  createConnection(...[e, n]) {
    return super.createConnection(Object.assign(e, { timeout: void 0 }), n);
  }
}
import { createPrivateKey as ln, X509Certificate as dn } from "crypto";
import { Agent as pn } from "https";
import { Socket as He } from "net";
import { isDeepStrictEqual as fn } from "util";
var un = 256,
  Re =
    "NODE_TLS_REJECT_UNAUTHORIZED, BUN_TLS_REFUSE_DISTRUSTED_KEYS or CLAUDE_CODE_DISABLE_HTTPS_AGENT_KEEPING";
class N {
  #e = new WeakMap();
  #t = new Map();
  constructor(e) {
    e.prependListener("free", (n, r) => {
      let o = jEt();
      if (!this.#n(o, n)) return;
      let i = J(r);
      if (i !== void 0 && this.#t.get(i) !== o && !e.requests[i]?.length)
        ke(
          n,
          `it belongs to a connection pool made under other values of ${Re}, and no request is waiting for that pool`,
        );
    });
  }
  dialOptions(e) {
    let n = J(e);
    if (n === void 0 || this.#t.get(n) === jEt()) return e;
    let r = { ...e };
    return (Reflect.deleteProperty(r, "_agentKey"), r);
  }
  noteOpened(e, n) {
    this.#e.set(e, n);
  }
  closeUnlessOpenedUnderPresentSwitches(e) {
    this.#n(jEt(), e);
  }
  #n(e, n) {
    if (this.#e.get(n) === e) return !0;
    return (
      ke(
        n,
        this.#e.has(n)
          ? `it was opened under other values of ${Re}`
          : "its agent has no record of opening it, so of how its certificate was checked",
      ),
      !1
    );
  }
  poolName(e, n) {
    let r = J(e);
    if (r !== void 0) return r;
    let o = jEt(),
      i = o === void 0 ? n() : `${n()}:${o}`;
    if (this.#t.size >= un) this.#t.clear();
    return (this.#t.set(i, o), i);
  }
}
function ke(e, n) {
  t(`TLS: closed a kept connection: ${n}`), e.destroy();
}
function J(e) {
  return typeof e === "object" && e !== null && "_agentKey" in e && typeof e._agentKey === "string"
    ? e._agentKey
    : void 0;
}
class I {
  #e;
  #t;
  constructor(e) {
    (this.#e = e), (this.#t = Array.isArray(e) ? [...e] : void 0);
  }
  is(e) {
    let n = this.#t;
    return (
      n !== void 0 &&
      e === this.#e &&
      Array.isArray(e) &&
      e.length === n.length &&
      n.every((r, o) => typeof r === "string" && e[o] === r)
    );
  }
}
class Me {
  clientCert = null;
  clientKey = null;
  config = Io(() => gn(this));
  agents = new Map();
  fetchSessions = new Map();
  closesAfterServerError = !1;
  ccrLeftSharedPool = !1;
  ccrActedOnNoAnswerAtMs;
  modelApiPoolRetires;
}
var hn = new W(() => new Me());
function E() {
  return hn.of(F().host);
}
var Z = "-----BEGIN ";
function $e(e) {
  let n = e.lastIndexOf(Z);
  if (n === -1) return !1;
  let r = e.indexOf("-----", n + Z.length);
  if (r === -1) return !1;
  let o = e.slice(n + Z.length, r);
  return e.includes(`-----END ${o}-----`, r);
}
var VL = /-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g;
function mn(e, n) {
  let r;
  try {
    r = ln({
      key: n,
      ...(s.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE && {
        passphrase: s.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE,
      }),
    });
  } catch {
    return !1;
  }
  let o = !1,
    i = !1;
  for (let c of e.match(VL) ?? [])
    try {
      if (new dn(c).checkPrivateKey(r)) return !1;
      o = !0;
    } catch {
      i = !0;
    }
  return o && !i;
}
var Ne = 1048576;
function Fe(e, n) {
  if (!e.isFile() || e.size > Ne)
    return (
      t(`mTLS: Ignoring ${n} \u2014 not a regular file or over ${Ne} bytes`, { level: "error" }), !1
    );
  return !0;
}
function Ie(e, n) {
  try {
    if (!Fe(re().statSync(e), n)) return null;
    let r = re().readFileSync(e, { encoding: "utf8" });
    if (!$e(r))
      return (t(`mTLS: Ignoring incomplete ${n} \u2014 no PEM block`, { level: "error" }), null);
    return (t(`mTLS: Loaded ${n}`), { path: e, content: r });
  } catch (r) {
    return (t(`mTLS: Failed to load ${n}: ${r}`, { level: "error" }), null);
  }
}
async function Ue(e, n) {
  try {
    if (!Fe(await re().stat(e), n)) return null;
    let r = await re().readFile(e, { encoding: "utf8" });
    if (!$e(r))
      return (t(`mTLS: Ignoring incomplete ${n} \u2014 no PEM block`, { level: "error" }), null);
    return (t(`mTLS: Loaded ${n}`), { path: e, content: r });
  } catch (r) {
    return (t(`mTLS: Failed to load ${n}: ${r}`, { level: "error" }), null);
  }
}
var Lue = bM(async () => {
  let e = E(),
    n = s.CLAUDE_CODE_CLIENT_CERT,
    r = s.CLAUDE_CODE_CLIENT_KEY,
    [o, i] = await Promise.all([
      n ? Ue(n, "client certificate from CLAUDE_CODE_CLIENT_CERT") : null,
      r ? Ue(r, "client key from CLAUDE_CODE_CLIENT_KEY") : null,
    ]),
    c = Boolean((n && !o) || (r && !i)),
    u = Boolean(!c && o && i && mn(o.content, i.content));
  if (u)
    t("mTLS: Ignoring mismatched client cert/key pair \u2014 mid-rotation read", {
      level: "error",
    });
  let l = c || u,
    p = n ? (l ? e.clientCert : o) : null,
    f = r ? (l ? e.clientKey : i) : null,
    h =
      e.clientCert?.path !== p?.path ||
      e.clientCert?.content !== p?.content ||
      e.clientKey?.path !== f?.path ||
      e.clientKey?.content !== f?.content;
  if (((e.clientCert = p), (e.clientKey = f), h)) qe(e);
  return { changed: h, readFailed: l, mismatched: u };
});
function MHa() {
  let e = E();
  return { certPath: e.clientCert?.path, keyPath: e.clientKey?.path };
}
function mH() {
  return E().config();
}
function gn(e) {
  let n = {},
    r = s.CLAUDE_CODE_CLIENT_CERT;
  if (r) {
    if (e.clientCert?.path !== r)
      e.clientCert = Ie(r, "client certificate from CLAUDE_CODE_CLIENT_CERT") ?? e.clientCert;
    if (e.clientCert?.path === r) n.cert = e.clientCert.content;
  }
  let o = s.CLAUDE_CODE_CLIENT_KEY;
  if (o) {
    if (e.clientKey?.path !== o)
      e.clientKey = Ie(o, "client key from CLAUDE_CODE_CLIENT_KEY") ?? e.clientKey;
    if (e.clientKey?.path === o) n.key = e.clientKey.content;
  }
  let i = s.CLAUDE_CODE_CLIENT_KEY_PASSPHRASE;
  if (i) (n.passphrase = i), t("mTLS: Using client key passphrase");
  if (Object.keys(n).length === 0) return;
  return n;
}
function Ern(e) {
  if (!e) return WEt(void 0);
  let n = [
    s.https_proxy,
    s.HTTPS_PROXY,
    s.http_proxy,
    s.HTTP_PROXY,
    s.all_proxy,
    s.ALL_PROXY,
  ].every((r) => !r || /^\s*http:/i.test(r));
  return WEt(n ? e : void 0);
}
var Be = 1000,
  yn = 35000,
  xn = 5000;
function Cn() {
  if (s.CLAUDE_CODE_DISABLE_POOLED_CONNECTION_IDLE_LIMIT) return;
  if (Ed()) return xn;
  return Tn() ? yn : void 0;
}
class lZr extends pn {
  #e = new N(this);
  createConnection(...[e, ...n]) {
    let r = jEt(),
      o = super.createConnection(this.#e.dialOptions(e), ...n);
    if (o) this.#e.noteOpened(o, r);
    return o;
  }
  reuseSocket(e, n) {
    this.#e.closeUnlessOpenedUnderPresentSwitches(e), super.reuseSocket(e, n);
  }
  getName(e) {
    return this.#e.poolName(e, () => this.nameWithoutCheckSwitches(e));
  }
  nameWithoutCheckSwitches(e) {
    return super.getName(e);
  }
}
class j extends lZr {
  #e = new I(this.options.ca);
  keepSocketAlive(e) {
    let n = super.keepSocketAlive(e),
      r = Cn();
    if (e instanceof He && r !== void 0) e.setKeepAlive(!1), e.setTimeout(r);
    return n;
  }
  reuseSocket(e, n) {
    if (e instanceof He) e.setTimeout(0), e.setKeepAlive(!0, Be);
    super.reuseSocket(e, n);
  }
  nameWithoutCheckSwitches(e) {
    return super.nameWithoutCheckSwitches(this.#e.is(e?.ca) ? { ...e, ca: "own" } : e);
  }
}
function Trn(e) {
  let n = E(),
    r = mH(),
    o = Ern(e),
    i = e ? "customer" : "strict",
    c = jEt(),
    u = n.agents.get(i);
  if (u && u.config === r && u.ca === o && u.checkSwitches === c) return u.agent;
  let l;
  if (r || o) {
    let p = {
      ...r,
      ...(o && { ca: o }),
      keepAlive: !0,
      keepAliveMsecs: Be,
      maxSockets: 1 / 0,
      maxTotalSockets: 1 / 0,
    };
    t("mTLS: Creating HTTPS agent with custom certificates"),
      (l = n.closesAfterServerError ? new je(p) : new j(p));
  }
  return (n.agents.set(i, { config: r, ca: o, checkSwitches: c, agent: l }), ee(u?.agent), l);
}
function Arn() {
  let e = E();
  e.closesAfterServerError = !0;
  for (let { agent: n } of e.agents.values()) ee(n);
  e.agents.clear();
}
function BEt(e) {
  return e >= 500 && e !== 501 && e !== 529;
}
class je extends j {
  keepSocketAlive(e) {
    let { _httpMessage: n, remotePort: r } = e,
      o = n?.res?.statusCode;
    if (o === void 0 || !BEt(o)) return Boolean(super.keepSocketAlive(e));
    t(
      `HTTPS agent: a server on port ${r} answered ${o}; closing that connection and the idle ones to the same host and port, so the next request opens a new one`,
    );
    for (let [i, c] of Object.entries(this.freeSockets))
      if (i.startsWith(`${n?.host}:${r}:`)) for (let u of [...(c ?? [])]) u.destroy();
    return !1;
  }
}
function DHa() {
  let e = mH(),
    n = JT();
  return new j({ ...e, ...(n && { ca: n }), keepAlive: !1 });
}
function w$e(e) {
  return { ...mH(), ...(e && { ca: e }) };
}
function n1(e) {
  return MD(e).tls;
}
function MD(e) {
  let n = Ern(Due(e));
  return n || mH() ? { tls: w$e(n) } : {};
}
var An = 120000;
function x7o(e, n) {
  let r = typeof Bun > "u" ? void 0 : Bun.FetchSession;
  if (!r) return;
  let o = MD(n),
    i = E().fetchSessions,
    c = Due(n) ? `${e}:customer` : e,
    u = i.get(c),
    l = Date.now() - performance.now();
  if (
    u &&
    (s.CLAUDE_CODE_DISABLE_POOLED_CONNECTION_IDLE_LIMIT || l - u.gapMs < An) &&
    fn(u.tls, o.tls)
  )
    return ((u.tls = o.tls), (u.gapMs = l), u.session);
  let p = new r(o);
  return (u?.session.close(), i.set(c, { tls: o.tls, session: p, gapMs: l }), p);
}
function Ddt(e) {
  return E().fetchSessions.get(e)?.session;
}
function S0n(e, n) {
  let r = E().fetchSessions,
    i = [e, `${e}:customer`].find((c) => r.get(c)?.session === n);
  if (i === void 0) return !1;
  return (r.delete(i), n.close(), !0);
}
function P7o() {
  return E().ccrLeftSharedPool;
}
function Mri() {
  let e = E(),
    n = !e.ccrLeftSharedPool;
  return ((e.ccrLeftSharedPool = !0), n);
}
function LHa(e) {
  let n = E(),
    r = Date.now(),
    o = r - (n.ccrActedOnNoAnswerAtMs ?? Number.NEGATIVE_INFINITY);
  if (o >= 0 && o < e) return !1;
  return ((n.ccrActedOnNoAnswerAtMs = r), !0);
}
function HHa() {
  return E().modelApiPoolRetires?.() ?? !1;
}
function NHa(e) {
  E().modelApiPoolRetires = e;
}
function Dri() {
  qe(E());
}
function qe(e) {
  e.config.cache.clear?.();
  for (let [n, { config: r, agent: o }] of e.agents)
    if (n === "customer" || r !== void 0 || !KHa()) ee(o), e.agents.delete(n);
  t("Cleared mTLS configuration cache");
}
function FHa() {
  if (!mH()) return;
  if (s.NODE_EXTRA_CA_CERTS)
    t("NODE_EXTRA_CA_CERTS detected - Node.js will automatically append to built-in CAs");
}
function ee(e) {
  if (!e) return;
  (e.maxFreeSockets = 0), Ke(e);
}
function Ke(e) {
  for (let n of Object.values(e.freeSockets)) for (let r of [...(n ?? [])]) r.destroy();
}
function svd() {
  for (let { agent: e } of E().agents.values()) if (e) Ke(e);
}
import { Agent as Ye } from "http";
import { Agent as En } from "https";
import Sn, { isIP as Pn, isIPv6 as wn, Socket as _n } from "net";
import Xe from "tls";
var bn = 65536,
  ze = { code: "ERR_PROXY_TUNNEL" },
  vn = /^HTTP\/1\.[01] [45]\d\d[ \r]/;
class te extends Ye {
  options = { path: void 0 };
  proxy;
  proxyHeaders;
  connectOpts;
  #e = {};
  constructor(e, n) {
    super(n);
    let { headers: r, ...o } = n ?? {};
    (this.proxy = typeof e === "string" ? new URL(e) : e),
      (this.proxyHeaders = n?.headers ?? {}),
      (this.connectOpts = {
        ALPNProtocols: ["http/1.1"],
        ...o,
        host: this.proxy.hostname.replace(/^\[|\]$/g, ""),
        port: Number(this.proxy.port || (this.proxy.protocol === "https:" ? 443 : 80)),
      });
  }
  get protocol() {
    return this.#e.protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
  }
  set protocol(e) {
    if (#e in this) this.#e.protocol = e;
  }
  get defaultPort() {
    return this.#e.defaultPort ?? (this.protocol === "https:" ? 443 : 80);
  }
  set defaultPort(e) {
    if (#e in this) this.#e.defaultPort = e;
  }
  isSecureEndpoint(e) {
    if (typeof e?.secureEndpoint === "boolean") return e.secureEndpoint;
    if (typeof e?.protocol === "string") return e.protocol === "https:";
    return /node:https:|\(https\.js:/.test(Error().stack ?? "");
  }
  getName(e) {
    return this.isSecureEndpoint(e) ? En.prototype.getName.call(this, e) : super.getName(e);
  }
  createSocket(e, n, r) {
    let o = { ...n, secureEndpoint: this.isSecureEndpoint(n) };
    Promise.resolve()
      .then(() => this.connect(e, o))
      .then((i) =>
        Reflect.apply(Reflect.get(Ye.prototype, "createSocket"), this, [e, { ...n, tunnel: i }, r]),
      )
      .catch(r);
  }
  createConnection({ tunnel: e }) {
    if (!e) throw Error("connect() gave no socket");
    return e;
  }
  async connect(e, n) {
    if (!n.host) throw TypeError('No "host" provided');
    let r = `${wn(n.host) ? `[${n.host}]` : n.host}:${n.port}`,
      { username: o, password: i, protocol: c } = this.proxy,
      u = {
        ...(typeof this.proxyHeaders === "function" ? this.proxyHeaders() : this.proxyHeaders),
      };
    if (o || i)
      u["Proxy-Authorization"] =
        "Basic " +
        Buffer.from(`${decodeURIComponent(o)}:${decodeURIComponent(i)}`).toString("base64");
    (u.Host = r), (u["Proxy-Connection"] ||= this.keepAlive ? "Keep-Alive" : "close");
    let l = [`CONNECT ${r} HTTP/1.1`, ...Object.entries(u).map(([f, h]) => `${f}: ${h}`)];
    if (/\s/.test(r) || l.some((f) => /[\0\r\n]/.test(f)))
      throw TypeError(
        "Space in the target, or line break or NUL in the target or a header, of a CONNECT request",
      );
    let p = c === "https:" ? Xe.connect(We(this.connectOpts)) : Sn.connect(this.connectOpts);
    try {
      let f = Ln(p);
      p.write(
        l.join(`\r
`) +
          `\r
\r
`,
      );
      let { received: h, ...x } = await f;
      if ((e.emit("proxyConnect", x), x.statusCode !== 200)) {
        p.destroy();
        let b = new _n({ writable: !1 });
        return (
          e.once("socket", (P) => {
            if (n.secureEndpoint && !vn.test(h.toString("latin1", 0, 13))) {
              e.destroy(
                Object.assign(Error("Proxy answered CONNECT with neither 200 nor an error"), ze),
              );
              return;
            }
            P.push(h), P.push(null);
          }),
          b
        );
      }
      if ((e.once("socket", (b) => b.resume()), !n.secureEndpoint)) return p;
      let { host: S, path: O, port: T, ...k } = We(n);
      return Xe.connect({ ...k, socket: p });
    } catch (f) {
      throw (p.destroy(), f);
    }
  }
}
function We(e) {
  return e.servername === void 0 && e.host && !Pn(e.host) ? { ...e, servername: e.host } : e;
}
async function Ln(e) {
  let n,
    r,
    o = new Promise((...h) => {
      [n, r] = h;
    }),
    i = Buffer.alloc(0),
    c = Object.entries({
      readable() {
        for (let h; (h = e.read()) !== null; ) {
          let x = Math.max(0, i.length - 3);
          i = Buffer.concat([i, h]);
          let S = i.indexOf(
            `\r
\r
`,
            x,
          );
          if ((S < 0 ? i.length - 3 : S) > bn)
            return r(Object.assign(Error("Proxy CONNECT response header is too large"), ze));
          if (S >= 0) return (e.removeAllListeners("readable"), n(S));
        }
      },
      end: () => r(Error("Proxy connection ended before receiving CONNECT response")),
      error: r,
    });
  c.forEach(([h, x]) => e.on(h, x));
  let u = await o.finally(() => c.forEach(([h, x]) => e.off(h, x))),
    [l, ...p] = i.toString("ascii", 0, u).split(`\r
`);
  if (!l) throw Error("No header received from proxy CONNECT response");
  let f = {};
  for (let h of p.filter(Boolean)) {
    let x = h.indexOf(":");
    if (x < 0) throw Error("Invalid header from proxy CONNECT response");
    let S = h.slice(0, x).toLowerCase(),
      O = h.slice(x + 1).trimStart(),
      T = Object.hasOwn(f, S) ? f[S] : void 0;
    if (Array.isArray(T)) T.push(O);
    else f[S] = T === void 0 ? O : [T, O];
  }
  return { statusCode: Number(l.split(" ")[1]), headers: f, received: i };
}
import { isIP as Rn } from "net";
import { checkServerIdentity as kn } from "tls";
function O7o(e) {
  return !e || Rn(e)
    ? { servername: "", checkServerIdentity: (n, r) => kn(e, r) }
    : { servername: e };
}
class I7o extends te {
  connect(...[e, n]) {
    if (!n.secureEndpoint) return super.connect(e, n);
    let r = n.servername || n.host || "",
      o = n.checkServerIdentity;
    return super.connect(e, { ...n, ...(o ? { checkServerIdentity: (i, c) => o(r, c) } : O7o(r)) });
  }
}
class Ge extends I7o {
  #e;
  #t;
  constructor({ isSecure: e, tunnelOpensWithinMs: n }, ...r) {
    super(...r);
    (this.#e = e), (this.#t = n);
  }
  isSecureEndpoint() {
    return this.#e;
  }
  async connect(...e) {
    let n = new AbortController(),
      r = setTimeout(Hn, this.#t, n);
    this.connectOpts = { ...this.connectOpts, signal: n.signal };
    try {
      let o = await super.connect(...e);
      if (this.#e)
        o.once("secureConnect", () => clearTimeout(r)),
          o.once("close", () => clearTimeout(r)),
          n.signal.addEventListener("abort", () => o.destroy(Ve(this.#t)));
      else clearTimeout(r);
      return o;
    } catch (o) {
      throw (clearTimeout(r), n.signal.aborted ? Ve(this.#t) : o);
    }
  }
}
class $Ha extends Ge {
  #e = new N(this);
  async connect(...e) {
    let n = jEt(),
      r = await super.connect(...e);
    if (jEt() !== n)
      throw (
        r.destroy(),
        Error(
          "This OpenTelemetry export was not sent: NODE_TLS_REJECT_UNAUTHORIZED, BUN_TLS_REFUSE_DISTRUSTED_KEYS or CLAUDE_CODE_DISABLE_HTTPS_AGENT_KEEPING changed while its connection through the proxy was opening. The next export opens a new connection.",
        )
      );
    return (this.#e.noteOpened(r, n), r);
  }
  reuseSocket(e, n) {
    this.#e.closeUnlessOpenedUnderPresentSwitches(e), super.reuseSocket(e, n);
  }
  getName(e) {
    return this.#e.poolName(e, () => super.getName(e));
  }
}
function Ve(e) {
  return Object.assign(
    Error(
      `Could not connect to the OpenTelemetry collector through the proxy within ${e / 1000} seconds, so this export was not sent. Check that both can be reached.`,
    ),
    { code: "ETIMEDOUT" },
  );
}
function Hn(e) {
  e.abort();
}
class ne extends Error {
  connectStatus;
  headers;
  code = "ERR_PROXY_TUNNEL";
  constructor(e, n) {
    super("proxy refused the connection");
    this.connectStatus = e;
    this.headers = n;
    this.name = "ProxyConnectRefusedError";
  }
}
function uoe(e) {
  return e === 0 ? "unreadable reply" : `HTTP ${e}`;
}
function rF(e) {
  for (let n = e, r = 0; r < 4; r++) {
    if (n instanceof ne) return n;
    if (!De(n) || !("cause" in n)) return;
    n = n.cause;
  }
  return;
}
class w0n extends I7o {
  #e;
  getName(e) {
    if (((this.#e ??= new I(this.options.ca)), !("ca" in e) || !this.#e.is(e.ca)))
      return super.getName(e);
    let n = { __proto__: null, ...e, ca: "own" };
    return super.getName(n);
  }
  async connect(...[e, n]) {
    let r,
      o = (u) => {
        if (u.statusCode !== 200) r = u;
      };
    e.once("proxyConnect", o);
    let i;
    try {
      i = await super.connect(e, n);
    } finally {
      e.removeListener("proxyConnect", o);
    }
    if (r === void 0) return i;
    i.destroy();
    let c = r.statusCode;
    throw new ne(Number.isInteger(c) && c >= 100 && c <= 599 ? c : 0, r.headers);
  }
}
class nt {
  keepAliveDisabledBy = void 0;
  proxyAuthHelperConfig = {
    helper: void 0,
    fromProjectOrLocal: !1,
    trustAccepted: () => !1,
    startHelper: (e, n, r) => r(),
    readAsHelperStarts: (e, n, r) => r(),
  };
  proxyAuthCache = null;
  proxyAuthPendingChallenge = void 0;
  proxyAuthPrime = void 0;
  directHttpAgent = new Q();
  redirectsCounted = new Set();
}
var In = new W(() => new nt());
function _() {
  return In.of(F().host);
}
function UHa(e = !1) {
  _().keepAliveDisabledBy ??= e ? "earlier_sleep" : "earlier_drop";
}
function Lri() {
  return _().keepAliveDisabledBy;
}
function M7o(e, n, r) {
  try {
    let o = new URL(n).pathname === "/api/claude_code/settings",
      i = r && (EV(n, Uae(r)) ? "same" : "other"),
      c = `${o ? "settings_request" : e}_${i ?? "unknown"}_origin`,
      { redirectsCounted: u } = _();
    if (F7o(n) && !u.has(c)) u.add(c), a("api_redirect", c);
  } catch {}
}
function Dn(e) {
  switch (e.family) {
    case 0:
    case 4:
    case 6:
      return e.family;
    case "IPv6":
      return 6;
    case "IPv4":
    case void 0:
      return 4;
    default:
      throw Error(`Unsupported address family: ${e.family}`);
  }
}
var rt = [...xrn, "all_proxy", "ALL_PROXY"],
  ot = [...rt, "no_proxy", "NO_PROXY"];
function BHa(e) {
  return rt.some((n) => Boolean(e[n]));
}
function qL(e = process.env) {
  return uvd(e);
}
function H7(e = process.env) {
  return qL(e)?.value;
}
function YL(e) {
  try {
    let n = new URL(e);
    return n.host ? n : void 0;
  } catch {
    return;
  }
}
function Hri(e) {
  return e.replace(/\p{Cc}/gu, "").replace(/^([a-z][a-z0-9+.-]*:\/\/)?.*(@|%40)/is, "$1***$2");
}
function Wdo(e, n) {
  let r = n.replace(/\p{Cc}/gu, ""),
    o = Hri(r);
  return (
    `Invalid proxy URL in ${e}: "${o}" cannot be parsed as a URL.
Proxy settings must be a complete URL including the scheme, e.g. "http://proxy.example.com:8080".
` +
    (o === r
      ? ""
      : `A /, ?, #, or \\ in the user name or password must be percent-encoded.
`) +
    `Fix or unset ${e} and restart Claude Code.`
  );
}
var Je = se(new Set(), (e) => e.clear());
function Nv(e = process.env) {
  let n = qL(e);
  if (!n) return;
  if (!YL(n.value)) {
    st(n.source, n.value);
    return;
  }
  return n.value;
}
function st(e, n, r = "") {
  let o = `${e}=${n}`;
  if (!Je.has(o)) Je.add(o), console.error(Wdo(e, n) + r);
}
function Crn(e = process.env) {
  return fvd(e);
}
function Sk(e, n = Crn()) {
  return it(e, n);
}
function Ze(e, n) {
  return it(e, n, { ranges: !0 });
}
function it(...e) {
  try {
    return pvd(...e);
  } catch (n) {
    return (t(`The NO_PROXY check failed: ${d(n)}`, { level: "error" }), !1);
  }
}
function _Z(e) {
  let n = Nv();
  return n && !Sk(e) ? n : void 0;
}
function jye() {
  return Boolean(H7() || s.ALL_PROXY || s.all_proxy);
}
function ce(e, n, r) {
  let o = mH(),
    i = JT(),
    c = Nri(
      e,
      { ...(o && { cert: o.cert, key: o.key, passphrase: o.passphrase }), ...(i && { ca: i }) },
      r,
    ),
    u = WEt(n);
  return ((c.options = { ...c.options, ...(u && { ca: u }) }), c);
}
function Nri(e, n, r = dZr) {
  let o = {
    ...n,
    headers: () => {
      let c = r()?.split(/[\r\n]/, 1)[0];
      return c ? { "Proxy-Authorization": c } : {};
    },
  };
  if (s.CLAUDE_CODE_PROXY_RESOLVES_HOSTS)
    o.lookup = (c, u, l) => {
      l(null, c, Dn(u));
    };
  let i = new w0n(e, o);
  return ((i.options = { ...i.options, ...n }), i);
}
function yW(e) {
  return Prn(e) ? void 0 : _Z(e);
}
var Un = 300000;
function D7o(e) {
  if (
    ((_().proxyAuthHelperConfig = e),
    e.helper &&
      s.CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER &&
      R.completed !== void 0 &&
      !R.isHelperNoticeShown)
  ) {
    R.isHelperNoticeShown = !0;
    let n =
      "proxyAuthHelper was not run: HTTPS_PROXY (or https_proxy) was set as host:port, with no http:// or https://, when Claude Code started, so its credential would go to the proxy unencrypted. Requests may fail with 407. Set the variable to a full URL and restart Claude Code: https://host:port if the proxy takes TLS on that port; http://host:port sends the proxy credential unencrypted.";
    t(n, { level: "warn" }), console.error(n);
  }
}
var R = se({ isHelperNoticeShown: !1 }, (e) => {
  (e.completed = void 0), (e.isHelperNoticeShown = !1);
});
function jHa(e) {
  R.completed = e;
}
var Fri = ["https_proxy", "HTTPS_PROXY", "grpc_proxy", "GRPC_PROXY"];
function WHa(e, n) {
  let r = R.completed;
  if (r === void 0 || !Fri.some((o) => o.toUpperCase() === e.toUpperCase()) || n === "" || YL(n))
    return n;
  return (
    st(
      e,
      n,
      `
Until then the proxy that Claude Code was started with stays in use.`,
    ),
    r
  );
}
function eIe() {
  if (!s.CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER) return;
  if (R.completed !== void 0) return;
  return _().proxyAuthHelperConfig.helper;
}
function q(e) {
  return eIe() !== void 0 && e.proxyAuthHelperConfig.fromProjectOrLocal;
}
function GHa() {
  return q(_());
}
function Mn() {
  let e = s.CLAUDE_CODE_PROXY_AUTH_HELPER_TTL_MS;
  if (e !== void 0 && e >= 0) return e;
  return Un;
}
async function q1t() {
  let e = eIe();
  if (!e) return null;
  let n = _(),
    r = n.proxyAuthHelperConfig.sources === "personAndPolicy";
  if (r && q(n)) return null;
  if (
    q(n) &&
    (fP() ||
      n.proxyAuthHelperConfig.subcommandRefuses?.() ||
      (!ye() && !n.proxyAuthHelperConfig.trustAccepted()))
  )
    return (
      t(
        fP()
          ? "proxyAuthHelper configured in project/local settings and this pre-started process is not a session (not claimed, or its claim failed) \u2014 skipping"
          : "proxyAuthHelper configured in project/local settings but workspace trust not yet accepted \u2014 skipping",
        { level: "warn" },
      ),
      null
    );
  let o = n.proxyAuthHelperConfig.readAsHelperStarts("proxyAuthHelper", e, () => H7());
  if (o !== H7())
    return (
      t(
        "proxyAuthHelper is the organization's and the proxy in use is not the one it was started for: no credential sent",
        { level: "warn" },
      ),
      null
    );
  let i = n.proxyAuthPendingChallenge;
  if (!i && n.proxyAuthCache && Date.now() - n.proxyAuthCache.timestamp < Mn())
    return n.proxyAuthCache.value;
  n.proxyAuthPendingChallenge = void 0;
  let c;
  try {
    c = o ? new URL(o).hostname : void 0;
  } catch {
    c = void 0;
  }
  let u = r ? Nn() : VCt(),
    l = await n.proxyAuthHelperConfig.startHelper("proxyAuthHelper", e, () =>
      c6(e, {
        ...(u !== null && { cwd: u }),
        timeout: 30000,
        reject: !1,
        useToolMemoryCgroup: !1,
        env: {
          ...process.env,
          ...(o && { CLAUDE_CODE_PROXY_URL: o }),
          ...(c && { CLAUDE_CODE_PROXY_HOST: c }),
          ...(i && { CLAUDE_CODE_PROXY_AUTHENTICATE: i }),
        },
      }),
    );
  if (l.failed || !l.stdout?.trim()) {
    let f = l.timedOut ? "timed out" : l.failed ? `exited ${l.exitCode}` : "did not return a value",
      h = l.stderr?.trim();
    return (
      console.error(`proxyAuthHelper failed: ${h ? `${f}: ${h}` : f}`),
      n.proxyAuthCache?.value ?? null
    );
  }
  let p = l.stdout.trim();
  return ((n.proxyAuthCache = { value: p, timestamp: Date.now() }), p);
}
function dZr() {
  let e = _(),
    { helper: n, readAsHelperStarts: r } = e.proxyAuthHelperConfig;
  if (R.completed !== void 0 || (n !== void 0 && r("proxyAuthHelper", n, () => H7()) !== H7()))
    return null;
  return e.proxyAuthCache?.value ?? null;
}
function Rrn(e) {
  let n = _();
  (n.proxyAuthCache = null), (n.proxyAuthPendingChallenge = e);
}
var et = 31000;
async function L7o() {
  try {
    if (!eIe()) return;
    let e = _();
    if (q(e) && (fP() || !e.proxyAuthHelperConfig.trustAccepted())) return;
    (e.proxyAuthPrime ??= ue(
      q1t().then(() => !0),
      et,
    )
      .then((n) => {
        if (!n)
          console.error(
            `proxyAuthHelper did not finish within ${et / 1000} s, so requests through the proxy go without its Proxy-Authorization header. If the helper starts a background process, send that process's output elsewhere (for example, \`cmd > /dev/null 2>&1 &\`).`,
          );
      })
      .finally(() => {
        e.proxyAuthPrime = void 0;
      })),
      await e.proxyAuthPrime;
  } catch (e) {
    t(
      `proxyAuthHelper could not be run: ${d(e)}. Requests through the proxy may go without a Proxy-Authorization header until it runs.`,
      { level: "error" },
    );
  }
}
function hd(e) {
  let n = s.API_FORCE_IDLE_TIMEOUT ?? e.bodyIdleTimeout,
    o =
      e.forAnthropicAPI && n !== !0 && (e.hasBodyIdleWatchdog || n === !1)
        ? !1
        : e.raisedBodyIdleTimeoutMs,
    i = { ...(Lri() && { keepalive: !1 }), ...(o !== void 0 && { timeout: o }) };
  if (e.forAnthropicAPI) {
    let u = s.ANTHROPIC_UNIX_SOCKET;
    if (u && !(e.thirdPartyProvider && u === s.CLAUDE_CODE_RUNNER_MODEL_SOCKET))
      return { ...i, unix: u };
  }
  let c = Nv();
  if (c) {
    if (e.url && Sk(e.url)) return { ...i, ...MD(e.url) };
    let u = dZr();
    return { ...i, proxy: u ? { url: c, headers: { "Proxy-Authorization": u } } : c, ...MD(e.url) };
  }
  if (e.fallbackProxy) {
    if (e.url && (Ze(e.url, e.fallbackProxy.noProxy) || Ze(e.url, Crn())))
      return { ...i, ...MD(e.url) };
    let u = MD(e.url);
    return {
      ...i,
      proxy: e.fallbackProxy.url,
      ...(e.fallbackProxy.ca ? { tls: { ...u.tls, ca: e.fallbackProxy.ca } } : u),
    };
  }
  return { ...i, ...MD(e.url) };
}
var tt = se({ useProxy: !1 }, (e) => {
  e.useProxy = !1;
});
function ct(e) {
  if (e.id !== void 0) On.interceptors.request.eject(e.id), (e.id = void 0);
}
var ie = se({ id: void 0 }, (e) => {
  ct(e), (On.defaults.proxy = void 0);
});
function Y1t() {
  return ie.id !== void 0;
}
function b0n() {
  return ot.map((e) => process.env[e]).join("\x00");
}
function at(e) {
  if (On.defaults.proxy !== void 0 || YL(e)?.protocol !== "https:") return;
  let n = s.https_proxy || s.HTTPS_PROXY || s.all_proxy || s.ALL_PROXY;
  if (!n) return;
  return {
    proxyUrl: n.includes("://") ? n : `https://${n}`,
    isSkipped: mvd(e, s.no_proxy || s.NO_PROXY || ""),
  };
}
function H7o(e) {
  let n = at(e);
  return _Z(e) ?? (n?.isSkipped ? void 0 : n?.proxyUrl);
}
function iO(e, n) {
  let r = at(e);
  if (!r) return {};
  if (r.isSkipped) return { proxy: !1 };
  let { proxyUrl: o } = r,
    i = YL(o)?.protocol;
  if (i !== "http:" && i !== "https:")
    throw Error(
      "The proxy setting (HTTPS_PROXY or ALL_PROXY) is not an http or https URL, so this request was not sent.",
    );
  let c = ce(o, Due(V1t(e, n)), () => null);
  return (Fn(c), { proxy: !1, httpsAgent: c, httpAgent: c });
}
var $n = 25000;
function Fn(e) {
  let n = e.connect.bind(e);
  e.connect = async (r, o) => {
    let i = new AbortController(),
      c = setTimeout(Bn, $n, i);
    e.connectOpts = { ...e.connectOpts, signal: i.signal };
    try {
      return await n(r, o);
    } catch (u) {
      throw i.signal.aborted
        ? Object.assign(
            Error(
              "Timed out connecting through the proxy set in HTTPS_PROXY or ALL_PROXY. Check that the proxy is running and can reach the destination server. You can also add that server to NO_PROXY.",
            ),
            { code: "ETIMEDOUT" },
          )
        : u;
    } finally {
      clearTimeout(c);
    }
  };
}
function Bn(e) {
  e.abort();
}
function jn(e, n) {
  try {
    if (F7o(n)) {
      let r = e.beforeRedirect;
      e.beforeRedirect = (o, i) => {
        r?.(o, i), M7o("other_request", n, o);
      };
    }
  } catch {}
}
function qn(e, n) {
  let { directHttpAgent: r } = _();
  if (e.socketPath) return Object.assign(e, { httpAgent: e.httpAgent ?? r });
  let o = On.getUri(e);
  jn(e, o);
  let i = Due(V1t(o, e.headers));
  if (n && !e.skipsEnvProxy && !(o && Sk(o))) {
    let c = n(i);
    return Object.assign(e, { httpsAgent: c, httpAgent: c });
  }
  return Object.assign(e, { httpsAgent: e.httpsAgent ?? Trn(i), httpAgent: e.httpAgent ?? r });
}
function Fv() {
  let e = qL(),
    n = Nv();
  Trn(), Le(), ct(ie);
  let r = !e && (s.all_proxy || s.ALL_PROXY) && !ixd(ot);
  On.defaults.proxy = r ? void 0 : !1;
  let o = n
    ? Io(
        (i) => ce(n, i),
        (i) => i !== void 0,
      )
    : void 0;
  if (((ie.id = On.interceptors.request.use((i) => qn(i, o))), n && !tt.useProxy)) svd();
  tt.useProxy = n !== void 0;
}
function zHa(e) {
  if (b0n() === e || !Y1t()) return;
  let n = On.defaults.proxy === !1;
  try {
    Fv();
  } finally {
    if (n) On.defaults.proxy = !1;
  }
}
function X1t(e) {
  return s.AWS_ENDPOINT_URL_STS || s.AWS_ENDPOINT_URL || `https://sts.${e}.amazonaws.com`;
}
async function J1t(e) {
  await Orn();
  let n = await tIe(e);
  if (!n) return {};
  let { defaultProvider: r } = await import("/$bunfs/root/chunk-26eepqg5.js"),
    o = await Wrn();
  return {
    requestHandler: n,
    credentials: r({
      ...eU(),
      clientConfig: { requestHandler: n, ...o },
      parentClientConfig: {
        requestHandler: n,
        ...(e.region !== void 0 && { region: e.region }),
        ...eU(),
      },
    }),
  };
}
async function tIe(e) {
  let n = Nv(),
    r = e.requestTimeoutMs !== void 0 && {
      requestTimeout: e.requestTimeoutMs,
      throwOnRequestTimeout: !0,
    };
  if (!n || (e.url && Sk(e.url))) {
    let i = Trn();
    if (!i) return null;
    return new oe.NodeHttpHandler({ httpsAgent: i, ...r });
  }
  let o = ce(n);
  return new oe.NodeHttpHandler({ httpAgent: o, httpsAgent: o, ...r });
}
export {
  _k,
  OHa,
  aZr,
  rvd,
  rXe,
  V1t,
  SY,
  Due,
  Iri,
  IHa,
  VL,
  Lue,
  MHa,
  mH,
  Ern,
  lZr,
  Trn,
  Arn,
  BEt,
  DHa,
  w$e,
  n1,
  MD,
  x7o,
  Ddt,
  S0n,
  P7o,
  Mri,
  LHa,
  HHa,
  NHa,
  Dri,
  FHa,
  svd,
  O7o,
  I7o,
  $Ha,
  uoe,
  rF,
  w0n,
  UHa,
  Lri,
  M7o,
  BHa,
  qL,
  H7,
  YL,
  Hri,
  Wdo,
  Nv,
  Crn,
  Sk,
  _Z,
  jye,
  Nri,
  yW,
  D7o,
  jHa,
  Fri,
  WHa,
  eIe,
  GHa,
  q1t,
  dZr,
  Rrn,
  L7o,
  hd,
  Y1t,
  b0n,
  H7o,
  iO,
  Fv,
  zHa,
  X1t,
  J1t,
  tIe,
};
