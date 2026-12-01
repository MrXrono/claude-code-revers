// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SU } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, ce, x, I, Te, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { QA, gm } from "/$bunfs/root/chunk-c06abttg.js";
import { Zjo } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { VTr, wqn } from "/$bunfs/root/chunk-8kvfnpmf.js";
import { gXt } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { VSt, Ex, xbe, mK, TN } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { KTr } from "/$bunfs/root/chunk-b0aebqge.js";
import { iyn } from "/$bunfs/root/chunk-az2d84zr.js";
import { aAr, lAr, aAl, pyn, dAr } from "/$bunfs/root/chunk-dsq13ze4.js";
import { Jq, i$, Uhe } from "/$bunfs/root/chunk-cm7q9ne9.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { isAbsolute as E, normalize as O, parse as z, sep as C } from "path";
function g(
  { path: e, code: n, resolved: i },
  {
    words: { nothingDone: r },
    maxFileBytes: s,
    toolPermissionContext: a,
    workingFolderElsewhere: c,
  },
) {
  if (pyn(n)) return dAr(e, n, s, r);
  switch (n) {
    case "path_rejected": {
      let p = O(e);
      return gXt(p) === void 0 &&
        [e, p].some((h) => {
          let _ = h.slice(z(h).root.length).split(C).join("/").replace(/^\/+/, "");
          return !xbe(_) && ![_, ...VSt(_)].some(E) && (Ex(_) || TN(_) || mK(_));
        })
        ? { error: aAr(e, { isRemoteMode: !1 }, r), code: n }
        : { error: aAl(e, c?.(), r) ?? lAr(e, a, r), code: n };
    }
    case "resolves_elsewhere": {
      let p = i !== void 0 && /^[\x20\x21\x23-\x7e]+$/.test(i) ? i : void 0;
      return {
        error: `Cannot attach "${e}": it resolves to another path${p === void 0 ? ", through a link or a name that is stored otherwise" : `, "${p}"`}. A file is attached only by the path it resolves to, so that the path that is approved names the file that is sent. If that is the file you mean, call again with ${p === void 0 ? "the path it resolves to" : "that path"}. ${r}`,
        code: n,
      };
    }
    case "name_direction":
      return {
        error: `Cannot attach "${e}": its name contains a character that changes text direction. Rename it, or copy it under another name. ${r}`,
        code: n,
      };
    case "too_large_total":
      return {
        error: `Cannot attach "${e}": the files of this call are too large together. Attach fewer or smaller files. ${r}`,
        code: n,
      };
    case "changed":
      return { error: `"${e}" changed while it was being attached. ${r} Try again.`, code: n };
    case "canceled":
      return { error: `Attaching files was interrupted. ${r}`, code: n };
    case "policy_denied":
      return {
        error: `This organization's policy does not allow attaching files here. ${r}`,
        code: n,
      };
    case "repo_rules_unread":
      return {
        error: `This session's cloud environment could not read the repository's permission rules, so the files were not attached. ${r} Retrying won't help: tell the user that .claude/settings.json or .claude/settings.local.json may have to be fixed or removed.`,
        code: n,
      };
    case "uploads_off":
      return {
        error: `Attaching files here is no longer allowed in this session. Tell the user; do not retry. ${r}`,
        code: n,
      };
    case "rule_not_applicable":
    case "container_too_old":
    case "no_container":
    case "egress_blocked":
    case "essential_traffic":
      return { error: `Files cannot be attached in this session. ${r}`, code: n };
    case "policy_pending":
    case "container_unreachable":
    case "no_answer":
    case "put_hash_mismatch":
    case "put_refused":
    case "put_already_used":
    case "put_expired":
    case "put_size_mismatch":
    case "put_busy":
    case "put_failed":
    case "put_bad_answer":
    case "put_network":
      return { error: `The files could not be attached. ${r} Try again.`, code: n };
    case "bad_answer":
    case "no_server_policy":
    case "policy_unread":
    case "put_url_refused":
    case "put_header_refused":
      return { error: `The files could not be attached. ${r}`, code: n };
    default:
      return { error: `The files could not be attached. ${r}`, code: "unexpected" };
  }
}
var M = 300;
function sPo(e) {
  return (
    e instanceof gm ||
    e instanceof QA ||
    (e instanceof Error &&
      (e.name === "McpError" || e.name === "ProtocolError") &&
      "code" in e &&
      typeof e.code === "number")
  );
}
var j = f(() =>
  u({
    arguments: Ne({ slug: o().min(1).max(256).optional() }).optional(),
    files: I(
      u({
        sha256: o().regex(gh),
        uri: o().min(1).max(2048),
        upload: u({
          url: o().min(1).max(2048),
          method: x("PUT"),
          headers: Te(o(), o()),
          expiresAt: ce().optional(),
        }).optional(),
      }),
    ),
  }),
);
function zTl(e, n, i, r) {
  let s = k(e, n, i);
  if (s === void 0 || "error" in s) return s;
  let a = KTr(
    r,
    s.paths.flatMap((c) => Ca(c) ?? []),
  );
  return a === null
    ? void 0
    : {
        error: `The Edit or Write of ${a} sent earlier in the same response did not apply (its own result says why), so no file was sent. Settle that change first (correct it, or leave the file as it is if the change was declined), then call ${i.tool} again. ${i.nothingDone}`,
        code: "write_failed_same_response",
      };
}
function ryn(e) {
  return e === void 0 || e === null || e === "";
}
async function KWi(e) {
  let n = await VWi(e);
  if (n === void 0 || "error" in n) return n ?? {};
  let i = await qWi(e, n);
  return i.error === void 0 ? { input: n.input } : i;
}
async function VWi(e) {
  let { input: n, schema: i, words: r } = e,
    s;
  try {
    let a = k(n, i, r);
    if (a === void 0) return;
    s = "error" in a ? a : await P(e, a);
  } catch (a) {
    Jq(
      new A(
        `MCP file inputs: checking or granting the files of a call failed unexpectedly (${i$(a)})`,
        "MCP file inputs: checking or granting the files of a call failed unexpectedly",
      ),
      a,
    ),
      (s = R(r));
  }
  return s;
}
async function qWi(e, n) {
  let { words: i } = e,
    r;
  try {
    let s = e.gate();
    if (
      ((r = s === void 0 ? await T(e, n) : g({ path: L(n.files, 0).path, code: s }, e)),
      r?.code === "put_expired")
    ) {
      let a = await P(
          { ...e, input: n.input, slugFor: void 0 },
          { entries: [], paths: n.files.map((p) => p.path) },
        ),
        c = "error" in a ? void 0 : n.files.find((p, h) => !Lt(p, a.files[h]));
      r =
        "error" in a
          ? a
          : c === void 0
            ? await T(e, a)
            : g(
                {
                  path: c.path,
                  code: a.files.some((p) => Lt({ ...p, uri: c.uri }, c)) ? "bad_answer" : "changed",
                },
                e,
              );
    }
  } catch (s) {
    Jq(
      new A(
        `MCP file inputs: sending the granted files of a call failed unexpectedly (${i$(s)})`,
        "MCP file inputs: sending the granted files of a call failed unexpectedly",
      ),
      s,
    ),
      (r = R(i));
  }
  return r ?? {};
}
async function P(e, { entries: n, paths: i }) {
  let { words: r, files: s, signal: a } = e,
    c = i[0],
    p = e.gate();
  if (p !== void 0) return g({ path: c, code: p }, e);
  let h = [];
  for (let l of await s.hash(i, a)) {
    if ("code" in l) return g(l, e);
    h.push(l);
  }
  if (h.length !== i.length || h.some((l, m) => l.path !== i[m]))
    return g({ path: c, code: "bad_answer" }, e);
  let _ = await e.slugFor?.(h),
    F = _ !== void 0 && ryn(e.input.slug) ? { ...e.input, slug: _ } : e.input;
  if (a.aborted) return g({ path: c, code: "canceled" }, e);
  let S;
  try {
    S = await e.authorize({
      for_tool: r.tool,
      ...(typeof F.slug === "string" && { slug: F.slug }),
      files: h.map(({ name: l, size: m, sha256: y }) => ({ name: l, size: m, sha256: y })),
    });
  } catch (l) {
    if (a.aborted) return g({ path: c, code: "canceled" }, e);
    t(
      sPo(l)
        ? `[file inputs] ${iyn} failed: ${d(l)}`
        : `[file inputs] ${iyn} failed (${Uhe(l)}); its text is not logged, as it can name a file`,
      { level: "error" },
    );
    let m = l instanceof gm || l instanceof QA ? SU(d(l).trim(), M) : "";
    return {
      error: `The files could not be attached${m === "" ? "." : `: ${m}${/[.!?\u2026]$/.test(m) ? "" : "."}`} ${r.nothingDone}`,
      code: "authorize_failed",
    };
  }
  if (a.aborted) return g({ path: c, code: "canceled" }, e);
  let w = j().safeParse(S);
  if (
    !w.success ||
    w.data.files.length !== h.length ||
    w.data.files.some((l, m) => l.sha256 !== L(h, m).sha256)
  )
    return {
      error: `The files could not be attached. ${r.nothingDone}`,
      code: "authorize_bad_answer",
    };
  let b = w.data.files.flatMap(({ upload: l }) => (l === void 0 ? [] : [Zjo(l.expiresAt)]));
  return {
    ...(e.uploadsMayOverlap === !0 &&
      b.length > 0 &&
      b.every((l) => l !== void 0) && { togetherUntilMs: Math.min(...b) }),
    input: {
      ...w.data.arguments,
      ...F,
      ...(ryn(F.slug) && w.data.arguments),
      [r.arg]: v(n, r, (l) => L(w.data.files, l).uri),
    },
    files: h.map((l, m) => ({ ...l, uri: L(w.data.files, m).uri })),
    toSend: w.data.files.flatMap(({ upload: l, sha256: m }, y) =>
      l === void 0 ? [] : [{ path: i[y], sha256: m, url: l.url, headers: l.headers }],
    ),
  };
}
async function T(e, { toSend: n, togetherUntilMs: i }) {
  let r = await e.files.put(n, e.signal, i),
    s = r.find((a) => "code" in a);
  if (s !== void 0) return g(s, e);
  return r.length !== n.length || e.signal.aborted
    ? g({ path: n[0]?.path ?? "", code: e.signal.aborted ? "canceled" : "bad_answer" }, e)
    : void 0;
}
function R({ nothingDone: e }) {
  return { error: `The files could not be attached. ${e}`, code: "unexpected" };
}
function k(e, n, i) {
  let r = e[i.arg];
  if (r === void 0 || r === null || (Array.isArray(r) && r.length === 0)) return;
  let s = wqn(r, i);
  if (!Array.isArray(s)) return s;
  let a = [r].flat(),
    c = VTr(e, n, i);
  return c === void 0
    ? { entries: a, paths: s }
    : {
        error: `Cannot call ${i.tool} with these arguments: ${c.listed}.${c.takes} ${i.nothingDone}`,
        code: "input_schema",
      };
}
function v(e, { local: n, ref: i }, r) {
  return e.map((s, a) => {
    if (!Oe(s)) return s;
    let { [n]: c, ...p } = s;
    return { ...p, [i]: r(a) };
  });
}
export { sPo, zTl, ryn, KWi, VWi, qWi };
