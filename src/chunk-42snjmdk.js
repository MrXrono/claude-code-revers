// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Xt, od } from "/$bunfs/root/chunk-2f28sjd2.js";
import {
  Mr,
  f_e,
  hWt,
  mo,
  js,
  uRd,
  A_,
  gO,
  YIe,
  Vn,
  of,
  Lo,
  Vos,
  ZXe,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { qte } from "/$bunfs/root/chunk-5568ets4.js";
import { xQ, N4o } from "/$bunfs/root/chunk-gtkb116k.js";
import { Zee, tLo, DP, sb, II, Uf, XU } from "/$bunfs/root/chunk-80fdvzwc.js";
import { G7t } from "/$bunfs/root/chunk-xwmvshwe.js";
import { wv } from "/$bunfs/root/chunk-0m0jz756.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { mle } from "/$bunfs/root/chunk-384qpxma.js";
import { wyo } from "/$bunfs/root/chunk-jfbaptqx.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Vmt, LCo, Dhn, Lhn } from "/$bunfs/root/chunk-hj3ywchf.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { bK, z0 } from "/$bunfs/root/chunk-5geg76xb.js";
import { fy } from "/$bunfs/root/chunk-7yhstyjw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Q = /^[\x21-\x7e]+$/,
  F = /^[A-Za-z0-9._-]{1,64}$/;
function qH(n) {
  return js === "" || D(n, Q) ? n : R(n);
}
function NBn(n) {
  if (D(n, F)) return n;
  return pn(js === "" ? Xt(n, 64) : R(n));
}
function Zir(n) {
  return D(n, F) ? n : R(n);
}
function D(n, s) {
  return s.test(n) && !f_e(n) && !uRd(js, x(n));
}
function R(n) {
  return od(Xt(x(n), 64)) || "\u201C\u201D";
}
function x(n) {
  return Lo(n).replace(Vos, "").trimEnd();
}
import { join as K } from "path";
async function n2t(n, s, a, i) {
  let r = Object.hasOwn(a, n) ? a[n]?.installLocation : void 0;
  if (r === void 0) return s;
  let l;
  try {
    l = DP();
  } catch {
    return s;
  }
  return wv(s, (u) => ee(u, n, r, a, l, i), { concurrency: 8 });
}
async function ee(n, s, a, i, r, l) {
  let u = n.source;
  if (!hWt(u)) return n;
  try {
    let o = await xQ(Zee(n.name, s), a, u, i, r, l, sb(a) !== void 0 ? "system" : "workspace");
    if (o.kind !== "ok") return n;
    let c = K(o.entryPath, ".claude-plugin");
    if (!(await bK(c))) return n;
    let g = K(c, "plugin.json"),
      m = await z0(g);
    if (m === void 0) return n;
    let h = qte(te(qs(m)), "plugin-json", { pluginName: n.name, manifestPath: g });
    if (!h.ok) return n;
    let p = h.manifest,
      f = { ...n };
    if (b(f.displayName) && p.displayName !== void 0) f.displayName = p.displayName;
    if (b(f.description) && p.description !== void 0) f.description = p.description;
    if (f.author === void 0 && p.author !== void 0) f.author = p.author;
    if (b(f.homepage) && p.homepage !== void 0) f.homepage = p.homepage;
    if (b(f.repository) && p.repository !== void 0) f.repository = p.repository;
    if (b(f.license) && p.license !== void 0) f.license = p.license;
    if (!f.keywords?.length && p.keywords !== void 0) f.keywords = p.keywords;
    return f;
  } catch (o) {
    return (t(`Display metadata for ${Zee(n.name, s)} not read from its plugin.json: ${d(o)}`), n);
  }
}
function b(n) {
  return ZXe(n) === void 0;
}
V();
function fe(J) {
  return { label: J, value: J };
}
function nus(n, s, a, i) {
  let r = {};
  for (let l of n) {
    let u = a[l],
      o = M(Mr(s, l) ?? "");
    if (o === "") {
      if (u?.sensitive === !0 && Mr(i ?? {}, l) !== void 0) continue;
      if (u?.type === "number") continue;
      if (u?.required !== !0 && Mr(i ?? {}, l) === void 0) continue;
    }
    if (u?.type === "number") {
      let c = Number(o);
      r[l] = Number.isNaN(c) ? o : c;
    } else if (u?.type === "boolean") {
      let c = Vmt(o);
      if (c !== void 0) r[l] = c;
    } else r[l] = o;
  }
  return r;
}
function FBn(n) {
  let c = v(22),
    { title: s, subtitle: a, configSchema: i, initialValues: r, onSave: l, onCancel: u } = n,
    o = Object.keys(i),
    g;
  if (c[0] !== i || c[1] !== r) (g = () => ous(i, r)), (c[0] = i), (c[1] = r), (c[2] = g);
  else g = c[2];
  let [m, h] = _(g),
    p;
  if (c[3] !== i || c[4] !== r)
    (p = (f) => {
      let P = i[f];
      let q = ear(P);
      if (q !== void 0) {
        return {
          type: "select",
          key: f,
          label: P?.title || f,
          options: q.map(fe),
          hint: () => P?.description,
        };
      }
      let H = P?.sensitive === !0;
      let X = H && Mr(r ?? {}, f) !== void 0;
      return {
        type: "text",
        key: f,
        label: P?.title || f,
        required: P?.required === !0 && !X,
        mask: H ? "*" : void 0,
        placeholder: X ? "(unchanged)" : void 0,
        validate:
          P?.type === "number"
            ? (Z) =>
                M(Z) === "" || wyo.numberOfInput(M(Z), P) !== void 0 ? null : wyo.numberInputHint(P)
            : void 0,
        hint: () => P?.description,
      };
    }),
      (c[3] = i),
      (c[4] = r),
      (c[5] = p);
  else p = c[5];
  let A = o.map(p);
  if (o.length === 0) {
    return null;
  }
  let S;
  if (c[6] !== h) (S = (me, ge) => h((ye) => ({ ...ye, [me]: ge }))), (c[6] = h), (c[7] = S);
  else S = c[7];
  let E;
  if (c[8] !== i || c[9] !== o || c[10] !== r || c[11] !== l || c[12] !== m)
    (E = () => l(nus(o, m, i, r))),
      (c[8] = i),
      (c[9] = o),
      (c[10] = r),
      (c[11] = l),
      (c[12] = m),
      (c[13] = E);
  else E = c[13];
  let W;
  if (
    c[14] !== A ||
    c[15] !== u ||
    c[16] !== a ||
    c[17] !== S ||
    c[18] !== E ||
    c[19] !== s ||
    c[20] !== m
  )
    (W = e(mle, {
      title: s,
      subtitle: a,
      fields: A,
      values: m,
      onChange: S,
      onSubmit: E,
      onCancel: u,
      submitLabel: "Save",
    })),
      (c[14] = A),
      (c[15] = u),
      (c[16] = a),
      (c[17] = S),
      (c[18] = E),
      (c[19] = s),
      (c[20] = m),
      (c[21] = W);
  else W = c[21];
  return W;
}
function ous(n, s) {
  let a = {};
  for (let i of Object.keys(n)) {
    let r = n[i],
      l = r?.sensitive === !0 ? void 0 : Mr(s ?? {}, i),
      u = ear(r);
    if (r?.type === "boolean") {
      a[i] = String(LCo(Mr(s ?? {}, i) ?? r.default));
      continue;
    }
    a[i] =
      u === void 0
        ? l === void 0
          ? ""
          : String(l)
        : ([l, r?.default].find((o) => typeof o === "string" && u.includes(o)) ?? u[0] ?? "");
  }
  return a;
}
function ear(n) {
  if (n?.type === "boolean") return de;
  return n?.type === "string" && n.multiple !== !0 ? n.options : void 0;
}
var de = ["true", "false"];
function M(n) {
  return (n.split(/\r\n|\r|\n/, 1)[0] ?? "").trim();
}
function Syo(n, s) {
  return n.map((a) => {
    let i = s[a.marketplaceName]?.source;
    return i && A_(i) ? { ...a, fromPluginDirectory: !0 } : a;
  });
}
var k = (n) => n.fromPluginDirectory === !0;
function pe(n, s) {
  let a = (l) => n[l] ?? s.find((u) => u.entry[l] !== void 0)?.entry[l],
    i = [
      "displayName",
      "description",
      "author",
      "homepage",
      "category",
      "tags",
      "keywords",
      "relevance",
    ],
    r = {};
  for (let l of i) {
    let u = a(l);
    if (u !== void 0) Object.assign(r, { [l]: u });
  }
  return r;
}
function xXa(n, s) {
  let a = (o) => gO(o.entry.source, YIe(s[o.marketplaceName]?.source)),
    i = (o) => k(o) && G7t(o.entry.name),
    r = new Set();
  for (let o of n)
    if (i(o)) {
      let c = a(o);
      if (c !== void 0) r.add(c);
    }
  if (r.size === 0) return n;
  let l = new Map();
  for (let o of n) {
    if (k(o) || !of(o.marketplaceName)) continue;
    if (tLo(o.marketplaceName, o.entry)) continue;
    let c = a(o);
    if (c !== void 0 && r.has(c)) l.set(c, [...(l.get(c) ?? []), o]);
  }
  let u = [];
  for (let o of n) {
    let c = a(o),
      g = c === void 0 ? void 0 : l.get(c);
    if (!k(o)) {
      if (!g?.includes(o)) u.push(o);
      continue;
    }
    if (g === void 0 || !i(o)) {
      u.push(o);
      continue;
    }
    u.push({
      ...o,
      entry: { ...o.entry, ...pe(o.entry, g) },
      isInstalled: o.isInstalled || g.some((m) => m.isInstalled),
      alsoListedIn: C(g.map((m) => m.marketplaceName)),
      installCountIds: g.map((m) => m.pluginId),
    });
  }
  return u;
}
async function tar(n, s) {
  let a = new Set(),
    i = Uf().plugins;
  for (let [r, l] of Object.entries(i)) {
    if (Vn(r).marketplace !== mo || !l.some(XU)) continue;
    let u = await II(r, s),
      o = u && gO(u.entry.source, YIe(n[mo]?.source));
    if (o) a.add(o);
  }
  return a;
}
function nar(n, s, a = new Set()) {
  let i = (o) => gO(o.entry.source, YIe(s[o.marketplaceName]?.source)),
    r = new Set(a),
    l = new Set(),
    u = new Set();
  for (let o of n) {
    let c = o.isInstalled ? i(o) : void 0;
    if (c === void 0) continue;
    if (k(o)) r.add(c), l.add(c);
    else if (of(o.marketplaceName)) u.add(c);
  }
  if (r.size === 0 && u.size === 0) return n;
  return n.filter((o) => {
    if (o.isInstalled) return !0;
    let c = i(o);
    if (c === void 0) return !0;
    if (k(o)) return !u.has(c) && !l.has(c);
    return !of(o.marketplaceName) || !r.has(c);
  });
}
function rus(n, s) {
  if (!s) return;
  let a = s.get(n.pluginId);
  for (let i of n.installCountIds ?? []) {
    let r = s.get(i);
    if (r !== void 0 && (a === void 0 || r > a)) a = r;
  }
  return a;
}
function V_i(n, s) {
  let a = new Map(n.map((i, r) => [i, r]));
  n.sort((i, r) => {
    let l = rus(i, s) ?? 0,
      u = rus(r, s) ?? 0;
    if (l !== u) return u - l;
    let o = k(i),
      c = k(r);
    if (o !== c) return o ? -1 : 1;
    return o ? (a.get(i) ?? 0) - (a.get(r) ?? 0) : i.entry.name.localeCompare(r.entry.name);
  });
}
function oar(n) {
  return k(n) ? js : Zir(n.marketplaceName);
}
function rar(n) {
  let s = n.alsoListedIn ?? [];
  if (s.length === 0) return;
  let a = new Map(q_i(n).map((i) => [i.marketplace, i.name]));
  return `Also listed in ${s
    .map((i) => {
      let r = a.get(i);
      return r === void 0 ? i : `${i} as ${r}`;
    })
    .join(", ")}`;
}
function q_i(n) {
  {
    let s = [];
    for (let a of n.installCountIds ?? []) {
      let { name: i, marketplace: r } = Vn(a);
      if (r !== void 0 && i !== n.entry.name) s.push({ marketplace: r, name: i });
    }
    return s;
  }
  return [];
}
function PXa(n) {
  let s = (a) => (a === fy ? "official" : a);
  return [k(n) ? js : n.marketplaceName, ...(n.alsoListedIn ?? []).map(s)].join(" + ");
}
function z(n) {
  return /^[A-Za-z0-9._/@:~-]{1,120}$/.test(n) ? n : od(Xt(n, 120));
}
function sar(n) {
  let s = n.entry.source;
  if (typeof s !== "object" || s === null) return;
  let a;
  if (s.source === "github") a = s.repo;
  else if (s.source === "url" || s.source === "git-subdir") a = s.url;
  if (a === void 0) return;
  let i = a;
  try {
    let l = new URL(a);
    i = Gr(l.hostname) ? l.pathname.replace(/^\/+/, "") : `${l.host}${l.pathname}`;
  } catch {}
  if (((i = z(i.replace(/\.git$/, "").replace(/\/+$/, ""))), i === "")) return;
  let r = s.source === "git-subdir" ? z(s.path) : "";
  return r === "" ? i : `${i} (${r})`;
}
function OXa(n) {
  let s = new Map(),
    a;
  for (let r of n) {
    if (k(r)) a = r.marketplaceName;
    for (let l of [r.marketplaceName, ...(r.alsoListedIn ?? [])]) s.set(l, (s.get(l) ?? 0) + 1);
  }
  let i = [...s]
    .map(([r, l]) => ({ marketplace: r, label: r === a ? js : Zir(r), count: l }))
    .sort((r, l) => {
      if (r.marketplace === a) return -1;
      if (l.marketplace === a) return 1;
      return l.count - r.count || r.label.localeCompare(l.label);
    });
  return [{ marketplace: null, label: "All", count: n.length }, ...i];
}
var sus = 4;
function IXa(n, s) {
  let a = n.slice(0, sus),
    i = n.find((r) => r.marketplace === s);
  if (i && !a.includes(i)) a[a.length - 1] = i;
  return a;
}
function MXa(n, s, a) {
  return [n.marketplaceName, ...(n.alsoListedIn ?? [])].some((i) => {
    if (!s.has(i)) return !1;
    if (i === fy) return !0;
    let r = a[i]?.source;
    return r !== void 0 && N4o(i, r);
  });
}
function DXa(n, s) {
  return s === null || n.marketplaceName === s || (n.alsoListedIn?.includes(s) ?? !1);
}
export {
  qH,
  NBn,
  Zir,
  n2t,
  nus,
  FBn,
  ous,
  ear,
  Syo,
  xXa,
  tar,
  nar,
  rus,
  V_i,
  oar,
  rar,
  q_i,
  PXa,
  sar,
  OXa,
  sus,
  IXa,
  MXa,
  DXa,
};
