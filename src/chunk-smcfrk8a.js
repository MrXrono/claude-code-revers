// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fy } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie, $e, A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, UL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { o_, rf, vGt, wln, $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { fc } from "/$bunfs/root/chunk-hn14mg5e.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { Vf, pQr } from "/$bunfs/root/chunk-pxm1nak9.js";
import { rze } from "/$bunfs/root/chunk-t43v600v.js";
import { OB, ycd, _cd, Wd, Scd, wcd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { zde } from "/$bunfs/root/chunk-2bmszkt7.js";
import { Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { Q8e } from "/$bunfs/root/chunk-t7bdwc06.js";
import { dK } from "/$bunfs/root/chunk-xwmvshwe.js";
import { bYe, el } from "/$bunfs/root/chunk-zzvq8wcw.js";
import {
  cGe,
  v1r,
  aHt,
  s2s,
  AJn,
  l5l,
  CJn,
  Nia,
  C1r,
  R1r,
  c5l,
  D7t,
  x1r,
  P1r,
  a2s,
  l2s,
  Uia,
  xTn,
  uGe,
} from "/$bunfs/root/chunk-n78ecyxc.js";
import { RJn } from "/$bunfs/root/chunk-annz7vqe.js";
import { Ptt, bre, V_n, MRr, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { ez } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { bx } from "/$bunfs/root/chunk-7abzfzba.js";
import { oE, rst, bxe, KAn, VAn } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { Rrt } from "/$bunfs/root/chunk-hahse2p4.js";
import { $Vn } from "/$bunfs/root/chunk-2aky0eha.js";
import { x8 } from "/$bunfs/root/chunk-z81dkdgq.js";
import { jhe, pst } from "/$bunfs/root/chunk-fc4rh2as.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { zG, y6r, vid, Eid } from "/$bunfs/root/chunk-wnj5abtq.js";
import { qG } from "/$bunfs/root/chunk-z69z4cas.js";
import { Yy, dat, iie } from "/$bunfs/root/chunk-b61y9gkf.js";
import { Qke, zro } from "/$bunfs/root/chunk-npy2k0zt.js";
import { yk } from "/$bunfs/root/chunk-efszt7ay.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var ne = f(() =>
    u({ server: o().optional().describe("Optional server name to filter resources by") }),
  ),
  ie = f(() =>
    I(
      u({
        uri: o().describe("Resource URI"),
        name: o().describe("Resource name"),
        mimeType: o().optional().describe("MIME type of the resource"),
        description: o().optional().describe("Resource description"),
        server: o().describe("Server that provides this resource"),
      }),
    ),
  );
function ae(e) {
  let { hasMcpInboundDoor: r } = import.meta.require("/$bunfs/root/chunk-6zc1hqm5.js");
  if (!Array.isArray(e) || !r()) return e;
  return e
    .filter(k)
    .map(({ uri: n, name: s, mimeType: a, description: C, server: M }) => ({
      uri: W("", n),
      name: W("", s),
      ...(typeof a === "string" && { mimeType: a }),
      ...(typeof C === "string" && { description: C }),
      server: W("", M),
    }));
}
function W(e, r) {
  return typeof r === "string" ? r : e;
}
var ZDe = Cn({
  registryToolId: "b4ef6274-a04b-5f40-b275-b33db66bf7bc",
  isConcurrencySafe() {
    return !0;
  },
  isReadOnly() {
    return !0;
  },
  toAutoClassifierInput(e) {
    return e.server ?? "";
  },
  shouldDefer: !0,
  name: zG,
  whenToUse: `When you are about to say what resources the configured MCP servers offer, or need a resource's URI to read with ${Wd}, use it; it lists resources, not a server's tools.`,
  aliases: ["ListMcpResources"],
  searchHint: "list resources from connected MCP servers",
  backgrounding: "never",
  maxResultSizeChars: 1e5,
  async description() {
    return vid;
  },
  async prompt() {
    return Eid;
  },
  get inputSchema() {
    return ne();
  },
  get outputSchema() {
    return ie();
  },
  create(e) {
    return {
      async call(r, n) {
        let { signal: s, toolUseId: a } = n,
          C = e.turnMcpClients.filter((l) => !xTn(l, e.agentId)),
          { server: M } = r,
          h = M ? jhe(C, M).map(x1r) : P1r(C, zG, e.permissions(), e).map(x1r);
        if (M && h.length === 0)
          throw new A(
            `Server "${M}" not found. Available servers: ${C.map((l) => l.name).join(", ")}`,
            "MCP server not found",
          );
        let T = U(h, pst) === 1 ? a : void 0,
          p = 0,
          x = [],
          g = [],
          D = await Promise.all(
            h.map(async (l, v) => {
              let _ = pst(l);
              if (_ && !M) return (p++, []);
              if (!wa(l) || (!l.capabilities?.resources && !_)) return [];
              let i = import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule(),
                z = (b) =>
                  i.ensureConnectedClient(l, {
                    signal: s,
                    context: "MCP resource listing",
                    toolUseId: b,
                  });
              try {
                await l2s(l, i);
                let b = await z(_ ? T : void 0);
                if (xTn(b, e.agentId)) return [];
                el().forgetResourcesAmongManyServers(Yr(b.name, b.config));
                let O = await gn(i.fetchResourcesForClient(b), s, () => new Ie());
                if (
                  (l.config.type === "claudeai-proxy" ||
                    (l.config.type === "http" && Vf(l.config.url))) &&
                  i.getDiscoveryFetchError(O) !== void 0
                ) {
                  let w = await z(void 0);
                  if (xTn(w, e.agentId)) return [];
                  if (w !== b) O = await gn(i.fetchResourcesForClient(w), s, () => new Ie());
                }
                let E = O.filter((w) => !RJn(w));
                if (E.length < O.length)
                  t(
                    `MCP server "${l.name}": ${O.length - E.length} MCP Apps UI resource(s) left out of ${zG}'s list for the model (a ui:// URI, or text/html with profile=mcp-app); ${Wd} can still read them by URI`,
                  );
                if (E.length > 0) g.push(l);
                return E;
              } catch (b) {
                if (!$e(b)) {
                  if ((fc(l.name, d(b)), _)) x[v] = { error: b };
                }
                return [];
              }
            }),
          );
        if (s.aborted) throw new Ie();
        for (let l of g) zde(bx(l), e.agentId);
        let R = D.flat(),
          L = x.find((l) => l !== void 0);
        if (L && R.length === 0) throw L.error;
        let N =
          p === 1
            ? "1 MCP server was not contacted by this listing, so its resources are"
            : `${p} MCP servers were not contacted by this listing, so their resources are`;
        return {
          data: R,
          ...(p > 0 && {
            newMessages: [
              Be({
                content: `${N} not shown above. To list one server's resources, call ${zG} with "server" set to a server's name (the <server> part of its mcp__<server>__<tool> tool names). That contacts the server, so do it only when its resources are actually needed. A server may turn out to have no resources.`,
                isMeta: !0,
              }),
            ],
          }),
          afterResultCommitted: () => {
            for (let l of g) rze(l.name, bx(l), e.agentId);
          },
        };
      },
    };
  },
  renderToolUseMessage(e) {
    return e.server ? `List MCP resources from server "${e.server}"` : "List all MCP resources";
  },
  userFacingName: () => "listMcpResources",
  stripForCreation: ae,
  mapToolResultToToolResultBlockParam(e, r) {
    if (!e || e.length === 0) return { tool_use_id: r, type: "tool_result", content: y6r };
    return { tool_use_id: r, type: "tool_result", content: y(e) };
  },
});
var B = { size: Qke, textToSanitize: 1048576 },
  ce = 16,
  ue = 256,
  le = 65536;
function K(e, r) {
  return {
    size: 0,
    maxSize: e,
    sixteenthsToSanitize: 0,
    maxSixteenthsToSanitize: 16 * r,
    nonAsciiUnits: 0,
    membersLeftOut: 0,
  };
}
function V(e = B.size, r = B.textToSanitize) {
  let n = K(e, r);
  return (s) => q(s, n);
}
function U1i(e = B.size, r = B.textToSanitize) {
  let n = K(e, r),
    s = K(e, r),
    a = !1;
  return (C) => {
    let { size: M, sixteenthsToSanitize: h, membersLeftOut: T } = n;
    if (a || !q(C, n)) return;
    let p = $H(C);
    if (n.sixteenthsToSanitize === h && n.membersLeftOut === T) (s.size += n.size - M), (a = !F(s));
    else a = !q(p, s);
    return a ? void 0 : p;
  };
}
function F(e) {
  return e.size <= e.maxSize && e.sixteenthsToSanitize <= e.maxSixteenthsToSanitize;
}
function q(e, r) {
  if (!F(r)) return !1;
  return ((r.size += ue), Y(e, r, !0));
}
function Y(e, r, n = !1, s = !1) {
  if (((r.size += ce), typeof e === "string")) ee(e, r, s);
  else if (Array.isArray(e)) {
    for (let a of e) if (!Y(a, r)) return !1;
  } else if (k(e))
    for (let a in e) {
      if (a === "__proto__") r.membersLeftOut++;
      if ((ee(a, r), !Y(e[a], r, !1, n && a === "name"))) return !1;
    }
  return F(r);
}
function ee(e, r, n = !1) {
  if (((r.size += e.length), !F(r) || vGt(e))) return;
  me(e, r, n);
}
function me(e, r, n) {
  if (n) {
    r.sixteenthsToSanitize += 16 * e.length;
    return;
  }
  r.sixteenthsToSanitize += e.length;
  for (let s = 0; s < e.length && F(r); s++) {
    let a = e.charCodeAt(s);
    if (a > 127 && (r.nonAsciiUnits++ < le || de()[a] === 1)) r.sixteenthsToSanitize += 15;
  }
}
var de = Dl(() => {
  let e = /[\p{M}\u1100-\u11ff\ua960-\ua97f\ud7b0-\udfff]/u;
  return Uint8Array.from({ length: 65536 }, (r, n) => {
    let s = String.fromCharCode(n);
    return e.test(s) || wln(s) !== s ? 1 : 0;
  });
});
function Z() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js");
}
function fe() {
  return Z().mcpSdkErrorClassificationModule();
}
function pe() {
  return Z().mcpClientModule();
}
function te() {
  return Z().mcpDirectoryReadModule();
}
var he = f(() =>
    u({
      server: o().describe("The MCP server name"),
      uri: o().describe("The directory resource URI to list"),
    }),
  ),
  ge = f(() =>
    u({
      resources: I(
        u({
          uri: o().describe("Child resource URI"),
          name: o().describe("Child resource name"),
          mimeType: o().optional().describe("Child MIME type"),
        }),
      ).describe(
        `Direct children of the directory resource. Subdirectories appear with mimeType "${zro}".`,
      ),
      error: o()
        .optional()
        .describe("Human-readable error when the server could not list the directory"),
    }),
  ),
  ye = "Directory listing is not enabled in this build.";
function oe(e) {
  if (!Yy()) return ye;
  {
    let r = e === void 0 ? void 0 : dat(e);
    if (r !== void 0) return `This directory was not listed. ${r}`;
  }
  return;
}
var Met = Cn({
  registryToolId: "8e41fb69-0208-5a60-b2b2-09d02c53e42a",
  isConcurrencySafe() {
    return !0;
  },
  isReadOnly() {
    return !0;
  },
  toAutoClassifierInput(e) {
    return `${e.server} ${e.uri}`;
  },
  suppressesAlwaysAllowRule() {
    return Q8e();
  },
  shouldDefer: !0,
  name: OB,
  whenToUse: `When you are about to list what is inside a directory resource on an MCP server, use it; it lists one level per call and works only on servers that support directory listing; for a file resource use ${Wd}.`,
  aliases: ["ReadMcpResourceDir"],
  searchHint: "list the children of an MCP directory resource",
  backgrounding: "never",
  maxResultSizeChars: 1e5,
  async description() {
    return ycd;
  },
  async prompt() {
    return _cd;
  },
  get inputSchema() {
    return he();
  },
  get outputSchema() {
    return ge();
  },
  create(e) {
    return {
      async checkPermissions(r) {
        let [n] = jhe(e.turnMcpClients, r.server);
        if (!Q8e() && !(n !== void 0 && dat(n) !== void 0))
          return { behavior: "allow", updatedInput: r };
        let s = oe(n);
        if (s !== void 0)
          return {
            behavior: "deny",
            message: s,
            decisionReason: { type: "other", reason: "directory listing off" },
          };
        if (n !== void 0) {
          let a = G(r.uri, await s2s(n, e.messages(), e.inheritedMcpSkillMessages())),
            C = G(r.uri, aHt(n.name, e.messages(), e.inheritedMcpSkillMessages()));
          if (a !== void 0 && a.error === void 0 && y(a) === y(C) && !Ptt(e.permissions()))
            return { behavior: "allow", updatedInput: r };
        }
        return { behavior: "passthrough", message: `${OB} requires permission.` };
      },
      async call(r, n) {
        let { signal: s } = n,
          a = e.turnMcpClients,
          { server: C, uri: M } = r,
          h = a2s(a, C);
        uGe(h, e.agentId);
        let T = oe(h);
        if (T !== void 0) return { data: { resources: [], error: T } };
        let p = pst(h);
        if (!p && !te().serverDeclaresDirectoryRead(h.capabilities))
          return {
            data: {
              resources: [],
              error: `Server "${h.name}" does not support directory listing.`,
            },
          };
        if (h.config.pluginSource)
          dK(h.config.pluginSource),
            bre(h.config.pluginSource, "mcp", { kind: "mcp-server", name: h.name });
        let x = AJn(h.name, M, e.messages(), e.inheritedMcpSkillMessages());
        if (x !== void 0) return { data: { resources: [], error: x } };
        zde(bx(h), e.agentId);
        let g = G(M, aHt(h.name, e.messages(), e.inheritedMcpSkillMessages()));
        if (g !== void 0)
          return {
            data: g,
            ...(g.resources.length > 0 && {
              afterResultCommitted: () => rze(h.name, bx(h), e.agentId),
            }),
          };
        if (p)
          return {
            data: {
              resources: [],
              error: `Server "${h.name}" is not connected yet, so this tool cannot tell if it supports directory listing. First call ${zG} with "server" set to "${h.name}". Then call this tool again.`,
            },
          };
        let D = await pe().ensureConnectedClient(h, {
          signal: s,
          context: "MCP resource directory read",
        });
        uGe(D, e.agentId);
        let R;
        try {
          R = await te().readMcpDirectory(D, M, s);
        } catch (v) {
          if (s.aborted) throw new Ie();
          let _ = fe();
          if (_.isMcpNotADirectoryError(v))
            return (
              fc(
                h.name,
                `resources/directory/read returned ${_.getMcpErrorCode(v)} \u2014 not a directory`,
              ),
              {
                data: {
                  resources: [],
                  error: `Not a directory resource: ${M}. If it is a file resource, use ${Wd} instead.`,
                },
              }
            );
          throw v;
        }
        let L = V(),
          N = V(),
          l = (
            await bYe(R, (v) => {
              if (!L([v.uri, v.name, v.mimeType])) return [];
              let _ = {
                uri: o_(v.uri),
                name: $H(v.name),
                mimeType: v.mimeType !== void 0 ? $H(v.mimeType) : void 0,
              };
              return N([_.uri, _.name, _.mimeType]) ? [_] : [];
            })
          ).flat();
        if (l.length < R.length)
          return (
            fc(h.name, $Vn("directory entries", R.length, R.length)),
            { data: { resources: [], error: `The listing of ${M} is too large to read.` } }
          );
        return {
          data: { resources: l },
          ...(l.length > 0 && { afterResultCommitted: () => rze(D.name, bx(h), e.agentId) }),
        };
      },
    };
  },
  renderToolUseMessage(e) {
    if (!e.uri || !e.server) return null;
    return `List directory resource "${e.uri}" from server "${e.server}"`;
  },
  userFacingName() {
    return "readMcpResourceDir";
  },
  mapToolResultToToolResultBlockParam(e, r) {
    if (e.error) return { tool_use_id: r, type: "tool_result", content: e.error };
    let n = e.resources
        .map((a) => `${a.name}${a.mimeType === zro ? "/" : ""}`)
        .join(`
`),
      s =
        e.resources.length > 0
          ? `Directory listing (${e.resources.length} ${P(e.resources.length, "entry", "entries")}):
${n}`
          : "Directory is empty.";
    return {
      tool_use_id: r,
      type: "tool_result",
      content: `${s}

${y(e)}`,
    };
  },
});
function G(e, r) {
  if (r.length === 0) return;
  if (Buffer.byteLength(e) > cGe)
    return {
      resources: [],
      error: `An address of ${Buffer.byteLength(e)} bytes: This directory was not read, because its address is longer than ${cGe} bytes. While a skill from this server is loaded, this app reads a directory only at an address of ${cGe} bytes or less.${r.map((s) => D7t(s.skillName)).join("")}`,
    };
  if (!r.some((s) => e === s.root || e.startsWith(`${s.root}/`))) {
    let s = r.filter((a) => Nia(`${e}/`, a.root));
    if (s.length > 0)
      return {
        resources: [],
        error: `${qG(e)}: This directory was not read, because its address begins with another spelling of the address of this skill. Write that part exactly as the skill writes it.${s.map((a) => D7t(a.skillName)).join("")}`,
      };
    return v1r(e)
      ? void 0
      : {
          resources: [],
          error: `${qG(e)}: This directory was not read, because its address is not a valid URL. While a skill from this server is loaded, this app reads a directory only at a valid URL. Write the address as the server or the skill gives it.${r.map((a) => D7t(a.skillName)).join("")}`,
        };
  }
  let n = c5l(e, r);
  if (n === void 0)
    return {
      resources: [],
      error: `${qG(e)} is not a directory of any skill loaded from this server: no loaded skill lists a file under it. If it is a file, use ${Wd} instead.`,
    };
  return {
    resources: n.map((s) => ({
      uri: o_(s.uri),
      name: rf(s.uri.slice(s.uri.lastIndexOf("/") + 1)),
      ...(s.isDirectory && { mimeType: zro }),
    })),
  };
}
function B1i(e) {
  if (e !== void 0) e.callsInProgress = (e.callsInProgress ?? 0) + 1;
}
function j1i(e) {
  if (e === void 0) return;
  if (((e.callsInProgress = (e.callsInProgress ?? 1) - 1), e.callsInProgress === 0)) {
    let r = e.onCallsIdle;
    (e.onCallsIdle = void 0), r?.();
  }
}
function zCs(e) {
  B1i(e);
  let r = !0;
  return {
    [Symbol.dispose]() {
      if (r) (r = !1), j1i(e);
    },
  };
}
function J() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js");
}
function Se() {
  return J().mcpSdkErrorClassificationModule();
}
function H() {
  return J().mcpClientModule();
}
function Ce() {
  return J().mcpDirectoryReadModule();
}
var Me = f(() =>
    u({
      server: o().describe("The MCP server name"),
      uri: o().describe("The resource URI to read"),
    }),
  ),
  Re = f(() =>
    u({
      contents: I(
        u({
          uri: o().describe("Resource URI"),
          mimeType: o().optional().describe("MIME type of the content"),
          text: o().optional().describe("Text content of the resource"),
          blobSavedTo: o().optional().describe("Path where binary blob content was saved"),
        }),
      ),
      error: o()
        .optional()
        .describe("Human-readable error when the server could not read the resource"),
    }),
  ),
  ZAe = Cn({
    registryToolId: "71b9d87b-3914-5d53-9a84-c5af6fbc6d68",
    isConcurrencySafe() {
      return !0;
    },
    isReadOnly() {
      return !0;
    },
    toAutoClassifierInput(e) {
      return `${e.server} ${e.uri}`;
    },
    suppressesAlwaysAllowRule() {
      return Q8e();
    },
    shouldDefer: !0,
    name: Wd,
    whenToUse: `When you are about to read the contents of one resource on an MCP server and you know the server name and the resource URI, use it; to find URIs use ${zG}, and for a directory resource use ${OB}.`,
    aliases: ["ReadMcpResource"],
    searchHint: "read a specific MCP resource by URI",
    backgrounding: "never",
    maxResultSizeChars: 1e5,
    async description() {
      return Scd;
    },
    async prompt() {
      return wcd;
    },
    get inputSchema() {
      return Me();
    },
    get outputSchema() {
      return Re();
    },
    create(e) {
      return {
        async checkPermissions(r) {
          let [n] = jhe(e.turnMcpClients, r.server),
            s = n === void 0 ? void 0 : dat(n);
          if (n !== void 0 && s !== void 0) {
            let C = CJn(r.uri, aHt(n.name, e.messages(), e.inheritedMcpSkillMessages()), !1);
            if (C.case === "unlisted" && C.reason === "unlisted")
              return {
                behavior: "deny",
                message: `This file was not read. ${s}`,
                decisionReason: { type: "other", reason: "MCP skills of this server turned off" },
              };
          }
          if (!Q8e()) return { behavior: "allow", updatedInput: r };
          let a = n === void 0 ? [] : await s2s(n, e.messages(), e.inheritedMcpSkillMessages());
          if (n !== void 0 && CJn(r.uri, a, iie(n)).case === "listed" && !Ptt(e.permissions()))
            return { behavior: "allow", updatedInput: r };
          return { behavior: "passthrough", message: `${Wd} requires permission.` };
        },
        async call(r, n) {
          let { signal: s, toolUseId: a } = n,
            { turnMcpClients: C, storageV5: M } = e,
            { server: h, uri: T } = r,
            p = a2s(C, h);
          if ((uGe(p, e.agentId), p.config.pluginSource))
            dK(p.config.pluginSource),
              bre(p.config.pluginSource, "mcp", { kind: "mcp-server", name: p.name });
          let x = AJn(p.name, T, e.messages(), e.inheritedMcpSkillMessages());
          if (x !== void 0) return { data: { contents: [], error: x } };
          await l2s(p, H()), zde(bx(p), e.agentId);
          let g = await H().ensureConnectedClient(p, {
            signal: s,
            context: "MCP resource read",
            toolUseId: pst(p) ? a : void 0,
          });
          if ((uGe(g, e.agentId), pst(p) && !g.capabilities?.resources)) throw Uia(p.name);
          let D = aHt(g.name, e.messages(), e.inheritedMcpSkillMessages()),
            R = CJn(T, D, iie(p)),
            L = async (i, z) => ({
              contents: [],
              error: await l5l({
                connected: x8(g, p.config),
                skills: i,
                uri: T,
                reason: z,
                signal: s,
              }),
            });
          if (R.case === "unlisted") return { data: await L(R.skills, R.reason) };
          let N = pQr(g.config, n.toolUseId),
            l;
          try {
            l = await Rrt(g, T, { signal: s }, N).catch(async (i) => {
              if (
                N === void 0 ||
                !V_n(i) ||
                n.parentMessage === void 0 ||
                n.runEngine === void 0 ||
                (yk(g.name) && UL(g.config))
              )
                throw i;
              using z = zCs(g.transportErrorState);
              let { parentMessage: b, timing: O } = n,
                E,
                w;
              await n.runEngine(({ toolUseContext: j, canUseTool: Q }) => {
                if (
                  Q === void 0 ||
                  !H().ccrRetroactiveAskCanPrompt(j) ||
                  (Fy() && Fy() !== "stdio") ||
                  !S("tengu_mcp_proxy_needs_approval_retry", !0)
                )
                  throw i;
                return MRr({
                  toolUseContext: j,
                  canUseTool: Q,
                  tool: ZAe,
                  args: { server: g.name, uri: T },
                  parentMessage: b,
                  toolUseId: N,
                  fullyQualifiedName: Wd,
                  connector: g.name,
                  error: i,
                  signal: s,
                  onAwaitingUserInput: (se) => {
                    if (se) (E = ez()), (w = O?.mark("approval"));
                    else w?.(), E?.();
                  },
                });
              }, {});
              try {
                let j = await Rrt(g, T, { signal: s }, N);
                return (c("mcp_ccr_needs_approval"), j);
              } catch (j) {
                if (!s.aborted) m("mcp_ccr_needs_approval", "retry_failed");
                throw j;
              }
            });
          } catch (i) {
            if (s.aborted) throw new Ie();
            let z = Se();
            if (z.isMcpMethodNotFoundError(i))
              return (
                fc(
                  p.name,
                  "resources/read returned -32601 MethodNotFound \u2014 server advertises resources but does not implement reads",
                ),
                {
                  data: {
                    contents: [],
                    error: `Server "${p.name}" advertises resource support but does not implement resource reads.`,
                  },
                }
              );
            if (z.isMcpResourceNotFoundError(i)) {
              if (
                (fc(
                  p.name,
                  `resources/read returned ${z.getMcpErrorCode(i)} \u2014 resource not found`,
                ),
                H().invalidateMcpResourceListCaches(g),
                R.case === "listed")
              )
                return { data: await L(R.skills, "not_found") };
              let b = Ce().serverDeclaresDirectoryRead(g.capabilities)
                ? ` If the URI is a directory resource, use ${OB} instead.`
                : "";
              return {
                data: {
                  contents: [],
                  error: `Resource not found: ${T} \u2014 it may have been deleted or the URI is stale. Re-run ${zG} to refresh.${b}`,
                },
              };
            }
            throw i;
          }
          let v = l.contents;
          if (R.case === "listed") {
            let i = R1r(l.contents, T, R.rows);
            if (!i.ok) return { data: await L(R.skills, i.reason) };
            c("skill_mcp_read"), (v = [i.item]);
          } else {
            let i = C1r(l.contents, D);
            if (i.length > 0) return { data: await L(i, "other_address") };
          }
          let _ = await Promise.all(
            v.map(async (i, z) => {
              if ("text" in i) return { uri: i.uri, mimeType: i.mimeType, text: i.text };
              if (!("blob" in i) || typeof i.blob !== "string")
                return { uri: i.uri, mimeType: i.mimeType };
              let b = `mcp-resource-${Date.now()}-${z}-${Math.random().toString(36).slice(2, 8)}`,
                O = Buffer.from(i.blob, "base64"),
                E = rst(O, i.mimeType),
                w = await bxe(O, E, b, void 0, M);
              if ("error" in w) {
                if (oE() !== void 0)
                  return {
                    uri: i.uri,
                    mimeType: E,
                    text: VAn(E, Buffer.byteLength(i.blob, "base64"), w.notSavedReason),
                  };
                return {
                  uri: i.uri,
                  mimeType: E,
                  text: `Binary content could not be saved to disk: ${w.error}`,
                };
              }
              return {
                uri: i.uri,
                mimeType: E,
                blobSavedTo: w.filepath,
                text: KAn(w.filepath, E, w.size, `[Resource from ${p.name} at ${i.uri}] `),
              };
            }),
          );
          return {
            data: { contents: _ },
            ...(_.length > 0 && { afterResultCommitted: () => rze(g.name, bx(p), e.agentId) }),
          };
        },
      };
    },
    renderToolUseMessage(e) {
      if (!e.uri || !e.server) return null;
      return `Read resource "${e.uri}" from server "${e.server}"`;
    },
    userFacingName() {
      return "readMcpResource";
    },
    mapToolResultToToolResultBlockParam(e, r) {
      if (e.error) return { tool_use_id: r, type: "tool_result", content: e.error };
      return { tool_use_id: r, type: "tool_result", content: y(e) };
    },
  });
export { ZDe, U1i, Met, B1i, j1i, zCs, ZAe };
