// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie, A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { request as m } from "http";
var R = new Set([204, 205, 304]),
  E = new Set(["POST", "GET", "DELETE"]),
  h = ["content-length", "transfer-encoding", "connection"];
function Hll(e, t, r) {
  return mxi("127.0.0.1", e, t, r);
}
async function Nll(e, t, r, { method: s, headers: n, body: a, signal: d }) {
  let i = s.toUpperCase();
  if (!E.has(i)) throw Error("only POST, GET and DELETE are relayed");
  for (let o of h) n.delete(o);
  if (/[^\u0021-\u00ff]/.test(r)) throw TypeError("Request path contains unescaped characters");
  if (i !== "POST" && n.has("trailer"))
    throw Error("Trailers are invalid with this transfer encoding");
  for (let [o, u] of n)
    if (/[^\t\x20-\x7e\x80-\xff]/.test(u))
      throw new A(
        `Invalid character in header content ["${o}"]`,
        "Invalid character in header content",
      );
  let c =
    i !== "POST" || a === void 0
      ? void 0
      : a.buffer instanceof ArrayBuffer
        ? new Uint8Array(a.buffer, a.byteOffset, a.byteLength)
        : new Uint8Array(a);
  if ((await ei(), d.aborted)) throw w();
  let f = e(
    new Request(`http://127.0.0.1:${t}${r}`, { method: i, headers: n, body: c, signal: d }),
    r,
  );
  try {
    return await gn(f, d, w);
  } catch (o) {
    throw (f.then((u) => (u.ended(), u.response.body?.cancel())).catch(() => {}), o);
  }
}
function Fll(e, t, r) {
  return y("127.0.0.1", e, t, r, !0);
}
function mxi(e, t, r, s) {
  return y(e, t, r, s, !1);
}
function y(e, t, r, { method: s, headers: n, body: a, signal: d }, i) {
  let c = s.toUpperCase();
  if (!i && !E.has(c)) return Promise.reject(Error("only POST, GET and DELETE are relayed"));
  if (c === "CONNECT") return Promise.reject(Error("CONNECT is not relayed"));
  for (let o of h) n.delete(o);
  let f = i || c === "POST" ? a : void 0;
  if (i && f !== void 0) n.set("content-length", String(f.length));
  return new Promise((o, u) => {
    let p = m(
      {
        host: e,
        port: t,
        path: r,
        method: c,
        headers: Object.fromEntries(n),
        signal: d,
        agent: !1,
      },
      (l) => {
        try {
          o(b(l));
        } catch (T) {
          l.destroy(), u(T);
        }
      },
    );
    p.once("error", u), p.once("close", () => u(Error("closed unanswered"))), p.end(f);
  });
}
function b(e) {
  if (e.statusCode === void 0 || e.statusCode < 200) throw Error("no final status");
  let t = new Headers();
  for (let n = 0; n + 1 < e.rawHeaders.length; n += 2)
    t.append(L(e.rawHeaders, n), L(e.rawHeaders, n + 1));
  let r = R.has(e.statusCode ?? 0),
    s = new Response(r ? null : S(e), {
      status: e.statusCode,
      statusText: e.statusMessage,
      headers: t,
    });
  if (r) e.resume();
  return s;
}
function S(e) {
  let t = e[Symbol.asyncIterator]();
  return new ReadableStream({
    async pull(r) {
      let s = await t.next();
      if (s.done) r.close();
      else r.enqueue(s.value);
    },
    async cancel() {
      await t.return?.();
    },
  });
}
function w() {
  return new Ie("The operation was aborted");
}
export { Hll, Nll, Fll, mxi };
