// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, k0 } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Sy } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ND, eP, Mfo, cU, sfe } from "/$bunfs/root/chunk-km97xqf9.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Dt, Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Fp } from "/$bunfs/root/chunk-y3ygk339.js";
import { Zw, IAt, nP } from "/$bunfs/root/chunk-dbp7h2th.js";
import { lE, Oke, cm, Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { FNe } from "/$bunfs/root/chunk-wevvc4bk.js";
import { fk } from "/$bunfs/root/chunk-w7t30t52.js";
import { EHt, N1o, AHt, KSt } from "/$bunfs/root/chunk-0mx68xqb.js";
import { vHt } from "/$bunfs/root/chunk-ya9crvy2.js";
import { cAr } from "/$bunfs/root/chunk-9dht88c6.js";
import { Grt } from "/$bunfs/root/chunk-0g10ny0e.js";
import { Vq } from "/$bunfs/root/chunk-q8fe0r07.js";
import { Jq, i$ } from "/$bunfs/root/chunk-cm7q9ne9.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as S, tmpdir as O } from "os";
import { basename as R, dirname as u, join as v, posix as x, sep as y } from "path";
import { lstat as P, readdir as F } from "fs/promises";
import { basename as m, dirname as g } from "path";
var _ = (e) => e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
function c(e, t) {
  return _(e) === _(t);
}
async function k(e, t) {
  let o = g(t);
  if (o === t) return !0;
  let n = m(t);
  if (m(e) !== n) {
    let r = await F(o).catch(() => []);
    if (U(r, (s) => c(s, n)) !== 1) return !1;
  }
  return k(g(e), o);
}
async function C(e, t, o = E()) {
  if (o !== "windows" || e === t || !c(e, t)) return !1;
  let { resolvedPath: n, isCanonical: r } = Ao(re(), e);
  if (!r || n.slice(1) !== e.slice(1)) return !1;
  let [s, i] = await Promise.all(
    [e, t].map((a) =>
      P(a, { bigint: !0 }).catch(() => {
        return;
      }),
    ),
  );
  return (
    s !== void 0 &&
    i !== void 0 &&
    s.dev === i.dev &&
    s.ino === i.ino &&
    s.ino !== 0n &&
    (await k(e, t))
  );
}
var u6t = /[\u202a-\u202e\u2066-\u2069]/;
function pPo(e) {
  return u6t.test(e) || /[\p{Cc}\u2028\u2029]/u.test(e);
}
var j = /^(.*\d)([ \u202F])((?:[ap]m|[ap]\.m\.)(?![a-z])[^/\\\n\r\u2028\u2029]*)$/is;
function iAl(e) {
  let [, t, o, n] = j.exec(e) ?? [];
  return o === void 0 ? void 0 : `${t}${o === " " ? "\u202F" : " "}${n}`;
}
function dIt(e) {
  return e !== "" && e !== "." && e !== ".." && e.length <= 255 && !/[/\\]/.test(e) && !pPo(e);
}
function rAr(e, t) {
  return KSt(e, t);
}
function cyn(e, t, o) {
  let n = [Dt(e), t.realPath];
  if (n.some((r) => Vq(r, o)))
    throw n.some((s) =>
      Vq(s, {
        ...o,
        blockReadsOutsideWorkingDirectories: !1,
        blockFileToolReadsOutsideWorkingDirectories: !1,
      }),
    )
      ? new A(
          `read not allowed under --restricted: ${e}`,
          "fileInputs/screenPath: restricted mode refused a file the upload screen passed",
        )
      : new A(
          `read not allowed under ${IAt(o)}: ${e}`,
          "fileInputs/screenPath: read block refused a file the upload screen passed",
        );
}
function uyn(e) {
  return e instanceof EHt ? "credential_name" : "path_rejected";
}
var W = new Map([
  ["claudeInChrome/fileUpload: path read not allowed by session permissions", "read_not_allowed"],
  ["claudeInChrome/fileUpload: path matches a read deny rule", "read_deny_rule"],
  ["claudeInChrome/fileUpload: path matches a read ask rule", "read_ask_rule"],
  [
    "claudeInChrome/fileUpload: Read tool denied or ask-gated for this session",
    "read_tool_restricted",
  ],
  [
    "claudeInChrome/fileUpload: path outside the working directories under the read block",
    "read_block",
  ],
  ["fileInputs/screenPath: read block refused a file the upload screen passed", "read_block"],
  [
    "claudeInChrome/fileUpload: restricted mode refused a file only an allow rule opens",
    "restricted_mode",
  ],
  [
    "fileInputs/screenPath: restricted mode refused a file the upload screen passed",
    "restricted_mode",
  ],
  [
    "claudeInChrome/fileUpload: kernel or device path, or one of Claude Code's own credentials",
    "own_credential_or_device",
  ],
  ["claudeInChrome/fileUpload: a file in the folder of browser downloads", "browser_download"],
  ["claudeInChrome/fileUpload: network path rejected before filesystem access", "network_path"],
  ["claudeInChrome/fileUpload: network path rejected", "network_path"],
  ["claudeInChrome/fileUpload: over-long path rejected", "too_long"],
  ["claudeInChrome/fileUpload: suspicious Windows path pattern rejected", "odd_spelling"],
  ["claudeInChrome/fileUpload: path through a named fork rejected", "odd_spelling"],
  [
    "claudeInChrome/fileUpload: unvettable path ancestry rejected before filesystem access",
    "unvettable_ancestry",
  ],
]);
function sAr(e) {
  if (dn(e)) return "not_found";
  if (e instanceof EHt) return "credential_name";
  if (e instanceof AHt) return "outside_own_session";
  if (e instanceof N1o) return "outside_working_folders";
  return (
    (e instanceof A ? W.get(e.telemetryMessage) : void 0) ??
    (b(e) === void 0 ? "other" : "fs_error")
  );
}
function iAr(e) {
  return e === "/sessions" || e.startsWith("/sessions/");
}
function mPo(e, t, o) {
  return { reason: p(t), fileRefPathKind: DGi(e, o) };
}
function DGi(e, t) {
  if (iAr(e)) return w("vm_sessions");
  if (Ca(e) === null) return w("other");
  try {
    let o = { caseFold: !0, uncShapeParity: !0 },
      n = S(),
      r = La(),
      s = u(ke()),
      a = [
        ["uploads", [ND]],
        ["outputs", [eP]],
        ["project_files", [sfe]],
        ["claude_config", r === null ? [] : [r]],
        ["working_folder", [...lE(t)]],
        ["tmp", [Fp(), O()]],
        ["beside_working_folder", s === u(s) || Ma(n, s, o) ? [] : [s]],
        ["home", [n, Mfo]],
      ].find(([, d]) => d.some((l) => Ma(e, l, o)))?.[0];
    return a === void 0 ? w("other") : p(a);
  } catch (o) {
    let n = b(o);
    if (n !== "ENOENT" && n !== "ERR_SYSTEM_ERROR")
      Jq(
        new A(
          `MCP file inputs: finding which folder a path is under for the upload log failed unexpectedly (${i$(o)})`,
          "MCP file inputs: finding which folder a path is under for the upload log failed unexpectedly",
        ),
        o,
      );
    return w("other");
  }
}
function aAr(e, t, o) {
  let n =
    fyn(t) === void 0
      ? "Tell the user it was not attached."
      : "If the user wants it sent, ask them to attach it to the chat themselves.";
  return `Cannot attach "${e}": its name or folder is one that credentials are kept under (such as .env, a .pem or .key file, or .ssh), so it is not sent on Claude's word alone. ${n} ${o}`;
}
function lAr(e, t, o) {
  let n = fyn(t),
    r =
      n === void 0
        ? "Ask the user to share the file with this session, or to add its folder with /add-dir."
        : `Files the user attached to this chat are usually in ${n}; give the full path of one of those. If the file is not there, ask the user to attach it to the chat.`;
  return `Cannot attach "${e}": only files this session is allowed to read can be attached. ${r} ${o}`;
}
function aAl(e, t, o) {
  return t !== void 0 &&
    t !== "/" &&
    !`${t}/`.startsWith("/tmp/") &&
    /^\/tmp\/(?!claude)./.test(x.normalize(e)) &&
    !Sy(e)
    ? `Cannot attach "${e}": files under /tmp are not attached. If you made this file, copy it into ${t} and make the call again with the copy's path. ${o}`
    : void 0;
}
var N = new Set(["session", "cliArg"]);
function h(e) {
  return [
    ke(),
    ...Array.from(e.additionalWorkingDirectories.values())
      .filter(({ source: t }) => N.has(t))
      .map(({ path: t }) => t),
  ];
}
function LGi(e, t) {
  return Ca(e) !== null && h(t).some((o) => Ma(e, o, { caseFold: !1, uncShapeParity: !0 }));
}
async function lAl(e, t, o) {
  let n = Ca(e);
  for (let r of h(o)) {
    let s = t.slice(0, r.length);
    if (t[r.length] === y && n?.[r.length] === y && c(n.slice(0, r.length), r) && (await C(r, s)))
      return r + t.slice(r.length);
  }
  return;
}
function T(e) {
  return ["deny", "ask"].some((t) => fk(e, xe, t).size > 0);
}
function dAl({ realPath: e, sessionRoot: t, outsideWorkingFolders: o }, n, r = n.mode) {
  if (Oke(e, n)) return;
  if (Grt(e)) return;
  if (vHt()) return t === "attachments" ? "inside" : void 0;
  if (t !== void 0) return "inside";
  if (o !== !0 && (hPo(e) || cm(e, n, void 0, h(n)))) return "inside";
  if (
    r === "dontAsk" ||
    n.shouldAvoidPermissionPrompts ||
    n.restricted ||
    (cAr() && r !== "bypassPermissions")
  )
    return;
  return T(n) ? void 0 : "outside";
}
function hPo(e) {
  let t = FNe();
  if (t === void 0) return !1;
  let { resolvedPath: o, isCanonical: n } = Ao(re(), u(t));
  if (!n || u(e) !== v(o, R(t)) || R(e).startsWith(".")) return !1;
  try {
    return re().lstatSync(e).nlink <= 1;
  } catch {
    return !1;
  }
}
function cAl(e, t, o) {
  return `Cannot send ${e} ${t}: this path goes through a file's named fork (a part spelled "..namedfork"), and no file is sent to a connector by such a path, wherever it lies. To send that file, give its own path, without the fork. ${o}`;
}
function uAl(e, t, o, n, { inFolders: r = !1, severalFiles: s = !1 } = {}) {
  let i = IAt(o);
  if (vHt()) {
    let I = Zw(o)
      ? `This session also blocks reads outside its working directories (${i}), so an attached file is sent only if ${i.includes(" and ") ? "those settings let" : "that setting lets"} the ${xe} tool read it. To send this file, the user can run Claude Code in a terminal, with no background job, and ask there.`
      : "To send this file, the user can run Claude Code in a terminal, with no background job, and ask there. Or, if this chat is open in claude.ai, the user can attach the file to it there.";
    return k0() === null
      ? `Cannot send ${e} ${t}: this session runs a background job, and from a background job only a file the user attached to the chat since the job last started can be sent to a connector; a file attached before it restarted, or before a window took it over, has to be attached again. ${I} ${n}`
      : `Cannot send ${e} ${t}: this session runs a background job, and a background job can send to a connector only a file that Claude Code has on record as attached by the user. This session keeps no such record, so no file can be sent from it, not even one attached to the chat. To send this file, the user can run Claude Code in a terminal, with no background job, and ask there. ${n}`;
  }
  let a = `Cannot send ${e} ${t}`,
    d =
      o.mode === "dontAsk"
        ? "in dontAsk mode Claude Code cannot ask the user, and it sends no file to a connector without asking"
        : o.shouldAvoidPermissionPrompts === !0
          ? nP(o)
            ? "this agent cannot show Claude Code's prompt, and no file is sent to a connector without one"
            : "permissions.denyInsteadOfPrompting keeps Claude Code from asking the user, and it sends no file to a connector without asking"
          : void 0;
  if (d !== void 0) return `${a}: ${d}. Tell the user. ${n}`;
  let l = fyn(o),
    f = l === void 0 ? "" : ` Files the user attached to this chat are usually in ${l}.`;
  if (r)
    return `${a}: there is no such file, or this session may not read or send it. Check the path; a link that leads out of this session's folders is not followed.${f} ${n}`;
  if (o.restricted || T(o))
    return `${a}: ${o.restricted ? "under --restricted" : `where this session has ${xe} deny or ask rules`}, only files in the folder Claude Code started in and in folders added for this session can be sent. The user can add a folder with /add-dir ("Yes, for this session") or start Claude Code there.${f} ${n}`;
  return `${a}: there is no such file, or Claude Code does not send it from outside this session's folders (for example a link, a folder, a file that is too large or named like a credential, one of Claude Code's own files, ${i === "" ? "" : `one that ${i} covers, `}or one that is not in the user's home or temporary folder, on that folder's own disk). Claude Code does not say which, so that a refusal cannot show what is there.${s ? " This may be about any of this call's files, or about how many the approval prompt can list: send one per call." : ""} If the path is right, the user can add its folder with /add-dir ("Yes, for this session"), or start Claude Code there, and ask again.${f} ${n}`;
}
function fyn(e) {
  if (e.isRemoteMode !== !0) return;
  try {
    return cU();
  } catch {
    return;
  }
}
var HGi = {
  too_large: !0,
  hard_links: !0,
  not_regular: !0,
  moved: !0,
  grew: !0,
  open_failed: !0,
  read_failed: !0,
};
function pyn(e) {
  return Object.hasOwn(HGi, e);
}
function dAr(e, t, o, n) {
  switch (t) {
    case "too_large":
      return {
        error: `Cannot attach "${e}": files over ${o / 1048576} MiB cannot be attached. ${n}`,
        code: "too_large",
      };
    case "hard_links":
      return {
        error: `Cannot attach "${e}": the file has more than one hard link, which can point at a file outside the folders this session may read. Copy the file and attach the copy. ${n}`,
        code: "hard_links",
      };
    case "not_regular":
      return {
        error: `Cannot attach "${e}": it is not a regular file. Attach files one at a time, not a folder. ${n}`,
        code: "not_regular",
      };
    case "moved":
    case "grew":
    case "open_failed":
    case "read_failed":
      return { error: `Could not read "${e}". ${n}`, code: t };
  }
}
export {
  u6t,
  pPo,
  iAl,
  dIt,
  rAr,
  cyn,
  uyn,
  sAr,
  iAr,
  mPo,
  DGi,
  aAr,
  lAr,
  aAl,
  LGi,
  lAl,
  dAl,
  hPo,
  cAl,
  uAl,
  fyn,
  HGi,
  pyn,
  dAr,
};
