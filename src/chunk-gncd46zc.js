// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jOe, Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { EEe, aM, Rsn, THn, xsn, ouo, pts, pct, Sai, AXe } from "/$bunfs/root/chunk-551rmmxf.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { MH } from "/$bunfs/root/chunk-k5vzsefg.js";
import { B2e, jve } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { rQo, dVe, cBa, Tli, cVe } from "/$bunfs/root/chunk-cwznfkfc.js";
import { l_t } from "/$bunfs/root/chunk-x7z5hzny.js";
import { Bw, Tx, xWr, k8l, v8l } from "/$bunfs/root/chunk-y7e82nq1.js";
import { eg } from "/$bunfs/root/chunk-4kn6frdf.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var P = 65536,
  R = 1500,
  b = 3,
  J = Rsn - b;
function A(e) {
  let r = `colors must be a plain JSON object, a whole palette, of at most ${R} values in about ${P} characters, nested at most ${J} deep`;
  if (!eg(e)) return r;
  let n = THn(),
    o = xsn(e, b, n);
  if (o?.startsWith("nests deeper") === !0) return `${r}: this one nests too deep`;
  if (o !== void 0) return `${r}: this one ${o}`;
  if (n.nodes > R || n.chars > P)
    return `${r}: this one holds ${n.nodes} values in about ${n.chars} characters`;
  let i = pts(e);
  return i === void 0
    ? void 0
    : `colors may hold no key named ${i} here: a list holds no named key, and a surface that merges colors reaches a prototype through __proto__, constructor or prototype`;
}
var I = 64,
  v = 64,
  w = String.raw`(\d+(\.\d+)?|\.\d+)%?`,
  O = String.raw`( *, *| +)`,
  Q = new RegExp(
    String.raw`^(#([0-9A-Fa-f]{3,4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})|(rgb|hsl)a?\( *` +
      `${w}${O}${w}${O}${w}` +
      String.raw`( *[,/] *${w})? *\))$`,
  ),
  q = ["scene", "color", "gradient", "vector", "image"],
  N = "gradient or vector: a color or a scene takes none",
  F = {
    stops: "gradient",
    angle: "gradient",
    shape: "gradient",
    viewBox: "vector",
    paths: "vector",
    colors: "the set itself: a look's theme is the colors attribute, beside backdrop",
    size: N,
    repeat: N,
  },
  x = 480,
  B = 256,
  C = {
    gradient: "{ stops, angle?, shape?, size?, repeat? }",
    vector: "{ viewBox, paths, color?, size?, repeat? }",
    image: "{ source, size?, repeat? }",
  },
  D =
    "backdrop is a scene, { scene, glass? }, or a still ground: { color }, { gradient: { stops } } or { vector: { viewBox, paths } }",
  V =
    "backdrop takes no image: a ground is a color, a gradient, a vector or an SVG scene, so redraw the picture as SVG";
function ee(e) {
  return l_t(e) && e !== "" && e.length <= B;
}
function U(e) {
  if (!eg(e)) return D;
  let r = Hs(e, (l) => l === null),
    { scene: n, glass: o, image: i } = r;
  if (i !== void 0) return V;
  let d = q.filter((l) => r[l] !== void 0),
    s = Object.keys(F).find((l) => r[l] !== void 0);
  if (s !== void 0) return `backdrop.${s} goes inside ${F[s]}`;
  if (d.length > 1)
    return `backdrop takes just one of scene, color, gradient or vector, and this names ${d.join(" and ")}`;
  if (d.length === 0) return D;
  if (n === void 0) {
    let l = d.find((h) => Object.hasOwn(C, h));
    if (l !== void 0 && !eg(r[l])) return `backdrop.${l} is ${C[l]}`;
    if (eg(r.image) && !ee(r.image.source))
      return `backdrop.image.source is a path of 1 to ${B} characters, relative to the mod's folder, with / between folders and no ".." in it`;
    return o === void 0 ? oe(e) : "backdrop.glass is for a scene: a still ground has none";
  }
  if (AXe(n) !== void 0) return "backdrop needs a scene: 1 to 64 of letters, digits, _ or -";
  if (o === void 0 || o === !1) return;
  if (typeof o !== "object" || o === null) return "glass is { blur?, tint?, opacity? } or false";
  let p = "blur" in o ? o.blur : void 0,
    f = "opacity" in o ? o.opacity : void 0,
    u = "tint" in o ? o.tint : void 0;
  if (p !== void 0 && !(typeof p === "number" && p >= 0 && p <= I))
    return `glass.blur is a number of points, 0 to ${I}`;
  if (f !== void 0 && !(typeof f === "number" && f >= 0 && f <= 1))
    return "glass.opacity is a number, 0 to 1";
  if (u !== void 0 && !(typeof u === "string" && u.length <= v && Q.test(u)))
    return `glass.tint is a raw color, #hex or rgb(), rgba(), hsl() or hsla() of numbers, at most ${v} characters`;
  return;
}
function oe(e) {
  let r = THn(),
    n = xsn(e, b, r);
  if (n !== void 0) return `backdrop must be plain JSON data of at most ${x} values: this one ${n}`;
  if (r.nodes > x) return `backdrop may hold at most ${x} values: this holds ${r.nodes}`;
  let o = pts(e);
  return o === void 0
    ? void 0
    : ouo.includes(o)
      ? `backdrop may hold no key named ${o}: a surface's merge of it would reach a prototype`
      : `backdrop may hold no named key on a list, and a list here has one named ${o}`;
}
var Ryt = "backdrop";
function F5e() {
  return Z().theme.getState();
}
function yUs(e) {
  let r = F5e(),
    n = r?.backdrop;
  return r !== void 0 && n?.scene !== void 0 && e === Ryt
    ? {
        scene: n.scene,
        plugin: r.plugin,
        glass: n.glass,
        ...(r.overrideColorScheme !== void 0 && { overrideColorScheme: r.overrideColorScheme }),
      }
    : void 0;
}
function aHd() {
  let e = Z().themeTurns;
  (e.taken += 1), (e.landed = e.taken);
  let r = F5e() !== void 0;
  if (r)
    Z().theme.setState(() => {
      return;
    }),
      c("plugin_function_hooks_backdrop");
  return {
    isDrawn: !1,
    reason: r ? "the theme is cleared" : "no theme stood, so nothing was cleared",
  };
}
function N7i(e) {
  let r = Z().themeTurns;
  (r.taken += 1), r.gone.set(e, r.taken), Z().theme.setState((n) => (n?.plugin === e ? void 0 : n));
}
var E = { blur: 16, opacity: 0.6 };
function j(e) {
  if (e === !1) return !1;
  return {
    blur: e?.blur ?? E.blur,
    opacity: e?.opacity ?? E.opacity,
    ...(e?.tint !== void 0 && { tint: e.tint }),
  };
}
import { createHmac as ke } from "crypto";
import { resolve as be } from "path";
import { constants as ue } from "fs";
import { realpath as ce } from "fs/promises";
import { relative as le, sep as he } from "path";
var DLr = se(ko(), (e) => e.set(void 0));
var _Us = jOe();
var SUs = Io(async () => {
  let { createDeviceTreeHost: e } = await import("/$bunfs/root/chunk-xycqngtv.js");
  return e();
});
async function G(e, r, n, o) {
  let i = await dVe(ce(e), o.unreached),
    { openTreeAnchor: d } = await import("/$bunfs/root/chunk-ymf4g0pg.js"),
    s = await dVe(d(await SUs(), { gitRoot: e, realRoot: i }), o.unreached);
  if ("unavailable" in s) throw o.unheld(s.unavailable);
  await using p = s;
  let f = le(i, r).split(he).join("/"),
    u = await dVe(s.lstat(f), o.unreached),
    l = await dVe(s.open(f, ue.O_RDONLY | MH), o.unreached);
  try {
    let h = await dVe(l.stat({ bigint: !0 }), o.unreached),
      g = await dVe(s.lstat(f), o.unreached);
    if (!h.isFile()) throw o.unreached();
    if (u.nlink > 1n || g.nlink > 1n) throw o.secondName();
    if (Ni(h.ino)) throw o.unheld("this drive gives the file no id");
    if ([u, g].some((T) => T.ino !== h.ino || T.dev !== h.dev)) throw o.unreached();
    if (h.size > BigInt(n)) throw o.oversize();
    let k = await dVe(Tli(l, n + 1, Number(h.size)), o.unreached);
    if (k.length > n) throw o.oversize();
    return k;
  } finally {
    await l.close();
  }
}
var Te = 1048576,
  _ = 4096,
  S = 40960,
  we = "image:",
  M = 20,
  xe = "it isn't a whole JPEG or PNG file";
function Ee(e) {
  let r = Sai.every((p, f) => e[f] === p),
    n = Bw(e) === "image/jpeg";
  if (!r && !n) return "it has to be a JPEG or PNG file";
  let o = n ? k8l(e, M) : 1;
  if (n && (!xWr(e) || o > M))
    return "it's a JPEG that can't be read here: save it again as a standard JPEG";
  let i = n ? e : v8l(e),
    d =
      i?.toString("latin1", pct.typeAt, pct.widthAt) === pct.type &&
      i.toString("latin1", i.length - 8).startsWith("IEND"),
    s = i === null ? void 0 : Tx(i);
  if (i === null || s === void 0 || o === 0 || !(n || d) || s.width < 1 || s.height < 1) return xe;
  return s.width > _ || s.height > _
    ? `it's ${s.width} by ${s.height}: at most ${_} on a side, so save it smaller`
    : { facts: { type: n ? "jpeg" : "png", ...s }, bytes: i };
}
async function _e(e, r, n, o) {
  let i = `theme.set: ${e}`,
    d = be(n, e),
    s = (u) =>
      new je(
        `${r}: ${i} isn't read, so nothing was set: a theme's file is read only through a safe handle on the mod's folder, and Claude Code can't get one here (${u}). If the mod is on a network drive, move it to a local disk`,
      );
  if (B2e(d)) throw s("a network location");
  let p = await jve(d);
  if (p !== void 0) throw (t(`${r}: ${i} ${p}`), rQo(r, i, void 0));
  let { real: f } = await cVe(d, n, r).catch((u) => {
    throw rQo(r, i, u);
  });
  return G(n, f, o.most, {
    unreached: (u) => cBa(r, i, u),
    unheld: s,
    oversize: () =>
      new je(`${r}: theme.set: ${e} is too big: at most ${o.most} bytes, so ${o.advice}`),
    secondName: () =>
      new je(
        `${r}: theme.set: ${e} has a second name (a hard link), so it isn't read: copy it to a file of its own`,
      ),
  });
}
async function W(e, r, n) {
  let o = Ee(await _e(e, r, n, { most: Te, advice: "save it about 2560 wide as a JPEG" }));
  if (typeof o === "string") throw new je(`${r}: theme.set: ${e}: ${o}`);
  return {
    wire: { ...o.facts, id: ke("sha256", Z().themeImageKey).update(o.bytes).digest("hex") },
    hash: Qe(o.bytes),
    data: o.bytes,
  };
}
function wUs(e) {
  return e.startsWith(we);
}
function bUs(e, r) {
  let [, n, o, ...i] = e.split(":"),
    d = Number(o),
    s = Math.ceil(r.data.length / S);
  return n === r.id && i.length === 0 && /^\d+$/.test(o ?? "") && d < s
    ? {
        data: r.data.subarray(d * S, (d + 1) * S).toString("base64"),
        index: d,
        of: s,
        hash: r.hash,
        bytes: r.data.length,
      }
    : void 0;
}
function lHd(e) {
  return Z().theme.subscribe(e);
}
import { isDeepStrictEqual as $e } from "util";
var AYt = "theme";
function z(e, r, n, o, i = []) {
  let { backdrop: d, overrideColorScheme: s, colors: p, sound: f, style: u } = e,
    l = d?.scene ?? void 0,
    h = l === void 0 ? AYt : Ryt,
    g = {
      plugin: r.plugin,
      ...(d !== void 0 && {
        backdrop:
          l === void 0
            ? EEe({
                ...d,
                scene: void 0,
                ...(o !== void 0 && {
                  image: { ...o.wire, size: d.image?.size, repeat: d.image?.repeat },
                }),
              })
            : { scene: l, glass: j(d.glass) },
      }),
      ...(o !== void 0 && { image: { id: o.wire.id, hash: o.hash, data: o.data } }),
      ...(s !== void 0 && { overrideColorScheme: s }),
      ...(p !== void 0 && { colors: EEe(p) }),
      ...(f !== void 0 && { sound: { hash: Qe(y(f)), data: f } }),
      ...(u !== void 0 && { style: { hash: Qe(y([u, i.map((T) => T.wire)])), data: u, ...!1 } }),
    },
    k = !$e(F5e(), g);
  if (k) Z().theme.setState(() => g);
  if (n === void 0) {
    if (k) c("plugin_function_hooks_backdrop");
    return { isDrawn: !0, requestId: h };
  }
  if (k) a("plugin_function_hooks_backdrop", "undrawn");
  return { isDrawn: !1, requestId: h, reason: n };
}
function dHd(e) {
  let r = F5e();
  if (r === void 0) return;
  let { plugin: n, backdrop: o, overrideColorScheme: i, colors: d } = r;
  if (wUs(e)) {
    let { image: p } = r;
    return p === void 0 ? void 0 : bUs(e, p);
  }
  if (e !== AYt) return;
  let s = o?.scene !== void 0;
  return s && d === void 0
    ? void 0
    : {
        plugin: n,
        ...(i !== void 0 && { overrideColorScheme: i }),
        ...(d !== void 0 && { colors: d }),
        ...(o !== void 0 && !s && { backdrop: o }),
      };
}
async function cHd(e, r, n) {
  let o = e.backdrop?.image?.source ?? void 0;
  if (o !== void 0 && o !== n.sent.backdrop?.image?.source)
    throw (
      m("plugin_function_hooks_backdrop", "image_changed_by_hook"),
      new je(
        `${r.plugin}: theme.set: a hook on theme.set changed this set's image, so nothing was set: only the mod that calls $.theme.set can name one`,
      )
    );
  if (o !== void 0 && K())
    throw (
      m("plugin_function_hooks_backdrop", "image_refused"),
      new je(`${r.plugin}: theme.set: no image is read in this session, so nothing was set`)
    );
  let i = Z().themeTurns,
    d = (i.taken += 1),
    p = await (o === void 0 ? void 0 : i.reading(() => W(o, r.plugin, n.root())))?.catch((h) => {
      throw (m("plugin_function_hooks_backdrop", "image_refused"), h);
    }),
    f,
    u = (o ?? f) !== void 0 && r.signal?.aborted === !0,
    l = d < (i.gone.get(r.plugin) ?? 0);
  if (d < i.landed || l || u)
    return {
      isDrawn: !1,
      reason:
        "nothing was set: a later $.theme.set or $.theme.clear came first, this mod unloaded, or the call was aborted",
    };
  return ((i.landed = d), z(e, r, n.undrawn(), p, f));
}
function LLr(e) {
  return e === "Theme" ? "Backdrop" : e;
}
function uHd(e) {
  return {
    component: e.component === "Backdrop" ? "Theme" : e.component,
    instance_id: e.requestId,
  };
}
var ve = ["backdrop", "overrideColorScheme", "colors", "sound", "style"],
  Y = 'takes one generic font alone, such as ["serif"]: sans, serif, mono, code or cursive',
  Oe = /^(style\.\w+(?:\[\d+\])?\.fontFamily).*/;
function fHd(e) {
  let r = ve;
  if (!eg(e)) return `the argument is an object with any of ${r.join(", ")}`;
  let n = Reflect.ownKeys(e).find((s) => typeof s !== "string" || !r.includes(s));
  if (n !== void 0)
    return `theme.set does not know the attribute "${aM(n)}": this build takes ${r.join(", ")}`;
  let { backdrop: o, overrideColorScheme: i, colors: d } = e;
  if (r.every((s) => e[s] === void 0))
    return `theme.set needs at least one of ${r.join(", ")}; $.theme.clear() clears the theme`;
  if (i !== void 0 && i !== "light" && i !== "dark") return "overrideColorScheme is light or dark";
  if (e.sound !== void 0) {
    let s = import.meta.require("/$bunfs/root/chunk-hk5dd7v4.js"),
      p = xsn(e.sound, b, THn()),
      f = p === void 0 ? s.checkSound(e.sound) : `sound must be plain JSON data: this one ${p}`;
    if (typeof f === "string") return f;
  }
  if (e.style !== void 0) {
    let s = import.meta.require("/$bunfs/root/chunk-ypk2ged9.js"),
      p = xsn(e.style, b, THn()),
      f = p === void 0 ? s.checkStyle(e.style) : `style must be plain JSON data: this one ${p}`;
    if (typeof f === "string") return f.replace(Oe, `$1 ${Y}`);
    for (let [u, l] of Object.entries(f)) {
      let h = l.findIndex((g) => g.fontFamily?.names.length);
      if (h >= 0) {
        let g = eg(e.style) && Array.isArray(e.style[u]);
        return `style.${u}${g ? `[${h}]` : ""}.fontFamily ${Y}`;
      }
    }
  }
  return (o === void 0 ? void 0 : U(o)) ?? (d === void 0 ? void 0 : A(d));
}
export { Ryt, F5e, yUs, aHd, N7i, DLr, _Us, SUs, wUs, bUs, lHd, AYt, dHd, cHd, LLr, uHd, fHd };
