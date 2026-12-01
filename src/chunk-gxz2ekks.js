// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, K, jn, AT, pC } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Xf, ml } from "/$bunfs/root/chunk-16659z4r.js";
import { _d } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { rr, gRn, Ud, jO } from "/$bunfs/root/chunk-hftskd6q.js";
import { kCe, Xle, cPl, ORr, dIs, cIs, xtt, pJ, gp, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { X9e, t9r, Vt, fye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lW, Jlt } from "/$bunfs/root/chunk-c06abttg.js";
import { rae } from "/$bunfs/root/chunk-pxm1nak9.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { tIt } from "/$bunfs/root/chunk-3xc4ye4p.js";
import { KI } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { pg } from "/$bunfs/root/chunk-f933qxrf.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Eht } from "/$bunfs/root/chunk-bh5pyv8f.js";
import { Oot } from "/$bunfs/root/chunk-nmxv13n0.js";
import { U9, Rg } from "/$bunfs/root/chunk-qeqysmdn.js";
import { j_ } from "/$bunfs/root/chunk-znjh9sz3.js";
import { el } from "/$bunfs/root/chunk-zzvq8wcw.js";
import { $ia } from "/$bunfs/root/chunk-n78ecyxc.js";
import { fbe, W9t } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { Ype } from "/$bunfs/root/chunk-sby59jhh.js";
import { Q1i, Wi } from "/$bunfs/root/chunk-4a76ve7t.js";
import { twe, nIt } from "/$bunfs/root/chunk-g7jvbd92.js";
import { eLe, Tg } from "/$bunfs/root/chunk-s2an2jyh.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { ON, XHe, M4s } from "/$bunfs/root/chunk-5fm962k2.js";
import { MB, Gce, Mcd, J3r } from "/$bunfs/root/chunk-hbh2z188.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
async function re(e) {
  let r = new AbortController(),
    n = async () => {
      let p = new Set();
      for (let a = e; a !== void 0 && !p.has(a); a = MB()) p.add(a), await a.catch(() => {});
    },
    i = async () => {
      if ((await G(cPl, r.signal), r.signal.aborted)) return;
      let p = Z();
      for (let a of [e, p.hooksLoadAtStartup, p.hookRegistrationInFlight])
        if (a !== void 0) lt().spentHooksLoads.add(a);
    };
  await Promise.race([n(), i()]).finally(() => r.abort());
}
async function U() {
  let e = MB(),
    r = lt();
  if (e === void 0 || r.spentHooksLoads.has(e)) return;
  (r.hooksLoadWait ??= re(e).finally(() => {
    r.hooksLoadWait = void 0;
  })),
    await r.hooksLoadWait;
}
async function D(e, r, n) {
  return (await n.hasLiveConnection(e, r)) || (await n.hasUnsettledDial(e, r));
}
function wht(e, { pluginSource: r }) {
  return r !== void 0 && (Gce({ source: r }) || !Mcd(r, e)) ? r : void 0;
}
async function H(e, r, n) {
  try {
    if ((await U(), r.pluginSource !== void 0)) {
      if ((await J3r(r.pluginSource, r.pluginPath), wht(e, r) !== void 0)) return r.pluginSource;
    }
    let i = ORr.get();
    if (i === null || !i.isHooked()) {
      Xle.delete(e);
      return;
    }
    if (i.isConnecting(e) || (await D(e, r, n))) return;
    return await i.raise(e, r);
  } catch (i) {
    Xle.delete(e), fc(e, `mcp.connect raise failed: ${_d(i, r)}`);
    return;
  }
}
function Fkl() {
  let e = lt().joinRounds;
  return (
    (e.count += 1),
    {
      ask: async (r, n, i) => {
        await U();
        let p = Z().loadedModules;
        if (e.modules !== p) (e.modules = p), e.answers.clear();
        let a = e.answers.get(r) ?? H(r, n, i);
        e.answers.set(r, a);
        let h = await a;
        return h === void 0 || ORr.get()?.isConnecting(r) || (await D(r, n, i)) ? wht(r, n) : h;
      },
      close: () => {
        if (((e.count -= 1), e.count === 0)) e.answers.clear();
      },
    }
  );
}
function mxo(e, r, n) {
  return { client: { name: e, type: "disabled", config: r, heldBy: n }, tools: [], commands: [] };
}
function ZSe(e, r, n, i) {
  let p = MB(),
    a = ORr.get();
  if (
    (p === void 0 || (n.pluginSource === void 0 && lt().spentHooksLoads.has(p))) &&
    (a === null || !a.isHooked()) &&
    wht(r, n) === void 0
  )
    return (Xle.delete(r), i());
  return H(r, n, e).then((h) => (h === void 0 ? i() : mxo(r, n, h)));
}
import { join as ne } from "path";
function Zvr() {
  if (K())
    throw Error(
      "Cannot use the MCP needs-auth cache file in a diskless session: only a storage backend can hold the cache",
    );
  return ne(ot(), "mcp-needs-auth-cache.json");
}
function FCs() {
  return ut.state("mcp-needs-auth-cache");
}
function $Cs(e) {
  if (fye(e)) return Promise.resolve({});
  let r = lt();
  if (!r.authCacheRead)
    r.authCacheRead =
      ae() && e !== void 0
        ? se(e)
        : Xn()
            .read(Zvr())
            .then((n) => te(n))
            .catch(() => ({}));
  return r.authCacheRead;
}
async function se(e) {
  try {
    let r = await e.read([FCs()]);
    if (!r.ok) return {};
    let n = r.value.items[0];
    if (!n.found) return {};
    return te(Buffer.from(n.value).toString("utf8"));
  } catch {
    return {};
  }
}
function E1i() {
  lt().authCacheRead = null;
}
function Oet(e) {
  if (((lt().authCacheRead = null), ae() && e !== void 0)) {
    e.delete(FCs())
      .then((r) => {
        if (!r.ok) t(`mcp needs-auth cache delete failed: ${bn(r.error)}`, { level: "error" });
      })
      .catch(() => {});
    return;
  }
  if (K()) return;
  Xn()
    .delete(Zvr())
    .catch(() => {});
}
var F = "the user can reconnect it in their claude.ai connector settings",
  j =
    "the chat may now show the user a sign-in card for it; ask them to sign in there or in their claude.ai connector settings, and retry only after they say they have";
function x(e) {
  return Xf() && "url" in e && rae(e.url);
}
var t6e = {
  notConnected(e) {
    return t9r()
      ? `MCP server "${e}" needs to be connected in claude.ai`
      : `MCP server "${e}" needs to be connected in claude.ai (run /mcp to connect it)`;
  },
  signInAgain(e, r) {
    if (ON(e)) return M4s;
    let n = `MCP server "${e}" needs you to sign in again`;
    return Xf() ? `${n} (${x(r) ? j : F})` : X9e() ? n : `${n} (run /mcp to re-authenticate)`;
  },
  helperRejected(e) {
    let r = `MCP server "${e}" rejected the credential from its headersHelper`;
    return X9e()
      ? `${r} (check the helper, then start a new task or chat)`
      : `${r} (check the helper and run /mcp to reconnect, or to authenticate if the server also uses OAuth)`;
  },
  headerRejected(e) {
    let r = `MCP server "${e}" rejected the Authorization header in its config`;
    return X9e()
      ? `${r} (update it, then start a new task or chat)`
      : `${r} (update it, then run /mcp to reconnect)`;
  },
  dialNeedsAuth(e, r) {
    if (ON(e)) return XHe("needs_auth");
    let n = `MCP server "${e}" needs authentication`;
    return x(r) ? `${n} (${j})` : n;
  },
  dialNotConnected(e, r) {
    if (ON(e)) return XHe("failed");
    return `MCP server "${e}" is not connected${r}`;
  },
  sessionCredentialRejected(e, r) {
    if (ON(e)) return M4s;
    return `MCP server "${e}" rejected the session credential (HTTP ${r})`;
  },
  stepUp(e, r) {
    if (ON(e)) return M4s;
    let n = Ud(r ?? "", void 0, "none"),
      i = `MCP server "${e}" needs additional permissions (scope: "${n}")`;
    return Xf() ? `${i} \u2014 ${F}` : `${i} \u2014 run /mcp to re-authenticate`;
  },
};
var ce = "tengu_eager_raccoon",
  $kl = "connector_signed_in",
  le = f(() => u({})),
  ue = new W(() => new Map());
function b1i() {
  return ml() && Vt(ce, !1);
}
function k1i() {
  return b1i() && j_() && !U9();
}
function HVn(e, r) {
  return k1i() && el().lapsedCcrSignIns.has(Yr(e, r));
}
async function v1i(e, r, n, i) {
  let p = async () => {
      let c = Xle.get(r);
      if (c !== void 0) throw new A(kCe(r, c), "MCP server held by a hook");
      let l = await e.peekSettledConnection(r, n);
      if (l !== void 0 && (l.type !== "connected" || l.discoveryAuthFailure))
        await e.clearServerCache(r, n);
      return l;
    },
    a = (await p()) === void 0 && el().connections.has(Yr(r, n)),
    h = $ia({ name: r, config: n });
  try {
    return await e.ensureConnectedClient(h, i);
  } catch (c) {
    if (!a || i.toolUseId === void 0 || lW(c) !== "user_auth") throw c;
    return (await p(), e.ensureConnectedClient(h, i));
  }
}
function z(e, r, n) {
  let i = rr(e),
    p = `The "${i}" connector is installed, but its sign-in has stopped working, so its tools are unavailable. Call this tool only when the user's request needs this connector (even if they didn't name it explicitly). It tries the connection again. If the connector still needs a sign-in, the call fails, and the user may be shown a prompt to sign in again. Then tell them in one short sentence that ${i} needs them to sign in again, carry on with whatever does not need it, and do not call this tool again until they send another message. If the call fails for another reason, tell them that ${i} is not available right now. If the connection succeeds, the connector's tools become available. Do not ask the user for authorization codes, tokens, or URLs.`;
  return {
    name: go(e, fbe),
    isMcp: !0,
    mcpInfo: {
      serverName: e,
      toolName: fbe,
      serverType: r.type ?? "stdio",
      source: KI(e, r),
      isAuthStub: !0,
      serverId: pg(r),
      serverIdStamp: nIt(e, r),
      ...twe(r),
    },
    isEnabled: () => !0,
    isConcurrencySafe: () => !1,
    isReadOnly: () => !1,
    backgrounding: "never",
    toAutoClassifierInput: () => e,
    userFacingName: () => `${e} - authenticate (MCP)`,
    maxResultSizeChars: 1e4,
    renderToolUseMessage: () => `Check the sign-in of ${e}`,
    async description() {
      return p;
    },
    async prompt() {
      return p;
    },
    get inputSchema() {
      return le();
    },
    async checkPermissions(a) {
      return { behavior: "allow", updatedInput: a };
    },
    async call(a, h) {
      let c = ue.of(h.session.host),
        l = pC();
      if (c.get(e) === l)
        throw new A(
          `The "${i}" connector was already tried in this turn.`,
          "Connector sign-in tool called twice in one turn",
        );
      c.set(e, l);
      let m = n(),
        S = Promise.withResolvers();
      try {
        let g = await v1i(m, e, r, {
            context: "MCP sign-in check",
            signal: h.abortController.signal,
            toolUseId: h.toolUseId,
            toolUseIdWithListingsUntil: S.promise,
          }),
          y = await m.fetchToolsForClient(g, h.storageV5);
        if (g.discoveryAuthFailure)
          throw Object.assign(new A(t6e.dialNeedsAuth(i, r), "MCP server needs authentication"), {
            mcpErrorSource: "user_auth",
          });
        if (m.getToolsListErrorForResult(y) !== void 0)
          throw new A(
            `The "${i}" connector connected, but its tools could not be listed.`,
            "Connector connected but its tools could not be listed",
          );
        return {
          data: {
            message: `The "${i}" connector is connected again. Its tools are being added and should be available shortly.`,
          },
        };
      } catch (g) {
        let y = t6e.dialNotConnected(e, "");
        if (g instanceof Error && g.message.startsWith(y)) g.message = t6e.dialNotConnected(i, "");
        throw g;
      } finally {
        S.resolve();
      }
    },
    mapToolResultToToolResultBlockParam(a, h) {
      return { tool_use_id: h, type: "tool_result", content: a.message };
    },
  };
}
function V() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js");
}
function b() {
  return V().mcpAuthModule();
}
function R() {
  return V().mcpClientModule();
}
var he = f(() => u({})),
  me = f(() =>
    u({
      callback_url: o().describe(
        "The full callback URL from the browser address bar after authorizing, e.g. http://localhost:<port>/callback?code=...&state=...",
      ),
    }),
  );
function fe() {
  return s.isSSH() || s.CLAUDE_CODE_REMOTE || jn();
}
var q = new W(() => new Map()),
  Se = 180000;
function Ce(e) {
  try {
    let r = new URL(e).searchParams.get("redirect_uri");
    if (r) return r;
  } catch {}
  return "http://localhost:<port>/callback";
}
function Fle(e, r) {
  if (ye()) return HVn(e, r) ? [z(e, r, R)] : [];
  let n = eLe(e, r, { detail: "origin" });
  return [be(e, r, n), Ae(e, r)];
}
function Q(e) {
  let r = e !== void 0 ? Rg(e) : U9();
  return pe() && r
    ? "callable inside the REPL environment (this surface routes MCP tools through the REPL rather than advertising them as top-level tools)"
    : "available automatically";
}
function N(e) {
  return pe() && Rg(e)
    ? "The server's tools are now callable inside the REPL environment (this surface routes MCP tools through the REPL rather than advertising them as top-level tools)."
    : "The server's tools should now be available.";
}
function be(e, r, n) {
  let i = r.type ?? "stdio",
    p = n && n !== i ? `${i} at ${gRn(n, 256)}` : i,
    a = Dl(
      async () =>
        `The "${rr(e)}" MCP server (${p}) is installed but requires authentication. ${(await lt().searchRedial?.offers({ name: e, config: r })) ? "A sign-in may still be good: calling one of the server's own tools by name, or searching for the server's name, connects again with the sign-in already held, so try that first. " : ""}` +
        "Call this tool to start the OAuth flow \u2014 you'll receive an authorization URL to share with the user. " +
        `Once the user completes authorization in their browser, the server's real tools will become ${Q()}.`,
    );
  return {
    name: go(e, fbe),
    isMcp: !0,
    mcpInfo: {
      serverName: e,
      toolName: fbe,
      serverType: i,
      source: KI(e, r),
      ...(r.pluginSource !== void 0 && { pluginSource: r.pluginSource }),
      isAuthStub: !0,
      serverId: pg(r),
      serverIdStamp: nIt(e, r),
      ...twe(r),
    },
    isEnabled: () => !0,
    isConcurrencySafe: () => !1,
    isReadOnly: () => !1,
    toAutoClassifierInput: () => e,
    userFacingName: () => `${e} - authenticate (MCP)`,
    maxResultSizeChars: 1e4,
    renderToolUseMessage: () => `Authenticate ${e} MCP server`,
    description: a,
    prompt: a,
    get inputSchema() {
      return he();
    },
    async checkPermissions(h) {
      return { behavior: "allow", updatedInput: h };
    },
    async call(h, c) {
      try {
        await Oot(e, r, { credentials: c.credentials, signal: c.abortController.signal });
      } catch (C) {
        if (c.abortController.signal.aborted) throw C;
        return { data: { status: "error", message: Ud(d(C)) } };
      }
      let l = gp(e, r);
      if (l === "managed-policy")
        return {
          data: {
            status: "error",
            message: xtt(
              e,
              l,
              r,
              `${dIs(e)}. Only an organization admin can change this; do not retry or ask the user to enable it.`,
            ),
          },
        };
      if (Ri(e))
        return {
          data: {
            status: "error",
            message: `MCP server ${rr(e)} is disabled. Ask the user to enable it in /mcp before authenticating.`,
          },
        };
      if (l === "project-approval")
        return {
          data: {
            status: "error",
            message: `${cIs(e)}. Ask the user to approve it; do not retry until they have.`,
          },
        };
      let m = Ype(e, r);
      if (m.kind === "claudeai-proxy")
        return {
          data: {
            status: "unsupported",
            message: `This is a claude.ai MCP connector. Ask the user to run /mcp and select "${rr(e)}" to authenticate.`,
          },
        };
      if (m.kind === "unsupported-transport")
        return {
          data: {
            status: "unsupported",
            message: `Server "${rr(e)}" uses ${i} transport which does not support OAuth from this tool. Ask the user to run /mcp and authenticate manually.`,
          },
        };
      if (m.kind === "anthropic-hosted")
        return { data: { status: "unsupported", message: Ud(m.message, 1024, "none") } };
      if (lt().refusedRefreshServers.has(e) && (await Jlt(e, m.config)))
        return {
          data: {
            status: "unsupported",
            message: `The sign-in server refused the last token refresh of MCP server "${rr(e)}", perhaps only for a moment. Ask the user to run \`/mcp reconnect ${rr(e)}\` or, if that doesn't help, \`/mcp\` to sign in again.`,
          },
        };
      let S = q.of(c.session.host),
        g = S.get(e);
      if (
        g !== void 0 &&
        g.flow === b().getActiveOAuthPromise(e) &&
        g.receivesPastedCallbacks() &&
        Lt(g.config, m.config) &&
        g.accountToken !== void 0 &&
        g.accountToken === Q1i() &&
        g.identityEpoch === Wi() &&
        Date.now() - g.startedAt < Se
      )
        return B({
          serverName: e,
          config: r,
          authUrlPromise: g.authUrl,
          oauthPromise: g.flow,
          reused: !0,
          context: c,
        });
      let y,
        M = new Promise((C) => {
          y = C;
        }),
        I,
        v,
        w = b().performMCPOAuthFlow(e, m.config, (C) => y?.(C), void 0, {
          skipBrowserOpen: !0,
          onWaitingForCallback: (C, E, P) => {
            (I = C), (v = P);
          },
        });
      b().setActiveOAuthPromise(e, w);
      let O = {
        flow: w,
        authUrl: M,
        receivesPastedCallbacks: () => I !== void 0 && b().getOAuthCallbackSubmitter(e) === I,
        callbackState: () => v,
        config: m.config,
        accountToken: Q1i(),
        identityEpoch: Wi(),
        startedAt: Date.now(),
      };
      S.set(e, O),
        w
          .catch(() => {})
          .finally(() => {
            if (S.get(e) === O) S.delete(e);
          });
      let _ = O.identityEpoch;
      return (
        w
          .then(async () => {
            if (Wi() !== _) {
              Ge(e, "OAuth completed after an identity change; discarding without reconnecting");
              return;
            }
            if ((Oet(c.storageV5), Ri(e) || pJ(e, r))) {
              Ge(
                e,
                "OAuth completed but the server is now disabled or policy-blocked; not reconnecting",
              );
              return;
            }
            let C = await ZSe(R(), e, r, () =>
              R().reconnectMcpServerImpl(e, r, c.storageV5, c.credentials),
            );
            if (Wi() !== _) {
              Ge(e, "OAuth completed after an identity change; discarding the stale reconnect");
              return;
            }
            let E = c.getMcp().clients.some((k) => k.name === e),
              P = c.session.mcpSessionWiring.connections();
            if (!E || P === void 0 || Ri(e) || pJ(e, r)) {
              Ge(
                e,
                "OAuth completed after the server was removed, disabled, or policy-blocked; discarding the fresh connection",
              ),
                R()
                  .clearServerCache(e, r)
                  .catch((k) => Ge(e, `Orphan-connection cleanup failed: ${_d(k, r)}`)),
                P?.markReconnectDiscarded(e, r);
              return;
            }
            let L = P.adoptServer(e, C);
            if (L !== "adopted") {
              Ge(e, `Sign-in finished, but its connection was not adopted (${L}); discarding it`),
                R()
                  .clearServerCache(e, r)
                  .catch((k) => Ge(e, `Orphan-connection cleanup failed: ${_d(k, r)}`));
              return;
            }
            Ge(e, `OAuth complete, reconnected with ${C.tools.length} tool(s)`);
          })
          .catch((C) => {
            fc(e, `OAuth flow failed after tool-triggered start: ${jO(Tg(e, r, d(C)))}`);
          }),
        B({ serverName: e, config: r, authUrlPromise: M, oauthPromise: w, reused: !1, context: c })
      );
    },
    mapToolResultToToolResultBlockParam(h, c) {
      return { tool_use_id: c, type: "tool_result", content: h.message };
    },
  };
}
async function B({
  serverName: e,
  config: r,
  authUrlPromise: n,
  oauthPromise: i,
  reused: p,
  context: a,
}) {
  let { tools: h } = a.options,
    c = p
      ? `A sign-in for ${rr(e)} that started earlier is still in progress, so the link below is that sign-in's link, not a new one. If the user says the sign-in page showed an error before they could approve access, ask them to run /mcp and sign in there instead.

`
      : "";
  try {
    let l = await Promise.race([n, i.then(() => null)]);
    if (l) {
      let m = go(e, W9t),
        S = Ce(l),
        g = ee(a)
          ? `

A URL pasted into this conversation cannot finish this sign-in. If the browser shows a connection error on the redirect page, ask the user to run /mcp in this session's terminal, sign in again there, and paste the new redirect URL into the box /mcp shows.`
          : fe()
            ? `

This session is remote, so after authorizing the browser will try to load \`${S}?code=...\` and show a connection error \u2014 that's expected. Ask the user to copy the full URL from the browser's address bar and paste it into chat, then call \`${m}\` with that URL as \`callback_url\`.`
            : `

If the browser shows a connection error on the redirect page, ask the user to paste the full URL from the address bar and call \`${m}\` with it.`;
      return {
        data: {
          status: "auth_url",
          authUrl: l,
          message: `${c}Ask the user to open this URL in their browser to authorize the ${rr(e)} MCP server:

${l}

Once they complete the flow, the server's tools will become ${Q(h)}.${g}`,
        },
      };
    }
    return {
      data: {
        status: "auth_url",
        message: `Authentication completed silently for ${rr(e)}. ${N(h)}`,
      },
    };
  } catch (l) {
    let m = Ud(Tg(e, r, d(l)));
    return {
      data: {
        status: "error",
        message: `Failed to start OAuth flow for ${rr(e)}: ${m}. Ask the user to run /mcp and authenticate manually.`,
      },
    };
  }
}
var Me = "tengu_cobalt_ferrule",
  we =
    "Claude submitted this URL. Approve only if you started this sign-in and just copied it from your own browser. A URL from anywhere else can connect this server to someone else's account.";
function Ae(e, r) {
  let n = go(e, fbe),
    i =
      `Complete an in-progress OAuth flow for the "${rr(e)}" MCP server by submitting the callback URL. Call \`${n}\` first to start the flow and get the authorization URL. ` +
      "After the user authorizes in their browser, the browser is redirected to a `http://localhost:<port>/callback?code=...&state=...` URL \u2014 " +
      "on remote sessions that page fails to load, but the URL in the address bar is still valid. Pass that full URL here as `callback_url`. If the user declines this call, do not retry it. If this session cannot ask them, tell them to finish signing in by running /mcp.",
    p = `No OAuth flow is in progress for ${rr(e)}; it may have timed out. Call \`${n}\` to start a new one, then, once the user has approved it, ask them for the full URL in their browser's address bar.`,
    a =
      "A URL pasted into this conversation cannot finish this sign-in. Ask the user to run /mcp in this session's terminal and sign in again there. If the browser then shows a connection error, they should paste the address from the browser's address bar into the box /mcp shows.",
    h =
      "Invalid callback URL: missing authorization code. Ask the user to paste the full redirect URL from their browser's address bar, including the `?code=...&state=...` query string.",
    c = `That callback URL belongs to a different sign-in attempt for ${rr(e)} (its state does not match the flow in progress), or carries no authorization code. The current flow is still waiting: ask the user for the URL from the page this sign-in opened, then retry.`;
  return {
    name: go(e, W9t),
    isMcp: !0,
    mcpInfo: {
      serverName: e,
      toolName: W9t,
      serverType: r.type ?? "stdio",
      source: KI(e, r),
      ...(r.pluginSource !== void 0 && { pluginSource: r.pluginSource }),
      isAuthStub: !0,
      serverId: pg(r),
      serverIdStamp: nIt(e, r),
      ...twe(r),
    },
    isEnabled: () => !0,
    isConcurrencySafe: () => !1,
    isReadOnly: () => !1,
    toAutoClassifierInput: () => e,
    userFacingName: () => `${e} - complete authentication (MCP)`,
    maxResultSizeChars: 1e4,
    renderToolUseMessage: () => `Complete authentication for ${e} MCP server`,
    async description() {
      return i;
    },
    async prompt() {
      return i;
    },
    get inputSchema() {
      return me();
    },
    requiresUserInteraction: () => T(),
    suppressesAlwaysAllowRule: () => T(),
    async validateInput({ callback_url: l }, m) {
      if (!T()) return { result: !0 };
      if (ee(m))
        return {
          result: !1,
          message:
            "A URL pasted into this conversation cannot finish this sign-in. Ask the user to run /mcp in this session's terminal and sign in again there. If the browser then shows a connection error, they should paste the address from the browser's address bar into the box /mcp shows.",
          errorCode: 3,
        };
      if (!b().getOAuthCallbackSubmitter(e)) return { result: !1, message: p, errorCode: 1 };
      if (!J(l))
        return {
          result: !1,
          message:
            "Invalid callback URL: missing authorization code. Ask the user to paste the full redirect URL from their browser's address bar, including the `?code=...&state=...` query string.",
          errorCode: 2,
        };
      let S = q.of(m.session.host).get(e);
      if (
        S?.receivesPastedCallbacks() &&
        new URL(l).searchParams.get("state") !== S.callbackState()
      )
        return { result: !1, message: c, errorCode: 4 };
      return { result: !0 };
    },
    async checkPermissions(l) {
      if (!T()) return { behavior: "allow", updatedInput: l };
      return {
        behavior: "ask",
        message: `Finish signing in to ${rr(e)} with a callback URL.`,
        suggestions: [],
        suppressAlwaysAllowRule: !0,
        defaultToNo: !0,
        decisionReason: { type: "safetyCheck", reason: we, classifierApprovable: !1 },
      };
    },
    async call(l, m) {
      let { callback_url: S } = l,
        g = b().getOAuthCallbackSubmitter(e);
      if (!g) return { data: { status: "error", message: p } };
      if (!J(S))
        return {
          data: {
            status: "error",
            message:
              "Invalid callback URL: missing authorization code. Ask the user to paste the full redirect URL from their browser's address bar, including the `?code=...&state=...` query string.",
          },
        };
      let y = b().getActiveOAuthPromise(e);
      if (!g(S)) return { data: { status: "error", message: c } };
      try {
        return (
          await y,
          {
            data: {
              status: "success",
              message: `Authentication complete for ${rr(e)}. ${N(m.options.tools)}`,
            },
          }
        );
      } catch (M) {
        if (M instanceof b().AuthenticationCancelledError)
          return {
            data: {
              status: "error",
              message: `The OAuth flow for ${rr(e)} was cancelled (a newer attempt may have superseded it). Call \`${n}\` again to restart.`,
            },
          };
        return {
          data: {
            status: "error",
            message: `Authentication failed for ${rr(e)}: ${Ud(Tg(e, r, d(M)))}`,
          },
        };
      }
    },
    mapToolResultToToolResultBlockParam(l, m) {
      return { tool_use_id: m, type: "tool_result", content: l.message };
    },
  };
}
function T() {
  return X(Me, { safe: !0 });
}
function ee(e) {
  if (!T()) return !1;
  let { mode: r, shouldAvoidPermissionPrompts: n } = Y(e);
  return (
    r === "dontAsk" ||
    n === !0 ||
    (AT().length > 0 && !tIt() && ve() === "firstParty" && !Eht(ge("policySettings")))
  );
}
function J(e) {
  try {
    let { searchParams: r } = new URL(e);
    return Boolean(r.get("code") || r.get("error"));
  } catch {
    return !1;
  }
}
export { wht, Fkl, mxo, ZSe, t6e, $kl, b1i, k1i, HVn, v1i, Zvr, FCs, $Cs, E1i, Oet, Fle };
