// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { nIe, JT } from "/$bunfs/root/chunk-aaeye8h9.js";
import { Lue, mH, w$e, YL, Nv, Fv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { c6 } from "/$bunfs/root/chunk-fpen4vnx.js";
import { lm } from "/$bunfs/root/chunk-tn1s37v6.js";
import { fda } from "/$bunfs/root/chunk-45p3c4ek.js";
import { fa } from "/$bunfs/root/chunk-86xpxr4f.js";
import { Goi } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Df } from "/$bunfs/root/chunk-k7e28v9r.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
import { randomBytes as ke, timingSafeEqual as De } from "crypto";
import { open as $e } from "fs/promises";
import { resolve as He } from "path";
import { createServer as Ie, connect as Be } from "net";
import { connect as Ye } from "tls";
var le = ["https_proxy", "HTTPS_PROXY", "http_proxy", "HTTP_PROXY"],
  Hko = "SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_COMMAND",
  Nko = "SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_FILE",
  Xe = "claude-self-hosted-runner";
class B extends Error {
  constructor(e) {
    super(e);
    this.name = "ProxyAuthorizationMintError";
  }
}
var ze = 30000,
  ce = 16384,
  Me = 30000,
  Fe = 30000,
  ae = 60000,
  Ge = 2000,
  xe = 8,
  qe = 8192,
  ue = 16384,
  Ve = 256,
  je = 65536,
  te = /[\x00-\x08\x0a-\x1f\x7f-\x9f]/,
  We = 4096,
  Ze = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+:/;
function X(e, n = 200) {
  return ne(e.replace(/[\p{Cc}\p{Cs}]/gu, ""), n);
}
function Ke(e) {
  if (e === void 0 || e === "") return;
  if (Buffer.byteLength(e, "latin1") > We) return;
  return te.test(e) ? void 0 : e;
}
function Pe(e) {
  let n = e.trim();
  if (!n) throw new B("proxy authorization source returned an empty value");
  if (Buffer.byteLength(n) > ce) throw new B(`proxy authorization value exceeds ${ce} bytes`);
  if (te.test(n))
    throw new B(
      "proxy authorization value must be a single header line (control characters such as CR/LF are not allowed)",
    );
  return n;
}
function Je(e) {
  let { source: n } = e,
    i = e.commandTimeoutMs ?? ze,
    o;
  try {
    o = new URL(e.upstreamProxyUrl).hostname;
  } catch {
    o = void 0;
  }
  let l,
    u = async (x) => {
      if (n.kind === "file") {
        if (l)
          throw new B(
            "proxy authorization file could not be read: an earlier read has not returned yet (stalled mount?); not issuing another",
          );
        let R,
          O = !1,
          Y = (async () => {
            let D = await $e(n.path, "r");
            try {
              let G = Buffer.alloc(ce + 1),
                { bytesRead: V } = await D.read(G, 0, G.length, 0);
              return G.subarray(0, V).toString("utf8");
            } finally {
              await D.close();
            }
          })(),
          N = () => {
            if (((O = !0), l === Y)) l = void 0;
          };
        Y.then(N, N);
        try {
          R = await fa(Y, i, "read");
        } catch (D) {
          if (!O) l = Y;
          throw new B(`proxy authorization file could not be read: ${lm(d(D))}`);
        }
        return Pe(R);
      }
      let P = {
          ...(typeof e.commandEnv === "function" ? e.commandEnv() : (e.commandEnv ?? process.env)),
          CLAUDE_CODE_PROXY_URL: e.upstreamProxyUrl,
          ...(o && { CLAUDE_CODE_PROXY_HOST: o }),
          ...(x && { CLAUDE_CODE_PROXY_AUTHENTICATE: x }),
        },
        _ = await c6(n.command, {
          timeout: i,
          reject: !1,
          stdin: "ignore",
          useToolMemoryCgroup: !1,
          extendEnv: !1,
          env: P,
        });
      if (_.failed) {
        let R = _.timedOut
            ? `timed out after ${i}ms`
            : `exited ${_.exitCode ?? _.signal ?? "abnormally"}`,
          O = _.stderr?.trim();
        throw new B(`proxy authorization command ${R}${O ? `: ${ne(lm(O), 500)}` : ""}`);
      }
      return Pe(_.stdout ?? "");
    },
    f = new Map();
  return {
    source: n.kind,
    mint(x) {
      let P = x === void 0 ? "plain" : `remint:${x.challenge ?? ""}`,
        _ = f.get(P);
      if (!_)
        (_ = u(x?.challenge).finally(() => {
          f.delete(P);
        })),
          f.set(P, _);
      return _;
    },
  };
}
function Z(e, n) {
  let i = n.toLowerCase();
  for (let o of e) {
    let l = o.indexOf(":");
    if (l > 0 && o.slice(0, l).trim().toLowerCase() === i) return o.slice(l + 1).trim();
  }
  return;
}
function Re(e, n) {
  let i = new Set(n.map((o) => o.toLowerCase()));
  return e.filter((o) => {
    let l = o.indexOf(":");
    return l > 0 && i.has(o.slice(0, l).trim().toLowerCase());
  });
}
function J(e, n) {
  let i = new Set(n.map((o) => o.toLowerCase()));
  return e.filter((o) => {
    let l = o.indexOf(":");
    return !(l > 0 && i.has(o.slice(0, l).trim().toLowerCase()));
  });
}
var Qe = 16;
function de(e, n) {
  let i = Buffer.from(n, "utf8").toString("latin1"),
    o = [i],
    l = i.search(/[ \t]/);
  if (l > 0) {
    let u = i.slice(l).trim();
    if (u.length >= Qe) o.push(u);
  }
  return [e.startLine, ...e.headerLines].some((u) => o.some((f) => u.includes(f)));
}
var Q = ["proxy-authenticate", "proxy-authentication-info"];
function Te(e, n, i, o, l) {
  let u = i,
    f = !1,
    x = (P) => {
      if (n.destroyed || !n.writable) return;
      if (P.length > u && !f) (f = !0), l();
      if (u === 0 || P.length === 0) return;
      let _ = P.length <= u ? P : P.subarray(0, u);
      if (((u -= _.length), !n.write(_) && u > 0)) e.pause(), n.once("drain", () => e.resume());
    };
  return (
    x(o),
    e.on("data", x),
    e.resume(),
    () => {
      e.removeListener("data", x);
    }
  );
}
function ee(e, n, i, o = Buffer.alloc(0)) {
  return new Promise((l, u) => {
    let f = o,
      x = !1,
      P = (N, D) => {},
      _ = setTimeout(
        (N) => N(Error("timed out waiting for the request/response head")),
        i,
        (N) => P(N),
      ),
      R = (N) => {
        f = Buffer.concat([f, N]);
        let D = f.indexOf(`\r
\r
`);
        if (D === -1) {
          if (f.length > n) P(Error("request/response head exceeded the size limit"));
          return;
        }
        if (D > n) {
          P(Error("request/response head exceeded the size limit"));
          return;
        }
        let G = f.subarray(0, D).toString("latin1"),
          [V = "", ...j] = G.split(`\r
`);
        P(null, { startLine: V, headerLines: j, rest: f.subarray(D + 4) });
      },
      O = () => P(Error("connection closed before the head was complete")),
      Y = (N) => P(N);
    if (
      ((P = (N, D) => {
        if (
          ((x = !0),
          clearTimeout(_),
          e.removeListener("data", R),
          e.removeListener("close", O),
          e.removeListener("error", Y),
          e.pause(),
          N)
        )
          u(N);
        else l(D);
      }),
      e.on("data", R),
      e.once("close", O),
      e.once("error", Y),
      f.length > 0)
    )
      R(Buffer.alloc(0));
    if (!x) e.resume();
  });
}
function w(e, n) {
  if (e.destroyed) return;
  if ((e.resume(), e.writable)) e.end(n);
  setTimeout((i) => i.destroy(), Ge, e).unref();
}
function z(e) {
  return Buffer.from(e, "latin1");
}
function en() {
  return `HTTP/1.1 407 Proxy Authentication Required\r
Proxy-Authenticate: Basic realm="${Xe}"\r
Content-Length: 0\r
Connection: close\r
\r
`;
}
function I(e, n, i) {
  return (
    `HTTP/1.1 ${e} ${n}\r
Content-Type: text/plain\r
Content-Length: ${Buffer.byteLength(i)}\r
Connection: close\r
\r
` + i
  );
}
function nn(e) {
  let n = e.startLine.match(/^([A-Z]+)\s+http:\/\/([^/?#\s]+)(\S*)\s+(HTTP\/1\.[01])$/i);
  if (!n) return;
  let i = L(n, 2),
    o = L(n, 3),
    [, l, , , u] = n,
    f = i.match(/^(\[[0-9A-Fa-f:.]+\]|[^:@[\]]+)(?::(\d{1,5}))?$/);
  if (!f || (f[2] !== void 0 && Number(f[2]) > 65535)) return;
  let x = `${f[1]}:${f[2] ?? "80"}`,
    P = o.startsWith("/") ? o : `/${o}`,
    _ = e.headerLines.filter((R) => {
      let O = R.slice(0, R.indexOf(":")).trim().toLowerCase();
      return !O.startsWith("proxy-") && O !== "connection" && O !== "keep-alive";
    });
  if (Z(_, "host") === void 0) _.push(`Host: ${i}`);
  return {
    target: x,
    head: z(
      `${l} ${P} ${u}\r
` +
        _.map(
          (R) =>
            R +
            `\r
`,
        ).join("") +
        `Connection: close\r
\r
`,
    ),
  };
}
class K extends Error {
  constructor() {
    super("client closed before the upstream connection was ready");
    this.name = "ClientGoneError";
  }
}
function we(e, n) {
  let i = !1,
    o = n.length > 0 ? [n] : [],
    l = n.length,
    u = (x) => {
      if ((o.push(x), (l += x.length), l > je)) e.pause();
    },
    f = () => {
      i = !0;
    };
  return (
    e.on("data", u),
    e.once("end", f),
    e.once("close", f),
    e.resume(),
    {
      gone: () => i || e.destroyed,
      release: () => {
        e.removeListener("data", u);
        let x = o.length === 1 ? L(o, 0) : Buffer.concat(o);
        return ((o = []), (l = 0), x);
      },
    }
  );
}
async function fe(e) {
  let n = new URL(e.upstreamProxyUrl),
    i = n.protocol === "https:";
  if (n.protocol !== "http:" && !i)
    throw Error("the upstream proxy URL must be http:// or https://");
  let o = n.hostname.replace(/^\[(.*)\]$/, "$1"),
    l = n.port ? Number(n.port) : i ? 443 : 80,
    u = e.logLabel ?? "runner:egress-proxy";
  if (n.username || n.password)
    e.onStatus(
      `[${u}] note: the upstream proxy URL carries user:password credentials; they are replaced by the minted Proxy-Authorization value on every request to the upstream proxy`,
    );
  let f = ke(24).toString("base64url"),
    x = Buffer.from("Basic " + Buffer.from(`runner:${f}`).toString("base64")),
    P = (r) => {
      let a = Z(r, "proxy-authorization");
      if (a === void 0) return !1;
      let g = Buffer.from(a);
      return g.length === x.length && De(g, x);
    },
    _ = (r) => e.onDebug?.(`[${u}] ${r}`),
    R = (r) => e.onStatus(`[${u}] ${r}`),
    O = new Set(),
    Y = (r) => {
      O.add(r), r.on("error", (a) => _(`socket: ${d(a)}`)), r.once("close", () => O.delete(r));
    },
    N = () => {
      e.onUpstreamFailure?.().catch((r) => _(`reload after a failed upstream connection: ${d(r)}`));
    },
    D = () =>
      new Promise((r, a) => {
        let g = i
          ? Ye({
              host: o,
              port: l,
              servername: tn(o) ? void 0 : o,
              ...(typeof e.upstreamTls === "function" ? e.upstreamTls() : e.upstreamTls),
            })
          : Be({ host: o, port: l });
        Y(g);
        let T = i ? "secureConnect" : "connect",
          v = (p) => {},
          h = setTimeout(
            (p) => p(Error("timed out connecting to the upstream proxy")),
            Fe,
            (p) => v(p),
          ),
          S = () => v(null),
          C = (p) => v(p),
          k = () => v(Error("upstream proxy closed the connection during connect"));
        (v = (p) => {
          if (
            (clearTimeout(h),
            g.removeListener(T, S),
            g.removeListener("error", C),
            g.removeListener("close", k),
            p)
          )
            g.destroy(), N(), a(p);
          else r(g);
        }),
          g.once(T, S),
          g.once("error", C),
          g.once("close", k);
      }),
    G = (r, a) => {
      r.pipe(a), a.pipe(r);
      let g = () => {
        r.destroy(), a.destroy();
      };
      r.on("error", g),
        a.on("error", g),
        r.on("close", () => w(a, "")),
        a.on("close", () => w(r, "")),
        r.resume(),
        a.resume();
    },
    V = async (r, a, g, T) => {
      let v = await e.minter.mint(g);
      if (T()) throw new K();
      let h = await D();
      if (T()) throw (h.destroy(), new K());
      try {
        h.write(
          Buffer.concat([
            z(`CONNECT ${r} HTTP/1.1\r
Host: ${r}\r
`),
            Buffer.from(`Proxy-Authorization: ${v}\r
`),
            z(
              a
                .map(
                  (C) =>
                    C +
                    `\r
`,
                )
                .join("") +
                `\r
`,
            ),
          ]),
        );
        let S = await ee(h, ue, ae);
        if (T()) throw new K();
        return { up: h, head: S, value: v };
      } catch (S) {
        if ((h.destroy(), !(S instanceof K))) N();
        throw S;
      }
    },
    j = (r) => {
      let a = r.startLine.match(/^HTTP\/1\.[01]\s+(\d{3})(?=\s|$)/);
      return a ? Number(a[1]) : 0;
    },
    ge = (r, a, g) => {
      if (a instanceof K || r.destroyed) {
        r.destroy();
        return;
      }
      let T = a instanceof B ? a.message : `upstream proxy connection failed: ${lm(d(a))}`;
      R(`${T} (${X(g)} answered 502)`),
        w(
          r,
          I(
            502,
            "Bad Gateway",
            a instanceof B
              ? `proxy authorization could not be obtained (see the runner log)
`
              : `upstream proxy connection failed (see the runner log)
`,
          ),
        );
    },
    Ne = (r, a, g, T) => {
      a.destroy(),
        R(
          `upstream proxy rejected the minted Proxy-Authorization for ${X(g)} (${X(T)}); answering the client 502`,
        ),
        w(
          r,
          I(
            502,
            "Bad Gateway",
            `upstream proxy rejected the runner-minted Proxy-Authorization (407); see the runner log
`,
          ),
        );
    },
    oe = (r, a, g, T) => {
      a.destroy(),
        R(
          `upstream response to ${X(g)} (status ${T}) reflected the minted Proxy-Authorization in its head; withheld, answering the client 502`,
        ),
        w(
          r,
          I(
            502,
            "Bad Gateway",
            `upstream proxy response withheld: its head reflected the runner-minted Proxy-Authorization (see the runner log)
`,
          ),
        );
    },
    ye = async (r, a, g, T, v) => {
      let h = Re(g.headerLines, ["user-agent"]),
        S = () => T.gone();
      try {
        let C = await V(a, h, void 0, S),
          k = j(C.head);
        if (k === 407) {
          let H = Ke(Z(C.head.headerLines, "proxy-authenticate"));
          C.up.destroy(),
            _(`upstream answered 407 for CONNECT ${a}; re-minting once`),
            (C = await V(a, h, { challenge: H }, S)),
            (k = j(C.head));
        }
        let { up: p, head: U, value: ie } = C;
        if (k !== 200 && de(U, ie)) {
          oe(r, p, `CONNECT ${a}`, k);
          return;
        }
        if (k === 407) {
          Ne(r, p, `CONNECT ${a}`, U.startLine);
          return;
        }
        if (k < 100) {
          p.destroy(),
            R(
              `upstream proxy sent an unparseable reply to CONNECT ${X(a)}; answering the client 502`,
            ),
            w(
              r,
              I(
                502,
                "Bad Gateway",
                `unparseable reply from upstream proxy
`,
              ),
            );
          return;
        }
        if (k === 200) {
          if ((_(`tunnel established: CONNECT ${a}`), v === void 0))
            r.write(`HTTP/1.1 200 Connection Established\r
\r
`);
          if (U.rest.length > 0) r.write(U.rest);
          if (v !== void 0) {
            p.write(v.head);
            let Ee = Te(r, p, v.bodyLength, T.release(), () =>
              _(
                "client sent bytes past its declared Content-Length on a plain HTTP request; not forwarded",
              ),
            );
            p.pipe(r),
              p.once("close", () => {
                Ee(), w(r, "");
              }),
              r.once("close", () => {
                Ee(), p.destroy();
              });
            return;
          }
          let H = T.release();
          if (H.length > 0) p.write(H);
          G(r, p);
          return;
        }
        p.destroy(), R(`upstream proxy refused CONNECT ${X(a)}: ${X(U.startLine)}`);
        let M = J(U.headerLines, [
          "connection",
          "proxy-connection",
          "keep-alive",
          "transfer-encoding",
          "content-length",
          ...Q,
        ]);
        w(
          r,
          z(
            U.startLine +
              `\r
` +
              M.map(
                (H) =>
                  H +
                  `\r
`,
              ).join("") +
              `Content-Length: 0\r
Connection: close\r
\r
`,
          ),
        );
      } catch (C) {
        ge(r, C, `CONNECT ${a}`);
      }
    },
    Ue = async (r, a, g) => {
      let T = J(a.headerLines, [
          "proxy-authorization",
          "proxy-connection",
          "connection",
          "keep-alive",
          "upgrade",
          "te",
          "trailer",
          "max-forwards",
        ]),
        v = Number(Z(a.headerLines, "content-length") ?? "0"),
        h,
        S = () => {},
        C = () => {
          S(), h?.destroy(), r.destroy();
        };
      try {
        {
          let k = await e.minter.mint();
          if (g.gone()) {
            C();
            return;
          }
          if (((h = await D()), g.gone())) {
            C();
            return;
          }
          if (
            (h.write(
              Buffer.concat([
                z(
                  a.startLine +
                    `\r
` +
                    T.map(
                      (H) =>
                        H +
                        `\r
`,
                    ).join(""),
                ),
                Buffer.from(`Proxy-Authorization: ${k}\r
`),
                z(`Connection: close\r
\r
`),
              ]),
            ),
            v > 0)
          )
            S = Te(r, h, v, g.release(), () =>
              _(
                "client sent bytes past its declared Content-Length on a plain HTTP request; not forwarded",
              ),
            );
          let p = await ee(h, ue, ae),
            U = j(p),
            ie = 0;
          while (U >= 100 && U < 200 && U !== 101) {
            if (g.gone()) {
              C();
              return;
            }
            if (de(p, k)) {
              S(), oe(r, h, "a plain HTTP request", U);
              return;
            }
            if (++ie > xe) {
              h.destroy(),
                S(),
                R(
                  `upstream sent more than ${xe} interim responses to a plain HTTP request; answering the client 502`,
                ),
                w(
                  r,
                  I(
                    502,
                    "Bad Gateway",
                    `too many interim responses from upstream
`,
                  ),
                );
              return;
            }
            r.write(
              z(
                p.startLine +
                  `\r
` +
                  J(p.headerLines, Q)
                    .map(
                      (H) =>
                        H +
                        `\r
`,
                    )
                    .join("") +
                  `\r
`,
              ),
            ),
              (p = await ee(h, ue, ae, p.rest)),
              (U = j(p));
          }
          if (g.gone()) {
            C();
            return;
          }
          if (de(p, k)) {
            S(), oe(r, h, "a plain HTTP request", U);
            return;
          }
          if (U === 407) {
            S(),
              h.destroy(),
              R(
                `upstream answered 407 to a plain HTTP request (${X(p.startLine)}); it may have come from the destination site rather than the proxy, and re-mint is only attempted for CONNECT tunnels; answering the client 502`,
              ),
              w(
                r,
                I(
                  502,
                  "Bad Gateway",
                  `upstream answered 407 (Proxy Authentication Required) to a plain HTTP request; it may have come from the destination site rather than the proxy; see the runner log
`,
                ),
              );
            return;
          }
          if (U < 100) {
            h.destroy(),
              S(),
              R(
                "upstream proxy sent an unparseable reply to a plain HTTP request; answering the client 502",
              ),
              w(
                r,
                I(
                  502,
                  "Bad Gateway",
                  `unparseable reply from upstream proxy
`,
                ),
              );
            return;
          }
          if (U >= 400) {
            h.destroy(),
              S(),
              R(
                `upstream answered ${X(p.startLine)} to a plain HTTP request; error body withheld from the client`,
              ),
              w(
                r,
                z(
                  p.startLine +
                    `\r
` +
                    J(p.headerLines, [
                      "connection",
                      "proxy-connection",
                      "keep-alive",
                      "transfer-encoding",
                      "content-length",
                      ...Q,
                    ])
                      .map(
                        (H) =>
                          H +
                          `\r
`,
                      )
                      .join("") +
                    `Content-Length: 0\r
Connection: close\r
\r
`,
                ),
              );
            return;
          }
          if (
            (r.write(
              z(
                p.startLine +
                  `\r
` +
                  J(p.headerLines, ["connection", "proxy-connection", "keep-alive", ...Q])
                    .map(
                      (H) =>
                        H +
                        `\r
`,
                    )
                    .join("") +
                  `Connection: close\r
\r
`,
              ),
            ),
            p.rest.length > 0)
          )
            r.write(p.rest);
          let M = h;
          M.pipe(r),
            M.on("error", () => r.destroy()),
            r.on("error", () => M.destroy()),
            M.on("close", () => w(r, "")),
            r.on("close", () => M.destroy()),
            M.resume(),
            r.resume();
        }
      } catch (k) {
        S(), h?.destroy(), ge(r, k, "plain HTTP request");
      }
    },
    se = 0,
    be = e.maxPendingClients ?? Ve,
    q = Ie({ pauseOnConnect: !0 }, (r) => {
      if ((Y(r), r.on("error", () => r.destroy()), se >= be)) {
        _("too many connections still sending a request head; refusing one"), r.destroy();
        return;
      }
      se++,
        (async () => {
          let a;
          try {
            a = await ee(r, qe, Me);
          } catch (h) {
            if ((_(`client: ${d(h)}`), !r.destroyed && r.writable && r.bytesRead > 0))
              w(
                r,
                I(
                  400,
                  "Bad Request",
                  `malformed proxy request
`,
                ),
              );
            else r.destroy();
            return;
          } finally {
            se--;
          }
          if (te.test(a.startLine) || a.headerLines.some((h) => te.test(h) || !Ze.test(h))) {
            w(
              r,
              I(
                400,
                "Bad Request",
                `malformed header line
`,
              ),
            );
            return;
          }
          let g = a.startLine.match(/^CONNECT\s+(\S+)\s+HTTP\/1\.[01]$/i),
            T = !g && /^[A-Z]+\s+http:\/\/\S+\s+HTTP\/1\.[01]$/i.test(a.startLine);
          if (!g && !T) {
            w(
              r,
              I(
                400,
                "Bad Request",
                `this is a forward proxy: expected CONNECT host:port or an absolute-form http:// request
`,
              ),
            );
            return;
          }
          if (!P(a.headerLines)) {
            _(
              `client ${g ? "CONNECT" : "request"} without valid loopback credentials \u2192 407 challenge`,
            ),
              w(r, en());
            return;
          }
          if (T && /^TRACE\s/i.test(a.startLine)) {
            w(
              r,
              I(
                405,
                "Method Not Allowed",
                `TRACE is not forwarded by this proxy
`,
              ),
            );
            return;
          }
          if (T) {
            let h = Re(a.headerLines, ["content-length"]);
            if (Z(a.headerLines, "transfer-encoding") !== void 0) {
              w(
                r,
                I(
                  501,
                  "Not Implemented",
                  `request bodies with Transfer-Encoding are not forwarded by this proxy; send a Content-Length
`,
                ),
              );
              return;
            }
            if (
              h.length > 1 ||
              (h.length === 1 && !/^content-length:[ \t]*\d{1,15}[ \t]*$/i.test(L(h, 0)))
            ) {
              w(
                r,
                I(
                  400,
                  "Bad Request",
                  `a forwarded request may carry at most one numeric Content-Length
`,
                ),
              );
              return;
            }
          }
          if (T && e.connectOnly) {
            let h = nn(a);
            if (h === void 0) {
              w(
                r,
                I(
                  400,
                  "Bad Request",
                  `expected an absolute-form http://host[:port]/path request with no user info
`,
                ),
              );
              return;
            }
            await ye(r, h.target, a, we(r, a.rest), {
              head: h.head,
              bodyLength: Number(Z(a.headerLines, "content-length") ?? "0"),
            });
            return;
          }
          let v = we(r, a.rest);
          if (g) await ye(r, L(g, 1), a, v);
          else await Ue(r, a, v);
        })().catch((a) => {
          R(`internal error handling a proxied connection: ${lm(d(a))}`), r.destroy();
        });
    });
  if (
    (await new Promise((r, a) => {
      q.once("error", a),
        q.listen({ host: "127.0.0.1", port: 0 }, () => {
          q.removeListener("error", a), r();
        });
    }),
    q.on("error", (r) => R(`listener error: ${d(r)}`)),
    e.unrefListener)
  )
    q.unref();
  let _e = q.address().port;
  return {
    url: `http://runner:${f}@127.0.0.1:${_e}`,
    port: _e,
    openConnections: () => O.size,
    close: () =>
      new Promise((r) => {
        for (let a of O) a.destroy();
        q.close(() => r());
      }),
  };
}
function tn(e) {
  return /^[\d.]+$/.test(e) || e.includes(":");
}
class Se {
  active;
  handle;
}
var rn = new W(() => new Se());
function re() {
  return rn.of(F().host);
}
function XRi() {
  return re().active;
}
function on(e, n) {
  let i = le.map((u) => [u, n[u]]),
    o = {},
    l = [];
  for (let [u, f] of i) {
    if (f !== void 0) o[u] = f;
    if (f) (n[u] = e), l.push(u);
  }
  return { url: e, rewritten: l, original: o };
}
function sn(e = process.env) {
  let n = re().active;
  if (!n) return { ...e };
  let i = { ...e };
  for (let o of le) if (o in n.original) i[o] = n.original[o];
  return i;
}
function JRi(e = process.env) {
  let n = re().active;
  if (!n) return {};
  let i = {
    [Hko]: void 0,
    [Nko]: void 0,
    NO_PROXY: e.NO_PROXY,
    no_proxy: e.no_proxy,
    CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER: void 0,
    ALL_PROXY: void 0,
    all_proxy: void 0,
  };
  for (let o of le) i[o] = n.rewritten.includes(o) ? n.url : void 0;
  return i;
}
function an(e, n = process.env) {
  if (
    (e.command !== void 0 && e.command.trim() === "") ||
    (e.file !== void 0 && e.file.trim() === "")
  )
    throw Error("--proxy-authorization-command / --proxy-authorization-file must not be empty");
  let i = (e.command ?? n[Hko])?.trim(),
    o = (e.file ?? n[Nko])?.trim(),
    l = o ? He(o) : o,
    u = i !== void 0 && i !== "",
    f = l !== void 0 && l !== "";
  if (u && f)
    throw Error(
      "set only one of --proxy-authorization-command (SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_COMMAND) and --proxy-authorization-file (SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_FILE)",
    );
  if (u) return { kind: "command", command: i };
  if (f) return { kind: "file", path: l };
  return;
}
function bll(e, n = process.env) {
  let i = an(e, n);
  if (!i) return;
  let o = Nv(n),
    l = o ? YL(o) : void 0;
  if (!o || !l)
    throw Error(
      "--proxy-authorization-command / --proxy-authorization-file require HTTPS_PROXY (or HTTP_PROXY) to be set to the upstream proxy URL that the Proxy-Authorization value is for (ALL_PROXY alone is not consulted)",
    );
  if (l.protocol !== "http:" && l.protocol !== "https:")
    throw Error(
      "--proxy-authorization-command / --proxy-authorization-file support http:// and https:// upstream proxies only (check the scheme of HTTPS_PROXY / HTTP_PROXY)",
    );
  return { source: i, upstreamProxyUrl: o };
}
async function kll(e, n) {
  let i = re(),
    o = w$e(JT()),
    l = Je({
      source: e.source,
      upstreamProxyUrl: e.upstreamProxyUrl,
      commandEnv: () => ({
        ...sn(),
        SELF_HOSTED_RUNNER_POOL_SECRET: void 0,
        SELF_HOSTED_RUNNER_ENVIRONMENT_SECRET: void 0,
      }),
    }),
    u = await fe({
      upstreamProxyUrl: e.upstreamProxyUrl,
      minter: l,
      upstreamTls: o,
      onStatus: n.onStatus,
      onDebug: n.onDebug,
    }),
    f = on(u.url, process.env);
  if (((i.active = f), new Set(f.rewritten.map((P) => f.original[P])).size > 1))
    n.onStatus(
      `[runner:egress-proxy] note: ${f.rewritten.join("/")} named different proxies; all of them now go through the listener to ${lm(e.upstreamProxyUrl)} (the one this runner resolves for its own traffic)`,
    );
  if ((Fv(), process.env.CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER))
    n.onStatus(
      "[runner:egress-proxy] note: CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER is set on the runner; it is cleared for sessions while --proxy-authorization-* is active (the runner now mints Proxy-Authorization for all proxied traffic, and a session-side proxyAuthHelper header would be refused by the loopback listener)",
    );
  return (
    n.onStatus(
      `[runner:egress-proxy] enabled: minting Proxy-Authorization from the configured ${e.source.kind} for every CONNECT to the upstream proxy ${lm(e.upstreamProxyUrl)}; this runner and its sessions now use the loopback listener 127.0.0.1:${u.port} (rewrote ${f.rewritten.join(", ")})`,
    ),
    (i.handle = {
      ...u,
      close: async () => {
        await u.close(), (i.active = void 0), (i.handle = void 0);
      },
    }),
    i.handle
  );
}
function vll(e, n = process.env) {
  let i =
    e.find((o) => o === "--proxy-authorization-command" || o === "--proxy-authorization-file") ??
    [Hko, Nko].find((o) => n[o]?.trim());
  if (i !== void 0)
    throw new A(
      `${i} is not yet supported with the orchestrator subcommand (only worker runners mint Proxy-Authorization for their egress proxy today). Unset it for the orchestrator process; the runners it spawns can still use it.`,
      "proxy-authorization knob given to the orchestrator subcommand",
    );
}
var EGn = "agent_proxy_standalone",
  Fko = [
    "localhost",
    "127.0.0.1",
    "::1",
    "127.0.0.0/8",
    "0.0.0.0/8",
    "::",
    "host.docker.internal",
  ].join(",");
class ve {
  forwarder = void 0;
}
var un = new W(() => new ve());
function me() {
  return un.of(F().host);
}
function Smr() {
  return me().forwarder !== void 0;
}
function QRi() {
  return me().forwarder?.url;
}
async function LWd() {
  if (s.CCR_AGENT_PROXY_RELAY_MODE !== EGn) return { kind: "off" };
  let e = s.SELF_HOSTED_RUNNER_AGENT_PROXY_URL;
  if (
    (s.unset("CCR_AGENT_PROXY_RELAY_MODE"),
    s.unset("SELF_HOSTED_RUNNER_AGENT_PROXY_URL"),
    s.unset("CCR_AGENT_PROXY_ENABLED"),
    s.unset("AGENT_PROXY_URL"),
    s.unset("AGENT_PROXY_AUTH_TOKEN"),
    s.unset("CCR_AGENT_PROXY_CA_CERT_B64"),
    s.CLAUDE_CODE_ENVIRONMENT_KIND !== "byoc")
  )
    return (
      m("agent_proxy_standalone", "not_byoc"),
      {
        kind: "failed",
        cause: "environment",
        message:
          "This session was asked to send its traffic through your self-hosted agent proxy, which only a self-hosted runner's session can do. Claude Code does not start rather than connect directly.",
      }
    );
  let n = bmr(e);
  if (!n.ok)
    return (
      m("agent_proxy_standalone", `url_${n.code}`),
      { kind: "failed", cause: "url", message: n.message }
    );
  let i = await hn(),
    o = i?.sessionId;
  if (!i || !o || o.includes(":"))
    return (
      m("agent_proxy_standalone", "no_session_id"),
      { kind: "failed", cause: "session", message: `${Le}: this session has no usable session id.` }
    );
  if (!i.token())
    return (
      m("agent_proxy_standalone", "no_token"),
      { kind: "failed", cause: "session", message: `${Le}: this session has no session token.` }
    );
  await Oe();
  let l;
  try {
    l = await S_s({
      proxyUrl: n.url.href,
      sessionId: o,
      token: i.token,
      onStatus: (u) => t(u, { level: "warn" }),
      onDebug: (u) => t(u),
    });
  } catch (u) {
    let f = b(u);
    return (
      m("agent_proxy_standalone", "listener_failed"),
      t(`[agent-proxy-standalone] forwarder failed to start: ${d(u)}`, { level: "error" }),
      {
        kind: "failed",
        cause: "listener",
        message: `Claude Code could not start its local forwarder to the proxy named by SELF_HOSTED_RUNNER_AGENT_PROXY_URL${f ? ` (${f})` : ""}, and does not start without it. Start a new session; if this keeps happening, check that the runner container allows listening on 127.0.0.1.`,
      }
    );
  }
  (me().forwarder = l), fda({ port: l.port, upstream: n.url });
  for (let u of k_s) s.set(u, l.url);
  s.set("NO_PROXY", Fko), s.set("no_proxy", Fko);
  for (let [u, f] of Object.entries(Goi(process.env)))
    if (u !== "CLOUDSDK_PROXY_PASSWORD") process.env[u] = f;
  return (
    s.set("CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER", !1),
    t(
      `[agent-proxy-standalone] routing through ${n.url.protocol}//${n.url.host} via 127.0.0.1:${l.port}`,
    ),
    c("agent_proxy_standalone"),
    { kind: "on", port: l.port }
  );
}
function S_s(e) {
  let n = Ae(),
    i = JT(),
    o = pe(he),
    l = mH(),
    u;
  return fe({
    upstreamProxyUrl: e.proxyUrl,
    minter: {
      async mint() {
        let f = e.token();
        if (!f) throw new B("the session token is not available");
        return `Basic ${Buffer.from(`${e.sessionId}:${f}`).toString("base64")}`;
      },
    },
    upstreamTls: () => {
      let f = Ae() === n ? JT() : i,
        x = pe(he) === o ? mH() : l;
      return {
        ...(x && { cert: x.cert, key: x.key, passphrase: x.passphrase }),
        ...(f && { ca: f }),
        rejectUnauthorized: !0,
      };
    },
    onUpstreamFailure: () => (
      (u ??= $ko().finally(() => {
        u = void 0;
      })),
      u
    ),
    logLabel: "agent-proxy-standalone",
    unrefListener: !0,
    connectOnly: !0,
    onStatus: e.onStatus,
    onDebug: e.onDebug,
  });
}
function dn(e) {
  return e?.trim() === EGn;
}
var w_s = "--agent-proxy-url / SELF_HOSTED_RUNNER_AGENT_PROXY_URL";
function wmr(e, n) {
  return dn(e) || n !== void 0;
}
var cn = ["CCR_AGENT_PROXY_ENABLED", "CCR_EGRESS_GATEWAY_ENABLED", "CCR_UPSTREAM_PROXY_ENABLED"];
function ln(e) {
  if (e === void 0) return "no_server_config";
  let n = e.CCR_AGENT_PROXY_RELAY_MODE?.trim();
  if (n === "selective" || n === "all") return "hosted_relay";
  if (n && n !== "off" && n !== EGn) return "unknown_relay_mode";
  if (
    cn.some((o) => {
      let l = e[o]?.trim();
      return !!l && !ui(l);
    })
  )
    return "hosted_relay";
  return;
}
function b_s(e) {
  let n = e.runnerProxyUrl !== void 0;
  if (!wmr(e.serverEnv?.CCR_AGENT_PROXY_RELAY_MODE, e.runnerProxyUrl)) return;
  let i = n ? ln(e.serverEnv) : void 0;
  if (i !== void 0) {
    m("agent_proxy_standalone", i);
    let o =
      i === "hosted_relay"
        ? "This environment sends sessions through Anthropic's relay"
        : i === "unknown_relay_mode"
          ? "This environment names a relay mode this runner does not recognize"
          : "The server sent no session config to check the relay mode against";
    return new A(
      `Session ${e.sessionId}: ${o}, so a runner started with ${e.runnerProxySetting} can't run it. Remove ${e.runnerProxySetting} from this runner, or change the environment's relay mode`,
      "runner started with an agent proxy URL refuses a session on the hosted relay, with an unknown relay mode, or without a config",
    );
  }
  switch (e.governedGit) {
    case "off":
      break;
    case "legacy":
      return (
        m("agent_proxy_standalone", "governed_git"),
        new A(
          n
            ? `Session ${e.sessionId} uses Anthropic-managed git (governed git), which this runner refuses: it routes every session through the proxy that ${e.runnerProxySetting} names, and only the self-hosted runner can send governed git through that proxy. Run this pool's Anthropic-managed git sessions on a self-hosted runner, or on a runner started without a proxy URL`
            : `Session ${e.sessionId} asks for Anthropic-managed git (governed git) and for routing through your self-hosted agent proxy, which this runner cannot combine: only the self-hosted runner can send governed git through that proxy. Run this pool's sessions on a self-hosted runner, or turn off one of the two for the pool`,
          "session pairs governed git with the agent_proxy_standalone relay mode on a runner that cannot route it",
        )
      );
    case "on": {
      if (e.gitConfigArmed !== !0)
        return (
          m("agent_proxy_standalone", "governed_git_no_git_config"),
          new A(
            `Session ${e.sessionId} uses Anthropic-managed git (governed git) through your self-hosted agent proxy without its git setup, which this runner refuses: without it, git would not trust the proxy's route to GitHub`,
            "runner refuses a governed-git block without its git config arm in the agent_proxy_standalone relay mode",
          )
        );
      if (E() === "windows")
        return (
          m("agent_proxy_standalone", "governed_git_windows"),
          new A(
            `Session ${e.sessionId} uses Anthropic-managed git (governed git) through your self-hosted agent proxy, which this runner refuses on Windows: the session's git config would hold the credential for the proxy's local forwarder, and Windows does not keep that file private to the runner's user. Run this pool's Anthropic-managed git sessions on a Linux or macOS runner`,
            "runner refuses governed git in the agent_proxy_standalone relay mode on Windows",
          )
        );
      break;
    }
    default:
      e.governedGit;
  }
  if (e.egressListener)
    return (
      m("agent_proxy_standalone", "runner_egress_listener"),
      new A(
        n
          ? `Session ${e.sessionId} routes through the proxy that ${e.runnerProxySetting} names, which this runner cannot combine with its --proxy-authorization-command / --proxy-authorization-file egress listener: the session would reach that proxy without the listener. Start this runner with only one of ${e.runnerProxySetting} and --proxy-authorization-command / --proxy-authorization-file`
          : `Session ${e.sessionId} routes through your self-hosted agent proxy, as the pool's relay mode asks, which this runner cannot combine with its --proxy-authorization-command / --proxy-authorization-file egress listener: the session would reach that proxy without the listener. Run this pool's sessions on a runner started with ${e.runnerProxySetting} and without --proxy-authorization-command / --proxy-authorization-file, or change the pool's relay mode`,
        "session uses the agent_proxy_standalone relay mode on a runner with a --proxy-authorization-* egress listener",
      )
    );
  return;
}
function ZRi(e, n) {
  return n !== void 0 ? EGn : e?.trim();
}
function gVt(e, n) {
  if (e === void 0) return;
  let i = bmr(e, {
    name: n,
    failureSuffix: `Set ${n} to your proxy's https:// URL (for example https://proxy.internal:3128) and restart the runner.`,
  });
  if (!i.ok) throw new A(i.message, "runner agent proxy URL is unusable");
  return i.url;
}
function exi(e) {
  return {
    AGENT_PROXY_URL: void 0,
    AGENT_PROXY_AUTH_TOKEN: void 0,
    CCR_AGENT_PROXY_CA_CERT_B64: void 0,
    CCR_AGENT_PROXY_ENABLED: void 0,
    ...Object.fromEntries(fn.map((n) => [n, e[n]])),
  };
}
var Ce = [
    "NODE_EXTRA_CA_CERTS",
    "CLAUDE_CODE_CERT_STORE",
    "CLAUDE_CODE_DISABLE_LOOPED_CROSS_CERT_DROP",
    "CLAUDE_CODE_DISABLE_SELF_NAMED_CERT_DROP",
    "SSL_CERT_FILE",
    "SSL_CERT_DIR",
  ],
  he = ["CLAUDE_CODE_CLIENT_CERT", "CLAUDE_CODE_CLIENT_KEY", "CLAUDE_CODE_CLIENT_KEY_PASSPHRASE"],
  fn = [...Ce, ...he];
async function hn() {
  if (sd()) {
    let [{ heldLines: e, peekSessionTunnelInput: n }, { parseSessionTunnelEnvelope: i }] =
        await Promise.all([
          import("/$bunfs/root/chunk-vtdc7077.js"),
          import("/$bunfs/root/chunk-1fr9kj93.js"),
        ]),
      o = i(n());
    if (o === void 0) return;
    let l = o.session_token;
    return { sessionId: o.session_id, token: () => nr(e).renewedToken ?? l };
  }
  return { sessionId: s.CLAUDE_CODE_REMOTE_SESSION_ID, token: Df };
}
function pe(e) {
  return y(e.map((n) => s[n]));
}
function Ae() {
  return `${pe(Ce)}${Boolean(s.CLAUDE_CODE_CLIENT_CERT)}`;
}
async function Oe() {
  let [e, n] = await Promise.all([nIe(), Lue()]);
  return e || n.changed;
}
async function $ko() {
  if (await Oe()) Fv();
}
var k_s = ["HTTPS_PROXY", "https_proxy", "HTTP_PROXY", "http_proxy", "ALL_PROXY", "all_proxy"],
  Le =
    "Claude Code cannot authenticate to the proxy named by SELF_HOSTED_RUNNER_AGENT_PROXY_URL, and does not start without it",
  pn =
    "Start the runner with --agent-proxy-url set to your proxy's https:// URL (for example https://proxy.internal:3128), or set SELF_HOSTED_RUNNER_AGENT_PROXY_URL in its environment, and start a new session. Claude Code does not start without it rather than connect directly.";
function bmr(e, n = { name: "SELF_HOSTED_RUNNER_AGENT_PROXY_URL", failureSuffix: pn }) {
  let { name: i, failureSuffix: o } = n,
    l = e?.trim();
  if (!l)
    return {
      ok: !1,
      code: "missing",
      message: `This session's runner pool sends its traffic through your own proxy, but ${i} is not set. ${o}`,
    };
  let u;
  try {
    u = new URL(l);
  } catch {
    return { ok: !1, code: "unparsable", message: `${i} cannot be parsed as a URL. ${o}` };
  }
  if ((u.protocol !== "http:" && u.protocol !== "https:") || !u.host)
    return { ok: !1, code: "scheme", message: `${i} must be an https:// URL with a host. ${o}` };
  if (u.protocol === "http:")
    return {
      ok: !1,
      code: "plaintext",
      message: `${i} must use https://, also for a proxy on this machine: Claude Code sends this session's credentials to it and checks the proxy's certificate against the CAs the runner container trusts. ${o}`,
    };
  if (u.username || u.password)
    return {
      ok: !1,
      code: "credentials",
      message: `${i} must not include a user name or password, because Claude Code signs in to the proxy with this session's own credentials. ${o}`,
    };
  return { ok: !0, url: u };
}
export {
  Hko,
  Nko,
  XRi,
  JRi,
  bll,
  kll,
  vll,
  EGn,
  Fko,
  Smr,
  QRi,
  LWd,
  S_s,
  w_s,
  wmr,
  b_s,
  ZRi,
  gVt,
  exi,
  $ko,
  k_s,
  bmr,
};
