// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gre, qOt } from "/$bunfs/root/chunk-3kwa6zwx.js";
import { nTr, iCe } from "/$bunfs/root/chunk-h902kxjr.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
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
import { VMi } from "/$bunfs/root/chunk-m32yybf7.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import "/$bunfs/root/chunk-rg4cpfa7.js";
import "/$bunfs/root/chunk-j2pvqqjj.js";
import "/$bunfs/root/chunk-q53r2f9y.js";
import "/$bunfs/root/chunk-6w9kfknr.js";
import "/$bunfs/root/chunk-ed1s0yr4.js";
import "/$bunfs/root/chunk-09sg9z2y.js";
import "/$bunfs/root/chunk-8tzrs4fz.js";
import "/$bunfs/root/chunk-43b9tehq.js";
import { BEo, Hyr } from "/$bunfs/root/chunk-kb4ew4sf.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import "/$bunfs/root/chunk-gmhbw3vw.js";
var h = ["2025-11-25", "2025-06-18", "2025-03-26"];
function T(e) {
  return e.bridgeConfig ? BEo(e) : e.getSocketPaths ? Hyr(e) : qOt(e);
}
function w(e, r) {
  return new s(e, r);
}
class s {
  context;
  socketClient;
  client;
  handshake = [];
  packageServer;
  isClosed = !1;
  constructor(e, r) {
    this.context = e;
    this.socketClient = r;
  }
  async connect(e) {
    (this.client = e),
      (e.onmessage = (n) => this.receive(n)),
      (e.onclose = () => void this.closePackageServer());
    let { logger: r, serverName: o } = this.context;
    this.socketClient.setNotificationHandler(({ method: n, params: a }) => {
      r.info(`[${o}] Forwarding MCP notification: ${gre(n)}`),
        this.handToPackageServer(({ server: t }) =>
          t.notification({ method: n, params: a }).catch((c) => {
            r.info(`[${o}] Failed to forward MCP notification: ${d(c)}`);
          }),
        );
    });
  }
  async close() {
    await this.client?.close(), await this.closePackageServer();
  }
  async closePackageServer() {
    (this.isClosed = !0),
      await (
        await this.packageServer?.catch(() => {
          return;
        })
      )?.server.close();
  }
  sendToClient(e) {
    if (!this.isClosed) this.client?.send(e).catch(i);
  }
  receive(e) {
    let r = this.packageServer === void 0 ? this.ownResultFor(e) : void 0;
    if (r === void 0) this.handToPackageServer(({ transport: o }) => o.send(e));
    else if ("id" in e && e.id !== void 0)
      this.sendToClient({ result: r, jsonrpc: "2.0", id: e.id });
  }
  ownResultFor(e) {
    if (
      !("method" in e) ||
      ("id" in e && typeof e.id !== "string" && !Number.isInteger(e.id)) ||
      (e.params !== void 0 && !k(e.params)) ||
      (e.params?._meta !== void 0 && !k(e.params._meta))
    )
      return;
    switch (e.method) {
      case "initialize": {
        let { protocolVersion: r, capabilities: o, clientInfo: n } = e.params ?? {};
        if (
          this.handshake.length > 0 ||
          typeof r !== "string" ||
          !h.includes(r) ||
          !k(o) ||
          !k(n) ||
          typeof n.name !== "string" ||
          typeof n.version !== "string"
        )
          return;
        return (
          this.handshake.push(e),
          {
            protocolVersion: r,
            capabilities: { tools: { listChanged: !0 }, logging: {} },
            serverInfo: { name: this.context.serverName, version: "1.0.0" },
          }
        );
      }
      case "notifications/initialized":
        return (this.handshake.push(e), {});
      case "ping":
        return {};
      case "notifications/roots/list_changed":
      case "notifications/cancelled":
      case "notifications/progress":
        return {};
      case "tools/list":
        if (
          e.params?.cursor !== void 0 ||
          this.context.bridgeConfig === void 0 ||
          this.context.excludedTools !== void 0 ||
          this.context.isDisabled !== void 0 ||
          this.context.hostTools !== void 0
        )
          return;
        return {
          tools: iCe.map((r) =>
            r.name === "list_connected_browsers"
              ? { ...r, description: `${r.description} ${nTr(this.context.askUserToolName)}` }
              : r,
          ),
        };
      default:
        return;
    }
  }
  handToPackageServer(e) {
    if (this.isClosed) return;
    (this.packageServer ??= this.startPackageServer()),
      this.packageServer.then(e).catch((r) => (i(r), this.close()));
  }
  startPackageServer() {
    return ps("chrome_late_mcp_server", () => this.packageServerGivenTheHandshake());
  }
  async packageServerGivenTheHandshake() {
    let { createClaudeForChromeMcpServer: e } = await import("/$bunfs/root/chunk-9efbhxm5.js"),
      r = e(this.context, this.socketClient),
      [o, n] = VMi(),
      a = new Set(this.handshake.flatMap((t) => ("id" in t ? [t.id] : [])));
    (o.onmessage = (t) => {
      if ("method" in t || !("id" in t) || !a.delete(t.id)) this.sendToClient(t);
    }),
      await r.connect(n);
    for (let t of this.handshake) await o.send(t);
    return { server: r, transport: o };
  }
}
export {
  h as ECHOED_PROTOCOL_VERSIONS,
  T as createChromeSocketClient,
  w as createClaudeForChromeMcpServer,
};
