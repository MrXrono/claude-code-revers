// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { bc, S, K4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Vf } from "/$bunfs/root/chunk-pxm1nak9.js";
import { e1 } from "/$bunfs/root/chunk-we8hdwty.js";
import { cb } from "/$bunfs/root/chunk-x9w33qz0.js";
import { VTr, wqn } from "/$bunfs/root/chunk-8kvfnpmf.js";
import { aYe, AHt, KSt, pxe } from "/$bunfs/root/chunk-0mx68xqb.js";
import { fE, pE } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { $Wl, UWl, $vn, WWl, e9t, _3e, H_t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
import { pPo, dIt, uyn, aAr, lAr, fyn, HGi, pyn, dAr } from "/$bunfs/root/chunk-dsq13ze4.js";
import { nXt, bGe, rla, Tjr } from "/$bunfs/root/chunk-aamye81m.js";
import { mHe, fxe } from "/$bunfs/root/chunk-1t400mez.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { posix as re } from "path";
var ne = 20,
  P = bGe,
  Y = 3600,
  oe = 2700000,
  O = 600000,
  W = {
    arg: "files",
    feature: "managed_agents_task_file_upload",
    local: "path",
    ref: "file_id",
    refWord: "id",
    maxFiles: ne,
  },
  R = {
    start_task: {
      words: { ...W, tool: "start_task", nothingDone: "No task was started." },
      withoutFiles: "Start the task without files.",
      offerWithoutFiles: "start the task without files",
      offerWithoutTheFiles: "start the task without the files",
      withoutThisFile: "Start the task without this file",
      offerWithoutThisFile: "start the task without this file",
      wordsArg: "task_description",
    },
    update_task: {
      words: { ...W, tool: "update_task", nothingDone: "Nothing was sent to the task." },
      withoutFiles: "Send the update without files.",
      offerWithoutFiles: "send the update without files",
      offerWithoutTheFiles: "send the update without the files",
      withoutThisFile: "Send the update without this file",
      offerWithoutThisFile: "send the update without this file",
      wordsArg: "update_instructions",
    },
  };
function I(r, e) {
  let n = K(),
    o = n ? WWl.peek(e)?.host : void 0;
  if (!(n ? o !== void 0 && e9t(o, r) : H_t(r)) || !S("tengu_twinkling_cosmos", !1)) return;
  return { host: o };
}
async function _Gd(r, e, n, o, u, h) {
  let l = n.files;
  if (!Array.isArray(l) || l.length === 0) return {};
  let p = R[e],
    f;
  try {
    let k = I(r, h);
    if (k === void 0) return {};
    let { host: g } = k;
    f = g === void 0 ? await Z(l, p, o, u) : await q(l, p, g, o, u);
  } catch (k) {
    i(k),
      (f = {
        error: `The files could not be attached. ${p.words.nothingDone} ${p.withoutFiles}`,
        code: "unexpected",
      });
  }
  if ("error" in f) {
    if (f.code !== "canceled" && f.code !== "upload_canceled")
      m("managed_agents_task_file_upload", f.code);
    return { error: f.error };
  }
  return (c("managed_agents_task_file_upload"), { input: { ...n, files: f.files } });
}
var se = 600000,
  N = "start-task-upload-before-ask",
  ie = P,
  ae = 300000,
  j = new WeakMap();
function SGd(r, e, n, o, u, h, l) {
  let p = n.files;
  if (
    l === "" ||
    !Array.isArray(p) ||
    p.length === 0 ||
    !p.every((_) => Oe(_) && typeof _.path === "string" && _.file_id === void 0) ||
    r.config.type !== "http" ||
    !Vf(r.config.url)
  )
    return;
  let f = I(r, h);
  if (f === void 0) return;
  let { host: k } = f,
    g = p,
    T = y(n);
  return {
    prepare: () => {
      let _ = UWl(h, l, T),
        w = _ && j.get(_);
      if (w !== void 0) return w;
      let F = {
        toolUseId: l,
        pathFormKey: T,
        files: [],
        uploadStartedAt: Date.now(),
        state: "uploading",
        remove: (A) => z(A, k),
      };
      $Wl(h, F);
      let b = de(F, R[e], g, k, o, u, h).then((A) => {
        if ("error" in A) return A;
        let L = F.files;
        return {
          input: { ...n, files: L },
          description: `Attaches ${g.map((te, x) => `${mHe(String(te.path))} as ${mHe(L[x]?.name ?? "")} (${ue(L[x]?.file_id)})`).join("; ")}`,
          release: () => $vn(h, F),
        };
      });
      return (j.set(F, b), b);
    },
  };
}
async function de(r, e, n, o, u, h, l) {
  let p = {
      mustStartWithinMs: se,
      maxTotalBytes: o === void 0 ? ie : void 0,
      onUploaded: (g) => {
        if (r.state === "deleted") r.remove([g.file_id]);
        else r.files.push(g);
      },
    },
    f,
    k = !!s.CLAUDE_CODE_REMOTE_SEND_KEEPALIVES;
  if (k) fE("tool_exec", N);
  try {
    f = o === void 0 ? await Z(n, e, u, h, p) : await q(n, e, o, u, h, p);
  } catch (g) {
    i(g),
      (f = {
        error: `The files could not be attached. ${e.words.nothingDone} ${e.withoutFiles}`,
        code: "unexpected",
      });
  } finally {
    if (k) pE("tool_exec", N);
  }
  if (!("error" in f) && r.state === "deleted") f = E("canceled", e);
  if ("error" in f) {
    if ((await $vn(l, r), f.code !== "canceled" && f.code !== "upload_canceled"))
      m("managed_agents_task_file_upload", f.code);
    return { error: f.error };
  }
  return (c("managed_agents_task_file_upload"), (r.state = "pending"), { ok: !0 });
}
async function z(r, e) {
  if (e === void 0) {
    await Bbs(r);
    return;
  }
  await Promise.all(r.map((n) => e.delete?.(n)));
}
function ue(r) {
  return r !== void 0 && _3e.test(r) ? r : "?";
}
async function wGd(r, e, n) {
  let o = I(r, e);
  if (o === void 0 || !Array.isArray(n)) return;
  let u = n.flatMap((h) => (Oe(h) && typeof h.file_id === "string" ? [h.file_id] : []));
  await z(u, o.host);
}
function bGd(r, e) {
  let n = R[e];
  if (Date.now() > r + Y * 1000 - ae)
    return `The files for this task were uploaded about an hour before this approval and have expired or are about to. Call ${e} again to upload them afresh. ${n.words.nothingDone}`;
  let o = e1(),
    u = E2();
  if (u !== void 0) return (u === "egress_blocked" ? v(n) : U(n)).error;
  return o ? M(n).error : void 0;
}
function kGd(r, e, n) {
  let o = fyn(n);
  if (o === void 0 || K() || !H_t(r) || !S("tengu_twinkling_cosmos", !1)) return;
  return `In this session, files the user attached to the chat are usually in ${o}. To give one to the task, put its full path in files as an object, such as files: [{"path": "${o}/report.csv"}]. Do that rather than copying the file's text into ${R[e].wordsArg}.`;
}
function vGd(r, e, n, o, u) {
  let h = n.files;
  if (h === void 0 || h === null || (Array.isArray(h) && h.length === 0) || I(r, u) === void 0)
    return;
  let { words: l } = R[e],
    p = wqn(h, l),
    f = Array.isArray(p) ? void 0 : p,
    { files: k, ...g } = n,
    T = Array.isArray(p)
      ? { ...g, files: p.map((b, A) => ({ file_id: `file_${A}`, name: `file_${A}` })) }
      : g,
    _ = VTr(T, o, { ...l, ignoreInside: l.arg });
  if (f === void 0 && _ === void 0) return;
  if (f === void 0) a("managed_agents_task_file_upload", "input_schema");
  else m("managed_agents_task_file_upload", f.code);
  if (_ === void 0) return f.error;
  let w = ` ${l.nothingDone}`,
    F = f === void 0 ? "" : ` ${f.error.endsWith(w) ? f.error.slice(0, -w.length) : f.error}`;
  return `Cannot call ${e} with these arguments: ${_.listed}.${F}${_.takes} ${l.nothingDone}`;
}
var G = { mustStartWithinMs: oe };
async function Z(r, e, n, o, u = G) {
  let h = wqn(r, e.words);
  if (!Array.isArray(h)) return h;
  let l = e1(),
    p = E2();
  if (p !== void 0) return p === "egress_blocked" ? v(e) : U(e);
  if (l) return M(e);
  if (!K4()) return ee(e);
  for (let T of h)
    try {
      await KSt(T, n);
    } catch (_) {
      return (t(`[task files] rejected path: ${T} (${d(_)})`), V(T, _, n, e));
    }
  let f = [],
    k = Date.now() + u.mustStartWithinMs,
    g = u.maxTotalBytes === void 0 ? void 0 : { remainingBytes: u.maxTotalBytes };
  for (let T of h) {
    if (o.aborted) return E("canceled", e);
    if (Date.now() > k) return C(e);
    let _, w;
    try {
      ({ realPath: _, requiredDigest: w } = await KSt(T, n));
    } catch (A) {
      return (t(`[task files] rejected path: ${T} (${d(A)})`), V(T, A, n, e));
    }
    let F = await Ubs(_, w, o, g);
    if (!F.ok)
      return (t(`[task files] not uploaded: ${T} (${F.code})`), D(T, F.code, "here", n, e));
    let b = { file_id: F.file_id, name: F.name };
    f.push(b), u.onUploaded?.(b);
  }
  if (o.aborted) return E("canceled", e);
  if (Date.now() > k + O) return C(e);
  return { files: f };
}
async function q(r, e, n, o, u, h = G) {
  let l = wqn(r, e.words);
  if (!Array.isArray(l)) return l;
  let p = e1(),
    f = E2();
  if (f !== void 0) return f === "egress_blocked" ? v(e) : U(e);
  if (p) return M(e);
  let k = "elsewhere",
    g = [],
    T = Date.now() + h.mustStartWithinMs;
  for (let _ of l) {
    if (u.aborted) return E("canceled", e);
    if (Date.now() > T) return C(e);
    if (n.ruleItCannotApply(o) !== void 0)
      return {
        error: `Cannot attach files: this session's limits on reading files cannot be applied in its cloud environment, where the upload would happen. ${e.words.nothingDone} ${e.withoutFiles}`,
        code: "rule_not_applicable",
      };
    if (!dIt(re.basename(_)))
      return {
        error: `Cannot attach ${fxe(_)}: a file handed to a task from this session's cloud environment needs a plain name, without a backslash, a line break, another control character or a character that changes text direction. Copy or rename it and attach that. ${e.words.nothingDone}`,
        code: "name_not_plain",
      };
    let w = await n.upload(_, u);
    if (!w.ok) return D(_, w.code, k, o, e);
    if (!_3e.test(w.file_id) || !dIt(w.name)) return D(_, "bad_answer", k, o, e);
    let F = { file_id: w.file_id, name: w.name };
    g.push(F), h.onUploaded?.(F);
  }
  if (u.aborted) return E("canceled", e);
  if (Date.now() > T + O) return C(e);
  return { files: g };
}
async function Ubs(r, e, n, o) {
  let u = await aYe(r);
  if (pPo(u)) return { ok: !1, code: "name_direction" };
  let h = await pxe(r, P);
  if (!("buf" in h)) return { ok: !1, code: h.refusal };
  if (o !== void 0) {
    if (h.buf.length > o.remainingBytes) return { ok: !1, code: "too_large_total" };
    o.remainingBytes -= h.buf.length;
  }
  if (e !== void 0 && Qe(h.buf) !== e) return { ok: !1, code: "path_rejected" };
  await bc();
  let l = K4();
  if (!l) return { ok: !1, code: "no_token" };
  let p;
  try {
    let f = await rla(
      h.buf,
      u,
      { oauthToken: l, isStoredLogin: !0, sessionId: B(), baseUrl: mn().BASE_API_URL },
      { signal: n, expiresInSeconds: Y, timeoutMs: O, retryAfterTimeout: !1 },
    );
    if (f.success) return { ok: !0, file_id: f.fileId, name: u };
    p = f.reason;
  } catch (f) {
    if (f instanceof cb) return { ok: !1, code: "egress_blocked" };
    t(`[task files] upload threw: ${d(f)}`, { level: "error" }), (p = "network");
  }
  return { ok: !1, code: `upload_${p}` };
}
var J = {
    file_read: !0,
    too_large: !0,
    auth: !0,
    forbidden: !0,
    canceled: !0,
    server: !0,
    network: !0,
  },
  le = { auth: !0, forbidden: !0, not_found: !0, server: !0, network: !0 },
  UMi = [
    "egress_blocked",
    "essential_traffic",
    "no_token",
    "timeout",
    "unexpected",
    ...Object.keys(le).map((r) => `delete_${r}`),
  ],
  Q = 5000,
  H = "start_task upload cleanup timed out";
async function Bbs(r) {
  if (r.length === 0) return;
  let e;
  try {
    e = await rn(fe(r), Q, H);
  } catch (n) {
    if (n instanceof Error && n.message === H) e = "timeout";
    else i(n), (e = "unexpected");
  }
  if (e === void 0) c("managed_agents_task_file_cleanup");
  else a("managed_agents_task_file_cleanup", e);
  return e;
}
async function fe(r) {
  let e = mn().BASE_API_URL;
  try {
    nXt(e);
  } catch {
    return "egress_blocked";
  }
  if (gt()) return "essential_traffic";
  await bc();
  let n = K4();
  if (!n) return "no_token";
  let o = { oauthToken: n, isStoredLogin: !0, sessionId: B(), baseUrl: e },
    h = (await Promise.all(r.map((l) => Tjr(l, o, { timeoutMs: Q })))).find((l) => !l.success);
  return h !== void 0 && !h.success ? `delete_${h.reason}` : void 0;
}
function V(r, e, n, o) {
  return e instanceof AHt
    ? {
        error: `Cannot attach "${r}": it is a transcript, a saved tool result or a shell's output, or it is in a folder that Claude Code keeps for memory, task lists, agent teams, or sessions, so this tool doesn't attach it. Files saved there before this conversation became a new session (such as by /clear, a branch or fork, a rewind in the desktop app, or a move to the background) count as another session's. Tell the user it was not attached, and don't attach a copy of it. If they pasted or attached it, they can paste or attach it again. ${o.words.nothingDone}`,
        code: "outside_own_session",
      }
    : D(r, uyn(e), "here", n, o);
}
var BMi = [
  ...Object.keys(HGi),
  ...Object.keys(J).map((r) => `upload_${r}`),
  "path_rejected",
  "no_token",
  "name_direction",
  "too_large_total",
];
function D(r, e, n, o, u) {
  let { tool: h, nothingDone: l } = u.words;
  if (n === "elsewhere" && e === "too_large")
    return {
      error: `Cannot attach "${r}": it is larger than this session's cloud environment can attach. ${l}`,
      code: e,
    };
  if (pyn(e)) return dAr(r, e, P, l);
  if (n === "elsewhere" && e === "upload_auth")
    return {
      error: `The sign-in of this session's cloud environment was not accepted while uploading "${r}". ${l} ${u.withoutFiles}`,
      code: e,
    };
  let p = e.startsWith("upload_") ? e.slice(7) : void 0;
  if (p !== void 0 && ce(p)) return X(r, p, u);
  switch (e) {
    case "egress_blocked":
      return v(u);
    case "path_rejected":
      return {
        error:
          n === "here"
            ? lAr(r, o, l)
            : `Cannot attach "${r}": only files in this session's working folder (unless that is the home folder) or in its uploads or outputs folder can be attached, by the absolute path of a regular file there. ${l}`,
        code: e,
      };
    case "credential_name":
      return { error: aAr(r, n === "here" ? o : { isRemoteMode: !0 }, l), code: e };
    case "too_large_total":
      return {
        error: `Cannot attach "${r}": with the files before it, the files named to ${h} add up to more than ${P / 1048576} MiB, the most one call may attach. Attach fewer or smaller files. ${l}`,
        code: e,
      };
    case "name_direction":
      return {
        error: `Cannot attach ${fxe(r)}: its name contains a line break, another control character or a character that changes text direction, so the task could show it under a different name. Rename it, or copy it under a name without such characters, and attach that. ${l}`,
        code: e,
      };
    case "no_token":
      return n === "here"
        ? ee(u)
        : {
            error: `This session's cloud environment has no sign-in to upload files with. ${l} ${u.withoutFiles}`,
            code: e,
          };
    case "canceled":
      return E("canceled", u);
    case "essential_traffic":
      return U(u);
    case "policy_pending":
      return {
        error: `This session's cloud environment has not yet loaded its organization's policy, so it cannot tell whether files may be uploaded. ${l} Try again in a moment, or ${u.offerWithoutFiles}.`,
        code: e,
      };
    case "repo_rules_unread":
      return {
        error: `This session's cloud environment could not read the repository's permission rules, so the files were not attached. ${l} Retrying won't help: tell the user that .claude/settings.json or .claude/settings.local.json may have to be fixed or removed.`,
        code: e,
      };
    case "container_too_old":
      return {
        error: `This session's cloud environment runs an older version of Claude Code, which cannot attach files to a task. ${l} ${u.withoutFiles}`,
        code: e,
      };
    case "no_answer":
      return { ...X(r, "network", u), code: e };
    case "no_container":
    case "container_unreachable":
      return {
        error: `This session's cloud environment could not be reached, so the files were not attached. ${l} Try again, or ${u.offerWithoutFiles}.`,
        code: e,
      };
    default:
      return {
        error: `The files could not be attached. ${l} ${u.withoutFiles}`,
        code: "unexpected",
      };
  }
}
function ce(r) {
  return Object.hasOwn(J, r);
}
function C(r) {
  return {
    error: `Attaching these files is taking too long: the first ones would expire before the task could copy them. ${r.words.nothingDone} Attach fewer or smaller files, or ${r.offerWithoutFiles}.`,
    code: "uploads_too_slow",
  };
}
function U(r) {
  return {
    error: `Uploading files to Anthropic is turned off by CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC. ${r.words.nothingDone} ${r.withoutFiles}`,
    code: "essential_traffic",
  };
}
function M(r) {
  return {
    error: `This organization's policy has not loaded yet, so files cannot be attached right now. ${r.words.nothingDone} Try again in a minute; if it is refused again, tell the user and offer to ${r.offerWithoutTheFiles}.`,
    code: "policy_pending",
  };
}
function v(r) {
  return {
    error: `Uploading files to Anthropic is not available in this configuration. ${r.words.nothingDone} ${r.withoutFiles}`,
    code: "egress_blocked",
  };
}
function ee(r) {
  return {
    error: `Attaching files needs a claude.ai sign-in (run /login). ${r.words.nothingDone}`,
    code: "no_token",
  };
}
function E(r, e) {
  return { error: `Attaching files was interrupted. ${e.words.nothingDone}`, code: r };
}
function X(r, e, n) {
  let o = `upload_${e}`,
    { nothingDone: u } = n.words;
  switch (e) {
    case "auth":
      return {
        error: `The session's sign-in was not accepted while uploading "${r}". The person may need to sign in again, or restart the session. ${u}`,
        code: o,
      };
    case "forbidden":
      return {
        error: `This session's sign-in may not upload files, so "${r}" was not attached. ${u} ${n.withoutFiles}`,
        code: o,
      };
    case "too_large":
      return { error: `The Files API refused "${r}" as too large. ${u}`, code: o };
    case "canceled":
      return E(o, n);
    case "server":
      return {
        error: `The Files API did not accept "${r}". ${u} ${n.withoutThisFile}, or tell the user.`,
        code: o,
      };
    case "file_read":
    case "network":
      return {
        error: `The upload of "${r}" did not complete. ${u} Try again, or ${n.offerWithoutThisFile}.`,
        code: o,
      };
  }
}
export { _Gd, SGd, wGd, bGd, kGd, vGd, Ubs, UMi, Bbs, BMi };
