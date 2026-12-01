// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { AM, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, zTe, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { OTe } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wp } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { _I } from "/$bunfs/root/chunk-16659z4r.js";
import { ler, der, nP } from "/$bunfs/root/chunk-dbp7h2th.js";
import { D$, fo, vD, B4, Rt, ED, MS, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Ui } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { QOe } from "/$bunfs/root/chunk-nkhw0hes.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { IHe, gYe } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { cb } from "/$bunfs/root/chunk-x9w33qz0.js";
import { ZHt } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { M3 } from "/$bunfs/root/chunk-tga6cksw.js";
import { qi, E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { U, No } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var F = se({ person: null, host: z(), refusesAsk: null }, (e) => {
  (e.person = null), (e.host = z()), (e.refusesAsk = null);
});
function vjr(e) {
  return ((F.person = e), e);
}
function dAn() {
  return F.person;
}
function eXt(e, n, r) {
  return ((F.host[e] = r), n);
}
function G3l(e) {
  F.refusesAsk = e;
}
function z3l(e) {
  return F.refusesAsk?.(e) === !0;
}
function Ejr(e) {
  return e === "plan" || e === "dontAsk";
}
function cAn(e) {
  if (e === "served") return I("servedCall") ? "servedCall" : null;
  if (I("promptTool")) return "promptTool";
  return I("callback") && !_I() ? "callback" : null;
}
function I(e) {
  return F.host[e]?.() === !0;
}
function z() {
  return { callback: null, promptTool: null, servedCall: null };
}
function SGe(e) {
  return {
    ...e,
    suggestions: void 0,
    personOnly: !0,
    hooksMayRefuse: !0,
    hooksMayAllow: e.personOnly !== !0,
    suppressAlwaysAllowRule: !0,
  };
}
function aAn(e) {
  return e ? "At your next prompt, Claude will be told it may retry" : "Told Claude it may retry";
}
function lAn(e) {
  return `Auto mode checks ${e === 1 ? "it" : "them"} again; this adds no rule.`;
}
var A1o = "auto mode's check had no usable answer",
  Nrt = "Auto mode: ",
  J = new RegExp(`(^|Latest blocked action: )(?:Blocked by (?:fast )?classifier|${Wo(der)})$`);
function Frt(e) {
  return e.replace(J, "$1No reason provided");
}
function $2s(e, n) {
  return [e?.accountUuid ?? "", e?.organizationUuid ?? "", Ek(n) ?? n].join("/");
}
var Z7t = new Ue(() => new Set(No(_e().connectorFileSendsAllowedV1).filter(L)));
async function j3l(e, n) {
  if (!L(e)) return;
  await MS((r) => {
    let o = No(r.connectorFileSendsAllowedV1);
    return o.includes(e) ? r : { ...r, connectorFileSendsAllowedV1: [...o, e] };
  }, n);
}
async function W3l(e, n) {
  let r = $2s(e, "");
  if (!L(r)) return;
  let o = new Set(n.map((u) => $2s(e, u))),
    s = new Set(No(_e().connectorFileSendsAllowedV1).filter((u) => u.startsWith(r) && !o.has(u)));
  if (s.size > 0)
    await MS((u) => ({
      ...u,
      connectorFileSendsAllowedV1: No(u.connectorFileSendsAllowedV1).filter((f) => !s.has(f)),
    }));
}
function L(e) {
  return !e.startsWith("/") && !e.includes("//") && !K() && !ED();
}
function W2s(e, n, r, o) {
  let s = e.isMcp === !0 ? e.firstFileSend?.(n, r, o.session) : void 0;
  if (s === void 0) return;
  let u = Y(o);
  return Ui(e, u) === "dontAsk" || nP(u) ? "nobody_to_ask" : (s.question ?? "arguments_changed");
}
var R1o = {
  nobody_to_ask:
    "No file was sent: the first time that Claude Code sends a file to a connector, it asks the user, and here it cannot. Tell the user: Claude Code can send it where it can ask: in a terminal, VS Code, or the desktop app, in a mode other than Don't Ask. After one Yes there, new sessions on this computer follow the tool's own setting, if they are signed in with /login and not with a token.",
  arguments_changed:
    "No file was sent: the arguments of this call changed after Claude Code had listed its files for the user. Make the call again.",
};
function eYl(e, { reason: n, shown: r }) {
  let o = e.behavior === "ask" ? e : void 0,
    s = o && ee(o),
    u =
      s === void 0
        ? n
        : `${n}
${s}`;
  return {
    ...SGe({ ...o, behavior: "ask", message: u, updatedInput: r }),
    inPlaceOfClassifier: void 0,
    transcriptTooLongForClassifier: void 0,
    hooksMayAllow: !1,
    defaultToNo: !0,
    askRequiresUserInteraction: !0,
    localDisplayOnly: !0,
    decisionReason: { type: "other", reason: u },
  };
}
function ee({ decisionReason: e, inPlaceOfClassifier: n, transcriptTooLongForClassifier: r }) {
  if (r === !0) return ler;
  switch (e?.type) {
    case "hook":
      return B(`Hook ${e.hookName} requires confirmation${e.reason ? `: ${e.reason}` : "."}`);
    case "classifier":
      return B(
        e.classifier === "auto-mode"
          ? `Auto mode needs your confirmation: ${Frt(e.reason)}`
          : `Classifier ${e.classifier} requires confirmation: ${e.reason}`,
      );
    case "other":
      return n === !0 ? B(e.reason) : void 0;
    default:
      return;
  }
}
function B(e) {
  return M3(e.replace(/\s+/g, " "));
}
class R {
  byToolUse = new Map();
  rounds = new Map();
  untaken = new Set();
  nextRound = 1;
}
var V = 256;
function h(e, n) {
  try {
    return n();
  } catch (r) {
    return (i(r), e);
  }
}
function E(e, n) {
  if (e.permissionPhase !== void 0 || e.permissionRound === void 0) return;
  let r = e.toolState.get(R).rounds.get(n);
  return r?.round === e.permissionRound ? r : void 0;
}
function b(e, n, r) {
  let o = E(e, n);
  if (o === void 0) return !1;
  if (o.toolName === r) return !0;
  if (!o.refusalLogged)
    (o.refusalLogged = !0),
      t(`permission record: a write for ${r} was refused under the round of ${o.toolName}`, {
        level: "error",
      }),
      i(Error("permission record: a write for another tool was refused under a round"));
  return !1;
}
function _(e, n) {
  let r = e.toolState.get(R),
    o = r.rounds.get(n)?.round ?? 0,
    s = r.byToolUse.get(n);
  if (s !== void 0 && s.round === o) return s;
  let u = { round: o, record: {} };
  if ((r.byToolUse.set(n, u), r.byToolUse.size > V)) {
    let [f] = r.byToolUse.keys();
    if (f !== void 0 && f !== n) r.byToolUse.delete(f), r.rounds.delete(f);
  }
  return u;
}
function oYe(e, n, r) {
  return h(0, () => {
    let o = e.toolState.get(R),
      s = o.nextRound++;
    if (
      (o.rounds.delete(n),
      o.rounds.set(n, { round: s, toolName: r, refusalLogged: !1 }),
      o.rounds.size > V)
    ) {
      let [u] = o.rounds.keys();
      if (u !== void 0 && u !== n) o.rounds.delete(u), o.byToolUse.delete(u);
    }
    return (o.byToolUse.delete(n), s);
  });
}
function U2s(e, n, r, o) {
  let { toolUseId: s } = e;
  if (!s) return;
  h(void 0, () => {
    let u = e.rewriteProbe;
    if (u?.toolName === o)
      (u.checked = { input: n, ...(u.pendingNote?.input === n && { note: u.pendingNote.note }) }),
        (u.pendingNote = void 0);
    if (!b(e, s, o)) return;
    let f = _(e, s),
      g = { input: n, result: r, ...(f.pendingNote?.input === n && { note: f.pendingNote.note }) };
    if (((f.pendingNote = void 0), f.provisional?.open)) {
      f.provisional.checked = g;
      return;
    }
    (f.record.checked = g), (f.record.rewriteNoted = void 0);
  });
}
function wGe(e, n, r, o, s) {
  if (!n) return;
  h(void 0, () => {
    if (!b(e, n, s)) return;
    if (o.behavior === "deny") {
      e.toolState.get(R).byToolUse.delete(n);
      return;
    }
    let u = _(e, n);
    (u.record.pipeline = {
      input: r,
      result: o,
      ...(u.pendingAnswered !== void 0 &&
        o.behavior === "allow" && { answered: u.pendingAnswered }),
    }),
      (u.pendingAnswered = void 0);
  });
}
function tla(e, n, r, o) {
  if (!n) return;
  h(void 0, () => {
    if (!b(e, n, o)) return;
    _(e, n).pendingAnswered = r;
  });
}
function v9(e, n, r, o) {
  let { toolUseId: s } = e;
  if (!s) return;
  h(void 0, () => {
    if (e.rewriteProbe?.toolName === o) e.rewriteProbe.pendingNote = { input: n, note: r };
    if (!b(e, s, o)) return;
    _(e, s).pendingNote = { input: n, note: r };
  });
}
async function K3l(e, n, r, o) {
  let s = h(void 0, () => {
    if (!b(e, n, r)) return;
    let u = _(e, n);
    return ((u.provisional = { open: !0 }), u);
  });
  try {
    return await o();
  } finally {
    if (s?.provisional !== void 0) s.provisional.open = !1;
  }
}
function V3l(e, n, r, o, s) {
  h(void 0, () => {
    if (!b(e, n, s)) return;
    let u = _(e, n);
    if (u.provisional?.checked !== void 0) u.record.checked = u.provisional.checked;
    (u.provisional = void 0), (u.record.pipeline = { input: r, result: o });
  });
}
function uAn(e, n, r) {
  h(void 0, () => {
    if (r.checked !== void 0 && b(e, n, r.toolName)) _(e, n).record.rewriteNoted = r.checked;
  });
}
function q3l(e, n, r, { rewriterKind: o }) {
  h(void 0, () => {
    if (b(e, n, r)) _(e, n).record.requestRewriter ??= o === "mod" ? "mod" : "settings-hook";
  });
}
function fAn(e, n, r, o) {
  try {
    if (b(e, n, r)) {
      let { record: s } = _(e, n);
      s.cardInput = o() ?? s.cardInput;
    }
  } catch (s) {
    C1o(s);
  }
}
function C1o(e) {
  i(new A(`Comparing a call's inputs threw ${zTe(e)}`, "Comparing a call's inputs threw"));
}
function tXt(e, n) {
  h(void 0, () => {
    if (E(e, n) === void 0) return;
    e.toolState.get(R).byToolUse.delete(n);
  });
}
function Hhe(e, n, r) {
  return h(void 0, () => {
    let o = e.toolState.get(R);
    if ((o.untaken.delete(r), o.rounds.get(n)?.round !== r)) return;
    o.rounds.delete(n);
    let s = o.byToolUse.get(n);
    if (s === void 0 || s.round !== r) return;
    return (o.byToolUse.delete(n), s.record);
  });
}
function nla(e) {
  return e.permissionPhase !== void 0;
}
function B2s(e, n, r) {
  return (
    h(void 0, () => {
      let o = E(e, n);
      if (o !== void 0 && r?.behavior !== "deny" && !(r?.behavior === "ask" && r.personOnly === !0))
        o.isChecked = !0;
    }),
    r
  );
}
function j2s(e, n) {
  return h(void 0, () => {
    let r = E(e, n);
    return r && r.isChecked === !0;
  });
}
function Y3l({ toolState: e, permissionRound: n = 0 }) {
  return h(void 0, () => {
    let { untaken: r } = e.get(R),
      o = () => r.has(n);
    return o() ? o : void 0;
  });
}
function pAn(e, n) {
  return h(void 0, () => e.toolState.get(R).byToolUse.get(n)?.record);
}
import { randomUUID as ne } from "crypto";
import * as x from "fs/promises";
import * as P from "path";
var ola = "2023-06-01";
function O() {
  return ZHt() || process.env.CLAUDE_CODE_API_BASE_URL || "https://api.anthropic.com";
}
function nXt(e, n) {
  let r = e || O();
  if (ve() !== "firstParty")
    throw Error("Files API is unavailable on third-party providers (data-residency)");
  if ((QOe("firstParty", r, "files"), D$(r)))
    throw Error(
      "Files API is unavailable at your organization's gateway, which doesn't accept your own Anthropic sign-in",
    );
  if (
    (Rt() && IHe(r, !1, !0)) ||
    (n?.isStoredLogin &&
      IHe(r, !0, !0) &&
      (!vD() || AM() || B4() || fo()?.accessToken !== n.oauthToken))
  )
    throw new cb(gYe());
  if (Uo("hipaa")) throw Error("File upload is disabled by your organization's policy.");
}
function M(e) {
  t(`[files-api] ${e}`, { level: "error" });
}
function k(e) {
  t(`[files-api] ${e}`);
}
function N(e) {
  return {
    "User-Agent": qi(),
    Authorization: `Bearer ${e.oauthToken}`,
    "anthropic-client-os": OTe(),
    "anthropic-client-platform": E_(),
    "anthropic-client-version": {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
    "anthropic-version": ola,
    "anthropic-beta": Wp,
  };
}
var v = 3,
  re = 500,
  oe = 120000,
  bGe = 524288000;
async function W(e, n) {
  let r = "";
  for (let o = 1; o <= v; o++) {
    let s = await n(o);
    if (s.done) return s.value;
    if (((r = s.error || `${e} failed`), k(`${e} attempt ${o}/${v} failed: ${r}`), o < v)) {
      let u = re * Math.pow(2, o - 1);
      k(`Retrying ${e} in ${u}ms...`), await G(u);
    }
  }
  throw Error(`${r} after ${v} attempts`);
}
function q(e) {
  return e === "" || e === "." || e === ".." ? void 0 : `/v1/files/${encodeURIComponent(e)}`;
}
async function te(e, n) {
  let r = n.baseUrl || O();
  nXt(n.baseUrl, n);
  let o = q(e);
  if (o === void 0) throw Error("Invalid file ID");
  let s = `${r}${o}/content`,
    u = N(n);
  return (
    k(`Downloading file ${e} from ${s}`),
    W(`Download file ${e}`, async () => {
      try {
        let f = await On.get(s, {
          headers: u,
          responseType: "arraybuffer",
          timeout: 60000,
          validateStatus: (g) => g < 500,
        });
        if (f.status === 200)
          return (
            k(`Downloaded file ${e} (${f.data.length} bytes)`),
            { done: !0, value: Buffer.from(f.data) }
          );
        if (f.status === 404) throw Error(`File not found: ${e}`);
        if (f.status === 401) throw Error("Authentication failed: invalid or missing API key");
        if (f.status === 403) throw Error(`Access denied to file: ${e}`);
        return { done: !1, error: `status ${f.status}` };
      } catch (f) {
        if (!On.isAxiosError(f)) throw f;
        return { done: !1, error: f.message };
      }
    })
  );
}
function ie(e, n, r) {
  let o = P.normalize(r);
  if (o.startsWith(".."))
    return (M(`Invalid file path: ${r}. Path must not traverse above workspace`), null);
  let s = P.join(e, n, "uploads"),
    f = [P.join(e, n, "uploads") + P.sep, P.sep + "uploads" + P.sep].find((C) => o.startsWith(C)),
    g = f ? o.slice(f.length) : o;
  return P.join(s, g);
}
async function ae(e, n) {
  let { fileId: r, relativePath: o } = e,
    s = ie(fe(), n.sessionId, o);
  if (!s) return { fileId: r, path: "", success: !1, error: `Invalid file path: ${o}` };
  try {
    let u = await te(r, n),
      f = P.dirname(s);
    return (
      await x.mkdir(f, { recursive: !0 }),
      await x.writeFile(s, u),
      k(`Saved file ${r} to ${s} (${u.length} bytes)`),
      { fileId: r, path: s, success: !0, bytesWritten: u.length }
    );
  } catch (u) {
    return (
      M(`Failed to download file ${r}: ${d(u)}`), { fileId: r, path: s, success: !1, error: d(u) }
    );
  }
}
var ue = 5;
async function X3l(e, n, r = ue) {
  if (e.length === 0) return [];
  k(`Downloading ${e.length} file(s) for session ${n.sessionId}`);
  let o = Date.now(),
    s = await Promise.all(e.map(Hl(r, (g) => ae(g, n)))),
    u = Date.now() - o,
    f = U(s, (g) => g.success);
  if ((k(`Downloaded ${f}/${e.length} file(s) in ${u}ms`), f === e.length)) c("api_files_download");
  else if (f > 0) a("api_files_download", "partial_failed");
  else m("api_files_download", "all_failed");
  return s;
}
async function J3l(e, n, r, o) {
  nXt(r.baseUrl, r), k(`Uploading file ${e} as ${n}`);
  let s;
  try {
    s = o?.content ?? (await x.readFile(e));
  } catch (u) {
    return (
      l("tengu_file_upload_failed", { error_type: w("file_read") }),
      { path: n, error: d(u), success: !1, reason: "file_read" }
    );
  }
  return rla(s, n, r, o);
}
async function rla(e, n, r, o) {
  let s = r.baseUrl || O();
  nXt(r.baseUrl, r);
  let u = `${s}/v1/files`,
    f = N(r),
    g = e.length;
  if (g > bGe)
    return (
      l("tengu_file_upload_failed", { error_type: w("file_too_large") }),
      {
        path: n,
        error: `File exceeds maximum size of ${bGe} bytes (actual: ${g})`,
        success: !1,
        reason: "too_large",
      }
    );
  let C = `----FormBoundary${ne()}`,
    Q = le(P.basename(n)),
    S = [];
  if (
    (S.push(
      Buffer.from(`--${C}\r
Content-Disposition: form-data; name="file"; filename="${Q}"\r
Content-Type: application/octet-stream\r
\r
`),
    ),
    S.push(e),
    S.push(
      Buffer.from(`\r
`),
    ),
    S.push(
      Buffer.from(`--${C}\r
Content-Disposition: form-data; name="purpose"\r
\r
user_data\r
`),
    ),
    o?.expiresInSeconds !== void 0)
  )
    S.push(
      Buffer.from(`--${C}\r
Content-Disposition: form-data; name="expires_in_seconds"\r
\r
${o.expiresInSeconds}\r
`),
    );
  S.push(
    Buffer.from(`--${C}--\r
`),
  );
  let H = Buffer.concat(S);
  try {
    return await W(`Upload file ${n}`, async (T) => {
      if (o?.signal?.aborted) throw new y("Upload canceled", "canceled");
      let j = (p) => {
        if (T >= v)
          throw (
            l("tengu_file_upload_failed", { error_type: w("server") }),
            new y(`${p} after ${v} attempts`, "server")
          );
        return { done: !1, error: p };
      };
      try {
        let p = await On.post(u, H, {
          headers: {
            ...f,
            "Content-Type": `multipart/form-data; boundary=${C}`,
            "Content-Length": H.length.toString(),
          },
          timeout: o?.timeoutMs ?? oe,
          signal: o?.signal,
          validateStatus: (D) => D < 500,
        });
        if (p.status === 200 || p.status === 201) {
          let D = p.data?.id;
          if (!D) return j("Upload succeeded but no file ID returned");
          return (
            k(`Uploaded ${n} (${g} bytes)`),
            { done: !0, value: { path: n, fileId: D, size: g, success: !0 } }
          );
        }
        if (p.status === 401)
          throw (
            l("tengu_file_upload_failed", { error_type: w("auth") }),
            new y("Authentication failed: invalid or missing API key", "auth")
          );
        if (p.status === 403)
          throw (
            l("tengu_file_upload_failed", { error_type: w("forbidden") }),
            new y("Access denied for upload", "forbidden")
          );
        if (p.status === 413)
          throw (
            l("tengu_file_upload_failed", { error_type: w("size") }),
            new y("File too large for upload", "too_large")
          );
        if (p.status === 400 || p.status === 404 || p.status === 422)
          throw (
            l("tengu_file_upload_failed", { error_type: w("server") }),
            new y(`status ${p.status}`, "server")
          );
        return j(`status ${p.status}`);
      } catch (p) {
        if (p instanceof y) throw p;
        if (On.isCancel(p)) throw new y("Upload canceled", "canceled");
        if (On.isAxiosError(p)) {
          if (o?.retryAfterTimeout === !1 && p.code === "ECONNABORTED" && p.cause === void 0)
            throw (
              l("tengu_file_upload_failed", { error_type: w("network") }),
              new y(p.message, "network")
            );
          return { done: !1, error: p.message };
        }
        throw p;
      }
    });
  } catch (T) {
    if (T instanceof y) return { path: n, error: T.message, success: !1, reason: T.reason };
    return (
      l("tengu_file_upload_failed", { error_type: w("network") }),
      { path: n, error: d(T), success: !1, reason: "network" }
    );
  }
}
function le(e) {
  return e.replace(/["\r\n]/g, (n) => (n === '"' ? "%22" : n === "\r" ? "%0D" : "%0A"));
}
class y extends Error {
  reason;
  constructor(e, n) {
    super(e);
    this.reason = n;
    this.name = "UploadNonRetriableError";
  }
}
async function Tjr(e, n, r) {
  let o = n.baseUrl || O();
  nXt(n.baseUrl, n);
  let s = q(e);
  if (s === void 0)
    return (k("Delete file refused: the id names no file"), { success: !1, reason: "not_found" });
  let u = `${o}${s}`;
  try {
    let f = await On.delete(u, { headers: N(n), timeout: r.timeoutMs, validateStatus: () => !0 });
    if (f.status >= 200 && f.status < 300) return (k(`Deleted file ${e}`), { success: !0 });
    switch ((k(`Delete file ${e} failed: HTTP ${f.status}`), f.status)) {
      case 401:
        return { success: !1, reason: "auth" };
      case 403:
        return { success: !1, reason: "forbidden" };
      case 404:
        return { success: !1, reason: "not_found" };
      default:
        return { success: !1, reason: "server" };
    }
  } catch (f) {
    if (!On.isAxiosError(f)) throw f;
    return (k(`Delete file ${e} failed: ${f.message}`), { success: !1, reason: "network" });
  }
}
function Q3l(e) {
  let n = [],
    r = e.flatMap((o) => o.split(" ").filter(Boolean));
  for (let o of r) {
    let s = o.indexOf(":");
    if (s === -1) continue;
    let u = o.substring(0, s),
      f = o.substring(s + 1);
    if (!u || !f) {
      M(`Invalid file spec: ${o}. Both file_id and path are required`);
      continue;
    }
    n.push({ fileId: u, relativePath: f });
  }
  return n;
}
var X = Symbol("an error of a call that sends files");
function qJn(e) {
  Object.defineProperty(e, X, { value: !0 });
}
function Z3l(e) {
  return typeof e === "object" && e !== null && X in e;
}
export {
  aAn,
  lAn,
  A1o,
  Nrt,
  Frt,
  $2s,
  Z7t,
  j3l,
  W3l,
  vjr,
  dAn,
  eXt,
  G3l,
  z3l,
  Ejr,
  cAn,
  SGe,
  oYe,
  U2s,
  wGe,
  tla,
  v9,
  K3l,
  V3l,
  uAn,
  q3l,
  fAn,
  C1o,
  tXt,
  Hhe,
  nla,
  B2s,
  j2s,
  Y3l,
  pAn,
  ola,
  nXt,
  bGe,
  X3l,
  J3l,
  rla,
  Tjr,
  Q3l,
  qJn,
  Z3l,
  W2s,
  R1o,
  eYl,
};
