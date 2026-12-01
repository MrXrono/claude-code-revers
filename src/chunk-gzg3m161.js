// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ud } from "/$bunfs/root/chunk-hftskd6q.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { AWr } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { jMa, WMa } from "/$bunfs/root/chunk-146dcaqz.js";
import {
  q6r,
  cld,
  fen,
  skt,
  r5r,
  RPe,
  GNe,
  yld,
  i5r,
  l5r,
  Xk,
} from "/$bunfs/root/chunk-xzkd689e.js";
import { Bi } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import {
  OGn,
  Kmr,
  qmr,
  ydl,
  _dl,
  wdl,
  Ymr,
  Xmr,
  Jmr,
  Qmr,
  IGn,
  Tdl,
  Adl,
  TZe,
  Pxi,
  Oxi,
  xdl,
  Pdl,
  Mdl,
  Ddl,
  wVt,
} from "/$bunfs/root/chunk-yt714bg6.js";
import { xPe } from "/$bunfs/root/chunk-razd1qav.js";
import { C_t, YGl, rEn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { MGo } from "/$bunfs/root/chunk-j4fjspf9.js";
import { Qgn, dTl } from "/$bunfs/root/chunk-qcwdhwsp.js";
import { L1 } from "/$bunfs/root/chunk-fb9jpkpk.js";
import { rfn } from "/$bunfs/root/chunk-0yf94mrh.js";
import { YM } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { $a } from "/$bunfs/root/chunk-e2wt5w89.js";
import { Of } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { $u, LD } from "/$bunfs/root/chunk-ya42mwdb.js";
import { kk } from "/$bunfs/root/chunk-pdch4ewv.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
class M_i {
  beforeAsking = () => {};
}
function Dir(t) {
  if (t.description?.kind === "desktop_app")
    return t.description.capabilities?.includes(cld) ? "desktop_app" : void 0;
  return t.plumbingTools?.has(GNe) ? "linked_computer" : void 0;
}
function Ncs(t, n, e, o, i = !1) {
  let r = Dir(e);
  return (
    t !== "repl" &&
    n.isMcp === !0 &&
    r !== void 0 &&
    o.agentId === void 0 &&
    o.innerCall !== !0 &&
    Qgn(r) &&
    (i || (!MGo() && C_t() && ((r === "linked_computer" && !Of()) || L(e)))) &&
    dTl(i)
  );
}
function L({ protocol: t }) {
  return t.kind === "compatible" && t.interfaceVersion < xPe.attachedComputerWholeRequest;
}
var Lir = 262144,
  Fcs = 8388608,
  D_i = 8388608,
  F = 8388608,
  $cs = 100,
  B = 8388608,
  I = ["office_bridge.", "toolbox."];
function D(t) {
  let n = P(t);
  return { content: n.content, truncated: !1, ...(n.cut && { cutHere: !0 }) };
}
function P(t, n, e = Lir) {
  if (typeof t === "string")
    return t.length > e ? { content: ne(t, e), cut: !0 } : { content: t, cut: !1 };
  let { blocks: o, cut: i } = t.slice(0, $cs).reduce(
    (r, s, a) => {
      if (s.type === "text") {
        let d = ne(s.text, Math.max(0, r.text));
        if (d.trim() !== "") n?.set(a, r.blocks.length), r.blocks.push({ ...s, text: d });
        return { ...r, text: r.text - d.length, cut: r.cut || d.length < s.text.length };
      }
      if (s.type === "image") {
        let d = s.source.type === "base64" ? s.source.data.length : void 0;
        if (d !== void 0 && d <= r.image) return (r.blocks.push(s), { ...r, image: r.image - d });
        return (
          r.blocks.push({
            type: "text",
            text: "(an image in the answer was dropped: too large, or not sent inline)",
          }),
          { ...r, cut: !0 }
        );
      }
      return (r.blocks.push(s), r);
    },
    { blocks: [], text: e, image: D_i, cut: t.length > $cs },
  );
  return { content: i || o.length !== t.length ? o : t, cut: i };
}
function K(t) {
  return t?.type === "text" && t.text.startsWith(l5r);
}
function v(t) {
  return AWr(Buffer.from(t.slice(0, 8), "base64"));
}
function j(t, n) {
  if (n === void 0 || n.length === 0 || typeof t === "string") return t;
  let { placed: e } = n.reduce(
    (o, i) =>
      i.data.length <= o.remaining && v(i.data) && K(t[i.at]) && !o.placed.has(i.at)
        ? { placed: new Map([...o.placed, [i.at, i]]), remaining: o.remaining - i.data.length }
        : o,
    { placed: new Map(), remaining: F },
  );
  if (e.size === 0) return t;
  return t.map((o, i) => {
    let r = e.get(i);
    return r === void 0
      ? o
      : { type: "document", source: { type: "base64", media_type: r.media_type, data: r.data } };
  });
}
function X(t) {
  if (typeof t !== "object" || t === null) return { output: t, truncated: !1 };
  let { entries: n, cut: e } = Object.entries(t).reduce(
    (o, [i, r]) => {
      if (typeof r !== "string") return (o.entries.push([i, r]), o);
      let s = ne(r, Math.max(0, o.remaining));
      return (
        o.entries.push([i, s]),
        { ...o, remaining: o.remaining - s.length, cut: o.cut || s.length < r.length }
      );
    },
    { entries: [], remaining: Lir, cut: !1 },
  );
  return { output: e ? Object.fromEntries(n) : t, truncated: e };
}
function x(t) {
  return t.machineNotAnswering === !0 ? "machine" : "this_side";
}
function uXa(t, n) {
  if (t.description?.kind !== "desktop_app") return !1;
  switch (n.kind) {
    case "result":
      return n.notPassedOn === !0;
    case "unreachable":
      return !0;
    case "stalled":
      return n.request === "probe" || n.takenBack;
    default:
      return !1;
  }
}
function bft(t, n, e, { afterReconnect: o = !1, call: i } = {}) {
  let r = Jzt(n),
    s = n.name;
  switch (e.kind) {
    case "result":
      if (e.envelope !== void 0)
        return {
          outcome: q(t, n, e.envelope, { afterReconnect: o, ...{}, call: i }),
          responseBytes: e.responseBytes,
          metaCopy: e.metaCopy,
          refusalCode: e.envelope.outcome === "refused" ? e.envelope.code : void 0,
          failureCode: e.envelope.outcome === "failed" ? e.envelope.code : void 0,
        };
      if (e.isError)
        return {
          outcome: {
            kind: "error",
            code: "transport_error",
            message: G({ name: s, detail: c8(EBn(e.content)) }),
            host: r,
          },
          responseBytes: e.responseBytes,
        };
      return {
        outcome: {
          kind: "completed",
          host: r,
          spelledDirectory: "",
          ...D(e.content),
          isError: !1,
          output: void 0,
          patchRefused: !1,
          disposition: void 0,
          notes: [],
          hostLocal: [],
          envelope: "missing",
          delivery: "fresh",
        },
        responseBytes: e.responseBytes,
      };
    case "unreachable":
      return {
        outcome: {
          kind: "error",
          code: "unreachable",
          message:
            n.transport.kind === "session"
              ? Kmr(s, e.detail, x(e), wVt(n), {
                  cause: e.saidAsleep
                    ? "asleep"
                    : e.signedOff
                      ? "signed_off"
                      : e.saidBusy
                        ? "busy"
                        : e.lastHeardAt !== void 0
                          ? "silent"
                          : void 0,
                  lastHeardAt: e.lastHeardAt,
                  leftFor: e.leftFor,
                })
              : OGn(s, x(e)),
          host: r,
          ...(e.machineNotAnswering === !0 && { machineNotAnswering: !0 }),
        },
      };
    case "approval_unverified":
      return {
        outcome: {
          kind: "error",
          code: "approval_unverified",
          message: n.transport.kind === "session" ? Oxi(s, n.description?.kind) : Pxi(s),
          host: r,
        },
      };
    case "timed_out":
      return {
        outcome: {
          kind: "error",
          code: "timed_out",
          message: qmr({ name: s, capMs: e.capMs }),
          host: r,
          open: "timed_out",
        },
      };
    case "stalled":
      return {
        outcome: {
          kind: "error",
          code: e.takenBack ? "stalled_unsent" : "stalled",
          message:
            e.request === "probe"
              ? Mdl({ name: s, capMs: e.capMs })
              : e.takenBack
                ? Pdl({ name: s, capMs: e.capMs })
                : xdl({ name: s, capMs: e.capMs }),
          ...(e.request !== "probe" && !e.takenBack && { open: "stalled" }),
          host: r,
        },
      };
    case "host_gone":
      return {
        outcome: {
          kind: "error",
          code: e.why === "withdrawn" ? "host_withdrawn" : "host_gone",
          message: Ddl({ name: s, why: e.why, unsent: e.unsent }),
          host: r,
        },
      };
    case "dropped":
      return {
        outcome: {
          kind: "error",
          code: "dropped",
          message: fen(e) ? wdl(s) : e.why === "write_unresolved" ? _dl(s) : ydl(s),
          host: r,
          open: "delivery_unknown",
        },
      };
    case "cancelled":
      return { outcome: kBn(r) };
    case "transport_error":
      return {
        outcome: {
          kind: "error",
          code: "transport_error",
          message: e.unreadableResult === !0 ? Y(s) : Qmr({ name: s, detail: c8(e.detail) }),
          host: r,
          ...(e.unreadableResult === !0 && { unreadableResult: !0 }),
        },
      };
  }
}
var W = 2000,
  T = 8;
function L_i(t, n) {
  let e = t.slice(0, T).map((o) => `[note from ${n}] ${c8(o, W)}`);
  return t.length > T ? [...e, `(${t.length - T} more notes omitted)`] : e;
}
var ryo = 2000;
function Y(t) {
  return `${t} answered in a result format this session cannot read (Claude Code version mismatch?); the command probably ran there \u2014 check its effect before repeating it.`;
}
function G({ name: t, detail: n }) {
  return `The connection to ${t} answered with an error: ${n} \u2014 ${t}'s Claude Code did not report running the call; whether it ran there is not known, so check its effect before repeating it.`;
}
var z = new Set([
  "backgroundTaskId",
  "backgroundedByUser",
  "persistedOutputPath",
  "persistedOutputSize",
  "rawOutputPath",
  "structuredContent",
]);
function q(t, n, e, o = {}) {
  let { afterReconnect: i = !1, call: r } = o,
    s = void 0,
    a = { name: n.name, working_dir: N(e.target.working_dir) },
    d = (u) =>
      (e.outcome === "refused" || e.outcome === "failed") &&
      e.notes !== void 0 &&
      e.notes.length > 0
        ? [u, ...L_i(e.notes, n.name)].join(`
`)
        : u,
    l =
      e.outcome !== "refused" && e.outcome !== "failed"
        ? ""
        : i
          ? ` ${Xmr(e.outcome)}`
          : e.replayed === !0
            ? ` ${Jmr(e.served_at, e.outcome)}`
            : "";
  switch (e.outcome) {
    case "completed": {
      let u = new Map(),
        p = n.description?.kind === "desktop_app" ? Fcs : void 0,
        f = P(t.name === xe ? j(e.content, e.documents) : e.content, u, p),
        c = J(t, e, r),
        R = kk(e.output, skt),
        b = t.isMcp && k(R) ? YM(io(R, (O, m) => !I.some((y) => m.startsWith(y)))) : void 0,
        E = t.isMcp ? kk(e.output, r5r) : void 0,
        g =
          n.description?.kind === "desktop_app" && t.isMcp && !e.is_error
            ? kk(e.output, yld)
            : void 0,
        w = typeof g === "string" && g.length <= Fcs ? tt(g, !1) : void 0,
        _ = L1(t) && rEn(n) && n.servedTools.has($a) ? kk(e.output, "backgroundTaskId") : void 0,
        h = L1(t) ? X(c.output) : { output: c.output, truncated: !1 },
        M = B,
        S =
          n.description?.kind === "desktop_app"
            ? e.attachments &&
              Bi(e.attachments, "at").flatMap(({ at: O, block: m }) => {
                let y = u.get(O),
                  A = Xk(m);
                if (y === void 0 || A > M) return [];
                return ((M -= A), [{ at: y, block: m }]);
              })
            : void 0;
      return {
        kind: "completed",
        host: a,
        spelledDirectory: TZe(e.target.working_dir, n.description?.home_dir),
        content: f.content,
        ...(S !== void 0 && { attachments: S }),
        truncated: e.truncated === !0,
        ...((f.cut || h.truncated) && { cutHere: !0 }),
        ...(p !== void 0 && { maxTextChars: p }),
        isError: e.is_error,
        ...(h.output === void 0
          ? { output: void 0, patchRefused: c.patchRefused }
          : { output: h.output }),
        ...(b && { mcpResultMeta: b }),
        ...(E !== void 0 && { uploadedFiles: E }),
        ...(k(w) && { mcpStructuredContent: w }),
        hostLocal: c.hostLocal,
        ...(c.spilledBytes !== void 0 && { spilled: { bytes: c.spilledBytes } }),
        ...(typeof _ === "string" && YGl.test(_) && { backgroundTaskId: _ }),
        ...(Dir(n) !== void 0 && { mcpTask: kk(e.output, RPe) }),
        disposition: e.disposition,
        notes: e.notes ?? [],
        envelope: "present",
        delivery: i ? "after_reconnect" : e.replayed === !0 ? "replayed" : "fresh",
        ...(e.served_at !== void 0 && { servedAt: e.served_at }),
        ...{},
      };
    }
    case "refused": {
      if (e.code === "no_approval")
        return {
          kind: "error",
          code: "approval_unverified",
          message: d(
            `${n.description?.kind === "desktop_app" ? Oxi(n.name, "desktop_app") : Pxi(n.name)}${l}`,
          ),
          host: a,
        };
      let u = n.transport.kind === "session" ? Tdl : IGn;
      return {
        kind: "error",
        code: "refused_by_host",
        message: d(`${u({ name: n.name, message: c8(e.message, ryo) })}${l}`),
        host: a,
      };
    }
    case "failed":
      return {
        kind: "error",
        code: "failed_on_host",
        message: d(`${Adl({ name: n.name, message: c8(e.message, ryo) })}${l}`),
        host: a,
      };
    case "in_progress":
      return {
        kind: "error",
        code: "still_running",
        message: Ymr({ name: n.name, state: e.state, cause: "unasked" }),
        host: a,
        open: e.state === "running" ? "still_running" : "delivery_unknown",
      };
    case "needs_approval":
      return {
        kind: "error",
        code: "refused_by_host",
        message: IGn({ name: n.name, message: c8(e.message, ryo) }),
        host: a,
      };
    case "acknowledged":
      return {
        kind: "error",
        code: "refused_by_host",
        message: IGn({
          name: n.name,
          message: "the machine acknowledged a decision for a call this session did not ask about",
        }),
        host: a,
      };
  }
}
function J(t, n, e) {
  let o = n.output;
  if (o === void 0 || o === null || typeof o !== "object")
    return { output: void 0, hostLocal: [], spilledBytes: void 0, patchRefused: !1 };
  let i = Object.keys(o),
    r = L1(t) ? Reflect.get(o, q6r) : void 0,
    s = typeof r === "number" && Number.isSafeInteger(r) && r > 0 ? r : void 0,
    a = [
      ...(i.includes("persistedOutputPath") ? ["saved_output_file"] : []),
      ...(i.includes("backgroundTaskId") ? ["background_task"] : []),
    ];
  if (i.some((f) => z.has(f)) || Reflect.get(o, "isImage") === !0)
    return { output: void 0, hostLocal: a, spilledBytes: s, patchRefused: !1 };
  let d = i5r.get(t.name);
  if (d === void 0) return { output: void 0, hostLocal: a, spilledBytes: s, patchRefused: !1 };
  let l = io(o, (f, c) => d.has(c)),
    u = L1(t) ? l : n.is_error || n.truncated === !0 ? void 0 : Q(t.name, l, e),
    p = u === void 0 ? void 0 : t.outputSchema?.safeParse(u);
  return {
    output: p?.success ? p.data : void 0,
    hostLocal: a,
    spilledBytes: s,
    patchRefused: l.structuredPatch !== void 0 && !H(l.structuredPatch),
  };
}
var V = 200,
  Z = 5000;
function Q(t, n, e) {
  if (e === void 0 || !H(n.structuredPatch)) return;
  let o = e.input.file_path;
  if (typeof o !== "string") return;
  let i = n.staged === !0 && { staged: !0, stagedWording: n.stagedWording };
  if (t === st)
    return {
      filePath: o,
      oldString: e.input.old_string,
      newString: e.input.new_string,
      replaceAll: e.input.replace_all === !0,
      originalFile: null,
      structuredPatch: n.structuredPatch,
      userModified: e.editedByApproval,
      ...i,
    };
  if (t === Bt) {
    let r =
      n.type === "create" || (Array.isArray(n.structuredPatch) && n.structuredPatch.length === 0);
    return {
      type: n.type,
      filePath: o,
      content: r ? e.input.content : "",
      structuredPatch: n.structuredPatch,
      originalFile: null,
      userModified: e.editedByApproval,
      ...i,
    };
  }
  return;
}
function H(t) {
  if (!Array.isArray(t) || t.length > V) return !1;
  if (!t.every(ee)) return !1;
  let n = t.flatMap((e) => e.lines);
  return n.length <= Z && n.reduce((e, o) => e + o.length, 0) <= Lir;
}
function ee(t) {
  if (!De(t)) return !1;
  let { oldStart: n, oldLines: e, newStart: o, newLines: i, lines: r } = t;
  if (
    ![n, e, o, i].every((a) => typeof a === "number" && Number.isSafeInteger(a) && a >= 0) ||
    !Array.isArray(r) ||
    !r.every(
      (a) =>
        typeof a === "string" &&
        /^[ +\\-][^\x00-\x08\x0A-\x1F\x7F-\x9F\p{Cf}\p{Cs}\p{Zl}\p{Zp}]*\r?$/u.test(a),
    )
  )
    return !1;
  let s = (a) => U(r, (d) => a.includes(d[0]));
  return s(" -") === e && s(" +") === i;
}
function Jzt(t) {
  let n = rfn(t);
  return { name: n.name, working_dir: N(n.working_dir) };
}
function N(t) {
  return c8(t).trim();
}
function c8(t, n) {
  return Ud(t, n).replace(jMa, "(").replace(WMa, ")");
}
function kBn(t, { askLater: n = !1, withdrawnAtAsk: e = !1 } = {}) {
  return {
    kind: "error",
    code: "interrupted",
    message: $u,
    host: t,
    ...(n && { open: "interrupted" }),
    ...(e && { withdrawnAtAsk: !0 }),
  };
}
function vBn(t) {
  return { kind: "error", code: "cancelled", message: LD, host: t };
}
function EBn(t) {
  return typeof t === "string"
    ? t
    : t
        .flatMap((n) => (n.type === "text" ? [n.text] : []))
        .join(`
`);
}
export { M_i, Dir, Ncs, Lir, Fcs, D_i, $cs, uXa, bft, L_i, ryo, Jzt, c8, kBn, vBn, EBn };
