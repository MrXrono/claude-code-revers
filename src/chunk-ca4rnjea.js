// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { td, dZ } from "/$bunfs/root/chunk-4c2bzs43.js";
import { y, ts, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { FZ, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { cAt, oA } from "/$bunfs/root/chunk-km97xqf9.js";
import { ym } from "/$bunfs/root/chunk-pxm1nak9.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Men } from "/$bunfs/root/chunk-bjync58r.js";
import { Ka, i4 } from "/$bunfs/root/chunk-qeqysmdn.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Mo, go, ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
function b(e) {
  return e === "array" || e === "object" || e === "integer" || e === "number" || e === "boolean";
}
function meo(e, n, { logRepairs: t = !0, repairsEveryInput: r = !1, judgeRepairedBy: s } = {}) {
  let o = r ? void 0 : ozo(e, n);
  if (o !== void 0) {
    let u = T(s?.(), e, n),
      d = u && X(C, { safe: !1 });
    if (s !== void 0 && t)
      l("tengu_browser_input_read_two_ways", {
        is_json_text: "jsonTextKey" in o,
        is_judged_as_run: u,
        is_spared: d,
      });
    if (!d) return { ...n };
  }
  let a = m(n, e.inputSchema, e.inputJSONSchema, e.streamedInputRepairExemptKeys?.()),
    c = qwt(a, { logRepairs: t });
  if (e.name === Uc && typeof a.script === "string") c.script = a.script;
  if (pe() && Ka() && i4([e]) && typeof a.code === "string")
    c.code = qwt(a.code, { logRepairs: !1, javaScriptSource: !0 });
  return c;
}
var h = 64;
function w(e, n) {
  if (e === null || typeof e !== "object") return !0;
  return n > 0 && Object.values(e).every((t) => w(t, n - 1));
}
var R = ["anyOf", "oneOf", "allOf", "not", "if", "$ref", "enum", "const"];
function T(e, n, t) {
  if (e === void 0) return !1;
  let r = y(t);
  if (r.includes("\\u") || r.includes("__proto__") || r.includes("$serde_json::private")) return !1;
  let s = m(t, n.inputSchema, n.inputJSONSchema, n.streamedInputRepairExemptKeys?.());
  if (!w(s, h)) return !1;
  return Object.keys(t).every((o) => {
    let a = t[o];
    if (typeof a !== "string") return !0;
    let c = e.properties?.[o],
      u = s[o];
    if (typeof u === "string")
      return (c === void 0 || (k(c) && c.type === "string")) && !/^\s*[[{]/.test(a);
    let d = Array.isArray(u) ? "array" : k(u) ? "object" : void 0;
    return d !== void 0 && k(c) && c.type === d && !R.some((f) => f in c) && n6s(a) === y(u);
  });
}
function xma(e, n, t, { logRepairs: r = !0 } = {}) {
  if (E(e, t, { inputJSONSchema: n })) return { ...t };
  let s = qwt(m(t, void 0, n), { logRepairs: r });
  return k(s) ? s : t;
}
function Ped(e) {
  let n = Object.fromEntries(Object.keys(e).map((r) => [r, {}]));
  if (
    m(e, void 0, { properties: n }) !== e ||
    Object.values(e).some((r) => typeof r === "string" && /^\s*[[{]/.test(r))
  )
    return "json_text";
  let t = { repairedStrings: 0, windowsPathSkips: 0, controlEscapeSkips: 0, protoKeys: 0 };
  return (g(e, t, !1), t.repairedStrings > 0 || t.controlEscapeSkips > 0 ? "escape" : void 0);
}
var I = /[^\\](?:\\\\)*\\u[0-9a-f]{4}/i;
function Oed(e, n, t) {
  try {
    if ((e === void 0 && t === void 0) || !(typeof n === "string" ? n : y(n)).includes("\\u"))
      return;
    let { stripped: r } = cAt((typeof n === "string" ? tt(n, !1) : n) ?? {});
    if (!k(r) || FZ(r)) return;
    if (e !== void 0 ? ozo(e, r) : t && E(t.name, r, { inputJSONSchema: t.schema })) return;
    let s = m(
        r,
        e?.inputSchema,
        e === void 0 ? t?.schema : e.inputJSONSchema,
        e?.streamedInputRepairExemptKeys?.(),
      ),
      o =
        e !== void 0
          ? meo(e, r, { logRepairs: !1 })
          : t !== void 0
            ? xma(t.name, t.schema, r, { logRepairs: !1 })
            : r,
      a = !1;
    for (let [c, u] of Object.entries(r)) {
      let d = s[c] !== u;
      if (d && typeof u === "string" && I.test(u)) return "in_json_text";
      if (y(cAt(s[c]).stripped) !== y(o[c])) {
        if (d) return "in_json_text";
        a = !0;
      }
    }
    return a ? "in_string" : void 0;
  } catch {
    i(Error("escapeDecodedByIngestRepair threw"));
    return;
  }
}
function Pma(e) {
  let { stripped: n, count: t } = cAt(e);
  if (t > 0)
    l("tengu_repair_double_escaped_unicode", {
      repaired_strings: 0,
      windows_path_skips: 0,
      control_escape_skips: 0,
      proto_keys: t,
    });
  return n;
}
function m(e, n, t, r) {
  let s = e,
    o = (c, u) => {
      let d = s[c];
      if (typeof d !== "string" || r?.has(c)) return;
      let f = tt(d, !1),
        p;
      switch (u) {
        case "array":
          p = Array.isArray(f);
          break;
        case "object":
          p = f !== null && typeof f === "object" && !Array.isArray(f);
          break;
        case "boolean":
          p = typeof f === "boolean";
          break;
        case "integer":
        case "number":
          p =
            typeof f === "number" &&
            Number.isFinite(f) &&
            String(f) === d &&
            (u === "number" || Number.isInteger(f));
          break;
        case "any":
          p =
            typeof f === "boolean" ||
            Array.isArray(f) ||
            (f !== null && typeof f === "object") ||
            (typeof f === "number" && Number.isFinite(f) && String(f) === d);
          break;
        case "compound":
          p = Array.isArray(f) || (f !== null && typeof f === "object");
          break;
      }
      if (p) {
        if (s === e) s = { ...e };
        s[c] = f;
      }
    },
    a = n?.def;
  if (a?.type === "object" && a.shape)
    for (let [c, u] of Object.entries(a.shape)) {
      let d = j(u.def);
      if (b(d)) o(c, d);
      else if (d === "unknown" || d === "any") o(c, "compound");
    }
  if (t?.properties) {
    let c = t.$defs ?? t.definitions;
    for (let [u, d] of Object.entries(t.properties)) {
      let f = _(d, c);
      if (b(f)) o(u, f);
      else if (f === void 0 && x(d)) o(u, "any");
    }
  }
  return s;
}
var N = new Set([
  "$comment",
  "default",
  "deprecated",
  "description",
  "examples",
  "readOnly",
  "title",
  "writeOnly",
]);
function x(e) {
  if (e === null || typeof e !== "object" || Array.isArray(e)) return !1;
  return Object.keys(e).every((n) => N.has(n));
}
function _(e, n, t = new Set()) {
  if (t.size > 64 || t.has(e) || !De(e)) return;
  if ((t.add(e), typeof e.type === "string")) return e.type;
  let r = (s) => {
    let o,
      a,
      c = !1;
    for (let u of s)
      if (u === "array" || u === "object") o ??= u;
      else if (u === "string") c = !0;
      else if (u !== void 0 && u !== "null") a ??= u;
    return o ?? (c ? "string" : a);
  };
  if (Array.isArray(e.type)) {
    let s = r(e.type.filter((o) => typeof o === "string"));
    if (s !== void 0) return s;
  }
  if (typeof e.$ref === "string" && n) {
    let s = e.$ref.match(/^#\/(?:\$defs|definitions)\/([^/]+)$/);
    if (s && s[1]) return _(n[s[1]], n, t);
  }
  for (let s of [e.anyOf, e.oneOf])
    if (Array.isArray(s)) {
      let o = r(s.map((a) => _(a, n, t)));
      if (o !== void 0) return o;
    }
  return;
}
function j(e) {
  let n = e;
  while (n)
    switch (n.type) {
      case "optional":
      case "nullable":
      case "default":
        if (!n.innerType) return n.type;
        n = n.innerType.def;
        break;
      case "pipe":
        if (!n.in) return n.type;
        n = n.in.def;
        break;
      default:
        return n.type;
    }
  return "";
}
var A = /\\u([dD][89aAbB][0-9a-fA-F]{2})\\u([dD][c-fC-F][0-9a-fA-F]{2})|\\u([0-9a-fA-F]{4})/,
  D = new RegExp(A.source, "g"),
  M = /(?:^|[^A-Za-z])[A-Za-z]:[\\/]|(?:^|[\s"'=])\\\\[^\s\\/]+[\\/](?!\\)/;
function qwt(e, { logRepairs: n = !0, javaScriptSource: t = !1 } = {}) {
  let r = { repairedStrings: 0, windowsPathSkips: 0, controlEscapeSkips: 0, protoKeys: 0 },
    s = g(e, r, t);
  if (
    n &&
    (r.repairedStrings > 0 || r.windowsPathSkips > 0 || r.controlEscapeSkips > 0 || r.protoKeys > 0)
  )
    l("tengu_repair_double_escaped_unicode", {
      repaired_strings: r.repairedStrings,
      windows_path_skips: r.windowsPathSkips,
      control_escape_skips: r.controlEscapeSkips,
      ...(r.protoKeys > 0 && { proto_keys: r.protoKeys }),
    });
  return s;
}
function g(e, n, t) {
  if (typeof e === "string") {
    if (!e.includes("\\u")) return e;
    if (!A.test(e)) return e;
    if (M.test(e)) return (n.windowsPathSkips++, e);
    let r = !1,
      s = e.replace(D, (o, a, c, u, d) => {
        let f = d;
        while (f > 0 && e[f - 1] === "\\") f--;
        if ((d - f) & 1) return o;
        if (a !== void 0) return String.fromCharCode(parseInt(a, 16), parseInt(c, 16));
        let p = parseInt(u, 16);
        if (p >= 55296 && p <= 57343) return o;
        if (p <= 31 || (p >= 127 && p <= 159)) return ((r = !0), o);
        if (t && (p < 128 || p === 8232 || p === 8233)) return o;
        return String.fromCharCode(p);
      });
    if (s !== e) n.repairedStrings++;
    if (r) n.controlEscapeSkips++;
    return s;
  }
  if (Array.isArray(e)) return e.map((r) => g(r, n, t));
  if (e !== null && typeof e === "object") {
    let r = {};
    for (let [s, o] of Object.entries(e))
      if (s === "__proto__") n.protoKeys++;
      else r[s] = g(o, n, t);
    return r;
  }
  return e;
}
var P = "tengu_vast_treehouse",
  C = "tengu_plaid_sextant";
function ozo(e, n) {
  return E(ba(e), n, e);
}
function E(e, n, t) {
  if (Array.isArray(n) || !(Men(e) || e.startsWith(Mo(ym))) || !X(P, { safe: !0 })) return;
  let r = m(
      n,
      "inputSchema" in t ? t.inputSchema : void 0,
      t.inputJSONSchema,
      "inputSchema" in t ? t.streamedInputRepairExemptKeys?.() : void 0,
    ),
    s = Object.keys(n).find((u) => {
      let d = n[u];
      return (
        typeof d === "string" &&
        typeof r[u] === "object" &&
        (d.includes("\\") || n6s(d) !== y(r[u]))
      );
    });
  if (s !== void 0) return { jsonTextKey: s, isList: Array.isArray(r[s]) };
  let o = Array.isArray(r.actions) ? r.actions : [],
    a = o.findIndex((u) => S(u) !== void 0),
    c = S(a === -1 ? r : o[a]);
  return c === void 0 ? void 0 : { ...c, action: a === -1 ? void 0 : a + 1 };
}
function n6s(e) {
  let n = "";
  for (let t = 0; t < e.length; ) {
    let r = e.charAt(t);
    if (
      r === " " ||
      r ===
        `
` ||
      r === "\r" ||
      r === "\t"
    ) {
      t++;
      continue;
    }
    if (r !== '"') {
      (n += r), t++;
      continue;
    }
    let s = t + 1;
    while (s < e.length && e[s] !== '"') s += e[s] === "\\" ? 2 : 1;
    if (s >= e.length) return;
    let o;
    try {
      o = di(e.slice(t, s + 1));
    } catch {
      return;
    }
    if (typeof o !== "string") return;
    (n += ts(o)), (t = s + 1);
  }
  return n;
}
var K = /\\u(?:00[2-6][0-9a-fA-F]|007[0-9a-eA-E]|202[89])/;
function S(e, n = !1) {
  if (typeof e === "string") {
    let t = (n ? /\\u[0-9a-fA-F]{4}/ : K).exec(e)?.[0];
    return t === void 0 ? void 0 : { escape: t, namesHosts: n };
  }
  if (!Array.isArray(e) && !k(e)) return;
  for (let [t, r] of Object.entries(e)) {
    let s = S(r, n || t === "url" || t === "domains");
    if (s !== void 0) return s;
  }
  return;
}
var Jhe = go(td, dZ),
  Kst = "@parent",
  Qhe = "@find",
  o6s = 22,
  L = new RegExp(`^[\\w.-]{${o6s}}$`),
  B = new RegExp(`(?=(?:session|cse|sesn)_((?:staging_|local_)?01[\\w.-]{${o6s}}))`, "g"),
  J = 1000,
  W = /^.{1,300}$/u,
  Oma = ["now", "next", "later"],
  F = new Set(["to", "message", "summary", "notify_when_idle", "options"]),
  U = new Set(["priority", "session_name"]),
  Ima = [
    ...["session_", "cse_"].flatMap((e) =>
      ["", "staging_", "local_"].flatMap((n) =>
        [
          { strip: "", inBrackets: !1 },
          { strip: "bridge:", inBrackets: !1 },
          { strip: "", inBrackets: !0 },
        ].map((t) => ({ ...t, address: `${t.strip}${e}${n}01`, isPrefix: !0 })),
      ),
    ),
    ...[Kst, Qhe].map((e) => ({ address: e, isPrefix: !1, strip: "", inBrackets: !1 })),
  ].map((e) => ({
    ...e,
    tool: Jhe,
    targetKey: e.address === Qhe ? void 0 : "session_id",
    messageKey: "message",
  }));
function Vst(e) {
  return Ima.find((n) => {
    let t = O(e, n);
    return n.isPrefix
      ? t.startsWith(n.address) && L.test(t.slice(n.address.length))
      : t === n.address;
  });
}
function O(e, { inBrackets: n }) {
  if (!n) return e;
  let t = e.lastIndexOf(" [");
  return t >= 0 && e.endsWith("]") ? e.slice(t + 2, -1) : "";
}
function Ywt(e) {
  if (e.name !== vn || !k(e.input)) return;
  let { to: n, message: t, summary: r = "", notify_when_idle: s = !1 } = e.input,
    o = e.input.options ?? {};
  if (
    typeof n !== "string" ||
    !W.test(n) ||
    typeof t !== "string" ||
    t.trim() === "" ||
    typeof r !== "string" ||
    r.length > J ||
    oA(s) !== !1 ||
    !Object.keys(e.input).every((d) => F.has(d)) ||
    !k(o) ||
    !Object.keys(o).every((d) => U.has(d))
  )
    return;
  let a = Vst(n),
    c = Oma.find((d) => d === o.priority),
    u =
      typeof o.session_name === "string" && o.session_name.trim() !== "" ? o.session_name : void 0;
  return a === void 0 ||
    c !== o.priority ||
    u !== o.session_name ||
    (a.targetKey === void 0 && u === void 0)
    ? void 0
    : {
        name: a.tool,
        input: {
          ...(a.targetKey !== void 0 && { [a.targetKey]: O(n, a).slice(a.strip.length) }),
          [a.messageKey]: t,
          ...Object.fromEntries(
            Object.entries(o).flatMap(([d, f]) => (typeof f === "string" ? [[d, f]] : [])),
          ),
        },
      };
}
function M2r(e, n) {
  if (e.name !== Jhe || !k(e.input) || !k(n)) return;
  let t = e.input,
    r = {
      name: vn,
      input: {
        ...n,
        ...(n.message !== t.message &&
          "summary" in n && { summary: qwt(n.summary, { logRepairs: !1 }) }),
        message: t.message,
      },
    },
    s = Ywt(r);
  return s?.name === e.name &&
    Object.keys(t).every((o) => t[o] === s.input[o]) &&
    Object.keys(s.input).every((o) => Object.hasOwn(t, o))
    ? r
    : void 0;
}
function eNe(e) {
  let { content: n } = e.message,
    t = e.wireToolInputs;
  if (!k(t) || !Array.isArray(n)) return n;
  let r;
  for (let s = 0; s < n.length; s++) {
    let o = n[s];
    if (o?.type !== "tool_use" || !Object.hasOwn(t, o.id)) continue;
    let a = M2r(o, t[o.id]);
    if (a !== void 0) (r ??= n.slice()), (r[s] = { ...o, ...a });
  }
  return r ?? n;
}
function jYe(e) {
  let { content: n } = e.message,
    t = eNe(e);
  return t === n ? [] : t.flatMap((r, s) => (r !== n[s] && r.type === "tool_use" ? [r.id] : []));
}
function r6s(e) {
  let { session_id: n, to: t, message: r, priority: s, session_name: o } = k(e) ? e : {},
    a = !n && !t && typeof o === "string" ? Qhe : n,
    c = typeof a === "string" ? a : "",
    u = [...c.matchAll(B)].map(([, f]) => f),
    d = (u.length > 0 ? u : ["01"])
      .flatMap((f) => [`session_${f}`, `cse_${f}`])
      .flatMap((f) => [f, `bridge:${f}`]);
  return [u.length === 0 || d.includes(c) ? a : `session_${u.at(-1)}`, a, ...d].map((f) => ({
    to: f,
    message: r,
    ...((s !== void 0 || o !== void 0) && {
      options: { ...(s !== void 0 && { priority: s }), ...(o !== void 0 && { session_name: o }) },
    }),
    recipient: f,
    recipient_kind: "session",
  }));
}
export {
  meo,
  xma,
  Ped,
  Oed,
  Pma,
  qwt,
  ozo,
  n6s,
  Jhe,
  Kst,
  Qhe,
  o6s,
  Oma,
  Ima,
  Vst,
  Ywt,
  M2r,
  eNe,
  jYe,
  r6s,
};
