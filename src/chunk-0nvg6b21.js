// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K, r_ } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { lCe, P8, a6e } from "/$bunfs/root/chunk-n4n7f22f.js";
import { m$e, Mbd, Gx } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Rht } from "/$bunfs/root/chunk-dh335ww1.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S, eO } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Lt, ND, eP, yV, Mfo } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xlt, uY } from "/$bunfs/root/chunk-c06abttg.js";
import { tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { lqr } from "/$bunfs/root/chunk-m1mfp47x.js";
import { _d } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { yTl } from "/$bunfs/root/chunk-1t3bmyt8.js";
import { fPo } from "/$bunfs/root/chunk-msk8y6m3.js";
import { syn } from "/$bunfs/root/chunk-3dtyztqz.js";
import { OWi, FTr, MWi } from "/$bunfs/root/chunk-0xh9b8b0.js";
import { sPo, zTl, ryn, KWi, VWi, qWi } from "/$bunfs/root/chunk-am90tptm.js";
import { ast } from "/$bunfs/root/chunk-p1rnvzex.js";
import { Pht, Sqn, iPo } from "/$bunfs/root/chunk-df938920.js";
import { iyn } from "/$bunfs/root/chunk-az2d84zr.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
import { rAr, sAr, mPo } from "/$bunfs/root/chunk-dsq13ze4.js";
import { MYl } from "/$bunfs/root/chunk-1t400mez.js";
import { Ien } from "/$bunfs/root/chunk-zhskec17.js";
import { nve } from "/$bunfs/root/chunk-jt0q412w.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { posix as h } from "path";
var v = [
  [Mfo, "home_claude"],
  [eP, "outputs"],
  [yV, "outputs"],
  [ND, "uploads"],
];
function gLd(e) {
  let n = h.normalize(e);
  return v.find(([o]) => n.startsWith(o + h.sep))?.[1] ?? "other";
}
function g(e, n) {
  let o = syn(e.meta);
  if (o === void 0) return;
  let { client: r } = e,
    i = K() ? P8.peek(n)?.host : void 0,
    d = K()
      ? a6e(i, r)
      : r.config.scope === "claudeai" || m$e(r.config) !== void 0 || eO(r.config)
        ? ast.find((u) => nve(r, u))
        : void 0;
  if (d === void 0 || !S("tengu_walnut_tiller", !0)) return;
  return {
    fileInput: {
      tool: e.name,
      arg: o.arg,
      feature: "mcp_file_input_upload",
      local: o.local,
      ref: o.ref,
      refWord: o.ref,
      maxFiles: Pht,
      nothingDone: `${e.name} was not called.`,
    },
    server: d,
    host: i,
  };
}
async function B2d(e, n, ...[o, r]) {
  let i = n ? await n(o, r) : { result: !0 },
    d = i.result ? g(e, r.session) : void 0,
    u = d && zTl(o, e.schema, d.fileInput, r);
  if (u === void 0) return i;
  return (T(u.code), { result: !1, message: u.error, errorCode: 2 });
}
async function CWi(e) {
  let n = g(e.listed, e.session);
  if (n === void 0) return e.input;
  let o = {},
    r = w(e, n, o),
    { fileInput: i } = n,
    d = MWi(e.session, e.toolUseId),
    u = d !== void 0 && Lt(d.input, e.input),
    s,
    y = n.server.serverId === Gx ? Rht.peek(e.session) : void 0;
  if (u)
    await y?.filesHashed?.(e.toolUseId, d.files), (s = { ...(await qWi(r, d)), input: e.input });
  else if (d !== void 0)
    s = {
      error: `The arguments of this call changed while it waited for approval. Call ${i.tool} again, giving each file by its "${i.local}". ${i.nothingDone}`,
      code: "input_changed",
    };
  else {
    let f;
    if (
      ((s = await KWi({
        ...r,
        slugFor: async (_) => (f = await y?.filesHashed?.(e.toolUseId, _)),
      })),
      s.error !== void 0)
    ) {
      let _ = f !== void 0 && s.error.includes("HTTP 404");
      if ((y?.reservedPageLeft?.(e.toolUseId, _), _))
        (o.facts = void 0),
          (s = await KWi({
            ...r,
            slugFor: async (l) => {
              await y?.filesHashed?.(e.toolUseId, l);
              return;
            },
          }));
    }
  }
  if (s.error !== void 0) {
    let f = e.allowGivenBy?.toolUseId === e.toolUseId ? e.allowGivenBy?.approver : void 0,
      _ = e.permissionPhase?.pipeline?.result,
      l =
        f === "hook" || f === "classifier"
          ? f
          : f === "user"
            ? "host_prompt"
            : _?.behavior === "ask"
              ? "prompt"
              : void 0,
      F = {
        ...o.facts,
        ...(l !== void 0 && { approved_by: p(l) }),
        decisionReasonType: p(_?.decisionReason?.type ?? "unknown"),
      };
    throw (
      T(s.code, { ...F, permissionMode: p(e.toolPermissionContext.mode) }),
      new Xlt(s.error, s.code ?? "unexpected", F)
    );
  }
  if (s.input === void 0) return e.input;
  return (c("mcp_file_input_upload"), s.input);
}
function j2d(e) {
  let n = g(e.listed, e.session),
    o = n && e.input[n.fileInput.arg];
  if (n === void 0 || !Array.isArray(o) || !o.some((i) => Oe(i) && n.fileInput.local in i)) return;
  let r = async (i, d) => {
    let u = {},
      s = await VWi(w({ ...e, input: i }, n, u));
    if (s === void 0 || "error" in s)
      return (
        T(s?.code, {
          ...u.facts,
          ...(d !== void 0 && { approved_by: p(d) }),
          permissionMode: p(e.toolPermissionContext.mode),
        }),
        { error: s?.error ?? `${n.fileInput.tool} names no files.` }
      );
    let y = MYl(s.files);
    return (
      OWi(e.session, e.toolUseId, s),
      {
        input: s.input,
        description: y,
        release: async () => FTr(e.session, e.toolUseId),
        files: s.files.map(({ path: f, sha256: _ }) => ({ sha256: _, folder: gLd(f) })),
      }
    );
  };
  return {
    prepare: () => r(e.input),
    prepareAgain: ({ slug: i }) =>
      r(
        !ryn(e.input.slug) || typeof i !== "string" || i === "" ? e.input : { ...e.input, slug: i },
        "host_prompt",
      ),
  };
}
function w(
  {
    listed: e,
    input: n,
    toolPermissionContext: o,
    callTool: r,
    signal: i,
    toolUseId: d,
    nobodyAsked: u,
  },
  { fileInput: s, server: y, host: f },
  _,
) {
  return {
    input: n,
    schema: e.schema,
    words: s,
    maxFileBytes: Sqn,
    toolPermissionContext: o,
    workingFolderElsewhere: () => (f === void 0 ? void 0 : r_()?.directory?.path),
    gate: () => {
      let l = tl(y.policy);
      if (l !== null)
        return l === "cache_miss" || l === "route_missing" ? "policy_unread" : "policy_denied";
      if (!Mbd(e.client.config)) return "uploads_off";
      return (
        E2() ??
        (f?.ruleItCannotApply(o) === void 0
          ? f === void 0 || IRs({ serverName: e.client.name, toolName: e.name }, o)
            ? void 0
            : "no_server_policy"
          : "rule_not_applicable")
      );
    },
    files:
      f?.files ??
      fPo({
        screen: async (l) => {
          try {
            return await rAr(l, o);
          } catch (F) {
            (_.facts = mPo(l, sAr(F), o)),
              t(
                `[file inputs] a path was rejected: ${F instanceof A ? F.telemetryMessage : "not readable"}`,
              );
            return;
          }
        },
        maxFileBytes: Sqn,
        maxTotalBytes: iPo,
        uploadPathPrefix: y.uploadPathPrefix,
        namesResolvedPaths: !0,
        acceptsOwnJobTmp: y.acceptsOwnJobTmp,
        onRejectedPastScreen: (l, F) => {
          _.facts = mPo(l, F, o);
        },
        onPutRequestError: (l) => {
          _.facts = l;
        },
      }),
    uploadsMayOverlap: y.toolsWhoseUploadsMayOverlap.includes(e.name),
    authorize: (l) => {
      let F = performance.now();
      return yTl(d, iyn, () => P(r, l, i), u === !0 ? { [lCe]: !0 } : void 0).catch((I) => {
        throw (
          (_.facts = lqr(I, F)),
          sPo(I)
            ? I
            : new A(_d(I, e.client.config), "MCP tool file input: the ask of the server failed")
        );
      });
    },
    signal: i,
  };
}
function IRs(e, { alwaysAllowRules: n, alwaysAskRules: o, alwaysDenyRules: r }) {
  let i = go(e.serverName, e.toolName);
  return [n, o, r].some((d) =>
    (d.mcpServerPolicy ?? []).some((u) => u === i || Ien(u, { name: i, mcpInfo: e })),
  );
}
async function P(e, n, o) {
  try {
    return await e(iyn, n);
  } catch (r) {
    if (!(r instanceof uY)) throw r;
    a("mcp_session_recovery", r.expiryKind);
  }
  try {
    let r = await e(iyn, n);
    return (c("mcp_session_recovery"), r);
  } catch (r) {
    if (r instanceof uY) m("mcp_session_recovery", "session_retry_exhausted");
    else if (!o.aborted) m("mcp_session_recovery", "retry_failed_other");
    throw r;
  }
}
function T(e, n) {
  if (
    (t(`[file inputs] not attached: ${e ?? "unexpected"}`),
    e === "input_schema" || e === "resolves_elsewhere" || e === "write_failed_same_response")
  )
    a("mcp_file_input_upload", e);
  else if (e !== "canceled") m("mcp_file_input_upload", e ?? "unexpected", n);
}
export { gLd, B2d, CWi, j2d, IRs };
