// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Y_e, Sr, ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { sor } from "/$bunfs/root/chunk-dt7n91yb.js";
import { uRt, aor, x1, zUe } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { fmi } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { xp, Qln, Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { JOd } from "/$bunfs/root/chunk-e00a632f.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var AGt = 2,
  _e = 3,
  Be = 4,
  Ois = 5,
  Ne = 6,
  vtr = 7,
  zPd = 8,
  TKa = 9,
  KPd = 10,
  VPd = 11,
  cmo = 12,
  qPd = 13,
  PJe = 14,
  YPd = 15,
  XPd = 16,
  LCt = 17,
  Sfi = 18,
  JPd = 19,
  m$n = 20,
  QPd = 21,
  ZPd = 22,
  eOd = 23,
  tOd = 24,
  Iis = 25,
  nOd = 26,
  I = 27,
  oOd = 28,
  rOd = 29;
function sOd(e) {
  let t = new Set(
    (Array.isArray(e) ? e : []).map((o) => (Number.isInteger(o) && o >= 1 && o <= 255 ? o : 1)),
  );
  return t.size > 0 ? [...t] : [1];
}
var Etr = /^[A-Za-z0-9_.:-]{1,256}$/,
  Hy = "unreadable-tools-used-before-summary",
  je = "s7vea2pk_marker_only_not_a_tool_call",
  AKa = [
    je,
    "mcp__claude-device__s7vea2pk_tool",
    "mcp__claude-device__user_location_v0",
    "mcp__claude-device__map_display_v0",
    "mcp__claude-device__health_query_v0",
    "mcp__ehr__tool",
  ];
function CKa(e) {
  return AKa.includes(e);
}
var RKa = {
    RemoteControlInput: "2e9393dd-8b95-5dae-bb27-4b031ef6b745",
    RemoteControlLinked: "70793155-e0e0-53a6-bb39-b50c8a10356f",
    ModLoaded: "c759bc56-c213-5419-a966-31cd45b2c114",
    AccountSkillLoad: "024f6b01-e5ce-5d14-b914-86bf2c39ec89",
    AccountSkillListing: "2916181e-001a-51e3-b2d8-1d70faf4d3d9",
    AccountPluginEnabled: "13154124-b311-5083-b1db-7440cc2fc45d",
    PluginContentLoad: "8e4c3286-ea03-5f23-84a0-3492c7bd4a24",
    ChatUpload: "a1dc144e-9e91-561a-bd66-eaff722549d6",
    ChatPreferences: "b77f9c9e-d656-52b1-930b-2f94fa4a8a02",
    HookText: "39b0b28f-3d8d-55da-9d0a-10b8ce555621",
    AgentsFileText: "c5e167eb-512a-54a8-91d5-41470c456651",
    DesktopHookText: "cc73b366-3200-5a93-85d7-f60c5996a6fd",
    OfficialPluginHookText: "c4613961-b559-5dbd-a12f-1f403b09bbf7",
    PluginHookText: "c89c96eb-5306-5b8a-90c1-c6f2d3a2eece",
    ProjectHookText: "02a98aa4-cf08-5627-9bdb-2bb0efc8fdc8",
    SettingsHookText: "4a858bc8-1776-5040-833d-9232804bb66f",
  },
  xKa = "UnstatedHostText",
  iOd = [
    "AgentsFileText",
    "DesktopHookText",
    "OfficialPluginHookText",
    "PluginHookText",
    "ProjectHookText",
    "SettingsHookText",
  ];
function UH(e) {
  return Etr.test(e) ? e : Hy;
}
var S0 = "tools-used-before-summary";
function Mis(e) {
  return `<${S0}>${e.map(UH).join(", ")}</${S0}>`;
}
function umo(e) {
  return /(?:^|__|:)download_gmail_attachment$/.test(e);
}
var Out = 0,
  wfi = 1,
  PKa = 2,
  HCt = 3,
  OKa = 4,
  aOd = 5,
  h$n = 0,
  bfi = 1,
  Dis = 2,
  Lt = 8;
function MTe(e, t = h$n) {
  return t === h$n ? [e] : [e, 0, t];
}
function Ot(e = [], t) {
  if (t[0] === HCt && e.length > 0) return e;
  let o = e.filter((r) => r[0] !== HCt);
  return o.some((r) => String(r) === String(t)) ? o : [...o, t];
}
function lOd(e) {
  return Array.isArray(e) && e.length > 0 && e.length <= Lt && e.every(Ft) ? e : void 0;
}
function Ft(e) {
  if (!Array.isArray(e)) return !1;
  let [t, o, r] = e;
  return e.length === 1
    ? [Out, wfi, PKa, HCt, OKa].includes(t)
    : e.length === 3 && [Out, wfi].includes(t) && o === 0 && [bfi, Dis].includes(r);
}
function o8(e) {
  let t =
    e.tool_use_id !== void 0
      ? e.inner_call_index === void 0
        ? `call
${e.tool_use_id}
`
        : `call
${e.tool_use_id}
${e.inner_call_index}
${e.tool_name ?? ""}`
      : e.event_id !== void 0
        ? `event
${e.event_id}
${e.tool_name ?? ""}
${e.inner_call_index ?? ""}`
        : void 0;
  if (t === void 0) return;
  return [
    t,
    e.source?.type ?? "",
    e.source?.id ?? "",
    e.touched?.kind ?? "",
    e.touched?.id ?? "",
    e.touched?.action ?? "",
    e.touched?.to ?? "",
  ].join(`
`);
}
function It(e) {
  return (
    e.tool_use_id !== void 0 &&
    e.server === void 0 &&
    e.source === void 0 &&
    e.touched === void 0 &&
    e.carried !== !0
  );
}
function M({ toolUseId: e, innerCallIndex: t, toolName: o }) {
  return o8({ tool_name: o, tool_use_id: e, ...(t !== void 0 && { inner_call_index: t }) }) ?? "";
}
function R(e) {
  return JSON.stringify([
    e.tool_name ?? null,
    e.server ?? null,
    e.mcp_tool_name ?? null,
    e.plugin_id ?? null,
    e.carried === !0,
    e.implicit === !0,
    e.source === void 0 ? null : [e.source.type, e.source.id],
    e.touched === void 0
      ? null
      : [e.touched.kind, e.touched.id, e.touched.action, e.touched.to ?? null],
  ]);
}
var dOd = [
    "clear",
    "fork",
    "branch",
    "background",
    "cloud",
    "teleport",
    "teammate",
    "launch",
    "subprocess",
    "resume",
    "import",
    "compact",
  ],
  cOd = ["claude_code_session", "unknown"];
function fmo(e) {
  return `${e.type}
${e.id ?? ""}
${e.via}
${e.started ?? ""}`;
}
var Et = 256;
function x(e) {
  return e ?? "";
}
function Dt(e, t, o) {
  let r = new Map(
      o.records.flatMap((a, l) =>
        a.tool_use_id === void 0 || a.carried === !0 ? [] : [[o8(a), l]],
      ),
    ),
    s = [...t];
  return {
    records: e.map((a) => {
      let l = r.get(o8(a));
      if (l === void 0) return a;
      let { carried: u, ...S } = a;
      if (u === !0 || !o.inFile[l]) s.push(a);
      return { ...S, ...o.records[l] };
    }),
    owed: s,
  };
}
class E {
  hookKindsByText = new Map();
  pluginIdsBySource = new Map();
  serversInDoubt = new Set();
  #e = new Set();
  #t = 0;
  #n = !1;
  accountSkillFolders = new Map();
  pluginBySkillFolder = new Map();
  pathsReadBeforeListing = [];
  isThirdPartyByPlugin = new Map();
  sessionsWithTerminalTab = new Set();
  #r;
  #o;
  #s = !1;
  #i = new Set();
  #d = new Map();
  #u = new Set();
  #c = !1;
  #f;
  #a = !1;
  #g = new Set();
  #l = new Map();
  #h = new Map();
  #m = new Map();
  #p = new Map();
  #S = new Set();
  #C = new WeakSet();
  #v = !1;
  #y = new Set();
  #b = new WeakMap();
  #R = !1;
  #x = !1;
  #w = !1;
  #P = !1;
  #k = new Set();
  #M = new Set();
  #T;
  #I = [];
  #A = new Set();
  #L = 0;
  #E = [];
  #U = [];
  #N = !1;
  #j = !1;
  #B = new Map();
  #O = new Map();
  #_ = [];
  #D;
  #q = new Map();
  record(e) {
    let t = !1;
    for (let o of e) {
      if (typeof o !== "string" || o === "") continue;
      let r = UH(o);
      for (let s of this.#g) s.push(r);
      if (!this.#e.has(r)) this.#e.add(r), (t = !0);
    }
    if (t) this.#t++, this.#T?.();
    return t;
  }
  recordForSession(e) {
    let t = this.#k.size;
    for (let o of e) this.#k.add(UH(o));
    if (this.#k.size > t) this.#t++;
  }
  holdsNameKeptFromReports() {
    return this.names().some((e) => this.isKeptFromReports(e));
  }
  isKeptFromReports(e) {
    return this.#k.has(e) || this.marksTheChat(e);
  }
  noteStatedChatLabel(e) {
    let t = this.#M.size;
    return this.#M.add(e).size > t;
  }
  marksTheChat(e) {
    return e === je || this.#M.has(e);
  }
  isForSession(e) {
    return this.#k.has(e);
  }
  has(e) {
    return this.#k.has(e) || this.#e.has(e);
  }
  recordCall(e, t, o, r, s = {}) {
    if (o === "") return;
    this.#F(
      e,
      {
        tool_name: t,
        tool_use_id: o,
        ...(r !== void 0 && { server: r }),
        ...(s.mcpToolName !== void 0 && { mcp_tool_name: s.mcpToolName }),
        ...(s.noMessage === !0 && { no_message: !0 }),
        ...(s.carried === !0 && { carried: !0 }),
      },
      r === void 0 && s.carried !== !0 && s.owed !== !0 && s.noMessage !== !0,
    );
  }
  markNoMessage(e, t) {
    if (t.length === 0) return;
    let o = new Set(t),
      r = this.#H(e);
    r.records.forEach((s, i) => {
      if (o.has(s.tool_use_id ?? s.event_id) && s.no_message !== !0) {
        if (((r.records[i] = { ...s, no_message: !0 }), r.inFile[i] === !0))
          (r.inFile[i] = !1), r.owed++;
      }
    });
  }
  recordEvent(e, t, o = {}) {
    if (t !== void 0 && (typeof t !== "string" || t === "")) return;
    let r = this.#H(e),
      s = t === void 0 ? void 0 : UH(t);
    if (r.eventEdges.has(R({ tool_name: s, ...o }))) return;
    let i = `event_${Y_e()}`;
    return (this.#F(e, { ...(s !== void 0 && { tool_name: s }), event_id: i, ...o }, !1), i);
  }
  noteResumedInProcess() {
    this.#w = !0;
  }
  needsNoticeEvent(e) {
    let t = UH(e);
    return (
      this.#w ||
      (this.#P &&
        ![...this.#h.values()].some(({ records: o }) =>
          o.some(
            ({ tool_name: r, touched: s, source: i, server: a, mcp_tool_name: l }) =>
              r === t && s === void 0 && i === void 0 && (a === void 0 || l !== void 0),
          ),
        ))
    );
  }
  recordScriptCall(e, t, o, r = {}) {
    let s = this.#m.get(t) ?? 0;
    return (
      this.#m.set(t, s + 1),
      this.#F(e, { tool_name: o, tool_use_id: t, inner_call_index: s, ...r }, !1),
      s
    );
  }
  recordSessionEvent(e, t = {}) {
    this.recordEvent(void 0, e, t),
      this.#i.add(R({ ...(e !== void 0 && { tool_name: UH(e) }), ...t }));
  }
  recordLastingEvent(e, t) {
    let o = t === void 0 ? {} : { plugin_id: t };
    this.recordSessionEvent(e, o);
    let r = R({ tool_name: e, ...o });
    if (!this.#d.has(r)) {
      let s = this.sessionEvents().find((i) => R(i) === r);
      if (s !== void 0) this.#d.set(r, s);
    }
  }
  holdUnstatedFile(e) {
    this.#u.add(e);
  }
  releaseStatedFiles(e) {
    for (let t of this.#u) if (e(t)) this.#u.delete(t);
  }
  list(e) {
    let t = this.#H(e);
    return { records: () => t.records, lossCodes: () => [...t.lossCodes] };
  }
  noteSessionDiskLook() {
    this.#s = !0;
  }
  forgetSessionDiskLook() {
    this.#s = !1;
  }
  isSessionDiskLooked() {
    return this.#s;
  }
  holdsSessionEvent(e) {
    return this.#i.has(R({ tool_name: UH(e) }));
  }
  sessionEvents() {
    return this.records(void 0).filter((e) => e.event_id !== void 0 && this.#i.has(R(e)));
  }
  recordTouch(e, t, o, r) {
    this.#F(
      e,
      {
        ...(o !== void 0 && { tool_name: o }),
        ...("toolUseId" in t
          ? {
              tool_use_id: t.toolUseId,
              ...(t.innerCallIndex !== void 0 && { inner_call_index: t.innerCallIndex }),
            }
          : { event_id: t.eventId }),
        touched: r,
      },
      !1,
    );
  }
  beginWebCall(e, t) {
    if (this.#G(e, t)?.record.web === void 0) this.#y.add(M(t));
    else this.noteWebFacts(e, t, MTe(Out));
  }
  endWebCall(e) {
    this.#y.delete(M(e));
  }
  isAwaitingWebFacts(e) {
    return this.#y.size > 0 && this.#y.has(o8(e) ?? "");
  }
  noteWebFacts(e, t, o) {
    this.endWebCall(t);
    let r = this.#G(e, t);
    if (r === void 0) return;
    let { conversation: s, index: i } = r,
      a = { ...r.record, web: Ot(r.record.web, o) };
    if (s !== void 0 && i >= 0) {
      if (((s.records[i] = a), s.inFile[i] === !0)) (s.inFile[i] = !1), s.owed++;
    }
    this.#p.set(M(t), a);
  }
  #G(e, t) {
    let o = M(t),
      r = this.#h.get(x(e)),
      s = r?.records.findLastIndex((a) => o8(a) === o) ?? -1,
      i = r?.records[s] ?? this.#p.get(o);
    return i !== void 0 && i.tool_name === t.toolName && i.server === void 0 && i.carried !== !0
      ? { record: i, conversation: r, index: s }
      : void 0;
  }
  #F(e, t, o, r = !1) {
    let s = this.#H(e),
      i = t.tool_name === void 0 ? t : { ...t, tool_name: UH(t.tool_name) },
      a = o8(i);
    if (a !== void 0) {
      if (s.keys.has(a)) {
        let l = i.carried === !0 ? void 0 : s.carried.get(a);
        if (l !== void 0) {
          if (s.inFile[l] === !0) s.owed++;
          if (
            ((s.records[l] = i),
            (s.inFile[l] = !1),
            s.carried.delete(a),
            this.#p.set(a, i),
            i.tool_name === Hy)
          )
            this.markIncomplete(e, m$n);
        }
        return;
      }
      if (!this.#p.has(a) && (!r || i.no_message === !0)) this.#p.set(a, i);
      if ((s.keys.add(a), i.carried === !0)) s.carried.set(a, s.records.length);
    }
    if ((s.records.push(i), s.inFile.push(o), i.event_id !== void 0)) s.eventEdges.add(R(i));
    if (!o) s.owed++;
    if (i.tool_name === Hy) this.markIncomplete(e, m$n);
    if (i.tool_use_id !== void 0 && i.inner_call_index !== void 0) {
      let l = this.#m.get(i.tool_use_id) ?? 0;
      if (i.inner_call_index >= l) this.#m.set(i.tool_use_id, i.inner_call_index + 1);
    }
  }
  #H(e) {
    let t = x(e),
      o = this.#h.get(t);
    if (o === void 0)
      (o = {
        records: [],
        inFile: [],
        keys: new Set(),
        eventEdges: new Set(),
        carried: new Map(),
        lossCodes: new Set(),
        owed: 0,
      }),
        this.#h.set(t, o);
    return o;
  }
  records(e) {
    return [...(this.#h.get(x(e))?.records ?? []), ...this.#W(e, !0)];
  }
  #W(e, t) {
    let o = this.#D === void 0 ? {} : { mark_sent_by: this.#D };
    return e === void 0
      ? [...this.#O].flatMap(([r, s]) => (t || !s ? [{ response_id: r, ...o }] : []))
      : [];
  }
  recordResponse(e, t = [], o) {
    if (o !== void 0 && this.isIncomplete(void 0)) this.#D = o;
    for (let r of t) {
      if (this.#O.get(r) === !0) this.#_.push(r);
      this.#O.delete(r);
    }
    this.#O.set(e, !1);
  }
  responsesToList() {
    return [...this.#O.keys()];
  }
  unreported(e, t) {
    return {
      responses: this.responsesToList(),
      lossCodes: t || this.#D !== e ? this.lossCodes(void 0) : [],
    };
  }
  keepUnreported({ responses: e, lossCodes: t }) {
    e.forEach((o) => this.recordResponse(o)), t.forEach((o) => this.markIncomplete(void 0, o));
  }
  owesResponses() {
    return this.#W(void 0, !1).length > 0;
  }
  takeRecordsForEntry(e, t) {
    let o = this.#W(e, t),
      [r] = o;
    if (r !== void 0) {
      if (!t && this.#_.length > 0) r.listed = this.#_;
      (this.#_ = []), this.#O.forEach((a, l) => this.#O.set(l, !0));
    }
    let s = this.#h.get(x(e));
    if (s === void 0) return o;
    if (!t && s.owed === 0) return o;
    let i = [];
    return (
      s.records.forEach((a, l) => {
        if (t || !s.inFile[l]) i.push(a);
        s.inFile[l] = !0;
      }),
      (s.owed = 0),
      [...i, ...o]
    );
  }
  unsent() {
    return [...this.#p.values()];
  }
  neverSent() {
    return this.unsent().filter((e) => !this.#S.has(e));
  }
  hasBuiltField() {
    return this.#R;
  }
  noteBuilt(e, t) {
    if (((this.#R = !0), this.#b.set(e, t), this.#u.size > 0)) this.markIncomplete(void 0, I);
    if (this.#v)
      (this.#v = !1),
        this.unsent()
          .filter(It)
          .forEach((o) => this.#C.add(o));
  }
  noteAnsweredWithoutField() {
    (this.#v = !0), this.markIncomplete(void 0, Ne);
  }
  #K() {
    return this.#x && !this.#R;
  }
  noteSent(e) {
    let { own: t = [], others: o = [] } = this.#b.get(e) ?? {};
    o.forEach((s) => this.#S.add(s));
    let r = o.filter((s) => this.#C.has(s));
    for (let s of [...t, ...r]) {
      let i = o8(s);
      if (i !== void 0 && this.#p.get(i) === s) this.#p.delete(i);
    }
  }
  oweUnsent() {
    if (this.#K()) return;
    let e = this.unsent();
    for (let t of e) this.#F(void 0, t, !1);
    this.markNoMessage(
      void 0,
      e.flatMap((t) => t.tool_use_id ?? t.event_id ?? []),
    );
  }
  recordsNotInFile(e) {
    let t = this.#h.get(x(e));
    return [...(t?.records.filter((o, r) => !t.inFile[r]) ?? []), ...this.#W(e, !1)];
  }
  restoreRecords(e, t, o = []) {
    let r = this.#H(e),
      { records: s, owed: i } = Dt(t, o, r),
      { records: a, inFile: l } = r;
    (r.records = []),
      (r.inFile = []),
      (r.keys = new Set()),
      (r.eventEdges = new Set()),
      (r.carried = new Map()),
      (r.owed = 0);
    let u = new Set(i.map(o8));
    for (let h of s) {
      let { response_id: d } = h;
      if (d !== void 0) {
        if (e === void 0)
          this.#O.set(d, !i.some((g) => g.response_id === d)),
            (this.#D = h.mark_sent_by ?? this.#D);
        continue;
      }
      let m = o8(h);
      this.#F(e, h, m === void 0 || !u.has(m), !0);
    }
    let S = new Set(r.eventEdges);
    a.forEach((h, d) => {
      if (h.event_id !== void 0 && S.has(R(h))) {
        if (!r.keys.has(o8(h) ?? "")) this.#p.delete(o8(h) ?? "");
        return;
      }
      this.#F(e, h, l[d] === !0, !0);
    });
    for (let h of [...Object.keys(RKa), xKa])
      for (let { event_id: d, tool_name: m, plugin_id: g } of s)
        if (d && m === h)
          this.#d.delete(R({ tool_name: m, plugin_id: g })), this.recordLastingEvent(h, g);
  }
  agentsOwing() {
    let e = [];
    for (let [t, o] of this.#h) if (t !== "" && (o.owed > 0 || o.lossCodes.size > 0)) e.push(t);
    return e;
  }
  isIncomplete(e) {
    let t = this.#h.get(x(e))?.lossCodes;
    return t !== void 0 && t.size > 0;
  }
  lossCodes(e) {
    let t = new Set(this.#h.get(x(e))?.lossCodes);
    if (e === void 0 && this.#u.size > 0) t.add(I);
    return [...t];
  }
  derivedFrom() {
    return [...this.#I];
  }
  derivedFromGeneration() {
    return this.#L;
  }
  recordDerivedFrom(e) {
    let t = !1;
    for (let o of e) {
      let r = fmo(o);
      if (!this.#A.has(r)) {
        if ((this.#A.add(r), this.#I.push(o), o.started === void 0)) this.#B.set(r, o);
        t = !0;
      }
    }
    if (t) this.#L++;
    return t;
  }
  recordDerivedFromForSession(e) {
    this.recordDerivedFrom([e]);
    let t = fmo(e);
    if (this.#E.some((o) => fmo(o) === t)) return !1;
    return (this.#E.push(e), !0);
  }
  derivedFromForSession() {
    return [...this.#U, ...this.#E];
  }
  noteAnswered(e) {
    (this.#x ||= e !== void 0),
      e?.forEach((t) => this.#B.delete(fmo(t))),
      (this.#j ||= e !== void 0 || !this.#N);
  }
  noteSessionLeft(e, t) {
    let o = [...this.#B.values(), ...(this.#j ? [e] : [])];
    (this.#U = o.filter(({ id: r }) => r !== t)),
      (this.#B = new Map(this.#U.map((r) => [fmo(r), r]))),
      (this.#j = this.#U.length < o.length),
      (this.#N = e.via === "fork");
  }
  replaceDerivedFrom(e) {
    (this.#I = []),
      this.#A.clear(),
      this.#L++,
      this.recordDerivedFrom([...e, ...this.derivedFromForSession()]);
  }
  markIncomplete(e, t) {
    this.#H(e).lossCodes.add(t), this.#H(void 0).lossCodes.add(t);
  }
  keepHandedOverLists(e) {
    this.#q = e;
  }
  handedOverLists() {
    return this.#q;
  }
  #V;
  noteOrganization(e) {
    if (((this.#V ??= e), this.#V !== e)) this.markIncomplete(void 0, e === void 0 ? Ois : _e);
  }
  #z;
  noteAccount(e = "", t = Ois) {
    if (((this.#z ??= e.toLowerCase()), this.#z !== e.toLowerCase()))
      this.markIncomplete(void 0, this.#z && e ? Be : t);
  }
  noteDelivered(e, t) {
    this.#l.delete(e), this.#l.set(e, t);
    for (let o of this.#l.keys()) {
      if (this.#l.size <= Et) break;
      this.#l.delete(o);
    }
  }
  takeDelivered(e) {
    let t = this.#l.get(e);
    return (this.#l.delete(e), t);
  }
  names() {
    return [...this.#k, ...[...this.#e].filter((e) => !this.#k.has(e))];
  }
  namesOfConversation() {
    return [...this.#e].filter((e) => e === Hy || !this.#k.has(e));
  }
  size() {
    return this.#e.size;
  }
  generation() {
    return this.#t;
  }
  raiseHeaderSizeSteps(e) {
    let t = this.#r;
    if (t && e.count <= t.count && e.bytes <= t.bytes && (t.capped || !e.capped)) return !1;
    return (
      (this.#r = {
        count: Math.max(e.count, t?.count ?? 0),
        bytes: Math.max(e.bytes, t?.bytes ?? 0),
        capped: e.capped || t?.capped === !0,
      }),
      !0
    );
  }
  reportTruncationOnce() {
    if (this.#n) return !1;
    return ((this.#n = !0), !0);
  }
  connectorDownloadsInReach() {
    return this.#o;
  }
  noteConnectorDownloadsInReach(e) {
    if (this.#o !== "found") this.#o = e;
  }
  connectorDataFromEarlierDownload() {
    return this.#c;
  }
  noteConnectorDataFromEarlierDownload() {
    this.#c = !0;
  }
  lastingConnectorDownloads() {
    if (this.#a) return "held";
    try {
      return this.#f?.();
    } catch {
      return "held";
    }
  }
  holdConnectorDownloads() {
    this.#a = !0;
  }
  setLastingConnectorDownloadsReader(e) {
    this.#f = e;
  }
  captureRecords() {
    let e = [];
    return (this.#g.add(e), e);
  }
  endCapture(e) {
    this.#g.delete(e);
  }
  replace(e) {
    this.clear(), this.record(e);
  }
  clear() {
    this.#e.clear(),
      this.#t++,
      (this.#n = !1),
      (this.#o = void 0),
      (this.#c = !1),
      (this.#P = !0),
      this.#i.clear(),
      (this.#s = !1),
      this.#h.delete(x(void 0));
    for (let [e, t] of this.#p) if (this.#K() || this.#S.has(t)) this.#p.delete(e);
    this.#S.clear(),
      this.#O.clear(),
      (this.#_ = []),
      (this.#D = void 0),
      (this.#I = []),
      this.#A.clear(),
      this.#L++;
    for (let [e, t] of this.#d) this.#p.delete(o8(t) ?? ""), this.#F(void 0, t, !1), this.#i.add(e);
    this.#T?.();
  }
  setOnChange(e) {
    this.#T = e;
  }
}
import { homedir as Kt } from "os";
import { resolve as L, sep as gt } from "path";
import { basename as Je, dirname as j, join as Ut } from "path";
function kfi(e) {
  return typeof e === "object" && e !== null;
}
function cp(e, t) {
  return Ge(e, t, Ht, !1);
}
function wm(e, t) {
  return Ge(e, t, Object.entries, !0);
}
function Ge(e, t, o, r) {
  let s = [];
  if (!D(e, t, s)) return !1;
  let i = new Map(),
    a;
  while (s.length > 0) {
    let l = s.pop(),
      u = s.pop(),
      S = i.get(u);
    if (S === l) continue;
    if (S === void 0) i.set(u, l);
    else {
      if (!r) return !1;
      a ??= new Map();
      let c = a.get(u) ?? new Set();
      if (c.has(l)) continue;
      a.set(u, c.add(l));
    }
    if (!_t(u, l)) return !1;
    let h = Object.keys(u),
      d = Object.keys(l);
    if (h.length === d.length && h.every((c, b) => c === d[b])) {
      for (let c of h) if (!D(Reflect.get(u, c), Reflect.get(l, c), s)) return !1;
      continue;
    }
    let m = new Map(o(l)),
      g = o(u);
    if (g.length !== m.size) return !1;
    for (let [c, b] of g) if (!m.has(c) || !D(b, m.get(c), s)) return !1;
  }
  return !0;
}
function D(e, t, o) {
  if (kfi(e) && kfi(t)) return (o.push(e, t), !0);
  return e === t;
}
function Ht(e) {
  return Object.entries(e).filter(([, t]) => t !== void 0);
}
function _t(e, t) {
  if (Array.isArray(e) || Array.isArray(t))
    return Array.isArray(e) && Array.isArray(t) && e.length === t.length;
  return qe(e) && qe(t);
}
function qe(e) {
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
class H {
  walked = new Map();
  folderIsLink = new Map();
  managedMcp = null;
  clearWalk() {
    this.walked.clear(), this.folderIsLink.clear();
  }
  noteWalked(e, t, o) {
    if (!this.walked.has(e)) {
      let r = o();
      this.walked.set(e, r === null ? null : { link: r, read: t });
    }
  }
  forgetWalked(e) {
    this.walked.delete(e);
  }
  linkOf(e) {
    return this.walked.get(e)?.link ?? null;
  }
  isLinked(e) {
    return this.linkOf(e) !== null;
  }
  all() {
    return [...this.walked.values(), this.managedMcp].filter((e) => e !== null);
  }
}
var uOd = [
  "not_admin_owned",
  "other_writable",
  "group_writable",
  "symlinked",
  "unknown",
  "not_evaluated",
  "protected",
];
function fOd({ file: e, folder: t, linked: o, posix: r }) {
  if (!r) return "not_evaluated";
  if (e === void 0 || t === void 0) return o ? "symlinked" : "unknown";
  if (e.uid !== 0 || t.uid !== 0) return "not_admin_owned";
  let s = e.mode | t.mode;
  if ((s & 2) !== 0) return "other_writable";
  if ((s & 16) !== 0) return "group_writable";
  return o ? "symlinked" : "protected";
}
function pOd({ file: e, folder: t, euid: o, groups: r, posix: s }) {
  if (!s || o === void 0) return;
  if (o === 0) return !0;
  let i = [e, t].filter((l) => l !== void 0),
    a = i.map((l) => {
      if (l.uid === o || (l.mode & 2) !== 0) return !0;
      if ((l.mode & 16) === 0) return !1;
      return l.gid === void 0 ? void 0 : r().includes(l.gid);
    });
  if (a.includes(!0)) return !0;
  return i.length < 2 || a.includes(void 0) ? void 0 : !1;
}
class _ {
  documents = new Map();
  folderOwners = new Map();
  siblingRecords = new Map();
  setsOrgPin = !1;
  clear() {
    this.documents.clear(),
      this.folderOwners.clear(),
      this.siblingRecords.clear(),
      (this.setsOrgPin = !1);
  }
  note(e, t) {
    this.documents.set(e, t);
  }
  all() {
    return [...this.documents];
  }
}
function Ke() {
  return {
    answers: null,
    computed: null,
    pass: Promise.resolve(),
    queuedFor: void 0,
    isAnnouncing: !1,
    askedOf: "",
    askedAbout: null,
    visited: [],
    unsettled: new Set(),
  };
}
class N {
  holders = 0;
  tiers;
  baseline;
  lingering;
  tier(e) {
    if (this.holders === 0 && this.lingering !== void 0) {
      let t = this.lingering();
      if (t === void 0) this.lingering = void 0;
      this.tiers = t;
    }
    return this.tiers?.get(e);
  }
  engage(e, t) {
    let o;
    if (this.holders === 0) {
      let s = e(),
        i = t?.() ?? s;
      if (this.lingering !== void 0)
        (o = { tiers: this.tiers, lingering: this.lingering }), (this.lingering = void 0);
      (this.tiers = s), (this.baseline = i);
    }
    this.holders++;
    let r = !1;
    return {
      release: () => {
        if (r) return { last: !1 };
        if (((r = !0), this.holders--, this.holders > 0)) return { last: !1 };
        return (
          (this.tiers = void 0), (this.lingering = void 0), (this.baseline = void 0), { last: !0 }
        );
      },
      abandon: () => {
        if (r) return;
        if (((r = !0), this.holders--, this.holders === 0))
          (this.tiers = o?.tiers), (this.lingering = o?.lingering), (this.baseline = void 0);
      },
    };
  }
  replace(e) {
    if (this.holders !== 1) throw Error("the held copy is shared");
    (this.tiers = e()), (this.baseline = this.tiers);
  }
  whileLive(e) {
    let t = this.tiers,
      o = this.lingering;
    (this.tiers = void 0), (this.lingering = void 0);
    try {
      return e();
    } finally {
      (this.tiers = t), (this.lingering = o);
    }
  }
  baselineTier(e) {
    return this.baseline?.get(e);
  }
  differingTiers(e) {
    return this.baseline === void 0 ? [] : Bt(this.baseline, e);
  }
  rebaseline(e, t) {
    if (this.baseline === void 0) return;
    let o = new Map(this.baseline);
    for (let r of t) {
      let s = e.get(r);
      if (s === void 0) o.delete(r);
      else o.set(r, s);
    }
    this.baseline = o;
  }
  linger(e, t) {
    if (this.holders === 0) (this.tiers = e), (this.lingering = t), (this.baseline = void 0);
  }
  isHeld() {
    return this.holders > 0;
  }
}
function pmo(e) {
  return e !== null && Object.keys(e).length === 0 ? null : e;
}
function Ve(e) {
  return {
    ...e,
    settings: pmo(e.settings),
    unfiltered: pmo(e.unfiltered),
    ...(e.legacy !== void 0 && { legacy: pmo(e.legacy) }),
  };
}
function Bt(e, t) {
  return [...e.keys(), ...[...t.keys()].filter((o) => !e.has(o))].filter((o) => {
    let r = e.get(o),
      s = t.get(o);
    return !wm(r && Ve(r), s && Ve(s));
  });
}
var vfi = ["forceLoginOrgUUID", "forceLoginMethod", "forceLoginGatewayUrl"];
class DTe {
  mergedSettings = null;
  perSource = new Map();
  parsedFiles = new Map();
  readBefore = new Set();
  failedAtFirstRead = new Set();
  lastReadSettings = new Map();
  keptCopiesServed = new Set();
  failedRereads;
  firstReads = new Map();
  ownWritesBeforeFirstCheck = new Map();
  firstReadsChecked = !1;
  hasGivenSettings = new Map();
  readsDisagreed = !1;
  comparison;
  namesLastListed = new Map();
  listingFailed = !1;
  isChangeNoticeWithheld = !1;
  hasStateSubscriber = !1;
  managedDocumentLinks = new H();
  managedFileProtections = new _();
  folderListings = new Map();
  rawFolderListings = new Map();
  frozenMembership = void 0;
  policyLayerEpoch = 0;
  managedReread = void 0;
  managedRereadGaveUp = !1;
  managedFileReads = new Map();
  primedFiles = new Set();
  policyWalks = 0;
  walkedFolders = new Map();
  policy = {};
  lastPolicyEnvComposition = null;
  isLoadingFromDisk = !1;
  autoModeUntrustedSourceWarned = !1;
  parentLeftOutReason = null;
  autoModeHostedSourcesWarned = new Set();
  changed = ze();
  saveFailed = ze();
  internalWrites = new Map();
  hookBlockedFiles = new Set();
  hookVerdictRuns = new Map();
  configChangeGate;
  enabledSources;
  inlineFlagParse;
  repoTierFreeze;
  constructor(e) {
    this.repoTierFreeze = e?.repoTierFreeze ?? new N();
  }
  hookedMerge = Ke();
  pluginBase;
  userBase = {};
  pluginAgentSettingProvider;
  subagentStatusLinePluginContext;
  epoch = 0;
  systemSpaceServingLogged = !1;
  systemAttestationContradicted = !1;
  backendReadResetTail = Promise.resolve();
  backgroundWorkTail = Promise.resolve();
  invalidated = ze();
  pluginBaseLoaded = !1;
  primer;
  lastSeededUserLayer;
  localStoreProbes = new Qe();
  retained = new Map();
  retainedListings = new Map();
  noteRead(e, t, o) {
    let r = t.settings === null ? t.errors.find((s) => s.errorClass === "unreadable") : void 0;
    if (r !== void 0) {
      let s = !this.readBefore.has(e);
      if (!s || !this.failedAtFirstRead.has(e)) this.failedRereads?.count(r, o, s);
      if (s) this.failedAtFirstRead.add(e);
      if (r.errno === "ERR_FILE_TOO_LARGE") this.lastReadSettings.delete(e);
      return;
    }
    if ((this.failedAtFirstRead.delete(e), this.keptCopiesServed.delete(e), t.settings === null))
      this.lastReadSettings.delete(e);
    else this.lastReadSettings.set(e, t.settings);
    if (t.loadState === "absent") this.readBefore.delete(e);
    else this.readBefore.add(e);
  }
  settingsAtLastRead(e) {
    return this.lastReadSettings.get(e);
  }
  noteSaved(e, t) {
    this.keptCopiesServed.delete(e), this.lastReadSettings.set(e, t);
  }
  forgetLastRead(e) {
    return (this.lastReadSettings.delete(e), this.keptCopiesServed.delete(e));
  }
  noteKeptCopyServed(e) {
    this.keptCopiesServed.add(e);
  }
  noteFirstRead(e, t) {
    if (!this.firstReadsChecked && !this.firstReads.has(e)) this.firstReads.set(e, t);
  }
  noteReadFromDisk(e, t) {
    let o = this.hasGivenSettings.get(e);
    if (o === void 0 || t) (this.readsDisagreed ||= o === !1), this.hasGivenSettings.set(e, t);
    else if (o)
      if (this.comparison === void 0) this.readsDisagreed = !0;
      else this.comparison.lostAFile = !0;
  }
  noteFolderListed(e, t) {
    let o = new Set(t === "failed" ? [] : t);
    for (let s of this.hasGivenSettings.keys())
      if (j(s) === e && !o.has(Je(s))) this.noteReadFromDisk(s, !1);
    let r = this.namesLastListed.get(e);
    if (r !== void 0)
      for (let s of o) {
        let i = Ut(e, s);
        if (!r.has(s) && !this.hasGivenSettings.has(i)) this.hasGivenSettings.set(i, !1);
      }
    this.namesLastListed.set(e, o), (this.listingFailed ||= t === "failed");
  }
  takeMisread(e) {
    if (this.mergedSettings !== null && !this.readsDisagreed && !this.listingFailed) return !1;
    let t = { lostAFile: !1 };
    this.comparison = t;
    let o = this.listingFailed;
    this.listingFailed = !1;
    try {
      this.invalidateAll(), e();
    } catch (s) {
      throw ((this.listingFailed ||= o), s);
    } finally {
      this.comparison = void 0;
    }
    if (t.lostAFile) return (this.invalidateAll(), !1);
    let r = this.readsDisagreed;
    if (((this.readsDisagreed = !1), this.listingFailed)) this.invalidateAll();
    return r;
  }
  managedRereadInFlight() {
    return this.managedReread;
  }
  beginManagedReread(e) {
    this.managedReread = e;
  }
  releaseManagedReread(e) {
    if (this.managedReread === e) this.managedReread = void 0;
  }
  giveUpManagedReread() {
    this.managedRereadGaveUp = !0;
  }
  managedRereadGivenUp() {
    return this.managedRereadGaveUp;
  }
  noteRawFolderListing(e, t) {
    let o = this.rawFolderListings.get(e),
      r = new Set(o?.names),
      s = o?.common,
      i = s;
    if (t !== "failed") {
      let a = t === "absent" ? [] : t;
      for (let l of a) r.add(l);
      i = new Set(s === void 0 ? a : a.filter((l) => s.has(l)));
    }
    this.rawFolderListings.set(e, {
      names: r,
      common: i,
      failed: (o?.failed ?? !1) || t === "failed",
    });
  }
  rawFolderListing(e) {
    return this.rawFolderListings.get(e);
  }
  frozenFolderMembership(e) {
    let t = this.frozenMembership?.get(e);
    if (t === void 0) return;
    return C([...t, ...(this.rawFolderListings.get(e)?.names ?? [])]).sort();
  }
  freezeManagedFolderMembership(e) {
    let t = new Map();
    for (let o of C([...this.rawFolderListings.keys(), ...this.folderListings.keys(), ...e.keys()]))
      t.set(
        o,
        C([
          ...(this.rawFolderListings.get(o)?.names ?? []),
          ...(this.primedFolderListing(o) ?? []),
          ...(e.get(o) ?? []),
        ]).sort(),
      );
    (this.frozenMembership = t), this.dropDerivedCaches("policySettings");
  }
  installRereadPolicyDocument(e, t) {
    this.parsedFiles.set(e, t),
      this.noteReadFromDisk(e, t.settings !== null),
      this.primedFiles.delete(e),
      this.managedDocumentLinks.forgetWalked(e),
      this.dropDerivedCaches("policySettings");
  }
  noteOwnWrite(e, t) {
    if (!this.firstReadsChecked)
      this.ownWritesBeforeFirstCheck.set(e, {
        writes: (this.ownWritesBeforeFirstCheck.get(e)?.writes ?? 0) + 1,
        contentHash: t,
      });
  }
  withdrawOwnWrite(e) {
    let t = this.ownWritesBeforeFirstCheck.get(e);
    if (t !== void 0 && t.writes > 1)
      this.ownWritesBeforeFirstCheck.set(e, { ...t, writes: t.writes - 1 });
    else this.ownWritesBeforeFirstCheck.delete(e);
  }
  forgetFirstReads({ checkAgain: e = !1 } = {}) {
    if ((this.firstReads.clear(), this.ownWritesBeforeFirstCheck.clear(), e))
      (this.firstReadsChecked = !1),
        this.hasGivenSettings.clear(),
        this.namesLastListed.clear(),
        (this.readsDisagreed = !1),
        (this.listingFailed = !1),
        (this.isChangeNoticeWithheld = !1),
        this.readBefore.clear(),
        this.failedAtFirstRead.clear(),
        this.lastReadSettings.clear(),
        this.keptCopiesServed.clear();
  }
  setPluginBase(e) {
    (this.pluginBase = e), (this.pluginBaseLoaded = !0);
  }
  setUserBase(e) {
    (this.userBase = e), (this.mergedSettings = null);
  }
  clearPluginBase() {
    (this.pluginBase = void 0),
      (this.pluginAgentSettingProvider = void 0),
      (this.subagentStatusLinePluginContext = void 0);
  }
  invalidateAll(e) {
    if (
      (this.epoch++,
      (this.mergedSettings = null),
      this.perSource.clear(),
      this.parsedFiles.clear(),
      this.managedDocumentLinks.clearWalk(),
      this.managedFileProtections.clear(),
      this.primedFiles.clear(),
      (this.policyWalks = 0),
      this.walkedFolders.clear(),
      this.folderListings.clear(),
      this.rawFolderListings.clear(),
      (this.frozenMembership = void 0),
      this.policyLayerEpoch++,
      (this.managedReread = void 0),
      (this.managedRereadGaveUp = !1),
      (this.policy = {}),
      e?.userLayer === "retain" && ae() && this.primer !== void 0)
    ) {
      for (let [t, o] of this.retained) this.parsedFiles.set(t, o.parsed), this.primedFiles.add(t);
      for (let [t, o] of this.retainedListings) this.folderListings.set(t, o.names);
    } else this.retained.clear(), this.retainedListings.clear();
    this.invalidated.emit();
  }
  invalidatePolicyLayer() {
    (this.mergedSettings = null),
      this.perSource.delete("policySettings"),
      (this.policy = {}),
      (this.frozenMembership = void 0),
      (this.managedReread = void 0),
      this.policyLayerEpoch++;
  }
  invalidateFlagSource() {
    this.perSource.delete("flagSettings");
  }
  onInvalidate(e) {
    return this.invalidated.subscribe(e);
  }
  seedParsedFile(e, t, o, r) {
    if (r !== this.epoch) return !1;
    let s = this.parsedFiles.get(e),
      i = s !== void 0 && q(s, o),
      a = !i,
      l = i ? s : o;
    if (
      (this.parsedFiles.set(e, l),
      this.noteRead(e, l, t === "policySettings"),
      t === "userSettings")
    )
      this.lastSeededUserLayer = { path: e, parsed: l };
    if (a || this.primedFiles.has(e)) this.primedFiles.add(e);
    let u = this.retained.get(e);
    if (u !== void 0) u.parsed = l;
    if (a) this.dropDerivedCaches(t);
    return !0;
  }
  walkReadDiffers(e, t) {
    let o = this.parsedFiles.get(e);
    return o !== void 0 && !this.primedFiles.has(e) && !wm(o, t);
  }
  unseedParsedFile(e, t, o) {
    if (o !== this.epoch) return;
    if (
      (this.retained.delete(e),
      !this.primedFiles.has(e) || (t === "policySettings" && this.policyWalks > 0))
    )
      return;
    this.primedFiles.delete(e), this.parsedFiles.delete(e), this.dropDerivedCaches(t);
  }
  dropDerivedCaches(e) {
    if ((this.perSource.delete(e), (this.mergedSettings = null), e === "policySettings"))
      this.policy = {};
  }
  primedFolderListing(e) {
    return ae() ? this.folderListings.get(e) : void 0;
  }
  folderListingForPolicyWalk(e) {
    if (!ae()) return;
    this.policyWalks++;
    let t = this.folderListings.get(e);
    if (!this.walkedFolders.has(e) || t !== void 0) this.walkedFolders.set(e, t ?? null);
    return t;
  }
  noteWalkListing(e, t) {
    if (!ae()) return;
    this.walkedFolders.set(e, t);
  }
  get policyWalkCount() {
    return this.policyWalks;
  }
  policyInstallVerdict(e, t, o) {
    let r = this.parsedFiles.get(e);
    if (r === void 0 || q(r, t)) return "install";
    if (!this.primedFiles.has(e)) return "raced";
    if (this.policyWalks === 0) return "install";
    return this.policyWalks > o ? "raced" : "deferred";
  }
  folderInstallVerdict(e, t, o) {
    if (!this.walkedFolders.has(e)) return this.hasParsedDropInOutside(e, t) ? "raced" : "install";
    let r = this.walkedFolders.get(e);
    if (r !== null && r !== void 0 && wm(r, t)) return "install";
    return this.policyWalks > o ? "raced" : "deferred";
  }
  seedFolderListing(e, t, o) {
    if (o !== this.epoch) return !1;
    let r = this.folderListings.get(e);
    this.folderListings.set(e, t);
    let s = this.retainedListings.get(e);
    if (s !== void 0) s.names = t;
    if (r !== void 0 && !wm(r, t)) this.dropDerivedCaches("policySettings");
    return !0;
  }
  walkReadManagedFileIn(e, t) {
    for (let [o, r] of this.parsedFiles)
      if (
        !o.includes("\x00") &&
        !this.primedFiles.has(o) &&
        (r.settings !== null || r.errors.length > 0) &&
        (o === e || j(o) === t)
      )
        return !0;
    return !1;
  }
  walkRead(e) {
    return this.parsedFiles.has(e) && !this.primedFiles.has(e);
  }
  parsedDropInNames(e) {
    let t = [];
    for (let o of this.parsedFiles.keys())
      if (!o.includes("\x00") && !this.primedFiles.has(o) && j(o) === e) t.push(Je(o));
    return t;
  }
  hasParsedDropInOutside(e, t) {
    let o = new Set(t);
    return this.parsedDropInNames(e).some((r) => !o.has(r));
  }
  clearFolderListing(e, t) {
    if (t !== this.epoch) return;
    if ((this.retainedListings.delete(e), !this.folderListings.has(e) || this.walkedFolders.has(e)))
      return;
    this.folderListings.delete(e), this.dropDerivedCaches("policySettings");
  }
  retainLayer(e, t) {
    let o = this.parsedFiles.get(e),
      r = { parsed: o !== void 0 && q(o, t) ? o : t };
    return (
      this.retained.set(e, r),
      () => {
        if (this.retained.get(e) === r) this.retained.delete(e);
      }
    );
  }
  dropRetainedLayer(e) {
    this.retained.delete(e);
  }
  retainFolderListing(e, t) {
    let o = { names: t };
    return (
      this.retainedListings.set(e, o),
      () => {
        if (this.retainedListings.get(e) === o) this.retainedListings.delete(e);
      }
    );
  }
}
class Qe {
  ownerUidsByRoot = new Map();
  realHomeDir = void 0;
  canonicalRootOwnerUids(e, t) {
    let o = this.ownerUidsByRoot.get(e);
    if (o !== void 0) return o;
    let r = t(e);
    return (this.ownerUidsByRoot.set(e, r), r);
  }
  hasCanonicalRootOwnerUids(e) {
    return this.ownerUidsByRoot.has(e);
  }
  primeCanonicalRootOwnerUids(e, t) {
    if (this.ownerUidsByRoot.has(e)) return !1;
    return (this.ownerUidsByRoot.set(e, t), !0);
  }
  clearCanonicalRootOwnerUids() {
    this.ownerUidsByRoot.clear();
  }
  normalizedRealHomeDir(e) {
    return ((this.realHomeDir ??= e()), this.realHomeDir);
  }
  clearNormalizedRealHomeDir() {
    this.realHomeDir = void 0;
  }
}
var Lis = new W(() => new DTe());
function q(e, t) {
  return wm({ ...e, fileOwner: void 0 }, { ...t, fileOwner: void 0 });
}
var NCt = se({ value: !1 }, (e) => {
    e.value = !1;
  }),
  Ttr = se({ value: void 0 }, (e) => {
    e.value = void 0;
  }),
  His = se({ value: void 0 }, (e) => {
    e.value = void 0;
  });
function Qae() {
  return {
    sent: new Set(),
    rejected: new Set(),
    declaredTools: void 0,
    noChannelTools: void 0,
    turnDeniedTools: void 0,
    declaredToolsDecided: !1,
    leadingTools: void 0,
    nameOnlyAnnouncements: new Set(),
    surfacedOnWire: new Set(),
    definedByValue: new Set(),
    inlineToolsRefusal: { rejectedHeader: void 0, announcementsByName: new Set() },
    advisorHeld: void 0,
    heldRemoteDeviceTools: void 0,
    declaresGitStatusCheck: !1,
    wireShapeSeed: void 0,
    webSearchHistoryRejected: !1,
    mediaItemCap: void 0,
    refusedToolSchemas: new Map(),
    systemMessagesAcceptedBy: new Set(),
    nameOnlyEntries: { held: new Set(), refused: !1, reported: void 0 },
    toolOffers: void 0,
  };
}
function w0(e) {
  return {
    sent: new Set(e.sent),
    rejected: new Set(e.rejected),
    declaredTools: void 0,
    noChannelTools: void 0,
    turnDeniedTools: void 0,
    declaredToolsDecided: !1,
    leadingTools: void 0,
    nameOnlyAnnouncements: new Set(e.nameOnlyAnnouncements),
    surfacedOnWire: new Set(e.surfacedOnWire),
    definedByValue: new Set(e.definedByValue),
    inlineToolsRefusal: {
      rejectedHeader: e.inlineToolsRefusal.rejectedHeader,
      announcementsByName: new Set(e.inlineToolsRefusal.announcementsByName),
    },
    advisorHeld: e.advisorHeld,
    heldRemoteDeviceTools: void 0,
    declaresGitStatusCheck: !1,
    wireShapeSeed: e.wireShapeSeed,
    webSearchHistoryRejected: e.webSearchHistoryRejected,
    mediaItemCap: e.mediaItemCap,
    refusedToolSchemas: new Map(e.refusedToolSchemas),
    systemMessagesAcceptedBy: new Set(e.systemMessagesAcceptedBy),
    nameOnlyEntries: { ...e.nameOnlyEntries, held: new Set(e.nameOnlyEntries.held) },
    toolOffers: void 0,
  };
}
function CGt(e) {
  return {
    sent: new Set(e.sent),
    rejected: new Set(e.rejected),
    declaredTools: e.declaredTools,
    noChannelTools: e.noChannelTools,
    turnDeniedTools: e.turnDeniedTools,
    declaredToolsDecided: e.declaredToolsDecided,
    leadingTools: e.leadingTools,
    nameOnlyAnnouncements: new Set(e.nameOnlyAnnouncements),
    surfacedOnWire: new Set(e.surfacedOnWire),
    definedByValue: new Set(e.definedByValue),
    inlineToolsRefusal: {
      rejectedHeader: e.inlineToolsRefusal.rejectedHeader,
      announcementsByName: new Set(e.inlineToolsRefusal.announcementsByName),
    },
    advisorHeld: e.advisorHeld,
    heldRemoteDeviceTools: e.heldRemoteDeviceTools,
    declaresGitStatusCheck: e.declaresGitStatusCheck,
    wireShapeSeed: e.wireShapeSeed,
    webSearchHistoryRejected: e.webSearchHistoryRejected,
    mediaItemCap: e.mediaItemCap,
    refusedToolSchemas: new Map(e.refusedToolSchemas),
    systemMessagesAcceptedBy: new Set(e.systemMessagesAcceptedBy),
    nameOnlyEntries: { ...e.nameOnlyEntries, held: new Set(e.nameOnlyEntries.held) },
    toolOffers: e.toolOffers && {
      answers: new Map(e.toolOffers.answers),
      asking: new Map(),
      unanswered: new Set(),
      asker: e.toolOffers.asker,
      askerAtCall: e.toolOffers.askerAtCall,
      unasked: e.toolOffers.unasked,
      isBorrowed: e.toolOffers.isBorrowed,
      askedAt: e.toolOffers.askedAt,
      waiting: e.toolOffers.waiting,
      stale: e.toolOffers.stale,
      disputed: new Set(e.toolOffers.disputed),
    },
  };
}
function Nis(e) {
  mmo(e),
    (e.leadingTools = void 0),
    e.nameOnlyEntries.held.clear(),
    (e.nameOnlyEntries.refused = !1),
    (e.nameOnlyEntries.reported = void 0),
    (e.toolOffers = void 0),
    (e.declaresGitStatusCheck = !1);
}
function mmo(e) {
  (e.declaredTools = void 0),
    (e.noChannelTools = void 0),
    (e.declaredToolsDecided = !1),
    (e.heldRemoteDeviceTools = void 0);
}
function g$n(e) {
  e.systemMessagesAcceptedBy.clear();
  let t = e.wireShapeSeed;
  if (t === void 0) return;
  for (let o of t.sent) e.sent.delete(o);
  for (let o of t.rejected) e.rejected.delete(o);
  e.wireShapeSeed = void 0;
}
function IKa(e, t) {
  for (let o of t.sent) b0(e, o);
  for (let o of t.rejected) Ny(e, o);
  e.wireShapeSeed = t;
}
function mOd(e, t) {
  let o = e.wireShapeSeed;
  e.wireShapeSeed = {
    record: o?.record ?? {},
    sent: o?.sent ?? [],
    rejected: [...(o?.rejected ?? []), t],
  };
}
function y$n(e) {
  e.advisorHeld = void 0;
}
function Fis(e) {
  let { rejectedHeader: t, announcementsByName: o } = e.inlineToolsRefusal;
  if (t !== void 0) e.rejected.delete(t), (e.inlineToolsRefusal.rejectedHeader = void 0);
  for (let r of o) e.nameOnlyAnnouncements.delete(r);
  o.clear();
}
function MKa(e) {
  return ((e.advisorHeld = void 0), e);
}
function _$n(e) {
  e.declaredToolsDecided = !0;
}
function T(e) {
  let t = Qae();
  if (
    ((t.declaredTools = e.declaredTools),
    (t.noChannelTools = e.noChannelTools),
    (t.turnDeniedTools = e.turnDeniedTools),
    (t.declaredToolsDecided = e.declaredToolsDecided),
    (t.leadingTools = e.leadingTools),
    (t.advisorHeld = e.advisorHeld),
    (t.heldRemoteDeviceTools = e.heldRemoteDeviceTools),
    (t.declaresGitStatusCheck = e.declaresGitStatusCheck),
    e.wireShapeSeed !== void 0)
  )
    IKa(t, e.wireShapeSeed);
  let { rejectedHeader: o, announcementsByName: r } = e.inlineToolsRefusal;
  if (o !== void 0) DKa(t, o);
  LKa(t, r),
    (t.webSearchHistoryRejected = e.webSearchHistoryRejected),
    (t.mediaItemCap = e.mediaItemCap);
  for (let [s, i] of e.refusedToolSchemas) t.refusedToolSchemas.set(s, i);
  return (
    (t.nameOnlyEntries.refused = e.nameOnlyEntries.refused),
    (t.nameOnlyEntries.reported = e.nameOnlyEntries.reported),
    (t.toolOffers = e.toolOffers),
    t
  );
}
function DKa(e, t) {
  Ny(e, t), (e.inlineToolsRefusal.rejectedHeader = t);
}
function LKa(e, t) {
  for (let o of t) e.inlineToolsRefusal.announcementsByName.add(o), e.nameOnlyAnnouncements.add(o);
}
function Atr(e, t) {
  if (e.declaredTools === void 0) e.declaredTools = t;
  _$n(e);
}
function RGt(e) {
  return e.definedByValue.size === 0
    ? e.surfacedOnWire
    : new Set([...e.surfacedOnWire, ...e.definedByValue]);
}
function b0(e, t) {
  if (!e.rejected.has(t)) e.sent.add(t);
}
function uA(e, t) {
  return e.sent.has(t) && !e.rejected.has(t);
}
function Ny(e, t) {
  e.sent.delete(t), e.rejected.add(t);
}
function Al(e, t) {
  return e.rejected.has(t);
}
function FCt(e, t) {
  e.sent.delete(t), e.rejected.delete(t);
}
function hOd(e) {
  e.webSearchHistoryRejected = !0;
}
function $is(e) {
  e.webSearchHistoryRejected = !1;
}
function Efi(e, t) {
  return e.mediaItemCap?.model === t ? e.mediaItemCap : void 0;
}
function Tfi(e, t) {
  e.mediaItemCap = t;
}
function S$n(e) {
  e.mediaItemCap = void 0;
}
function Uis(e) {
  e.refusedToolSchemas.clear();
}
class G {
  spawner = void 0;
  pairings = new Map();
  mainEnsureInFlight = !1;
  mainSlotBlocked = !1;
  mainPointers = new Map();
  mainBlockedTypes = new Set();
  mainAtGate = new Set();
  allPairings() {
    return [...this.pairings.values()].flat();
  }
}
class V {
  #e = Qae();
  #t = void 0;
  #n;
  toolsUsed = void 0;
  stickyBetas() {
    return this.#e;
  }
  unlatchStickyBetas() {
    this.#e = T(this.#e);
  }
  atisLatch() {
    return this.#t;
  }
  replaceAtisLatch(e) {
    (this.#t = e), this.#n?.(e);
  }
  watchAtisLatch(e) {
    this.#n = e;
  }
  reset() {
    (this.#e = Qae()), (this.#t = void 0), this.toolsUsed?.clear();
  }
}
var w$n = { inputTokens: 0, outputTokens: 0, cacheReadInputTokens: 0, cacheCreationInputTokens: 0 };
function w(e) {
  let t = Object.create(null);
  return Object.assign(t, e);
}
function $e(e) {
  let t = w();
  for (let [o, r] of Object.entries(e)) t[o] = { ...r };
  return t;
}
class z {
  #e = 0;
  #t = 0;
  #n = 0;
  #r = 0;
  #o = Date.now();
  #s = void 0;
  #i = 0;
  #d = 0;
  #u = 0;
  #c = w$n;
  #f = 0;
  #a = 0;
  #g = new Map();
  #l = w$n;
  #h = !1;
  #m = 0;
  #p = w();
  #S = void 0;
  #C = null;
  #v = null;
  #y = null;
  spendRecorded = ze();
  totalCostUSD() {
    return this.#e;
  }
  restoredCostUSD() {
    return this.#u;
  }
  restoredTokens() {
    return this.#c;
  }
  sideQueryCostUSD() {
    return this.#f;
  }
  modelCallCostUSD() {
    return this.#a;
  }
  agentSpend(e) {
    return this.#g.get(e);
  }
  totalAPIDuration() {
    return this.#t;
  }
  totalAPIDurationWithoutRetries() {
    return this.#n;
  }
  totalToolDuration() {
    return this.#r;
  }
  totalDuration() {
    return Math.max(0, Date.now() - this.#o);
  }
  sessionStartTime() {
    return this.#s ?? this.#o;
  }
  totalLinesAdded() {
    return this.#i;
  }
  totalLinesRemoved() {
    return this.#d;
  }
  hasUnknownModelCost() {
    return this.#h;
  }
  safetyStops() {
    return this.#m;
  }
  modelUsage() {
    return this.#p;
  }
  usageForModel(e) {
    return this.#p[e];
  }
  trackUsageSinceLastResult() {
    this.#S ??= w();
  }
  usageSinceLastResult() {
    return this.#S;
  }
  takeUsageSinceLastResult() {
    let e = this.#S;
    if (e !== void 0) this.#S = w();
    return e;
  }
  totalInputTokens() {
    return this.#b("inputTokens");
  }
  totalOutputTokens() {
    return this.#b("outputTokens");
  }
  totalCacheReadInputTokens() {
    return this.#b("cacheReadInputTokens");
  }
  totalCacheCreationInputTokens() {
    return this.#b("cacheCreationInputTokens");
  }
  totalWebSearchRequests() {
    return this.#b("webSearchRequests");
  }
  #b(e) {
    let t = 0;
    for (let o of Object.values(this.#p)) t += o[e];
    return t;
  }
  recordApiDuration(e, t) {
    (this.#t += e), (this.#n += t);
  }
  spentTokens() {
    return this.#l;
  }
  recordSpentTokens(e) {
    let t = this.#l;
    (this.#l = {
      inputTokens: t.inputTokens + e.inputTokens,
      outputTokens: t.outputTokens + e.outputTokens,
      cacheReadInputTokens: t.cacheReadInputTokens + e.cacheReadInputTokens,
      cacheCreationInputTokens: t.cacheCreationInputTokens + e.cacheCreationInputTokens,
    }),
      this.spendRecorded.emit();
  }
  recordCost(e, t, o) {
    (this.#p[o] = t), (this.#e += e), this.spendRecorded.emit();
  }
  recordSideQueryCost(e) {
    if (Number.isFinite(e) && e >= 0) (this.#f += e), this.spendRecorded.emit();
  }
  recordModelCallCost(e) {
    if (Number.isFinite(e) && e >= 0) this.#a += e;
  }
  replaceAgentSpend(e, t) {
    this.#g.set(e, t);
  }
  recordToolDuration(e) {
    this.#r += e;
  }
  recordLinesChanged(e, t) {
    (this.#i += e), (this.#d += t);
  }
  markUnknownModelCost() {
    this.#h = !0;
  }
  recordSafetyStop() {
    this.#m += 1;
  }
  zeroDurationsAndCostForTests() {
    (this.#t = 0), (this.#n = 0), (this.#e = 0), (this.#u = 0), (this.#a = 0);
  }
  restartClock() {
    (this.#o = Date.now()), this.anchorLogicalStart(void 0);
  }
  anchorLogicalStart(e) {
    this.#s = e === void 0 ? void 0 : Math.min(e, this.#o);
  }
  restore(
    {
      totalCostUSD: e,
      totalAPIDuration: t,
      totalAPIDurationWithoutRetries: o,
      totalToolDuration: r,
      totalLinesAdded: s,
      totalLinesRemoved: i,
      lastDuration: a,
      startTime: l,
      modelUsage: u,
      hasUnknownModelCost: S,
      modelCallCostUSD: h,
    },
    d,
  ) {
    if (
      ((this.#y = d),
      (this.#e = e),
      (this.#u = e),
      (this.#t = t),
      (this.#n = o),
      (this.#r = r),
      (this.#i = s),
      (this.#d = i),
      (this.#h = S ?? !1),
      (this.#a = h ?? 0),
      this.#g.clear(),
      u)
    )
      this.#p = w(u);
    if (
      ((this.#c = {
        inputTokens: this.totalInputTokens(),
        outputTokens: this.totalOutputTokens(),
        cacheReadInputTokens: this.totalCacheReadInputTokens(),
        cacheCreationInputTokens: this.totalCacheCreationInputTokens(),
      }),
      a !== void 0)
    )
      this.#o = Date.now() - a;
    this.anchorLogicalStart(l);
  }
  registerSaver(e) {
    this.#C = e;
  }
  runSaver(e, t) {
    (this.#C ?? (t ? t.#C : null))?.(e);
  }
  registerTranscriptRecorder(e) {
    this.#v = e;
  }
  runTranscriptRecorder(e, t, o) {
    (this.#v ?? (o ? o.#v : null))?.(e, t);
  }
  snapshot() {
    return {
      ownerSessionId: this.#y,
      totalCostUSD: this.#e,
      totalAPIDuration: this.#t,
      totalAPIDurationWithoutRetries: this.#n,
      totalToolDuration: this.#r,
      startTime: this.#o,
      sessionLogicalStartTime: this.#s,
      totalLinesAdded: this.#i,
      totalLinesRemoved: this.#d,
      restoredCostUSD: this.#u,
      restoredTokens: this.#c,
      hasUnknownModelCost: this.#h,
      modelCallCostUSD: this.#a,
      safetyStops: this.#m,
      modelUsage: $e(this.#p),
      agentSpend: new Map(this.#g),
    };
  }
  restoreSnapshot(e) {
    (this.#y = e.ownerSessionId),
      (this.#e = e.totalCostUSD),
      (this.#t = e.totalAPIDuration),
      (this.#n = e.totalAPIDurationWithoutRetries),
      (this.#r = e.totalToolDuration),
      (this.#o = e.startTime),
      (this.#s = e.sessionLogicalStartTime),
      (this.#i = e.totalLinesAdded),
      (this.#d = e.totalLinesRemoved),
      (this.#u = e.restoredCostUSD),
      (this.#c = e.restoredTokens),
      (this.#h = e.hasUnknownModelCost),
      (this.#a = e.modelCallCostUSD),
      (this.#m = e.safetyStops),
      (this.#p = $e(e.modelUsage)),
      (this.#g = new Map(e.agentSpend));
  }
  claim(e) {
    this.#y ??= e;
  }
  scopeTo(e) {
    this.#y = e;
  }
  ownerSessionId() {
    return this.#y;
  }
  belongsTo(e) {
    return this.#y === e;
  }
  reset(e) {
    (this.#y = e),
      (this.#e = 0),
      (this.#u = 0),
      (this.#c = w$n),
      (this.#t = 0),
      (this.#n = 0),
      (this.#r = 0),
      (this.#o = Date.now()),
      this.anchorLogicalStart(void 0),
      (this.#i = 0),
      (this.#d = 0),
      (this.#h = !1),
      (this.#a = 0),
      (this.#m = 0),
      (this.#p = w()),
      this.#g.clear();
  }
}
class J {
  #e = new Set();
  #t = new Map();
  openQuestion = new Map();
  lastSwitch = new Map();
  stoppedUnder = new Map();
  consentSessionFallback(e) {
    return this.#e.has(e);
  }
  replaceConsentSessionFallback(e, t) {
    if (t) this.#e.add(e);
    else this.#e.delete(e);
  }
  sessionConsentKey(e) {
    return this.#t.get(e) ?? null;
  }
  replaceSessionConsentKey(e, t) {
    if (t === null) this.#t.delete(e);
    else this.#t.set(e, t);
  }
  reset() {
    this.#e.clear(),
      this.#t.clear(),
      this.openQuestion.clear(),
      this.lastSwitch.clear(),
      this.stoppedUnder.clear();
  }
}
class Q {
  #e = { registeredHooks: null };
  #t = void 0;
  #n = void 0;
  holder() {
    return this.#e;
  }
  mainThreadAgentType() {
    return this.#t;
  }
  replaceMainThreadAgentType(e) {
    this.#t = e;
  }
  mainThreadAgentHooks() {
    return this.#n;
  }
  replaceMainThreadAgentHooks(e) {
    this.#n = e;
  }
  reset() {
    (this.#e = { registeredHooks: null }), (this.#t = void 0), (this.#n = void 0);
  }
}
class Y {
  #e = new Map();
  #t = new WeakMap();
  skills() {
    return this.#e;
  }
  lookup(e) {
    return this.#e.get(e);
  }
  record(e, t) {
    this.#e.set(e, t);
  }
  forget(e) {
    this.#e.delete(e);
  }
  forgetUntilRecall(e, t) {
    let o = new Map();
    for (let r of e) {
      let s = this.#e.get(r);
      if (s !== void 0) o.set(r, s), this.#e.delete(r);
    }
    this.#t.set(t, o);
  }
  recall(e) {
    for (let [t, o] of this.#t.get(e) ?? []) this.#e.set(t, o);
    this.#t.delete(e);
  }
  forgetAll() {
    this.#e.clear();
  }
  reset() {
    this.#e = new Map();
  }
}
class X {
  #e = [];
  #t;
  #n;
  #r;
  #o;
  #s;
  mainToolsAndModel;
  approvedServers() {
    return this.#e;
  }
  approveServers(e, t) {
    for (let o of t)
      if (!this.#e.some((r) => r.name === o && r.workspaceKey === e))
        this.#e.push({ name: o, workspaceKey: e });
  }
  registerClientsAccessor(e) {
    this.#t = e;
  }
  acquireClientsAccessor(e) {
    if (this.#t) return () => {};
    return (
      (this.#t = e),
      () => {
        if (this.#t === e) this.#t = void 0;
      }
    );
  }
  clientsFromAccessor() {
    return this.#t?.();
  }
  registerTenantClients(e) {
    this.#n = e;
  }
  clientsFromAccessorOrTenant() {
    return (this.#t ?? this.#n)?.();
  }
  registerConnectedClientWiring(e) {
    this.#r = e;
  }
  connectedClientWiring() {
    return this.#r;
  }
  registerToolsSwapper(e) {
    this.#o = e;
  }
  acquireToolsSwapper(e) {
    if (this.#o) return () => {};
    return (
      (this.#o = e),
      () => {
        if (this.#o === e) this.#o = void 0;
      }
    );
  }
  swapServerTools(e, t, o) {
    if (!this.#o) return !1;
    return this.#o(e, t, o);
  }
  registerConnections(e) {
    this.#s = e;
  }
  acquireConnections(e) {
    if (this.#s) return () => {};
    return (
      (this.#s = e),
      () => {
        if (this.#s === e) this.#s = void 0;
      }
    );
  }
  connections() {
    return this.#s;
  }
  reset() {
    (this.#e = []), (this.#t = void 0);
  }
}
class Z {
  #e = void 0;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #o = void 0;
  #s = void 0;
  #i = void 0;
  #d = !1;
  #u = !1;
  #c = void 0;
  #f = !1;
  #a = void 0;
  #g = void 0;
  #l = void 0;
  mainLoopModelOverride() {
    return this.#e;
  }
  overrideMainLoopModel(e) {
    this.#e = e;
  }
  mainLoopEffortState() {
    return this.#t;
  }
  replaceMainLoopEffortState(e) {
    this.#t = e;
  }
  initialMainLoopModel() {
    return this.#n;
  }
  replaceInitialMainLoopModel(e) {
    this.#n = e;
  }
  initialModelSettingLayer() {
    return this.#r;
  }
  replaceInitialModelSettingLayer(e) {
    this.#r = e;
  }
  initialModelRequest() {
    return this.#o;
  }
  replaceInitialModelRequest(e) {
    this.#o = e;
  }
  resolvedOrgDefault() {
    return this.#s;
  }
  replaceResolvedOrgDefault(e) {
    this.#s = e;
  }
  initialEnvDefaultModel() {
    return this.#i;
  }
  replaceInitialEnvDefaultModel(e) {
    this.#i = e;
  }
  refusalFallbackOccurred() {
    return this.#d;
  }
  markRefusalFallbackOccurred(e) {
    (this.#d = !0), (this.#c ??= e);
  }
  refusalFallbackHeaderArmed() {
    return this.#u;
  }
  armRefusalFallbackHeader(e) {
    (this.#u = !0), (this.#c ??= e);
  }
  refusalFallbackLatchOriginRequestId() {
    return this.#c;
  }
  silentLaneServerArmed() {
    return this.#f;
  }
  armSilentLaneFromServer() {
    this.#f = !0;
  }
  forgetRefusalFallbackOccurred() {
    (this.#d = !1), (this.#u = !1), (this.#f = !1), (this.#c = void 0);
  }
  refusalFallbackModelLatch() {
    return this.#a;
  }
  replaceRefusalFallbackModelLatch(e, t = "superseded") {
    if (this.#a?.carriedEffort !== void 0 && e?.carriedEffort === void 0) this.#g = t;
    this.#a = e;
  }
  unlatchRefusalFallbackModel(e) {
    this.replaceRefusalFallbackModelLatch(void 0, e);
  }
  takeCarriedEffortEnd() {
    let e = this.#g;
    return ((this.#g = void 0), e);
  }
  availabilityFallbackChain() {
    return this.#l;
  }
  replaceAvailabilityFallbackChain(e) {
    this.#l = e;
  }
  reset() {
    (this.#e = void 0),
      (this.#t = void 0),
      (this.#n = void 0),
      (this.#r = void 0),
      (this.#o = void 0),
      (this.#s = void 0),
      (this.#i = void 0),
      (this.#d = !1),
      (this.#u = !1),
      (this.#f = !1),
      (this.#c = void 0),
      (this.#a = void 0),
      (this.#g = void 0),
      (this.#l = void 0);
  }
}
class ee {
  #e = new Map();
  #t = 0;
  #n = void 0;
  #r = void 0;
  #o = 0;
  sections() {
    return this.#e;
  }
  recordSection(e, t) {
    this.#e.set(e, t);
  }
  forgetAllSections() {
    this.#e.clear(), (this.#r = void 0);
  }
  fillFor(e, t) {
    if (t && (this.#r ?? e) !== e) this.forgetAllSections(), (this.#o += 1);
    this.#r ??= e;
  }
  fillEpoch() {
    return this.#t + this.#o;
  }
  noteInvalidation(e = "other") {
    (this.#t += 1), (this.#n = e);
  }
  epoch() {
    return this.#t;
  }
  lastInvalidationReason() {
    return this.#n;
  }
  reset() {
    (this.#e = new Map()), (this.#r = void 0);
  }
}
class te {
  #e = null;
  #t = null;
  #n = null;
  #r = void 0;
  #o = null;
  #s = null;
  #i = 0;
  #d = null;
  #u = void 0;
  #c = 0;
  #f = void 0;
  #a = null;
  #g = null;
  #l = null;
  #h = null;
  #m = !1;
  #p = null;
  #S = null;
  #C = !1;
  lastAPIRequest() {
    return this.#e;
  }
  replaceLastAPIRequest(e) {
    this.#e = e;
  }
  lastCancelledAPIMessageId() {
    return this.#t;
  }
  replaceLastCancelledAPIMessageId(e) {
    this.#t = e;
  }
  lastAPIRequestMessages() {
    return this.#n;
  }
  replaceLastAPIRequestMessages(e) {
    this.#n = e;
  }
  lastAPIRequestWithheld() {
    return this.#r;
  }
  replaceLastAPIRequestWithheld(e) {
    if (((this.#r = e), e !== void 0)) (this.#e = null), (this.#n = null);
  }
  lastClassifierRequests() {
    return this.#o;
  }
  replaceLastClassifierRequests(e) {
    this.#o = e;
  }
  promptId() {
    return this.#s;
  }
  replacePromptId(e) {
    this.#s = e;
  }
  promptIndex() {
    return this.#i;
  }
  replacePromptIndex(e) {
    this.#i = e;
  }
  incrementPromptIndex() {
    return (this.#i++, this.#i);
  }
  lastPersonPrompt() {
    return this.#d;
  }
  replaceLastPersonPrompt(e) {
    this.#d = e;
  }
  lastMainRequestId() {
    return this.#u;
  }
  replaceLastMainRequestId(e, t) {
    if (((this.#u = e), (this.#f = t), e === void 0)) this.#c += 1;
  }
  lastMainResponse() {
    return this.#f;
  }
  mainChainReleaseCount() {
    return this.#c;
  }
  lastMainThreadCacheTtlMs() {
    return this.#a;
  }
  replaceLastMainThreadCacheTtlMs(e) {
    (this.#a = e), (this.#l = Date.now()), (this.#h = this.#l), (this.#m = !0);
  }
  adjustLastMainThreadCacheTtlMs(e) {
    this.#a = e;
  }
  recordLastMainThreadCacheRenewal(e) {
    if (this.#l !== null)
      this.#g = {
        requestAt: this.#l,
        at: Math.max(e, this.lastMainThreadCacheRenewedAt() ?? -1 / 0),
      };
  }
  lastMainThreadCacheRenewedAt() {
    let e = this.#g;
    return e !== null && e.requestAt === this.#l ? e.at : null;
  }
  lastLiveMainThreadRequestAt() {
    return this.#h;
  }
  lastMainThreadRequestAt() {
    return this.#l;
  }
  mainThreadRequestedInProcess() {
    return this.#m;
  }
  recordMainThreadTurnStart() {
    this.#m = !0;
  }
  replaceLastMainThreadRequest(e, t) {
    (this.#l = e), (this.#a = t);
  }
  lastMainThreadContextTokens() {
    return this.#p;
  }
  replaceLastMainThreadContextTokens(e) {
    this.#p = e;
  }
  stageResumeSeed(e) {
    this.#v = e;
  }
  applyResumeSeed(e) {
    (this.#v = null), (this.#a = e.ttlMs), (this.#l = e.requestAt), (this.#p = e.contextTokens);
  }
  #v = null;
  clearLastMainThreadRequest(e) {
    let t = e !== void 0 && this.#v?.sessionId === e ? this.#v : null;
    (this.#v = null),
      (this.#a = t?.ttlMs ?? null),
      (this.#l = t?.requestAt ?? null),
      (this.#p = t?.contextTokens ?? null),
      (this.#h = null),
      (this.#m = !1);
  }
  lastApiCompletionTimestamp() {
    return this.#S;
  }
  replaceLastApiCompletionTimestamp(e) {
    this.#S = e;
  }
  pendingPostCompaction() {
    return this.#C;
  }
  replacePendingPostCompaction(e) {
    this.#C = e;
  }
  reset() {
    (this.#e = null),
      (this.#t = null),
      (this.#n = null),
      (this.#r = void 0),
      (this.#o = null),
      (this.#s = null),
      (this.#i = 0),
      (this.#d = null),
      (this.#u = void 0),
      (this.#f = void 0),
      (this.#c += 1),
      (this.#a = null),
      (this.#l = null),
      (this.#h = null),
      (this.#m = !1),
      (this.#p = null),
      (this.#v = null),
      (this.#S = null),
      (this.#C = !1);
  }
}
class ne {
  #e = [];
  #t = Object.create(null);
  #n = null;
  #r = void 0;
  #o = 0;
  #s = !1;
  #i = 0;
  changed = ze();
  pendingLoopWakeup = ze();
  tasks() {
    return this.#e;
  }
  schedule(e) {
    this.#e.push(e);
  }
  replaceTasks(e) {
    this.#e = e;
  }
  chainStartedAt(e) {
    return this.#t[e];
  }
  recordChainStart(e, t) {
    this.#t[e] = t;
  }
  forgetChainStart(e) {
    delete this.#t[e];
  }
  tickInFlightPrompt() {
    return this.#n;
  }
  tickInFlightPlugin() {
    return this.#r;
  }
  replaceTickInFlightPrompt(e, t) {
    (this.#n = e), (this.#r = e === null ? void 0 : t);
  }
  consecutiveKeepalives() {
    return this.#o;
  }
  replaceConsecutiveKeepalives(e) {
    this.#o = e;
  }
  ended() {
    return this.#s;
  }
  replaceEnded(e) {
    this.#s = e;
  }
  wakeFires() {
    return this.#i;
  }
  recordWakeFire() {
    this.#i++;
  }
  resetWakeFires() {
    this.#i = 0;
  }
  reset() {
    (this.#e = []),
      (this.#t = Object.create(null)),
      (this.#n = null),
      (this.#r = void 0),
      (this.#o = 0),
      (this.#s = !1),
      (this.#i = 0);
  }
}
class oe {
  #e = !1;
  #t = !1;
  #n = !1;
  #r = !1;
  #o = !1;
  #s = !1;
  #i = !1;
  #d = !1;
  #u = !1;
  #c = !1;
  #f = !1;
  #a = !1;
  #g = void 0;
  #l = !1;
  #h = void 0;
  #m = !1;
  #p = !1;
  #S = null;
  #C = null;
  #v = null;
  #y = !1;
  #b = null;
  #R = !1;
  #x = !1;
  #w = !1;
  #P = !1;
  #k = !1;
  #M = void 0;
  #T = void 0;
  #I = void 0;
  #A = void 0;
  #L = null;
  #E = null;
  onboardingShownThisSession() {
    return this.#e;
  }
  replaceOnboardingShownThisSession(e) {
    this.#e = e;
  }
  lspRecommendationShownThisSession() {
    return this.#t;
  }
  replaceLspRecommendationShownThisSession(e) {
    this.#t = e;
  }
  sessionTrustAccepted() {
    return this.#n;
  }
  replaceSessionTrustAccepted(e) {
    this.#n = e;
  }
  homeTrustDialogAccepted() {
    return this.#r;
  }
  replaceHomeTrustDialogAccepted(e) {
    this.#r = e;
  }
  hasExitedPlanMode() {
    return this.#o;
  }
  replaceHasExitedPlanMode(e) {
    this.#o = e;
  }
  hasLeftPlanMode() {
    return this.#s;
  }
  noteLeftPlanMode() {
    this.#s = !0;
  }
  needsPlanModeExitAttachment() {
    return this.#i;
  }
  replaceNeedsPlanModeExitAttachment(e) {
    this.#i = e;
  }
  needsAutoModeExitAttachment() {
    return this.#d;
  }
  replaceNeedsAutoModeExitAttachment(e) {
    this.#d = e;
  }
  memoryToggledOff() {
    return this.#u;
  }
  replaceMemoryToggledOff(e) {
    this.#u = e;
  }
  autoMemoryOffThisSession() {
    return this.#c;
  }
  replaceAutoMemoryOffThisSession(e) {
    this.#c = e;
  }
  memoryPausedByCommand() {
    return this.#a;
  }
  replaceMemoryPausedByCommand(e) {
    this.#a = e;
  }
  accountMemorySessionMode() {
    return this.#g;
  }
  replaceAccountMemorySessionMode(e, t = !1) {
    (this.#g = e), (this.#l = t && e !== void 0);
  }
  accountMemorySessionModeRestored() {
    return this.#l;
  }
  accountMemoryLaunchMode() {
    return this.#h;
  }
  replaceAccountMemoryLaunchMode(e) {
    this.#h = e;
  }
  restoredMemoryPause() {
    return this.#m;
  }
  replaceRestoredMemoryPause(e) {
    this.#m = e;
  }
  restoredAutoMemoryOff() {
    return this.#f;
  }
  replaceRestoredAutoMemoryOff(e) {
    this.#f = e;
  }
  teardownUnwindRequested() {
    return this.#y;
  }
  replaceTeardownUnwindRequested(e) {
    this.#y = e;
  }
  backgroundAutoModeSetupInFlight() {
    return this.#p;
  }
  replaceBackgroundAutoModeSetupInFlight(e) {
    this.#p = e;
  }
  deferredToolStubGateLatch() {
    return this.#S;
  }
  replaceDeferredToolStubGateLatch(e) {
    this.#S = e;
  }
  verifySkillRolloutGateLatch() {
    return this.#C;
  }
  replaceVerifySkillRolloutGateLatch(e) {
    this.#C = e;
  }
  commitSkillRolloutGateLatch() {
    return this.#v;
  }
  replaceCommitSkillRolloutGateLatch(e) {
    this.#v = e;
  }
  memoryToolsShapeLatch() {
    return this.#b;
  }
  replaceMemoryToolsShapeLatch(e) {
    this.#b = e;
  }
  proposeGoalAvailabilityLogged() {
    return this.#R;
  }
  markProposeGoalAvailabilityLogged() {
    this.#R = !0;
  }
  activeRoutine() {
    return this.#I;
  }
  replaceActiveRoutine(e) {
    this.#I = e;
  }
  inheritedTeamName() {
    return this.#A;
  }
  replaceInheritedTeamName(e) {
    this.#A = e;
  }
  teleportedSessionInfo() {
    return this.#L;
  }
  replaceTeleportedSessionInfo(e) {
    this.#L = e;
  }
  markFirstTeleportMessageLogged() {
    if (this.#L) this.#L.hasLoggedFirstMessage = !0;
  }
  cachedClaudeMdContent() {
    return this.#E;
  }
  replaceCachedClaudeMdContent(e) {
    this.#E = e;
  }
  accountSkillsSyncEnabled() {
    return this.#x;
  }
  replaceAccountSkillsSyncEnabled(e) {
    this.#x = e;
  }
  skillsSyncVetoed() {
    return this.#w;
  }
  replaceSkillsSyncVetoed(e) {
    this.#w = e;
  }
  accountPluginsSyncEnabled() {
    return this.#P;
  }
  replaceAccountPluginsSyncEnabled(e) {
    this.#P = e;
  }
  pluginsSyncVetoed() {
    return this.#k;
  }
  replacePluginsSyncVetoed(e) {
    this.#k = e;
  }
  armPendingContextCompacted(e, t) {
    (this.#M = e), (this.#T = t);
  }
  consumePendingContextCompacted() {
    let e = this.#M;
    return ((this.#M = void 0), e);
  }
  forgetPendingContextCompacted() {
    (this.#M = void 0), (this.#T = void 0);
  }
  responseBeforeCompaction() {
    return this.#T;
  }
  forgetResponseBeforeCompaction() {
    this.#T = void 0;
  }
  reset() {
    (this.#x = !1),
      (this.#w = !1),
      (this.#P = !1),
      (this.#k = !1),
      (this.#e = !1),
      (this.#t = !1),
      (this.#n = !1),
      (this.#r = !1),
      (this.#o = !1),
      (this.#s = !1),
      (this.#i = !1),
      (this.#d = !1),
      (this.#u = !1),
      (this.#c = !1),
      (this.#a = !1),
      (this.#g = void 0),
      (this.#l = !1),
      (this.#h = void 0),
      (this.#m = !1),
      (this.#f = !1),
      (this.#y = !1),
      (this.#p = !1),
      (this.#S = null),
      (this.#C = null),
      (this.#v = null),
      (this.#b = null),
      (this.#R = !1),
      (this.#I = void 0),
      (this.#A = void 0),
      (this.#L = null),
      (this.#E = null),
      (this.#M = void 0),
      (this.#T = void 0);
  }
}
function Ye() {
  return {
    messagesArriving: 0,
    lastInLine: Promise.resolve(),
    gaveUpOn: void 0,
    besideLine: 0,
    lastBesideLine: Promise.resolve(),
    gaveUpOnBeside: void 0,
    pathsArrivingBeside: new Map(),
    toolCallsWaiting: 0,
    afterToolCallWait: void 0,
    pathsArriving: new Map(),
    messagesInLine: [],
  };
}
class re {
  #e = new Map();
  #t = new Map();
  #n = null;
  #r = new Map();
  #o = new Set();
  #s = new Set();
  #i = new Set();
  #d = new Set();
  #u = new Set();
  #c = new Set();
  #f = new Set();
  #a = new Set();
  #g = new Set();
  #l = new Map();
  #h = new Map();
  #m = new Map();
  #p;
  #S = { byFileUuid: new Map(), recentPrefetchStarts: [] };
  #C = Ye();
  #v = new Set();
  #y = void 0;
  #b = void 0;
  #R = void 0;
  #x = void 0;
  #w = void 0;
  #P = void 0;
  #k = new Set();
  planSlugCache() {
    return this.#e;
  }
  forgetPlanSlug(e) {
    this.#e.delete(e);
  }
  pendingBranchLinks() {
    return this.#t;
  }
  replacePendingBranchLinks() {
    this.#t = new Map();
  }
  vimSharedState() {
    return this.#n;
  }
  replaceVimSharedState(e) {
    this.#n = e;
  }
  agentColorMap() {
    return this.#r;
  }
  sessionCreatedTeams() {
    return this.#o;
  }
  sessionSpawnedTeammatePanes() {
    return this.#s;
  }
  surfacedHookSpawnFailures() {
    return this.#i;
  }
  pendingConversationEditKinds() {
    return this.#d;
  }
  clientTruncatedAssistantIds() {
    return this.#u;
  }
  heldStatelessReplyIds() {
    return this.#c;
  }
  unsupportedThreadKeys() {
    return this.#f;
  }
  pendingPrLinks() {
    return this.#a;
  }
  policyPredicateTelemetryEmitted() {
    return this.#g;
  }
  humanAttachmentDigests() {
    return this.#l;
  }
  inboundAttachmentFiles() {
    return this.#h;
  }
  filesPlacedByName() {
    return this.#m;
  }
  filesPlacedByNameRead() {
    return this.#p;
  }
  setFilesPlacedByNameRead(e) {
    this.#p = e;
  }
  inboundAttachmentDownloads() {
    return this.#S;
  }
  arrivingInboundFiles() {
    return this.#C;
  }
  chromeAvailabilityStagesLogged() {
    return this.#v;
  }
  replaceChromeAvailabilityStagesLogged(e) {
    if (((this.#v = new Set()), e)) this.#y = Date.now();
  }
  chromeAvailabilityAnchorMs() {
    return this.#y;
  }
  pendingGoalIdleCheckin() {
    return this.#b;
  }
  replacePendingGoalIdleCheckin(e) {
    this.#b = e;
  }
  pendingGoalReprompt() {
    return this.#R;
  }
  replacePendingGoalReprompt(e) {
    this.#R = e;
  }
  goalInterruptionStreak() {
    return this.#x;
  }
  replaceGoalInterruptionStreak(e) {
    this.#x = e;
  }
  workerCheckin() {
    return this.#w;
  }
  replaceWorkerCheckin(e) {
    this.#w = e;
  }
  earlierSessionIds(e) {
    return this.#P?.sessionId === e ? this.#P.ids : [];
  }
  sessionIdsHandedOnFrom(e) {
    return this.#k.has(e) ? [] : [...this.earlierSessionIds(e), e];
  }
  replaceEarlierSessionIds(e, t, o) {
    if (((this.#P = { sessionId: e, ids: t }), o)) this.#k.delete(e);
    else this.#k.add(e);
  }
  reset() {
    (this.#e = new Map()),
      (this.#t = new Map()),
      (this.#n = null),
      (this.#r = new Map()),
      (this.#o = new Set()),
      (this.#s = new Set()),
      (this.#i = new Set()),
      (this.#d = new Set()),
      (this.#u = new Set()),
      (this.#c = new Set()),
      (this.#f = new Set()),
      (this.#a = new Set()),
      (this.#g = new Set()),
      (this.#l = new Map()),
      (this.#h = new Map()),
      (this.#m = new Map()),
      (this.#p = void 0);
    for (let e of this.#S.byFileUuid.values())
      clearTimeout(e.expiry), e.abort.abort(), e.modelCopy?.abort.abort();
    for (let e of this.#S.originalsStillDownloading?.keys() ?? []) e.abort();
    (this.#S = { byFileUuid: new Map(), recentPrefetchStarts: [] }),
      (this.#C = Ye()),
      (this.#v = new Set()),
      (this.#y = void 0),
      clearTimeout(this.#b),
      (this.#b = void 0),
      clearTimeout(this.#R),
      (this.#R = void 0),
      (this.#x = void 0),
      clearInterval(this.#w?.timer),
      (this.#w = void 0),
      (this.#P = void 0),
      this.#k.clear();
  }
}
var Xe = { workspace: "local", canDrive: !0, transcriptSource: "local-jsonl", remote: null };
class ie {
  #e = !1;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #o = void 0;
  #s = void 0;
  #i = void 0;
  #d = null;
  #u = !1;
  #c = { keep: "none" };
  #f = void 0;
  #a = Xe;
  #g = !1;
  #l = new Set();
  #h = "idle";
  #m = null;
  attachedClientCapabilitiesChanged = ze();
  rvSupervisorLinkChanged = ze();
  programStatusViewersChanged = ze();
  cloudCwdChanged = ze();
  sdkDialogHostActive() {
    return this.#e;
  }
  markSdkDialogHostActive(e) {
    this.#e = e;
  }
  sdkSupportedDialogKinds() {
    return this.#t;
  }
  sdkSupportedDialogKindsSource() {
    return this.#n;
  }
  declareDialogKinds(e, t) {
    (this.#t = e), (this.#n = e === void 0 ? void 0 : t);
  }
  sdkPerTaskStopAffordance() {
    return this.#r;
  }
  declarePerTaskStopAffordance(e) {
    this.#r = e;
  }
  sdkRapidFollowupPreempt() {
    return this.#o;
  }
  declareRapidFollowupPreempt(e) {
    this.#o = e;
  }
  sdkForwardNestedSubagentToolCalls() {
    return this.#s;
  }
  declareForwardNestedSubagentToolCalls(e) {
    this.#s = e;
  }
  hostRendersChromeSetupOffer() {
    return this.#i;
  }
  declareHostRendersChromeSetupOffer(e) {
    this.#i = e;
  }
  attachedClientCapabilities() {
    return this.#d;
  }
  replaceAttachedClientCapabilities(e) {
    (this.#d = e), this.attachedClientCapabilitiesChanged.emit();
  }
  rvSupervisorLinkLive() {
    return this.#u;
  }
  replaceRvSupervisorLinkLive(e) {
    if (this.#u === e) return;
    if (((this.#u = e), this.rvSupervisorLinkChanged.emit(), !e))
      this.replaceProgramStatusViewers({ keep: "none" });
  }
  programStatusViewers() {
    return this.#c;
  }
  replaceProgramStatusViewers(e) {
    (this.#c = e), this.programStatusViewersChanged.emit();
  }
  sdkBetas() {
    return this.#f;
  }
  replaceSdkBetas(e) {
    this.#f = e;
  }
  caps() {
    return this.#a;
  }
  replaceCaps(e) {
    this.#a = e;
  }
  markRemote(e) {
    this.#a = { ...this.#a, workspace: e ? "remote" : "local" };
  }
  cloudCwdOfSession(e) {
    return this.#a.workspace === "remote" && this.#m?.sessionId === e ? this.#m.cwd : null;
  }
  replaceCloudCwd(e) {
    (this.#m = e), this.cloudCwdChanged.emit();
  }
  replBridgeActive() {
    return this.#g;
  }
  replaceReplBridgeActive(e) {
    if (this.#g === e) return;
    this.#g = e;
  }
  replBridgeConnecting() {
    return this.#l.size > 0;
  }
  trackReplBridgeEnable(e) {
    this.#l.add(e), e.finally(() => this.#l.delete(e)).catch(() => {});
  }
  mainLoopBusy() {
    return this.#h !== "idle";
  }
  mainQueryRunning() {
    return this.#h === "running";
  }
  replaceMainLoopStatus(e) {
    this.#h = e;
  }
  reset() {
    (this.#e = !1),
      (this.#t = void 0),
      (this.#n = void 0),
      (this.#r = void 0),
      (this.#o = void 0),
      (this.#s = void 0),
      (this.#i = void 0),
      (this.#d = null),
      (this.#f = void 0),
      (this.#a = Xe),
      (this.#g = !1),
      this.#l.clear(),
      (this.#h = "idle"),
      (this.#u = !1),
      (this.#c = { keep: "none" }),
      (this.#m = null),
      this.attachedClientCapabilitiesChanged.clear(),
      this.rvSupervisorLinkChanged.clear(),
      this.programStatusViewersChanged.clear(),
      this.cloudCwdChanged.clear();
  }
}
var Ze = 150,
  Nt = 60000;
class le {
  #e = Date.now();
  #t = !1;
  #n = !1;
  #r = 0;
  #o = -1 / 0;
  #s = -1 / 0;
  #i = !1;
  interactionFired = ze();
  #d = void 0;
  terminalFocusFired = ze();
  #u = !1;
  #c;
  lastInteractionTime() {
    return this.#e;
  }
  hasInteracted() {
    return this.#t;
  }
  lastSubmitTime() {
    return this.#r;
  }
  recordSubmit() {
    this.#r = Date.now();
  }
  personWroteAt() {
    return this.#o;
  }
  notePersonWrote() {
    (this.#o = performance.now()), this.notePersonIsHere();
  }
  notePersonIsHere() {
    (this.#s = performance.now()), (this.#i = !1);
  }
  nobodyIsHere() {
    return this.#i;
  }
  noteWhoseTurn(e) {
    this.#i = e && performance.now() - this.#s >= Nt;
  }
  isRemoteDriven = !1;
  recordInteraction(e) {
    if (e) this.#f();
    else this.#n = !0;
  }
  flushIfDirty() {
    if (this.#n) this.#f();
  }
  #f() {
    (this.#e = Date.now()), (this.#t = !0), (this.#n = !1), this.interactionFired.emit();
  }
  resetBaseline() {
    (this.#e = Date.now()), (this.#n = !1);
  }
  terminalFocus() {
    return this.#d;
  }
  updateTerminalFocus(e) {
    (this.#d = e), this.terminalFocusFired.emit();
  }
  scrollDraining() {
    return this.#u;
  }
  markScrollActivity() {
    if (((this.#u = !0), this.#c)) clearTimeout(this.#c);
    (this.#c = setTimeout(() => {
      (this.#u = !1), (this.#c = void 0);
    }, Ze)),
      this.#c.unref?.();
  }
  async waitForScrollIdle() {
    while (this.#u) await new Promise((e) => setTimeout(e, Ze));
  }
  reset() {
    (this.#e = Date.now()),
      (this.#t = !1),
      (this.#r = 0),
      (this.#o = -1 / 0),
      (this.#s = -1 / 0),
      (this.#i = !1),
      (this.#d = void 0),
      this.interactionFired.clear(),
      this.terminalFocusFired.clear();
  }
}
function bm(e) {
  let { type: t } = e;
  return (t === "user" || t === "assistant") && e.isVirtual === !0;
}
function $Ct(e) {
  return e.type === "user" && e.isMeta === !0 && e.isVirtual === !0;
}
function zD(e) {
  return e.type === "assistant" && e.isApiErrorMessage === !0 && e.message?.model === Ss;
}
function ix(e) {
  return e.type === "system" && e.subtype === "local_command";
}
function pMe(e) {
  if (e.type === "thinking" || e.type === "redacted_thinking") return !1;
  if (e.type !== "text") return !0;
  let t = (e.text ?? "").trim();
  return t !== "" && t !== xp && t !== Qln;
}
function Qu(e) {
  if (e.type === "api_system") return !1;
  return (
    e.type === "progress" ||
    (e.type === "system" && (!ix(e) || e.isDisplayOnly === !0)) ||
    bm(e) ||
    zD(e) ||
    (e.type === "attachment" &&
      (e.attachment?.type === "thinking_drop" ||
        e.attachment?.type === "tool_results_cut" ||
        e.attachment?.type === "credential_org" ||
        e.attachment?.type === "tool_offer_record" ||
        e.attachment?.type === "attachment_answer" ||
        e.attachment?.type === "prompt_snapshot" ||
        e.attachment?.type === "prompt_render_point" ||
        e.attachment?.type === "whole_texts_withdrawn" ||
        e.attachment?.type === "deferred_tools_record"))
  );
}
var Wt = ["sdk_single_prompt_gate", "subagent_estimate", "subagent_final_turn", "rows_unreadable"],
  jt = 8;
class de {
  byAgent = new Map();
  attemptsByAgent = new Map();
  cappedFailuresByAgent = new Map();
  armGateEventEmitted = new Set();
  vetoedUnderPrompt = new Map();
  sidecarIo = Promise.resolve();
  rehydrateAttemptedSessions = new Set();
  sidecarReadsAhead = new Map();
  keptSummaryLoader;
  reachesNextWorker;
  setKeptSummaryLoader(e) {
    this.keptSummaryLoader = e;
  }
  takeKeptSummaryLoader() {
    let e = this.keptSummaryLoader;
    return ((this.keptSummaryLoader = void 0), e);
  }
  setSummaryReachesNextWorker(e) {
    this.reachesNextWorker = e;
  }
  summaryReachesNextWorker() {
    return this.reachesNextWorker?.() === !0;
  }
  get(e) {
    return this.byAgent.get(e);
  }
  has(e) {
    return this.byAgent.has(e);
  }
  put(e, t) {
    this.byAgent.set(e, t);
  }
  remove(e) {
    this.byAgent.delete(e);
  }
  nextAttemptNumber(e) {
    let t = (this.attemptsByAgent.get(e) ?? 0) + 1;
    return (this.attemptsByAgent.set(e, t), t);
  }
  consecutiveCountedFailures(e) {
    return this.cappedFailuresByAgent.get(e) ?? 0;
  }
  recordCountedFailure(e) {
    let t = (this.cappedFailuresByAgent.get(e) ?? 0) + 1;
    return (this.cappedFailuresByAgent.set(e, t), t);
  }
  clearCountedFailures(e) {
    this.cappedFailuresByAgent.delete(e);
  }
  recordVeto(e, t) {
    this.vetoedUnderPrompt.set(e, t);
  }
  isVetoedUnder(e, t) {
    return this.vetoedUnderPrompt.get(e) === t;
  }
  latchArmGateEvent(e) {
    if (this.armGateEventEmitted.has(e)) return !1;
    return (this.armGateEventEmitted.add(e), !0);
  }
  enqueueSidecarIo(e, t) {
    return ((this.sidecarIo = this.sidecarIo.then(e, e).catch(t)), this.sidecarIo);
  }
  sidecarIoSettled() {
    return this.sidecarIo;
  }
  hasAttemptedRehydrate(e) {
    return this.rehydrateAttemptedSessions.has(e);
  }
  markRehydrateAttempted(e) {
    this.rehydrateAttemptedSessions.add(e);
  }
  keepSidecarReadAhead(e, t) {
    this.sidecarReadsAhead.delete(e);
    while (this.sidecarReadsAhead.size >= jt) {
      let o = this.sidecarReadsAhead.keys().next().value;
      if (o === void 0) break;
      this.sidecarReadsAhead.delete(o);
    }
    this.sidecarReadsAhead.set(e, t);
  }
  takeSidecarReadAhead(e) {
    let t = this.sidecarReadsAhead.get(e);
    return (this.sidecarReadsAhead.delete(e), t);
  }
  dropSidecarReadAhead(e) {
    this.sidecarReadsAhead.delete(e);
  }
  forgetSubagentTelemetry(e) {
    this.attemptsByAgent.delete(e),
      this.cappedFailuresByAgent.delete(e),
      this.vetoedUnderPrompt.delete(e);
    for (let t of Wt) this.armGateEventEmitted.delete(`${e}:${t}`);
  }
}
function VW(e) {
  return e ?? "main";
}
function gOd(e) {
  let t = e.get(VW(void 0));
  return t?.status === "ready" && t.armTrigger === "idle";
}
function Rln(e) {
  let t = e.get(VW(void 0));
  return t?.status === "ready" && t.armTrigger === void 0 && t.triedOnCacheExpiry !== !0
    ? t
    : void 0;
}
function Ctr({ messages: e, rowUuids: t }, o) {
  return { lastUuid: o, seenUuids: new Set(e.map((r) => r.uuid)), rowUuids: t };
}
function HKa(e, t) {
  return t
    .slice(
      0,
      t.findLastIndex(({ uuid: o }) => e.seenUuids.has(o)),
    )
    .some((o) => o.type === "assistant" && !bm(o) && !e.seenUuids.has(o.uuid));
}
function Afi({ coverage: e, kept: t, sent: o, received: r, instructions: s, fit: i }) {
  let a = ({ uuid: p }) => e.seenUuids.has(p),
    l = new Set(o.messages.map((p) => p.uuid));
  if (!l.has(e.lastUuid)) return { kind: "refuse", reason: "boundary_uuid_missing" };
  if (!e.rowUuids.every((p) => l.has(p)))
    return { kind: "refuse", reason: "covered_messages_changed" };
  if (t.some((p) => a(p) && !l.has(p.uuid)))
    return { kind: "refuse", reason: "kept_message_missing" };
  if (HKa(e, o.messages)) return { kind: "refuse", reason: "unseen_reply" };
  let u = o.rowUuids.slice(0, o.rowUuids.findLastIndex((p) => e.seenUuids.has(p)) + 1);
  if (s || !r.messages.some(({ uuid: p }) => p === e.lastUuid) || !et(r.rowUuids, u))
    return { kind: "refuse", reason: "hook_rewrite" };
  let S = r.messages.findLastIndex(a),
    h = r.messages.flatMap((p, O) =>
      p.type === "progress" || a(p) ? [] : [{ message: p, isEarly: O < S }],
    ),
    d = ({ message: p, isEarly: O }) => O && bm(p),
    m = new Set(h.filter(d).map(({ message: p }) => p)),
    g = h.filter((p) => !d(p)),
    c = g.map(({ message: p }) => p),
    b =
      i &&
      qt(
        i,
        r.messages.filter((p) => !m.has(p)),
        [...t, ...c],
      );
  if (b?.givesWay) return { kind: "refuse", reason: "would_not_fit", sizes: b.sizes };
  return {
    kind: "reuse",
    tail: c,
    earlyTailCount: U(g, ({ isEarly: p }) => p),
    displayOnlyLeftOutCount: m.size,
    headReordered: !et(r.rowUuids, e.rowUuids),
    sizes: b?.sizes,
  };
}
function qt(
  { thresholdTokens: e, windowTokens: t, liveTokens: o, madeFromTokens: r, summary: s, sizeOf: i },
  a,
  l,
) {
  let u = new Set(l.map((c) => c.uuid)),
    S = new Set(a.map((c) => c.uuid)),
    h = a.filter((c) => !u.has(c.uuid)),
    d = a.filter((c) => u.has(c.uuid)),
    m = l.filter((c) => !S.has(c.uuid)),
    g = Math.max(o - i(h), i(d)) + i([...s(a, l), ...m]);
  return {
    sizes: { postSwapTokens: g, thresholdTokens: e, windowTokens: t },
    givesWay: g >= e && r < t,
  };
}
function et(e, t) {
  return t.every((o, r) => e[r] === o);
}
function NKa(e) {
  return (
    e.findLast(
      (o) =>
        o.type === "user" &&
        !o.isMeta &&
        o.toolUseResult === void 0 &&
        (typeof o.message.content === "string" ||
          !o.message.content.some((r) => r.type === "tool_result")),
    )?.uuid ?? ""
  );
}
function yOd(e, t, o) {
  e.recordVeto(VW(t), NKa(o));
}
class ue {
  #e = void 0;
  get current() {
    return this.#e;
  }
  adopt(e) {
    this.#e = e;
  }
}
class ce {
  #e = null;
  #t = null;
  mainAgentId(e) {
    return ((this.#e ??= Sr(e)), this.#e);
  }
  projectDir() {
    return this.#t;
  }
  replaceProjectDir(e) {
    this.#t = e;
  }
}
class pe {
  openToolUseId;
  answeredThisSession = !1;
  get answered() {
    return this.answeredThisSession;
  }
  markAnswered() {
    this.answeredThisSession = !0;
  }
  isOpenElsewhere(e) {
    return this.openToolUseId !== void 0 && this.openToolUseId !== e;
  }
  open(e) {
    this.openToolUseId = e;
  }
  closeFor(e) {
    if (e !== void 0 && this.openToolUseId === e) this.openToolUseId = void 0;
  }
}
class he {
  granted = !1;
  isGranted() {
    return this.granted;
  }
  grant() {
    this.granted = !0;
  }
}
class fe {
  inFlight = null;
  startedForTurnEnd = !1;
  reset() {
    this.inFlight?.abort(), (this.inFlight = null), (this.startedForTurnEnd = !1);
  }
}
class ge {
  relay = null;
  firstSyncPromise = null;
  lastRoundNoChanges = void 0;
  accountListing = "pending";
  isRelistFutile = !1;
  requiredOwed = !1;
  registeredAhead = new Set();
  syncErrors = [];
  requiredNotLanded = new Set();
  lastRoundListed = !1;
  lastListAskedAt;
  listedStamp = null;
  changesLanded = 0;
  changesReloaded = 0;
  reloadsCompleted = 0;
  holdsSet = 0;
  reloadHeld = !1;
  lastCompleteList = null;
  lastSyncedLaneLoad = null;
  syncedLaneOpened = !1;
  syncedDirsLoadedHere = new Set();
  dirsNewHere = new Set();
  awaitsFirstRun = !1;
  removalsDeferredHere = new Set();
  pendingTrashRemovals = [];
  ensureBucketRoot = null;
  deferredRelist = null;
  missingEntry = { resync: null, resyncAt: -1 / 0, swept: !1, sweptAhead: 0, longWaitSpent: !1 };
  settingsInstall = { current: null, next: null, asked: 0, broughtIn: 0, loaded: null };
  requiredAlone = !1;
  holdReload() {
    (this.reloadHeld = !0), this.holdsSet++;
  }
  endHoldSetBefore(e) {
    this.reloadHeld &&= this.holdsSet !== e;
  }
  reloaded(e) {
    (this.changesReloaded = Math.max(this.changesReloaded, e)), this.reloadsCompleted++;
  }
}
class me {
  abortController = null;
  eligibleTurns = 0;
  unusedInARow = 0;
  personSeenAt = 0;
  unattendedTurns = 0;
  askOnNextTurn() {
    this.eligibleTurns = 0;
  }
  reset() {
    this.abortController?.abort(), (this.abortController = null);
  }
  arm() {
    let e = new AbortController();
    return ((this.abortController = e), e);
  }
}
class Se {
  #e = void 0;
  #t = void 0;
  ccrSessionID() {
    return this.#e;
  }
  latchCcrSessionID(e) {
    this.#e = e;
  }
  syncEnabled() {
    return this.#t;
  }
  latchSyncEnabled(e) {
    return ((this.#t = e), e);
  }
}
class ve {
  autonomousPreambleDelivered = !1;
  lastLoopFileDelivered = null;
  reset() {
    (this.autonomousPreambleDelivered = !1), (this.lastLoopFileDelivered = null);
  }
}
class be {
  exchanges = [];
  replace(e) {
    this.exchanges = e;
  }
  append(e, t, o, r, s) {
    this.exchanges = [
      ...this.exchanges,
      {
        question: e,
        response: t,
        ...(o && { fallbackNotice: o }),
        ...(r && { agentId: r }),
        ...(s && { madeOn: s }),
      },
    ].slice(-20);
  }
  pendingReopen = null;
  reopenAway = !1;
  get reopenPending() {
    return this.pendingReopen !== null;
  }
  armReopen(e, t) {
    if (this.pendingReopen) {
      this.pendingReopen.owners.add(e);
      return;
    }
    this.pendingReopen = { owners: new Set([e]), cancel: t() };
  }
  clearPendingReopen(e) {
    let t = this.pendingReopen;
    if (!t) {
      this.reopenAway = !1;
      return;
    }
    if (e !== void 0) {
      if ((t.owners.delete(e), t.owners.size > 0)) return;
    }
    t.cancel(), (this.pendingReopen = null), (this.reopenAway = !1);
  }
  reopener = null;
  setReopener(e) {
    this.reopener = e;
  }
  get hasReopener() {
    return this.reopener !== null;
  }
  reopenNow() {
    return this.reopener?.() ?? !1;
  }
  inFlightQuestions = [];
  get inFlight() {
    return this.inFlightQuestions.at(-1) ?? null;
  }
  pendingBesidesTop() {
    return this.inFlightQuestions.slice(0, -1);
  }
  setInFlight(e) {
    if (!this.inFlightQuestions.includes(e))
      this.inFlightQuestions = [...this.inFlightQuestions, e];
  }
  clearInFlight(e) {
    if (this.inFlightQuestions.includes(e))
      this.inFlightQuestions = this.inFlightQuestions.filter((t) => t !== e);
  }
}
var Gt = 16;
class Ce {
  pending = null;
  shownThisSession = !1;
  changed = ze();
  submitted = [];
  submittedChanged = ze();
  subscribe = this.changed.subscribe;
  getSnapshot = () => this.pending;
  subscribeSubmitted = this.submittedChanged.subscribe;
  submit(e) {
    if (this.shownThisSession) return;
    if (this.submitted.length >= Gt) this.submitted.shift();
    this.submitted.push(e), this.submittedChanged.emit();
  }
  takeSubmitted() {
    let e = this.submitted;
    return ((this.submitted = []), e);
  }
  offer(e) {
    if (this.shownThisSession) return;
    (this.pending = e), this.changed.emit();
  }
  dismiss() {
    if (this.pending !== null) (this.pending = null), this.changed.emit();
  }
  markShown() {
    this.shownThisSession = !0;
  }
}
var Iut = Symbol("permission-stash-evicted");
class Re {
  entriesCap;
  evictedKeysCap;
  lanes = { write: new Map(), read: new Map() };
  evicted = { write: new Set(), read: new Set() };
  poisoned = { write: !1, read: !1 };
  identities = new Map();
  identitiesEvicted = new Set();
  identitiesPoisoned = !1;
  constructor(e = 256, t = 1048576) {
    this.entriesCap = e;
    this.evictedKeysCap = t;
  }
  stash(e, t, o, r = "write") {
    if (e === void 0) return;
    let s = this.lanes[r],
      i = this.evicted[r],
      a = A(e, t);
    if (i.has(a)) return;
    let l = s.get(a);
    if (l !== void 0) {
      let u = new Set(o);
      s.set(
        a,
        l.filter((S) => u.has(S)),
      );
      return;
    }
    if (s.size >= this.entriesCap) {
      let u = s.keys().next().value;
      if (u !== void 0) {
        if ((s.delete(u), i.add(u), i.size > this.evictedKeysCap)) {
          this.poisoned[r] = !0;
          let S = i.values().next().value;
          if (S !== void 0) i.delete(S);
        }
      }
    }
    s.set(a, o);
  }
  holds(e, t, o = "write") {
    return e !== void 0 && this.lanes[o].has(A(e, t));
  }
  spellings(e, t) {
    let o = A(e, t);
    return this.lanes.write.get(o) ?? this.lanes.read.get(o);
  }
  stashIdentity(e, t, o) {
    if (e === void 0) return;
    let r = this.identities.get(e),
      s = r?.get(t);
    if (r !== void 0 && s !== void 0) {
      if (s === null || o === null || s.dev !== o.dev || s.ino !== o.ino) r.set(t, null);
      return;
    }
    let i = this.identitiesEvicted.has(e) || this.identitiesPoisoned;
    if (r === void 0) {
      if (!i && this.identities.size >= this.entriesCap) {
        let a = this.identities.keys().next().value;
        if (a !== void 0) {
          if (
            (this.identities.delete(a),
            this.identitiesEvicted.add(a),
            this.identitiesEvicted.size > this.evictedKeysCap)
          ) {
            this.identitiesPoisoned = !0;
            let l = this.identitiesEvicted.values().next().value;
            if (l !== void 0) this.identitiesEvicted.delete(l);
          }
        }
      }
      (r = new Map()), this.identities.set(e, r);
    }
    r.set(t, i ? null : o);
  }
  takeIdentity(e, t) {
    if (e === void 0) return;
    let o = this.identities.get(e),
      r = o?.get(t);
    if (o?.delete(t) && o.size === 0) this.identities.delete(e);
    return r;
  }
  consume(e, t, o = "write") {
    if (e === void 0) return;
    let r = this.lanes[o],
      s = A(e, t),
      i = r.get(s),
      a = i === void 0 && (this.evicted[o].delete(s) || this.poisoned[o]),
      l = `${e}\x00`;
    for (let u of r.keys()) if (u.startsWith(l)) r.delete(u);
    if (o === "read") this.identities.delete(e), this.identitiesEvicted.delete(e);
    if (a) return Iut;
    return i;
  }
}
function A(e, t) {
  return `${e}\x00${t}`;
}
var tt = "NoProjectDirectoryError",
  nt = new W(() => ({}));
var ot = () => {};
function rt(e) {
  ot = e;
}
class Vz extends Error {
  name = tt;
  constructor() {
    super("This session has no working directory.");
    try {
      ot(this);
    } catch {}
  }
}
function lqe(e) {
  try {
    return e instanceof Error && e.name === tt;
  } catch {
    return !1;
  }
}
function ci(e) {
  let { project: t } = e;
  if (t === null) throw new Vz();
  return t;
}
function Cfi(e) {
  return st(
    {
      kind: "root",
      host: e.host,
      id: e.id,
      parentId: e.parentId,
      livesWithProcess: e.livesWithProcess === !0,
    },
    e.project,
    e.project?.isolationRoot,
  );
}
function P(e, t) {
  let o = t.originalCwd ?? e?.originalCwd,
    r = t.projectRoot ?? e?.projectRoot,
    s = t.cwd ?? e?.cwd;
  if (o === void 0 && r === void 0 && s === void 0) return null;
  if (o === void 0 || r === void 0 || s === void 0) throw new Vz();
  return { originalCwd: cn(o), projectRoot: cn(r), cwd: cn(s) };
}
function st(e, t, o) {
  let r = { project: t === null ? null : P(null, t) },
    s = o,
    i = ze(),
    a = e.kind === "fork" ? e.root.observers : new G(),
    l = e.kind === "fork" ? e.root.autonomousLoopPreamble : new ve(),
    u = e.kind === "fork" ? e.root.precompute : new de(),
    S = {
      get originalCwd() {
        return ci(r).originalCwd;
      },
      get projectRoot() {
        return ci(r).projectRoot;
      },
      get cwd() {
        return ci(r).cwd;
      },
      get isolationRoot() {
        return s;
      },
    },
    h = {
      host: e.kind === "fork" ? e.root.host : e.host,
      get id() {
        return e.kind === "fork" ? e.root.id : e.id;
      },
      get parentId() {
        return e.kind === "fork" ? e.root.parentId : e.parentId;
      },
      get root() {
        return e.kind === "fork" ? e.root : h;
      },
      livesWithProcess: e.kind === "root" && e.livesWithProcess,
      get project() {
        return r.project === null ? null : S;
      },
      observers: a,
      autonomousLoopPreamble: l,
      btwHistory: e.kind === "fork" ? e.root.btwHistory : new be(),
      ccrRecap: e.kind === "fork" ? e.root.ccrRecap : new fe(),
      conversationLatches: e.kind === "fork" ? e.root.conversationLatches : new V(),
      costLedger: e.kind === "fork" ? e.root.costLedger : new z(),
      engineStore: e.kind === "fork" ? e.root.engineStore : new ue(),
      usageCreditsOnlyModelConsentSlots:
        e.kind === "fork" ? e.root.usageCreditsOnlyModelConsentSlots : new J(),
      hookRegistry: e.kind === "fork" ? e.root.hookRegistry : new Q(),
      identity: e.kind === "fork" ? e.root.identity : new ce(),
      invokedSkills: e.kind === "fork" ? e.root.invokedSkills : new Y(),
      mcpSessionWiring: e.kind === "fork" ? e.root.mcpSessionWiring : new X(),
      modelSelection: e.kind === "fork" ? e.root.modelSelection : new Z(),
      promptAssembly: e.kind === "fork" ? e.root.promptAssembly : new ee(),
      promptSuggestion: e.kind === "fork" ? e.root.promptSuggestion : new me(),
      pendingHint: e.kind === "fork" ? e.root.pendingHint : new Ce(),
      pluginsSync: e.kind === "fork" ? e.root.pluginsSync : new ge(),
      precompute: u,
      requestJournal: e.kind === "fork" ? e.root.requestJournal : new te(),
      sessionCron: e.kind === "fork" ? e.root.sessionCron : new ne(),
      sessionFlags: e.kind === "fork" ? e.root.sessionFlags : new oe(),
      sessionRefsGate: e.kind === "fork" ? e.root.sessionRefsGate : new Se(),
      sessionScratch: e.kind === "fork" ? e.root.sessionScratch : new re(),
      surfaceCapabilities: e.kind === "fork" ? e.root.surfaceCapabilities : new ie(),
      userPresence: e.kind === "fork" ? e.root.userPresence : new le(),
      workflowUsageConsent: e.kind === "fork" ? e.root.workflowUsageConsent : new he(),
      outsideReadPrompt: e.kind === "fork" ? e.root.outsideReadPrompt : new pe(),
      writePermissionStash: e.kind === "fork" ? e.root.writePermissionStash : new Re(),
      subscribe(d) {
        let m = i.subscribe(d);
        if (e.kind !== "fork") return m;
        let g = e.root,
          { id: c, parentId: b } = g,
          p = g.subscribe(() => {
            if (g.id === c && g.parentId === b) return;
            (c = g.id), (b = g.parentId), d();
          });
        return () => {
          m(), p();
        };
      },
      setCwd(d) {
        h.update({ project: { cwd: d } });
      },
      setIsolationRoot(d) {
        if (d !== s) (s = d), i.emit();
      },
      withProject(d) {
        return st({ kind: "fork", root: h.root }, P(r.project, d), d.isolationRoot ?? s);
      },
      update(d) {
        let m =
            d.project === void 0 ? r.project : d.project === null ? null : P(r.project, d.project),
          g = !1;
        if (d.id !== void 0 || "parentId" in d) {
          if (e.kind === "fork")
            throw Error(
              "A withProject fork cannot re-identify the session \u2014 update the root session instead",
            );
          if (d.id !== void 0 && d.id !== e.id) (e.id = d.id), (g = !0);
          if ("parentId" in d && d.parentId !== e.parentId) (e.parentId = d.parentId), (g = !0);
        }
        if (
          m?.originalCwd !== r.project?.originalCwd ||
          m?.projectRoot !== r.project?.projectRoot ||
          m?.cwd !== r.project?.cwd
        )
          (r.project = m), (g = !0);
        let c = d.project?.isolationRoot;
        if (c !== void 0 && c !== s) (s = c), (g = !0);
        if (g) i.emit();
      },
    };
  return h;
}
class xe {
  #e = !1;
  #t = !1;
  #n = !1;
  #r = void 0;
  #o = null;
  #s = !1;
  #i = void 0;
  #d = !1;
  #u = !1;
  #c = !1;
  #f = !1;
  #a = void 0;
  #g = !1;
  #l = !1;
  #h = "";
  #m = null;
  #p = null;
  #S = new Map();
  #C = "cli";
  #v = "fresh";
  #y = void 0;
  #b = !1;
  #R = !1;
  #x = [];
  #w = !1;
  #P = !1;
  #k = !1;
  #M = new Set();
  #T = !1;
  #I = !1;
  #A = !1;
  #L = !1;
  #E = !1;
  #U = "none";
  #N = !1;
  #j = !1;
  #B = !1;
  #O = !1;
  #_ = !1;
  #D = void 0;
  #q = void 0;
  #G = void 0;
  #F = !1;
  #H = !1;
  #W = !1;
  #K = void 0;
  #V = void 0;
  #z = void 0;
  #$ = void 0;
  #Y = !1;
  #X = !1;
  #Z = !1;
  #ee = !1;
  #te = !1;
  #ne = void 0;
  #oe = !1;
  #re = !1;
  #se = !1;
  #ie = null;
  #ae = null;
  #le = !0;
  #de = null;
  #J = !1;
  #we = ze();
  #ue = null;
  #ce = !1;
  #pe = !1;
  #he = !1;
  #fe = {};
  #ge = void 0;
  #me = null;
  #Se = "none";
  #ve = !1;
  #ye = !1;
  #be = !1;
  #Ce = void 0;
  #Q = new Set();
  #ke = !1;
  #Re = void 0;
  #xe = {};
  isInteractive() {
    return this.#e;
  }
  isInteractivityDecided() {
    return this.#t;
  }
  isNoDialogLaunch() {
    return this.#n;
  }
  markNoDialogLaunch() {
    this.#n = !0;
  }
  classicHooksLeaveOut() {
    return this.#r;
  }
  leaveOutOfClassicHooks(e) {
    this.#r = e;
  }
  replaceIsInteractive(e) {
    (this.#e = e), (this.#t = !0);
  }
  printOutputFormat() {
    return this.#o;
  }
  replacePrintOutputFormat(e) {
    this.#o = e;
  }
  thinkingDisplayExplicit() {
    return this.#s;
  }
  replaceThinkingDisplayExplicit(e) {
    this.#s = e;
  }
  permissionPromptToolName() {
    return this.#i;
  }
  replacePermissionPromptToolName(e) {
    this.#i = e;
  }
  hasStreamingInput() {
    return this.#d;
  }
  replaceHasStreamingInput(e) {
    this.#d = e;
  }
  singleShotPrintSession() {
    return this.#u;
  }
  replaceSingleShotPrintSession(e) {
    this.#u = e;
  }
  printInputClosed() {
    return this.#c;
  }
  markPrintInputClosed() {
    this.#c = !0;
  }
  modelOverrideOptOutForSession() {
    return this.#f;
  }
  replaceModelOverrideOptOutForSession(e) {
    this.#f = e;
  }
  rendererMode() {
    return this.#a;
  }
  replaceRendererMode(e) {
    this.#a = e;
  }
  strictToolResultPairing() {
    return this.#g;
  }
  replaceStrictToolResultPairing(e) {
    this.#g = e;
  }
  restrictedSession() {
    return this.#l;
  }
  replaceRestrictedSession(e) {
    this.#l = e;
  }
  antLaunchKind() {
    return this.#h;
  }
  replaceAntLaunchKind(e) {
    this.#h = e;
  }
  workspaceRestrictionState() {
    return this.#m;
  }
  replaceWorkspaceRestrictionState(e) {
    this.#m = e;
  }
  replaceWorkspaceRestrictionUnsubscribe(e) {
    this.#p?.(), (this.#p = e);
  }
  restrictedWorkspaceRoots() {
    return this.#S;
  }
  addRestrictedWorkspaceRoot(e, t) {
    this.#S.set(e, t);
  }
  clearRestrictedWorkspaceRoots() {
    this.#S = new Map();
  }
  clientType() {
    return this.#C;
  }
  replaceClientType(e) {
    this.#C = e;
  }
  sessionStartType() {
    return this.#v;
  }
  replaceSessionStartType(e) {
    this.#v = e;
  }
  questionPreviewFormat() {
    return this.#y;
  }
  replaceQuestionPreviewFormat(e) {
    this.#y = e;
  }
  extendedQuestionsEnabled() {
    return this.#b;
  }
  replaceExtendedQuestionsEnabled(e) {
    this.#b = e;
  }
  questionOptionDescriptionsOptional() {
    return this.#R;
  }
  replaceQuestionOptionDescriptionsOptional(e) {
    this.#R = e;
  }
  replConfigArgv() {
    return this.#x;
  }
  replaceReplConfigArgv(e) {
    this.#x = e;
  }
  userMsgOptIn() {
    return this.#w;
  }
  replaceUserMsgOptIn(e) {
    this.#w = e;
  }
  searchToolsOptIn() {
    return this.#P;
  }
  replaceSearchToolsOptIn(e) {
    this.#P = e;
  }
  todoToolsOptIn() {
    return this.#k;
  }
  replaceTodoToolsOptIn(e) {
    this.#k = e;
  }
  toolsOmittedByLaunchList() {
    return this.#M;
  }
  replaceToolsOmittedByLaunchList(e) {
    this.#M = e;
  }
  wizardOperatorToolsEnabled() {
    return this.#T;
  }
  replaceWizardOperatorToolsEnabled(e) {
    this.#T = e;
  }
  runnerDeclaredNestedRepositoryDiff() {
    return this.#I;
  }
  replaceRunnerDeclaredNestedRepositoryDiff(e) {
    this.#I = e;
  }
  runnerDeclaredNoRepositoryCheckedOut() {
    return this.#A;
  }
  replaceRunnerDeclaredNoRepositoryCheckedOut(e) {
    this.#A = e;
  }
  runnerDeclaredFreshMachinePerSession() {
    return this.#L;
  }
  replaceRunnerDeclaredFreshMachinePerSession(e) {
    this.#L = e;
  }
  runnerDeclaredBuiltInGh() {
    return this.#E;
  }
  replaceRunnerDeclaredBuiltInGh(e) {
    this.#E = e;
  }
  pollEventIngress() {
    return this.#U;
  }
  markPollEventIngress(e) {
    this.#U = e;
  }
  ownEventDeliveryRequested() {
    return this.#N && !this.#j;
  }
  replaceOwnEventDeliveryHeld(e) {
    this.#j = e;
  }
  markOwnEventDeliveryRequested() {
    this.#N = !0;
  }
  sdkAgentProgressSummariesEnabled() {
    return this.#B;
  }
  replaceSdkAgentProgressSummariesEnabled(e) {
    this.#B = e;
  }
  sessionPersistenceDisabled() {
    return this.#O;
  }
  replaceSessionPersistenceDisabled(e) {
    this.#O = e;
  }
  diskless() {
    return this.#_;
  }
  replaceDiskless(e) {
    this.#_ = e;
  }
  ccrSessionUrl() {
    return this.#D;
  }
  replaceCcrSessionUrl(e) {
    this.#D = e;
  }
  ccrDerivedSurface() {
    return this.#q;
  }
  replaceCcrDerivedSurface(e) {
    this.#q = e;
  }
  ccrClaudeCodeSurface() {
    return this.#G;
  }
  replaceCcrClaudeCodeSurface(e) {
    this.#G = e;
  }
  desktopAppHostsTenant() {
    return this.#F;
  }
  replaceDesktopAppHostsTenant(e) {
    this.#F = e;
  }
  autoCompactWindowSurface() {
    return this.#V;
  }
  replaceAutoCompactWindowSurface(e) {
    this.#V = e;
  }
  wrapUpOffered() {
    return this.#H;
  }
  replaceWrapUpOffered(e) {
    this.#H = e;
  }
  wrapUpFromPhone() {
    return this.#W;
  }
  replaceWrapUpFromPhone(e) {
    this.#W = e;
  }
  entrypointOnRequests() {
    return this.#K;
  }
  replaceEntrypointOnRequests(e) {
    this.#K = e;
  }
  coworkEnrollment() {
    return this.#z;
  }
  replaceCoworkEnrollment(e) {
    this.#z = e;
  }
  chatConversationUuid() {
    return this.#$;
  }
  replaceChatConversationUuid(e) {
    this.#$ = e;
  }
  ccrSessionLimited() {
    return this.#Y;
  }
  replaceCcrSessionLimited(e) {
    this.#Y = e;
  }
  ccrBlockLimitShowsCard() {
    return this.#X;
  }
  replaceCcrBlockLimitShowsCard(e) {
    this.#X = e;
  }
  ccrRunByService() {
    return this.#Z;
  }
  replaceCcrRunByService(e) {
    this.#Z = e;
  }
  toolsMayBeOnHost() {
    return this.#ee;
  }
  replaceToolsMayBeOnHost(e) {
    this.#ee = e;
  }
  toolsConfirmedOnHost() {
    return this.#te;
  }
  replaceToolsConfirmedOnHost(e) {
    this.#te = e;
  }
  toolsMachine() {
    return this.#ne;
  }
  replaceToolsMachine(e) {
    this.#ne = e;
  }
  sessionBypassPermissionsMode() {
    return this.#oe;
  }
  replaceSessionBypassPermissionsMode(e) {
    this.#oe = e;
  }
  disableSlashCommands() {
    return this.#re;
  }
  replaceDisableSlashCommands(e) {
    this.#re = e;
  }
  disableFileMentions() {
    return this.#se;
  }
  replaceDisableFileMentions(e) {
    this.#se = e;
  }
  sessionUploadsDir() {
    return this.#ie;
  }
  replaceSessionUploadsDir(e) {
    this.#ie = e;
  }
  localUploadsRoot() {
    return this.#ae;
  }
  replaceLocalUploadsRoot(e) {
    this.#ae = e;
  }
  mayForwardHomeSettings() {
    return this.#le;
  }
  replaceMayForwardHomeSettings(e) {
    this.#le = e;
  }
  homeSettingsHostConsent() {
    return this.#de;
  }
  replaceHomeSettingsHostConsent(e) {
    this.#de = e;
  }
  scheduledTasksEnabled() {
    return this.#J;
  }
  replaceScheduledTasksEnabled(e) {
    let t = e && !this.#J;
    if (((this.#J = e), t)) this.#we.emit();
  }
  onScheduledTasksEnabled(e) {
    return this.#we.subscribe(e);
  }
  initJsonSchema() {
    return this.#ue;
  }
  replaceInitJsonSchema(e) {
    this.#ue = e;
  }
  cliSessionConfigCarried() {
    return this.#ce;
  }
  replaceCliSessionConfigCarried(e) {
    this.#ce = e;
  }
  cloudLaunchCarriesOnlyModel() {
    return this.#pe;
  }
  replaceCloudLaunchCarriesOnlyModel(e) {
    this.#pe = e;
  }
  forkRestrictedLaunchConfig() {
    return this.#he;
  }
  replaceForkRestrictedLaunchConfig(e) {
    this.#he = e;
  }
  forkReplayLaunchConfig() {
    return this.#fe;
  }
  spareClaimState() {
    return this.#Se;
  }
  replaceSpareClaimState(e) {
    this.#Se = e;
  }
  spareRelocated() {
    return this.#ve;
  }
  replaceSpareRelocated(e) {
    this.#ve = e;
  }
  leavesStartingFolderAlone() {
    return this.#ye;
  }
  markLeavesStartingFolderAlone() {
    this.#ye = !0;
  }
  runsSubcommand() {
    return this.#be;
  }
  markRunsSubcommand() {
    this.#be = !0;
  }
  spareHeldSettingsAgent() {
    return this.#Ce;
  }
  replaceSpareHeldSettingsAgent(e) {
    this.#Ce = e;
  }
  spareHeldPluginIds() {
    return this.#Q;
  }
  spareHeldRequiredPlugin() {
    return this.#ke;
  }
  replaceSpareHeldRequiredPlugin(e) {
    this.#ke = e;
  }
  addSpareHeldPluginId(e) {
    this.#Q = new Set([...this.#Q, e]);
  }
  spareParkedAtMs() {
    return this.#Re;
  }
  replaceSpareParkedAtMs(e) {
    this.#Re = e;
  }
  spareHeldMcpServers() {
    return this.#xe;
  }
  replaceSpareHeldMcpServers(e) {
    this.#xe = e;
  }
  replaceForkReplayLaunchConfig(e) {
    this.#fe = e;
  }
  spareClaim() {
    return this.#ge;
  }
  replaceSpareClaim(e) {
    this.#ge = e;
  }
  projectConfigRoot() {
    return this.#me;
  }
  replaceProjectConfigRoot(e) {
    this.#me = e;
  }
  reset() {
    (this.#e = !1),
      (this.#t = !1),
      (this.#n = !1),
      (this.#r = void 0),
      (this.#o = null),
      (this.#Se = "none"),
      (this.#ve = !1),
      (this.#ye = !1),
      (this.#be = !1),
      (this.#Ce = void 0),
      (this.#Q = new Set()),
      (this.#ke = !1),
      (this.#Re = void 0),
      (this.#xe = {}),
      (this.#s = !1),
      (this.#i = void 0),
      (this.#d = !1),
      (this.#ge = void 0),
      (this.#u = !1),
      (this.#c = !1),
      (this.#f = !1),
      (this.#a = void 0),
      (this.#g = !1),
      (this.#l = !1),
      (this.#h = ""),
      (this.#m = null),
      this.replaceWorkspaceRestrictionUnsubscribe(null),
      (this.#S = new Map()),
      (this.#C = "cli"),
      (this.#v = "fresh"),
      (this.#y = void 0),
      (this.#b = !1),
      (this.#R = !1),
      (this.#x = []),
      (this.#w = !1),
      (this.#P = !1),
      (this.#k = !1),
      (this.#M = new Set()),
      (this.#T = !1),
      (this.#I = !1),
      (this.#A = !1),
      (this.#L = !1),
      (this.#E = !1),
      (this.#U = "none"),
      (this.#N = !1),
      (this.#j = !1),
      (this.#B = !1),
      (this.#O = !1),
      (this.#_ = !1),
      (this.#D = void 0),
      (this.#q = void 0),
      (this.#G = void 0),
      (this.#F = !1),
      (this.#V = void 0),
      (this.#H = !1),
      (this.#W = !1),
      (this.#K = void 0),
      (this.#z = void 0),
      (this.#$ = void 0),
      (this.#Y = !1),
      (this.#X = !1),
      (this.#Z = !1),
      (this.#ee = !1),
      (this.#te = !1),
      (this.#ne = void 0),
      (this.#oe = !1),
      (this.#re = !1),
      (this.#se = !1),
      (this.#ie = null),
      (this.#ae = null),
      (this.#le = !0),
      (this.#de = null),
      (this.#J = !1),
      (this.#ue = null),
      (this.#ce = !1),
      (this.#pe = !1),
      (this.#he = !1),
      (this.#fe = {}),
      (this.#me = null);
  }
}
class we {
  #e = void 0;
  #t = [];
  #n = [];
  #r = void 0;
  #o = void 0;
  #s = null;
  #i = null;
  #d = !1;
  #u = null;
  #c = !1;
  #f = it();
  #a = null;
  #g = !1;
  flagSettingsPath() {
    return this.#e;
  }
  replaceFlagSettingsPath(e) {
    this.#e = e;
  }
  flagAgentsFilePaths() {
    return this.#t;
  }
  replaceFlagAgentsFilePaths(e) {
    this.#t = e;
  }
  flagMcpConfigFilePaths() {
    return this.#n;
  }
  replaceFlagMcpConfigFilePaths(e) {
    this.#n = e;
  }
  flagSettingsExpectedContent() {
    return this.#r;
  }
  replaceFlagSettingsExpectedContent(e) {
    this.#r = e;
  }
  flagSettingsFilePinnedContent() {
    return this.#o;
  }
  replaceFlagSettingsFilePinnedContent(e) {
    this.#o = e;
  }
  flagSettingsInline() {
    return this.#s;
  }
  replaceFlagSettingsInline(e) {
    this.#s = e;
  }
  parentManagedSettings() {
    return this.#i;
  }
  replaceParentManagedSettings(e, t = null, o = !1) {
    (this.#i = e), (this.#u = t), (this.#c = o);
  }
  hostPolicyVerdict() {
    return this.#c;
  }
  parentManagedSettingsInvalid() {
    return this.#d;
  }
  replaceParentManagedSettingsInvalid(e) {
    this.#d = e;
  }
  parentOrganizationSettings() {
    return this.#u;
  }
  allowedSettingSources() {
    return this.#f;
  }
  replaceAllowedSettingSources(e) {
    this.#f = e;
  }
  allowedSettingSourcesWithoutRepoDirSources() {
    let e = this.#f;
    if (this.#a?.of !== e)
      this.#a = {
        of: e,
        result: e.filter((t) => t !== "projectSettings" && t !== "localSettings"),
      };
    return this.#a.result;
  }
  useCoworkPlugins() {
    return this.#g;
  }
  replaceUseCoworkPlugins(e) {
    this.#g = e;
  }
  reset() {
    (this.#e = void 0),
      (this.#t = []),
      (this.#n = []),
      (this.#r = void 0),
      (this.#o = void 0),
      (this.#s = null),
      (this.#i = null),
      (this.#d = !1),
      (this.#u = null),
      (this.#c = !1),
      (this.#f = it()),
      (this.#a = null),
      (this.#g = !1);
  }
}
function it() {
  return ["userSettings", "projectSettings", "localSettings", "flagSettings", "policySettings"];
}
function b$n(e) {
  return uRt(e).toUpperCase().toLowerCase();
}
class Pe {
  #e = [];
  #t = [];
  #n = new Set();
  #r = [];
  #o = void 0;
  #s = new Map();
  #i = new Map();
  #d = new Map();
  #u = [];
  #c = new Set();
  #f = new Map();
  #a = new Set();
  #g = new Map();
  #l = new Map();
  #h = new Map();
  #m = void 0;
  #p = [];
  #S = [];
  #C = !1;
  #v = void 0;
  #y = void 0;
  #b = void 0;
  inlinePlugins() {
    return this.#e;
  }
  replaceInlinePlugins(e) {
    this.#e = e;
  }
  inlinePluginsNoMcp() {
    return this.#t;
  }
  replaceInlinePluginsNoMcp(e) {
    this.#t = e;
  }
  organizationPluginKeys() {
    return this.#n;
  }
  replaceOrganizationPluginKeys(e) {
    this.#n = e;
  }
  inlinePluginUrls() {
    return this.#r;
  }
  replaceInlinePluginUrls(e) {
    this.#r = e;
  }
  syncedPluginDirs() {
    return this.#o ?? [];
  }
  syncedPluginDirsRegistered() {
    return this.#o !== void 0;
  }
  syncedPluginAttestation(e) {
    return this.#s.get(e);
  }
  syncedPluginRowId(e) {
    return this.#i.get(e);
  }
  replaceSyncedPluginDirs(e, t = new Map(), o = new Map()) {
    (this.#o = e), (this.#s = t), (this.#i = o), (this.#d = this.#R(this.#d));
  }
  clearSyncedPluginDirs() {
    (this.#o = void 0), (this.#s = new Map()), (this.#i = new Map()), (this.#d = new Map());
  }
  attestedOfficialPluginMarketplace(e) {
    return this.#d.get(e);
  }
  replaceAttestedOfficialPluginIds(e) {
    this.#d = this.#R(e);
  }
  #R(e) {
    let t = new Set([...this.#s.values()].map((o) => `${o.pluginName}@${o.marketplace}`));
    return new Map([...e].filter(([o, r]) => t.has(`${o.slice(0, o.lastIndexOf("@"))}@${r}`)));
  }
  additionalDirectoriesForClaudeMd() {
    return this.#u;
  }
  hasAdditionalDirectoryForClaudeMd(e) {
    return this.#c.has(e);
  }
  replaceAdditionalDirectoriesForClaudeMd(e) {
    (this.#u = e), (this.#c = new Set(e));
  }
  directoriesListedWithNoGrant(e) {
    return this.#f.get(b$n(e)) ?? new Set();
  }
  allDirectoriesListedWithNoGrant() {
    return new Set([...this.#f.values()].flatMap((e) => [...e]));
  }
  noteDirectoryListedWithNoGrant(e, t) {
    let o = new Map(this.#f);
    for (let r of [b$n(t), b$n(e)]) o.set(r, new Set([...(o.get(r) ?? []), e]));
    if (((this.#f = o), [...this.#a].some((r) => b$n(r) === b$n(t))))
      this.noteDirectoryAttachedMidSession(e);
  }
  directoriesAttachedMidSession() {
    return this.#a;
  }
  noteDirectoryAttachedMidSession(e) {
    this.#a = new Set([...this.#a, e]);
  }
  addedFolderConfigRoots() {
    return this.#g;
  }
  withheldFolderRealPaths() {
    return this.#l;
  }
  retiredConfigRoots() {
    return this.#h;
  }
  claudeMdAdditionalDirectoriesAsked() {
    return this.#m;
  }
  askClaudeMdAdditionalDirectories(e) {
    this.#m = e;
  }
  instructionDirectories() {
    return this.#p;
  }
  replaceInstructionDirectories(e) {
    this.#p = e;
  }
  allowedChannels() {
    return this.#S;
  }
  replaceAllowedChannels(e) {
    this.#S = e;
  }
  hasDevChannels() {
    return this.#C;
  }
  replaceHasDevChannels(e) {
    this.#C = e;
  }
  sessionSkillAllowlist() {
    return this.#v;
  }
  replaceSessionSkillAllowlist(e) {
    this.#v = e;
  }
  chromeFlagOverride() {
    return this.#y;
  }
  replaceChromeFlagOverride(e) {
    this.#y = e;
  }
  teammateAgentId() {
    return this.#b;
  }
  replaceTeammateAgentId(e) {
    this.#b = e;
  }
  reset() {
    (this.#e = []),
      (this.#t = []),
      (this.#n = new Set()),
      (this.#r = []),
      this.clearSyncedPluginDirs(),
      (this.#u = []),
      (this.#c = new Set()),
      (this.#f = new Map()),
      (this.#a = new Set()),
      (this.#g = new Map()),
      (this.#l = new Map()),
      (this.#h = new Map()),
      (this.#m = void 0),
      (this.#p = []),
      (this.#S = []),
      (this.#C = !1),
      (this.#v = void 0),
      (this.#y = void 0),
      (this.#b = void 0);
  }
}
class Me {
  #e = null;
  #t = null;
  #n = new Set();
  modelStrings() {
    return this.#e;
  }
  replaceModelStrings(e) {
    this.#e = e;
  }
  invalidate() {
    (this.#e = null), (this.#n = new Set());
  }
  admin3PSteeringSnapshot() {
    return this.#t;
  }
  recordAdmin3PSteeringSnapshot(e) {
    this.#t = e;
  }
  probeRefutedDocumentDefaults() {
    return this.#n;
  }
  recordProbeRefutedDocumentDefault(e) {
    this.#n.add(e);
  }
  reset() {
    (this.#e = null), (this.#t = null), (this.#n = new Set());
  }
}
var lt = [];
class Te {
  #e = [];
  #t = [];
  #n = void 0;
  errorLog() {
    return this.#e;
  }
  recordError(e) {
    if (this.#e.length >= 100) this.#e.shift();
    this.#e.push(e);
  }
  recordSlowOperation(e, t) {
    return;
  }
  slowOperations() {
    if (this.#t.length === 0) return lt;
    let e = Date.now();
    if (this.#t.some((t) => e - t.timestamp >= 1e4)) {
      if (((this.#t = this.#t.filter((t) => e - t.timestamp < 1e4)), this.#t.length === 0))
        return lt;
    }
    return this.#t;
  }
  recordDevBarAlert(e) {
    return;
  }
  devBarAlert() {
    let e = this.#n;
    if (e && Date.now() - e.timestamp >= 60000) {
      this.#n = void 0;
      return;
    }
    return e;
  }
  reset() {
    (this.#e = []), (this.#t = []), (this.#n = void 0);
  }
}
var _Od = 100;
function dt() {
  return { direct: { strict: null, customer: null }, proxied: { strict: null, customer: null } };
}
function ut() {
  return {
    rateTokens: null,
    rateLastRefillMs: null,
    featureOkLogged: !1,
    reportedDropReasons: new Set(),
  };
}
class Ae {
  #e = null;
  #t = null;
  #n = null;
  #r = null;
  #o = null;
  #s = null;
  #i = null;
  #d = null;
  #u = null;
  #c = null;
  #f = null;
  #a = null;
  #g = null;
  #l = [];
  #h = [];
  #m = !1;
  #p = null;
  #S = ut();
  #C = null;
  #v = null;
  #y = null;
  #b = dt();
  #R = null;
  #x = null;
  installMeter(e, t, { omitUnits: o = !1 } = {}) {
    this.#e = e;
    let r = (s) => (o ? void 0 : s);
    (this.#t = t("claude_code.session.count", { description: "Count of CLI sessions started" })),
      (this.#n = t("claude_code.lines_of_code.count", {
        description:
          "Count of lines of code modified, with the 'type' attribute indicating whether lines were added or removed and the 'model' attribute indicating which model made the change",
      })),
      (this.#r = t("claude_code.pull_request.count", {
        description: "Number of pull requests created",
      })),
      (this.#o = t("claude_code.commit.count", { description: "Number of git commits created" })),
      (this.#s = t("claude_code.cost.usage", {
        description: "Cost of the Claude Code session",
        unit: r("USD"),
      })),
      (this.#i = t("claude_code.token.usage", {
        description: "Number of tokens used",
        unit: r("tokens"),
      })),
      (this.#d = t("claude_code.code_edit_tool.decision", {
        description:
          "Count of code editing tool permission decisions (accept/reject) for Edit, Write, and NotebookEdit tools",
      })),
      (this.#u = t("claude_code.active_time.total", {
        description: "Total active time in seconds",
        unit: r("s"),
      }));
  }
  meter() {
    return this.#e;
  }
  sessionCounter() {
    return this.#t;
  }
  locCounter() {
    return this.#n;
  }
  prCounter() {
    return this.#r;
  }
  commitCounter() {
    return this.#o;
  }
  costCounter() {
    return this.#s;
  }
  tokenCounter() {
    return this.#i;
  }
  codeEditToolDecisionCounter() {
    return this.#d;
  }
  activeTimeCounter() {
    return this.#u;
  }
  statsStore() {
    return this.#c;
  }
  replaceStatsStore(e) {
    this.#c = e;
  }
  loggerProvider() {
    return this.#f;
  }
  replaceLoggerProvider(e) {
    this.#f = e;
  }
  eventLogger() {
    return this.#a;
  }
  eventLoggerOwner() {
    return this.#g;
  }
  attachEventLogger(e, t, o = !1) {
    if (((this.#a = e), (this.#m = o), (this.#g = e ? t : null), !e)) return;
    let r = this.#l;
    if (((this.#l = null), r)) for (let s of r) e.emit(s);
    for (let s of this.#h.splice(0)) this.emitPluginRecord(s);
  }
  emitPluginRecord(e) {
    if (this.#a !== null) {
      if (this.#m) this.#a.emit(e());
    } else if (this.isWindowOpen() && this.#h.length < 1500) this.#h.push(e);
  }
  bufferPendingEvent(e) {
    if (this.#l === null || this.#l.length >= 100) return !1;
    return (this.#l.push(e), !0);
  }
  closeWindow(e) {
    (this.#l = null), (this.#h = []), (this.#p = e);
  }
  windowCloseCause() {
    return this.#p;
  }
  isWindowOpen() {
    return this.#l !== null;
  }
  hostOtel() {
    return this.#S;
  }
  meterProvider() {
    return this.#C;
  }
  replaceMeterProvider(e) {
    this.#C = e;
  }
  tracerProvider() {
    return this.#v;
  }
  replaceTracerProvider(e) {
    this.#v = e;
  }
  cachedTelemetryResource() {
    return this.#y;
  }
  replaceCachedTelemetryResource(e) {
    this.#y = e;
  }
  cachedOtlpHttpAgentFactory(e, t) {
    return this.#b[e ? "proxied" : "direct"][t];
  }
  replaceCachedOtlpHttpAgentFactory(e, t, o) {
    this.#b[e ? "proxied" : "direct"][t] = o;
  }
  inClusterOtlpTrustRoots() {
    return this.#R;
  }
  replaceInClusterOtlpTrustRoots(e) {
    this.#R = e;
  }
  inClusterOtlpAgentFactory() {
    return this.#x;
  }
  replaceInClusterOtlpAgentFactory(e) {
    this.#x = e;
  }
  reset() {
    (this.#e = null),
      (this.#t = null),
      (this.#n = null),
      (this.#r = null),
      (this.#o = null),
      (this.#s = null),
      (this.#i = null),
      (this.#d = null),
      (this.#u = null),
      (this.#c = null),
      (this.#f = null),
      (this.#a = null),
      (this.#g = null),
      (this.#l = []),
      (this.#h = []),
      (this.#p = null),
      (this.#S = ut()),
      (this.#C = null),
      (this.#v = null),
      (this.#y = null),
      (this.#b = dt()),
      (this.#R = null),
      (this.#x = null);
  }
}
function Rtr(e) {
  return e === "connector" || e === "other";
}
function pt(e, t) {
  return (
    e.accountUuid === t.accountUuid &&
    e.emailAddress === t.emailAddress &&
    e.organizationUuid === t.organizationUuid
  );
}
class Le {
  #e = void 0;
  #t = null;
  #n = void 0;
  #r = !1;
  #o = null;
  #s = null;
  #i = void 0;
  #d = void 0;
  #u = new Set();
  #c = new Map();
  #f = void 0;
  #a = null;
  #g = new Set();
  #l = null;
  #h = 0;
  #m = null;
  #p = null;
  #S = null;
  #C = !1;
  #v = [];
  #y = "single";
  #b = null;
  #R = !1;
  #x = !1;
  #w = () => !1;
  #P = null;
  #k = void 0;
  #M = null;
  #T = null;
  sessionIngressToken() {
    return this.#e;
  }
  replaceSessionIngressToken(e) {
    this.#e = e;
  }
  inferenceRequestToken() {
    return this.#t;
  }
  replaceInferenceRequestToken(e) {
    this.#t = e;
  }
  oauthTokenFromFd() {
    return this.#n;
  }
  replaceOauthTokenFromFd(e) {
    this.#n = e;
  }
  oauthTokenFromBackgroundSnapshot() {
    return this.#r;
  }
  replaceOauthTokenFromBackgroundSnapshot(e) {
    this.#r = e;
  }
  loginStashedInTokenSlot() {
    return this.#o;
  }
  replaceLoginStashedInTokenSlot(e) {
    this.#o = e;
  }
  oauthOrgFromBackgroundSnapshot() {
    return this.#s;
  }
  replaceOauthOrgFromBackgroundSnapshot(e) {
    this.#s = e;
  }
  oauthScopesFromFd() {
    return this.#i;
  }
  replaceOauthScopesFromFd(e) {
    this.#i = e;
  }
  apiKeyFromFd() {
    return this.#d;
  }
  replaceApiKeyFromFd(e) {
    this.#d = e;
  }
  descriptorAnnouncementConsumed(e) {
    return this.#u.has(e);
  }
  markDescriptorAnnouncementConsumed(e) {
    this.#u.add(e);
  }
  credentialRoad(e) {
    return this.#c.get(e);
  }
  noteCredentialRoad(e, t, o) {
    if (o !== null && !this.#c.has(e)) this.#c.set(e, t);
  }
  gatewayTokenFromDescriptor() {
    return this.#f;
  }
  replaceGatewayTokenFromDescriptor(e) {
    this.#f = e;
  }
  resetFdCredentialState() {
    (this.#e = void 0),
      (this.#n = void 0),
      (this.#r = !1),
      (this.#o = null),
      (this.#s = null),
      (this.#i = void 0),
      (this.#d = void 0);
  }
  gatewayAuth() {
    return this.#a;
  }
  replaceGatewayAuth(e) {
    this.#a = e;
  }
  isGatewayHostHeldStrict(e) {
    return this.#g.has(e);
  }
  holdGatewayHostStrict(e) {
    this.#g.add(e);
  }
  releaseGatewayHost(e) {
    this.#g.delete(e);
  }
  gatewayServerProcess() {
    return this.#x;
  }
  replaceGatewayServerProcess(e) {
    this.#x = e;
  }
  gatewayRequiredByHostPolicy(e) {
    return this.#w(e);
  }
  replaceGatewayRequiredByHostPolicyReader(e) {
    this.#w = e;
  }
  authenticatedAccount() {
    return this.#l;
  }
  authenticatedAccountEpoch() {
    return this.#h;
  }
  stampAuthenticatedAccount(e) {
    let t = this.#l;
    if (e !== null && t !== null && pt(e, t)) {
      if (e.seatTier !== t.seatTier) this.#l = e;
      return;
    }
    (this.#h += 1), (this.#l = e), (this.#m = null);
    let o = e !== null && this.#S !== null && pt(e, this.#S);
    if (((this.#S = null), (this.#C = !1), (this.#R = !1), !o))
      (this.#p = null), (this.#v = []), (this.#y = "single"), (this.#b = null);
  }
  dropAuthenticatedAccountForNewToken(e) {
    let t = this.#l ?? this.#S,
      o = !e || (this.#l === null && this.#C),
      r = this.#p,
      s = this.#v,
      i = this.#y,
      a = this.#b;
    this.stampAuthenticatedAccount(null),
      (this.#S = t),
      (this.#C = o),
      (this.#p = r),
      (this.#v = s),
      (this.#y = i),
      (this.#b = a),
      (this.#R = !0);
  }
  tokenAdoptedSinceStamp() {
    return this.#R;
  }
  programUseCaseOwner() {
    return this.#C ? null : this.#S;
  }
  programUseCaseAwaitsAccount() {
    return this.#C;
  }
  bearerPlan() {
    return this.#m;
  }
  replaceBearerPlan(e) {
    this.#m = e;
  }
  programUseCaseId() {
    return this.#p;
  }
  replaceProgramUseCaseId(e) {
    this.#p = e;
  }
  programUseCaseChoices() {
    return this.#v;
  }
  replaceProgramUseCaseChoices(e) {
    this.#v = e;
  }
  programUseCaseChoiceMode() {
    return this.#y;
  }
  replaceProgramUseCaseChoiceMode(e) {
    this.#y = e;
  }
  programUseCaseRefusal() {
    return this.#b;
  }
  replaceProgramUseCaseRefusal(e) {
    this.#b = e;
  }
  startupPolicySnapshot() {
    return this.#k;
  }
  replaceStartupPolicySnapshot(e) {
    this.#k = e;
  }
  gatewayRefreshInFlight() {
    return this.#P;
  }
  replaceGatewayRefreshInFlight(e) {
    this.#P = e;
  }
  sdkOAuthTokenRefreshCallback() {
    return this.#M;
  }
  replaceSdkOAuthTokenRefreshCallback(e) {
    this.#M = e;
  }
  hostAuthTokenRefreshCallback() {
    return this.#T;
  }
  replaceHostAuthTokenRefreshCallback(e) {
    this.#T = e;
  }
  resetForTests() {
    (this.#e = null),
      (this.#t = null),
      (this.#n = null),
      (this.#r = !1),
      (this.#o = null),
      (this.#i = void 0),
      (this.#d = null),
      this.#u.clear(),
      this.#c.clear(),
      (this.#f = void 0),
      (this.#a = null),
      this.#g.clear(),
      (this.#l = null),
      (this.#h = 0),
      (this.#m = null),
      (this.#S = null),
      (this.#C = !1),
      (this.#p = null),
      (this.#v = []),
      (this.#y = "single"),
      (this.#b = null),
      (this.#R = !1),
      (this.#x = !1),
      (this.#w = () => !1),
      (this.#P = null),
      (this.#k = void 0),
      (this.#M = null),
      (this.#T = null);
  }
}
class Oe {
  #e = void 0;
  #t = !1;
  #n = !1;
  #r;
  directConnectServerUrl() {
    return this.#e;
  }
  replaceDirectConnectServerUrl(e) {
    this.#e = e;
  }
  connectNonBlocking() {
    return this.#t;
  }
  replaceConnectNonBlocking(e) {
    this.#t = e;
  }
  strictConfig() {
    return this.#n;
  }
  replaceStrictConfig(e) {
    this.#n = e;
  }
  registerEnsureConnectedClient(e) {
    this.#r = e;
  }
  ensureConnectedClient() {
    return this.#r;
  }
  reset() {
    (this.#e = void 0), (this.#t = !1), (this.#n = !1);
  }
}
class Fe {
  #e = null;
  #t = new Map();
  #n = new Map();
  #r = new Set();
  #o = new Set();
  #s = new Set();
  #i = new Map();
  #d = new Map();
  #u = new Map();
  #c = !1;
  #f = !1;
  #a = !1;
  #g = !1;
  #l = !1;
  #h = !1;
  #m = !1;
  #p = !1;
  #S = !1;
  #C = !1;
  #v = !1;
  #y = !1;
  #b = new Set();
  #R = !1;
  #x = new Set();
  #w = !1;
  #P = !1;
  #k = !1;
  #M = !1;
  #T = !1;
  #I = !1;
  #A = new Map();
  #L = void 0;
  #E = void 0;
  #U = !1;
  #N = void 0;
  #j = !1;
  #B = !1;
  #O = !1;
  #_ = !1;
  #D = !1;
  #q = !1;
  #G = void 0;
  #F = void 0;
  #H = void 0;
  #W = !1;
  #K = new Map();
  #V = new Map();
  promptCache1hAllowlist() {
    return this.#e;
  }
  replacePromptCache1hAllowlist(e) {
    this.#e = e;
  }
  thinkingTypeOverrides() {
    return this.#t;
  }
  recordThinkingTypeOverride(e, t) {
    this.#t.set(e, t);
  }
  servedModelsByRequestedModel() {
    return this.#n;
  }
  recordServedModels(e, t) {
    this.#n.set(e, t);
  }
  effortUnsupportedModels() {
    return this.#r;
  }
  markEffortUnsupported(e) {
    this.#r.add(e);
  }
  structuredOutputsUnsupportedModels() {
    return this.#o;
  }
  markStructuredOutputsUnsupported(e) {
    this.#o.add(e);
  }
  clearStructuredOutputsUnsupported() {
    this.#o = new Set();
  }
  context1mRefusedModels() {
    return this.#s;
  }
  markContext1mRefused(e) {
    this.#s.add(e);
  }
  clearContext1mRefused() {
    this.#s = new Set();
  }
  learnedMaxTokens() {
    return this.#i;
  }
  refusedBetas(e) {
    return this.#d.get(e) ?? [];
  }
  markBetaRefused(e, t) {
    let o = this.#d.get(e);
    if (o) o.add(t);
    else this.#d.set(e, new Set([t]));
  }
  learnedEffortCaps() {
    return this.#u;
  }
  midConvCachePromotionRejected() {
    return this.#c;
  }
  markMidConvCachePromotionRejected() {
    this.#c = !0;
  }
  toolProvenanceServerUrlRefused() {
    return this.#f;
  }
  markToolProvenanceServerUrlRefused() {
    this.#f = !0;
  }
  perTurnEffortOkEmitted() {
    return this.#a;
  }
  markPerTurnEffortOkEmitted() {
    this.#a = !0;
  }
  lateToolAdditionsOkEmitted() {
    return this.#g;
  }
  markLateToolAdditionsOkEmitted() {
    this.#g = !0;
  }
  toolResultScreeningOkEmitted() {
    return this.#l;
  }
  markToolResultScreeningOkEmitted() {
    this.#l = !0;
  }
  toolChangeHeaderRefused() {
    return this.#h;
  }
  markToolChangeHeaderRefused() {
    this.#h = !0;
  }
  promptEndMarkRefused() {
    return this.#m;
  }
  markPromptEndMarkRefused() {
    this.#m = !0;
  }
  inlineToolsRefused() {
    return this.#p;
  }
  markInlineToolsRefused() {
    this.#p = !0;
  }
  inlineToolsOkEmitted() {
    return this.#S;
  }
  markInlineToolsOkEmitted() {
    this.#S = !0;
  }
  thinkingResumptionRefused() {
    return this.#C;
  }
  markThinkingResumptionRefused() {
    this.#C = !0;
  }
  toolSearchNotAllowed() {
    return this.#v;
  }
  markToolSearchNotAllowed() {
    this.#v = !0;
  }
  everyTurnDenyHolds() {
    return this.#y;
  }
  markEveryTurnDenyHolds() {
    this.#y = !0;
  }
  refusedBetaHeaders() {
    return this.#b;
  }
  markBetaHeaderRefused(e) {
    this.#b.add(e);
  }
  unmarkBetaHeaderRefused(e) {
    this.#b.delete(e);
  }
  thinkingHighlightsRefused() {
    return this.#R;
  }
  markThinkingHighlightsRefused() {
    this.#R = !0;
  }
  toolChangeUnsupportedModels() {
    return this.#x;
  }
  markToolChangeUnsupportedModel(e) {
    this.#x.add(e);
  }
  internalModelFieldsRefused() {
    return this.#w;
  }
  markInternalModelFieldsRefused() {
    this.#w = !0;
  }
  internalModelFieldsRefusalAnnounced() {
    return this.#P;
  }
  markInternalModelFieldsRefusalAnnounced() {
    this.#P = !0;
  }
  thirdPartyServerClassifierRefused() {
    return this.#k;
  }
  markThirdPartyServerClassifierRefused() {
    this.#k = !0;
  }
  releaseThirdPartyServerClassifierRefusal() {
    this.#k = !1;
  }
  serverCheckEntryAnswered() {
    return this.#M;
  }
  markServerCheckEntryAnswered() {
    this.#M = !0;
  }
  serverCheckRefusalSuspected() {
    return this.#T;
  }
  markServerCheckRefusalSuspected() {
    this.#T = !0;
  }
  threadsHeldForServerClassifier() {
    return this.#I;
  }
  markThreadsHeldForServerClassifier() {
    this.#I = !0;
  }
  autoModeUnavailableResponse(e) {
    return this.#A.get(e);
  }
  autoModeUnavailableResponsesInARow(e, { noCheckOnly: t = !1 } = {}) {
    let o = 0;
    for (let r of this.#A.values()) if (r.runKey === e && (!t || r.noCheck)) o++;
    return o;
  }
  dropAutoModeUnavailableResponsesOfOtherTurns(e, t) {
    for (let [o, r] of this.#A)
      if (r.runKey === e && r.turn !== void 0 && r.turn !== t) this.#A.delete(o);
  }
  noteAutoModeUnavailableResponse(e, t) {
    this.#A.set(e, t);
  }
  clearAutoModeUnavailableResponses(e) {
    for (let [t, o] of this.#A) if (o.runKey === e) this.#A.delete(t);
  }
  setAutoModeUnavailableStopNotice(e) {
    this.#L = e;
  }
  autoModeUnavailableStopNotice() {
    return this.#L;
  }
  setLocalCommandExitCode(e) {
    this.#E = e;
  }
  localCommandExitCode() {
    return this.#E;
  }
  observedGateway() {
    return this.#G;
  }
  serverClassifierFallbackChoice() {
    return this.#F;
  }
  setServerClassifierFallbackChoice(e) {
    this.#F = e;
  }
  clearServerClassifierFallbackChoice() {
    this.#F = void 0;
  }
  openAutoModeEndOffer() {
    return this.#H;
  }
  setOpenAutoModeEndOffer(e) {
    this.#H = e;
  }
  keepsLocalClassifierFallback() {
    return this.#W;
  }
  keepLocalClassifierFallback() {
    this.#W = !0;
  }
  noteObservedGateway(e) {
    this.#G ??= e;
  }
  takeServerClassifierFallbackAnnouncement() {
    if (!this.#k || this.#U) return !1;
    return ((this.#U = !0), !0);
  }
  takeFallbackUnacknowledgedAnnouncement() {
    if (!this.#k || this.#q) return !1;
    return ((this.#q = !0), !0);
  }
  noteNoServerCheck(e) {
    if (this.#N !== void 0) return !1;
    return ((this.#N = e), !0);
  }
  noteNoServerCheckStoppedTurn() {
    this.#B = !0;
  }
  takeNoServerCheckStoppedTurn() {
    let e = this.#B;
    return ((this.#B = !1), e);
  }
  serverCheckDeclined() {
    return this.#O;
  }
  setServerCheckDeclined(e) {
    this.#O = e;
  }
  noteRefusedStreakStoppedTurn() {
    this.#_ = !0;
  }
  takeRefusedStreakStoppedTurn() {
    let e = this.#_;
    return ((this.#_ = !1), e);
  }
  blockLimitStopHeld() {
    return this.#D;
  }
  setBlockLimitStopHeld(e) {
    this.#D = e;
  }
  takeNoServerCheckAnnouncement() {
    if (this.#j || this.#N === void 0) return;
    return ((this.#j = !0), this.#N);
  }
  inferenceProfileBackingModels() {
    return this.#K;
  }
  recordInferenceProfileBackingModel(e, t) {
    this.#K.set(e, t);
  }
  foundryDeploymentCapabilities() {
    return this.#V;
  }
  reset() {
    (this.#e = null),
      (this.#t = new Map()),
      (this.#n = new Map()),
      (this.#r = new Set()),
      (this.#o = new Set()),
      (this.#s = new Set()),
      (this.#i = new Map()),
      (this.#d = new Map()),
      (this.#u = new Map()),
      (this.#c = !1),
      (this.#f = !1),
      (this.#a = !1),
      (this.#g = !1),
      (this.#l = !1),
      (this.#h = !1),
      (this.#m = !1),
      (this.#p = !1),
      (this.#S = !1),
      (this.#C = !1),
      (this.#v = !1),
      (this.#y = !1),
      (this.#b = new Set()),
      (this.#R = !1),
      (this.#x = new Set()),
      (this.#w = !1),
      (this.#P = !1),
      (this.#k = !1),
      (this.#M = !1),
      (this.#T = !1),
      (this.#I = !1),
      this.#A.clear(),
      (this.#L = void 0),
      (this.#E = void 0),
      (this.#U = !1),
      (this.#q = !1),
      (this.#N = void 0),
      (this.#j = !1),
      (this.#B = !1),
      (this.#O = !1),
      (this.#_ = !1),
      (this.#D = !1),
      (this.#G = void 0),
      (this.#F = void 0),
      (this.#H = void 0),
      (this.#W = !1),
      (this.#K = new Map()),
      (this.#V = new Map());
  }
}
class Ie {
  #e = !1;
  #t = !1;
  longContext1mCreditsBlocked() {
    return this.#e;
  }
  replaceLongContext1mCreditsBlocked(e) {
    this.#e = e;
  }
  usageCreditsRequired() {
    return this.#t;
  }
  replaceUsageCreditsRequired(e) {
    this.#t = e;
  }
  reset() {
    (this.#e = !1), (this.#t = !1);
  }
}
class Ee {
  #e = !1;
  #t = !1;
  #n = ht;
  #r = ze();
  selectorGate() {
    return this.#e;
  }
  selectorGateEverOn() {
    return this.#t;
  }
  replaceSelectorGate(e) {
    (this.#e = e), (this.#t ||= e);
  }
  inheritSelectorGateEverOn() {
    this.#t = !0;
  }
  resampleSelectorGate(e) {
    let t = this.#e;
    if (((this.#e = e), (this.#t ||= e), t !== e)) this.#r.emit(e);
  }
  subscribeSelectorGateChanged(e) {
    return this.#r.subscribe(e);
  }
  replaceHostGateSubscription(e) {
    let t = this.#n;
    (this.#n = e), t();
  }
  dropHostGateSubscription() {
    this.replaceHostGateSubscription(ht);
  }
}
function ht() {}
class De {
  started = !1;
  stagingFilesRemoved = !1;
  claim() {
    if (this.started) return !1;
    return ((this.started = !0), !0);
  }
  claimStagingFilesRemoval() {
    if (this.stagingFilesRemoved) return !1;
    return ((this.stagingFilesRemoved = !0), !0);
  }
}
class He {
  clock;
  backgroundHousekeeping;
  launchOptions;
  settingsSource;
  extensionsConfig;
  modelStringsCache;
  diagnostics;
  telemetryHandles;
  credentialSlots;
  mcpProcessWiring;
  requestLatches;
  accountCreditLatches;
  proactivity;
  livesWithProcess;
  constructor(e) {
    (this.clock = e.clock),
      (this.backgroundHousekeeping = e.backgroundHousekeeping),
      (this.launchOptions = e.launchOptions),
      (this.settingsSource = e.settingsSource),
      (this.extensionsConfig = e.extensionsConfig),
      (this.modelStringsCache = e.modelStringsCache),
      (this.diagnostics = e.diagnostics),
      (this.telemetryHandles = e.telemetryHandles),
      (this.credentialSlots = e.credentialSlots),
      (this.mcpProcessWiring = e.mcpProcessWiring),
      (this.requestLatches = e.requestLatches),
      (this.accountCreditLatches = e.accountCreditLatches),
      (this.livesWithProcess = e.livesWithProcess),
      (this.proactivity = e.proactivity);
  }
}
function ft(e = !1) {
  return new He({
    clock: new fmi(),
    backgroundHousekeeping: new De(),
    launchOptions: new xe(),
    settingsSource: new we(),
    extensionsConfig: new Pe(),
    modelStringsCache: new Me(),
    diagnostics: new Te(),
    telemetryHandles: new Ae(),
    credentialSlots: new Le(),
    mcpProcessWiring: new Oe(),
    requestLatches: new Fe(),
    accountCreditLatches: new Ie(),
    proactivity: new Ee(),
    livesWithProcess: e,
  });
}
function Vt(e = aor(), t = !1) {
  return Cfi({
    host: ft(t),
    livesWithProcess: t,
    id: sor() ?? Y_e(),
    project: { originalCwd: e, projectRoot: e, cwd: e },
  });
}
var y = Vt(x1, !0);
function F() {
  return n();
}
function n() {
  return k?.()?.session ?? y;
}
function nr(e) {
  return e.of(y.host);
}
function f() {
  let e = k?.();
  return e?.session ? void 0 : e;
}
var k;
function w5d(e) {
  k = e;
}
rt((e) => nt.of(n().host).reporter?.(e));
var zt = new W(() => ({}));
JOd({
  isDiskless: () => K(),
  isDisklessProcess: () => Ed(),
  reportBuilt: (e) => zt.of(n().host).reporter?.(e),
});
function B() {
  let e = k?.();
  if (e?.session) return e.session.id;
  return e?.sessionId ?? y.id;
}
function at() {
  let e = f()?.sessionId;
  if (e) return Sr(e);
  let t = n();
  return t.identity.mainAgentId(t.id);
}
function mt() {
  let e = n();
  return (
    e.requestJournal.promptIndex() > 0 || e.sessionScratch.chromeAvailabilityStagesLogged().size > 0
  );
}
function St(e, t) {
  let { id: o } = n(),
    r = t === "clear" || t === "fork" ? t : "resume";
  At().noteSessionLeft({ type: "claude_code_session", id: o, via: r }, e);
}
function FKa(e = {}) {
  let t = n(),
    o = t.id;
  t.sessionScratch.forgetPlanSlug(o), t.identity.replaceProjectDir(null);
  let r = mt();
  t.requestJournal.replacePromptIndex(0),
    t.requestJournal.replaceLastPersonPrompt(null),
    t.requestJournal.replaceLastCancelledAPIMessageId(null),
    t.requestJournal.clearLastMainThreadRequest(),
    t.requestJournal.replaceLastMainRequestId(void 0, void 0),
    t.modelSelection.forgetRefusalFallbackOccurred(),
    t.sessionFlags.forgetPendingContextCompacted(),
    t.sessionScratch.replacePendingBranchLinks(),
    t.sessionScratch.replaceChromeAvailabilityStagesLogged(r);
  let s = kt(),
    i = e.next ?? Y_e();
  return (
    bt(i),
    St(i, "clear"),
    t.costLedger.scopeTo(i),
    t.update({ id: i, ...(e.setCurrentAsParent && { parentId: o }) }),
    vt(t, "clear", s),
    t.id
  );
}
function vt(e, t, o) {
  let r = Rt.of(e);
  if (o) r.emit(e.id, t, o);
  else r.emit(e.id, t);
}
function yt(e) {
  wt.of(e).emit(ci(e).originalCwd);
}
var Jt = 8;
function Mut() {
  return n().sessionScratch.earlierSessionIds(B());
}
function Rfi(e, t, { fromStore: o = !0 } = {}) {
  n().sessionScratch.replaceEarlierSessionIds(
    e,
    C(t.flatMap((r) => ct(r) ?? []))
      .filter((r) => r !== e)
      .slice(-Jt),
    o,
  );
}
function bt(e) {
  let t = n();
  Rfi(e, t.sessionScratch.sessionIdsHandedOnFrom(t.id));
}
function UCt() {
  let e = f();
  return e ? e.parentSessionId : n().parentId;
}
function IE(e, t, o = null, r) {
  let s = n(),
    i = r ? P(s.project, xt(r)) : r,
    a,
    l = s.parentId;
  if (s.id !== e) {
    if (
      (St(e, t),
      s.sessionScratch.forgetPlanSlug(s.id),
      s.requestJournal.replaceLastCancelledAPIMessageId(null),
      s.requestJournal.replaceLastPersonPrompt(null),
      s.requestJournal.clearLastMainThreadRequest(e),
      t !== "fork")
    )
      s.requestJournal.replaceLastMainRequestId(void 0, void 0);
    if (t === "fork") bt(e);
    s.modelSelection.forgetRefusalFallbackOccurred(),
      s.sessionFlags.forgetPendingContextCompacted(),
      s.sessionScratch.replacePendingBranchLinks(),
      s.sessionScratch.replaceChromeAvailabilityStagesLogged(mt()),
      (a = kt()),
      (l = void 0);
  }
  if (
    (s.identity.replaceProjectDir(o),
    s.update({ id: e, parentId: l, ...(i !== void 0 && { project: i }) }),
    vt(s, t, a),
    r?.originalCwd !== void 0)
  )
    yt(s);
}
function kt() {
  let e = n(),
    t = e.modelSelection.refusalFallbackModelLatch();
  if (
    (e.modelSelection.unlatchRefusalFallbackModel("session_transition"),
    !t || e.modelSelection.mainLoopModelOverride() !== t.fallbackModel)
  )
    return;
  return (
    e.modelSelection.overrideMainLoopModel(t.previousOverride),
    {
      appStateModel: t.previousAppStateModel,
      forSessionValue: t.previousModelForSession,
      overrideValue: t.previousOverride,
      restoredToExplicitOverride: t.previousOverride !== void 0,
      fallbackModel: t.fallbackModel,
    }
  );
}
var Rt = new Ue(() => ze());
function Pm(e) {
  return Rt.of(n()).subscribe(e);
}
function xfi() {
  return n().sessionScratch.humanAttachmentDigests();
}
function $Ka() {
  return n().sessionScratch.inboundAttachmentFiles();
}
function BCt() {
  return n().sessionScratch.filesPlacedByName();
}
function Bis() {
  return n().sessionScratch.filesPlacedByNameRead();
}
function Pfi(e) {
  n().sessionScratch.setFilesPlacedByNameRead(e);
}
function Mfe() {
  return n().sessionScratch.inboundAttachmentDownloads();
}
function xGt() {
  return n().sessionScratch.arrivingInboundFiles();
}
function Dfe() {
  let e = f();
  return e ? e.sessionProjectDir : n().identity.projectDir();
}
function ke() {
  return f()?.originalCwd ?? ci(n()).originalCwd;
}
function lr() {
  if (f()?.originalCwd === void 0 && n().project === null) return null;
  return ke();
}
function Zae() {
  return zUe();
}
function KD() {
  return ke() === Kt();
}
function Pr() {
  return f()?.projectRoot ?? ci(n()).projectRoot;
}
function cd() {
  if (f()?.projectRoot === void 0 && n().project === null) return null;
  return Pr();
}
function xt(e) {
  return e;
}
function xtr(e) {
  let t = n();
  if ((t.update({ project: xt(e) }), e.originalCwd !== void 0)) yt(t);
}
function b1(e) {
  xtr({ originalCwd: e });
}
var wt = new Ue(() => ze());
function UKa(e) {
  return wt.of(n()).subscribe(e);
}
function Dut(e) {
  xtr({ projectRoot: e });
}
function kO() {
  return ci(n()).cwd;
}
function Lut(e) {
  xtr({ cwd: e });
}
function Ptr() {
  n().costLedger.restartClock();
}
function OJe() {
  return n().costLedger.sessionStartTime();
}
function Otr() {
  return n().host.mcpProcessWiring.directConnectServerUrl();
}
function dqe() {
  return n().host.mcpProcessWiring.connectNonBlocking();
}
function BKa(e) {
  n().host.mcpProcessWiring.replaceConnectNonBlocking(e);
}
function jKa() {
  return n().sessionFlags.teardownUnwindRequested();
}
function Ofi(e) {
  n().sessionFlags.replaceTeardownUnwindRequested(e);
}
function WKa() {
  return n().sessionFlags.backgroundAutoModeSetupInFlight();
}
function Ifi(e) {
  n().sessionFlags.replaceBackgroundAutoModeSetupInFlight(e);
}
function GKa() {
  return n().sessionFlags.deferredToolStubGateLatch();
}
function zKa(e) {
  n().sessionFlags.replaceDeferredToolStubGateLatch(e);
}
function KKa() {
  return n().sessionFlags.verifySkillRolloutGateLatch();
}
function VKa(e) {
  n().sessionFlags.replaceVerifySkillRolloutGateLatch(e);
}
function qKa() {
  return n().sessionFlags.commitSkillRolloutGateLatch();
}
function YKa(e) {
  n().sessionFlags.replaceCommitSkillRolloutGateLatch(e);
}
function XKa() {
  return n().sessionFlags.memoryToolsShapeLatch();
}
function jis(e) {
  n().sessionFlags.replaceMemoryToolsShapeLatch(e);
}
function Itr(e, t) {
  let o = n();
  o.sessionFlags.armPendingContextCompacted(
    e,
    o.requestJournal.lastMainRequestId() === t
      ? (o.requestJournal.lastMainResponse() ?? o.sessionFlags.responseBeforeCompaction())
      : void 0,
  );
}
function JKa() {
  return n().sessionFlags.consumePendingContextCompacted();
}
function QKa() {
  return n().sessionFlags.responseBeforeCompaction();
}
function Mfi() {
  n().sessionFlags.forgetResponseBeforeCompaction();
}
function ZKa() {
  n().sessionFlags.forgetPendingContextCompacted();
}
function ME() {
  return n().host.mcpProcessWiring.strictConfig();
}
function Mtr(e) {
  n().host.mcpProcessWiring.replaceStrictConfig(e);
}
function Dtr() {
  return n().host.launchOptions.cliSessionConfigCarried();
}
function Ltr(e) {
  n().host.launchOptions.replaceCliSessionConfigCarried(e);
}
function qW() {
  return n().host.launchOptions.forkRestrictedLaunchConfig();
}
function eVa(e) {
  n().host.launchOptions.replaceForkRestrictedLaunchConfig(e);
}
function Lfe() {
  return n().host.launchOptions.forkReplayLaunchConfig();
}
function tVa(e) {
  n().host.launchOptions.replaceForkReplayLaunchConfig(e);
}
function Htr() {
  return n().mcpSessionWiring.approvedServers();
}
function Wis(e, t) {
  n().mcpSessionWiring.approveServers(e, t);
}
function nVa() {
  return n().mcpSessionWiring.mainToolsAndModel;
}
function Ntr(e) {
  n().mcpSessionWiring.mainToolsAndModel = e;
}
function oVa(e, t) {
  n().costLedger.recordApiDuration(e, t);
}
function rVa(e, t, o) {
  n().costLedger.recordCost(e, t, o);
}
function sVa(e) {
  n().costLedger.recordSpentTokens(e);
}
function Pk() {
  return n().costLedger.totalCostUSD();
}
function iVa(e) {
  n().costLedger.recordSideQueryCost(e);
}
function aVa() {
  return n().costLedger.sideQueryCostUSD();
}
function lVa(e) {
  n().costLedger.recordModelCallCost(e);
}
function Dfi() {
  return n().costLedger.modelCallCostUSD();
}
function Lfi(e) {
  return n().costLedger.agentSpend(e);
}
function dVa(e, t) {
  n().costLedger.replaceAgentSpend(e, t);
}
function r8() {
  return n().costLedger.totalAPIDuration();
}
function IJe() {
  return n().costLedger.totalDuration();
}
function Hfi() {
  return n().costLedger.totalAPIDurationWithoutRetries();
}
function Nfi() {
  return n().costLedger.totalToolDuration();
}
function Ffi(e) {
  n().costLedger.recordToolDuration(e);
}
function k$n() {
  return n().host.telemetryHandles.statsStore();
}
function cVa(e) {
  n().host.telemetryHandles.replaceStatsStore(e);
}
function Hfe(e) {
  n().userPresence.recordInteraction(e);
}
function Nfe() {
  n().userPresence.flushIfDirty();
}
function s8(e) {
  return n().userPresence.interactionFired.subscribe(e);
}
function Ftr() {
  n().userPresence.resetBaseline();
}
function qz(e) {
  if (e === "remote" || !VJe()) n().userPresence.isRemoteDriven = e === "remote";
}
function Gis() {
  return n().userPresence.isRemoteDriven;
}
function uVa(e, t) {
  n().costLedger.recordLinesChanged(e, t);
}
function cqe() {
  return n().costLedger.totalLinesAdded();
}
function uqe() {
  return n().costLedger.totalLinesRemoved();
}
function PGt() {
  return n().costLedger.totalInputTokens();
}
function sv() {
  return n().costLedger.totalOutputTokens();
}
function hmo() {
  return n().costLedger.totalCacheReadInputTokens();
}
function OGt() {
  return n().costLedger.totalCacheCreationInputTokens();
}
function fVa() {
  return n().costLedger.totalWebSearchRequests();
}
function $fi() {
  n().costLedger.markUnknownModelCost();
}
function $tr() {
  return n().costLedger.hasUnknownModelCost();
}
function Ufi() {
  n().costLedger.recordSafetyStop();
}
function Ffe() {
  return n().costLedger.safetyStops();
}
function iee() {
  return n().requestJournal.lastMainRequestId();
}
function pVa(e, t) {
  n().requestJournal.replaceLastMainRequestId(e, t);
}
function zis() {
  n().requestJournal.replaceLastMainRequestId(void 0, void 0);
}
function xln() {
  zis(), Mfi();
}
function mMe() {
  return n().requestJournal.mainChainReleaseCount();
}
function aee() {
  return n().requestJournal.lastMainThreadCacheTtlMs();
}
function bU() {
  return n().requestJournal.lastMainThreadRequestAt();
}
function LTe() {
  return n().requestJournal.lastLiveMainThreadRequestAt();
}
function mVa(e) {
  n().requestJournal.replaceLastMainThreadCacheTtlMs(e);
}
function Kis(e) {
  n().requestJournal.adjustLastMainThreadCacheTtlMs(e);
}
function hVa(e) {
  n().requestJournal.recordLastMainThreadCacheRenewal(e);
}
function v$n() {
  return n().requestJournal.lastMainThreadCacheRenewedAt();
}
function RUe() {
  return n().requestJournal.lastMainThreadContextTokens();
}
function jCt(e) {
  n().requestJournal.replaceLastMainThreadContextTokens(e);
}
function gVa(e) {
  let t = n();
  if (e.sessionId !== void 0 && e.sessionId === t.id) t.requestJournal.applyResumeSeed(e);
  else t.requestJournal.stageResumeSeed(e);
}
function $6() {
  return n().requestJournal.lastApiCompletionTimestamp();
}
function Vis(e) {
  n().requestJournal.replaceLastApiCompletionTimestamp(e);
}
function gmo(e, { keepsCachedPrefix: t = !1 } = {}) {
  let o = n().requestJournal;
  if ((o.replacePendingPostCompaction(!0), o.replaceLastMainThreadContextTokens(e), !t))
    o.replaceLastMainThreadRequest(null, null);
}
function yVa() {
  let e = n(),
    t = e.requestJournal.pendingPostCompaction();
  return (e.requestJournal.replacePendingPostCompaction(!1), t);
}
function yy() {
  return n().userPresence.lastInteractionTime();
}
function WCt() {
  return n().userPresence.lastSubmitTime();
}
function Pln() {
  n().userPresence.recordSubmit();
}
var IGt = 60000;
function _Va(e) {
  n().userPresence.updateTerminalFocus(e);
}
function fqe() {
  return n().userPresence.terminalFocus();
}
function Utr(e) {
  return n().userPresence.terminalFocusFired.subscribe(e);
}
function SVa() {
  let e = fqe();
  if (e !== void 0) return e;
  return Date.now() - yy() < IGt;
}
function Bfi() {
  n().userPresence.markScrollActivity();
}
function Oln() {
  return n().userPresence.scrollDraining();
}
async function Btr() {
  return n().userPresence.waitForScrollIdle();
}
function YW() {
  return n().costLedger.modelUsage();
}
function wVa(e) {
  return n().costLedger.usageForModel(e);
}
function bVa() {
  n().costLedger.trackUsageSinceLastResult();
}
function kVa() {
  return n().costLedger.usageSinceLastResult();
}
function vVa() {
  return n().costLedger.takeUsageSinceLastResult();
}
function Gp() {
  return n().modelSelection.mainLoopModelOverride();
}
function LV() {
  return n().modelSelection.initialMainLoopModel();
}
function I_(e) {
  n().modelSelection.overrideMainLoopModel(e);
}
function GCt() {
  return n().modelSelection.mainLoopEffortState();
}
function jtr(e) {
  n().modelSelection.replaceMainLoopEffortState(e);
}
function EVa(e) {
  n().modelSelection.markRefusalFallbackOccurred(e);
}
function $fe() {
  return n().modelSelection.refusalFallbackOccurred();
}
function Wtr(e) {
  n().modelSelection.armRefusalFallbackHeader(e);
}
function MGt() {
  return n().modelSelection.refusalFallbackHeaderArmed();
}
function TVa() {
  n().modelSelection.armSilentLaneFromServer();
}
function jfi() {
  return n().modelSelection.silentLaneServerArmed();
}
function AVa() {
  return n().modelSelection.refusalFallbackLatchOriginRequestId();
}
function Gtr(e) {
  let t = n(),
    o = t.modelSelection.refusalFallbackModelLatch();
  if (o && t.modelSelection.mainLoopModelOverride() === o.fallbackModel) {
    t.modelSelection.replaceRefusalFallbackModelLatch({
      ...o,
      fallbackModel: e.fallbackModel,
      carriedEffort: e.carriedEffort ?? o.carriedEffort,
    });
    return;
  }
  t.modelSelection.replaceRefusalFallbackModelLatch(e);
}
function hMe() {
  n().modelSelection.unlatchRefusalFallbackModel("model_pick");
}
function ele() {
  return n().modelSelection.refusalFallbackModelLatch();
}
function ztr(e) {
  let { modelSelection: t } = n(),
    o = t.refusalFallbackModelLatch();
  if (o !== void 0) t.replaceRefusalFallbackModelLatch({ ...o, carriedEffort: void 0 }, e);
}
function CVa() {
  return n().modelSelection.takeCarriedEffortEnd();
}
function RVa(e) {
  let t = n(),
    o = t.modelSelection.refusalFallbackModelLatch();
  if (o) t.modelSelection.replaceRefusalFallbackModelLatch({ ...o, previousOverride: e });
}
function xVa() {
  n().modelSelection.forgetRefusalFallbackOccurred();
}
function PVa(e) {
  n().surfaceCapabilities.markSdkDialogHostActive(e);
}
function kU() {
  return n().surfaceCapabilities.sdkDialogHostActive();
}
function Wfi(e, t) {
  n().surfaceCapabilities.declareDialogKinds(e, t);
}
function G_e() {
  return n().surfaceCapabilities.sdkSupportedDialogKinds();
}
function OVa() {
  let e = n();
  if (e.surfaceCapabilities.sdkSupportedDialogKinds() === void 0) return "none";
  return e.surfaceCapabilities.sdkSupportedDialogKindsSource() ?? "none";
}
function IVa(e) {
  n().surfaceCapabilities.declarePerTaskStopAffordance(e);
}
function E$n() {
  return n().surfaceCapabilities.sdkPerTaskStopAffordance() === !0;
}
function MVa(e) {
  n().surfaceCapabilities.declareRapidFollowupPreempt(e);
}
function DVa() {
  return n().surfaceCapabilities.sdkRapidFollowupPreempt() === !0;
}
function LVa(e) {
  n().surfaceCapabilities.declareForwardNestedSubagentToolCalls(e);
}
function qis(e) {
  n().surfaceCapabilities.declareHostRendersChromeSetupOffer(e);
}
function T$n() {
  return n().surfaceCapabilities.hostRendersChromeSetupOffer() === !0;
}
function HV() {
  return n().host.launchOptions.replConfigArgv();
}
function MJe(e) {
  n().host.launchOptions.replaceReplConfigArgv(e);
}
function ymo(e) {
  n().modelSelection.replaceInitialMainLoopModel(e);
}
function Gfi() {
  return n().modelSelection.availabilityFallbackChain();
}
function HVa(e) {
  n().modelSelection.replaceAvailabilityFallbackChain(e);
}
function xUe() {
  return n().modelSelection.initialModelSettingLayer();
}
function zfi(e) {
  n().modelSelection.replaceInitialModelSettingLayer(e);
}
function Yis() {
  return n().modelSelection.initialModelRequest();
}
function _mo(e) {
  n().modelSelection.replaceInitialModelRequest(e);
}
function NVa() {
  return n().modelSelection.resolvedOrgDefault();
}
function DJe(e) {
  n().modelSelection.replaceResolvedOrgDefault(e);
}
function FVa() {
  return n().modelSelection.initialEnvDefaultModel();
}
function $Va(e) {
  n().modelSelection.replaceInitialEnvDefaultModel(e);
}
function ny() {
  return f()?.sdkBetas ?? n().surfaceCapabilities.sdkBetas();
}
function UVa(e) {
  n().surfaceCapabilities.replaceSdkBetas(e);
}
function LJe() {
  return n().host.accountCreditLatches.longContext1mCreditsBlocked();
}
function BVa(e) {
  n().host.accountCreditLatches.replaceLongContext1mCreditsBlocked(e);
}
function Xis() {
  return n().host.accountCreditLatches.usageCreditsRequired();
}
function Iln(e) {
  n().host.accountCreditLatches.replaceUsageCreditsRequired(e);
}
function Kfi(e) {
  return n().usageCreditsOnlyModelConsentSlots.consentSessionFallback(e);
}
function Vfi(e, t) {
  n().usageCreditsOnlyModelConsentSlots.replaceConsentSessionFallback(e, t);
}
function jVa(e) {
  return n().usageCreditsOnlyModelConsentSlots.sessionConsentKey(e);
}
function qfi(e, t) {
  n().usageCreditsOnlyModelConsentSlots.replaceSessionConsentKey(e, t);
}
function HTe() {
  return n().host.credentialSlots.sdkOAuthTokenRefreshCallback();
}
function Smo(e) {
  n().host.credentialSlots.replaceSdkOAuthTokenRefreshCallback(e);
}
function HJe() {
  return n().host.credentialSlots.hostAuthTokenRefreshCallback();
}
function Ktr(e) {
  n().host.credentialSlots.replaceHostAuthTokenRefreshCallback(e);
}
function WVa(e) {
  y.costLedger.registerSaver(e);
}
function GVa(e) {
  n().costLedger.runSaver(e, y.costLedger);
}
function zVa(e) {
  y.costLedger.registerTranscriptRecorder(e);
}
function KVa(e, t) {
  n().costLedger.runTranscriptRecorder(e, t, y.costLedger);
}
function VVa() {
  let e = n();
  return e.costLedger.belongsTo(e.id);
}
function wmo() {
  let e = n();
  e.costLedger.claim(e.id);
}
function qVa() {
  let e = n();
  e.costLedger.scopeTo(e.id);
}
function Mln() {
  let e = n();
  e.costLedger.reset(e.id), e.requestJournal.replacePromptId(null);
}
function YVa(e) {
  let t = n();
  t.costLedger.restore(e, t.id);
}
function zr() {
  return n().host.launchOptions.projectConfigRoot() ?? zCt();
}
function zCt() {
  let e = pqe();
  return e === lr() ? null : e;
}
function pqe() {
  if (n().host.launchOptions.projectConfigRoot() !== null || !NCt.value) return null;
  return Ttr.value ?? null;
}
function PUe(e) {
  let t = pqe();
  return t !== null && e.readFrom === t ? t : void 0;
}
function DGt(e) {
  return PUe(e) ?? (e.declaredIn !== void 0 && OUe() ? e.declaredIn : zr());
}
function OUe() {
  return zCt() !== null;
}
function Vtr() {
  return NCt.value && n().host.launchOptions.projectConfigRoot() === null
    ? His.value?.localSettingsStoreRoot
    : void 0;
}
function XVa() {
  return NCt.value && n().host.launchOptions.projectConfigRoot() === null
    ? His.value?.projectIdentityRoot
    : void 0;
}
function JVa(e) {
  n().host.launchOptions.replaceProjectConfigRoot(e);
}
function bmo() {
  return n().host.modelStringsCache.modelStrings();
}
function Jis(e) {
  n().host.modelStringsCache.replaceModelStrings(e);
}
function qtr() {
  n().host.modelStringsCache.invalidate();
}
function QVa(e) {
  n().host.modelStringsCache.recordAdmin3PSteeringSnapshot(e);
}
function ZVa() {
  return n().host.modelStringsCache.admin3PSteeringSnapshot();
}
function eqa(e) {
  n().host.modelStringsCache.recordProbeRefutedDocumentDefault(e);
}
function tqa() {
  return n().host.modelStringsCache.probeRefutedDocumentDefaults();
}
function Hut() {
  return n().host.telemetryHandles.loggerProvider();
}
function Yfi(e) {
  n().host.telemetryHandles.replaceLoggerProvider(e);
}
function KCt() {
  return n().host.telemetryHandles.eventLogger();
}
function Xfi() {
  return n().host.telemetryHandles.eventLoggerOwner();
}
function Jfi(e, t = "org", o = !1) {
  n().host.telemetryHandles.attachEventLogger(e, t, o);
}
function nqa(e) {
  return n().host.telemetryHandles.bufferPendingEvent(e);
}
function Qfi(e) {
  n().host.telemetryHandles.closeWindow(e);
}
function Ytr() {
  return n().host.telemetryHandles.windowCloseCause();
}
function IUe() {
  return n().host.telemetryHandles.isWindowOpen();
}
function kmo() {
  return n().host.telemetryHandles.hostOtel();
}
function NJe() {
  return n().host.telemetryHandles.tracerProvider();
}
function Zfi(e) {
  n().host.telemetryHandles.replaceTracerProvider(e);
}
function Qis() {
  return n().host.requestLatches.foundryDeploymentCapabilities();
}
function oqa() {
  return n().host.telemetryHandles.cachedTelemetryResource();
}
function rqa(e) {
  n().host.telemetryHandles.replaceCachedTelemetryResource(e);
}
function Zis(e, t) {
  return n().host.telemetryHandles.cachedOtlpHttpAgentFactory(e, t);
}
function sqa(e, t, o) {
  n().host.telemetryHandles.replaceCachedOtlpHttpAgentFactory(e, t, o);
}
function ye() {
  return !n().host.launchOptions.isInteractive();
}
function NTe() {
  return n().host.launchOptions.spareClaimState();
}
function nS() {
  return n().host.launchOptions.spareClaimState() === "parked";
}
function fP() {
  let e = n().host.launchOptions.spareClaimState();
  return e === "parked" || e === "failed";
}
function uC() {
  let e = n().host.launchOptions,
    t = e.spareClaimState();
  return t === "parked" || t === "failed" || (t === "claiming" && !e.spareRelocated());
}
function VCt() {
  return fP() ? null : zr();
}
function iqa() {
  return n().host.launchOptions.leavesStartingFolderAlone();
}
function aqa() {
  n().host.launchOptions.markLeavesStartingFolderAlone();
}
function Xtr() {
  return n().host.launchOptions.runsSubcommand();
}
function lqa() {
  n().host.launchOptions.markRunsSubcommand();
}
function Jtr() {
  let e = n().host.launchOptions,
    t = e.spareClaimState() === "parked";
  if ((e.replaceSpareClaimState("parked"), e.replaceSpareParkedAtMs(Date.now()), !t))
    e.replaceSpareClaim(Promise.withResolvers());
}
function dqa() {
  let e = n().host.launchOptions,
    t = e.spareParkedAtMs();
  return (
    e.replaceSpareClaimState("claiming"),
    e.replaceSpareRelocated(!1),
    t === void 0 ? void 0 : Date.now() - t
  );
}
function cqa() {
  n().host.launchOptions.replaceSpareRelocated(!0);
}
function Qtr(e) {
  n().host.launchOptions.replaceSpareHeldSettingsAgent(e);
}
function uqa() {
  return n().host.launchOptions.spareHeldSettingsAgent();
}
function fqa(e) {
  n().host.launchOptions.addSpareHeldPluginId(e);
}
function pqa() {
  return n().host.launchOptions.spareHeldPluginIds();
}
function mqa() {
  n().host.launchOptions.replaceSpareHeldRequiredPlugin(!0);
}
function hqa() {
  return n().host.launchOptions.spareHeldRequiredPlugin();
}
function gqa(e) {
  let t = n().host.launchOptions;
  t.replaceSpareClaimState("claimed"), t.spareClaim()?.resolve(e);
}
function yqa() {
  let e = n().host.launchOptions;
  e.replaceSpareClaimState("failed"), e.spareClaim()?.resolve(void 0);
}
function Dln() {
  return n().host.launchOptions.spareClaim()?.promise ?? Promise.resolve(void 0);
}
function epi() {
  return n().host.launchOptions.spareHeldMcpServers();
}
function _qa(e) {
  n().host.launchOptions.replaceSpareHeldMcpServers(e);
}
function lee() {
  let e = n().host.launchOptions.spareClaimState();
  return e === "parked" || e === "claiming" || e === "failed";
}
function Cl() {
  return n().host.launchOptions.isInteractive();
}
function MUe() {
  return n().host.launchOptions.isInteractivityDecided();
}
function Sqa() {
  return n().host.launchOptions.isNoDialogLaunch();
}
function b5d() {
  n().host.launchOptions.markNoDialogLaunch();
}
function Lln() {
  return n().host.launchOptions.classicHooksLeaveOut();
}
function Ztr(e) {
  n().host.launchOptions.leaveOutOfClassicHooks(e);
}
function LGt(e) {
  let t = n(),
    o = t.host.launchOptions.isInteractive() !== e;
  if ((t.host.launchOptions.replaceIsInteractive(e), o)) Lis.of(t.host).invalidateAll();
}
function gR() {
  return n().host.launchOptions.printOutputFormat();
}
function wqa(e) {
  n().host.launchOptions.replacePrintOutputFormat(e);
}
function Hln() {
  return n().host.launchOptions.thinkingDisplayExplicit();
}
function Nln(e) {
  n().host.launchOptions.replaceThinkingDisplayExplicit(e);
}
function Fy() {
  return n().host.launchOptions.permissionPromptToolName();
}
function bqa(e) {
  n().host.launchOptions.replacePermissionPromptToolName(e);
}
function Af() {
  return n().surfaceCapabilities.attachedClientCapabilities();
}
function kqa(e) {
  n().surfaceCapabilities.replaceAttachedClientCapabilities(e);
}
function pP(e) {
  return n().surfaceCapabilities.attachedClientCapabilitiesChanged.subscribe(e);
}
function qCt() {
  return n().surfaceCapabilities.rvSupervisorLinkLive();
}
function enr(e) {
  n().surfaceCapabilities.replaceRvSupervisorLinkLive(e);
}
function tnr(e) {
  return n().surfaceCapabilities.rvSupervisorLinkChanged.subscribe(e);
}
function vqa() {
  return n().surfaceCapabilities.programStatusViewers();
}
function Eqa(e) {
  n().surfaceCapabilities.replaceProgramStatusViewers(e);
}
function Tqa(e) {
  return n().surfaceCapabilities.programStatusViewersChanged.subscribe(e);
}
function A$n() {
  return n().host.launchOptions.hasStreamingInput();
}
function Aqa(e) {
  n().host.launchOptions.replaceHasStreamingInput(e);
}
function nnr({ hasStreamingInput: e, sdkUrl: t }) {
  return !e && !t;
}
function Qt(e) {
  if (e.entrypoint === "terminal") return e.ownEventsRequested ? "terminal" : "none";
  if (e.ownEventsOnly) return "evals";
  if (e.hasStreamingInput || e.sdkUrl) return "host";
  if (e.ownEventsRequested) return "evals";
  return "none";
}
function onr(e) {
  n().host.launchOptions.replaceSingleShotPrintSession(e);
}
function wF() {
  return n().host.launchOptions.singleShotPrintSession();
}
function Cqa() {
  n().host.launchOptions.markPrintInputClosed();
}
function gX() {
  return n().host.launchOptions.printInputClosed();
}
function rnr() {
  return n().host.launchOptions.clientType();
}
function Rqa(e) {
  n().host.launchOptions.replaceClientType(e);
}
function FJe() {
  return n().host.launchOptions.sdkAgentProgressSummariesEnabled();
}
function snr(e) {
  n().host.launchOptions.replaceSdkAgentProgressSummariesEnabled(e);
}
function inr() {
  return n().host.launchOptions.rendererMode();
}
function xqa(e) {
  n().host.launchOptions.replaceRendererMode(e);
}
function C$n() {
  return n().host.launchOptions.strictToolResultPairing();
}
function oS() {
  return n().host.launchOptions.restrictedSession();
}
function anr(e) {
  n().host.launchOptions.replaceRestrictedSession(e);
}
function Fln() {
  return !1;
}
function lnr() {
  return n().host.launchOptions.workspaceRestrictionState()?.restriction ?? null;
}
function mP() {
  return lnr() !== null;
}
function $t(e) {
  for (let [t, o] of n().host.launchOptions.restrictedWorkspaceRoots())
    if (e === t || e.startsWith(t.endsWith(gt) ? t : t + gt)) return o;
  return null;
}
function tpi(e) {
  return $t(e) !== null;
}
function Pqa(e) {
  if (lnr()?.gateKeys.includes(e)) return !0;
  for (let t of n().host.launchOptions.restrictedWorkspaceRoots().values())
    if (t.gateKeys.includes(e)) return !0;
  return !1;
}
function Oqa() {
  return n().sessionFlags.accountMemoryLaunchMode();
}
function k1() {
  return n().sessionFlags.memoryToggledOff();
}
function DUe(e) {
  let t = n();
  if (t.sessionFlags.memoryToggledOff() === e) return;
  t.sessionFlags.replaceMemoryToggledOff(e), Pt.of(t).emit(e);
}
var Pt = new Ue(() => ze());
function dnr(e, t = n()) {
  return Pt.of(t).subscribe(e);
}
function LUe() {
  return n().sessionFlags.autoMemoryOffThisSession();
}
function $ln(e) {
  let t = n();
  if (t.sessionFlags.autoMemoryOffThisSession() === e) return;
  if (
    (t.sessionFlags.replaceAutoMemoryOffThisSession(e),
    t.sessionFlags.accountMemorySessionMode() !== "off")
  )
    t.sessionFlags.replaceMemoryPausedByCommand(!1);
  Mt.of(t).emit(e);
}
var Mt = new Ue(() => ze());
function cnr(e, t = n()) {
  return Mt.of(t).subscribe(e);
}
function npi() {
  return n().sessionFlags.restoredMemoryPause();
}
function vmo(e) {
  n().sessionFlags.replaceRestoredMemoryPause(e);
}
function Iqa() {
  return n().sessionFlags.restoredAutoMemoryOff();
}
function Uln(e) {
  n().sessionFlags.replaceRestoredAutoMemoryOff(e);
}
function Mqa(e) {
  if (e === !1)
    throw Error(
      "setWizardOperatorToolsEnabled(false) is test-only: the wizard latch is one-way in production",
    );
  n().host.launchOptions.replaceWizardOperatorToolsEnabled(e);
}
function Dqa() {
  return n().host.launchOptions.wizardOperatorToolsEnabled();
}
function k5d(e) {
  if (e === !1)
    throw Error(
      "setRunnerDeclaredNestedRepositoryDiff(false) is test-only: the runner's declaration is one-way in production",
    );
  n().host.launchOptions.replaceRunnerDeclaredNestedRepositoryDiff(e);
}
function Lqa() {
  return n().host.launchOptions.runnerDeclaredNestedRepositoryDiff();
}
function v5d(e) {
  if (e === !1)
    throw Error(
      "setRunnerDeclaredNoRepositoryCheckedOut(false) is test-only: the runner's declaration is one-way in production",
    );
  n().host.launchOptions.replaceRunnerDeclaredNoRepositoryCheckedOut(e);
}
function Hqa() {
  return n().host.launchOptions.runnerDeclaredNoRepositoryCheckedOut();
}
function E5d(e) {
  if (e === !1)
    throw Error(
      "setRunnerDeclaredFreshMachinePerSession(false) is test-only: the runner's declaration is one-way in production",
    );
  n().host.launchOptions.replaceRunnerDeclaredFreshMachinePerSession(e);
}
function T5d(e) {
  if (e === !1)
    throw Error(
      "setRunnerDeclaredBuiltInGh(false) is test-only: the runner's declaration is one-way in production",
    );
  n().host.launchOptions.replaceRunnerDeclaredBuiltInGh(e);
}
function opi() {
  return n().host.launchOptions.runnerDeclaredBuiltInGh();
}
function R$n() {
  return n().host.launchOptions.pollEventIngress();
}
function Nqa() {
  return R$n() !== "none";
}
function Yt(e) {
  n().host.launchOptions.markPollEventIngress(e);
}
function rpi() {
  return n().host.launchOptions.ownEventDeliveryRequested();
}
function Xt() {
  n().host.launchOptions.markOwnEventDeliveryRequested();
}
function eas(e) {
  n().host.launchOptions.replaceOwnEventDeliveryHeld(e);
}
function tas(e) {
  let t = Qt(e);
  if (t !== "none" && !(t === "host" && R$n() === "evals")) Yt(t);
  if (e.ownEventsRequested) Xt();
}
function tle() {
  return n().host.launchOptions.userMsgOptIn();
}
function YCt(e) {
  n().host.launchOptions.replaceUserMsgOptIn(e);
}
function Fqa() {
  return n().host.launchOptions.searchToolsOptIn();
}
function $qa(e) {
  n().host.launchOptions.replaceSearchToolsOptIn(e);
}
function Uqa() {
  return n().host.launchOptions.todoToolsOptIn();
}
function Bqa(e) {
  n().host.launchOptions.replaceTodoToolsOptIn(e);
}
function jqa() {
  return n().host.launchOptions.toolsOmittedByLaunchList();
}
function Wqa(e) {
  n().host.launchOptions.replaceToolsOmittedByLaunchList(new Set(e));
}
function Gqa() {
  return n().host.launchOptions.sessionStartType();
}
function unr(e) {
  n().host.launchOptions.replaceSessionStartType(e);
}
function Emo() {
  return n().host.launchOptions.questionPreviewFormat();
}
function spi(e) {
  n().host.launchOptions.replaceQuestionPreviewFormat(e);
}
function Nut() {
  return n().host.launchOptions.extendedQuestionsEnabled();
}
function zqa(e) {
  n().host.launchOptions.replaceExtendedQuestionsEnabled(e);
}
function Kqa() {
  return n().host.launchOptions.questionOptionDescriptionsOptional();
}
function Vqa(e) {
  n().host.launchOptions.replaceQuestionOptionDescriptionsOptional(e);
}
function ipi() {
  return n().sessionScratch.agentColorMap();
}
function BH() {
  return n().host.settingsSource.flagSettingsPath();
}
function qqa(e) {
  n().host.settingsSource.replaceFlagSettingsPath(e);
}
function mqe() {
  return n().host.settingsSource.flagAgentsFilePaths();
}
function Yqa(e) {
  n().host.settingsSource.replaceFlagAgentsFilePaths(e);
}
function hqe() {
  return n().host.settingsSource.flagMcpConfigFilePaths();
}
function Xqa(e) {
  n().host.settingsSource.replaceFlagMcpConfigFilePaths(e);
}
function vT() {
  return n().host.settingsSource.flagSettingsExpectedContent();
}
function Jqa(e) {
  n().host.settingsSource.replaceFlagSettingsExpectedContent(e);
}
function U6() {
  return n().host.settingsSource.flagSettingsFilePinnedContent();
}
function Qqa(e) {
  n().host.settingsSource.replaceFlagSettingsFilePinnedContent(e);
}
function _u() {
  return n().host.settingsSource.flagSettingsInline();
}
function ET(e) {
  n().host.settingsSource.replaceFlagSettingsInline(e);
}
function yX() {
  return n().host.settingsSource.parentManagedSettings();
}
function Zqa(e, t = null, o = !1) {
  n().host.settingsSource.replaceParentManagedSettings(e, t, o);
}
function e4a() {
  return n().host.settingsSource.hostPolicyVerdict();
}
function i8() {
  return n().host.settingsSource.parentManagedSettingsInvalid();
}
function api(e) {
  n().host.settingsSource.replaceParentManagedSettingsInvalid(e);
}
function fnr() {
  return n().host.settingsSource.parentOrganizationSettings();
}
function HGt() {
  let e = k?.();
  return e ? e.secrets.sessionIngressToken : n().host.credentialSlots.sessionIngressToken();
}
function $Je(e) {
  let t = k?.();
  if (t) t.secrets.sessionIngressToken = e;
  else n().host.credentialSlots.replaceSessionIngressToken(e);
}
function dee() {
  return n().host.credentialSlots.oauthTokenFromFd();
}
function NV(e) {
  n().host.credentialSlots.replaceOauthTokenFromFd(e);
}
function AM() {
  return n().host.credentialSlots.oauthTokenFromBackgroundSnapshot();
}
function Tmo(e) {
  n().host.credentialSlots.replaceOauthTokenFromBackgroundSnapshot(e);
}
function pnr() {
  return n().host.credentialSlots.loginStashedInTokenSlot();
}
function mnr(e) {
  n().host.credentialSlots.replaceLoginStashedInTokenSlot(e);
}
function hnr() {
  return n().host.credentialSlots.oauthOrgFromBackgroundSnapshot();
}
function lpi(e) {
  n().host.credentialSlots.replaceOauthOrgFromBackgroundSnapshot(e);
}
function t4a() {
  return n().host.credentialSlots.oauthScopesFromFd();
}
function Amo(e) {
  n().host.credentialSlots.replaceOauthScopesFromFd(e);
}
function x$n() {
  return n().host.credentialSlots.apiKeyFromFd();
}
function dpi(e) {
  n().host.credentialSlots.replaceApiKeyFromFd(e);
}
function gnr(e) {
  return n().host.credentialSlots.descriptorAnnouncementConsumed(e);
}
function UJe(e) {
  n().host.credentialSlots.markDescriptorAnnouncementConsumed(e);
}
function Cmo(e) {
  return n().host.credentialSlots.credentialRoad(e);
}
function BJe(e, t, o) {
  n().host.credentialSlots.noteCredentialRoad(e, t, o);
}
function cpi() {
  return n().host.credentialSlots.gatewayTokenFromDescriptor();
}
function nas(e) {
  n().host.credentialSlots.replaceGatewayTokenFromDescriptor(e);
}
function n4a() {
  n().host.credentialSlots.resetFdCredentialState();
}
function Kr() {
  return n().host.credentialSlots.gatewayAuth();
}
function NGt() {
  let e = n().host.credentialSlots.gatewayAuth();
  return !!e && e.expiresAt <= Date.now();
}
function hP(e) {
  return !!e && !e.unpinned;
}
function oas(e) {
  let t = e?.hostVerdict;
  return t !== void 0 && "verified" in t && t.verified;
}
function ynr(e) {
  return hP(e) || oas(e);
}
function o4a(e) {
  n().host.credentialSlots.replaceGatewayServerProcess(e);
}
function Fut() {
  return n().host.credentialSlots.gatewayServerProcess();
}
function Bln(e) {
  n().host.credentialSlots.replaceGatewayRequiredByHostPolicyReader(e);
}
function Ufe(e) {
  return n().host.credentialSlots.gatewayRequiredByHostPolicy(e);
}
function HUe(e) {
  n().host.credentialSlots.replaceGatewayAuth(e);
}
function r4a(e) {
  return n().host.credentialSlots.isGatewayHostHeldStrict(e);
}
function XCt(e) {
  n().host.credentialSlots.holdGatewayHostStrict(e.replace(/\.$/, ""));
}
function s4a(e) {
  n().host.credentialSlots.releaseGatewayHost(e.replace(/\.$/, ""));
}
function $ut() {
  return n().host.credentialSlots.authenticatedAccount();
}
function FGt(e) {
  n().host.credentialSlots.stampAuthenticatedAccount(e);
}
function jln(e) {
  n().host.credentialSlots.dropAuthenticatedAccountForNewToken(e);
}
function _nr() {
  return n().host.credentialSlots.programUseCaseOwner();
}
function Snr() {
  return n().host.credentialSlots.tokenAdoptedSinceStamp();
}
function Rmo() {
  return n().host.credentialSlots.programUseCaseAwaitsAccount();
}
function vU() {
  return n().host.credentialSlots.authenticatedAccountEpoch();
}
function jJe() {
  return n().host.credentialSlots.bearerPlan();
}
function i4a(e) {
  n().host.credentialSlots.replaceBearerPlan(e);
}
function Uut() {
  return n().host.credentialSlots.programUseCaseId();
}
function JCt(e) {
  n().host.credentialSlots.replaceProgramUseCaseId(e);
}
function Yz() {
  return n().host.credentialSlots.programUseCaseChoices();
}
function a4a(e) {
  n().host.credentialSlots.replaceProgramUseCaseChoices(e);
}
function gqe() {
  return n().host.credentialSlots.programUseCaseChoiceMode();
}
function l4a(e) {
  n().host.credentialSlots.replaceProgramUseCaseChoiceMode(e);
}
function QCt() {
  return n().host.credentialSlots.programUseCaseRefusal();
}
function xmo(e) {
  n().host.credentialSlots.replaceProgramUseCaseRefusal(e);
}
function d4a() {
  return n().host.credentialSlots.startupPolicySnapshot();
}
function c4a(e) {
  n().host.credentialSlots.replaceStartupPolicySnapshot(e);
}
function $Gt() {
  return n().host.credentialSlots.gatewayRefreshInFlight();
}
function u4a(e) {
  n().host.credentialSlots.replaceGatewayRefreshInFlight(e);
}
function f4a(e) {
  n().requestJournal.replaceLastAPIRequest(e);
}
function Pmo() {
  return n().requestJournal.lastAPIRequest();
}
function ras(e) {
  n().requestJournal.replaceLastCancelledAPIMessageId(e);
}
function P$n() {
  return n().requestJournal.lastCancelledAPIMessageId();
}
function p4a(e) {
  n().requestJournal.replaceLastAPIRequestMessages(e);
}
function upi(e) {
  n().requestJournal.replaceLastAPIRequestWithheld(e);
}
function ZCt() {
  return n().requestJournal.lastAPIRequestWithheld();
}
function m4a(e) {
  n().requestJournal.replaceLastClassifierRequests(e);
}
function fpi() {
  return n().requestJournal.lastClassifierRequests();
}
function wnr(e) {
  let t = f();
  if (t) t.cachedClaudeMdContent = e;
  else n().sessionFlags.replaceCachedClaudeMdContent(e);
}
function h4a() {
  let e = f();
  return e ? e.cachedClaudeMdContent : n().sessionFlags.cachedClaudeMdContent();
}
function UGt() {
  let { settingsSource: e, launchOptions: t } = n().host;
  return t.workspaceRestrictionState()?.restriction || Zt()
    ? e.allowedSettingSourcesWithoutRepoDirSources()
    : e.allowedSettingSources();
}
function Zt() {
  return !1;
}
function WJe() {
  return n().host.settingsSource.allowedSettingSources();
}
function ppi(e) {
  n().host.settingsSource.replaceAllowedSettingSources(e);
}
function Omo() {
  return ye() && n().host.launchOptions.clientType() !== "claude-vscode";
}
function jH(e) {
  n().host.extensionsConfig.replaceInlinePlugins(e);
}
function Ok() {
  return n().host.extensionsConfig.inlinePlugins();
}
function gMe(e) {
  n().host.extensionsConfig.replaceInlinePluginsNoMcp(e);
}
function gP() {
  return n().host.extensionsConfig.inlinePluginsNoMcp();
}
function Imo(e) {
  n().host.extensionsConfig.replaceOrganizationPluginKeys(e);
}
function GJe() {
  return n().host.extensionsConfig.organizationPluginKeys();
}
function bnr(e) {
  n().host.extensionsConfig.replaceInlinePluginUrls(e);
}
function yMe() {
  return n().host.extensionsConfig.inlinePluginUrls();
}
function O$n(e, t, o) {
  n().host.extensionsConfig.replaceSyncedPluginDirs(e, t, o);
}
function sas(e) {
  return n().host.extensionsConfig.syncedPluginRowId(e);
}
function Wln(e) {
  return n().host.extensionsConfig.syncedPluginAttestation(e);
}
function g4a(e) {
  n().host.extensionsConfig.replaceAttestedOfficialPluginIds(e);
}
function y4a(e) {
  return n().host.extensionsConfig.attestedOfficialPluginMarketplace(e);
}
function Gln() {
  return n().host.extensionsConfig.syncedPluginDirsRegistered();
}
function BGt() {
  return n().pluginsSync.syncedLaneOpened;
}
function _4a() {
  n().pluginsSync.syncedLaneOpened = !0;
}
function mpi(e) {
  for (let t of e) n().pluginsSync.syncedDirsLoadedHere.add(L(t));
}
function S4a(e) {
  return n().pluginsSync.syncedDirsLoadedHere.has(L(e));
}
function w4a(e) {
  n().pluginsSync.dirsNewHere.add(L(e));
}
function ias(e) {
  n().pluginsSync.awaitsFirstRun = e;
}
function b4a(e) {
  let { awaitsFirstRun: t, dirsNewHere: o } = n().pluginsSync;
  return t && o.has(L(e));
}
function yR() {
  return n().pluginsSync;
}
function zln() {
  return n().pluginsSync.lastCompleteList;
}
function _Me() {
  return n().pluginsSync.lastSyncedLaneLoad;
}
function k4a(e) {
  n().pluginsSync.lastSyncedLaneLoad = e;
}
function v4a() {
  n().host.extensionsConfig.clearSyncedPluginDirs(),
    (n().pluginsSync.syncedLaneOpened = !1),
    n().pluginsSync.syncedDirsLoadedHere.clear(),
    n().pluginsSync.dirsNewHere.clear(),
    n().pluginsSync.removalsDeferredHere.clear(),
    (n().pluginsSync.lastSyncedLaneLoad = null);
}
function Noe() {
  return n().host.extensionsConfig.syncedPluginDirs();
}
function knr(e) {
  n().sessionFlags.replaceAccountSkillsSyncEnabled(e);
}
function vnr() {
  return n().sessionFlags.accountSkillsSyncEnabled();
}
function Enr(e) {
  n().sessionFlags.replaceSkillsSyncVetoed(e);
}
function yP() {
  return n().sessionFlags.skillsSyncVetoed();
}
function E4a(e) {
  n().sessionFlags.replaceAccountPluginsSyncEnabled(e);
}
function eRt() {
  return n().sessionFlags.accountPluginsSyncEnabled();
}
function T4a(e) {
  n().sessionFlags.replacePluginsSyncVetoed(e);
}
function cee() {
  return n().sessionFlags.pluginsSyncVetoed();
}
function A4a(e) {
  n().host.extensionsConfig.replaceChromeFlagOverride(e);
}
function yqe() {
  return n().host.extensionsConfig.chromeFlagOverride();
}
function C4a(e) {
  n().host.extensionsConfig.replaceTeammateAgentId(e);
}
function Om() {
  return n().host.extensionsConfig.teammateAgentId();
}
function R4a(e) {
  n().sessionFlags.replaceOnboardingShownThisSession(e);
}
function tRt() {
  return n().sessionFlags.onboardingShownThisSession();
}
function nle(e) {
  let t = n();
  t.host.settingsSource.replaceUseCoworkPlugins(e), Lis.of(t.host).invalidateAll();
}
function Tnr() {
  return n().host.settingsSource.useCoworkPlugins();
}
function x4a(e) {
  n().host.launchOptions.replaceDisableSlashCommands(e);
}
function om() {
  return n().host.launchOptions.disableSlashCommands();
}
function Kln() {
  return n().host.launchOptions.disableFileMentions();
}
function k0() {
  return n().host.launchOptions.sessionUploadsDir();
}
function P4a(e) {
  n().host.launchOptions.replaceLocalUploadsRoot(e);
}
function SMe() {
  return n().host.launchOptions.localUploadsRoot();
}
function I$n(e) {
  n().host.launchOptions.replaceSessionBypassPermissionsMode(e);
}
function wMe() {
  return n().host.launchOptions.sessionBypassPermissionsMode();
}
function NUe(e) {
  n().host.launchOptions.replaceScheduledTasksEnabled(e);
}
function aas() {
  return n().host.launchOptions.scheduledTasksEnabled();
}
function O4a(e) {
  return n().host.launchOptions.onScheduledTasksEnabled(e);
}
function Su() {
  return f()?.sessionCronTasks ?? n().sessionCron.tasks();
}
function But(e) {
  let t = f();
  if (t) t.sessionCronTasks.push(e);
  else n().sessionCron.schedule(e);
  n().sessionCron.changed.emit();
}
function I4a(e) {
  return n().sessionCron.chainStartedAt(e);
}
function hpi(e, t) {
  n().sessionCron.recordChainStart(e, t);
}
function Vln(e) {
  n().sessionCron.forgetChainStart(e);
}
function FTe() {
  return n().sessionCron.tickInFlightPrompt();
}
function Anr() {
  return n().sessionCron.tickInFlightPlugin();
}
function M$n(e, t) {
  n().sessionCron.replaceTickInFlightPrompt(e, t);
}
function gpi() {
  return n().sessionCron.consecutiveKeepalives();
}
function Cnr(e) {
  n().sessionCron.replaceConsecutiveKeepalives(e);
}
function qln() {
  return n().sessionCron.ended();
}
function Mmo() {
  return n().sessionCron.wakeFires();
}
function Rnr() {
  n().sessionCron.recordWakeFire();
}
function Dmo() {
  n().sessionCron.resetWakeFires();
}
function las(e) {
  if ((n().sessionCron.replaceEnded(e), e)) n().sessionCron.changed.emit();
}
function _X(e, { handOff: t = !1 } = {}) {
  if (e.length === 0) return 0;
  let o = new Set(e),
    r = f(),
    s = r ? r.sessionCronTasks : n().sessionCron.tasks(),
    i = s.filter((u) => !o.has(u.id)),
    a = s.length - i.length;
  if (a === 0) return 0;
  let l = !t && s.some((u) => u.kind === "loop" && o.has(u.id));
  if (r) (r.sessionCronTasks.length = 0), r.sessionCronTasks.push(...i);
  else n().sessionCron.replaceTasks(i);
  if (l) n().sessionCron.pendingLoopWakeup.emit(void 0);
  return (n().sessionCron.changed.emit(), a);
}
function jut(e) {
  return n().sessionCron.changed.subscribe(e);
}
function M4a(e) {
  return n().sessionCron.pendingLoopWakeup.subscribe(e);
}
function Lmo(e) {
  n().sessionCron.pendingLoopWakeup.emit(e);
}
function XW(e) {
  n().sessionFlags.replaceSessionTrustAccepted(e);
}
function z_e() {
  return n().sessionFlags.sessionTrustAccepted();
}
function jGt(e) {
  n().sessionFlags.replaceHomeTrustDialogAccepted(e);
}
function Wut() {
  return n().sessionFlags.homeTrustDialogAccepted();
}
function xnr(e) {
  n().host.launchOptions.replaceSessionPersistenceDisabled(e);
}
function fC() {
  return n().host.launchOptions.sessionPersistenceDisabled();
}
function K() {
  return We();
}
function We() {
  return n().host.launchOptions.diskless();
}
function Ed() {
  return y.host.launchOptions.diskless();
}
function zJe() {
  return n().host.launchOptions.ccrSessionUrl();
}
function SX() {
  return n().host.launchOptions.ccrDerivedSurface();
}
function Hmo() {
  return n().host.launchOptions.ccrClaudeCodeSurface();
}
function ypi() {
  return n().host.launchOptions.desktopAppHostsTenant();
}
function D4a(e) {
  n().host.launchOptions.replaceWrapUpOffered(e);
}
function L4a() {
  return n().host.launchOptions.wrapUpOffered();
}
function H4a(e) {
  n().host.launchOptions.replaceWrapUpFromPhone(e);
}
function N4a() {
  return n().host.launchOptions.wrapUpFromPhone();
}
function Pnr(e) {
  n().host.launchOptions.replaceEntrypointOnRequests(e);
}
function bF() {
  return n().host.launchOptions.entrypointOnRequests();
}
function F4a() {
  return n().host.launchOptions.autoCompactWindowSurface();
}
function $4a() {
  return n().host.launchOptions.coworkEnrollment();
}
function U4a() {
  return n().host.launchOptions.chatConversationUuid();
}
function vO() {
  return n().host.launchOptions.ccrSessionLimited();
}
function _pi() {
  return n().host.launchOptions.ccrBlockLimitShowsCard();
}
function Spi() {
  return n().host.launchOptions.ccrRunByService();
}
function TT() {
  return n().host.launchOptions.toolsMayBeOnHost();
}
function r_() {
  return n().host.launchOptions.toolsMachine();
}
function wpi() {
  let e = r_();
  return e ? (e.directory?.path ?? null) : (zr() ?? cd());
}
function Yln() {
  return n().sessionFlags.hasExitedPlanMode();
}
function a8(e) {
  n().sessionFlags.replaceHasExitedPlanMode(e);
}
function B4a() {
  return n().sessionFlags.hasLeftPlanMode();
}
function j4a() {
  n().sessionFlags.noteLeftPlanMode();
}
function bpi() {
  return n().host.proactivity.selectorGate();
}
function W4a() {
  return n().host.proactivity.selectorGateEverOn();
}
function G4a() {
  n().host.proactivity.inheritSelectorGateEverOn();
}
function kpi(e) {
  n().host.proactivity.replaceSelectorGate(e);
}
function z4a(e) {
  n().host.proactivity.resampleSelectorGate(e);
}
function Nmo(e) {
  return n().host.proactivity.subscribeSelectorGateChanged(e);
}
function K4a(e) {
  n().host.proactivity.replaceHostGateSubscription(e);
}
function Onr() {
  return n().sessionFlags.needsPlanModeExitAttachment();
}
function uee(e) {
  n().sessionFlags.replaceNeedsPlanModeExitAttachment(e);
}
function KJe(e, t) {
  if (t === "plan" && e !== "plan") n().sessionFlags.replaceNeedsPlanModeExitAttachment(!1);
  if (e === "plan" && t !== "plan") n().sessionFlags.replaceNeedsPlanModeExitAttachment(!0);
}
function V4a() {
  return n().sessionFlags.needsAutoModeExitAttachment();
}
function EU(e) {
  n().sessionFlags.replaceNeedsAutoModeExitAttachment(e);
}
function Inr(e, t) {
  if ((e === "auto" && t === "plan") || (e === "plan" && t === "auto")) return;
  let o = e === "auto",
    r = t === "auto";
  if (r && !o) n().sessionFlags.replaceNeedsAutoModeExitAttachment(!1);
  if (o && !r) n().sessionFlags.replaceNeedsAutoModeExitAttachment(!0);
}
function vpi() {
  return n().sessionFlags.lspRecommendationShownThisSession();
}
function Epi(e) {
  n().sessionFlags.replaceLspRecommendationShownThisSession(e);
}
function q4a(e) {
  n().host.launchOptions.replaceInitJsonSchema(e);
}
function Tpi() {
  return n().host.launchOptions.initJsonSchema();
}
function Y4a(e) {
  n().mcpSessionWiring.registerClientsAccessor(e);
}
function Api(e) {
  return n().mcpSessionWiring.acquireClientsAccessor(e);
}
function _y() {
  return n().mcpSessionWiring.clientsFromAccessor();
}
function kF() {
  return n().mcpSessionWiring.clientsFromAccessorOrTenant();
}
function X4a(e) {
  n().host.mcpProcessWiring.registerEnsureConnectedClient(e);
}
function Bfe() {
  return n().host.mcpProcessWiring.ensureConnectedClient();
}
function D$n(e) {
  n().mcpSessionWiring.registerConnectedClientWiring(e);
}
function J4a() {
  return n().mcpSessionWiring.connectedClientWiring();
}
function Q4a(e) {
  n().mcpSessionWiring.registerToolsSwapper(e);
}
function Cpi(e) {
  return n().mcpSessionWiring.acquireToolsSwapper(e);
}
function Mnr(e, t, o) {
  return n().mcpSessionWiring.swapServerTools(e, t, o);
}
function v() {
  return f() ?? n().hookRegistry.holder();
}
function FV(e) {
  let t = v();
  if (!t.registeredHooks) t.registeredHooks = {};
  for (let [o, r] of Object.entries(e)) {
    let s = o;
    if (!t.registeredHooks[s]) t.registeredHooks[s] = [];
    t.registeredHooks[s].push(...r);
  }
  $Te();
}
function Tb() {
  return v().registeredHooks;
}
function Z4a() {
  return y.hookRegistry.holder().registeredHooks;
}
function Dnr() {
  let e = v();
  (e.registeredHooks = null),
    (e.sdkHostOutOfReachNoted = void 0),
    (e.sdkHostLeftCallUnanswered = void 0),
    $Te();
}
function Rpi(e) {
  let t = v(),
    o = (t.sdkHostOutOfReachNoted ??= new Set());
  if (o.has(e)) return !1;
  return (o.add(e), !0);
}
function xpi() {
  v().sdkHostOutOfReachNoted = void 0;
}
function e6a(e) {
  if (e === das()) v().sdkHostLeftCallUnanswered = !0;
}
function t6a() {
  let e = v();
  (e.sdkHostLeftCallUnanswered = void 0), (e.sdkHostAnswersWritten = das() + 1);
}
function das() {
  return v().sdkHostAnswersWritten ?? 0;
}
function n6a() {
  return v().sdkHostLeftCallUnanswered === !0;
}
function Cf() {
  return v().pluginHookRunner;
}
function o6a(e, t) {
  let o = v();
  (o.replyGatePolicy = e), (o.launchReplyGatePolicyOutcome = t && "accepted");
}
function r6a() {
  return v().replyGatePolicy;
}
function s6a() {
  v().launchReplyGatePolicyOutcome = "refused";
}
function Lnr() {
  return v().launchReplyGatePolicyOutcome;
}
function Hnr(e) {
  let t = Cf();
  en();
  let o = {};
  for (let [r, s] of Object.entries(e))
    o[r] = s.filter((i) => !("pluginRoot" in i) || t?.holds(i.pluginId) !== !0);
  FV(o);
}
function en() {
  let e = v();
  if (!e.registeredHooks) return;
  let t = e.pluginHookRunner,
    o = {};
  for (let [r, s] of Object.entries(e.registeredHooks)) {
    let i = s.filter((a) => !("pluginRoot" in a) || t?.holds(a.pluginId) === !0);
    if (i.length > 0) o[r] = i;
  }
  (e.registeredHooks = Object.keys(o).length > 0 ? o : null), $Te();
}
var Tt = new W(() => ze());
function $Te() {
  nr(Tt).emit();
}
function i6a(e) {
  return nr(Tt).subscribe(e);
}
function Gut() {
  return n().sessionScratch.planSlugCache();
}
function Fmo() {
  return f()?.sessionCreatedTeams ?? n().sessionScratch.sessionCreatedTeams();
}
function Ppi() {
  return f()?.sessionSpawnedTeammatePanes ?? n().sessionScratch.sessionSpawnedTeammatePanes();
}
function _qe() {
  return f()?.surfacedHookSpawnFailures ?? n().sessionScratch.surfacedHookSpawnFailures();
}
function Xln() {
  return k?.()?.pendingConversationEditKinds ?? y.sessionScratch.pendingConversationEditKinds();
}
function cas() {
  return k?.()?.clientTruncatedAssistantIds ?? y.sessionScratch.clientTruncatedAssistantIds();
}
function uas() {
  return k?.()?.heldStatelessReplyIds ?? y.sessionScratch.heldStatelessReplyIds();
}
function Opi() {
  return k?.()?.unsupportedThreadKeys ?? y.sessionScratch.unsupportedThreadKeys();
}
function fas() {
  return f()?.pendingBranchLinks ?? n().sessionScratch.pendingBranchLinks();
}
function Ipi() {
  return n().sessionScratch.pendingPrLinks();
}
function a6a() {
  return n().sessionScratch.policyPredicateTelemetryEmitted();
}
function L$n() {
  return f()?.chromeAvailabilityStagesLogged ?? n().sessionScratch.chromeAvailabilityStagesLogged();
}
function l6a() {
  return n().sessionScratch.chromeAvailabilityAnchorMs();
}
function d6a() {
  return n().sessionFlags.proposeGoalAvailabilityLogged();
}
function c6a() {
  n().sessionFlags.markProposeGoalAvailabilityLogged();
}
function pas() {
  return n().sessionFlags.inheritedTeamName();
}
function Mpi(e) {
  n().sessionFlags.replaceInheritedTeamName(e);
}
function $mo(e) {
  n().sessionFlags.replaceTeleportedSessionInfo({
    isTeleported: !0,
    hasLoggedFirstMessage: !1,
    sessionId: e.sessionId,
  });
}
function WGt() {
  return n().sessionFlags.teleportedSessionInfo();
}
function Dpi() {
  n().sessionFlags.markFirstTeleportMessageLogged();
}
function FUe(e, t, o, r = null, s = !1, i = Date.now()) {
  let a = `${r ?? ""}:${e}`;
  n().invokedSkills.record(a, {
    skillName: e,
    skillPath: t,
    content: o,
    invokedAt: i,
    agentId: r,
    ...(s && { servedByMcp: s }),
  });
}
function bMe() {
  return n().invokedSkills.skills();
}
function Lpi(e, t) {
  let o = n(),
    r = o.invokedSkills.lookup(e);
  if (r) o.invokedSkills.record(e, { ...r, content: t });
}
function u6a(e, t) {
  n().invokedSkills.forgetUntilRecall(e, t);
}
function f6a(e) {
  n().invokedSkills.recall(e);
}
function Jln(e) {
  let t = e ?? null,
    o = new Map();
  for (let [r, s] of n().invokedSkills.skills()) if (s.agentId === t) o.set(r, s);
  return o;
}
function p6a(e) {
  let t = n();
  if (!e || e.size === 0) {
    t.invokedSkills.forgetAll();
    return;
  }
  for (let [o, r] of t.invokedSkills.skills())
    if (r.agentId === null || !e.has(r.agentId)) t.invokedSkills.forget(o);
}
function zut(e) {
  let t = n();
  for (let [o, r] of t.invokedSkills.skills()) if (r.agentId === e) t.invokedSkills.forget(o);
}
var tn = new W(() => ze());
function A5d(e) {
  return tn.of(n().host).subscribe(e);
}
function C5d(e, t) {
  let { host: o } = n();
  o.diagnostics.recordSlowOperation(e, t);
}
function R5d() {
  return n().host.diagnostics.slowOperations();
}
function x5d() {
  return n().host.diagnostics.devBarAlert();
}
function s_() {
  let e = f();
  return e ? e.mainThreadAgentType : n().hookRegistry.mainThreadAgentType();
}
function $Ue(e) {
  let t = f();
  if (t) t.mainThreadAgentType = e;
  else n().hookRegistry.replaceMainThreadAgentType(e);
}
function wX() {
  let e = f();
  return e ? e.mainThreadAgentHooks : n().hookRegistry.mainThreadAgentHooks();
}
function m6a() {
  return y.hookRegistry.mainThreadAgentHooks();
}
function mas(e) {
  let t = f();
  if (t) t.mainThreadAgentHooks = e;
  else n().hookRegistry.replaceMainThreadAgentHooks(e);
  $Te();
}
function fee() {
  return n().host.extensionsConfig.sessionSkillAllowlist();
}
function h6a(e) {
  n().host.extensionsConfig.replaceSessionSkillAllowlist(e);
}
function v1() {
  return n().surfaceCapabilities.caps();
}
function Nnr(e) {
  n().surfaceCapabilities.replaceCaps(e);
}
function jn() {
  return n().surfaceCapabilities.caps().workspace === "remote";
}
function kMe(e) {
  n().surfaceCapabilities.markRemote(e);
}
function Fnr() {
  let e = n();
  return e.surfaceCapabilities.cloudCwdOfSession(e.id);
}
function g6a(e) {
  n().surfaceCapabilities.replaceCloudCwd({ sessionId: e.sessionId, cwd: uRt(e.cwd) });
}
function y6a(e) {
  return n().surfaceCapabilities.cloudCwdChanged.subscribe(e);
}
function GGt() {
  return n().promptAssembly.sections();
}
function _6a(e, t) {
  n().promptAssembly.recordSection(e, t);
}
function Kut(e) {
  n().promptAssembly.forgetAllSections(), TU(e);
}
function S6a(e, t) {
  n().promptAssembly.fillFor(e, t);
}
function $nr() {
  return n().promptAssembly.fillEpoch();
}
function TU(e) {
  n().promptAssembly.noteInvalidation(e);
}
function Sqe() {
  return n().promptAssembly.epoch();
}
function P5d() {
  return n().promptAssembly.lastInvalidationReason();
}
function w6a() {
  return n().sessionScratch.vimSharedState();
}
function b6a(e) {
  n().sessionScratch.replaceVimSharedState(e);
}
function Bu() {
  return K() ? [] : n().host.extensionsConfig.additionalDirectoriesForClaudeMd();
}
function bX(e) {
  n().host.extensionsConfig.replaceAdditionalDirectoriesForClaudeMd(e);
}
function H$n(e) {
  let t = n().host.extensionsConfig;
  for (let o of t.directoriesListedWithNoGrant(uRt(e))) t.noteDirectoryAttachedMidSession(o);
  if (!K() && t.hasAdditionalDirectoryForClaudeMd(e)) return;
  bX([...Bu(), e]), t.noteDirectoryAttachedMidSession(e);
}
function Umo(e, t) {
  n().host.extensionsConfig.noteDirectoryListedWithNoGrant(e, t);
}
function k6a(e) {
  n().host.extensionsConfig.noteDirectoryAttachedMidSession(e);
}
function v6a() {
  return n().host.extensionsConfig.allDirectoriesListedWithNoGrant();
}
function has() {
  return n().host.extensionsConfig.directoriesAttachedMidSession();
}
function E6a() {
  return n().host.extensionsConfig.addedFolderConfigRoots();
}
function gas() {
  return n().host.extensionsConfig.withheldFolderRealPaths();
}
function yas() {
  return n().host.extensionsConfig.retiredConfigRoots();
}
function T6a() {
  return n().host.extensionsConfig.claudeMdAdditionalDirectoriesAsked();
}
function Hpi(e) {
  n().host.extensionsConfig.askClaudeMdAdditionalDirectories(e);
}
function Npi() {
  return n().host.extensionsConfig.instructionDirectories();
}
function A6a(e) {
  n().host.extensionsConfig.replaceInstructionDirectories(e);
}
function AT() {
  return n().host.extensionsConfig.allowedChannels();
}
function zGt(e) {
  n().host.extensionsConfig.replaceAllowedChannels(e);
}
function Unr() {
  return n().host.extensionsConfig.hasDevChannels();
}
function C6a(e) {
  n().host.extensionsConfig.replaceHasDevChannels(e);
}
function R6a() {
  return n().host.requestLatches.promptCache1hAllowlist();
}
function x6a(e) {
  n().host.requestLatches.replacePromptCache1hAllowlist(e);
}
function UUe(e) {
  return n().host.requestLatches.thinkingTypeOverrides().get(e);
}
function _as(e, t) {
  n().host.requestLatches.recordThinkingTypeOverride(e, t);
}
function Bnr(e) {
  return n().host.requestLatches.servedModelsByRequestedModel().get(e);
}
function Fpi(e, t) {
  if (e === t) return;
  let o = n().host.requestLatches,
    r = o.servedModelsByRequestedModel().get(e);
  if (r) r.add(t);
  else o.recordServedModels(e, new Set([t]));
}
function Sas(e) {
  return n().host.requestLatches.effortUnsupportedModels().has(e);
}
function Bmo(e) {
  n().host.requestLatches.markEffortUnsupported(e);
}
function P6a(e) {
  return n().host.requestLatches.structuredOutputsUnsupportedModels().has(e);
}
function O6a(e) {
  n().host.requestLatches.markStructuredOutputsUnsupported(e);
}
function I6a() {
  n().host.requestLatches.clearStructuredOutputsUnsupported();
}
function M6a(e) {
  return n().host.requestLatches.context1mRefusedModels().has(e);
}
function D6a(e) {
  n().host.requestLatches.markContext1mRefused(e);
}
function $pi() {
  n().host.requestLatches.clearContext1mRefused();
}
function Vut() {
  return n().host.requestLatches.learnedMaxTokens();
}
function jmo(e) {
  return n().host.requestLatches.refusedBetas(e);
}
function L6a(e, t) {
  n().host.requestLatches.markBetaRefused(e, t);
}
function qut() {
  return n().host.requestLatches.learnedEffortCaps();
}
function Upi() {
  return n().host.requestLatches.midConvCachePromotionRejected();
}
function H6a() {
  n().host.requestLatches.markMidConvCachePromotionRejected();
}
function N6a() {
  return n().host.requestLatches.toolProvenanceServerUrlRefused();
}
function F6a() {
  n().host.requestLatches.markToolProvenanceServerUrlRefused();
}
function $V() {
  return n().host.requestLatches.thirdPartyServerClassifierRefused();
}
function N$n() {
  n().host.requestLatches.markThirdPartyServerClassifierRefused();
}
function was() {
  return n().host.requestLatches.serverCheckEntryAnswered();
}
function $6a() {
  n().host.requestLatches.markServerCheckEntryAnswered();
}
function U6a() {
  return n().host.requestLatches.serverCheckRefusalSuspected();
}
function B6a() {
  n().host.requestLatches.markServerCheckRefusalSuspected();
}
function j6a() {
  n().host.requestLatches.releaseThirdPartyServerClassifierRefusal();
}
function jnr() {
  return n().host.requestLatches.threadsHeldForServerClassifier();
}
function W6a() {
  n().host.requestLatches.markThreadsHeldForServerClassifier();
}
function G6a(e) {
  return n().host.requestLatches.autoModeUnavailableResponse(e);
}
function F$n(e, t) {
  return n().host.requestLatches.autoModeUnavailableResponsesInARow(e, t);
}
function z6a(e, t) {
  n().host.requestLatches.dropAutoModeUnavailableResponsesOfOtherTurns(e, t);
}
function Bpi(e, t) {
  n().host.requestLatches.noteAutoModeUnavailableResponse(e, t);
}
function jpi(e) {
  n().host.requestLatches.clearAutoModeUnavailableResponses(e);
}
function Wmo(e) {
  n().host.requestLatches.setAutoModeUnavailableStopNotice(e);
}
function $$n() {
  return n().host.requestLatches.autoModeUnavailableStopNotice();
}
function K6a(e) {
  n().host.requestLatches.setLocalCommandExitCode(e);
}
function bas() {
  return n().host.requestLatches.localCommandExitCode();
}
function V6a() {
  return n().host.requestLatches.observedGateway();
}
function q6a(e) {
  n().host.requestLatches.noteObservedGateway(e);
}
function nRt() {
  return n().host.requestLatches.serverClassifierFallbackChoice();
}
function Y6a(e) {
  n().host.requestLatches.setServerClassifierFallbackChoice(e);
}
function X6a() {
  return n().host.requestLatches.keepsLocalClassifierFallback();
}
function Wpi() {
  n().host.requestLatches.clearServerClassifierFallbackChoice();
}
function J6a() {
  return n().host.requestLatches.openAutoModeEndOffer();
}
function Gpi(e) {
  n().host.requestLatches.setOpenAutoModeEndOffer(e);
}
function Q6a() {
  return n().host.requestLatches.takeServerClassifierFallbackAnnouncement();
}
function Z6a() {
  return n().host.requestLatches.takeFallbackUnacknowledgedAnnouncement();
}
function zpi(e) {
  return n().host.requestLatches.noteNoServerCheck(e);
}
function e5a() {
  n().host.requestLatches.noteNoServerCheckStoppedTurn();
}
function t5a() {
  return n().host.requestLatches.takeNoServerCheckStoppedTurn();
}
function Wnr() {
  return n().host.requestLatches.serverCheckDeclined();
}
function Kpi(e) {
  n().host.requestLatches.setServerCheckDeclined(e);
}
function Vpi() {
  n().host.requestLatches.noteRefusedStreakStoppedTurn();
}
function n5a() {
  return n().host.requestLatches.takeRefusedStreakStoppedTurn();
}
function qpi(e) {
  n().host.requestLatches.setBlockLimitStopHeld(e);
}
function o5a() {
  return n().host.requestLatches.takeNoServerCheckAnnouncement();
}
function r5a() {
  return n().host.requestLatches.perTurnEffortOkEmitted();
}
function s5a() {
  n().host.requestLatches.markPerTurnEffortOkEmitted();
}
function i5a() {
  return n().host.requestLatches.lateToolAdditionsOkEmitted();
}
function a5a() {
  n().host.requestLatches.markLateToolAdditionsOkEmitted();
}
function l5a() {
  return n().host.requestLatches.toolChangeHeaderRefused();
}
function d5a() {
  n().host.requestLatches.markToolChangeHeaderRefused();
}
function c5a() {
  return n().host.requestLatches.promptEndMarkRefused();
}
function u5a() {
  n().host.requestLatches.markPromptEndMarkRefused();
}
function kas() {
  return n().host.requestLatches.inlineToolsRefused();
}
function Ypi() {
  n().host.requestLatches.markInlineToolsRefused();
}
function f5a() {
  return n().host.requestLatches.inlineToolsOkEmitted();
}
function p5a() {
  n().host.requestLatches.markInlineToolsOkEmitted();
}
function Xpi() {
  return n().host.requestLatches.thinkingResumptionRefused();
}
function m5a() {
  n().host.requestLatches.markThinkingResumptionRefused();
}
function Gmo() {
  return n().host.requestLatches.toolSearchNotAllowed();
}
function h5a() {
  n().host.requestLatches.markToolSearchNotAllowed();
}
function Jpi() {
  return n().host.requestLatches.everyTurnDenyHolds();
}
function g5a() {
  n().host.requestLatches.markEveryTurnDenyHolds();
}
function Qpi() {
  return n().host.requestLatches.refusedBetaHeaders();
}
function oRt(e) {
  n().host.requestLatches.markBetaHeaderRefused(e);
}
function zmo(e) {
  n().host.requestLatches.unmarkBetaHeaderRefused(e);
}
function Kmo() {
  return n().host.requestLatches.thinkingHighlightsRefused();
}
function y5a() {
  n().host.requestLatches.markThinkingHighlightsRefused();
}
function _5a(e) {
  return n().host.requestLatches.toolChangeUnsupportedModels().has(e);
}
function S5a(e) {
  n().host.requestLatches.markToolChangeUnsupportedModel(e);
}
function Yut(e) {
  return n().host.requestLatches.inferenceProfileBackingModels().get(e);
}
function w5a(e, t) {
  n().host.requestLatches.recordInferenceProfileBackingModel(e, t);
}
function er() {
  return f()?.stickyBetas ?? n().conversationLatches.stickyBetas();
}
function vMe() {
  let e = f();
  return e ? e.conversationAtisLatch : n().conversationLatches.atisLatch();
}
function KGt(e) {
  let t = f();
  if (t) t.conversationAtisLatch = e;
  else n().conversationLatches.replaceAtisLatch(e);
}
function Ct() {
  return f()?.conversationToolsUsed ?? At();
}
function At() {
  return (n().conversationLatches.toolsUsed ??= new E());
}
function vas() {
  let e = f();
  if (e) e.stickyBetas = T(e.stickyBetas);
  else n().conversationLatches.unlatchStickyBetas();
  $pi(), Vut().clear();
}
function pC() {
  return n().requestJournal.promptId();
}
function VGt(e) {
  n().requestJournal.replacePromptId(e);
}
function b5a() {
  return n().requestJournal.incrementPromptIndex();
}
function jfe() {
  return n().requestJournal.promptIndex();
}
function Gnr(e, t, o) {
  let r = n().requestJournal,
    s = r.lastPersonPrompt(),
    i = Date.parse(t);
  if (s === null || (!Number.isNaN(i) && !(i < Date.parse(s.timestamp))))
    r.replaceLastPersonPrompt({ uuid: e, timestamp: t, clientPlatform: o });
}
function Foe() {
  return n().requestJournal.lastPersonPrompt();
}
function pc() {
  return n().surfaceCapabilities.replBridgeActive();
}
function qGt(e) {
  n().surfaceCapabilities.replaceReplBridgeActive(e);
}
function VJe() {
  return n().surfaceCapabilities.mainLoopBusy();
}
function YGt() {
  return n().surfaceCapabilities.mainQueryRunning();
}
function k5a(e) {
  n().surfaceCapabilities.replaceMainLoopStatus(e);
}
export {
  AGt,
  Ois,
  vtr,
  zPd,
  TKa,
  KPd,
  VPd,
  cmo,
  qPd,
  PJe,
  YPd,
  XPd,
  LCt,
  Sfi,
  JPd,
  m$n,
  QPd,
  ZPd,
  eOd,
  tOd,
  Iis,
  nOd,
  oOd,
  rOd,
  sOd,
  Etr,
  Hy,
  AKa,
  CKa,
  RKa,
  xKa,
  iOd,
  UH,
  S0,
  Mis,
  umo,
  Out,
  wfi,
  PKa,
  HCt,
  OKa,
  aOd,
  h$n,
  bfi,
  Dis,
  MTe,
  lOd,
  o8,
  dOd,
  cOd,
  fmo,
  kfi,
  cp,
  wm,
  uOd,
  fOd,
  pOd,
  pmo,
  vfi,
  DTe,
  Lis,
  NCt,
  Ttr,
  His,
  Qae,
  w0,
  CGt,
  Nis,
  mmo,
  g$n,
  IKa,
  mOd,
  y$n,
  Fis,
  MKa,
  _$n,
  DKa,
  LKa,
  Atr,
  RGt,
  b0,
  uA,
  Ny,
  Al,
  FCt,
  hOd,
  $is,
  Efi,
  Tfi,
  S$n,
  Uis,
  w$n,
  bm,
  $Ct,
  zD,
  ix,
  pMe,
  Qu,
  VW,
  gOd,
  Rln,
  Ctr,
  HKa,
  Afi,
  NKa,
  yOd,
  Iut,
  Vz,
  lqe,
  ci,
  Cfi,
  b$n,
  _Od,
  Rtr,
  F,
  nr,
  w5d,
  B,
  at,
  FKa,
  Mut,
  Rfi,
  UCt,
  IE,
  Pm,
  xfi,
  $Ka,
  BCt,
  Bis,
  Pfi,
  Mfe,
  xGt,
  Dfe,
  ke,
  lr,
  Zae,
  KD,
  Pr,
  cd,
  xtr,
  b1,
  UKa,
  Dut,
  kO,
  Lut,
  Ptr,
  OJe,
  Otr,
  dqe,
  BKa,
  jKa,
  Ofi,
  WKa,
  Ifi,
  GKa,
  zKa,
  KKa,
  VKa,
  qKa,
  YKa,
  XKa,
  jis,
  Itr,
  JKa,
  QKa,
  Mfi,
  ZKa,
  ME,
  Mtr,
  Dtr,
  Ltr,
  qW,
  eVa,
  Lfe,
  tVa,
  Htr,
  Wis,
  nVa,
  Ntr,
  oVa,
  rVa,
  sVa,
  Pk,
  iVa,
  aVa,
  lVa,
  Dfi,
  Lfi,
  dVa,
  r8,
  IJe,
  Hfi,
  Nfi,
  Ffi,
  k$n,
  cVa,
  Hfe,
  Nfe,
  s8,
  Ftr,
  qz,
  Gis,
  uVa,
  cqe,
  uqe,
  PGt,
  sv,
  hmo,
  OGt,
  fVa,
  $fi,
  $tr,
  Ufi,
  Ffe,
  iee,
  pVa,
  zis,
  xln,
  mMe,
  aee,
  bU,
  LTe,
  mVa,
  Kis,
  hVa,
  v$n,
  RUe,
  jCt,
  gVa,
  $6,
  Vis,
  gmo,
  yVa,
  yy,
  WCt,
  Pln,
  IGt,
  _Va,
  fqe,
  Utr,
  SVa,
  Bfi,
  Oln,
  Btr,
  YW,
  wVa,
  bVa,
  kVa,
  vVa,
  Gp,
  LV,
  I_,
  GCt,
  jtr,
  EVa,
  $fe,
  Wtr,
  MGt,
  TVa,
  jfi,
  AVa,
  Gtr,
  hMe,
  ele,
  ztr,
  CVa,
  RVa,
  xVa,
  PVa,
  kU,
  Wfi,
  G_e,
  OVa,
  IVa,
  E$n,
  MVa,
  DVa,
  LVa,
  qis,
  T$n,
  HV,
  MJe,
  ymo,
  Gfi,
  HVa,
  xUe,
  zfi,
  Yis,
  _mo,
  NVa,
  DJe,
  FVa,
  $Va,
  ny,
  UVa,
  LJe,
  BVa,
  Xis,
  Iln,
  Kfi,
  Vfi,
  jVa,
  qfi,
  HTe,
  Smo,
  HJe,
  Ktr,
  WVa,
  GVa,
  zVa,
  KVa,
  VVa,
  wmo,
  qVa,
  Mln,
  YVa,
  zr,
  zCt,
  pqe,
  PUe,
  DGt,
  OUe,
  Vtr,
  XVa,
  JVa,
  bmo,
  Jis,
  qtr,
  QVa,
  ZVa,
  eqa,
  tqa,
  Hut,
  Yfi,
  KCt,
  Xfi,
  Jfi,
  nqa,
  Qfi,
  Ytr,
  IUe,
  kmo,
  NJe,
  Zfi,
  Qis,
  oqa,
  rqa,
  Zis,
  sqa,
  ye,
  NTe,
  nS,
  fP,
  uC,
  VCt,
  iqa,
  aqa,
  Xtr,
  lqa,
  Jtr,
  dqa,
  cqa,
  Qtr,
  uqa,
  fqa,
  pqa,
  mqa,
  hqa,
  gqa,
  yqa,
  Dln,
  epi,
  _qa,
  lee,
  Cl,
  MUe,
  Sqa,
  b5d,
  Lln,
  Ztr,
  LGt,
  gR,
  wqa,
  Hln,
  Nln,
  Fy,
  bqa,
  Af,
  kqa,
  pP,
  qCt,
  enr,
  tnr,
  vqa,
  Eqa,
  Tqa,
  A$n,
  Aqa,
  nnr,
  onr,
  wF,
  Cqa,
  gX,
  rnr,
  Rqa,
  FJe,
  snr,
  inr,
  xqa,
  C$n,
  oS,
  anr,
  Fln,
  lnr,
  mP,
  tpi,
  Pqa,
  Oqa,
  k1,
  DUe,
  dnr,
  LUe,
  $ln,
  cnr,
  npi,
  vmo,
  Iqa,
  Uln,
  Mqa,
  Dqa,
  k5d,
  Lqa,
  v5d,
  Hqa,
  E5d,
  T5d,
  opi,
  R$n,
  Nqa,
  rpi,
  eas,
  tas,
  tle,
  YCt,
  Fqa,
  $qa,
  Uqa,
  Bqa,
  jqa,
  Wqa,
  Gqa,
  unr,
  Emo,
  spi,
  Nut,
  zqa,
  Kqa,
  Vqa,
  ipi,
  BH,
  qqa,
  mqe,
  Yqa,
  hqe,
  Xqa,
  vT,
  Jqa,
  U6,
  Qqa,
  _u,
  ET,
  yX,
  Zqa,
  e4a,
  i8,
  api,
  fnr,
  HGt,
  $Je,
  dee,
  NV,
  AM,
  Tmo,
  pnr,
  mnr,
  hnr,
  lpi,
  t4a,
  Amo,
  x$n,
  dpi,
  gnr,
  UJe,
  Cmo,
  BJe,
  cpi,
  nas,
  n4a,
  Kr,
  NGt,
  hP,
  oas,
  ynr,
  o4a,
  Fut,
  Bln,
  Ufe,
  HUe,
  r4a,
  XCt,
  s4a,
  $ut,
  FGt,
  jln,
  _nr,
  Snr,
  Rmo,
  vU,
  jJe,
  i4a,
  Uut,
  JCt,
  Yz,
  a4a,
  gqe,
  l4a,
  QCt,
  xmo,
  d4a,
  c4a,
  $Gt,
  u4a,
  f4a,
  Pmo,
  ras,
  P$n,
  p4a,
  upi,
  ZCt,
  m4a,
  fpi,
  wnr,
  h4a,
  UGt,
  WJe,
  ppi,
  Omo,
  jH,
  Ok,
  gMe,
  gP,
  Imo,
  GJe,
  bnr,
  yMe,
  O$n,
  sas,
  Wln,
  g4a,
  y4a,
  Gln,
  BGt,
  _4a,
  mpi,
  S4a,
  w4a,
  ias,
  b4a,
  yR,
  zln,
  _Me,
  k4a,
  v4a,
  Noe,
  knr,
  vnr,
  Enr,
  yP,
  E4a,
  eRt,
  T4a,
  cee,
  A4a,
  yqe,
  C4a,
  Om,
  R4a,
  tRt,
  nle,
  Tnr,
  x4a,
  om,
  Kln,
  k0,
  P4a,
  SMe,
  I$n,
  wMe,
  NUe,
  aas,
  O4a,
  Su,
  But,
  I4a,
  hpi,
  Vln,
  FTe,
  Anr,
  M$n,
  gpi,
  Cnr,
  qln,
  Mmo,
  Rnr,
  Dmo,
  las,
  _X,
  jut,
  M4a,
  Lmo,
  XW,
  z_e,
  jGt,
  Wut,
  xnr,
  fC,
  K,
  We,
  Ed,
  zJe,
  SX,
  Hmo,
  ypi,
  D4a,
  L4a,
  H4a,
  N4a,
  Pnr,
  bF,
  F4a,
  $4a,
  U4a,
  vO,
  _pi,
  Spi,
  TT,
  r_,
  wpi,
  Yln,
  a8,
  B4a,
  j4a,
  bpi,
  W4a,
  G4a,
  kpi,
  z4a,
  Nmo,
  K4a,
  Onr,
  uee,
  KJe,
  V4a,
  EU,
  Inr,
  vpi,
  Epi,
  q4a,
  Tpi,
  Y4a,
  Api,
  _y,
  kF,
  X4a,
  Bfe,
  D$n,
  J4a,
  Q4a,
  Cpi,
  Mnr,
  FV,
  Tb,
  Z4a,
  Dnr,
  Rpi,
  xpi,
  e6a,
  t6a,
  das,
  n6a,
  Cf,
  o6a,
  r6a,
  s6a,
  Lnr,
  Hnr,
  $Te,
  i6a,
  Gut,
  Fmo,
  Ppi,
  _qe,
  Xln,
  cas,
  uas,
  Opi,
  fas,
  Ipi,
  a6a,
  L$n,
  l6a,
  d6a,
  c6a,
  pas,
  Mpi,
  $mo,
  WGt,
  Dpi,
  FUe,
  bMe,
  Lpi,
  u6a,
  f6a,
  Jln,
  p6a,
  zut,
  A5d,
  C5d,
  R5d,
  x5d,
  s_,
  $Ue,
  wX,
  m6a,
  mas,
  fee,
  h6a,
  v1,
  Nnr,
  jn,
  kMe,
  Fnr,
  g6a,
  y6a,
  GGt,
  _6a,
  Kut,
  S6a,
  $nr,
  TU,
  Sqe,
  P5d,
  w6a,
  b6a,
  Bu,
  bX,
  H$n,
  Umo,
  k6a,
  v6a,
  has,
  E6a,
  gas,
  yas,
  T6a,
  Hpi,
  Npi,
  A6a,
  AT,
  zGt,
  Unr,
  C6a,
  R6a,
  x6a,
  UUe,
  _as,
  Bnr,
  Fpi,
  Sas,
  Bmo,
  P6a,
  O6a,
  I6a,
  M6a,
  D6a,
  $pi,
  Vut,
  jmo,
  L6a,
  qut,
  Upi,
  H6a,
  N6a,
  F6a,
  $V,
  N$n,
  was,
  $6a,
  U6a,
  B6a,
  j6a,
  jnr,
  W6a,
  G6a,
  F$n,
  z6a,
  Bpi,
  jpi,
  Wmo,
  $$n,
  K6a,
  bas,
  V6a,
  q6a,
  nRt,
  Y6a,
  X6a,
  Wpi,
  J6a,
  Gpi,
  Q6a,
  Z6a,
  zpi,
  e5a,
  t5a,
  Wnr,
  Kpi,
  Vpi,
  n5a,
  qpi,
  o5a,
  r5a,
  s5a,
  i5a,
  a5a,
  l5a,
  d5a,
  c5a,
  u5a,
  kas,
  Ypi,
  f5a,
  p5a,
  Xpi,
  m5a,
  Gmo,
  h5a,
  Jpi,
  g5a,
  Qpi,
  oRt,
  zmo,
  Kmo,
  y5a,
  _5a,
  S5a,
  Yut,
  w5a,
  er,
  vMe,
  KGt,
  Ct,
  vas,
  pC,
  VGt,
  b5a,
  jfe,
  Gnr,
  Foe,
  pc,
  qGt,
  VJe,
  YGt,
  k5a,
};
