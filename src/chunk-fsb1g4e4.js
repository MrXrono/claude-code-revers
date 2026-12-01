// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-3az1ma9k.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-n2z8bn4h.js";
import "/$bunfs/root/chunk-ttrycs6v.js";
import "/$bunfs/root/chunk-26vejj70.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import "/$bunfs/root/chunk-16659z4r.js";
import "/$bunfs/root/chunk-2an4mg8z.js";
import "/$bunfs/root/chunk-3qwvswtn.js";
import "/$bunfs/root/chunk-hw2hbqqy.js";
import "/$bunfs/root/chunk-wc38jjpd.js";
import "/$bunfs/root/chunk-aaeye8h9.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-804jst39.js";
import "/$bunfs/root/chunk-td9w3nc8.js";
import "/$bunfs/root/chunk-q25ar9dv.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import "/$bunfs/root/chunk-ess5gmzy.js";
import { Vr } from "/$bunfs/root/chunk-9np4rbb7.js";
import "/$bunfs/root/chunk-k7e28v9r.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-0xbq7p7z.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import "/$bunfs/root/chunk-xt4h617p.js";
import { closeSync as ie, fstatSync as j, openSync as G, readSync as le, writeSync as D } from "fs";
var Y =
    "[This Claude apps gateway is in load-test mode. This is a canned reply and your request was not sent to a model. If you did not expect this, tell your gateway administrator.] ",
  H = "load-test",
  ce = 3,
  X = "load test   ",
  ue = 20,
  C = 65536,
  de = 32,
  fe = 1e4,
  Z = { input_tokens: 0, output_tokens: 0 };
function J(t) {
  return Math.max(1, Math.ceil(t / ce));
}
function pe(t) {
  let r = J(t);
  return [
    {
      type: "message_start",
      message: {
        id: "msg_loadtest",
        type: "message",
        role: "assistant",
        model: H,
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: Z,
      },
    },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    ...Array.from({ length: r }, (n, o) => ({
      type: "content_block_delta",
      index: 0,
      delta: { type: "text_delta", text: o === 0 ? Y : X },
    })),
    { type: "content_block_stop", index: 0 },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: { output_tokens: 0 },
    },
    { type: "message_stop" },
  ];
}
function he(t) {
  let r = Buffer.concat(
      [
        [":message-type", "event"],
        [":event-type", "chunk"],
        [":content-type", "application/json"],
      ].map(([o, c]) =>
        Buffer.concat([
          Buffer.from([o.length]),
          Buffer.from(o),
          Buffer.from([7, c.length >> 8, c.length & 255]),
          Buffer.from(c),
        ]),
      ),
    ),
    n = Buffer.alloc(12 + r.length + t.length + 4);
  return (
    n.writeUInt32BE(n.length, 0),
    n.writeUInt32BE(r.length, 4),
    n.writeUInt32BE(Bun.hash.crc32(n.subarray(0, 8)), 8),
    r.copy(n, 12),
    n.set(t, 12 + r.length),
    n.writeUInt32BE(Bun.hash.crc32(n.subarray(0, n.length - 4)), n.length - 4),
    n
  );
}
async function Se(t, r) {
  if ((await r`SELECT 1 FROM spend WHERE cents > 0 LIMIT 1`).length > 0)
    throw Error(
      "load_test_mode is on, but the database at store.postgres_url already holds real spend (a spend row above 0 cents). A load test writes made-up developers into it, so it must not share a database with real developers. Point store.postgres_url at its own empty database.",
    );
  return me(t);
}
function m(t, r, n = `${r}s`) {
  return `${t} ${t === 1 ? r : n}`;
}
function me(t, r = fe) {
  let n = pe(t.reply_tokens),
    o = t.reply_seconds * 1000,
    c = ye(),
    s = n.map((e) => he(Buffer.from(y({ bytes: Buffer.from(y(e)).toString("base64") })))),
    i = n.map((e) =>
      Buffer.from(`event: ${e.type}
data: ${y(e)}

`),
    ),
    p = y({
      id: "msg_loadtest",
      type: "message",
      role: "assistant",
      model: H,
      content: [{ type: "text", text: Y + X.repeat(Math.max(0, J(t.reply_tokens) - 1)) }],
      stop_reason: "end_turn",
      stop_sequence: null,
      usage: Z,
    }),
    S = Buffer.from(p),
    d = new Set(),
    g,
    h = !1,
    E = 0,
    k = 0,
    v = 0,
    T = 0,
    L = new Set(),
    _ = 0,
    M = 0,
    A = 0,
    x = 0,
    U = 0,
    B = 0,
    O = {
      since: 0,
      lastBusyAt: 0,
      arrivals: 0,
      bodies: 0,
      finished: 0,
      hungUp: 0,
      checkFaults: 0,
      writeFaults: 0,
      peakArrivalsPerS: 0,
      peakOpen: 0,
      worstLateMs: 0,
    },
    u = { ...O };
  function R(e) {
    if (h) return;
    if (!g) (E = e), (g = setInterval(se, ue));
    if (u.since === 0) u.since = e;
  }
  function F(e) {
    if (h) return;
    R(performance.now()), _++, (U += e), (B = Math.max(B, e));
  }
  function I() {
    if (!h) M++;
  }
  function ee() {
    if (h) return;
    R(performance.now()), k++;
  }
  function te(e, l) {
    if (h) return;
    v++, (T += e), L.add(l);
  }
  function ne(e) {
    if (h) return;
    if ((R(performance.now()), e === "check")) A++;
    else x++;
  }
  function P(e, l) {
    return `${m(e, "spend check")} failed, ${m(l, "spend write")} failed`;
  }
  function q(e) {
    let l = Math.max(1, (e - E) / 1000),
      f = k + _ + M + A + x + d.size > 0;
    if (f) {
      let w = v > 0 ? T / v / 1000 : 0;
      Vr(
        "info",
        `load test, last ${Math.round(l)} s: ${(k / l).toFixed(1)} requests/s arrived` +
          (v > 0
            ? `, ${(v / l).toFixed(1)}/s with their body read (mean body ${w < 10 ? w.toFixed(1) : Math.round(w)} KB, from ${m(L.size, "developer")})`
            : "") +
          `, ${(_ / l).toFixed(1)} replies/s finished, ${m(d.size, "reply", "replies")} open now, ${m(M, "client")} hung up early, ${P(A, x)}` +
          (_ > 0
            ? `; replies ended ${Math.round(U / _)} ms past reply_seconds on average (worst ${Math.round(B)} ms)`
            : ""),
      ),
        (u.lastBusyAt = e);
    }
    return (
      (u.arrivals += k),
      (u.bodies += v),
      (u.finished += _),
      (u.hungUp += M),
      (u.checkFaults += A),
      (u.writeFaults += x),
      (u.peakArrivalsPerS = Math.max(u.peakArrivalsPerS, k / l)),
      (u.worstLateMs = Math.max(u.worstLateMs, B)),
      (E = e),
      (k = 0),
      (v = 0),
      (T = 0),
      L.clear(),
      (_ = 0),
      (M = 0),
      (A = 0),
      (x = 0),
      (U = 0),
      (B = 0),
      f
    );
  }
  function z() {
    if (h) return;
    let e = u;
    if (e.arrivals + e.finished + e.hungUp + e.checkFaults + e.writeFaults > 0) {
      let l = Math.max(0, e.arrivals - e.bodies);
      Vr(
        "info",
        `load test summary, over ${Math.max(1, Math.round((e.lastBusyAt - e.since) / 1000))} s: ${m(e.arrivals, "request")} arrived${l > 0 ? ` (${l} refused before their body was read)` : ""}, ${m(e.finished, "reply", "replies")} finished, ${m(e.hungUp, "client")} hung up early, ${P(e.checkFaults, e.writeFaults)}. Peaks: ${e.peakArrivalsPerS.toFixed(1)} requests/s in the busiest window, ${m(e.peakOpen, "reply", "replies")} open at once.` +
          (d.size > 0 ? ` ${m(d.size, "reply", "replies")} still open.` : "") +
          (e.finished > 0
            ? ` The worst reply ended ${Math.round(e.worstLateMs)} ms past reply_seconds.`
            : ""),
      );
    }
    u = { ...O };
  }
  function re() {
    if (h) return;
    q(performance.now()), z(), (h = !0), clearInterval(g), (g = void 0);
  }
  function se() {
    let e = performance.now();
    if (d.size === 0) g?.unref?.();
    if (e - E >= r) {
      if (!q(e)) z(), clearInterval(g), (g = void 0);
    }
  }
  function N(e, l, f) {
    let w = { "content-type": l };
    if (o === 0) {
      let b = Buffer.concat(e);
      return (c.receive(b), F(0), new Response(b, { headers: w }));
    }
    let a,
      W = () => {
        if (!d.has(a)) return;
        let b = Math.max(
          a.sent + 1,
          Math.min(e.length, Math.floor(((performance.now() - a.startedAt) / o) * e.length)),
        );
        try {
          while (a.sent < b) {
            let K = e[a.sent++];
            a.ctrl.enqueue(K), c.receive(K);
          }
        } catch {
          if (d.delete(a)) I();
          return;
        }
        if (a.sent === e.length) {
          d.delete(a);
          try {
            a.ctrl.close();
          } catch {}
          F(Math.max(0, performance.now() - a.startedAt - o));
          return;
        }
        let ae = a.startedAt + ((a.sent + 1) * o) / e.length;
        a.timer = setTimeout(W, Math.ceil(Math.max(0, ae - performance.now())));
      },
      oe = new ReadableStream({
        start(b) {
          if (((a = { ctrl: b, frames: e, sent: 0, startedAt: performance.now() }), d.add(a), !h))
            u.peakOpen = Math.max(u.peakOpen, d.size);
          R(a.startedAt),
            g?.ref?.(),
            (a.timer = setTimeout(W, Math.ceil(o / e.length))),
            f?.addEventListener(
              "abort",
              () => {
                if (d.delete(a)) clearTimeout(a.timer), I(), b.error(f.reason);
              },
              { once: !0 },
            );
        },
        cancel() {
          if (d.delete(a)) clearTimeout(a.timer), I();
        },
      });
    return new Response(oe, { headers: w });
  }
  return {
    fetch: async (e, l) => {
      l?.signal?.throwIfAborted(), c.send(l?.body);
      let f = new URL(e instanceof Request ? e.url : String(e)).pathname;
      if (f.endsWith("/count_tokens") || f.includes("count-tokens"))
        return Response.json({ input_tokens: 0 });
      if (f.endsWith("/invoke-with-response-stream"))
        return N(s, "application/vnd.amazon.eventstream", l?.signal);
      let w = f.endsWith("/invoke") || f.endsWith(":rawPredict");
      if (f.endsWith(":streamRawPredict") || (!w && we(l?.body)))
        return N(i, "text/event-stream", l?.signal);
      return (
        c.receive(S), F(0), new Response(p, { headers: { "content-type": "application/json" } })
      );
    },
    arrived: ee,
    bodyRead: te,
    spendFault: ne,
    close: re,
    socketCostSimulated: c.real,
  };
}
function ye() {
  let t = -1,
    r = -1;
  try {
    if (
      ((t = G("/dev/null", "r+")),
      (r = G("/dev/zero", "r")),
      ![j(t), j(r)].every((i) => i.isCharacterDevice()))
    )
      throw Error("not a character device");
  } catch {
    for (let s of [t, r]) if (s >= 0) ie(s);
    return (
      Vr(
        "warn",
        "load_test_mode: this host has no /dev/null or /dev/zero, so CPU per replica will read about a quarter to a third lower than in production. The load test still runs.",
      ),
      { real: !1, send() {}, receive() {} }
    );
  }
  let n = new Uint8Array(C),
    o = !1,
    c = (s, i, p) => {
      if (o) return;
      try {
        D(t, s, i, p), le(r, n, 0, Math.min(p, n.length), null);
      } catch (S) {
        (o = !0),
          Vr(
            "warn",
            `load_test_mode: simulating a connection's kernel work failed (${S instanceof Error ? S.message : String(S)}), so it stops here and CPU per replica will read lower than in production. The load test still runs.`,
          );
      }
    };
  return {
    real: !0,
    send(s) {
      let i =
        typeof s === "string"
          ? Buffer.from(s)
          : s instanceof ArrayBuffer
            ? new Uint8Array(s)
            : ArrayBuffer.isView(s)
              ? new Uint8Array(s.buffer, s.byteOffset, s.byteLength)
              : null;
      if (!i) return;
      for (let p = 0; p < i.length; p += C) c(i, p, Math.min(C, i.length - p));
    },
    receive(s) {
      c(s, 0, s.length);
      for (let i = 0; i < de && !o; i++)
        try {
          D(t, s, 0, 1);
        } catch {
          o = !0;
        }
    },
  };
}
var V = 34,
  ge = 92;
function Q(t, r, n) {
  let o = 0,
    c = !1;
  for (let s = r; s < n; s++) {
    let i = t.charCodeAt(s);
    if (c) {
      if (i === ge) s++;
      else if (i === V) c = !1;
    } else if (i === V) c = !0;
    else if (i === 123 || i === 91) o++;
    else if (i === 125 || i === 93) o--;
  }
  return o;
}
function we(t) {
  let r =
    typeof t === "string"
      ? t
      : ArrayBuffer.isView(t)
        ? Buffer.from(t.buffer, t.byteOffset, t.byteLength).toString("latin1")
        : t instanceof ArrayBuffer
          ? Buffer.from(t).toString("latin1")
          : "";
  for (let n of r.matchAll(/"stream"\s*:\s*true/g)) {
    let o = n.index + n[0].length;
    if (n.index < r.length - o ? Q(r, 0, n.index) === 1 : Q(r, o, r.length) === -1) return !0;
  }
  return !1;
}
export { Se as startLoadTest };
