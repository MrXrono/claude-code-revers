// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { y, te, di, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { o, aC, M, ce, Mw, lC, x, j, I, u, Fn, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { Sm, xw } from "/$bunfs/root/chunk-dp4gr656.js";
import { KWt, LW, Z_, b_e, dJe, pTe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { CS, qE } from "/$bunfs/root/chunk-k50fr7wn.js";
import { UA } from "/$bunfs/root/chunk-adw1e4aw.js";
import { Ul } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function D(e) {
  if (e.type === "system" && e.subtype === "voice_call_talk") {
    let { fold: n } = e;
    return typeof n === "object" &&
      n !== null &&
      "command" in n &&
      typeof n.command === "object" &&
      n.command !== null
      ? n.command
      : void 0;
  }
  let t = e.type === "attachment" ? e.attachment : void 0;
  return typeof t === "object" && t !== null && "type" in t && t.type === "queued_command"
    ? t
    : void 0;
}
function E(e, t) {
  let n = D(e),
    r = n && Reflect.get(n, t);
  return typeof r === "string" && r ? r : void 0;
}
function BYt(e) {
  return E(e, "source_uuid");
}
function BXi(e) {
  return E(e, "delivery_id");
}
function nhe(e) {
  let t = e.type === "user" && e.sentAsUuid,
    n = e.type === "system" ? e.submitUuid : t,
    r = BYt(e) ?? (typeof n === "string" ? n : void 0);
  return r ? [e.uuid, r] : [e.uuid];
}
function Q8n(e) {
  return e.type === "user" ? ZLe(e.droppedPromptUuids) : [];
}
function ZLe(e) {
  return Array.isArray(e) ? e.filter((t) => typeof t === "string" && t !== "") : [];
}
function jXi(e, t) {
  let n = e.findIndex((r) => r.uuid === t);
  return n !== -1 ? n : e.findIndex((r) => BYt(r) === t);
}
function EJ(e, t) {
  return N(e, { udsInboxEnabled: typeof t === "boolean" ? t : !0 });
}
function N(e, { udsInboxEnabled: t }) {
  if (e?.kind === "channel") return !0;
  if (e?.kind === "observer") return !0;
  if (e?.kind === "observer-activity") return !0;
  if (e?.kind === "slack-ping") return !0;
  if (e?.kind === "voice-call") return !0;
  if (e?.kind === "peer") {
    if (e.senderTaskId !== void 0) return !0;
    if (t) return !0;
  }
  return !1;
}
function WYt(e) {
  if (!k(e) || e.type !== "assistant") return;
  let t = k(e.forkedFrom) ? e.forkedFrom.sessionId : void 0;
  return [e.requestSessionId, t, e.sessionId].find((n) => typeof n === "string");
}
import { constants as _ } from "fs";
import { open as G, readdir as st, rm as at, stat as dt } from "fs/promises";
import { mkdir as H } from "fs/promises";
import { dirname as q } from "path";
import { dirname as z, join as F } from "path";
var L = f(() => u({ archived: M(), at: aC.datetime({ offset: !0 }) })),
  g = 4096;
function w(e, t) {
  return F(z(e), t, "archived.json");
}
async function e9n(e, t, n) {
  try {
    let r = w(e, t),
      i = ae() && n !== void 0 ? UA(r) : void 0,
      s;
    if (i !== void 0 && n !== void 0) {
      let d = await n.readText([{ key: i, offset: 0, length: g + 1 }]),
        c = d.ok ? d.value.items[0] : void 0;
      if (!c?.found || c.totalBytes > g) return;
      s = c.value;
    } else if (K()) return;
    else {
      let d = await re().readFileFdGated(r, g);
      if (d === null) return;
      s = d.content;
    }
    let a = L().safeParse(te(s));
    return a.success ? { archived: a.data.archived, atMs: Date.parse(a.data.at) } : void 0;
  } catch {
    return;
  }
}
function k0r(e, t) {
  if (!e?.archived) return e?.archived;
  return !(O(t.tail, e.atMs) || (t.head !== t.tail && O(t.head, e.atMs)));
}
function O(e, t) {
  return b_e(e)
    .split(`
`)
    .some((n) => {
      if (!(n.includes('"user"') || n.includes('"queued_command"')) || n.includes('"tool_result"'))
        return !1;
      let r = dJe(e, n),
        i;
      try {
        i = di(r);
      } catch {
        return !1;
      }
      let s = zXi(i);
      return s !== void 0 && s > t;
    });
}
var C = ["human", "sdk", "unknown"],
  W = f(() => {
    let e = u({ kind: o() }).optional(),
      t = x(!1).optional();
    return jo("type", [
      u({
        type: x("user"),
        timestamp: o(),
        message: u({ content: ce() }),
        origin: e,
        promptSource: o().optional(),
        persist: lC().optional(),
        turnOrigin: j(C).optional(),
        toolUseResult: Mw().optional(),
        isCompactSummary: t,
        isSidechain: t,
        isVirtual: t,
        isVisibleInTranscriptOnly: t,
        isMeta: t,
        textNotTyped: t,
        handedOff: t,
        queueSkipAttachments: t,
        wakeupSource: lC().optional(),
        scheduledTaskId: lC().optional(),
      }),
      u({
        type: x("attachment"),
        timestamp: o(),
        isSidechain: t,
        attachment: u({
          type: x("queued_command"),
          prompt: ce(),
          origin: e,
          commandMode: j(["prompt", "bash"]).optional(),
          isMeta: t,
        }),
      }),
    ]);
  }),
  B = f(() => I(Fn({ type: o() })));
function zXi(e, t = !1) {
  let n = W().safeParse(e);
  if (!n.success) return;
  let { data: r } = n,
    [i, s] =
      r.type === "user"
        ? [r.message.content, r.origin]
        : [r.attachment.prompt, r.attachment.origin];
  if (s !== void 0 && s.kind !== "human") return;
  let a = typeof i === "string" ? [{ type: "text", text: i }] : (B().safeParse(i).data ?? []);
  if (a.some((l) => l.type === "tool_result")) return;
  let d = a.map((l) => (typeof l.text === "string" ? l.text.trimStart() : "")),
    S =
      (s !== void 0 || (t && r.type === "user" && r.promptSource !== void 0)
        ? d.some((l) => l !== "") && !d.some((l) => l.startsWith(`<${Sm}>`))
        : KWt({ type: "user", message: { content: i } }, { commandFallback: "" }) !== void 0 ||
          d.some((l) => l.startsWith(`<${xw}>`))) ||
      a.some((l) => l.type === "image" || l.type === "document"),
    m = Date.parse(r.timestamp);
  return S && !Number.isNaN(m) ? m : void 0;
}
async function dNo(e, t, n, r) {
  let i = w(e, t),
    s = y({ archived: n.archived, at: new Date().toISOString(), by: n.by });
  if (ae() && r !== void 0) {
    let a = UA(i);
    if (a !== void 0) {
      let d = await r.write(a, s, { mode: 384 });
      if (!d.ok)
        throw Error("Session archive: record not writable via storage", { cause: d.error });
      return;
    }
  }
  if (K()) throw Error("Session archive: this process keeps no files");
  await H(q(i), { recursive: !0, mode: 448 }), await Po(i, s, 384);
}
async function TUl(e, t, n) {
  if (ae() && n !== void 0) return V(n, t);
  let r;
  try {
    r = await G(e, _.O_WRONLY | _.O_APPEND);
  } catch (i) {
    let s = b(i);
    if (s === "ENOENT" || s === "ENOTDIR") return !1;
    throw i;
  }
  try {
    let { size: i } = await r.stat();
    if (i === 0) return !1;
    let s = void 0,
      a = Buffer.from(t, "utf8"),
      d = 0;
    while (d < a.length) {
      let { bytesWritten: c } = await r.write(a, d, a.length - d, s);
      if (c <= 0)
        throw new A(
          `tryAppend: short write to ${e} stalled with ${a.length - d} bytes remaining`,
          "tryAppend: zero-progress short write",
        );
      if (((d += c), s !== void 0)) s += c;
    }
    return !0;
  } finally {
    await r.close();
  }
}
async function V({ backend: e, key: t }, n) {
  let r = await e.append(t, [{ data: n }], { precondition: { type: "ifExists", nonEmpty: !0 } });
  if (!r.ok) {
    if (r.error.code === "NotFound") return !1;
    throw Error("Session append: transcript not writable via storage", { cause: r.error });
  }
  return !0;
}
import { constants as T } from "fs";
import { open as Y } from "fs/promises";
import { dirname as X, join as J } from "path";
var P = '"type":"continued-in"',
  Q = f(() => Fn({ type: x("continued-in"), continuedInSessionId: o() })),
  Z = f(() =>
    Fn({
      type: x("assistant"),
      isApiErrorMessage: M().optional(),
      message: Fn({ stop_reason: o().nullish() }).optional(),
    }),
  );
function lkn(e, { canFork: t } = { canFork: !0 }) {
  if (e.provable)
    return `Your most recent conversation is running in the background (session ${e.sessionId}). Use \`claude agents\` to find and attach to it, or \`claude --resume\` to pick another session.`;
  let n = t ? ", or add --fork-session to branch off a copy" : "";
  return `Your most recent conversation moved to a background session (${e.sessionId}) registered from another machine or container, so this one can't tell whether it is still running. Use \`claude --resume\` to pick a session${n}.`;
}
function AUl(e, t) {
  return {
    type: "continued-in",
    timestamp: new Date().toISOString(),
    sessionId: e,
    continuedInSessionId: t,
  };
}
function cNo(e) {
  let t = b_e(e);
  if (!t.includes(P)) return;
  let n = t.length;
  while (n > 0) {
    let r = t.lastIndexOf(
        `
`,
        n - 1,
      ),
      i = t.slice(r + 1, n);
    n = r;
    let s = i.includes(P),
      a = i.includes('"type":"user"') || i.includes('"type":"assistant"');
    if (s || a) {
      let d = dJe(e, i);
      try {
        let c = JSON.parse(d);
        if (s) {
          let p = Q().safeParse(c);
          if (p.success) return LW(p.data.continuedInSessionId) ?? void 0;
        }
        if (a && ee(c)) return;
      } catch {}
    }
    if (r < 0) break;
  }
  return;
}
function ee(e) {
  let t = Z().safeParse(e);
  if (t.success)
    return t.data.isApiErrorMessage !== !0 && typeof t.data.message?.stop_reason === "string";
  return k(e) && KWt(e, { commandFallback: "" }) !== void 0;
}
async function v0r(e, t, n) {
  let r = J(X(e), `${t}.jsonl`),
    i = await pTe(r, qE(CS(r, n)));
  return i !== null && (await uNo(r, i.head, i.tail, i.size, n));
}
var h = '"parentUuid":',
  ne = 16777216,
  U = 1048576;
async function uNo(e, t, n, r, i) {
  if (t.includes(h) || n.includes(h)) return !0;
  if (r <= Z_) return !1;
  if (CS(e, i) !== void 0) return !0;
  try {
    let a = await Y(e, T.O_RDONLY | T.O_NOFOLLOW | T.O_NONBLOCK);
    try {
      if (!(await a.stat()).isFile()) return !1;
      let d = Buffer.allocUnsafe(U + h.length),
        c = 0,
        p = 0;
      while (p < ne) {
        let { bytesRead: S } = await a.read(d, c, U, p);
        if (S === 0) return !1;
        let m = c + S;
        if (d.subarray(0, m).includes(h)) return !0;
        (c = Math.min(h.length, m)), d.copyWithin(0, m - c, m), (p += S);
      }
      return !0;
    } finally {
      await a.close();
    }
  } catch {
    return !1;
  }
}
import { readFile as oe } from "fs/promises";
import { dirname as ie, join as se } from "path";
var de = f(() => u({ customTitle: o() })),
  ue = f(() =>
    u({
      by: j(["user", "command", "peer", "host", "remote", "hook", "auto", "collision", "carried"]),
      at: aC.datetime(),
    }),
  );
function E0r(e, t) {
  return se(ie(e), t, "custom-title.json");
}
async function T0r(e, t, n) {
  return (await KXi(e, t, n))?.customTitle;
}
async function KXi(e, t, n) {
  let r = await fe(E0r(e, t), n);
  if (r === void 0) return;
  let i;
  try {
    i = JSON.parse(r);
  } catch {
    return;
  }
  let s = de().safeParse(i);
  if (!s.success) return;
  let a = Ul(s.data.customTitle);
  return a ? { customTitle: a, set: ue().safeParse(i).data } : void 0;
}
async function fe(e, t) {
  if (ae() && t !== void 0)
    try {
      let n = UA(e);
      if (n !== void 0) {
        let r = await t.readText([n]);
        if (!r.ok) return;
        let i = r.value.items[0];
        return i.found ? i.value : void 0;
      }
    } catch {
      return;
    }
  if (K()) return;
  try {
    return await oe(e, "utf8");
  } catch {
    return;
  }
}
var jYt = "Tool permission request failed",
  WXi = "Tool permission stream closed before response received",
  dBs = "Stream closed",
  Ct = [`${jYt}: AbortError: ${WXi}`, `${jYt}: AbortError: ${dBs}`, jYt];
var qm = 600000;
function kLt(e) {
  return e === "PreToolUse" || e === "PreSkillShellCommand";
}
var le = [
  "PreToolUse",
  "PostToolUse",
  "PostToolUseFailure",
  "PermissionRequest",
  "PermissionDenied",
  "PreSkillShellCommand",
];
function kUl(e) {
  return le.some((t) => t === e);
}
var vUl = ["SessionStart", "Setup"],
  Z8n = 30000,
  lNo = 6000,
  GXi = 30000,
  EUl = 5000;
class fN {
  returned;
  queue = [];
  readResolve;
  readReject;
  isDone = !1;
  hasError;
  started = !1;
  constructor(e) {
    this.returned = e;
  }
  get ended() {
    return this.isDone;
  }
  [Symbol.asyncIterator]() {
    if (this.started) throw Error("Stream can only be iterated once");
    return ((this.started = !0), this);
  }
  next() {
    if (this.queue.length > 0) return Promise.resolve({ done: !1, value: this.queue.shift() });
    if (this.isDone) return Promise.resolve({ done: !0, value: void 0 });
    if (this.hasError) return Promise.reject(this.hasError);
    return new Promise((e, t) => {
      (this.readResolve = e), (this.readReject = t);
    });
  }
  get readerIsWaiting() {
    return this.readResolve !== void 0 && !this.isDone;
  }
  enqueue(e) {
    if (this.readResolve) {
      let t = this.readResolve;
      (this.readResolve = void 0), (this.readReject = void 0), t({ done: !1, value: e });
    } else this.queue.push(e);
  }
  dropNewestQueued(e) {
    let t = this.queue.findLastIndex(e);
    if (t !== -1) this.queue.splice(t, 1);
  }
  done() {
    if (((this.isDone = !0), this.readResolve)) {
      let e = this.readResolve;
      (this.readResolve = void 0), (this.readReject = void 0), e({ done: !0, value: void 0 });
    }
  }
  error(e) {
    if (((this.hasError = e), this.readReject)) {
      let t = this.readReject;
      (this.readResolve = void 0), (this.readReject = void 0), t(e);
    }
  }
  return() {
    if (((this.isDone = !0), this.returned)) this.returned();
    return Promise.resolve({ done: !0, value: void 0 });
  }
}
var pe = ["mod", "settings-hook", "permission-answer"];
class v extends Set {}
var me = 4096;
function cBs(e, t) {
  let n = e.toolState.get(v).add(t);
  if (n.size > me) n.delete(n.values().next().value ?? t);
}
function CUl(e, t) {
  return e.toolState?.get(v).delete(t) === !0;
}
function RUl(e) {
  let t = it(e, "sources");
  return Array.isArray(t) && t.length > 0 && t.every((n) => pe.some((r) => r === n));
}
export {
  BYt,
  BXi,
  nhe,
  Q8n,
  ZLe,
  jXi,
  jYt,
  WXi,
  dBs,
  qm,
  kLt,
  kUl,
  vUl,
  Z8n,
  lNo,
  GXi,
  EUl,
  WYt,
  e9n,
  k0r,
  zXi,
  dNo,
  TUl,
  lkn,
  AUl,
  cNo,
  v0r,
  uNo,
  E0r,
  T0r,
  KXi,
  fN,
  cBs,
  CUl,
  RUl,
  EJ,
};
