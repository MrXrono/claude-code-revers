// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  jM,
  mht,
  axo,
  vCs,
  gre,
  dxo,
  hht,
  ght,
  D1e,
  RVn,
  t1i,
  qOt,
  QDd,
} from "/$bunfs/root/chunk-3kwa6zwx.js";
import {
  sIt,
  eTr,
  _Rs,
  SRs,
  wRs,
  UEl,
  nTr,
  BEl,
  jEl,
  cLd,
  iCe,
} from "/$bunfs/root/chunk-h902kxjr.js";
import { w4e } from "/$bunfs/root/chunk-j93ptx7d.js";
import { Z4e, JAe } from "/$bunfs/root/chunk-9w8wt5by.js";
import { bCs, Uvr, sxo } from "/$bunfs/root/chunk-8sd355dd.js";
import { qMi, BEo, Hyr } from "/$bunfs/root/chunk-kb4ew4sf.js";
var u = new Map(),
  T = "frontLoadedTabGroupId",
  E = [T, "isBridgeTimeout", "isFrontLoadBoundExceeded", axo];
function C(e) {
  return iCe.filter(
    (r) => (e.bridgeConfig !== void 0 || !UEl.has(r.name)) && !e.excludedTools?.has(r.name),
  );
}
function f(e) {
  return e.bridgeConfig ? BEo(e) : e.getSocketPaths ? Hyr(e) : qOt(e);
}
function _(e, r) {
  let { serverName: o, logger: s } = e,
    m = r ?? f(e),
    c = new w4e(
      { name: o, version: "1.0.0" },
      { capabilities: { tools: { listChanged: !0 }, logging: {} } },
    );
  return (
    c.setRequestHandler(Z4e, () => {
      if (e.isDisabled?.()) return { tools: [] };
      let t = nTr(e.askUserToolName);
      return {
        tools: [
          ...C(e).map((i) =>
            i.name === "list_connected_browsers"
              ? { ...i, description: `${i.description} ${t}` }
              : i,
          ),
          ...(e.hostTools?.() ?? []),
        ],
      };
    }),
    c.setRequestHandler(JAe, async (t) => {
      s.info(`[${o}] Executing tool: ${gre(t.params.name)}`);
      let n = e.getRendererSessionScope?.(t.params._meta),
        i = n
          ? { permissionMode: "ask", sessionScope: { ...n, tabGroupId: u.get(n.sessionId) } }
          : void 0,
        a = await Uvr(e, m, t.params.name, t.params.arguments || {}, i);
      if (n && !a.isError) {
        let l = a._meta?.[T],
          d =
            typeof l === "number"
              ? l
              : t.params.name === "tabs_context_mcp"
                ? sxo({ result: a }).tabGroupId
                : void 0;
        if (d !== void 0) u.set(n.sessionId, d);
      }
      if (a._meta) for (let l of E) delete a._meta[l];
      return a;
    }),
    m.setNotificationHandler((t) => {
      s.info(`[${o}] Forwarding MCP notification: ${gre(t.method)}`),
        c.notification({ method: t.method, params: t.params }).catch((n) => {
          s.info(`[${o}] Failed to forward MCP notification: ${n.message}`);
        });
    }),
    c
  );
}
var g = 1500,
  L = 20;
function b(e) {
  return {
    silly: (r, ...o) => e.silly(r, ...o),
    debug: (r, ...o) => e.debug(r, ...o),
    info: (r, ...o) => e.debug(r, ...o),
    warn: (r, ...o) => e.warn(r, ...o),
    error: (r, ...o) => e.error(r, ...o),
    isDebugEnabled: e.isDebugEnabled?.bind(e),
  };
}
async function S(e, r, o, s) {
  let { logger: m, serverName: c, timeoutMs: t = g } = e,
    n = b(m),
    i;
  try {
    i = await e.getSocketPaths();
  } catch {
    return [];
  }
  let a = [];
  return (
    await Promise.all(
      i.map(async (l) => {
        let d = qOt({
          serverName: `${c} ${r}`,
          logger: n,
          clientTypeId: e.clientTypeId,
          connectVerified: e.connectVerified,
          socketPath: l,
          getSocketPath: () => l,
          onToolCallDisconnected: () => "",
          onAuthenticationError: () => {
            return;
          },
        });
        d.disableAutoReconnect = !0;
        try {
          if (!(await d.ensureConnected(s))) return;
          a.push(await o(d, t));
        } catch (p) {
          m.debug(`[${c}] ${r} on ${l} failed:`, p instanceof Error ? p.name : typeof p);
        } finally {
          d.disconnect();
        }
      }),
    ),
    a
  );
}
async function O(e) {
  let r = await S(e, "identity probe", (o, s) => o.probeBridgeIdentity(s));
  return new Set(r.filter((o) => o !== void 0));
}
async function I(e) {
  return (
    await S(
      e,
      "session tab request",
      (o, s) => o.showSessionTab(e.sessionKeys, e.accountUuid, s),
      L,
    )
  ).includes(!0);
}
export {
  iCe as BROWSER_TOOLS,
  qMi as BridgeClient,
  BEl as CHROME_UPLOAD_FILE_SCHEMA,
  SRs as DEFAULT_EXTERNAL_MESSAGE_TIMEOUT_MS,
  sIt as DEFAULT_TOOL_CALL_TIMEOUT_MS,
  _Rs as DISCOVERY_TIMEOUT_MS,
  D1e as ExtensionDisconnectedMidCallError,
  jEl as FILE_UPLOAD_PROXY_INPUT_SCHEMA,
  cLd as FILE_UPLOAD_PROXY_TOOL,
  hht as NoExtensionConnectedError,
  eTr as PEER_WAIT_TIMEOUT_MS,
  RVn as RequestTooLargeError,
  jM as SocketConnectionError,
  t1i as TELLS_BRIDGE_IDENTITY,
  axo as TOOL_CALL_FAILURE_CAUSE_META_KEY,
  mht as ToolCallLostError,
  dxo as ToolCallSupersededError,
  ght as ToolCallTimeoutError,
  wRs as WAIT_MAX_DURATION_S,
  C as availableBrowserTools,
  bCs as clearBrowserResolution,
  QDd as clearLocalPairingIdentity,
  BEo as createBridgeClient,
  f as createChromeSocketClient,
  _ as createClaudeForChromeMcpServer,
  vCs as localPlatformLabel,
  O as probeLocalDeviceIds,
  I as showSessionTabInLocalBrowsers,
};
