// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dEe } from "/$bunfs/root/chunk-nygg6d2r.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, Gb } from "/$bunfs/root/chunk-hn14mg5e.js";
import { n1, yW } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { ya, fo, rp, bc, Q3, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rQr } from "/$bunfs/root/chunk-sbae8g7x.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import m from "ws";
var x = '{"type":"KeepAlive"}',
  L = '{"type":"CloseStream"}',
  U = "/api/ws/speech_to_text/voice_stream",
  F = 8000,
  R = { safety: 5000, noData: 1500 };
function C(e, o, d) {
  return typeof e === "number" && Number.isInteger(e) && e >= o && e <= d ? String(e) : "unknown";
}
function z(e) {
  return Zo(e)?.toLowerCase() ?? "unknown";
}
var D = 1500;
async function mFi() {
  if (gt() || Gb()) return "skipped_privacy";
  try {
    let e = await On.get(`${mn().BASE_API_URL}/api/hello`, {
        headers: { "User-Agent": Q3() },
        timeout: D,
        validateStatus: () => !0,
        maxRedirects: 0,
      }),
      o = C(e.status, 100, 599);
    return e.headers["cf-mitigated"] !== void 0 ? `cf_mitigated_${o}` : `http_${o}`;
  } catch (e) {
    return On.isAxiosError(e) && dEe(e.code) ? "timeout" : "fetch_failed";
  }
}
function B() {
  if (s.CLAUDE_CODE_VOICE_FORWARD_INTERIMS_TYPED) return !0;
  return S("tengu_brick_follow", !1);
}
function _Co() {
  if (!ya()) return !1;
  let e = fo();
  return e !== null && e.accessToken !== null;
}
var N = 1024;
function H(e) {
  let o = new Set(),
    d = [],
    u = 0;
  for (let w of e) {
    let p = w
      .replace(/,/g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!p || o.has(p)) continue;
    let E = p.length + (d.length > 0 ? 1 : 0);
    if (u + E > N) break;
    o.add(p), d.push(p), (u += E);
  }
  return d.join(",");
}
function W() {
  return;
}
async function SCo(e, o, d) {
  let u;
  if (ae() && d !== void 0) await bc({ credentials: d }), (u = await rp(d));
  else await bc(), (u = fo());
  if (!u?.accessToken) return (t("[voice_stream] No OAuth token available"), null);
  if (o?.isStillWanted?.() === !1) return null;
  let w = W() ?? mn().BASE_API_URL.replace("https://", "wss://").replace("http://", "ws://"),
    p = B(),
    E = new URLSearchParams({
      encoding: "linear16",
      sample_rate: "16000",
      channels: "1",
      endpointing_ms: "300",
      utterance_end_ms: "1000",
      language: o?.language ?? "en",
      use_conversation_engine: "true",
      ...(p && { forward_interims: "typed" }),
    }),
    y = `${w}${U}?${E.toString()}`;
  t(`[voice_stream] Connecting to ${y}`);
  let k = {
    Authorization: `Bearer ${u.accessToken}`,
    "User-Agent": Q3(),
    "x-app": "cli",
    "anthropic-client-platform": E_(),
  };
  if (o?.keyterms?.length) {
    let r = H(o.keyterms);
    if (r) k["x-config-keyterms"] = r;
  }
  let V = n1(void 0),
    P = { headers: k, proxy: yW(y), tls: V || void 0 };
  rQr(y, m);
  let a = new m(y, P),
    f = null,
    v = !1,
    I = !1,
    T = !1,
    g = !1,
    b = !1,
    _ = null,
    h = null,
    O = {
      send(r) {
        if (a.readyState !== m.OPEN) return;
        if (T) {
          t(`[voice_stream] Dropping audio chunk after CloseStream: ${String(r.length)} bytes`);
          return;
        }
        t(`[voice_stream] Sending audio chunk: ${String(r.length)} bytes`), a.send(Buffer.from(r));
      },
      finalize() {
        if (g || T) return Promise.resolve("ws_already_closed");
        return (
          (g = !0),
          new Promise((r) => {
            let c = setTimeout(() => _?.("safety_timeout"), R.safety),
              n = setTimeout(() => _?.("no_data_timeout"), R.noData);
            if (
              ((h = () => {
                clearTimeout(n), (h = null);
              }),
              (_ = (i) => {
                if ((clearTimeout(c), clearTimeout(n), (_ = null), (h = null), l)) {
                  t(`[voice_stream] Promoting unreported interim before ${i} resolve`);
                  let M = l;
                  (l = ""), e.onTranscript(M, !0);
                }
                t(`[voice_stream] Finalize resolved via ${i}`), r(i);
              }),
              a.readyState === m.CLOSED || a.readyState === m.CLOSING)
            ) {
              _("ws_already_closed");
              return;
            }
            setTimeout(() => {
              if (((T = !0), a.readyState === m.OPEN))
                t("[voice_stream] Sending CloseStream (finalize)"), a.send(L);
            }, 0);
          })
        );
      },
      close() {
        if (((T = !0), f)) clearInterval(f), (f = null);
        if (((v = !1), a.readyState === m.OPEN)) a.close();
      },
      isConnected() {
        return v && a.readyState === m.OPEN;
      },
    };
  a.on("open", () => {
    t("[voice_stream] WebSocket connected"),
      (v = !0),
      (I = !0),
      t("[voice_stream] Sending initial KeepAlive"),
      a.send(x),
      (f = setInterval(
        (r) => {
          if (r.readyState === m.OPEN) t("[voice_stream] Sending periodic KeepAlive"), r.send(x);
        },
        F,
        a,
      )),
      e.onReady(O);
  });
  let l = "";
  function A(r) {
    if (!l) return;
    t(`[voice_stream] Promoting unreported interim to final (${r})`);
    let c = l;
    (l = ""), e.onTranscript(c, !0);
  }
  return (
    a.on("message", (r) => {
      let c = r.toString();
      t(`[voice_stream] Message received (${String(c.length)} chars)`);
      let n;
      try {
        n = te(c);
      } catch {
        return;
      }
      switch (n.type) {
        case "TranscriptInterim":
        case "TranscriptText": {
          let i = n.data;
          if ((t(`[voice_stream] ${n.type} (${String(i?.length ?? 0)} chars)`), T)) h?.();
          if (i) (l = i), e.onTranscript(i, !1);
          break;
        }
        case "TranscriptEndpoint": {
          t(`[voice_stream] TranscriptEndpoint received (${String(l.length)} chars pending)`);
          let i = l;
          if (((l = ""), i)) e.onTranscript(i, !0);
          if (T) _?.("post_closestream_endpoint");
          break;
        }
        case "TranscriptError": {
          let i = n.description ?? n.error_code ?? "unknown transcription error";
          if ((t(`[voice_stream] TranscriptError: ${i}`), A("TranscriptError"), !g)) e.onError(i);
          break;
        }
        case "error": {
          let i = n.message ?? `unstructured error frame (keys: ${Object.keys(n).join(", ")})`;
          if ((t(`[voice_stream] Server error: ${i}`), A("server error"), !g)) e.onError(i);
          break;
        }
        default:
          break;
      }
    }),
    a.on("close", (r, c) => {
      let n = c?.toString() ?? "";
      if ((t(`[voice_stream] WebSocket closed: code=${String(r)} reason="${n}"`), (v = !1), f))
        clearInterval(f), (f = null);
      if ((A("ws close"), _?.("ws_close"), !g && !b && r !== 1000 && r !== 1005))
        e.onError(
          `Connection closed: code ${String(r)}${n ? ` \u2014 ${n}` : ""}`,
          I ? void 0 : { connectFailureCode: `ws_closed_${C(r, 1000, 4999)}` },
        );
      e.onClose();
    }),
    a.on("unexpected-response", (r, c) => {
      let n = c.statusCode ?? 0;
      if (n === 101) {
        t("[voice_stream] unexpected-response fired with 101; ignoring");
        return;
      }
      if (
        (t(
          `[voice_stream] Upgrade rejected: status=${String(n)} cf-mitigated=${String(c.headers["cf-mitigated"])} cf-ray=${String(c.headers["cf-ray"])}`,
        ),
        (b = !0),
        c.resume(),
        r.destroy?.(),
        g)
      )
        return;
      e.onError(`WebSocket upgrade rejected with HTTP ${String(n)}`, {
        fatal: n >= 400 && n < 500,
        connectFailureCode:
          c.headers["cf-mitigated"] !== void 0
            ? `cf_mitigated_${C(n, 100, 599)}`
            : `upgrade_rejected_${C(n, 100, 599)}`,
      });
    }),
    a.on("error", (r) => {
      if (
        (t(`[voice_stream] WebSocket error: ${r.message}`, { level: "error" }), A("ws error"), !g)
      )
        e.onError(
          `Voice stream connection error: ${r.message}`,
          I ? void 0 : { connectFailureCode: `ws_error_${z(r)}` },
        );
    }),
    O
  );
}
export { mFi, _Co, SCo };
