// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y, te, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { o, T, ce, Mw, x, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Qke, iIn, J4o } from "/$bunfs/root/chunk-npy2k0zt.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
var h = -32603,
  E = f(() =>
    Ne({
      jsonrpc: x("2.0"),
      id: T(),
      method: Mw().optional(),
      params: Mw().optional(),
      result: ce().optional(),
      error: ce().optional(),
    }),
  ),
  v = f(() =>
    pt([
      o()
        .min(1)
        .transform((e) => ({ message: e, code: void 0, data: void 0 })),
      u({
        message: o().min(1),
        code: T()
          .int()
          .optional()
          .catch(void 0),
        data: ce().optional(),
      }),
    ]),
  );
function NCs(e, n) {
  if (n instanceof SyntaxError) throw n;
  let r = E().safeParse(di(e));
  if (!r.success) throw n;
  let { id: s, result: d, error: a } = r.data;
  t(`MCP response ${s} does not fit the MCP message schema`, { level: "error" });
  let i = v().safeParse(a);
  if (i.success && (d === void 0 || d === null)) {
    let { code: c = h, message: p, data: l } = i.data;
    return { jsonrpc: "2.0", id: s, error: { code: c, message: p, data: l } };
  }
  return {
    jsonrpc: "2.0",
    id: s,
    error: {
      code: iIn,
      message:
        "The server's response is not a valid MCP response, so it was not read. The request may have run.",
      data: J4o,
    },
  };
}
var g = 0,
  m = 1;
class Qvr {
  ws;
  parseMessage;
  started = !1;
  opened;
  constructor(e, n) {
    this.ws = e;
    this.parseMessage = n;
    (this.opened = new Promise((s, d) => {
      if (this.ws.readyState === m) s();
      else {
        let a = this.ws,
          i = () => {
            a.removeEventListener("open", i), a.removeEventListener("error", c), s();
          },
          c = (p) => {
            a.removeEventListener("open", i),
              a.removeEventListener("error", c),
              J("error", "mcp_websocket_connect_fail"),
              d(H(it(p, "error") ?? p));
          };
        a.addEventListener("open", i), a.addEventListener("error", c);
      }
    })),
      this.opened.catch(() => {});
    let r = this.ws;
    r.addEventListener("message", this.onBunMessage),
      r.addEventListener("error", this.onBunError),
      r.addEventListener("close", this.onBunClose);
  }
  onclose;
  onerror;
  onmessage;
  closeEvent = void 0;
  onBunMessage = (e) => {
    try {
      let n = typeof e.data === "string" ? e.data : String(e.data);
      if (Buffer.byteLength(n) > Qke) {
        this.handleError(
          new A(
            `MCP server sent a WebSocket message over ${Qke / 1024 / 1024} MiB. Claude Code did not read it and closed the connection.`,
            "mcp websocket message over the cap",
          ),
        ),
          this.close().catch(() => {});
        return;
      }
      let r;
      try {
        r = this.parseMessage(te(n));
      } catch (s) {
        r = NCs(n, s);
      }
      this.onmessage?.(r);
    } catch (n) {
      this.handleError(n);
    }
  };
  onBunError = () => {
    this.handleError(Error("WebSocket error"));
  };
  onBunClose = (e) => {
    (this.closeEvent = { code: e.code, reason: e.reason }), this.handleCloseCleanup();
  };
  handleError(e) {
    J("error", "mcp_websocket_message_fail"), this.onerror?.(H(e));
  }
  handleCloseCleanup() {
    this.onclose?.();
    let e = this.ws;
    e.removeEventListener("message", this.onBunMessage),
      e.removeEventListener("error", this.onBunError),
      e.removeEventListener("close", this.onBunClose);
  }
  async start() {
    if (this.started) throw Error("Start can only be called once per transport.");
    if ((await this.opened, this.ws.readyState !== m))
      throw (
        J("error", "mcp_websocket_start_not_opened"),
        Error("WebSocket is not open. Cannot start transport.")
      );
    this.started = !0;
  }
  async close() {
    if (this.ws.readyState === m || this.ws.readyState === g) this.ws.close();
    this.handleCloseCleanup();
  }
  async send(e) {
    if (this.ws.readyState !== m)
      throw (
        J("error", "mcp_websocket_send_not_opened"),
        Error("WebSocket is not open. Cannot send message.")
      );
    let n = y(e);
    try {
      this.ws.send(n);
    } catch (r) {
      throw (this.handleError(r), r);
    }
  }
}
function Nkl(e) {
  return e instanceof Qvr ? e.closeEvent : void 0;
}
export { NCs, Qvr, Nkl };
