// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-22xnp11n.js";
import { Re, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import "/$bunfs/root/chunk-xjthbgqx.js";
import "/$bunfs/root/chunk-5pjhcf5r.js";
import "/$bunfs/root/chunk-cvwep0y9.js";
import "/$bunfs/root/chunk-dt7n91yb.js";
import "/$bunfs/root/chunk-j1694q4f.js";
import "/$bunfs/root/chunk-tvdv4xj0.js";
import "/$bunfs/root/chunk-m8fd4txa.js";
import "/$bunfs/root/chunk-rvqzspvp.js";
import "/$bunfs/root/chunk-2k2hej3w.js";
import "/$bunfs/root/chunk-8e8ebty4.js";
import "/$bunfs/root/chunk-z5temhpa.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-vqxrx826.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import "/$bunfs/root/chunk-mf6byc4a.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-8a7artq4.js";
import "/$bunfs/root/chunk-53yfcdkr.js";
import "/$bunfs/root/chunk-fpen4vnx.js";
import "/$bunfs/root/chunk-3e8h0aht.js";
import "/$bunfs/root/chunk-wzbbvanm.js";
import "/$bunfs/root/chunk-r992xsad.js";
import "/$bunfs/root/chunk-2zt9v3a9.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import "/$bunfs/root/chunk-d9z23gry.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import "/$bunfs/root/chunk-62pqsh4y.js";
import { RBo, xBo } from "/$bunfs/root/chunk-pctghnyc.js";
import "/$bunfs/root/chunk-1e2y0v42.js";
import "/$bunfs/root/chunk-anqxe50r.js";
import "/$bunfs/root/chunk-j9cpn3ks.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
import {
  appendFile as I,
  chmod as b,
  mkdir as B,
  readdir as k,
  rmdir as E,
  unlink as C,
} from "fs/promises";
import { createServer as N } from "net";
import { hostname as S, platform as d } from "os";
import { join as F } from "path";
var U = "1.0.0",
  P = 1048576,
  T = 64,
  z = 2000,
  M = void 0;
function r(t, ...e) {
  if (M) {
    let n = new Date().toISOString(),
      o = e.length > 0 ? " " + y(e) : "",
      i = `[${n}] [Claude Chrome Native Host] ${t}${o}
`;
    I(M, i).catch(() => {});
  }
  console.error(`[Claude Chrome Native Host] ${t}`, ...e);
}
var w;
async function x() {
  let t = (w ??= L());
  try {
    let e = await t;
    if (e !== void 0) return e;
  } catch {
    r("Computer name lookup failed");
  }
  if (w === t) w = void 0;
  try {
    return m(S());
  } catch {
    return;
  }
}
function m(t) {
  let e = t
    .replace(/\p{Cc}/gu, "")
    .trim()
    .replace(/\.local$/i, "")
    .trim();
  return e ? ne(e, T) : void 0;
}
async function L() {
  switch (d()) {
    case "darwin": {
      let { stdout: t, code: e } = await At("/usr/sbin/scutil", ["--get", "ComputerName"], {
        timeout: z,
        useCwd: !1,
        stderr: "ignore",
      });
      return e === 0 ? m(t) : void 0;
    }
    case "win32":
      return m(s.COMPUTERNAME ?? "");
    default:
      return m(S());
  }
}
function c(t) {
  let e = Buffer.from(t, "utf-8"),
    n = Buffer.alloc(4);
  n.writeUInt32LE(e.length, 0), process.stdout.write(n), process.stdout.write(e);
}
async function Q() {
  return ps("chrome_native_host_run", async () => {
    r("Initializing...");
    let t = new R(),
      e = new _();
    await t.start();
    while (!0) {
      let n = await e.read();
      if (n === null) break;
      await t.handleMessage(n);
    }
    await t.stop();
  });
}
var D = f(() => qt({ type: Re() }).passthrough());
class R {
  mcpClients = new Map();
  nextClientId = 1;
  server = null;
  running = !1;
  socketPath = null;
  async start() {
    if (this.running) return;
    if (((this.socketPath = xBo()), d() !== "win32")) {
      let e = RBo();
      await C(e).catch(() => {}),
        await B(e, { recursive: !0, mode: 448 }),
        await b(e, 448).catch(() => {});
      try {
        let n = await k(e);
        for (let o of n) {
          if (!o.endsWith(".sock")) continue;
          let i = parseInt(o.replace(".sock", ""), 10);
          if (isNaN(i)) continue;
          try {
            process.kill(i, 0);
          } catch {
            await C(F(e, o)).catch(() => {}), r(`Removed stale socket for PID ${i}`);
          }
        }
      } catch {}
    }
    r(`Creating socket listener: ${this.socketPath}`);
    let t = N((e) => this.handleMcpClient(e));
    if (
      ((this.server = t),
      await new Promise((e, n) => {
        t.listen(this.socketPath, () => {
          r("Socket server listening for connections"), (this.running = !0), e();
        }),
          t.on("error", (o) => {
            r("Socket server error:", o), n(o);
          });
      }),
      d() !== "win32")
    )
      try {
        await b(this.socketPath, 384), r("Socket permissions set to 0600");
      } catch (e) {
        r("Failed to set socket permissions:", e);
      }
  }
  async stop() {
    if (!this.running) return;
    for (let [, e] of this.mcpClients) e.socket.destroy();
    this.mcpClients.clear();
    let { server: t } = this;
    if (t)
      await new Promise((e) => {
        t.close(() => e());
      }),
        (this.server = null);
    if (d() !== "win32" && this.socketPath) {
      try {
        await C(this.socketPath), r("Cleaned up socket file");
      } catch {}
      try {
        let e = RBo();
        if ((await k(e)).length === 0) await E(e), r("Removed empty socket directory");
      } catch {}
    }
    this.running = !1;
  }
  async handleMessage(t) {
    let e;
    try {
      e = te(t);
    } catch (i) {
      r("Invalid JSON from Chrome:", i.message),
        c(y({ type: "error", error: "Invalid message format" }));
      return;
    }
    let n = D().safeParse(e);
    if (!n.success) {
      r("Invalid message from Chrome:", n.error.message),
        c(y({ type: "error", error: "Invalid message format" }));
      return;
    }
    let o = n.data;
    switch ((r(`Handling Chrome message type: ${o.type}`), o.type)) {
      case "ping":
        r("Responding to ping"), c(y({ type: "pong", timestamp: Date.now() }));
        break;
      case "get_status":
        x()
          .then((i) => c(y({ type: "status_response", native_host_version: U, computer_name: i })))
          .catch((i) => r("Failed to send status_response:", i));
        break;
      case "tool_response": {
        if (this.mcpClients.size > 0) {
          r(`Forwarding tool response to ${this.mcpClients.size} MCP clients`);
          let { type: i, ...l } = o,
            a = Buffer.from(y(l), "utf-8"),
            u = Buffer.alloc(4);
          u.writeUInt32LE(a.length, 0);
          let h = Buffer.concat([u, a]);
          for (let [p, g] of this.mcpClients)
            try {
              g.socket.write(h);
            } catch (v) {
              r(`Failed to send to MCP client ${p}:`, v);
            }
        }
        break;
      }
      case "notification": {
        if (this.mcpClients.size > 0) {
          r(`Forwarding notification to ${this.mcpClients.size} MCP clients`);
          let { type: i, ...l } = o,
            a = Buffer.from(y(l), "utf-8"),
            u = Buffer.alloc(4);
          u.writeUInt32LE(a.length, 0);
          let h = Buffer.concat([u, a]);
          for (let [p, g] of this.mcpClients)
            try {
              g.socket.write(h);
            } catch (v) {
              r(`Failed to send notification to MCP client ${p}:`, v);
            }
        }
        break;
      }
      default:
        r(`Unknown message type: ${o.type}`),
          c(y({ type: "error", error: `Unknown message type: ${o.type}` }));
    }
  }
  handleMcpClient(t) {
    let e = this.nextClientId++,
      n = { id: e, socket: t, buffer: Buffer.alloc(0) };
    this.mcpClients.set(e, n),
      r(`MCP client ${e} connected. Total clients: ${this.mcpClients.size}`),
      c(y({ type: "mcp_connected" })),
      t.on("data", (o) => {
        n.buffer = Buffer.concat([n.buffer, o]);
        while (n.buffer.length >= 4) {
          let i = n.buffer.readUInt32LE(0);
          if (i === 0 || i > P) {
            r(`Invalid message length from MCP client ${e}: ${i}`), t.destroy();
            return;
          }
          if (n.buffer.length < 4 + i) break;
          let l = n.buffer.slice(4, 4 + i);
          n.buffer = n.buffer.slice(4 + i);
          try {
            let a = te(l.toString("utf-8"));
            r(`Forwarding tool request from MCP client ${e}: ${a.method}`),
              c(y({ type: "tool_request", method: a.method, params: a.params }));
          } catch (a) {
            r(`Failed to parse tool request from MCP client ${e}:`, a);
          }
        }
      }),
      t.on("error", (o) => {
        r(`MCP client ${e} error: ${o}`);
      }),
      t.on("close", () => {
        r(`MCP client ${e} disconnected. Remaining clients: ${this.mcpClients.size - 1}`),
          this.mcpClients.delete(e),
          c(y({ type: "mcp_disconnected" }));
      });
  }
}
class _ {
  buffer = Buffer.alloc(0);
  pendingResolve = null;
  closed = !1;
  constructor() {
    process.stdin.on("data", (t) => {
      (this.buffer = Buffer.concat([this.buffer, t])), this.tryProcessMessage();
    }),
      process.stdin.on("end", () => {
        if (((this.closed = !0), this.pendingResolve))
          this.pendingResolve(null), (this.pendingResolve = null);
      }),
      process.stdin.on("error", () => {
        if (((this.closed = !0), this.pendingResolve))
          this.pendingResolve(null), (this.pendingResolve = null);
      });
  }
  tryProcessMessage() {
    if (!this.pendingResolve) return;
    if (this.buffer.length < 4) return;
    let t = this.buffer.readUInt32LE(0);
    if (t === 0 || t > P) {
      r(`Invalid message length: ${t}`), this.pendingResolve(null), (this.pendingResolve = null);
      return;
    }
    if (this.buffer.length < 4 + t) return;
    let e = this.buffer.subarray(4, 4 + t);
    this.buffer = this.buffer.subarray(4 + t);
    let n = e.toString("utf-8");
    this.pendingResolve(n), (this.pendingResolve = null);
  }
  async read() {
    if (this.closed) return null;
    if (this.buffer.length >= 4) {
      let t = this.buffer.readUInt32LE(0);
      if (t > 0 && t <= P && this.buffer.length >= 4 + t) {
        let e = this.buffer.subarray(4, 4 + t);
        return ((this.buffer = this.buffer.subarray(4 + t)), e.toString("utf-8"));
      }
    }
    return new Promise((t) => {
      (this.pendingResolve = t), this.tryProcessMessage();
    });
  }
}
export { Q as runChromeNativeHost };
