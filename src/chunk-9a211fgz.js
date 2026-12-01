// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { yo, mA } from "/$bunfs/root/chunk-wk2fs3n6.js";
var xs = {};
yo(xs, { default: () => xs, register: () => iI });
var Xo =
  /^(?:<[a-z-]+\/>\n)*(?:<((?:persisted|truncated)-output)>[^]*<\/\1>|\[Old tool result content cleared\])$/;
var vl = /^(0|false|no|off)$/i;
var jl = /^(1|true|yes|on)$/i;
var us = /^mcp__(?!easel__|claude-artifacts__publish_files$)/;
var At = /[^\w-]/;
var M = (e) => typeof e === "object" && e !== null && !Array.isArray(e);
function ds(e, t) {
  if (t === "[]") return Array.isArray(e) ? e : [];
  if (t === "*") return M(e) ? Object.values(e) : [];
  let o = Array.isArray(e) && e[Number(t)] !== void 0,
    r = M(e) && e[t] !== void 0;
  return o ? [e[Number(t)]] : r ? [e[t]] : [];
}
function S(e, t = "") {
  let o = [e];
  for (let r of t.split(".").filter((s) => s !== "")) o = o.flatMap((s) => ds(s, r));
  return o;
}
function W(e, t = "") {
  return typeof e === "string"
    ? e || t
    : S(e, "[].text")
        .filter((r) => typeof r === "string")
        .join(`
`) || t;
}
function cs(e) {
  let t = e.text ?? "",
    o = W(e.result, t),
    r = t.includes(o.trim()) || (Xo.test(t) && !Xo.test(o));
  return {
    id: e.tool_use_id,
    tool: e.tool,
    input: e.input,
    storedResult: e.result,
    text: r ? o : t,
    readText: t,
  };
}
function Rt(e) {
  return (Array.isArray(e) ? e.flatMap((o) => o.toolUses) : []).flatMap((o) =>
    o.text === void 0 || o.isError ? [] : [cs(o)],
  );
}
var Jl = 24;
var Vl = 4;
var Zl = 24;
var bt = 8;
var ql = 40;
var Ql = 4;
var ex = 40;
var je = 3;
var ys = 10;
var P = {
  line: { label: "line chart", plural: "series", defaultCount: bt, maxCount: bt },
  columns: { label: "column chart", plural: "series", defaultCount: Vl, maxCount: Ql },
  sparks: { label: "sparklines", plural: "series", defaultCount: Zl, maxCount: ex },
  bars: { label: "bar chart", plural: "bars", singular: "bar", defaultCount: Jl, maxCount: ql },
  share: { label: "share bar", plural: "parts", singular: "part", defaultCount: bt, maxCount: bt },
};
function zo(e, t) {
  let { plural: o, singular: r = o } = P[e];
  return `${t.toLocaleString("en-US")} ${t === 1 ? r : o}`;
}
var sx = 40;
var Ts = 12;
var Ss = { type: "array", items: { type: "string" } };
var It = {
  type: "object",
  additionalProperties: !1,
  properties: {
    data: {
      anyOf: [{ type: "string" }, { type: "array", items: { type: "object" } }],
      description:
        "Leave it out to chart the tool result just before this call, as it is: do not type a result again. Where it holds several tables, x and y pick the one with those columns. Or the id of an earlier result, as a refusal lists them. Or the table itself, as records or as text, only for numbers no tool returned.",
    },
    x: {
      type: "string",
      description: "the column along the chart: times, or the categories of bars",
    },
    form: {
      enum: ["line", "columns", "bars", "sparks", "share"],
      description:
        "if left out, a line over times and bars over names. line, columns and sparks need times in x: over names they are drawn as bars. columns stand on zero, one per day, month or other even step. sparks are a small row for each series, on one scale: for many series. bars are horizontal, one per category. share is the parts of a whole as one bar, what a pie shows: its values are summed",
    },
    y: {
      ...Ss,
      description: `the value columns. Lines share a plot where they have one unit and their largest values are within ${ys} times of each other, columns only where they stack. ${je} plots at most, and the rest are named`,
    },
    by: {
      ...Ss,
      description:
        "columns that split the rows into series. With combine and no by, nothing is split",
    },
    combine: {
      enum: ["sum", "mean", "max", "min"],
      description:
        'how rows that share an x, and a series, become one. "sum" also says the values add, which turns on totals and shares, and stacks columns',
    },
    top: {
      type: "integer",
      minimum: 1,
      description: `how many to draw: ${P.bars.defaultCount} bars if left out and ${P.bars.maxCount} at most, ${P.line.maxCount} lines at most, ${P.sparks.defaultCount} sparks and ${P.sparks.maxCount} at most, ${P.share.maxCount} parts of a share beside one for the rest, ${P.columns.maxCount} series of columns where they stack, else ${je}. The largest are kept, largest first, and the rest are counted`,
    },
    unit: {
      type: "string",
      description: "ms, KB, %, $: what bare numbers are in. Values that carry a unit keep it",
    },
    zone: {
      enum: ["utc", "local"],
      description:
        "the zone that times are shown in, utc if left out. Times that name no zone are shown as written",
    },
    log: {
      type: "boolean",
      description: "a log scale, for lines. Values at or below zero are counted and left out",
    },
    marks: {
      type: "array",
      maxItems: Ts,
      items: {
        type: "object",
        additionalProperties: !1,
        required: ["at"],
        properties: {
          at: { type: "string", description: "a time, spelled as in x" },
          label: { type: "string", description: "short" },
        },
      },
      description: `events on a chart over time, ${Ts} at most: a rule and a label each. One outside the times drawn is said instead`,
    },
    title: { type: "string", description: "short" },
  },
};
var Y = (e, t) => `${e.toLocaleString("en-US")} ${e === 1 ? t : `${t}s`}`;
function Nt(e, t, o) {
  let r = e.length - t;
  return r > 0 ? [...e.slice(0, t), `and ${Y(r, o)}`] : e;
}
var ix = /[\s\u{115F}\u{1160}\u{2800}\u{3164}\u{FFA0}]+/gu;
var lx = /[\uD800-\uDBFF]$/;
var xx = /\s*[\n\r\u{2028}\u{2029}\u0085][^]*$/u;
var ux = / +/g;
var Jo = /^[ -~]*$/;
var cx = /[\p{L}\p{N}]/u;
var hx = /[\p{C}\u{FE00}-\u{FE0F}]/gu;
var Tx = /[\p{Cc}\u{E0000}-\u{E007F}\u{202A}-\u{202E}\u{2066}-\u{2069}]/gu;
var Sx = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u{20E3}/u;
var Ox = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\u{FE0F}|\u{20E3}/u;
var _x = new RegExp(
  "[" +
    String.raw`\u{1100}-\u{115F}\u{2329}\u{232A}\u{2630}-\u{2637}` +
    String.raw`\u{268A}-\u{268F}\u{2E80}-\u{303E}` +
    String.raw`\u{3041}-\u{A4C6}\u{A960}-\u{A97C}\u{AC00}-\u{D7A3}` +
    String.raw`\u{F900}-\u{FAFF}\u{FE10}-\u{FE19}\u{FE30}-\u{FE6B}` +
    String.raw`\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}\u{16FE0}-\u{18DF2}` +
    String.raw`\u{1AFF0}-\u{1B2FB}\u{1D300}-\u{1D376}\u{1F200}-\u{1F265}` +
    String.raw`\u{17A4}\u{17D8}\u{261D}\u{26F9}\u{270C}\u{270D}\u{2E3A}` +
    String.raw`\u{2E3B}\u{1F3CB}\u{1F3CC}\u{1F574}\u{1F575}\u{1F590}` +
    String.raw`\u{1F93B}\u{1F946}` +
    String.raw`\u{20000}-\u{3FFFD}` +
    "]",
  "u",
);
var Cx = new RegExp(
  "[" +
    String.raw`\p{Mn}\p{Me}\u{1160}-\u{11FF}\u{200B}-\u{200F}` +
    String.raw`\u{D7B0}-\u{D7FB}` +
    "]",
  "u",
);
var Mt = "\u2026";
function Os(e, t) {
  return e.length > t ? e.slice(0, t).replace(lx, "") + Mt : e;
}
var Rx,
  bx = { segment: (e) => (Rx ??= new Intl.Segmenter("en")).segment(e) };
function Re(e) {
  return Jo.test(e) ? e.split("") : Array.from(bx.segment(e), (o) => o.segment);
}
var Mx = 1.5;
var wx = 120;
var Vo = 1;
var Px = 2;
var Fx = 2;
var Ux = 2;
var Cs = (e, t) => e.reduce((o, r) => (t(r) ? o + 1 : o), 0);
var D = (e) => [...new Set(e).values()];
function J(e, t) {
  let o = [],
    r = [];
  for (let l of e) o.push(l), r.push(t(l));
  let s = [...new Set(r).values()],
    p = new Map(s.map((l, u) => [l, u])),
    m = r.map((l) => p.get(l) ?? 0),
    n = s.map(() => 0);
  for (let l of m) n[l] = (n[l] ?? 0) + 1;
  let i = [],
    a = 0;
  for (let l of n) i.push(a), (a += l);
  let f = [...i],
    x = [...o];
  for (let [l, u] of o.entries()) {
    let d = m[l] ?? 0,
      y = f[d] ?? 0;
    (x[y] = u), (f[d] = y + 1);
  }
  return new Map(
    s.map((l, u) => {
      let d = i[u] ?? 0;
      return [l, x.slice(d, d + (n[u] ?? 0))];
    }),
  );
}
var fe = (e) => [...Array.from({ length: e }).keys()];
function Zo(e, t, o) {
  let r = [],
    s = o;
  for (let p of e) (s += t(p)), r.push({ part: p, end: s });
  return r;
}
function v(e) {
  let t = e.reduce((r, s) => r + s, 0),
    o = e.reduce((r, s) => r + Math.abs(s), 0);
  return Math.abs(t) > e.length * Number.EPSILON * o ? t : 0;
}
function qo(e, t, o) {
  let r = [],
    s = 0;
  for (let p of e) {
    if (((s += o(p)), s > t)) break;
    r.push(p);
  }
  return r;
}
function B(e, t) {
  let o = [],
    r = t.values();
  for (let s of e) {
    let p = r.next();
    if (p.done) break;
    o.push([s, p.value]);
  }
  return o;
}
function F(e) {
  if (Jo.test(e)) return e.length;
  let o = 0;
  for (let r of Re(e))
    if (Ox.test(r)) o += Fx;
    else for (let p of r) if (!Cx.test(p)) o += _x.test(p) ? Ux : 1;
  return o;
}
function V(e, t) {
  if (F(e) <= t) return e;
  if (t < Vo) return "";
  let r = Re(e),
    s = Math.ceil((t - Vo) / Px);
  return (
    qo(r, s, F).join("") +
    Mt +
    qo(r.toReversed(), t - Vo - s, F)
      .toReversed()
      .join("")
  );
}
function Ls(e) {
  let t = Sx.test(e);
  return e.replace(t ? Tx : hx, "");
}
function pe(e, t = wx) {
  let o = Os(e, t * Mx)
      .trim()
      .replace(xx, Mt)
      .replace(ix, " "),
    r = Jo.test(o);
  return V((r ? o : Re(o).map(Ls).join("")).replace(ux, " ").trim(), t);
}
function kt(e) {
  let t = new Map();
  return JSON.parse(JSON.stringify(e), (o, r) => {
    if (typeof r !== "string") return r;
    let p = t.get(r) ?? pe(r);
    return (t.set(r, p), p);
  });
}
var Es = (e, t) => `${Mt}${[...e].slice(t).join("")}`;
function Xx(e, t) {
  let [o = [], ...r] = e.map((m) => [...m]),
    s =
      o
        .slice(
          0,
          Math.max(
            0,
            o.findIndex((m, n) => r.some((i) => i[n] !== m)),
          ),
        )
        .findLastIndex((m) => !cx.test(m)) + 1,
    p = s > 0 && e.some((m) => F(m) > t);
  return e.map((m) => V(p ? Es(m, s) : m, t));
}
function Pt(e, t, o = t) {
  let r = [""];
  for (let s of e.split(" ")) {
    let p = V(s, o),
      m = `${r.at(-1)} ${p}`.trimStart();
    F(m) <= t || m === p ? (r[r.length - 1] = m) : r.push(p);
  }
  return r;
}
var As = (e, t) => (Object.hasOwn(e, t) ? e[t] : void 0);
var Rs =
  (e) =>
  ([t, o]) => {
    let r = As(e.properties, t);
    return r
      ? e.errorsAt(o, r, `${e.prefix}${t}`).map((s) => `${s} (${r.description})`)
      : [e.prefix + pe(t, sx) + ` is not a field: those are ${e.fieldNames}`];
  };
var bs = (e) => (e === null ? "null" : typeof e);
var Is = (e) => (Number.isInteger(e) ? "integer" : bs(e));
var Ns = (e) => (Array.isArray(e) ? "array" : Is(e));
function mt(e, t, o) {
  let { anyOf: r, items: s, properties: p, required: m = [] } = t;
  if (r?.some((y) => mt(e, y, o).length === 0)) return [];
  if (r) return [`${o} must be ${r.map((y) => y.type).join(" or ")}`];
  if (t.enum?.some((y) => y === e)) return [];
  if (t.enum) return [`${o} must be one of ${t.enum.join(", ")}`];
  let a = Ns(e);
  if (t.type !== a) return [`${o || "the call"} must be ${t.type}, not ${a}`];
  if (typeof e === "number" && e < (t.minimum ?? -1 / 0))
    return [`${o} must be at least ${t.minimum}`];
  if (Array.isArray(e) && e.length > (t.maxItems ?? 1 / 0))
    return [`${o} must hold at most ${t.maxItems}`];
  if (Array.isArray(e) && s) return e.flatMap((y, g) => mt(y, s, `${o}[${g}]`));
  if (!(M(e) && p !== void 0)) return [];
  let d = o === "" ? "" : `${o}.`;
  return [
    ...m.filter((y) => !Object.hasOwn(e, y)).map((y) => `${d}${y} is missing`),
    ...Object.entries(e).flatMap(
      Rs({ properties: p, prefix: d, fieldNames: Object.keys(p).join(", "), errorsAt: mt }),
    ),
  ];
}
var Qo = (e) => mt(e, It, "");
var tu = (e) => Qo(e).length === 0;
var ou = "easel made an auto chart from this result. Chart it again only for a different chart.";
var ru =
  "Not drawn. easel failed on this call. The fault is its own, and the same call will fail again.";
var su =
  "Not drawn. The session keeps no conversation for this call, and every call made here will be refused.";
var ie = "mcp__easel__chart";
var pu = "Not drawn. This organization's policy withholds easel, and every call will be refused.";
var mu = `If a tool named ${ie} is available, call it when numbers over time or across categories would be clearer as a chart.`;
var nu = 1000000000000000000000000;
var au = 0.000000000000000000000001;
var er = 7;
var tr = 1000;
var ws = 86400;
var ks = 3600;
var Ps = 60;
var Ds = 0.001;
var Fs = 0.000001;
var xu = 2;
var or = 1e9;
var He = 1024;
var rr = 1e6;
var $e = 1000;
var sr = 1000000000000;
var Us = 0.000001;
var cu = 0.001;
var yu = 0.000000001;
var hu = 100;
var Tu = 1000000000000000;
var Bs = 4;
var gu = 4;
var _u = 60;
var Cu = 60000;
var K = (e) => ({ kind: "unread", why: e });
var Ws = (e, t) => ({ kind: "number", value: e, unit: e === 0 ? null : t });
function de(e, t) {
  let o = Math.abs(e);
  if (!(o <= nu)) return K("too large");
  return o > 0 && o < au ? K("too small") : Ws(e, t);
}
var bu = !0;
var Nu = !1;
var nt = He * He;
var at = nt * He;
var Pu = 6;
var Fu = 30.44;
var Uu = 365.25;
var Bu = 3600000;
var Wu = 60000;
var Ke = 2;
var Ge = 86400000;
var ju = 2;
var vs = 2;
var $u = 2;
var Gu = 6;
var zu = 0.5;
var Ju = 5;
var Vu = 2;
var js = 5;
var mr = 1000;
var qu = 2;
var nr = 1;
var Hs = 0;
var ed = 3;
var od = 3;
var rd = 7;
function $s(e) {
  let t = new Map();
  return (o) => {
    let r = t.get(o) ?? e(o);
    return (t.set(o, r), r);
  };
}
var ar = $s(
  (e) => new Intl.DateTimeFormat("sv-SE", { timeZone: e, dateStyle: "short", timeStyle: "medium" }),
);
function R(e, t) {
  let o = e - Math.floor(e / mr) * mr;
  if (t === "UTC") {
    let a = new Date(e);
    return [
      a.getUTCFullYear(),
      a.getUTCMonth(),
      a.getUTCDate(),
      a.getUTCHours(),
      a.getUTCMinutes(),
      a.getUTCSeconds(),
      o,
    ];
  }
  let [r = 0, s = 1, p = 1, m = 0, n = 0, i = 0] = ar(t).format(e).split(/[- :]/, Pu).map(Number);
  return [r, s - 1, p, m, n, i, o];
}
var be = [
  { fieldIndex: 0, typicalMs: Uu * Ge, counts: [1, 2, 5, 10, 20, 50, 100] },
  { fieldIndex: 1, typicalMs: Fu * Ge, counts: [1, 3, 6] },
  { fieldIndex: 2, typicalMs: Ge, counts: [1, 2, 4, 7, 14] },
  { fieldIndex: 3, typicalMs: Bu, counts: [1, 2, 3, 6, 12] },
  { fieldIndex: 4, typicalMs: Wu, counts: [1, 2, 5, 10, 15, 30] },
  { fieldIndex: 5, typicalMs: mr, counts: [1, 2, 5, 10, 15, 30] },
];
var fd = !0;
var ld = !0;
var Z = (e) => Date.UTC(e[0] ?? 0, ...e.slice(1));
function Xe(e, t) {
  let o = new Date(Z(R(e, t))).getUTCDay();
  return o === 0 || o === Gu;
}
var ir = (e, t) => Math.floor((Z(R(e, t)) / Ge + od) / rd);
var Ks = (e, t) => ir(e.at(-1) ?? 0, t) - ir(e[0] ?? 0, t) >= $u && !e.some((o) => Xe(o, t));
var Gs = (e) => (t) => (e.untilMs > e.fromMs ? (t - e.fromMs) / (e.untilMs - e.fromMs) : zu);
var Xs = (e, t) => (o) => {
  let r = t.get(o) ?? e.periodStarts.findLastIndex((p) => p <= o),
    s = e.periodStarts[r] ?? e.axisSpan.fromMs;
  return (
    (r + (o - s) / ((e.periodStarts[r + 1] ?? e.axisSpan.untilMs) - s)) / e.periodStarts.length
  );
};
function Dt(e) {
  return e.periodStarts.length > 0
    ? Xs(e, new Map(e.periodStarts.map((o, r) => [o, r])))
    : Gs(e.axisSpan);
}
var zs = [0, 0, 1, 0, 0, 0, 0];
var Ys = (e) => (t) => e.some((o) => o >= t.fieldIndex);
var _d = (e, t) => ({
  unit: be.findLast(Ys(e.map((o) => R(o, t).findLastIndex((r, s) => r !== zs[s])))) ?? be[js],
  count: 1,
  skipsWeekends: !1,
});
var Ft = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
var Ut = (e, t) => (t.zone === "UTC" ? 0 : Z(R(e, t.zone)) - e);
function lr(e, t) {
  let o = Z(e),
    r = o - Ut(o - Ge, t),
    s = o - Ut(r, t);
  return s + Ut(s, t) === o ? s : Math.max(r, s);
}
function Bt(e) {
  let { start: t, step: o } = e,
    { fieldIndex: r } = o.unit,
    s = [],
    p = t[r] ?? 0,
    m = lr(t, e);
  while (m <= e.untilMs) {
    if (m > (s.at(-1) ?? -1 / 0)) s.push(m);
    (p += o.count), (m = lr(t.with(r, p), e));
  }
  return s;
}
var Vs = (e) => (t) => e.has(t);
var le = (e) => e.unit.typicalMs * e.count;
var Zs = (e, t) => ({
  start: R(t.fromMs, t.zone),
  step: e,
  untilMs: t.untilMs + ju * le(e),
  zone: t.zone,
});
function qs(e, t, o) {
  let r = Bt(Zs(t, o));
  if (!e.every(Vs(new Set(r)))) return null;
  let p = r.filter((m) => m <= o.untilMs);
  return { step: t, periodStarts: p, endMs: r[p.length] ?? o.untilMs };
}
var Qs = (e, t) => (e < Ge ? ["UTC"] : ["UTC", t]);
var ep = (e, t) => (o) => e[o.fieldIndex] !== t[o.fieldIndex];
var tp = (e, t, o) => ({ fromMs: e, untilMs: t, zone: o });
var op = (e) => e.toSorted((t, o) => t - o)[Math.floor(e.length / vs)] ?? 0;
function rp(e, t, o) {
  let r = Math.max(1, Math.round(t / e.typicalMs)),
    s = o && e.fieldIndex === Ke && r === 1;
  return { unit: e, count: r, skipsWeekends: s };
}
function sp(e, t, o) {
  let r = e[0],
    s = e.at(-1);
  if (!(r !== void 0 && s !== void 0 && e.length >= Vu)) return null;
  let m = e.slice(1).map((f, x) => f - (e[x] ?? f)),
    n = op(m);
  if ((s - r) / n > e.length * Ju) return null;
  let a = e[m.indexOf(n)] ?? r;
  for (let f of Qs(n, t)) {
    let x = be.findLast(ep(R(a, f), R(a + n, f)));
    if (!x) return null;
    let l = rp(x, n, o),
      u = qs(e, l, tp(r, s, f));
    if (u)
      return { ...u, periodStarts: u.periodStarts.filter((d) => !(l.skipsWeekends && Xe(d, t))) };
  }
  return null;
}
var pp = (e) => (t, o) => t !== e[o];
function mp(e, t) {
  let o = e.dataSpan,
    r = R(o.fromMs, o.zone),
    s = r.findIndex(pp(R(o.untilMs, o.zone)));
  return {
    zone: o.zone,
    areTicks: !fd,
    fieldsBefore: R(t, o.zone).slice(0, s === -1 ? r.length : s),
  };
}
function ft(e, t, o) {
  let { fieldIndex: r } = t.unit,
    s = [],
    p = o.fieldsBefore;
  for (let m of e) {
    let n = R(m, o.zone),
      [i, a, f, x, l, u] = n,
      d = i !== p[Hs],
      y = r >= nr && (r <= Ke || d || a !== p[nr] || f !== p[Ke]),
      g = r === Hs || d,
      T = r > Ke && !(o.areTicks && y && x === 0 && l === 0 && u === 0),
      O = [];
    if (y) {
      let C = r === nr;
      O.push(C ? `${Ft[a]}` : `${Ft[a]} ${f}`);
    }
    if (g) O.push(String(i));
    if (T) {
      let C = r === js;
      O.push((C ? [x, l, u] : [x, l]).map((b) => String(b).padStart(qu, "0")).join(":"));
    }
    s.push(O.join(" ")), (p = n);
  }
  return s;
}
var np = (e, t) => ft([t], e.precision, mp(e, t))[0] ?? "";
var ap = (e, t) => ({ unit: e, count: t, skipsWeekends: !1 });
var fp = be.flatMap((e) => e.counts.map((t) => ap(e, t))).toSorted((e, t) => le(e) - le(t));
function ip(e, t) {
  return t.unit.fieldIndex === Ke ? e : e - (e % t.count);
}
var lp = (e, t) => ({ zone: e.zone, areTicks: ld, fieldsBefore: t });
var xp = (e, t, o) => ({
  start: [...e.slice(0, t.unit.fieldIndex), ip(e[t.unit.fieldIndex], t)],
  step: t,
  untilMs: o.untilMs,
  zone: o.zone,
});
var up = (e, t) => (o, r) => {
  let s = e[r] ?? "",
    p = t.columnOf(o);
  return {
    text: s,
    column: p,
    start: Math.min(
      Math.max(0, p - (t.areCentred ? Math.floor((s.length - 1) / vs) : 0)),
      t.columns - s.length,
    ),
  };
};
var dp = (e, t) => (o, r) => {
  let s = o.map(up(ft(o, r, e), t));
  return s.every(
    (m, n) => m.start >= 0 && m.start + m.text.length + ed <= (s[n + 1]?.start ?? 1 / 0),
  )
    ? s
    : [];
};
function Yd(e, t, o) {
  let r = R(e.fromMs, e.zone),
    s = dp(lp(e, r), o);
  for (let p of fp) {
    if (le(p) < le(t) || (e.untilMs - e.fromMs) / le(p) > o.columns) continue;
    let n = s(
      Bt(xp(r, p, e)).filter(
        (a) => a >= e.fromMs && !(t.skipsWeekends && p.unit.fieldIndex === Ke && Xe(a, e.zone)),
      ),
      p,
    );
    if (n.length > 0) return n;
  }
  return s([e.fromMs], t);
}
var xr = `(?:${Ft.join("|")})[a-z]*`;
var cp = new RegExp(
  String.raw`^(?:\d{1,2}([./-])\d{1,2}\1\d{4}\b|\d{1,2}/\d{1,2}/\d{2}\b|` +
    String.raw`\d{1,2}[./]\d{4}\b|${xr} \d{1,2}$|` +
    String.raw`\d{1,2} ${xr}$)`,
);
var ur = (e) => cp.test(String(e ?? "").trim());
var rc =
  String.raw`(?<hour>\d\d):(?<minute>\d\d)` + String.raw`(?::(?<second>\d\d)(?<fraction>\.\d+)?)?`;
var sc = String.raw`\s?(?<zone>Z|UTC|GMT|[-+]\d\d(?::?\d\d)?)` + String.raw`(?: UTC)?`;
var yp = /^(?:--?|null|none|nan|n\/a|na|\\n|[-+]inf)?$/i;
var mc = new RegExp(
  String.raw`^(?:(?<days>\d+)d ?)?(?:(?<hours>\d+)h ?)?` +
    String.raw`(?:(?<minutes>\d+)m ?)?(?:(?<seconds>[\d.]+)s)?$`,
);
var nc = /^-?\d+(?:\.\d+)?$/;
var fc = /^[\d.E+]+$/;
var ic = /^(?<year>\d{4})-?W(?<week>\d\d)(?:-?(?<weekday>[1-7]))?$/;
var xc = /^(?<sign>[-+])(?<hours>\d\d):?(?<minutes>\d\d)?$/;
var hp = { days: ws, hours: ks, minutes: Ps, seconds: 1 };
var Tp = new Map(Object.entries({ k: $e, K: $e, M: rr, B: or, T: sr }));
var dr = at * He;
var Sp = [
  ["", { k: $e, K: $e, M: rr, G: or, T: sr, short: 1, none: 1 }],
  ["B", { B: 1, kB: $e, KB: $e, MB: rr, GB: or, TB: sr, PB: Tu }],
  ["B", { Ki: He, Mi: nt, Gi: at, Ti: dr }],
  ["B", { KiB: He, MiB: nt, GiB: at, TiB: dr }],
  ["B", { bytes: 1, decbytes: 1 }],
  ["s", { ns: yu, us: Us, \u{b5}s: Us, ms: cu, s: 1 }],
  ["s", { min: Ps, h: ks, d: ws }],
  ["%", { "%": 1, percent: 1, percentunit: hu }],
];
var Wt = new Map(
  Sp.flatMap(([e, t]) => Object.entries(t).map(([o, r]) => [o, { unit: e, size: r }])),
);
function gp(e, t) {
  let { unit: o, size: r } = Wt.get(t) ?? { unit: t, size: 1 };
  return de(e * r, o);
}
function cr(e, t, o) {
  return o !== void 0 ? de(e * (Tp.get(t) ?? 1), o) : gp(e, t);
}
function Op(e) {
  let { sign: t, currency: o, suffix: r = "" } = e,
    { integer: s = "0", fraction: p = "", exponent: m = "0" } = e,
    n = Number(`${s.replaceAll(",", "")}${p}e${m}`);
  return cr(t === "" || t === "+" ? n : -n, r, o);
}
var _c = String.raw`(?=\.?\d)(?<integer>\d{1,3}(?:,\d{3})+|\d+)?` + String.raw`(?<fraction>\.\d+)?`;
var Cc = String.raw`(?:e(?<exponent>[-+]?\d+))?`;
var Lc = String.raw(
  mA([
    "^(?<sign>[-+\u2212(]?)(?<currency>[$\u20AC\xA3\xA5])?",
  ])`^(?<sign>[-+\u2212(]?)(?<currency>[$\u20AC\u00A3\u00A5])?`,
);
var Ec =
  String.raw`(?<space>\s?)` +
  String.raw(
    mA(["(?<suffix>[a-z\xB5%]*(?:\\/[a-z]+)?)\\)?$"])`(?<suffix>[a-z\u00B5%]*(?:\/[a-z]+)?)\)?$`,
  );
var yr =
  'Times are read as ISO 8601 (2026-09-07, 2026-W37), epoch numbers, "7 Sep 2026" or "Sep 7, 2026"';
var Cp = new RegExp(Lc + _c + Cc + Ec, "i");
function Ie(e, t = !1) {
  if (typeof e === "number") return de(e, "");
  let r = String(e ?? "").trim();
  if (nc.test(r)) return de(Number(r), "");
  if (yp.test(r)) return { kind: "empty", why: "empty" };
  let m = mc.exec(r)?.groups ?? {},
    n = Object.entries(hp)
      .filter(([l]) => m[l] !== void 0)
      .map(([l, u]) => Number(m[l]) * u);
  if (n.length >= xu) return de(v(n), "s");
  let a = Cp.exec(r)?.groups;
  if (!a) return K("not a number");
  let [f = ""] = (a.suffix ?? "").split("/");
  return a.space === "" && !t && f !== "" && !Wt.has(f) ? K("not a number") : Op(a);
}
var Lp = { 9: tr, 10: tr, 12: 1, 13: 1, 15: Ds, 16: Ds, 18: Fs, 19: Fs };
var ze = (e, t) => ({ kind: "time", ms: e, isZoned: t });
var Ep = (e) => (new Date(e).getUTCDay() + er - 1) % er;
var Ap = (e, t) => R(Z([e, 0, t + gu - 1]), "UTC")[0];
function Rp(e) {
  let t = Number(e.year),
    o = Number(e.week),
    r = Bs - Ep(Z([t, 0, Bs])) + (o - 1) * er;
  return o < 1 || Ap(t, r) !== t
    ? K("no such week")
    : ze(Z([t, 0, r + Number(e.weekday ?? 1) - 1]), Nu);
}
var bp = (e) => (t, o) => t !== e[o];
function Ip(e, t) {
  let o = xc.exec(t.zone ?? "")?.groups ?? {},
    r = Number(o.hours ?? 0) * _u + Number(o.minutes ?? 0);
  return ze(
    e - (o.sign === "-" ? -r : r) * Cu + Math.round(Number(t.fraction ?? "0") * tr),
    t.zone !== void 0,
  );
}
function Np(e) {
  let { year: t, month: o = "1", day: r = "1", monthName: s } = e,
    { hour: p = "0", minute: m = "0", second: n = "0" } = e,
    a = [t, s === void 0 ? Number(o) - 1 : Ft.findIndex((l) => s.startsWith(l)), r, p, m, n].map(
      Number,
    ),
    f = Z(a);
  return a.some(bp(R(f, "UTC"))) ? K("no such date") : Ip(f, e);
}
var vt = rc + `(?:${sc})?`;
var Mp = [
  String.raw`^(?<year>\d{4})(?:[-/](?<month>\d\d)(?:[-/](?<day>\d\d)` +
    String.raw`(?:[T ]${vt})?)?)?$`,
  String.raw`^(?:[A-Z][a-z]{2}, )?(?<day>\d{1,2}) ` +
    String.raw`(?<monthName>[A-Z][a-z]+) (?<year>\d{4})` +
    String.raw`(?: ${vt})?$`,
  String.raw`^(?<monthName>[A-Z][a-z]+) (?<day>\d{1,2}), (?<year>\d{4})` + String.raw`(?: ${vt})?$`,
  String.raw`^(?<year>\d{4})(?<month>\d\d)(?<day>\d\d)T` +
    String.raw`(?<hour>\d\d)(?<minute>\d\d)(?<second>\d\d)(?<zone>Z)$`,
].map((e) => new RegExp(e));
function ce(e) {
  let t = String(e ?? "").trim();
  if (yp.test(t)) return { kind: "empty", why: "empty" };
  let r = fc.test(t) ? Number(t) : NaN,
    s = Lp[String(Math.trunc(r)).length];
  if (!Number.isNaN(r) && s !== void 0) return ze(r * s, bu);
  for (let n of Mp) {
    let i = n.exec(t)?.groups;
    if (i) return Np(i);
  }
  let m = ic.exec(t)?.groups;
  return m ? Rp(m) : K("not a time");
}
var wp = `Draws one chart from data you already have, and answers with what was read, drawn and left out. The person sees the chart, not this answer: tell them the headline number and pass on the "note:" lines.
The data is a table under 64 KiB: JSON records, CSV, TSV, a markdown or SQL table, aligned shell output. Name x and y. You may leave them out where there is one way to read it: metric results from Prometheus, Grafana and Datadog (these may be charted unasked), one column of times beside nothing but numbers, or beside one column of names too where the times repeat, or one column of names beside one of numbers (bars). Nothing is guessed: a call that leaves a choice open is refused with the columns that were found, so call again. Rows are not counted or put in buckets of time: pass counts. ${yr}.
It reads no file, and no result that the host cut or saved to a file: query less. A file that a tool read comes with a number before each line: pass its rows as data, without the numbers.`;
var Gc = { name: "chart", description: wp, inputSchema: It };
function kp(e, t) {
  let o = Array.isArray(e) ? e : [],
    r = o.findLastIndex((m) => m.role === "user" && !m.toolResults?.length),
    s = o.slice(r + 1).flatMap((m) => m.toolUses),
    p = s.findIndex((m) => m.tool_use_id === t);
  return s.slice(0, p < 0 ? void 0 : p).some((m) => m.text === void 0 && m.tool !== ie);
}
async function hr(e, t, o) {
  let { agentId: r } = t,
    [s, ...p] = o,
    m = await e.session.messages(r ? { agentId: r } : {});
  if (s === void 0 || !kp(m, t.tool_use_id)) return Array.isArray(m) ? Rt(m) : void 0;
  return (await e.clock.sleep(s, { signal: t.signal }), hr(e, t, p));
}
var jt = (e) => ({ ...e, form: "bars", log: void 0 });
function he(e) {
  return typeof e === "string" || typeof e === "number" || typeof e === "boolean"
    ? e
    : e === void 0 || e === null
      ? null
      : JSON.stringify(e);
}
var Ht = (e, t) => e.map((o) => t.get(o) ?? null);
var $t = [
  { source: "tab-separated", pattern: /\t/ },
  { source: "pipe table", pattern: /[|\u2502]/ },
  { source: "CSV", pattern: /,/ },
  { source: "semicolon-separated", pattern: /;/ },
];
var Kt = (e) => Ie(e).kind === "unread" && ce(e).kind === "unread";
var Pp = "Grafana";
var Gt = "*";
var Tr = "value";
function Ye(e, t) {
  let [o] = S(e, t),
    r = M(o),
    s = o === void 0 || o === Gt;
  return r
    ? Object.entries(o).map(([p, m]) => [p, typeof m === "string" ? pe(m) : m])
    : s
      ? []
      : [[t, pe(String(o))]];
}
var Dp = 12;
var Je = [
  {
    name: "Prometheus",
    series: "[]",
    labels: ["metric"],
    time: "values.[].0",
    value: "values.[].1",
    isReadAtInstants: !0,
  },
  {
    name: "Datadog",
    series: "series.[]",
    labels: ["metric", "scope", "group", "functions"],
    time: "pointlist.[].0",
    value: "pointlist.[].1",
    isReadAtInstants: !1,
    unit: "unit.[].short_name",
  },
  {
    name: "named-series",
    series: "series.[]",
    labels: ["name"],
    time: "data.[].0",
    value: "data.[].1",
    isReadAtInstants: !1,
  },
  {
    name: "Datadog-buckets",
    series: "data.buckets.[]",
    labels: ["by"],
    time: "computes.*.[].time",
    value: "computes.*.[].value",
    isReadAtInstants: !1,
  },
  {
    name: "Graphite",
    series: "[]",
    labels: ["target"],
    time: "datapoints.[].1",
    value: "datapoints.[].0",
    isReadAtInstants: !1,
  },
  {
    name: "CloudWatch",
    series: "MetricDataResults.[]",
    labels: ["Label"],
    time: "Timestamps.[]",
    value: "Values.[]",
    isReadAtInstants: !1,
  },
  {
    name: "Cloud-Monitoring",
    series: "timeSeries.[]",
    labels: ["metric.labels"],
    time: "points.[].interval.endTime",
    value: "points.[].value.*",
    isReadAtInstants: !0,
  },
  {
    name: "Cost-Explorer",
    series: "",
    labels: [],
    time: "ResultsByTime.[].TimePeriod.Start",
    value: "ResultsByTime.[].Total.*.Amount",
    isReadAtInstants: !1,
    unit: "ResultsByTime.0.Total.*.Unit",
  },
];
var Fp = [
  ["expression"],
  ...Je.map((e) =>
    [e.series, e.time, e.value].flatMap((t) => t.split(".")).filter((t) => /^[a-z]\w*$/i.test(t)),
  ),
].map((e) => D(e).map((t) => `"${t}`));
var cy = /^([\w./-]+):[^\s,(){}]+$/;
var hy = /^((?:[\w.]+:)?[\w.-]+)\{([^{}]*)\}(?: by \{[^{}]*\})?((?:\.\w+\([^()]*\))*)$/;
var Sy = /\\u00(?:1b|22|3\d|[4-7])/i;
function Oy(e) {
  return (
    e.includes("\x1B") ||
    (e.includes("\\u00") && Sy.test(e)) ||
    Fp.some((o) => o.every((r) => e.includes(r)))
  );
}
var Cy = [...Je.map((e) => e.name), Pp];
var Up = (e) => e.every((t) => t.cellsByKey.every(([, o]) => o.length === t.pointCount));
function Bp(e) {
  let t = typeof e === "string" ? e.split(",") : [],
    r = t.length <= Dp ? t.map((p) => cy.exec(p)?.[1]) : [];
  return r.length > 0 && !r.includes(void 0) && D(r).length === r.length
    ? Object.fromEntries(
        B(
          r.map((p) => `${p} tag`),
          t,
        ),
      )
    : e;
}
var Wp = (e, t) => ({ metric: S(e, "expression")[0], scope: S(e, "scope")[0], pointlist: t });
var vp = (e, t) => (o, r) => [e + r * t, o];
function jp(e) {
  let t = ce(String(S(e, "start_time")[0]));
  return t.kind === "time" && t.isZoned
    ? S(e, "values")
        .flatMap((r) => String(r).split(","))
        .map(vp(t.ms, Number(S(e, "interval_ms")[0])))
    : [];
}
var Hp = (e) =>
  Wp(e, [...jp(e), ...S(e, "binned.[]").map((t) => [S(t, "start_time")[0], S(t, "avg")[0]])]);
function $p(e) {
  return S(e, "[].expression").length > 0 ? { series: S(e, "[]").map((o) => Hp(o)) } : e;
}
function lt(e) {
  let t = Ie(e),
    { kind: o } = t.kind === "unread" ? ce(e) : t;
  return o === "unread" ? "text" : o;
}
function Kp(e, t) {
  let o = J(t, lt),
    r = [...o.keys()].filter((s) => s !== "empty");
  return { name: e, cells: t, cellsByKind: o, soleKind: r.length === 1 ? r[0] : void 0 };
}
var xt = (e) =>
  e.columns.map((t, o) =>
    Kp(
      t,
      e.rows.map((r) => r[o] ?? null),
    ),
  );
function ut(e, t) {
  let [o, ...r] = e.columns.filter((s) => s.toLowerCase() === t.toLowerCase());
  return o !== void 0 && r.length === 0 ? o : t;
}
var Gp = (e) =>
  e.every((t) => lt(t.name) === "text") ||
  e.some((t) => t.name !== "" && !t.cellsByKind.has(lt(t.name)));
var Ve = (e) => e.soleKind === "text" && (e.cellsByKind.get("text") ?? []).every(ur);
var Uy = 262144;
var gr = 200;
var zt = 3;
var Me = (e, t) => e > gr || e * t > Uy;
var vy = { line: "line", columns: "columns", bars: "bars", sparks: "line", share: "bars" };
var zp = (e) => (t) => ut(e, t);
var Yp = (e, t, o) => ({ form: e, x: t, ...o });
var Jp = (e) => /\d/.test(String(e));
var Or = (e) => (t) => t !== e;
var Xy = ". It was read as a metrics format, into the columns below: x and y can be left out";
var Zp = (e, t) => ({
  code: "no_such_column",
  why: `it has no column ${e.join(", ")}` + (t.roles ? Xy : ""),
});
var qp = (e, t) => e.length === 0 || (e.length === 1 && new Set(t.cells).size < t.cells.length);
var Qp = (e, t) => (t === "bars" ? e.length === 1 : e.length >= 1);
function _r(e = null) {
  let t = ce(e);
  return t.kind === "time" ? t.ms : void 0;
}
var em = (e, t) => e.cells.some((o, r) => _r(o) !== _r(t.cells[r]));
var Cr = (e) => e.name;
function tm(e, t) {
  let o = e.filter((d) => d.name !== ""),
    r = o.filter((d) => d.soleKind === "text"),
    s = o.filter((d) => d.soleKind === "number"),
    p = o.filter(
      (d) => d.cellsByKind.get("time")?.length === d.cells.length && new Set(d.cells).size >= zt,
    ),
    m = p.length > 0,
    [n, ...i] = m ? p : r;
  if (!(n !== void 0 && i.length === 0)) return;
  let f = m ? s.filter((d) => em(d, n)) : s,
    x = r.filter((d) => d !== n),
    l = t ?? (m ? "line" : "bars");
  return 1 + x.length + s.length === o.length &&
    qp(x, n) &&
    (m || l === "bars") &&
    (t !== void 0 || !Ve(n)) &&
    Qp(f, l)
    ? { form: l, x: n.name, y: f.map(Cr), by: x.map(Cr) }
    : void 0;
}
function om(e, t) {
  let o = e.find((r) => r.name === t);
  return o?.soleKind === "text" && !Ve(o);
}
var rm = (e, t) => (om(e, t) ? "bars" : "line");
function sm(e, t) {
  let o = t.form === void 0 ? void 0 : vy[t.form],
    r = o === "bars" ? void 0 : e.roles,
    s = r ? [] : xt(e),
    p = r ?? tm(s, o),
    m = t.x === void 0 ? p?.x : ut(e, t.x),
    n = zp(e),
    i = D(t.y?.map(n) ?? p?.y ?? []).filter(Or(m)),
    a = (t.by?.map(n) ?? (t.combine === void 0 ? p?.by : void 0) ?? []).filter(Or(m));
  if (e.rows.length === 0) return { code: "no_rows", why: "it has no rows" };
  if (new Set(e.columns).size < e.columns.length)
    return {
      code: "names_repeat",
      why: "two of its columns share a name, so a name does not pick one. Pass the rows as data, each column under a name of its own",
    };
  if (m === void 0) {
    let u = s.find(Ve);
    if (u)
      return {
        code: "dates_unread",
        why: `${u.name} looks like dates, in a spelling that is not read (${u.cells[0]}). ${yr}`,
      };
    let d = s.filter((b) => b.soleKind === "time"),
      y = d[0],
      g = new Set(y?.cells).size;
    if (y && d.length === 1 && g < zt)
      return {
        code: "few_times",
        why: `${y.name} holds ${Y(g, "time")}, too few to find the time axis unasked (that takes ${zt}). Name x and y`,
      };
    if (!((e.listColumns ?? []).length > 0 || s.some((b) => b.cells.some(Jp))))
      return {
        code: "no_numbers",
        why: "no column holds a number, so there is nothing to draw. Rows are not counted: pass the counts as data",
      };
    return {
      code: "no_x",
      why: i.length > 0 ? "say which column is x" : "say which column is x and which are y",
    };
  }
  if (i.length === 0)
    return {
      code: "no_y",
      why: `say which columns are y, the values to draw. Rows are not counted: for how many rows share a ${m}, pass the counts as data`,
    };
  let x = [m, ...i, ...a].filter((u) => !e.columns.includes(u));
  return x.length > 0 ? Zp(x, e) : Yp(o ?? p?.form ?? rm(s, m), m, { y: i, by: a });
}
var Lr = (e) => e.path ?? e.source;
var pm = (e, t, o) => ({
  source: e.name,
  y: D(t.flatMap((r) => r.y)),
  points: o.flatMap((r) =>
    fe(r.pointCount).map((s) =>
      Object.fromEntries([...r.labels, ...r.cellsByKey.map(([p, m]) => [p, m[s]])]),
    ),
  ),
  isSeries: !0,
  isReadAtInstants: e.isReadAtInstants,
});
function Jt(e, t) {
  let o = Me(
    Math.max(0, ...t.map((r) => r.labels.length + r.cellsByKey.length)),
    v(t.map((r) => r.pointCount)),
  );
  return pm(e, t, o ? [] : t);
}
var mm = (e) =>
  S(e, "schema.fields.[]").map((t, o) => ({
    name: String(S(t, "name")[0]),
    displayName: S(t, "config.displayNameFromDS")[0],
    type: S(t, "type")[0],
    labels: S(t, "labels")[0],
    unit: pe(String(S(t, "config.unit")[0] ?? "")),
    cells: S(e, `data.values.${o}.[]`),
  }));
function Vt(e, t) {
  return t !== "" && Ie(`1 ${t}`).kind === "number" && e !== null ? `${e} ${t}` : e;
}
var nm = (e, t, o) => (r) => {
  let s = r.displayName ?? S(e, "schema.name")[0],
    m = o && Boolean(s) ? String(s) : `${r.name} ${S(e, "schema.refId")[0]}`;
  return { ...r, name: t ? r.name : m, cells: r.cells.map((n) => Vt(n, r.unit)) };
};
function am(e, t, o) {
  let r = mm(e),
    s = r.filter((n) => n.type === "number"),
    p = r.filter((n) => n.type === "string"),
    m = r.find((n) => n.type === "time")?.cells ?? [];
  return [...J(s.map(nm(e, o, t && s.length === 1)), (n) => JSON.stringify(n.labels)).values()].map(
    (n) => ({
      labels: Ye(n[0], "labels"),
      y: n.map((i) => i.name),
      pointCount: m.length,
      cellsByKey: [...[...p, ...n].map((i) => [i.name, i.cells]), ["time", m]],
    }),
  );
}
function fm(e) {
  let t = S(e, "results.*"),
    o = (t.length > 0 ? t : S(e, "data")).map((r) => S(r, "frames.[]"));
  return {
    ...Jt(
      {
        name: Pp,
        isReadAtInstants: o
          .flat()
          .every((r) => S(r, "schema.meta.custom.resultType")[0] === "matrix"),
      },
      o.flatMap((r) => r.flatMap((s) => am(s, r.length === 1, o.length === 1))),
    ),
    isSeries: o.flat().every((r) => String(S(r, "schema.meta.type")[0]).startsWith("timeseries")),
  };
}
function im(e) {
  let [t] = S(e, "scope");
  if (!(M(e) && typeof t === "string")) return e;
  let [r, s, p, m] = hy.exec(String(e.metric)) ?? [],
    n = r !== void 0,
    i = new Set(n ? t.split(",") : S(e, "tag_set.[]").map(String));
  return (
    i.delete(Gt),
    {
      ...e,
      metric: n ? s : e.metric,
      scope:
        (n ? (p ?? "") : t)
          .split(",")
          .filter((a) => !i.has(a))
          .join(",") || Gt,
      group: [...i].join(",") || void 0,
      functions: m || void 0,
    }
  );
}
function lm(e) {
  if (!(M(e) && S(e, "series.[].pointlist").length > 0)) return e;
  let o = S(e, "series.[]").map(im),
    r = o.map((m) => (M(m) ? { ...m, scope: Bp(m.scope) } : m)),
    s = S(r, "[].scope"),
    p =
      s.every((m) => m === Gt || M(m)) &&
      D(s.flatMap((m) => (M(m) ? Object.keys(m) : []))).length <= Dp;
  return { ...e, series: p ? r : o };
}
var xm = (e) => (t) => Vt(t, e);
function um(e, t) {
  let o = t.unit;
  return o !== void 0 ? pe(S(e, o).join("/")) : "";
}
var dm = (e, t, o) => ({
  labels: t.labels.flatMap((r) => Ye(e, r)),
  y: [Tr],
  pointCount: o.length,
  cellsByKey: [
    ["time", S(e, t.time)],
    [Tr, o],
  ],
});
var cm = (e, t) => S(e, t.series).map((o) => dm(o, t, S(o, t.value).map(xm(um(o, t)))));
var Er = (e, t) =>
  D(
    S(e, t.series).map((o) =>
      JSON.stringify(
        Object.entries(Object.fromEntries(t.labels.flatMap((r) => Ye(o, r)))).toSorted(),
      ),
    ),
  ).length;
function _h(e) {
  let t = fm(e);
  if (t.points.length > 0) return t;
  let r = $p(e),
    s = lm(r),
    p = s === r ? [r] : [s, r];
  for (let m of Je)
    for (let n of p) {
      let i = cm(n, m),
        a = Jt(m, Up(i) ? i : []);
      if (a.points.length > 0 && Er(n, m) >= Er(r, m)) return a;
    }
  return;
}
var ym = "aligned columns";
var hm = "JSON lines";
var qt = "JSON";
var Tm = "columns and rows";
var Sm = " with no header";
var bh = '<field name="';
var gm = "</row>";
var Ar = "<row>";
var Om = "XML rows";
var Ih = [...$t.map((e) => e.source), ym, Tm, qt, hm, Om, ...Cy];
var dt = 2;
var Mh = 32;
var _m = 2;
var Te = (e, t, o) => ({ source: e, columns: t, rows: o, hasMadeUpNames: !1, isCut: !1 });
var Dh = /\n(?: *\n)+/;
var Uh = /^[\]}]\s*$/;
var Bh = /^\s*[[{]./;
var Wh = /^[[{]\s*$/;
var vh = /^\s*\[?\{"/;
var Qt = /^[-+|:=\s\u2500\u2502\u250C\u252C\u2510\u251C\u253C\u2524\u2514\u2534\u2518]+$/;
var Hh = /^[*`]+|(?<![*`])[*`]+$/g;
var $h = /^\[([^\]]*)\]\([^)]*\)$/;
var Gh = /^\uFEFF|\u001B\[[0-9;]*m/g;
var zh = /<results\b[^>]{0,200}\btruncated="true"/;
var Yh = /^(?<name>[^"]*)"(?<attributes>[^>]*?)(?:\/>|>(?<text>.*?)<\/field>)/s;
var Jh = /(?:^|\s)null="true"/;
var Vh = /&#(?:x([0-9a-f]{1,6})|(\d{1,7}));/gi;
var qh = /[.\u2026 \t]*\[[^\]\n]{0,99}truncated[^\]\n]{0,99}\][. \t]*/;
var Qh = /[\u2502|] *[\d,]+ rows \([\d,]+ shown\).*/;
var Cm = (e, t) => ({
  source: `${t}${Sm}`,
  hasMadeUpNames: !0,
  isCut: !1,
  columns: [...(e[0] ?? []).keys()].map((o) => `column ${o + 1}`),
  rows: e,
});
function eo(e, t) {
  let o = Te(t, e[0] ?? [], e.slice(1));
  return Gp(xt(o)) ? o : Cm(e, t);
}
var to = () => ({ source: "a cut text", columns: [], rows: [], hasMadeUpNames: !1, isCut: !0 });
var Lm = (e) => e.length > 1 && e.every(M) && D(e.map((t) => Object.keys(t).join())).length === 1;
function Em(e) {
  let t = e.findIndex((r) => Wh.test(r));
  return t >= 0 ? e.slice(t, e.findLastIndex((r) => Uh.test(r)) + 1) : [];
}
function Am(e, t) {
  let o = [e];
  for (let r = 0; r <= t; r += 1)
    o = o.flatMap((s) => (typeof s === "object" && s !== null ? Object.values(s) : []));
  return o.length > 0;
}
function oo(e) {
  try {
    let t = JSON.parse(e);
    return Am(t, Mh) ? void 0 : t;
  } catch {
    return;
  }
}
function Rm(e) {
  let t = oo(e);
  if (t !== void 0) return { values: [t], unparsedLines: 0 };
  let o = e.split(`
`),
    r = oo(
      Em(o).join(`
`),
    );
  if (r !== void 0) return { values: [r], unparsedLines: 0 };
  let s = o.filter((m) => Bh.test(m)),
    p = s.map((m) => oo(m));
  return {
    values: p.filter((m) => m !== void 0),
    unparsedLines: Cs(B(s, p), ([m, n]) => n === void 0 && vh.test(m)),
  };
}
var bm = (e) => (t) => Array.isArray(t) && t.length === e && !t.some(M);
var Im = (e, t, o) => ({ source: qt, path: e, columns: t, rows: o, hasMadeUpNames: !1, isCut: !1 });
var Nm = (e) => (t) => (M(t) ? e.map((r) => t[r]) : S(t, "[]")).map(he);
var Mm = (e, t) => ({ column: e, cell: t, isList: !1 });
var wm = (e) => ({ column: e, cell: null, isList: !0 });
var Rr = (e, t) =>
  Object.entries(e).flatMap(([o, r]) => {
    let s = `${t}${o}`;
    if (typeof r !== "object" || r === null) return [Mm(s, he(r))];
    return Array.isArray(r) && r.some((m) => typeof m === "object" && m !== null)
      ? [wm(s)]
      : Rr(r, `${s}.`);
  });
function br(e, t, o) {
  let r = [],
    s = 0;
  for (let f of e) {
    let x = Rr(f, "");
    if ((r.push(x), (s += x.length), Me(1, s))) return [];
  }
  let p = r.flat(),
    m = D(p.map((f) => f.column));
  if (Me(m.length, e.length)) return [];
  let i = r.map((f) => Ht(m, new Map(f.map((x) => [x.column, x.cell])))),
    a = D(p.filter((f) => f.isList).map((f) => f.column));
  return [
    { source: t, path: o, columns: m, rows: i, listColumns: a, hasMadeUpNames: !1, isCut: !1 },
  ];
}
var km = (e) => (t) => fe(e).map((o) => he(t[o]));
var Pm = (e) => Array.isArray(e) && !e.some((t) => typeof t === "object" && t !== null);
function Dm(e, t) {
  let o = e.reduce((i, a) => Math.max(i, S(a, "[]").length), 0);
  if (!(e.length >= _m && o >= dt && !Me(o, e.length) && e.every(Pm))) return [];
  let [s = [], ...p] = e.map(km(o)),
    m = Te(
      qt,
      s.map((i) => String(i ?? "")),
      p,
    );
  return Gp(xt(m)) ? [{ ...m, path: t }] : [];
}
var Fm = (e, t) => ({ form: "line", x: "time", y: e.y, by: t });
function Um(e) {
  let t = ["time", ...e.y];
  return (o) => ({
    ...o,
    isSeries: e.isSeries,
    isReadAtInstants: e.isReadAtInstants,
    roles: Fm(
      e,
      o.columns.filter((r) => !t.includes(r)),
    ),
  });
}
function ro(e, t, o = {}) {
  let { path: r, source: s = qt } = o;
  if (typeof e === "string") return t(e);
  if (typeof e !== "object" || e === null) return [];
  let p = _h(e);
  if (p) {
    let u = br(p.points, p.source);
    return D(p.points.map((y) => y.time)).length < zt ? u : u.map(Um(p));
  }
  let m = S(e, "columns.[]").map((u) => String(S(u, "name")[0] ?? u)),
    n = S(e, "rows.[]");
  if (m.length > 0 && !Me(m.length, n.length)) return [Te(Tm, m, n.map(Nm(m)))];
  if (typeof S(e, "range")[0] === "string" && S(e, "majorDimension")[0] === "ROWS")
    return Dm(S(e, "values.[]"), r === void 0 ? "values" : `${r}.values`);
  if (Array.isArray(e)) return e.length > 0 && e.every(M) ? br(e, s, r) : [];
  let f = Object.values(e),
    x = S(f[0], "[]").length;
  return f.length >= dt && f.every(bm(x))
    ? [
        Im(
          r,
          Object.keys(e),
          fe(x).map((u) => f.map((d) => he(d[u]))),
        ),
      ]
    : Object.entries(e).flatMap(([u, d]) => ro(d, t, { path: r === void 0 ? u : `${r}.${u}` }));
}
var Bm = (e) => (t) => e.map((o) => t.slice(o.from, o.until).trim());
var ke = (e, t) => e.map((o) => o.slice(t.from, t.until).padEnd(t.until - t.from));
var Wm = (e, t) =>
  !t.some((o) => o.trim().includes(" ")) &&
  !e.some((o) => o.trim().includes("  ")) &&
  (!e.some((o) => /^ +\S/.test(o)) || !e.some((o) => /\S +$/.test(o)));
var vm = (e, t) => (o, r) => {
  let s = { from: o.from, until: r.until };
  return o.until === r.from - 1 && Wm(ke(e, s), ke(t, s));
};
var jm = (e) => (e[0] ?? "").trim().split(/ +/).every(Kt);
var Hm = (e) => (t) => ke(e, t).slice(1).some(Kt);
var $m = (e, t, o) => (r) => {
  let [s = "", ...p] = ke(e, r);
  return (s.trim() !== "" || !(o && r.from !== t[0]?.from)) && p.join("").trim() !== "";
};
function Km(e, t, o) {
  let r = Hm(t),
    s = $m(t, e, jm(t)),
    p = vm(t, o),
    m = B(e, e.slice(1)).filter(([a, f]) => a.until === f.from - 1),
    n = m.length < e.length - 1 && m.every(([a, f]) => p(a, f)),
    i = [];
  for (let a of e) {
    let f = i.at(-1);
    f && p(f, a) && (n || !s(f) || !s(a) || (r(f) && r(a)))
      ? (f.until = a.until)
      : i.push({ ...a });
  }
  return i;
}
function Gm(e) {
  let t = [];
  for (let m of e) for (let n = 0; n < m.length; n++) t[n] ||= m[n] !== " ";
  let o = [...t.keys()].filter((m) => t[m]),
    r = B(
      o.filter((m) => !t[m - 1]),
      o.filter((m) => !t[m + 1]),
    ).map(([m, n]) => ({ from: m, until: n + 1 }));
  if (Me(r.length, e.length)) return [];
  let p = e.filter((m) => !Qt.test(m));
  return p.map(
    Bm(
      Km(
        r,
        p,
        e.filter((m) => Qt.test(m)),
      ),
    ),
  );
}
var Xm = ([e = [], ...t]) =>
  t.length > 0 &&
  e.length >= dt &&
  [...e.keys()].some((o) => t.every((r) => Ie(r[o] ?? "").kind === "number"));
var zm = (e) => e !== "" && (!Qt.test(e) || e.trim().includes(" "));
function Ym(e) {
  let t = e
    .split(Dh)
    .map((o) =>
      Gm(
        o
          .split(`
`)
          .filter(zm),
      ),
    )
    .filter(Xm);
  return { lineCount: t.flat().length, tables: t.map((o) => eo(o, ym)) };
}
function Jm(e) {
  let t = [],
    o = [];
  for (let [r, s] of e.entries()) {
    let p = s.length >= dt && s.length <= gr && s.some((a) => a !== ""),
      m = o[0]?.length ?? s.length;
    if (p && s.length === m) {
      o.push(s);
      continue;
    }
    if (!(p && e[r + 1]?.length === m)) t.push(o), (o = p ? [s] : []);
  }
  return (t.push(o), t.filter((r) => r.length >= _m));
}
function Vm(e, t) {
  let o = new RegExp(
      `[ ]*(?:"(?<quoted>(?:[^"]|"")*)"[ ]*|(?<plain>[^\\n]*?))(?<end>${t.pattern.source}|\\n)`,
      "gy",
    ),
    r = [],
    s = [];
  for (let { groups: p = {} } of `${e}
`.matchAll(o))
    if (
      (s.push(p.quoted?.replaceAll('""', '"') ?? p.plain ?? ""),
      p.end ===
        `
`)
    )
      r.push(s), (s = []);
  return [...r, s].map((p) =>
    (t.pattern.test("|") && p[0] === "" && p.at(-1) === "" ? p.slice(1, -1) : p).map((n) =>
      n.trim().replace(Hh, "").replace($h, "$1"),
    ),
  );
}
var Zm = (e) => (t) => ({ ...t, unparsedLines: e });
function qm(e, t) {
  let o = Vm(e, t).filter((p) => !Qt.test(p.join(""))),
    r = Jm(o),
    s = r.flat();
  return {
    lineCount: s.flatMap((p) =>
      p.join("").split(`
`),
    ).length,
    tables: r.map((p) => eo(p, t.source)).map(Zm(Cs(o, (p) => p.length >= dt) - s.length)),
  };
}
var Qm = (e) => (t) => t.lineCount === e;
function en(e) {
  let t = [...$t.filter((o) => o.pattern.test(e)).map((o) => qm(e, o)), Ym(e)];
  return t.find(Qm(Math.max(...t.map((o) => o.lineCount))))?.tables ?? [];
}
var tn = (e) => zh.test(e) || e.lastIndexOf(Ar) > e.lastIndexOf(gm);
var Ir = (e) =>
  e
    .replace(Vh, (t, o, r) => {
      let s = o === void 0 ? Number(r) : Number.parseInt(o, 16);
      return s <= 1114111 ? String.fromCodePoint(s) : t;
    })
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&");
function on(e) {
  let t = Yh.exec(e)?.groups;
  return t !== void 0
    ? [[Ir(t.name ?? ""), Jh.test(t.attributes ?? "") ? null : Ir(t.text ?? "")]]
    : [];
}
function rn(e) {
  let t = e.slice(e.lastIndexOf(Ar));
  return new Map(t.split(bh).slice(1).flatMap(on));
}
function sn(e) {
  if (!e.trimStart().startsWith("<")) return [];
  let o = e
      .split(gm)
      .slice(0, -1)
      .filter((p) => p.includes(Ar))
      .map(rn),
    r = D(o.flatMap((p) => [...p.keys()]));
  if (!(r.length > 0 && !Me(r.length, o.length))) return [];
  return tn(e)
    ? [to()]
    : [
        Te(
          Om,
          r,
          o.map((p) => Ht(r, p)),
        ),
      ];
}
var pn = [
  /<persisted-output>/,
  /<truncated-output>/,
  /Output too large.*/,
  /\(output truncated[^)\n]*\)/,
  Qh,
  qh,
  /Error: result \(.* exceeds maximum allowed tokens.*/,
];
var mn = new RegExp(`^(?:${pn.map((e) => e.source).join("|")})$`, "im");
var nn = (e) => (t) => ({ unparsedLines: e, ...t });
function Nr(e, t = !1) {
  let o = e.replace(Gh, "").replaceAll(
    `\r
`,
    `
`,
  );
  if (mn.test(o)) return [to()];
  let s = sn(o);
  if (s.length > 0) return t ? [] : kt(s);
  let { values: p, unparsedLines: m } = Rm(o);
  if (p.length === 0) return t ? [] : kt(en(o));
  let i = Lm(p) ? ro(p, Nr, { source: hm }) : p.flatMap((f) => ro(f, Nr));
  return t && !i.some((f) => f.isSeries) ? [] : kt(i.map(nn(m)));
}
var po = (e) => e.toLowerCase().replaceAll(" ", "_");
var an = "json_path";
var fn = "unread";
function ln(e) {
  return e.path !== void 0 ? an : po(e.source.replace(Sm, ""));
}
var xn = [...Ih.map(po), an, fn];
var no = (e) => (e < 1 ? 0 : 2 ** Math.floor(Math.log2(e)));
var oS = [
  "bad_call",
  "no_result",
  "data_not_found",
  "too_long",
  "cut_short",
  "no_table_read",
  "table_unpicked",
  "no_rows",
  "names_repeat",
  "dates_unread",
  "few_times",
  "no_numbers",
  "no_x",
  "no_y",
  "no_such_column",
  "units_mixed",
  "units_differ",
  "zones_mixed",
  "x_not_times",
  "column_unread",
  "rows_share_x",
  "no_values",
  "bars_partly_unread",
  "share_not_summed",
  "share_not_whole",
  "log_not_line",
  "uneven_step",
  "column_below_zero",
  "failed",
];
var mS = ["off", "skips_servers"];
var nS = ["last_result", "result_id", "text", "rows", "none"];
var aS = (e, t) => ({
  event: "easel_chart",
  props: {
    outcome: { value: e.outcome, of: ["drawn", ...oS] },
    form: { value: e.form, of: [...Object.keys(P), "unnamed"] },
    format: { value: e.format, of: xn },
    data_from: { value: e.dataFrom, of: nS },
    series_bucket: no(e.seriesCount),
    point_bucket: no(e.pointCount),
    elapsed_ms_bucket: no(t.elapsedMs),
    is_form_named: e.isFormNamed,
    has_left_out: e.hasLeftOut,
    is_form_replaced: e.isFormReplaced,
    is_asked: t.isAsked,
    is_in_subagent: t.isInSubagent,
    is_on_terminal: t.surfaces.includes("terminal"),
    is_on_app: t.surfaces.some((o) => o !== "terminal"),
  },
});
function dn(e, t) {
  if (t.hasLeftOut) return { feature: e, kind: "sad", reason: "data_left_out" };
  return t.isFormReplaced
    ? { feature: e, kind: "sad", reason: "form_replaced" }
    : { feature: e, kind: "ok" };
}
var cn = (e, t) => ({ feature: e, kind: "bad", reason: t.outcome });
function xS(e, t) {
  let o = t ? "easel_chart" : "easel_auto";
  return e.outcome === "drawn" ? dn(o, e) : cn(o, e);
}
var ct = {
  outcome: "failed",
  form: "unnamed",
  isFormNamed: !1,
  format: fn,
  dataFrom: "none",
  seriesCount: 0,
  pointCount: 0,
  hasLeftOut: !1,
  isFormReplaced: !1,
};
var cS = (e) => ({ event: "easel_settings", props: { auto_charts: { value: e, of: mS } } });
var yn = (e, t) => ({
  ...ct,
  form: e.form ?? "unnamed",
  isFormNamed: e.form !== void 0,
  dataFrom: t,
});
function hn(e, t, o) {
  if (t.kind === "data") return t.series.length <= (o.top ?? P.bars.defaultCount) ? t : e;
  return {
    ...t,
    problem: {
      ...t.problem,
      why: `${o.x ?? "x"} holds names, not times, so bars were read. ` + t.problem.why,
    },
  };
}
var Tn = 12;
var LS = 32;
var ES = 3;
var ao = (e, t, o = "") => (e > 0 ? [`${Y(e, t)}${o}`] : []);
var bS = !0;
var gn = (e) => e.every((t) => Ie(t, bS).kind === "number");
var On = (e) => (gn(e) ? ", read as numbers if named as y" : "");
var _n = (e) => e.slice(0, ES).map((t) => V(String(t), LS));
var Cn = (e) => ` (${_n(e).join(", ")})${On(e)}`;
var Ln = (e) => e.map((t) => ce(t)).every((t) => t.kind === "time" && t.isZoned);
var En = (e) => (Ln(e) ? ", read as times if named as x" : "");
function An(e) {
  let t = D(e.cellsByKind.get("text") ?? []),
    o = e.cellsByKind.get("number") ?? [];
  return [
    ...ao(o.length, "number", En(o)),
    ...ao(e.cellsByKind.get("time")?.length ?? 0, "time"),
    ...ao(t.length, "text", Cn(t)),
  ];
}
var Rn = (e) =>
  e
    ? "lists, which are not read. Pass one row for each item as data, with the fields beside the list repeated"
    : "empty";
var bn = (e, t = []) => `${e.name}: ` + (An(e).join(", ") || Rn(t.includes(e.name)));
var In = (e) => `${Lr(e)}, ${Y(e.rows.length, "row")}:`;
var Nn = (e, t) => (o) => {
  let r = Nt(
    xt(o).map((s) => bn(s, o.listColumns)),
    e,
    "more column",
  );
  return t ? [In(o), ...r] : r;
};
var jS = (e) => e.flatMap(Nn(Math.floor(Tn / e.length), e.length > 1));
var HS = !0;
function fo(e) {
  let t = e.readings
    .filter((o) => o.value !== null)
    .map((o) => JSON.stringify([o.groupLabels, o.ms]));
  return new Set(t).size < t.length;
}
var GS = 5;
var wn = 120;
var kn = 3;
var Pn = 3;
var Dn = 65536;
var YS = 240;
var JS = 8;
var ZS = 2;
var QS = /[\]}]\s*$/;
var eg = /^\s*[[{]/;
var tg = /^[^\p{L}\p{N}]*\p{N}/u;
var Fn = (e) => (t) => e.every((o) => t.columns.includes(ut(t, o)));
function Un(e, t) {
  let o = sm(e, t);
  return !("code" in o) && o.form !== "bars";
}
var Bn = (e) => [e.x ?? [], e.y ?? [], e.by ?? []].flat();
function Wn(e, t) {
  let r = e.length === 1 ? e : e.filter(Fn(Bn(t)));
  return r.length === 1 ? r : r.filter((p) => Un(p, t));
}
var io = (e) => D(e).slice(0, Pn).join(", ");
function vn(e, t) {
  let { unreadXCells: o } = t,
    r = o.filter(ur),
    s = t.readings.length === 0;
  if (r.length > 0 && (s || r.length === o.length))
    return {
      code: "dates_unread",
      why: `${e.x} holds dates in a spelling that is not read (${io(r)}). ${yr}`,
    };
  let m = o.filter((a) => Ie(a).kind === "number");
  if (m.length > 0)
    return {
      code: "x_not_times",
      why: `${e.x} holds numbers that are not times (${io(m)}). A line, columns and sparks run over times. For one bar for each, pass form: "bars"`,
    };
  return s && o.length > 0
    ? {
        code: "x_not_times",
        why: `${e.x} holds names, not times (${io(o)}). A line, columns and sparks run over times: for names, pass form: "bars"`,
        fitsBars: !0,
      }
    : void 0;
}
function jn({ reading: e, roles: t, request: o, series: r }) {
  if (new Set(e.readings.map((x) => x.isZoned)).size > 1)
    return {
      code: "zones_mixed",
      why: `${t.x} mixes times that name a zone with times that name none`,
    };
  let p = vn(t, e);
  if (p !== void 0) return p;
  let m = e.droppedColumns.find((x) => x.isEntireColumn);
  if (m !== void 0)
    return { code: "column_unread", why: `a whole column was not read. ${m.sentence}` };
  if (o.combine === void 0 && fo(e))
    return {
      code: "rows_share_x",
      why: `several rows share one ${t.x}; name the columns to split by, or how to combine them (sum, mean, max, min)`,
    };
  if (!(r.length > 0))
    return { code: "no_values", why: `no cell of ${t.y.join(", ")} holds a number` };
  let [a] = e.droppedColumns;
  return t.form === "bars" && a !== void 0
    ? {
        code: "bars_partly_unread",
        why: `bars rank a whole list, and part of this one was not read. ${a.sentence}`,
      }
    : void 0;
}
var Hn = {
  sum: v,
  mean: (e) => v(e) / e.length,
  max: (e) => Math.max(...e),
  min: (e) => Math.min(...e),
};
var lg = "the last point may still be filling: its period had not ended at the call";
var Dr = "Ask for fewer rows or a shorter span, then chart that";
function $n({ roles: e, request: t, series: o, timeline: r }) {
  let s = o.flatMap((x) => x.samples.map((l) => l.value ?? 0)),
    p = s.some((x) => x < 0);
  if (t.form === "share" && t.combine !== "sum")
    return {
      code: "share_not_summed",
      why: "a share is the parts of a whole, which add up. Leave combine out, or draw bars",
    };
  if (t.form === "share" && (p || v(s) <= 0))
    return {
      code: "share_not_whole",
      why: "the parts of a whole are at or above zero and add up to more. Draw bars",
    };
  if (t.log === !0 && (t.form ?? e.form) !== "line")
    return {
      code: "log_not_line",
      why: "only a line has a log scale: all else stands on zero, which a log scale does not have. Draw a line",
    };
  if (e.form === "columns" && r.periodStarts.length === 0)
    return {
      code: "uneven_step",
      why: `the times of ${e.x} keep no even step (that takes two or more, with few gaps), so a column cannot stand for a period. Rows are not put in buckets of time: pass one row for each period, or draw a line, or pass zone: "local" if the periods are local days`,
    };
  return e.form === "columns" && p
    ? {
        code: "column_below_zero",
        why: "a column stands on zero and a value is below zero. Draw a line",
      }
    : void 0;
}
var Kn = (e, t) => (e.hasMadeUpNames && t.form === "bars" ? [] : t.y);
function Gn(e) {
  let t = e.mark.label === void 0 ? "" : e.mark.label,
    o = ce(e.mark.at),
    r = `${t === "" ? "mark" : `mark ${t}`} at ${e.mark.at} not drawn:`;
  if (!(e.drawnForm !== "bars" && e.drawnForm !== "share")) return `${r} it has no times`;
  if (e.drawnForm === "sparks") return `${r} sparks have no time axis`;
  if (o.kind !== "time") return `${r} ${o.why}`;
  if (o.ms < e.axisSpan.fromMs || o.ms > e.axisSpan.untilMs) return `${r} outside the times drawn`;
  return o.isZoned !== e.isZoned
    ? `${r} name a zone in both the mark and the times, or in neither`
    : { ms: o.ms, label: t };
}
var Xn = (e) => (t, o) => {
  let r = e.get(t);
  return r === void 0 ? null : (o[r] ?? null);
};
var zn = (e, t, o) => (r, s) => ({
  ms: e.ms,
  isZoned: e.isZoned,
  column: r,
  groupLabels: o.y.length > 1 ? [...t, r] : t,
  value: s.kind === "number" ? s.value : null,
  unit: s.kind === "number" ? s.unit : null,
});
function Yn(e, t) {
  let o = t.unit;
  return e.kind === "number" && !e.unit && !!o ? cr(e.value, o) : e;
}
var Jn = K("a log scale cannot show it");
var Og = { kind: "time", ms: 0, isZoned: !1 };
function Zn(e, t, o) {
  let r = Xn(new Map(e.columns.map((l, u) => [l, u]))),
    s = e.rows[0] ?? [],
    p = t.by.filter((l) => e.rows.some((u) => r(l, u) !== r(l, s))),
    m = t.form === "bars",
    n = m ? [t.x, ...p] : p,
    i = [],
    a = [],
    f = [];
  for (let l of e.rows) {
    let u = m ? Og : ce(r(t.x, l));
    if (u.kind === "unread") f.push(r(t.x, l));
    if (u.kind !== "time") {
      a.push({ column: t.x, quote: `${r(t.x, l)} (${u.why})` });
      continue;
    }
    let g = zn(
      u,
      n.map((T) => String(r(T, l) ?? "") || `no ${T}`),
      t,
    );
    for (let T of t.y) {
      let O = r(T, l),
        C = Yn(Ie(O, o.y !== void 0), o),
        E = o.log === !0 && C.kind === "number" && C.value <= 0 ? Jn : C;
      if (E.kind === "unread") a.push({ column: T, quote: `${O} (${E.why})` });
      i.push(g(T, E));
    }
  }
  let x = new Map();
  for (let [l, u] of J(i, (d) => d.column))
    x.set(l, D(u.map((d) => d.unit).filter((d) => d !== null)));
  return {
    readings: i,
    units: x,
    sharedLabels: t.by.filter((l) => !p.includes(l)).map((l) => String(r(l, s) ?? "")),
    droppedColumns: [...J(a, (l) => l.column)].map(([l, u]) => ({
      isEntireColumn: u.length === e.rows.length,
      sentence:
        `${Y(u.length, "cell")} of ${l} not read: ` +
        u
          .slice(0, Pn)
          .map((d) => d.quote)
          .join(", "),
    })),
    unreadXCells: f,
  };
}
var Ur = (e) => e.some((t) => t.value !== null);
var qn = (e, t, o) => e || Ks(t, o);
var Qn = (e, t) => (o) => {
  let r = (e.get(o) ?? []).map((s) => s.value).filter((s) => s !== null);
  return { ms: o, value: r.length > 0 ? t(r) : null };
};
var lo = (e, t) => V(e[0]?.groupLabels.join(" ") || t.fallbackName, wn);
var xo = (e) => D(e.map((t) => t.ms)).toSorted((t, o) => t - o);
function ea(e, t, o) {
  let r = xo(e),
    s = e[0]?.column ?? "";
  return {
    unit: t.reading.units.get(s)?.[0] ?? "",
    name: lo(e, t),
    measure: s,
    samples: (sp(r, t.zone, qn(o, r, t.zone))?.periodStarts ?? r).map(
      Qn(
        J(e, (p) => p.ms),
        t.combine,
      ),
    ),
  };
}
function ta(e) {
  let t = [],
    o = [],
    r = J(e.reading.readings, (m) => JSON.stringify(m.groupLabels)),
    s = xo([...r.values()].filter(Ur).flat()),
    p = Ks(s, e.zone);
  for (let m of r.values()) Ur(m) ? t.push(ea(m, e, p)) : o.push(lo(m, e));
  return { series: t, emptyNames: o, times: s, grid: sp(s, e.zone, p) };
}
var Pe = (e, t = []) => ({ kind: "refused", problem: e, tables: t });
var Br = (e, t) => Pe({ ...t, why: `${Lr(e)}: ${t.why}` }, [e]);
function oa(e, t, o) {
  let s = e.length > JS ? Y(e.length, "column") : e.join(", "),
    p = t.y === void 0;
  return V(
    (p ? o.sharedLabels : [s, ...o.sharedLabels]).filter((m) => m !== "").join(" ") || s,
    YS,
  );
}
function ra(e) {
  let t = e.times[0] ?? 0;
  return { fromMs: t, untilMs: e.times.at(-1) ?? t, zone: e.zone };
}
var sa = (e) => ({ zone: e.zone, areTicks: !HS, fieldsBefore: [] });
function pa(e) {
  let t = ra(e),
    o = _d(e.times, e.zone),
    r = e.readAs === "columns" ? e.grid : null,
    s = e.readAs === "bars",
    p = ft(D([t.fromMs, t.untilMs]), o, sa(e)).join(" \u2192 ");
  return {
    dataSpan: t,
    axisSpan: r ? { ...t, untilMs: r.endMs } : t,
    precision: o,
    step: e.grid?.step ?? o,
    spanLabels: s ? [] : [e.isZoned ? `${p} ${e.zone}` : p],
    periodStarts: r?.periodStarts ?? [],
  };
}
function ma(e, t, o) {
  let r = [...e.units.values()];
  if (r.some((n) => n.length > 1)) {
    let n = r.flat().map((a) => a || "none"),
      i = n.includes("none") && new Set(n).size === ZS;
    return {
      code: "units_mixed",
      why:
        `the values of a column carry different units (${n.join(", ")}). ` +
        (i
          ? "Name what the bare numbers are in as unit"
          : "Convert them to one unit, or chart the rows of each unit in a call of its own"),
    };
  }
  let p = J(e.units.keys(), (n) => e.units.get(n)?.[0] ?? "");
  return (t.form === "bars" || o.form === "sparks") && p.size > 1
    ? {
        code: "units_differ",
        why:
          (o.form === "sparks" ? "sparks" : "bars") +
          " share one scale, and the y columns are in different units (" +
          [...p].map(([n, i]) => `${i.join(", ")} in ${n || "no unit"}`).join("; ") +
          "). Call once for each unit",
      }
    : void 0;
}
function na(e, t, o) {
  let r = sm(e, t);
  if ("code" in r) return Br(e, r);
  let p = t.form ?? r.form,
    m = Zn(e, r, t),
    n = oa(Kn(e, r), t, m),
    i = m.readings.some((E) => E.isZoned),
    a = i ? o.zone : "UTC",
    {
      series: f,
      emptyNames: x,
      times: l,
      grid: u,
    } = ta({ reading: m, fallbackName: n, combine: Hn[t.combine ?? "sum"], zone: a }),
    d = pa({ times: l, grid: u, readAs: r.form, zone: a, isZoned: i }),
    y =
      ma(m, r, t) ??
      jn({ reading: m, roles: r, request: t, series: f }) ??
      $n({ roles: r, request: t, series: f, timeline: d });
  if (y !== void 0) return Br(e, y);
  let g = (t.marks ?? []).map((E) =>
      Gn({ mark: E, drawnForm: p, axisSpan: d.axisSpan, isZoned: i }),
    ),
    T =
      e.isReadAtInstants !== !0 &&
      i &&
      u !== null &&
      o.nowMs !== null &&
      o.nowMs >= d.dataSpan.untilMs &&
      o.nowMs < u.endMs,
    O = x.length > 0,
    C = Nt(
      m.droppedColumns.map((E) => E.sentence),
      GS,
      "more column",
    ),
    b = [
      ...(O ? [`${x.length} with no value, not drawn: ` + V(x.join(", "), wn)] : []),
      ...g.filter((E) => typeof E === "string"),
      ...(T ? [lg] : []),
    ];
  return {
    kind: "data",
    form: p,
    source: e.source,
    path: e.path,
    isSeries: e.isSeries === !0,
    subject: n,
    hasCombinedRows: fo(m),
    series: f,
    timeline: d,
    marks: g.filter((E) => typeof E !== "string").toSorted((E, k) => E.ms - k.ms),
    leftOutNotes: C,
    notes: b,
  };
}
function aa({ rows: e, listColumns: t = [] }) {
  return (
    t.length === 0 &&
    e.every((o) =>
      o.every((r) => r === null || !(tg.test(String(r)) || ur(r) || ce(r).kind === "time")),
    )
  );
}
function Wr(e, t, o, r = !1) {
  if (e.length >= Dn)
    return Pe({
      code: "too_long",
      why: `The data is 64 KiB or longer: too long to chart, and it may be cut short. ${Dr}`,
    });
  let p = Nr(e, r);
  if (p.some((O) => O.isCut))
    return Pe({
      code: "cut_short",
      why: `That result was cut short or saved to a file, so part of it is missing. ${Dr}`,
    });
  if (!(p.length > 0)) {
    let O = eg.test(e) && !QS.test(e);
    return Pe(
      O
        ? {
            code: "cut_short",
            why: `That result is JSON that does not close, so it was cut short. ${Dr}`,
          }
        : {
            code: "no_table_read",
            why: `That result holds no rows: it has no table and no list of records of ${gr} columns or fewer. Pass the rows as data, as JSON records or as the text of a CSV, TSV or markdown table, with only the columns to chart`,
          },
    );
  }
  let [i, ...a] = Wn(p, t);
  if (i === void 0 || a.length > 0)
    return Pe(
      {
        code: "table_unpicked",
        why: `That result is not a table: there are ${p.length} in it. To pick one, name a column that only it has, or pass its rows as data`,
      },
      p.slice(0, kn),
    );
  let x = na(i, t, o),
    l = i.unparsedLines ?? 0,
    u = p.filter((O) => O !== i && !aa(O)),
    d = u.length > 0,
    y = l > 0,
    g = [
      ...(d ? [Y(u.length, "other table")] : []),
      ...(y ? [`${Y(l, "line")} outside any table`] : []),
    ];
  return x.kind === "refused" || g.length === 0
    ? x
    : {
        ...x,
        leftOutNotes: [
          ...x.leftOutNotes,
          "only part of that result is charted: it also holds " + g.join(" and "),
        ],
      };
}
var ge = (e) => e.values[0] ?? 0;
var vr = 1e9;
var fa = 2;
var jr = 10;
var pO = 100;
var De = 0.000000001;
var nO = 5;
var fO = 10;
var iO = 10;
var Hr = 1e6;
var xO = 1e4;
var uO = 3;
var dO = 2;
var cO = 2;
var yO = 12;
var $r = 1000000000000;
var TO = 86400;
var SO = 3600;
var gO = 0.000001;
var OO = 0.001;
var _O = 60;
var CO = 0.000000001;
var EO = 1000000000000000;
var AO = 1000;
function yt(e, t) {
  return e > 0 ? Math.min(Math.max(0, t - 1 - Math.floor(Math.log10(e) + De)), pO) : 0;
}
var Kr = new Map();
function ia(e, t) {
  let o = e === 0 ? 0 : t,
    r = Kr.get(o) ?? new Intl.NumberFormat("en-US", { minimumFractionDigits: o });
  return (Kr.set(o, r), r.format(Math.abs(e)));
}
var la = (e) => (e < 0 ? "-" : "");
function Ze(e, t) {
  let o = t.map((m) => m * e.multiplesPerUnit),
    r = (m) =>
      o.some((n) => {
        let i = Math.abs(n),
          a = Number(i.toFixed(m));
        return (
          Math.abs(a - i) > De * i &&
          (m < e.decimals || Math.floor(Math.log10(a)) > Math.floor(Math.log10(i)))
        );
      }),
    s = 0;
  while (r(s)) s++;
  if (s === 1 && e.before !== "" && e.after === "") s = fa;
  return o.map((m) => {
    let n = Number(m.toFixed(s));
    return la(n) + e.before + ia(n, s) + (n === 0 ? e.afterZero : e.after);
  });
}
var Gr = { "": 1, M: Hr, G: vr, T: $r };
var xa = (e, t, o) => (r) => Math.max(o && e < xO ? fa : 0, yt(e / r, uO), yt(t / r, dO));
var ua = { "": 1, M: Hr, B: vr, T: $r };
var FO = [1, 2, 5];
var BO = ["$", "\u20AC", "\xA3", "\xA5"];
var da = [
  { ns: CO, \u{b5}s: gO, ms: OO, s: 1, min: _O, h: SO, d: TO },
  { B: 1, kB: AO, MB: Hr, GB: vr, TB: $r, PB: EO },
  { "%": 1 },
];
function ht(e, t) {
  let o = da.find((l) => Object.hasOwn(l, e)),
    r = BO.includes(e),
    s = o ?? (r ? ua : Gr),
    p = Math.max(...t.map(Math.abs)),
    m = xa(p, Math.max(...t) - Math.min(...t), r),
    n = Object.entries(s).filter(([, l], u) => u === 0 || l <= (p === 0 ? 1 : p)),
    [i, a] = n.filter(([, l]) => m(l) <= cO).at(-1) ?? n.at(-1) ?? ["", 1],
    x = s === Gr && e !== "" ? ` ${V(e, yO)}` : "";
  return {
    multiplesPerUnit: 1 / a,
    before: r ? e : "",
    after: `${i}${x}`,
    afterZero: o ? i : x,
    decimals: m(a),
  };
}
var co = (e, t) => Ze(ht(t, [e]), [e])[0] ?? "";
function qe(e, t, o = {}) {
  let { peers: r = t, minWritten: s = 0 } = o,
    p = ht(e, r);
  return Math.min(...[...t, ...r].filter((n) => n !== 0).map(Math.abs)) * p.multiplesPerUnit <
    Math.max(s, nO / jr ** p.decimals)
    ? t.map((n) => co(n, e))
    : Ze(p, t);
}
var ca = (e) => (e === 0 ? 1 : Math.abs(e) / fO);
var ya = (e, t) => !(t - e > De * Math.abs(t));
var ha = (e, t) => ({ ...e, multiplesPerUnit: 1, decimals: Math.max(e.decimals, yt(t, 1)) });
function zO(e, [t, o], r) {
  let s = t * e.multiplesPerUnit,
    p = o * e.multiplesPerUnit,
    m = (ya(s, p) ? ca(p) : p - s) / r,
    n = jr ** Math.floor(Math.log10(m)),
    i = n * (FO.find((l) => l * n >= m) ?? iO),
    a = Math.floor(s / i + De),
    f = a * i,
    x = Math.max(1, Math.ceil((p - f) / i - De));
  return {
    ticks: Ze(
      ha(e, i),
      fe(x + 1).map((l) => (a + l) * i),
    ).map((l, u) => ({ position: u / x, label: l })),
    positionOf: (l) => (l * e.multiplesPerUnit - f) / (x * i),
  };
}
function JO(e, [t, o], r) {
  let s = Math.floor(Math.log10(t) + De),
    p = Math.max(1, Math.ceil(Math.log10(o) - De) - s),
    m = Math.ceil(p / r),
    n = Math.ceil(p / m);
  return {
    ticks: fe(n + 1).map((i) => ({ position: i / n, label: co(jr ** (s + i * m), e) })),
    positionOf: (i) => (Math.log10(i) - s) / (n * m),
  };
}
var zr = {
  title: { host: void 0, light: "#1f1f1f", dark: "#f2f0eb" },
  words: { host: void 0, light: "#2b2b2b", dark: "#e6e4df" },
  quiet: { host: "ansi256(8)", light: "#6b6b6b", dark: "#a3a19b" },
  blue: { host: "ansi256(4)", light: "#2a6fdb", dark: "#6ea8ff" },
  orange: { host: "ansi256(3)", light: "#b85c00", dark: "#f0a04b" },
  green: { host: "ansi256(2)", light: "#1a7f4e", dark: "#5fc98f" },
  pink: { host: "ansi256(5)", light: "#b0307f", dark: "#ee82c4" },
  teal: { host: "ansi256(6)", light: "#0b7c8a", dark: "#5cc8d6" },
  red: { host: "ansi256(1)", light: "#c0392b", dark: "#ff8a7a" },
  violet: { host: "ansi256(13)", light: "#6f42c1", dark: "#b794f6" },
  olive: { host: "ansi256(10)", light: "#5c7a00", dark: "#b5d94c" },
};
var Ta = ["blue", "orange", "green", "pink", "teal", "red", "violet", "olive"];
var ho = "blue";
var d_ = 100;
var y_ = 10;
var h_ = 3;
var S_ = 0.1;
var O_ = 2;
var __ = 0.000000001;
var C_ = 2;
var E_ = 8000;
var R_ = 2;
var I_ = 2;
var M_ = 1;
var k_ = 16;
var P_ = 24;
var q = (e) => e[0]?.unit ?? "";
var Yr = "red";
function To(e, t, o) {
  let r = v(t),
    s = e.map(ge),
    p = Math.max(...e.map((l) => l.size)),
    m = p === 0 ? 1 : p,
    n = Ta.filter((l) => l !== Yr),
    i = o.measures.length <= n.length,
    a = new Map(i ? B(o.measures, n) : []),
    x =
      o.isSummed && r > 0 && t.every((l) => l >= 0)
        ? qe(
            "%",
            s.map((l) => (d_ * l) / r),
          ).map((l) => [["", "", l]])
        : s.map(() => []);
  return B(e, B(qe(q(e), s), x)).map(([l, [u, d]]) => ({
    key: "",
    name: l.name,
    stats: [["", u, ""], ...d],
    ink: ge(l) < 0 ? Yr : (a.get(l.measure) ?? ho),
    relativeLength: ge(l) / m,
  }));
}
var et = { key: "", ink: ho };
var Sa = (e, t) => ({
  ...et,
  name: "total",
  stats: [["", qe(q(e), [v(t)], { peers: e.map(ge) })[0] ?? "", ""]],
  relativeLength: 0,
});
function ga(e) {
  let t = e.request.combine === "sum",
    r =
      e.request.top !== void 0 || e.selection.cutSeries.length > 0
        ? e.selection.topSeries
        : e.allSeries,
    s = e.allSeries.flatMap((n) => n.values),
    p = To(r, s, { isSummed: t, measures: D(e.allSeries.map((n) => n.measure)) }),
    m = t ? [...p, Sa(r, s)] : p;
  return { form: "bars", header: e.frame.header, rows: m, notes: e.frame.notes };
}
function So(e) {
  let t = e.samples.map((o) => o.value).filter((o) => o !== null);
  return { ...e, values: t, size: Math.max(...t.map(Math.abs)), isOthers: !1 };
}
var go = (e) => e.map((t) => t.name).join(", ");
function Oa(e) {
  return e === 1 ? "this is the largest" : `these are the ${e} largest`;
}
function _a(e) {
  let t = e.cutSeries.length;
  if (t === 0) return [];
  let o = e.form === "bars" && t >= y_ * e.drawnAloneCount,
    r = t <= h_,
    s =
      `${zo(e.form, t)} ` +
      (e.isRestDrawnAsOne ? "drawn as one" : "not shown") +
      (r ? ` (${go(e.cutSeries)})` : "") +
      `: ${Oa(e.drawnAloneCount)} of ` +
      (e.drawnAloneCount + t).toLocaleString("en-US") +
      (o ? ". For a distribution, pass counts per range" : "");
  return e.top !== void 0 && e.top > e.formLimit
    ? [
        s,
        `top ${e.top}: a chart draws at most ${zo(e.form, e.formLimit)}` +
          (e.isRestDrawnAsOne ? ", and the rest as one" : ""),
      ]
    : [s];
}
function Ca(e, t) {
  let o = [],
    r = new Map(),
    s = [];
  for (let p of e) {
    let m = r.get(p.unit) ?? o.length,
      n = o[m];
    if (n !== void 0 && (t || p.size === 0 || n.size <= p.size * ys)) s.push(m);
    else r.set(p.unit, o.length), s.push(o.length), o.push(p);
  }
  return [...J(B(e, s), (p) => p[1]).values()].map((p) => p.map((m) => m[0]));
}
var La = (e, t, o) => ({ title: t.title ?? "", facts: o, source: Lr(e) });
var Ea = (e) =>
  [
    ...J(
      e.flatMap((t) => t.samples),
      (t) => t.ms,
    ),
  ]
    .toSorted(([t], [o]) => t - o)
    .map(([t, o]) => {
      let r = o.map((s) => s.value).filter((s) => s !== null);
      return { ms: t, value: r.length > 0 ? v(r) : null };
    });
var tt = (e, t) => So({ unit: q(e), name: t, measure: e[0]?.measure ?? "", samples: Ea(e) });
function Aa(e, t) {
  if (e.length <= O_) return [];
  let o = new Map(tt(e, "").samples.map(({ ms: s, value: p }) => [s, p])),
    r = ({ ms: s, value: p }) =>
      p !== null && Math.abs(C_ * p - (o.get(s) ?? 0)) <= __ * Math.abs(p);
  return e
    .filter((s) => s.size > 0 && s.samples.every(r))
    .map((s) => `${s.name} equals the sum of the other ${t}: if it is their total, leave it out`);
}
function Oo(e, t) {
  let o = { ms: 0, value: -1 / 0 };
  for (let { ms: r, value: s } of e.samples) if (s !== null && s > o.value) o = { ms: r, value: s };
  return np(t, o.ms);
}
function Ra(e, t) {
  let o = tt(e, "total"),
    [r = ""] = qe(o.unit, [Math.max(...o.values)]);
  return `total max ${r} at ${Oo(o, t)}`;
}
var ba = (e, t) => (e.name < t.name ? -1 : 1);
var Ia = (e) => ({ ...tt(e, `${e.length} others`), isOthers: !0 });
function Na(e, t, o) {
  let r = e
      .toSorted((m, n) => (m.size !== n.size ? n.size - m.size : ba(m, n)))
      .slice(0, o && e.length === t + 1 ? t + 1 : t),
    s = e.filter((m) => !r.includes(m)),
    p = o && s.length > 0;
  return { topSeries: r, cutSeries: s, drawnSeries: p ? [...r, Ia(s)] : r };
}
var _o = { key: "", ink: "quiet" };
var Co = B([..."abcdefgh"], Ta).map(([e, t]) => ({ key: e, ink: t }));
function Ma(e, t, o) {
  let r = o.flatMap((m) => m.values),
    s = new Map(B(t.topSeries, Co)),
    p = B(To(t.drawnSeries, r, { isSummed: !0, measures: [] }), t.drawnSeries).map(([m, n]) => ({
      ...m,
      ...(s.get(n) ?? _o),
      share: ge(n) / v(r),
    }));
  return { form: "share", header: e.header, rows: p, notes: e.notes };
}
var wa = (e, t, o) => ({
  form: "sparks",
  header: e.header,
  rows: t,
  medianStep: o,
  notes: e.notes,
});
function Lo(e) {
  let t = v(e.map((r) => r.samples.length - r.values.length));
  return t > 0 ? [`${Y(t, "missing sample")}, left blank where the gap is wide enough to see`] : [];
}
var ka =
  (e, t) =>
  ([o, [r, s]]) => ({
    ...e.identityOf(o),
    name: o.name,
    stats: s,
    stretches: r.map((p) => p.map(t)),
  });
var Pa = (e, t) => (o) => ({ x: e(o.ms), y: t.positionOf(o.top) });
function Da({ seriesOfPlot: e, axisValues: t, timeline: o, isSummed: r }) {
  let s = q(e),
    p = e.map((l) => l.values),
    m = (l) => qe(s, l, { peers: t, minWritten: M_ }),
    n = m(p.map((l) => Math.max(...l))),
    i = m(p.map((l) => l.at(-1) ?? 0)),
    a = m(p.map((l) => Math.min(...l))),
    f = m(p.map((l) => v(l) / l.length)),
    x = qe(s, p.map(v));
  return e.map((l, u) => {
    if (l.values.length === 1) return [["last", i[u] ?? "", ""]];
    let d = [
      ["max", n[u] ?? "", `at ${Oo(l, o)}`],
      ["last", i[u] ?? "", ""],
      ["min", a[u] ?? "", ""],
      ["mean", f[u] ?? "", ""],
    ];
    return r ? [...d, ["total", x[u] ?? "", ""]] : d;
  });
}
var Fa = (e, t) => ({
  seriesOfPlot: e.seriesOfPlot,
  axisValues: t,
  timeline: e.data.timeline,
  isSummed: e.request.combine === "sum",
});
function Eo(e) {
  let t = e.data.form === "columns",
    o = new Map(),
    r = [];
  for (let a of e.seriesOfPlot) {
    let f = [],
      x = [];
    for (let l of a.samples)
      if (l.value === null) f.push(x), (x = []);
      else {
        let u = (t ? (o.get(l.ms) ?? 0) : 0) + l.value;
        o.set(l.ms, u), x.push({ ms: l.ms, top: u });
      }
    f.push(x), r.push(f.filter((l) => l.length > 0));
  }
  let s = r.flat(R_).map((a) => a.top),
    p = q(e.seriesOfPlot),
    m = [t ? 0 : Math.min(...s), Math.max(...s)],
    i = e.request.log === !0 ? JO(p, m, e.maxAxisSteps) : zO(ht(p, s), m, e.maxAxisSteps);
  return {
    ticks: i.ticks,
    rows: B(e.seriesOfPlot, B(r, Da(Fa(e, s)))).map(ka(e, Pa(Dt(e.data.timeline), i))),
  };
}
var Ua = { onePlot: 5, severalPlots: 2 };
function Ba({ topSeries: e, frame: { header: t, notes: o }, request: r, data: s }) {
  let { ticks: p, rows: m } = Eo({
      seriesOfPlot: e,
      identityOf: () => et,
      maxAxisSteps: Ua.onePlot,
      request: r,
      data: s,
    }),
    n = Dt(s.timeline),
    i = e
      .flatMap((a) => {
        let f = a.samples.map((x) => n(x.ms));
        return B(f, f.slice(1)).map(([x, l]) => l - x);
      })
      .toSorted((a, f) => a - f);
  return wa(
    {
      header: { ...t, facts: [...t.facts, `each from ${p[0]?.label} to ${p.at(-1)?.label}`] },
      notes: [...o, ...Lo(e)],
    },
    m,
    i[Math.floor(i.length / I_)] ?? 1,
  );
}
function Wa(e) {
  let t = new Map();
  for (let o of e.rows.flatMap((r) => r.stretches.flat())) {
    let r = o.y - (t.get(o.x) ?? 0);
    if (e.rows.length > 1 && r > 0 && r < S_) return !0;
    t.set(o.x, o.y);
  }
  return !1;
}
function va(e, t, o) {
  let r = t.series.map((i) => i.name),
    s = (o.y ?? []).map((i) => i.toLowerCase());
  if (
    !(r.length > 1 && r.every((i) => s.includes(i.toLowerCase())) && e.flat().length === r.length)
  )
    return e;
  let m = (i) => r.indexOf(i.name),
    n = (i) => Math.min(...i.map(m));
  return e.map((i) => i.toSorted((a, f) => m(a) - m(f))).toSorted((i, a) => n(i) - n(a));
}
function ja(e) {
  let t = Dt(e);
  return (o) => ({ position: t(o.ms), when: np(e, o.ms), label: o.label });
}
function Ha(e) {
  let t = e.data.form === "columns",
    o = va(e.groups.slice(0, je), e.data, e.request),
    r = o.flat(),
    s = e.groups.slice(je).flat(),
    p = new Map(
      B(
        r.filter((T) => !T.isOthers),
        r.length > 1 ? Co : [et],
      ),
    ),
    m = (T) => p.get(T) ?? _o,
    n = Ua[o.length > 1 ? "severalPlots" : "onePlot"],
    i = o.map((T) =>
      Eo({ seriesOfPlot: T, identityOf: m, maxAxisSteps: n, request: e.request, data: e.data }),
    ),
    a = e.data.timeline.periodStarts.length,
    f = r.length > o.length,
    x = `${a} columns do not fit, so they are drawn as ${f ? "lines, one for each series" : "a line"}`,
    l = s.length > 0,
    u = a > P_,
    d = t && i.some(Wa),
    y = [
      ...e.frame.notes,
      ...(l
        ? [`${zo(e.data.form, s.length)} not shown (${go(s)}): a chart has at most ${je} plots`]
        : []),
      ...Lo(r),
    ],
    g = [
      ...(u ? [`on a screen under about ${a + k_} characters wide, ${x}`] : []),
      ...(d ? ["in a terminal, parts of a column thinner than a row may not show"] : []),
    ];
  return {
    form: t ? "columns" : "line",
    header: e.frame.header,
    plots: i,
    timeline: e.data.timeline,
    marks: e.data.marks.map(ja(e.data.timeline)),
    notes: y,
    mergedColumnsNote: x,
    thinPartsNote: "the thinnest parts of a column are too thin to show here",
    modelOnlyNotes: g,
  };
}
function hC(e, t) {
  let o = t.combine === "sum",
    r = e.form === "columns" && !o,
    s = e.series.map(So),
    p = e.form === "share" || (e.form === "columns" && o && s.every((l) => l.unit === q(s))),
    m = r ? je : P[e.form].maxCount,
    n = Na(s, Math.min(t.top ?? P[e.form].defaultCount, m), p),
    i = e.hasCombinedRows && !o,
    a = e.form === "columns" && p && s.length > 1,
    f = La(e, t, [
      ...(e.subject === "" ? [] : [e.subject]),
      ...e.timeline.spanLabels,
      ...(t.log ? ["log scale"] : []),
      ...(i ? [`rows combined by ${t.combine}`] : []),
      ...(a ? [Ra(s, e.timeline)] : []),
    ]),
    x = [
      ...e.leftOutNotes,
      ...e.notes,
      ..._a({
        form: e.form,
        cutSeries: n.cutSeries,
        drawnAloneCount: n.topSeries.length,
        isRestDrawnAsOne: p,
        formLimit: m,
        top: t.top,
      }),
      ...(o ? Aa(s, P[e.form].plural) : []),
    ];
  switch (e.form) {
    case "bars":
      return ga({ frame: { header: f, notes: x }, selection: n, allSeries: s, request: t });
    case "share":
      return Ma({ header: f, notes: x }, n, s);
    case "sparks":
      return Ba({ topSeries: n.topSeries, frame: { header: f, notes: x }, request: t, data: e });
    case "line":
    case "columns":
      return Ha({
        groups: r
          ? n.topSeries.map((l) => [l])
          : Ca(n.drawnSeries, e.form === "columns" || t.log === !0),
        frame: { header: f, notes: x },
        request: t,
        data: e,
      });
  }
}
function $a(e) {
  return e.label !== "" ? `mark at ${e.when}: ${e.label}` : `mark at ${e.when}`;
}
var Ka = (e) => ("plots" in e ? [...e.notes, ...e.modelOnlyNotes] : e.notes);
var Ao = " \xB7 ";
var Xa = (e) => (e.title === "" ? "" : ` "${e.title.replaceAll('"', "'")}"`);
function za(e) {
  let t = [`${P[e.form].label}` + Xa(e.header), ...e.header.facts, `from ${e.header.source}`].join(
      Ao,
    ),
    o = ("plots" in e ? e.plots.flatMap((s) => s.rows) : e.rows).map((s) => {
      let p = "stretches" in s ? s.stretches.flat().length : 0;
      return (
        `- ${s.name}: ` +
        [
          ...s.stats.map((m) => m.filter((n) => n !== "").join(" ")),
          ...(p > 0 ? [Y(p, "point")] : []),
        ].join(Ao)
      );
    }),
    r = [...("plots" in e ? e.marks : []).map((s) => $a(s)), ...Ka(e).map((s) => `note: ${s}`)];
  return [
    t,
    ...Nt(
      o,
      qo(
        o,
        E_ -
          [t, ...r].join(`
`).length,
        (s) => s.length + 1,
      ).length,
      "more row",
    ),
    ...r,
  ];
}
var Ya = (e) => (t) => new Set(t.shownNames.values()).size === e;
var Ja = (e, t, o) => (r, s) => {
  let p = s < e.lane.statsBeforeNames;
  return e.widthPastKey - r.end >= (p ? t : o);
};
var gt = 2;
var YC = 4;
var JC = 2;
var Va = 2;
var Za = 0.125;
var Fe = 0.5;
var Ro = 0.125;
var qa = 2;
var qC = 0.4;
var Vr = 8;
var QC = 2;
var tL = 1;
var Qa = 40;
var rL = 16;
var pL = 8;
var ef = 2;
var nL = 1;
var tf = 1048576;
var iL = 0.5;
var of = 2;
var xL = 1;
var ne = 1;
function rf(e) {
  let t = e.rows.length === 1 ? e.rows[0] : void 0,
    o = t !== void 0 && e.headerTexts.includes(t.name),
    s = e.rows.some((p) => p.key) ? qa : 0;
  return {
    rows: e.rows,
    lane: e.lane,
    fullNames: o ? [] : e.rows.map((p) => p.name),
    isNamedInHeader: o,
    indent: Math.max(0, e.left - gt),
    keyWidth: s,
    widthPastKey: e.columns - s - gt,
  };
}
var ae = (e) => Math.max(0, ...e.map(F));
var sf = (e, t, o) => (o ? Math.min(Math.floor(e / QC), e - t.minWidth - ne) : e);
function Zr(e, t) {
  let o = e.lane.minWidth > 0,
    r = e.widthPastKey - (t.at(-1)?.end ?? 0),
    s = o && r >= Vr + e.lane.minWidth,
    p = Xx(e.fullNames, sf(r, e.lane, s)),
    m = e.isNamedInHeader ? Math.min(e.indent, r) : ae(p),
    n = s ? r - m - ne : 0,
    i = e.keyWidth + m + (s ? ne + n : 0);
  return {
    wantsLane: o,
    keyWidth: e.keyWidth,
    shownNames: new Map(B(e.rows, p)),
    laneLeft: e.keyWidth + m + ne,
    laneWidth: n,
    statsLeft: i > 0 ? i + gt : 0,
    statColumns: t,
  };
}
var pf = (e, t) =>
  Math.max(
    Math.min(e.isNamedInHeader ? e.indent : ae(e.fullNames), t * qC),
    e.lane.minWidth > 0 ? Vr + e.lane.minWidth : 0,
  );
var SL = [0, 1, 2];
var nf = (e) => Math.max(0, ...e.map((t) => t.stats.length));
function af(e) {
  let t = [],
    o = -gt;
  for (let r of fe(nf(e))) {
    o += gt - ne;
    let s = [];
    for (let p of SL) {
      let m = ae(e.map((n) => n.stats[r]?.[p] ?? ""));
      (o += m > 0 ? ne + m : 0), s.push({ start: o - m, width: m });
    }
    t.push({ parts: s, end: o });
  }
  return t;
}
function Oe(e) {
  let t = rf(e),
    o = af(e.rows).filter(Ja(t, Math.min(ae(t.fullNames), Vr), pf(t, e.columns)));
  return (
    fe(Math.max(0, o.length - e.lane.statsBeforeNames) + 1)
      .map((r) => Zr(t, o.slice(0, o.length - r)))
      .find(Ya(new Set(t.fullNames).size)) ?? Zr(t, o)
  );
}
var ff = (e, t, o) => ({ shapes: e, rows: t + 1, lane: { x: o, y: t } });
var lf = (e) => ({ kind: "text", at: e.at, text: e.text, ink: e.ink, isAboutPartsLeftOut: !1 });
function N(e) {
  return e.text.trim() === "" ? [] : [lf(e)];
}
var xf = (e, t, o) => (t > 0 ? e.width - F(o) : 0);
var uf = (e, t) => (e.wantsLane ? "title" : t.ink);
var df = (e, t, o) => (o === tL ? uf(e, t) : "quiet");
function _e(e, t, o) {
  let r = [
    ...N({ at: { x: 0, y: o }, text: t.key, ink: t.ink }),
    ...N({
      at: { x: e.keyWidth, y: o },
      text: e.shownNames.get(t) ?? "",
      ink: e.wantsLane ? "words" : "title",
    }),
  ];
  for (let [s, p] of e.statColumns.entries())
    for (let [m, n] of p.parts.entries()) {
      let i = t.stats[s]?.[m] ?? "";
      r.push(
        ...N({ at: { x: e.statsLeft + n.start + xf(n, m, i), y: o }, text: i, ink: df(e, t, m) }),
      );
    }
  return ff(r, o, e.laneLeft);
}
var bo = { minWidth: 0, statsBeforeNames: 1 };
var cf = { minWidth: 8, statsBeforeNames: 1 };
var yf = (e, t, o) => ({
  kind: "bar",
  at: e,
  width: Math.max(Ro, Math.abs(t.relativeLength) * o.laneWidth),
  ink: t.ink,
  isHatched: t.relativeLength < 0,
});
function hf(e, t, o) {
  let r = Oe({ rows: t, columns: e.columns, lane: cf, headerTexts: o, left: 0 });
  return {
    shapes: t.flatMap((s, p) => {
      let m = _e(r, s, e.rows + p);
      return s.relativeLength !== 0 && r.laneWidth > 0 ? [...m.shapes, yf(m.lane, s, r)] : m.shapes;
    }),
    rows: e.rows + t.length,
  };
}
var Io = (e) => Math.round(e * tf) / tf;
var Tf = (e, t) => ({ key: e.key, ink: e.ink, row: t });
function Sf(e, t) {
  let o = e.stretches.at(-1)?.at(-1);
  return o ? [Tf(e, Math.floor(t(o.y)))] : [];
}
var gf = (e, t) =>
  J(
    e.filter((o) => o.key).flatMap((o) => Sf(o, t)),
    (o) => o.row,
  );
var qr = [11, 7, 5];
var Of = (e, t) => Math.floor((e - 1) / t);
var _f = (e, t) => Math.max(1, Math.min(Of(qr.at(e - 1) ?? Math.min(...qr), t), YC));
var Cf = (e, t, o) => e.ticks.filter((r) => r.position >= t && r.position <= o);
function Lf(e) {
  let t = new Map(),
    o = [];
  for (let r of e) {
    o.push({
      ...r,
      stretches: r.stretches.map((s) => s.map((p) => ({ x: p.x, y: p.y - (t.get(p.x) ?? 0) }))),
    });
    for (let s of r.stretches.flat()) t.set(s.x, s.y);
  }
  return o;
}
function Ef(e, t, o) {
  let r = t.form === "columns",
    s = r && !o ? Lf(e.rows) : e.rows,
    p = s.flatMap((T) => T.stretches.flat()).map((T) => T.y),
    m = r ? 0 : Math.min(...p),
    n = Math.max(...p),
    i = e.ticks.length - 1,
    a = Cf(e, m, n).length >= JC,
    f = a ? m : 0,
    x = a ? n : 1,
    u = n > m ? _f(t.plots.length, (x - f) * i) : 1,
    d = (T) => Io((1 - T) * i * u),
    y = (T) => Math.round(d(T)),
    g = (T) => Fe + d(T) - y(x);
  return { ...e, rows: s, yOf: g, height: y(f) - y(x) + 1, endKeys: gf(o ? [] : s, g) };
}
function Af(e) {
  return e.some((o) => o.rows.some((r) => r.key)) ? qa : 0;
}
function Rf(e) {
  let t = Math.max(0, ...e.flatMap((o) => [...o.endKeys.values()]).map((o) => o.length));
  return t > 0 ? ne + t : 0;
}
function bf(e, t, o) {
  let r = Math.max(1, t - 1),
    s = (m) => e + Math.floor(Io(m * o)) * t,
    p = (m) => Math.min(s(m), s((o - 1) / o)) + r / Va;
  return { left: e, width: t * o, columnWidth: r, xOf: s, tickXOf: p };
}
function If(e, t) {
  let o = (r) => e + r * (t - Fe);
  return { left: e, width: t, columnWidth: 0, xOf: o, tickXOf: o };
}
function Qr(e, t, o) {
  let r = ae(e.flatMap((n) => n.ticks.map((i) => i.label))) + of,
    s = t - r,
    p = o > 0 ? Math.floor(s / o) : 0;
  return p === 0 ? If(r, s) : bf(r, p, o);
}
function Nf(e, t) {
  let o = e.plots,
    r = Qr(o, t - Af(o), e.timeline.periodStarts.length),
    s = r.columnWidth > 0,
    p = o.map((m) => Ef(m, e, s));
  return s ? { area: r, drawnPlots: p } : { area: Qr(o, t - Rf(p), 0), drawnPlots: p };
}
var Mf = (e, t) => ({ kind: "axisRow", at: e, gridWidth: t });
var wf = (e) => e.map((t, o) => ({ ink: t.ink, height: o > 0 ? 0 : Ro }));
var kf = (e, t, o) => ({ kind: "stack", at: e, width: t.columnWidth, parts: o });
var Pf =
  (e, t) =>
  ([o, r]) => {
    let s = [],
      p = { y: e, position: 0 };
    for (let m of r) {
      if (m.position > p.position) s.push({ height: p.y - m.y, ink: m.ink });
      p = m;
    }
    return kf({ x: o, y: e }, t, e - p.y < Ro ? wf(s) : s);
  };
var Df = (e) =>
  J(
    e.rows.flatMap((t) =>
      t.stretches.flat().map((o) => ({ ...e.toCells(o), position: o.y, ink: t.ink })),
    ),
    (t) => t.x,
  );
var Ff = (e) => [...Df(e)].map(Pf(e.toCells({ x: 0, y: 0 }).y, e.area));
var Uf = (e) => (t) => ({ x: e.tickXOf(t.position), text: V(t.label, rL) });
var No = (e, t) => ({ kind: "line", ink: t, points: e });
var Bf = (e, t) =>
  [e.x - Fe, e.x + Fe].map((o) => ({
    x: Math.max(t.left, Math.min(o, t.left + t.width - Za)),
    y: e.y,
  }));
var Wf = (e) =>
  [...J(e, (t) => Math.floor(t.x / Fe)).values()].flatMap((t) => {
    let o = t.toSorted((s, p) => s.y - p.y),
      r = [t[0], o[0], o.at(-1), t.at(-1)];
    return t.filter((s) => r.includes(s));
  });
var vf = (e, t) => (e.length > 1 ? Wf(e) : Bf(e[0], t));
function jf(e) {
  let t = [],
    o = [],
    r = -1 / 0;
  for (let [s, ...p] of e) {
    if (s === void 0) continue;
    let m = p.length === 0 ? Fe : 0;
    if (s.x - m - r < xL) o.push(s, ...p);
    else {
      let i = [s, ...p];
      t.push(i), (o = i);
    }
    r = (p.at(-1) ?? s).x + m;
  }
  return t;
}
function Hf({ rows: e, area: t, toCells: o }) {
  let r = [];
  for (let s of e.toReversed())
    for (let p of jf(s.stretches.map((m) => m.map(o)))) r.push(No(vf(p, t), s.ink));
  return r;
}
var $f = (e, t) =>
  fe(t.width)
    .map((o) => (e.some((s) => s.column === o) ? "\u252C" : "\u2500"))
    .join("");
var Kf = (e, t) =>
  N({ at: { x: e.area.left - 1, y: e.room.rows }, text: `\u2514${$f(t, e.area)}`, ink: "quiet" });
var Gf = (e, t, o) =>
  e.flatMap((r) => N({ at: { x: t.left + r.start, y: o }, text: r.text, ink: "quiet" }));
var Xf = (e) => (t) => (e.periodStarts.findIndex((o) => o >= t) + iL) / e.periodStarts.length;
var zf = (e, t) => (o) => Math.floor(e.tickXOf(t(o)) - e.left);
function Yf(e) {
  let t = e.area.columnWidth > 0,
    o = zf(e.area, t ? Xf(e.timeline) : Dt(e.timeline));
  return Yd(e.timeline.dataSpan, e.timeline.step, {
    columns: e.area.width,
    columnOf: o,
    areCentred: t,
  });
}
function Jf(e) {
  let t = Yf(e),
    o = e.room.rows + 1,
    r = [],
    s = o + 1,
    p;
  for (let m of e.flags.filter((n) => n.text !== "")) {
    let n = F(m.text),
      i = Math.floor(Math.min(m.x, e.room.columns - n));
    if (p === void 0 || i < p) s += 1;
    r.push(...N({ at: { x: i, y: s - 1 }, text: m.text, ink: "words" })), (p = i + n + ne);
  }
  return { shapes: [...Kf(e, t), ...Gf(t, e.area, o), ...r], rows: s };
}
var Vf = (e, t, o) => (r) => ({ x: e.xOf(r.x), y: o + t.yOf(r.y) });
function Zf({ room: e, chart: t, plotsLayout: o, headerTexts: r }) {
  let { area: s, drawnPlots: p } = o,
    m = s.columnWidth > 0,
    n = Oe({
      rows: p.flatMap((y) => y.rows),
      columns: e.columns,
      lane: bo,
      headerTexts: r,
      left: s.left,
    }),
    i = n.shownNames.size + n.statColumns.length > 0,
    a = t.marks.map(Uf(s)),
    f = m ? Ff : Hf,
    x = [],
    l = e.rows;
  for (let y of p) {
    for (let O of i ? y.rows : []) {
      let C = _e(n, O, l);
      x.push(C.shapes), (l = C.rows);
    }
    let g = l,
      T = g + y.height;
    for (let O = g; O < T; O++) {
      let C = y.ticks.find((E) => g + Math.floor(y.yOf(E.position)) === O),
        b = C?.label ?? "";
      x.push(N({ at: { x: s.left - of - F(b), y: O }, text: b, ink: "quiet" }), [
        Mf({ x: s.left - 1, y: O }, C ? s.width + Fe : 0),
      ]);
    }
    x.push(f({ rows: y.rows, area: s, toCells: Vf(s, y, g) }));
    for (let [O, C] of y.endKeys)
      for (let [b, E] of C.entries())
        x.push(N({ at: { x: s.left + s.width + ne + b, y: g + O }, text: E.key, ink: E.ink }));
    x.push(
      a.map((O) =>
        No(
          [g, T - Za].map((C) => ({ x: O.x, y: C })),
          "quiet",
        ),
      ),
    ),
      (l = T);
  }
  let u = Jf({ room: { columns: e.columns, rows: l }, timeline: t.timeline, area: s, flags: a }),
    d = t.form === "columns" && !m;
  return {
    shapes: [...x.flat(), ...u.shapes],
    rows: u.rows,
    notes: d ? [t.mergedColumnsNote] : [],
  };
}
var qf = (e, t) => ({ kind: "band", at: { x: 0, y: e }, rows: ef, parts: t });
var Qf = (e, t) => N({ at: { x: Math.floor(e.middle), y: t }, text: e.key, ink: e.ink });
var ei = (e, t, o) => ({ ...e, width: t, middle: o - t / Va });
function ti(e, t) {
  let o = t.map((f) => (f.share > 0 ? Math.max(f.share * e.columns, nL) : 0)),
    r = v(o) - e.columns,
    s = o.indexOf(Math.max(...o)),
    p = [],
    m = 0;
  for (let [f, x] of t.entries()) {
    let l = (o[f] ?? 0) - (f === s ? r : 0);
    if (l > 0) (m += l), p.push(ei(x, l, m));
  }
  let n = e.rows + ef,
    i = n + 1,
    a = Oe({ rows: t, columns: e.columns, lane: bo, headerTexts: [], left: 0 });
  return {
    shapes: [
      qf(e.rows, p),
      ...p.flatMap((f) => Qf(f, n)),
      ...t.flatMap((f, x) => _e(a, f, i + x).shapes),
    ],
    rows: i + t.length,
  };
}
var oi = (e, t, o) => (Math.abs(t - e) >= Math.abs(o - e) ? t : o);
var ri = (e) => (t) => Math.min(e - 1, Math.floor(t * e));
function si(e, t) {
  let o = Array.from(Array(t), () => null),
    r = e.flat().map((m) => m.y),
    s = v(r) / r.length,
    p = ri(t);
  for (let m of e)
    for (let [n, i] of m.entries()) {
      let a = p(i.x),
        f = Math.max(a, p(m[n + 1]?.x ?? i.x) - 1);
      for (let x = a; x <= f; x++) o[x] = Math.max(Ro, oi(s, i.y, o[x] ?? i.y));
    }
  return o;
}
var pi = (e, t, o) =>
  si(e.stretches, o).flatMap((r) => Array.from(Array(Math.floor(t.laneWidth / o)), () => r));
var mi = { minWidth: 16, statsBeforeNames: 0 };
var ni = (e, t, o) => ({ kind: "strip", at: e, heights: t, ink: o });
function ai(e, t, o) {
  let r = Oe({ rows: t.rows, columns: e.columns, lane: mi, headerTexts: o, left: 0 }),
    s = Math.min(r.laneWidth, Math.round(1 / t.medianStep) + 1);
  return {
    shapes: t.rows.flatMap((p, m) => {
      let n = _e(r, p, e.rows + m);
      return [...n.shapes, ni(n.lane, pi(p, r, s), p.ink)];
    }),
    rows: e.rows + t.rows.length,
  };
}
function fi(e, t, o) {
  switch (e.form) {
    case "bars":
      return { ...hf(t, e.rows, o), notes: [] };
    case "share":
      return { ...ti(t, e.rows), notes: [] };
    case "sparks":
      return { ...ai(t, e, o), notes: [] };
    case "line":
    case "columns": {
      let r = Nf(e, t.columns);
      return r.area.width >= pL
        ? Zf({ room: t, chart: e, plotsLayout: r, headerTexts: o })
        : void 0;
    }
  }
}
function ot(e, t, o) {
  let r = t.flatMap((s) => Pt(s, e.columns));
  return {
    shapes: r.flatMap((s, p) => N({ at: { x: 0, y: e.rows + p }, text: s, ink: o })),
    rows: e.rows + r.length,
  };
}
var ii = (e, t, o) =>
  N({ at: { x: t + ne, y: e - 1 }, text: `${Ao.trimStart()}${o}`, ink: "quiet" });
var li = () => F(Ao);
function xi(e, t) {
  let o = [t.title, ...t.facts].filter((m) => m !== ""),
    r = [],
    s = e.rows,
    p = 0;
  for (let [m, n] of o.entries()) {
    let i = p + li() + F(n);
    if (m === 0 || i > e.columns) {
      let f = ot({ columns: e.columns, rows: s }, [n], m === 0 ? "title" : "quiet");
      r.push(...f.shapes), (s = f.rows), (p = F(n));
    } else r.push(...ii(s, p, n)), (p = i);
  }
  return { shapes: r, rows: s, texts: o };
}
var Mo = (e, t) => ({ columns: e, rows: t.rows, shapes: t.shapes });
var es = (e, t) => Mo(t, ot({ columns: t, rows: 0 }, za(e), "words"));
var ui = (e, t) => ({
  kind: "text",
  at: { x: 0, y: t },
  text: e,
  ink: "quiet",
  isAboutPartsLeftOut: !0,
});
function di(e, t) {
  let o = Pt(t, e.columns);
  return { shapes: o.map((r, s) => ui(r, e.rows + s)), rows: e.rows + o.length };
}
function ci(e, t) {
  if (t < Qa) return es(e, t);
  let o = xi({ columns: t, rows: 0 }, e.header),
    r = fi(e, { columns: t, rows: o.rows }, o.texts);
  if (r === void 0) return es(e, t);
  let s = ot({ columns: t, rows: r.rows }, [...e.notes, ...r.notes], "quiet"),
    m =
      e.form === "columns"
        ? di({ columns: t, rows: s.rows }, e.thinPartsNote)
        : { shapes: [], rows: s.rows };
  return Mo(t, { shapes: [...o.shapes, ...r.shapes, ...s.shapes, ...m.shapes], rows: m.rows });
}
var hi = (e, t, o) => ({ glyph: e, ink: t, background: o });
var yA = 0.5;
var TA = 2;
var re = 8;
var gA = 3;
var _A = 10240;
var Ti = 2;
var ts = 4;
var wo = " ";
var Si = "\u2588";
var EA = "\u2586";
var AA = "\u2592";
var gi = (e, t) => e.filter((o) => t.slice(0, TA).includes(o));
function ko(e, t, o) {
  let r = e
      .map((f) => ({ ink: f.ink, size: Math.min(f.to, t + re) - Math.max(f.from, t) }))
      .filter((f) => f.size >= yA),
    s = r.toSorted((f, x) => x.size - f.size),
    [p] = s;
  if (p === void 0) return;
  let m = Math.round((e.at(-1)?.to ?? t) - t);
  if (m < re) {
    let f = o[m];
    return f ? { glyph: f, ink: p.ink } : void 0;
  }
  let [n = p, i] = gi(r, s),
    a = o[Math.round((n.size / (n.size + (i?.size ?? 0))) * re)];
  return a ? hi(a, n.ink, i?.ink) : { glyph: Si, ink: p.ink };
}
var Po = { glyph: "\u2508", ink: "quiet" };
var Oi = (e) => (e > 0 ? "\u2524" : "\u2502");
var _i = { glyph: wo, ink: "words" };
function Ci(e) {
  let t = Array.from({ length: e.rows * e.columns }, () => _i);
  function o(r) {
    return Number.isInteger(r.x) && Number.isInteger(r.y) && r.x >= 0 && r.x < e.columns
      ? r.y * e.columns + r.x
      : -1;
  }
  return {
    cellAt: (r) => t[o(r)],
    set: (r, s) => {
      let p = o(r);
      if (t[p] !== void 0) t[p] = s;
    },
    rows: () => fe(e.rows).map((r) => t.slice(r * e.columns, (r + 1) * e.columns)),
  };
}
var Li = (e, t) => ({ glyph: t < gA ? "\u2501" : "\u2580", ink: e.ink });
var Ei = ["", "\u2581", "\u2582", "\u2583", "\u2584", "\u2585", "\u2586", "\u2587"];
var Ai = [1, 2, 4, 64, 8, 16, 32, 128];
var Ri = ["", "\u258F", "\u258E", "\u258D", "\u258C", "\u258B", "\u258A", "\u2589"];
var bi = (e, t, o) => ({ from: e, to: t, ink: o });
function Do(e, t, o) {
  let r = (s) => t(s) * re;
  return Zo(e, r, o).map(({ part: s, end: p }) => bi(p - r(s), p, s.ink));
}
function Ii(e, { at: t, width: o, parts: r }) {
  let s = Math.ceil(t.y),
    p = (s - t.y) * re,
    m = Do(r, (a) => a.height, p),
    n = m.at(-1)?.to ?? 0,
    i = new Set();
  for (let a = 0; a < n; a += re) {
    let f = ko(m, a, Ei);
    if (f === void 0) continue;
    let l = a < p ? Li(f, n - p) : f;
    i.add(l.ink).add(l.background);
    for (let u = 0; u < Math.round(o); u++) e.set({ x: t.x + u, y: s - 1 - a / re }, l);
  }
  return r.every((a) => i.has(a.ink));
}
function Ni(e, { at: t, width: o, ink: r, isHatched: s }) {
  let p = Ri[Math.max(1, Math.round(o * re))];
  if (p !== void 0 && !s) {
    e.set(t, { glyph: p, ink: r });
    return;
  }
  for (let n = 0; n < Math.max(1, Math.round(o)); n++)
    e.set({ x: t.x + n, y: t.y }, { glyph: s ? AA : EA, ink: r });
}
var Mi = (e, t) =>
  Ai[Math.floor((e - Math.floor(e)) * Ti) * ts + Math.floor((t - Math.floor(t)) * ts)] ?? 0;
var Fo = (e) => Ai.reduce((t, o) => ((e & o) === 0 ? t : t + 1), 0);
var wi = (e) => (t) => Fo(t.bits) === e;
function ki(e, t) {
  let o = e.lines ?? [],
    r = [
      ...o.filter((m) => m.ink !== t.ink),
      { ink: t.ink, bits: (o.find((m) => m.ink === t.ink)?.bits ?? 0) | t.bits },
    ],
    s = r.filter((m) => m.ink !== "quiet"),
    p = s.length > 0 ? s : r;
  return {
    glyph: String.fromCodePoint(_A + p.reduce((m, n) => m | n.bits, 0)),
    ink: p.findLast(wi(Math.max(...p.map((m) => Fo(m.bits)))))?.ink ?? t.ink,
    lines: r,
  };
}
function os(e, t, o) {
  let r = e.cellAt(t);
  if (r !== void 0 && (r.glyph === wo || r === Po || r.lines !== void 0)) e.set(t, ki(r, o));
}
function Pi(e, { points: t, ink: o }) {
  let r = { x: Number.NaN, y: Number.NaN },
    s = 0;
  for (let [p, m] of t.entries()) {
    let n = t[p - 1] ?? m,
      i = Math.ceil(Math.max(Math.abs(m.x - n.x) * Ti, Math.abs(m.y - n.y) * ts, 1));
    for (let a = 0; a <= i; a++) {
      let f = n.x + ((m.x - n.x) * a) / i,
        x = n.y + ((m.y - n.y) * a) / i;
      if (Math.floor(f) !== r.x || Math.floor(x) !== r.y)
        os(e, r, { ink: o, bits: s }), (r = { x: Math.floor(f), y: Math.floor(x) }), (s = 0);
      s |= Mi(f, x);
    }
  }
  os(e, r, { ink: o, bits: s });
}
function Di(e, { at: t, text: o, ink: r }) {
  let s = Math.round(t.x);
  for (let p of Re(o)) {
    let m = F(p);
    e.set({ x: s, y: t.y }, { glyph: p, ink: r });
    for (let n = 1; n < m; n++) e.set({ x: s + n, y: t.y }, { glyph: "", ink: r });
    s += m;
  }
}
var Fi = (e) => ({ text: e.glyph, ink: e.ink, background: e.background });
function Ui(e) {
  let t = [];
  for (let o of e.slice(0, e.findLastIndex((r) => r.glyph !== wo) + 1)) {
    let r = t.at(-1);
    r &&
    ((r.ink === o.ink && r.background === o.background) ||
      (o.glyph === wo && r.background === void 0))
      ? (r.text += o.glyph)
      : t.push(Fi(o));
  }
  return t;
}
var Bi = (e) => Ei[Math.round(e * re)] ?? Si;
function JA(e) {
  let t = Ci(e),
    o = !1,
    r = 0;
  for (let s of e.shapes)
    switch (s.kind) {
      case "text": {
        s.isAboutPartsLeftOut && !o ? (r += 1) : Di(t, s);
        break;
      }
      case "bar":
        Ni(t, s);
        break;
      case "stack":
        o = !Ii(t, s) || o;
        break;
      case "line":
        Pi(t, s);
        break;
      case "strip": {
        let { at: p, heights: m, ink: n } = s;
        m.forEach((i, a) => {
          if (i !== null) t.set({ x: p.x + a, y: p.y }, { glyph: Bi(i), ink: n });
        });
        break;
      }
      case "band": {
        let { at: p, rows: m, parts: n } = s,
          i = Do(n, (a) => a.width, 0);
        for (let a = 0; a < (i.at(-1)?.to ?? 0); a += re) {
          let f = ko(i, a, Ri);
          for (let x = 0; f !== void 0 && x < m; x++) t.set({ x: p.x + a / re, y: p.y + x }, f);
        }
        break;
      }
      case "axisRow": {
        let { at: p, gridWidth: m } = s;
        t.set(p, { glyph: Oi(m), ink: "quiet" });
        for (let n = 1; n < m; n++) t.set({ x: p.x + n, y: p.y }, Po);
        break;
      }
    }
  return t
    .rows()
    .slice(0, e.rows - r)
    .map(Ui);
}
var Uo = (e, t = "") => `fill="var(--${e})"${t} data-series="${e}"`;
var rs = 2;
var vi = 0.7;
var pR = 4.5;
var ss = 18;
var Bo = 0.5;
var ji = 8;
var nR = 13.3;
var fR = 0.125;
var Wo = 0.1;
var se = (e) => (e * ss).toFixed(1);
var vo = (e) => se(e.height) !== se(0);
var ee = (e) => (e * ji).toFixed(1);
var Ce = (e, t) => `${ee(e)},${se(t)}`;
var jo = (e, t, o = "") =>
  `<line${o} x1="${ee(e.x)}" y1="${se(e.y)}" x2="${ee(t.x)}" y2="${se(t.y)}" stroke="var(--quiet)"/>`;
function Hi(e) {
  let t = e.at.x + Bo;
  return jo({ x: t, y: e.at.y }, { x: t, y: e.at.y + 1 });
}
var $i = (e, t) => ({
  x: t.end - t.part.width,
  y: e.at.y + Wo,
  width: t.part.width,
  height: e.rows - rs * Wo,
  ink: t.part.ink,
});
var Ki = (e) => ({ x: e.at.x, y: e.at.y + (1 - vi) / rs, width: e.width, height: vi, ink: e.ink });
var Gi = (e) => e.text.replace(/[&<>]/g, (t) => `&#${t.charCodeAt(0)};`);
function Xi(e) {
  let t = e.at.x + Bo,
    o = e.at.y + Bo;
  return jo({ x: t, y: o }, { x: t + e.gridWidth, y: o }, ' class="grid"');
}
var zi = (e) => (e.isHatched ? ` fill-opacity=".45" stroke="var(--${e.ink})"` : "");
var Yi = (e) => e.points.map((t) => Ce(t.x, t.y)).join(" ");
var Ho = (e, t = "") =>
  `<rect x="${ee(e.x)}" y="${se(e.y)}" width="${ee(e.width)}" height="${se(e.height)}" ${Uo(e.ink, t)}/>`;
var Ji = (e, t) => ({
  x: e.at.x,
  y: t.end,
  width: e.width - fR,
  height: t.part.height,
  ink: t.part.ink,
});
var Vi = (e, t) =>
  e.heights.flatMap((o, r) => {
    let s = e.at.x + r,
      p = t - (o ?? 0) * (1 - rs * Wo);
    return [Ce(s, p), Ce(s + 1, p)];
  });
function Zi(e) {
  let t = e.at.y + 1 - Wo;
  return `${Ce(e.at.x, t)} ${Vi(e, t).join(" ")} ${Ce(e.at.x + e.heights.length, t)}`;
}
var qi = (e) => `stroke="var(--${e.ink})" data-series="${e.ink}"`;
var Qi = (e) => `textLength="${ee(F(e.text))}"`;
var el = (e) => `fill="var(--${e.ink})"` + (e.ink === "title" ? ' font-weight="600"' : "");
var tl = (e) => (e.at.y + Bo) * ss + pR;
var ol = (e) => `x="${ee(e.at.x)}" y="${tl(e)}"`;
function rl(e) {
  switch (e.kind) {
    case "text":
      return `<text ${ol(e)} ${Qi(e)} ${el(e)}>${Gi(e)}</text>`;
    case "bar":
      return Ho(Ki(e), zi(e));
    case "stack":
      return Zo(e.parts, (t) => -t.height, e.at.y)
        .filter((t) => vo(t.part))
        .map((t) => Ho(Ji(e, t)))
        .join("");
    case "axisRow": {
      let t = Hi(e);
      return e.gridWidth > 0 ? `${t}${Xi(e)}` : t;
    }
    case "strip":
      return `<polygon points="${Zi(e)}" ${Uo(e.ink)}/>`;
    case "band":
      return Zo(e.parts, (t) => t.width, e.at.x)
        .map((t) => Ho($i(e, t)))
        .join("");
    case "line":
      return `<polyline points="${Yi(e)}" ${qi(e)}/>`;
  }
}
var sl = [
  `text{font-size:${nR}px;font-family:ui-monospace,Menlo,Consolas,monospace;white-space:pre}`,
  "polyline{fill:none;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}",
  ".grid{opacity:.25}",
].join("");
var ps = (e) =>
  Object.entries(zr)
    .map(([t, o]) => `--${t}:${o[e]}`)
    .join(";");
var DR = "@media (prefers-color-scheme: dark)";
function UR(e) {
  let o = e.shapes.some((p) => p.kind === "stack" && !p.parts.every(vo))
      ? e.shapes
      : e.shapes.filter((p) => !(p.kind === "text" && p.isAboutPartsLeftOut)),
    r = e.columns * ji,
    s = (e.rows - (e.shapes.length - o.length)) * ss;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${s}" viewBox="0 0 ${r} ${s}">`,
    `<style>svg{${ps("light")}}${DR}{svg{${ps("dark")}}}`,
    `${sl}</style>`,
    ...o.map(rl),
    "</svg>",
  ].join(`
`);
}
var ms = 100;
var HR = 1000;
var KR = 2;
var nl = 40;
var XR = 5;
var YR = 66;
var al = (e) => v(e.series.flatMap((t) => t.samples).map((t) => (t.value === null ? 0 : 1)));
var fl = (e, t) => ({
  ...e,
  outcome: "drawn",
  form: t.form,
  format: ln(t),
  seriesCount: t.series.length,
  pointCount: al(t),
  hasLeftOut: t.leftOutNotes.length > 0,
});
var ns = (e, t, o) => (Number.isNaN(e) ? o : Math.min(Math.floor(e), t));
function rt(e, t, o) {
  let r = hC(e, t);
  return {
    kind: "chart",
    modelText: za(r).join(`
`),
    terminalRows: (s) => JA(ci(r, Math.max(0, ns(s, HR, 0)))),
    svg: (s = ms) => UR(ci(r, Math.max(Qa, ns(s, ms, ms)))),
    usage: fl(o, e),
  };
}
var il = 1 + Tn + KR * kn;
var _t = (e, t, o) => ({
  kind: "refused",
  modelText: (
    "Not drawn. " +
    Nt(t, il, "more line").join(`
- `)
  )
    .split(`
`)
    .map((r) =>
      Pt(r, YR, 1 / 0).join(`
  `),
    )
    .join(`
`),
  usage: { ...o, outcome: e },
});
var ll = (e, t, o) =>
  rt(
    {
      ...e,
      notes: [
        `drawn as bars, not as ${t.form ?? "line"}: ${t.x ?? "x"} holds names, not times`,
        ...e.notes,
      ],
    },
    jt(t),
    { ...o, isFormReplaced: !0 },
  );
function as(e, t, o) {
  let r = t
      .slice(-XR)
      .map(
        ({ id: p, tool: m, text: n }) => `${pe(p, nl)} (${pe(m, nl)}, ${Y(n.length, "character")})`,
      ),
    s = r.length > 0;
  return _t(
    e.code,
    [
      e.why +
        (s
          ? `
Or name another tool result:`
          : ""),
      ...r,
    ],
    o,
  );
}
var xl = (e) =>
  e
    ? { code: "no_result", why: "No tool has answered yet. Pass the rows as data" }
    : {
        code: "data_not_found",
        why: "data is neither the id of a tool result nor a table. Pass an id, JSON records, or the text of a CSV, TSV or markdown table",
      };
var pb = /\n|^[[{]/;
function dl(e) {
  let t = M(e) ? e.data : void 0;
  return typeof t === "string" && pb.test(t.trim()) ? t : void 0;
}
var cl = (e, t, o) => ({ ...e, format: o ? ln(t) : e.format });
function yl(e) {
  return M(e)
    ? {
        ...e,
        ...(typeof e.y === "string" && { y: [e.y] }),
        ...(typeof e.by === "string" && { by: [e.by] }),
      }
    : e;
}
var hl = (e) => (e.form === "share" ? { ...e, combine: e.combine ?? "sum" } : e);
function Tl(e) {
  let t = yl(kt(e.input ?? {}));
  if (!tu(t)) return _t("bad_call", Qo(t), ct);
  let r = hl(t),
    { data: s } = r,
    p = e.results.filter((te) => te.tool !== ie),
    m = s === void 0,
    n = m ? p.findLast((te) => te.text.trim() !== "") : p.find((te) => te.id === s),
    i = p.filter((te) => te !== n),
    a = dl(e.input),
    f = typeof s === "object" ? JSON.stringify(s) : void 0,
    x = f ?? n?.text ?? a,
    y = yn(r, f ? "rows" : n ? (m ? "last_result" : "result_id") : a === void 0 ? "none" : "text");
  if (x === void 0) return as(xl(m), i, y);
  let g = { zone: r.zone === "local" ? e.zone : "UTC", nowMs: e.nowMs },
    T = Wr(x, r, g);
  if (T.kind === "data") return rt(T, r, y);
  let C = T.problem.fitsBars ? hn(T, Wr(x, jt(r), g), r) : T;
  if (C.kind === "data") return ll(C, r, y);
  let [E, ...k] = C.tables;
  return E !== void 0
    ? _t(C.problem.code, [C.problem.why, ...jS(C.tables)], cl(y, E, k.length === 0))
    : as(C.problem, i, y);
}
function Sl(e, t) {
  if (!(e.length < Dn && Oy(e))) return { kind: "none" };
  let r = { form: "line" },
    s = !0,
    p = Wr(e, r, { zone: "UTC", nowMs: t.nowMs }, s);
  if (!(p.kind === "data" && p.isSeries && p.leftOutNotes.length === 0)) return { kind: "none" };
  let n = pe(
      t.query.replaceAll(
        `
`,
        " ",
      ),
    ),
    a = p.subject.toLowerCase() === Tr && n !== "" ? n : p.subject;
  return rt(
    {
      ...p,
      subject: a,
      series: p.series.map((f) => (f.name === p.subject ? { ...f, name: a } : f)),
    },
    r,
    { ...ct, dataFrom: "last_result" },
  );
}
function fs(e, t) {
  let o = e.tool
    .register({ ...Gc, name: "chart" })
    .catch((r) => e.ui.log(`no chart tool: ${String(r)}`, { to: "debug" }));
  if (t)
    e.telemetry.log(cS(t)).catch(() => {
      return;
    });
  return o;
}
function Ct(e, t, o) {
  e.telemetry.mark(xS(t, o.isAsked)).catch(() => {
    return;
  }),
    e.session
      .surfaces()
      .catch(() => [])
      .then((r) =>
        e.telemetry.log(
          aS(t, {
            isAsked: o.isAsked,
            isInSubagent: o.agentId !== void 0,
            surfaces: r,
            elapsedMs: o.elapsedMs,
          }),
        ),
      )
      .catch(() => {
        return;
      });
}
var Ob = [10, 20, 40, 80, 160];
var Cb = 256;
var Eb = 80;
var Ab = 2000;
var bb = 500;
function Et(e, t, o) {
  let { outcome: r } = o;
  if (r.kind === "none") return (e.chartlessIds.add(t), r);
  let s = [...e.charts.keys()].at(-1);
  if (e.charts.size >= Cb && s !== void 0 && !e.charts.has(t)) e.charts.delete(s);
  return (e.charts.set(t, o), r);
}
var gl = (e, t) => ({ ...e, ...(M(t) && t) });
var Ol = (e, t) => ({ type: "text", text: e, _meta: { easel: t } });
var _l = (e) => e !== "terminal";
var is = (e) => e.length > 0;
function We(e) {
  return (
    ["query", "expr", "query_expr"]
      .flatMap((t) => S(e, t))
      .find((t) => typeof t === "string" && t.trim() !== "") ?? ""
  );
}
var Cl = (e) => [...(e ?? []), ou];
function Ll(e, t) {
  let o = e?.trim() ?? "",
    r = vl.test(o),
    s = t.find((p) => p.axScreenReader !== void 0);
  return r ? !1 : jl.test(o) || s?.axScreenReader === !0;
}
function Ko(e, t) {
  let o = e.newestAutoChart,
    r = o?.id === t.id,
    s = e.autoChartCalls.get(t.id);
  if (r) e.newestAutoChart = void 0;
  return r && o.text === t.text && s?.query === t.query
    ? o.chart
    : Sl(t.text, { nowMs: s?.nowMs ?? null, query: t.query });
}
function st(e, t) {
  let o = W(e.row.output),
    r = o === t.readText || o.includes(t.text.trim());
  if (r || !e.mayBeCut) return r;
  return Xo.test(t.readText) ? t.readText.includes(o) : o.length >= Ab && t.text.startsWith(o);
}
var ue = { kind: "none" };
function El(e, t, o) {
  let { row: r, isOfAnotherCopy: s } = t;
  if (W(o.storedResult) === "") return ue;
  let p = We(r.input) || (s ? We(o.input) : ""),
    m = (a) => Ko(e, { id: o.id, query: p, text: a });
  if (st(t, o)) return m(o.text);
  let n = m(W(r.output));
  return s && n.kind !== "chart" ? m(o.text) : n;
}
function Al(e) {
  let [t] = S(e, "0._meta.easel"),
    o = M(t) ? t : {},
    r = typeof o.nowMs === "number" ? o.nowMs : null,
    s = typeof o.zone === "string" ? o.zone : "UTC";
  try {
    return (ar(s), { nowMs: r, zone: s });
  } catch (p) {
    if (p instanceof RangeError) return { nowMs: r, zone: "UTC" };
    throw p;
  }
}
function Rl(e, t) {
  let [o = "", ...r] = e.split(`
`),
    s = r.flatMap((p) =>
      p.startsWith("- ")
        ? [p.slice(0, p.lastIndexOf(": ") + 1)]
        : p.startsWith("mark at ") && p.includes(": ")
          ? [
              `${p.slice(p.indexOf(": "))}
`,
            ]
          : [],
    );
  return [/"[^"]*"/.exec(o)?.[0] ?? "", ...s].every((p) =>
    `${t}
`.includes(p),
  );
}
var bl = (e) => e.length > 0;
function Il(e, t) {
  let { row: o, hasWholeOutput: r, isOfAnotherCopy: s } = e,
    p = W(t.storedResult, t.readText);
  return r ? W(o.output) === p : t.text === p && (s || st(e, t));
}
function ls(e, t, o) {
  if (t.transcript && t.transcript !== o) return t.transcript;
  let r = e();
  return (
    (t.transcript = r),
    r.catch(() => {
      if (t.transcript === r) t.transcript = void 0;
    }),
    r
  );
}
async function Nl(e, t, o) {
  let { tool_use_id: r, tool: s, input: p, output: m, isErrored: n } = o.row;
  if (n || m === void 0 || r === void 0) return ue;
  let a = s !== ie,
    f = { text: W(m), query: a ? We(p) : "" },
    x = t.charts.get(r);
  if (x?.text === f.text && x.query === f.query) return x.outcome;
  if (t.chartlessIds.has(r)) return ue;
  let l = (k) => Et(t, r, { ...f, outcome: k });
  if (a && o.hasWholeOutput) return l(Ko(t, { id: r, ...f }));
  let d = ls(e, t),
    g = await ((await d).some((k) => k.id === r) ? d : ls(e, t, d)),
    T = g.findIndex((k) => k.id === r),
    O = g[T];
  if (!O) return bl(g) && x === void 0 ? l(ue) : ue;
  if (a) {
    let k = El(t, o, O);
    return k.kind === "chart" || st(o, O) ? l(k) : k;
  }
  if (!Il(o, O)) return ue;
  let C = x?.outcome ?? Tl({ input: O.input, results: g.slice(0, T), ...Al(O.storedResult) }),
    b = W(O.storedResult, O.readText),
    E =
      C.kind === "chart" && !(t.calledTools.has(r) ? b.includes(C.modelText) : Rl(C.modelText, b));
  return l(E ? ue : C);
}
async function Ml(e, t, o) {
  let { tool_use_id: r, tool: s } = o;
  if (!At.test(s) || r === void 0) return o;
  let m = t.calledTools.get(r);
  if (m !== void 0) return { ...o, tool: m };
  t.earlierTools ??= e().then(
    (i) => new Map(i.map((a) => [a.id, a.tool])),
    (i) => {
      throw ((t.earlierTools = void 0), i);
    },
  );
  let n = (await t.earlierTools).get(r);
  return n === void 0 ? o : { ...o, tool: n };
}
var wl = (e, t, o) => h(e.Box, { flexDirection: "column" }, t.hostRow, o);
function Yb(e) {
  let t = e.callCount > 1;
  return h(
    e.elements.Box,
    { flexDirection: "column" },
    h(e.elements.Svg, { source: e.chart.svg(e.columns), alt: e.chart.modelText }),
    t
      ? h(
          e.elements.Text,
          { dimColor: !0 },
          `newest of ${e.callCount} calls: open the group for the rest`,
        )
      : null,
  );
}
var Jb = 6;
var Pl = (e) => (e > 1 ? `newest of ${e} calls, ctrl+o for the rest \xB7 ` : "");
var Dl = (e) => `auto chart \xB7 ${Pl(e)}turn off in /config: Auto charts`;
var Fl = (e) => (e === void 0 ? [] : [Dl(e)]);
var eI = "  \u23BF  ";
function Bl(e, t) {
  let o = e.columns - Jb;
  return h(
    e.elements.Box,
    { flexDirection: "row" },
    h(e.elements.Text, { dimColor: !0 }, eI),
    h(
      e.elements.Text,
      null,
      e.chart
        .terminalRows(o)
        .concat(t.flatMap((r) => Pt(r, o)).map((r) => [{ text: r, ink: "quiet" }]))
        .flatMap((r, s) => [
          s > 0
            ? `
`
            : "",
          ...r.map((p) =>
            h(
              e.elements.Text,
              {
                color: zr[p.ink].host,
                backgroundColor: p.background && zr[p.background].host,
                bold: p.ink === "title",
              },
              p.text,
            ),
          ),
        ]),
    ),
  );
}
function rI(e) {
  let t = Fl(e.autoCallCount);
  return e.isScreenReader
    ? h(
        e.elements.Text,
        null,
        [e.chart.modelText, ...t].join(`
`),
      )
    : Bl(e, t);
}
async function Go(e, t) {
  let { cache: o, event: r } = t,
    s = r.viewport?.columns,
    p = async () => Rt(await e.session.messages({})),
    m = r.surface === "terminal",
    n = !m && r.surface !== "vscode",
    a = (
      await Promise.all(
        t.rows.map(async (f) => ({
          row: await Ml(p, o, f),
          hasWholeOutput: m,
          mayBeCut: n,
          isOfAnotherCopy: n && At.test(f.tool),
        })),
      )
    ).filter(({ row: f }) => t.isCharted(f.tool));
  for (let f of a.toReversed()) {
    let x = await Nl(p, o, f);
    if (x.kind !== "chart") continue;
    if (r.surface !== "terminal") {
      let d = Yb({ elements: e.ui.resolve(r), chart: x, columns: s, callCount: a.length });
      return wl(e.ui.resolve(r), t, d);
    }
    if (o.screenReader === "unread") {
      let d = await e.env.get("CLAUDE_AX_SCREEN_READER"),
        y = [];
      for (let g of ["policy", "flag", "user"]) y.push(await e.settings.read({ source: g }));
      o.screenReader = Ll(d, y) ? "on" : "off";
    }
    let l = f.row.tool === ie,
      u = rI({
        elements: e.ui.resolve(r),
        chart: x,
        columns: s ?? Eb,
        isScreenReader: o.screenReader === "on",
        autoCallCount: l ? void 0 : a.length,
      });
    return wl(e.ui.resolve(r), t, u);
  }
  return t.hostRow;
}
function iI(e, t, o = {}) {
  let r = o.isReaderOn?.(),
    s = {
      charts: new Map(),
      chartlessIds: new Set(),
      autoChartCalls: new Map(),
      calledTools: new Map(),
      screenReader: r === void 0 ? "unread" : r ? "on" : "off",
    },
    p = String(t.autoChartSkip ?? "").split(/[\s,]+/),
    m = (a) =>
      us.test(a) &&
      t.autoCharts !== !1 &&
      o.isRegulated?.() !== !0 &&
      !p.some((f) => a.startsWith(`mcp__${f}__`)),
    n = p.some((a) => a !== ""),
    i = t.autoCharts === !1 ? "off" : n && "skips_servers";
  e("session.start", async (a, f, x) => {
    if (!is(await a.session.surfaces())) return x(f);
    let l = fs(a, i),
      u = await x(f);
    if (f.isInteractive && (await a.session.turns().catch(() => 0)) > 0)
      await Promise.race([l, a.clock.sleep(bb, { signal: x.signal })]).catch(() => {
        return;
      });
    return u;
  }),
    e("session.attach", (a, f, x) => (fs(a, i), x(f))),
    e("prompt.section", { name: "env_info_simple" }, async (a, f, x) => {
      let l = await x(f);
      return l.text === null
        ? l
        : {
            ...l,
            text: `${l.text}
${mu}`,
          };
    }),
    e("tool.call", { tool: ie }, async (a, f, x) => {
      if (o.isRegulated?.() === !0) return { deny: pu };
      let { tool: l, tool_use_id: u, agentId: d, consent: y, $shadowed: g, ...T } = f,
        O = gl(T, g);
      (s.transcript = void 0), s.calledTools.set(u, ie);
      let C = T.data === void 0 && d === void 0 && o.isBatchAwaited?.() === !0,
        b = await hr(a, { tool_use_id: u, agentId: d, signal: x.signal }, C ? Ob : []);
      if (b === void 0) return { deny: su };
      let E = {
          nowMs: await a.clock.now(),
          zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
        k = performance.now(),
        ve = Tl({ input: O, results: b, ...E }),
        te = ve.modelText;
      return (
        Et(s, u, { outcome: ve, text: te, query: "" }),
        Ct(a, ve.usage, { isAsked: !0, agentId: d, elapsedMs: performance.now() - k }),
        ve.kind === "chart" ? { result: [Ol(te, E)] } : { deny: te }
      );
    }).catch(
      (a, f) => (Ct(a, ct, { isAsked: !0, agentId: f.agentId, elapsedMs: 0 }), { deny: ru }),
    ),
    e("tool.call", { tool: us }, async (a, f, x) => {
      if (f.agentId === void 0) s.calledTools.set(f.tool_use_id, f.tool);
      let l = await x(f);
      if (
        ((s.transcript = void 0),
        (s.newestAutoChart = void 0),
        "deny" in l ||
          l.isError ||
          !m(f.tool) ||
          f.agentId !== void 0 ||
          !is(await a.session.surfaces()))
      )
        return l;
      let d = { nowMs: await a.clock.now(), query: We(f) },
        y = performance.now(),
        g = W(l.result),
        T = Sl(g, d);
      if (T.kind !== "chart")
        return (Et(s, f.tool_use_id, { outcome: T, text: g, query: d.query }), l);
      return (
        s.autoChartCalls.set(f.tool_use_id, d),
        (s.newestAutoChart = { id: f.tool_use_id, text: g, chart: T }),
        Ct(a, T.usage, { isAsked: !1, agentId: f.agentId, elapsedMs: performance.now() - y }),
        { ...l, context: Cl(l.context) }
      );
    }).catch(async (a, f, x) => {
      let l = await x(f);
      return (Ct(a, ct, { isAsked: !1, agentId: f.agentId, elapsedMs: 0 }), l);
    }),
    e(
      "ui.render",
      { component: "ToolResult", surface: "terminal", props: { tool: ie } },
      async (a, f, x) =>
        (await Go(a, {
          cache: s,
          event: f,
          hostRow: null,
          rows: [{ ...f.props, input: void 0 }],
          isCharted: () => !0,
        })) ?? x(f),
    ),
    e("ui.render", { component: "ToolUse", props: { tool: [/^mcp__/, At] } }, async (a, f, x) =>
      Go(a, {
        cache: s,
        event: f,
        hostRow: await x(f),
        rows: [f.props],
        isCharted: (l) => (l === ie ? _l(f.surface) : m(l)),
      }),
    ),
    e(
      "ui.render",
      { component: "ToolGroup", props: { isExpanded: !1, calls: { tool: [/^mcp__/, At] } } },
      async (a, f, x) =>
        Go(a, { cache: s, event: f, hostRow: await x(f), rows: f.props.calls, isCharted: m }),
    );
}
export { xs as default, iI as register };
