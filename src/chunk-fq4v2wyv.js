// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P, qe, Co, Cc, mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, x, yh, I, Te, u, Fn, tu } from "/$bunfs/root/chunk-43ad939j.js";
import { d, b, q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Sy, CMe, ZGt, jV } from "/$bunfs/root/chunk-8e8ebty4.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, ts, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { mCt, uP, FH, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { jG, yVo } from "/$bunfs/root/chunk-y5yhn7bn.js";
import {
  HY,
  kin,
  _fo,
  ANn,
  YQo,
  zEe,
  AVe,
  c_e,
  _os,
  hO,
  VEe,
  DNn,
  oZo,
  Sos,
  wos,
  Mja,
  Efo,
  aci,
  a0,
  Tfo,
  zXe,
  sZo,
  bos,
  hWt,
  mci,
  hci,
  lZo,
  _ci,
  Hja,
  Nja,
  Afo,
  hAt,
  FNn,
  oX,
  h1,
  Cfo,
  dZo,
  dRd,
  XNn,
  ty,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { je, jHn, NTt, uVe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { QKe, ysn, Bco, fUa, Wco, Gco } from "/$bunfs/root/chunk-ykvwkyyn.js";
import {
  bEe,
  Dg,
  PUa,
  G7,
  gJo,
  tts,
  lF,
  Xai,
  Njt,
  sli,
  HTd,
  AY,
} from "/$bunfs/root/chunk-551rmmxf.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Bi } from "/$bunfs/root/chunk-dbp7h2th.js";
import { qs, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { kqs, tZn, VNd, D9, qNd, YNd, qua, Yua, QGr } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Iuo, $Hn, Y$e, cVe, zjt, HTt } from "/$bunfs/root/chunk-cwznfkfc.js";
import { wct, woe, bct, kct } from "/$bunfs/root/chunk-gw60eh8h.js";
import { Rlt, AYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { rXs, Vro, Vu, op } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { E9e } from "/$bunfs/root/chunk-abj28dzx.js";
import { dNt, rZn, Rqs, kst } from "/$bunfs/root/chunk-csmvejbq.js";
import {
  rN,
  lLe,
  eKi,
  J6t,
  M_n,
  cje,
  dRr,
  cLe,
  fKi,
  Sxr,
  f5e,
  EIr,
  mMr,
  XHs,
  F3n,
  sNs,
  iNs,
  $3n,
  aNs,
  SNl,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Swt, Iua } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { aNt, Ip, wYe } from "/$bunfs/root/chunk-0xh61m10.js";
import { qte, DYe, Dst, Fxe } from "/$bunfs/root/chunk-5568ets4.js";
import { BX } from "/$bunfs/root/chunk-2hywz19x.js";
import { nmt } from "/$bunfs/root/chunk-v07rc41s.js";
import { Aul, GVt } from "/$bunfs/root/chunk-q6np2yrq.js";
import { bK, qk, z0, QJ } from "/$bunfs/root/chunk-5geg76xb.js";
import { RY } from "/$bunfs/root/chunk-y9vcmgh7.js";
import { OH } from "/$bunfs/root/chunk-5pa5wwth.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { resolve as Xt } from "path";
import { sep as qt } from "path";
var yt = (e) => (e.endsWith(qt) ? e.slice(0, -qt.length) : e);
var Dvo = (e, n) => yt(Xt(e)) === yt(Xt(n));
import {
  lstat as Vo,
  readdir as Me,
  readFile as _t,
  readlink as Mn,
  realpath as Ho,
  stat as Ln,
} from "fs/promises";
import * as R from "path";
function Qe(e) {
  let n = /@ts-/i.test(e),
    r = /\u2500\u2500 from plugin |\/\/\s*Skipped:/.test(e);
  return n ? "@ts-" : r ? "framing" : void 0;
}
var G = (e, n, ...r) => e?.kind === n && r.includes(e.text);
function Jt(e) {
  let n = G(e, "punct", "{", "(", "["),
    r = G(e, "punct", "}", ")", "]");
  return n ? 1 : r ? -1 : 0;
}
var se = (e, n, r) => ({ kind: e, text: n, line: r });
var Rs = (e, n, r) => {
  let l = e.indexOf("*/", n + 2),
    p = l !== -1,
    f = p ? l + 2 : e.length,
    h = e.slice(n, f),
    w = h.match(/\r\n|[\n\r\u2028\u2029]/g),
    S = r + (w?.length ?? 0),
    g = p ? Qe(h) : "/*",
    E = { end: f, line: S };
  return g ? { ...E, token: se("stray", g, r) } : E;
};
var Cs = (e, n, r) => {
  let l = e.slice(n).search(/[\n\r\u2028\u2029]/),
    p = l === -1 ? e.length : n + l,
    f = e.slice(n, p).trim(),
    h = Qe(f),
    S = f.startsWith("///") ? se("reference", f, r) : h ? se("stray", h, r) : void 0;
  return S ? { end: p, line: r, token: S } : { end: p, line: r };
};
var Zt = (e, n, r) => {
  let l = e[n] ?? "",
    p = "",
    f = n + 1;
  while (f < e.length) {
    let w = e[f] ?? "",
      S = w === "\\" && f + 1 < e.length;
    if (
      w === l ||
      w ===
        `
` ||
      w === "\r"
    )
      break;
    (p += S ? (e[f + 1] ?? "") : w), (f += S ? 2 : 1);
  }
  return e[f] === l
    ? { end: f + 1, line: r, token: se("string", p, r) }
    : { end: f, line: r, token: se("stray", l, r) };
};
var Ps = (e, n, r) => {
  let l = n + 1;
  while (l < e.length && /[\w$]/.test(e[l] ?? "")) l += 1;
  return { end: l, line: r, token: se("word", e.slice(n, l), r) };
};
function en(e, n) {
  let r = e[n] ?? "",
    l = e.slice(n, n + 2),
    p = { "//": Cs, "/*": Rs },
    f = { "'": Zt, '"': Zt },
    h = /[\w$]/.test(r);
  return p[l] ?? f[r] ?? (h ? Ps : void 0);
}
function tn(e) {
  let n = [],
    r = [],
    l = 0,
    p = 0,
    f = 1,
    h = !1,
    w = 1;
  while (p < e.length) {
    let S = e[p] ?? "",
      g =
        S ===
          `
` ||
        S === "\u2028" ||
        S === "\u2029" ||
        (S === "\r" &&
          e[p + 1] !==
            `
`);
    if (h) {
      let F = S === "\\",
        L = S === "$" && e[p + 1] === "{",
        V = S === "`";
      if (L) r.push(l);
      (h = !L && !V), (f += g ? 1 : 0), (p += F || L ? 2 : 1);
      continue;
    }
    let E = en(e, p),
      v = S === "`",
      A = S === "}" && r.length > 0 && l === r.at(-1),
      O = /[\t\n\v\f\r \u2028\u2029]/.test(S),
      M = S === "/" || S === "\\",
      j = /[!-~]/.test(S) && !M,
      _ = !O && !j,
      T = M ? S : "other";
    if (E) {
      let F = E(e, p, f);
      if (F.token) n.push(F.token);
      (p = F.end), (f = F.line);
      continue;
    }
    if (v) n.push(se("string", "`", f)), (w = f);
    if (_) n.push(se("stray", T, f));
    if (A) r.pop();
    if (!v && !A && !_ && !O) n.push(se("punct", S, f)), (l += S === "{" ? 1 : S === "}" ? -1 : 0);
    (h = v || A), (f += g ? 1 : 0), (p += 1);
  }
  if (h || r.length > 0) n.push(se("stray", "`", w));
  return n;
}
var Ue = (e, n) => [e[n], e[n + 1], e[n + 2]];
function nn(e, n) {
  let [r, l, p] = Ue(e, n),
    f = G(r, "word", "global") && G(l, "punct", "{"),
    h = G(r, "word", "module", "namespace") && l?.kind === "string",
    w = G(r, "word", "as") && G(l, "word", "namespace"),
    S = G(r, "word", "interface") && l?.kind === "word" && l.line !== r?.line,
    g = G(r, "word", "interface") && G(l, "word", "EngineInterface") && !G(p, "punct", "{");
  return f
    ? "`global { \u2026 }` augments the global scope"
    : h
      ? `a nested \`module '${l.text}'\` augments another module`
      : w
        ? "`as namespace` declares a global"
        : S
          ? "`interface` without its name on the same line"
          : g
            ? "`EngineInterface` takes members only, no `extends` or type parameters"
            : void 0;
}
function sn(e) {
  let n = [],
    r = 0;
  for (let [l, p] of e.entries()) {
    let h = r === 0 && G(e[l - 1], "word", "declare") && G(p, "word", "module") ? void 0 : nn(e, l);
    if (((r += Jt(p)), h !== void 0))
      n.push(`line ${p.line}: ${h}; the contract may only augment 'claude-code', at its top level`);
  }
  return n;
}
function Ae(e, n, r) {
  let [l, p, f] = Ue(e, n);
  return (
    l?.kind === "word" &&
    l.text === "interface" &&
    p?.kind === "word" &&
    p.text === r &&
    p.line === l.line &&
    f?.kind === "punct" &&
    f.text === "{"
  );
}
function Oe(e, n) {
  let r = 0;
  for (let l = n; l < e.length; l += 1) {
    let p = e[l];
    if (!(p?.kind === "punct" && (p.text === "{" || p.text === "}"))) continue;
    if (((r += p.text === "{" ? 1 : -1), r === 0)) return l;
  }
  return e.length;
}
function Ee(e, n) {
  let r = [],
    l = Oe(e, n),
    p = (w, ...S) => e[w]?.kind === "punct" && S.includes(e[w].text),
    f = 0,
    h = !0;
  for (let w = n + 1; w < l; w += 1) {
    let S = p(w, "{", "(", "["),
      g = p(w, "}", ")", "]"),
      E = f === 0 && p(w, ";", ","),
      v = (e[w - 1]?.line ?? 0) < (e[w]?.line ?? 0),
      O = e[w]?.text === "readonly" && e[w + 1]?.kind !== "punct" ? w + 1 : w,
      M = e[O],
      j = f === 0 && (h || v) && M !== void 0 && M.kind !== "punct" && p(O + 1, ":", "?", "(", "<");
    if (((f += S ? 1 : g ? -1 : 0), (h = E), j)) r.push(M.text);
  }
  return r;
}
function on(e, n) {
  let r = new Set();
  for (let { start: l, end: p } of n)
    for (let f = l; f < p; f += 1) {
      if (!Ae(e, f, "EngineInterface")) continue;
      let h = f + 2;
      for (let w of Ee(e, h)) r.add(w);
    }
  return [...r];
}
var rn = (e) =>
  e
    .split(/\r\n|[\n\r\u2028\u2029]/)
    .flatMap((n, r) =>
      /^\s*(?:\*\s*)?\/\/\s*(?:\u2500\u2500 from plugin |Skipped:)/.test(n) ||
      /^\s*(?:\/\/\/?|\/?\*)\s*@ts-/i.test(n)
        ? [
            `line ${r + 1}: a line that would read as the roll-up's framing or a compiler pragma once copied; a contract carries neither`,
          ]
        : [],
    );
function an(e) {
  let n = [],
    r =
      "reaches outside the file; the contract must be self-contained (no " +
      "import, export \u2026 from, require or reference)",
    l = 0;
  for (let [p, f] of e.entries()) {
    let h = e[p + 1],
      w = e[p + 2],
      S = (T) => f.kind === "word" && f.text === T,
      g = h?.kind === "punct" && h.text === "(" && w?.kind === "string",
      E =
        h?.kind === "string" ||
        h?.kind === "word" ||
        (h?.kind === "punct" && (h.text === "{" || h.text === "*")) ||
        g,
      v = f.line !== l,
      A = f.kind === "reference",
      O = S("import") && E,
      M = S("from") && v && h?.kind === "string",
      j = S("require") && v && g,
      _ = A
        ? "a triple-slash reference"
        : O
          ? "`import`"
          : M
            ? `\`from '${h.text}'\``
            : j
              ? `\`require('${w.text}')\``
              : void 0;
    if (_ === void 0) continue;
    (l = f.line), n.push(`line ${f.line}: ${_} ${r}`);
  }
  return n;
}
var ln = /[\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}\u2028\u2029]/u;
var cn = (e) =>
  e
    .split(`
`)
    .flatMap((n, r) =>
      ln.test(n.replace(/[\t\r]/g, ""))
        ? [
            `line ${r + 1}: an invisible or reordering character (control, bidi, zero-width, line separator); a contract holds none`,
          ]
        : [],
    );
function un(e) {
  try {
    NTt("contract.d.ts", e);
    return;
  } catch (n) {
    return `does not parse as TypeScript: ${d(n)}`;
  }
}
function fn(e, n) {
  let r = new Map(),
    l = (p, f) => e[p]?.kind === "punct" && e[p].text === f;
  for (let { start: p, end: f } of n)
    for (let h = p; h < f; h += 1) {
      if (!Ae(e, h, "PluginState")) continue;
      let w = h + 2,
        S = Oe(e, w),
        g = new Set(Ee(e, w)),
        E = 0;
      for (let v = w + 1; v < S; v += 1) {
        let A = e[v];
        if (
          E === 0 &&
          A !== void 0 &&
          A.kind !== "punct" &&
          g.has(A.text) &&
          l(v + 1, ":") &&
          l(v + 2, "{")
        ) {
          let _ = r.get(A.text) ?? new Set();
          for (let T of Ee(e, v + 2)) _.add(T);
          r.set(A.text, _);
        }
        let M = l(v, "{") || l(v, "(") || l(v, "["),
          j = l(v, "}") || l(v, ")") || l(v, "]");
        E += Number(M) - Number(j);
      }
    }
  return [...r].map(([p, f]) => ({ plugin: p, keys: [...f] }));
}
function mn(e) {
  let n = NTt("contract.ts", e)
      .replace(/^\s*export\s*\{\s*\};?\s*$/m, "")
      .trim(),
    r = Co(n);
  return n === ""
    ? []
    : [`the contract holds code that would run (\`${r}\`); a contract is types only`];
}
var hn = (e) =>
  e.flatMap((n, r) => {
    let l = e[r - 1],
      p = G(n, "word", "class", "const", "enum", "function", "let", "var"),
      f =
        l === void 0 ||
        l.line < n.line ||
        G(l, "punct", ";", "{", "}") ||
        G(l, "word", "abstract", "async", "declare", "default", "export"),
      h = G(e[r + 1], "punct", ":", "?", "(", "<");
    return p && f && !h
      ? [`line ${n.line}: \`${n.text}\` declares something that runs; a contract holds types only`]
      : [];
  });
var gn = {
  "/": "a `/` outside a comment or string (a regular expression or arithmetic)",
  "\\": "a `\\` outside a string",
  "`": "a template literal that never closes",
  "'": "a string that never closes on its line",
  '"': "a string that never closes on its line",
  "/*": "a comment that never closes",
  "@ts-": "a `@ts-` compiler pragma in a comment",
  framing: "a comment that imitates the roll-up's banner or trailer",
  other: "a character outside plain ASCII (or a control character) in code",
};
var yn = (e) =>
  e
    .filter((n) => n.kind === "stray")
    .map(
      (n) =>
        `line ${n.line}: ` +
        (gn[n.text] ?? `\`${n.text}\``) +
        ": a type contract never holds one, so the check refuses it rather than read past it",
    );
var Be = "claude-code";
function kn(e, n) {
  let [r, l, p] = Ue(e, n),
    [, , f] = Ue(e, n + 1),
    h =
      G(r, "word", "declare") &&
      G(l, "word", "module") &&
      p?.kind === "string" &&
      r?.line === l?.line &&
      l?.line === p.line &&
      G(f, "punct", "{"),
    w = h && p.text !== Be,
    S = G(r, "word", "declare") && !h,
    g = G(r, "word", "export") && !G(l, "word", "type", "interface"),
    E = G(r, "word", "abstract", "async", "default", "module", "namespace"),
    v = G(r, "word", "type", "interface") && !G(e[n - 1], "word", "export", "import");
  return w
    ? `augments module '${p.text}'; the contract may only augment '${Be}'`
    : S
      ? `\`declare\` at the top level opens only \`declare module '${Be}' { \u2026 }\`, its three words on one line`
      : g
        ? "`export` at the top level is followed by `type` or `interface`: a contract exports types and nothing else"
        : E
          ? `\`${r?.text}\` at the top level: a contract holds type exports and \`declare module '${Be}'\` blocks only`
          : v
            ? `a top-level \`${r?.text}\` without \`export\` would be global in a dependent's program; export it`
            : void 0;
}
function wn(e) {
  let n = [],
    r = [],
    l = 0,
    p = 0;
  while (p < e.length) {
    let [f, h, w] = Ue(e, p),
      g = l === 0 && f?.kind === "word" ? kn(e, p) : void 0,
      E = g === void 0 || g.startsWith("augments"),
      v = l === 0 && E && G(f, "word", "declare") && G(h, "word", "module") && w?.kind === "string",
      A = p + 2;
    if (((l += Jt(f)), g !== void 0)) n.push(`line ${f?.line}: ${g}`);
    if (!v) {
      p += 1;
      continue;
    }
    let O = Oe(e, A + 1);
    if (O === e.length)
      n.push(
        `line ${f?.line}: \`declare module\` never closes: the text does not lex as a type contract, so the check refuses it`,
      );
    r.push({ start: A + 2, end: O }), (p = O + 1);
  }
  return { problems: n, blocks: r };
}
function bn(e) {
  let n = un(e);
  if (n !== void 0) return { problems: [n], nouns: [], state: [] };
  let r = tn(e),
    l = r.filter((w) => w.kind !== "reference"),
    { problems: p, blocks: f } = wn(l),
    h = l.some((w, S) => Ae(l, S, "PluginState") && Ee(l, S + 2).includes(Dg));
  return {
    problems: [
      ...cn(e),
      ...yn(r),
      ...rn(e),
      ...an(r),
      ...p,
      ...hn(l),
      ...mn(e),
      ...sn(l),
      ...(h ? ["PluginState's `engine` is the engine's own"] : []),
    ],
    nouns: on(l, f),
    state: fn(l, f),
  };
}
import { isAbsolute as io, relative as lo, resolve as co } from "path";
var Ke = (...e) => ({ kind: "refused", problems: e.map(mr) });
async function et(e, n, r) {
  let l = e ?? F3n,
    p = co(n, l),
    f = lo(n, p);
  if (f.startsWith("..") || io(f)) return Ke(`${l} leaves the plugin's folder`);
  let w = (_) => Ke(`${l}: ${iNs(r, p, _)}`),
    S = await cVe(p, n, r).then(
      (_) => _,
      (_) => (e === void 0 && sNs(_) ? void 0 : w(_)),
    );
  if (S === void 0 || "kind" in S) return S;
  if (S.size > $3n) return Ke(`${l} is over ${$3n} bytes and was not read`);
  let v = await aNs(S.real).then((_) => _, w);
  if (typeof v !== "string") return v;
  let { problems: A, nouns: O, state: M } = bn(v);
  return A.length === 0 ? { kind: "read", text: v, nouns: O, state: M } : Ke(...A);
}
function mo({ names: e, owner: n, declared: r, others: l, contract: p, refusal: f }) {
  let h = new Map();
  for (let { plugin: g, keys: E } of [...r, ...(l ?? [])]) {
    let v = h.get(g) ?? new Set();
    E.forEach((A) => v.add(A)), h.set(g, v);
  }
  let w = [],
    S = new Set();
  for (let { plugin: g, key: E } of e.writes)
    if (g !== n)
      w.push(
        `$.state.set refers to ${kst({ plugin: g, key: E })}, which ${g} owns: ` +
          (Rqs({ plugin: g }) ??
            `only a value's owner writes it (to change what is written, hook ${g}'s state.set and rewrite e.value)`),
      );
  for (let { plugin: g, key: E } of [...e.reads, ...e.writes]) {
    let v = g === n,
      A = v || l !== void 0,
      O = kst({ plugin: g, key: E }),
      { key: M } = rZn({ plugin: g, key: E });
    if (!Bco({ plugin: g, key: M }) && g === Dg && dNt(M)) continue;
    if (!A) {
      S.add(O);
      continue;
    }
    let _ = h.get(g)?.has(E) === !0,
      T = v ? (p ?? "the manifest's types contract") : "no enabled plugin's contract",
      F = f ?? `${T} must name it in interface PluginState { ${g}: { ${E}: ... } }`,
      L = v ? `${O} is not declared: ${F}` : `${O} is not declared: ${T} names it in PluginState`;
    if (!_ && !w.includes(L)) w.push(L);
  }
  return { problems: w, unchecked: [...S] };
}
import { createHash as yo } from "crypto";
async function Sn(e, n, r) {
  {
    let l = await HTt(e, n, r),
      p;
    try {
      p = await Wco(r, l, (f) => WebAssembly.compile(f));
    } catch (f) {
      throw new je(`${e}: ${d(f)}`);
    }
    return {
      path: e,
      size: l.length,
      sha256: yo("sha256").update(l).digest("hex"),
      imports: WebAssembly.Module.imports(p).map((f) => ({
        module: f.module,
        name: f.name,
        kind: f.kind,
      })),
      exports: WebAssembly.Module.exports(p).map((f) => ({ name: f.name, kind: f.kind })),
    };
  }
}
var kt = ["monitors", "themes"],
  wo = [
    { key: "commands", recordPathProperty: "source" },
    { key: "hooks", bareStringIndexed: !0, jsonFile: !0 },
    { key: "agents", bareStringIndexed: !0 },
    { key: "skills", bareStringIndexed: !0 },
    { key: "outputStyles" },
    { key: "themes" },
    { key: "monitors", jsonFile: !0 },
    { key: "lspServers", jsonFile: !0 },
    { key: "workflows", bareStringIndexed: !0 },
    { key: "types", bareStringOnly: !0 },
    {
      key: "mcpServers",
      jsonFile: !0,
      acceptsUrl: !0,
      missingConsequence: (e) =>
        e.endsWith(".json")
          ? "The plugin loader skips a missing MCP servers file without reporting it, so none of its servers will load."
          : void 0,
    },
  ];
function KSs(e) {
  let n = k(e.experimental) ? e.experimental : void 0,
    r = [];
  for (let l of wo) {
    let p = e[l.key],
      f = l.key,
      h = n !== void 0 && kt.includes(l.key) && Object.hasOwn(n, l.key) ? n[l.key] : void 0;
    if (h != null) (p = h), (f = `experimental.${l.key}`);
    let w = [];
    if (l.bareStringOnly) w.push([f, p]);
    else if (Array.isArray(p)) for (let [S, g] of p.entries()) w.push([`${f}[${S}]`, g]);
    else if (!k(p)) w.push([l.bareStringIndexed ? `${f}[0]` : f, p]);
    else if (l.recordPathProperty !== void 0) {
      for (let [S, g] of Object.entries(p))
        if (k(g)) w.push([`${f}.${S}.${l.recordPathProperty}`, g[l.recordPathProperty]]);
    }
    for (let [S, g] of w)
      if (typeof g === "string" && !(l.acceptsUrl && /^[a-z][a-z0-9+.-]*:\/\//i.test(g)))
        r.push({ spec: l, field: S, relPath: g });
  }
  return r;
}
var VSs = ["privacyPolicyUrl", "privacy_policy", "privacyPolicy"],
  COi = ["supportUrl", "support", "bugs"],
  ROi = ["termsOfServiceUrl", "terms_of_service"],
  xOi = ["documentationUrl", "docs"],
  $n = new Set(["icon", "screenshots", "classification", ...VSs, ...COi, ...ROi, ...xOi]);
import { resolve as bo } from "path";
function nt(e, n, r) {
  let { source: l } = e;
  return typeof l === "string" && Dvo(bo(n, l), r);
}
function qSs(e, n, r) {
  return typeof e.source === "string" ? nt(e, n, r.root) : e.name === r.name;
}
import { readFile as To } from "fs/promises";
async function YSs(e) {
  try {
    let n = FNn().safeParse(te(qs(await To(e, { encoding: "utf-8" }))));
    return n.success ? n.data : void 0;
  } catch {
    return;
  }
}
import { readdir as Ro, readlink as Po, realpath as _o } from "fs/promises";
import {
  basename as Ao,
  dirname as Oo,
  isAbsolute as No,
  join as Tn,
  relative as En,
  resolve as xn,
} from "path";
var Mo = 32,
  Lo = 4096;
async function le({ root: e, listed: n }, r, l) {
  let p = await _o(e).catch(() => xn(e)),
    f = { files: [], folders: [] },
    h = [{ dir: p, ahead: jV(En(e, r)) }],
    w = 0,
    S,
    g = new Set();
  for (let E = h.pop(); E !== void 0; E = h.pop()) {
    let { dir: v } = E,
      A = `${w}:${E.ahead.length}:${v}`;
    if (g.has(A)) continue;
    if (g.add(A).size > Lo) {
      f.unsure ??= { at: S ?? "", why: "link" };
      break;
    }
    let [O, ...M] = E.ahead;
    if (O === "..") {
      if (v !== p) h.push({ dir: Oo(v), ahead: M });
      else if (S !== void 0) f.unsure ??= { at: S, why: "link" };
      continue;
    }
    if (!n.has(v))
      n.set(
        v,
        await Ro(v, { withFileTypes: !0 }).then(
          (V) => Map.groupBy(V, (B) => ye(B.name)),
          (V) => (dn(V) ? null : void 0),
        ),
      );
    let j = n.get(v),
      _ = En(p, v);
    if (j === void 0 && (O !== void 0 || f.clash)) {
      f.unsure ??= { at: _, why: "unlisted" };
      continue;
    }
    if (O === void 0) {
      f[j === null ? "files" : "folders"].push(v);
      continue;
    }
    let T = Tn(_, O),
      F = j?.get(ye(O)) ?? [],
      L = F.map((V) => V.name)
        .filter((V) => V !== O)
        .toSorted();
    if (L.length > 0) f.clash ??= { at: T, others: L };
    for (let V of F) {
      let B = Tn(v, V.name),
        K = await Po(B).catch(() => {
          return;
        });
      if (K === void 0 && !V.isSymbolicLink()) h.push({ dir: B, ahead: M });
      else if (K === void 0 || f.clash !== void 0 || (l === "follow" && (No(K) || ++w > Mo)))
        f.unsure ??= { at: T, why: "link" };
      else if (l === "follow") {
        S = T;
        let W = jV(K).filter((z) => z !== ".");
        h.push({ dir: v, ahead: [...W, ...M] });
      }
    }
  }
  return f;
}
async function wt(e, n, r) {
  let l = new Set([e]),
    p = [],
    f = Ao(n),
    h = kqs(n, f),
    w = zjt(e, n, f).then(({ real: g, source: E }) =>
      tZn(
        { file: e, source: E, root: n, real: g },
        f,
        async (v, A, O) => {
          p.push(v);
          let M = Iuo($Hn(v, A)),
            j = M.length;
          try {
            let _ = await h(v, A, O);
            return ((j = M.indexOf(_.file) + 1 || j), _);
          } finally {
            for (let _ of M.slice(0, j)) l.add(_);
          }
        },
        r,
      ),
    ),
    S = await w.catch(() => {
      return;
    });
  for (let [g, { links: E }] of S?.files ?? [])
    for (let [v, A] of E) {
      let O = S?.files.get(A)?.library;
      if (O !== void 0) {
        let M = Y$e(v),
          j = M ? v : v.slice(v.indexOf("/") + 1),
          _ = Iuo(M ? $Hn(j, g) : xn(O.root, j)),
          T = _.indexOf(A) + 1 || _.length;
        p.push(j), _.slice(0, T).forEach((F) => l.add(F));
      }
    }
  return { tried: [...l], specifiers: p, graph: w };
}
function ye(e) {
  return Vu(e);
}
import { lstat as jo, readdir as Fo } from "fs/promises";
import { join as Io } from "path";
var bt = 1e5,
  st = 50;
async function Rn(e, n = bt) {
  let r = [],
    l = [e],
    p = 0;
  for (let f = l.pop(); f !== void 0; f = l.pop()) {
    if (r.length >= st) return (r.push({ kind: "stopped", path: f }), r);
    let h;
    try {
      h = await Fo(f, { withFileTypes: !0 });
    } catch (S) {
      if (f !== e || !q(S)) r.push({ kind: "unreadable", path: f });
      continue;
    }
    let w = f === e ? h.filter((S) => bct(S.name)) : h;
    for (let S of w) {
      if (p >= n || r.length >= st) return (r.push({ kind: "stopped", path: f }), r);
      p++;
      let g = Io(f, S.name);
      try {
        let E = mCt(S) ? await jo(g) : S;
        if (E.isDirectory() && !(await FH(g))) l.push(g);
        else if (E.isDirectory() || E.isSymbolicLink()) r.push({ kind: "link", path: g });
        else if (!E.isFile()) r.push({ kind: "not-a-file-or-folder", path: g });
      } catch {
        r.push({ kind: "unreadable", path: g });
      }
    }
  }
  return r;
}
var zo = new Set([
    "category",
    "source",
    "tags",
    "strict",
    "id",
    "relevance",
    "headers",
    "headersHelper",
  ]),
  jn = new Map([
    ["publisher", "a VS Code/Cursor extension manifest"],
    ["categories", "a VS Code/Cursor extension manifest"],
    ["icon", "a VS Code/Cursor extension manifest"],
    ["contributes", "a VS Code/Cursor extension manifest"],
    ["activationEvents", "a VS Code/Cursor extension manifest"],
    ["preview", "a VS Code/Cursor extension manifest"],
    ["main", "an npm package.json"],
    ["type", "an npm package.json"],
    ["files", "an npm package.json"],
    ["bin", "an npm package.json"],
    ["scripts", "an npm package.json"],
    ["private", "an npm package.json"],
    ["bugs", "an npm package.json"],
    ["contributors", "an npm package.json"],
    ["dxt_version", "an MCPB/DXT manifest"],
    ["mcpb_version", "an MCPB/DXT manifest"],
    ["user_config", "an MCPB/DXT manifest"],
    ["compatibility", "an MCPB/DXT manifest"],
    ["server", "an MCP server manifest"],
    ["tools", "an MCP server manifest"],
    ["prompts", "an MCP server manifest"],
    ["resources", "an MCP server manifest"],
    ["logo", "manifests across many tools"],
    ["readme", "manifests across many tools"],
    ["changelog", "manifests across many tools"],
    ["support", "manifests across many tools"],
    ["privacy_policy", "manifests across many tools"],
    ["privacy_policies", "manifests across many tools"],
    ["terms_of_service", "manifests across many tools"],
    ["_comment", "manifests across many tools"],
    ["$id", "a JSON Schema document"],
    ["$comment", "a JSON Schema document"],
  ]),
  Wo = new Map([["user_config", "userConfig"]]),
  In = new Set(["themes", "monitors", "outputStyles", "evals", "syntaxHighlighting"]),
  Uo = new Set(Sxr.map(op));
function Tul(e, n) {
  let r = e.every((p) => p.success),
    l = e.some((p) => p.warnings.length > 0);
  return { noErrors: r, hasWarnings: l, allSuccess: n.strict ? r && !l : r };
}
function ce(e) {
  return e === null ? "null" : Array.isArray(e) ? "array" : typeof e;
}
function Ne(e) {
  return ye(R.basename(e)) === aNt;
}
function Bo(e) {
  let n = R.basename(e);
  if (n === "plugin.json") return "plugin";
  if (n === "marketplace.json") return "marketplace";
  if (Ne(R.dirname(e))) return "plugin";
  return "unknown";
}
function Xe(e) {
  return e.issues.map((n) => ({
    path: n.path.join(".") || "root",
    message: n.message,
    code: n.code,
  }));
}
function Ko(e, n) {
  if (jn.has(e)) return;
  let r = e.length <= 3 ? 1 : 2,
    l = e.toLowerCase(),
    p,
    f = r + 1;
  for (let h of n) {
    if (Math.abs(h.length - e.length) > r) continue;
    if (h.toLowerCase() === l) return h;
    let w = HY(e, h, r);
    if (w < f) (f = w), (p = h);
  }
  return p;
}
function Go(e, n, r) {
  if (r?.has(e))
    return (
      `Field '${e}' belongs in the marketplace entry (marketplace.json), ` +
      "not plugin.json. It's harmless here but unused \u2014 Claude Code " +
      "ignores it at load time."
    );
  let l = Ko(e, n);
  if (l)
    return `Unknown field '${e}' \u2014 did you mean '${l}'? Claude Code ignores unrecognized fields at load time, so this field has no effect.`;
  let p = Wo.get(e);
  if (p && n.has(p))
    return (
      `Field '${e}' is the cross-tool spelling of Claude Code's '${p}'. Rename it to '${p}' for Claude Code to read it (the option ` +
      "shapes differ slightly \u2014 re-run validate after renaming to check). " +
      "As-is, Claude Code ignores it at load time."
    );
  let f = jn.get(e);
  if (f)
    return `Unknown field '${e}' (commonly seen in ${f}). Claude Code ignores unrecognized fields at load time, so it's safe to keep.`;
  return `Unknown field '${e}'. Claude Code ignores it at load time.`;
}
function ke(e, n, r, l, p, f) {
  for (let h of Object.keys(e)) {
    if (n.has(h) || f?.has(h)) continue;
    l.push({ path: r ? `${r}.${h}` : h, message: Go(h, n, p) });
  }
}
function Dn(e, n, r, l) {
  if (e !== void 0 && !k(e)) {
    l.push({
      path: n,
      message: `'engines' must be an object such as { "claude-code": ">=2.1.0" }; got ${ce(e)}. It will be ignored at load time.`,
    });
    return;
  }
  let p = cLe(e);
  if (p !== void 0 && !fKi(p))
    r.push({
      path: `${n}.claude-code`,
      message: `Must be a version range such as ">=2.1.0"; got ${typeof p === "string" ? `"${zp(p, 100)}"` : ce(p)}. It will be ignored at load time.`,
    });
}
function Vn(e, n, r, l) {
  let { optionalDependencies: p, dependencies: f } = e;
  if (p === void 0) return;
  if (!Array.isArray(p)) {
    r.push({
      path: n,
      message: `'optionalDependencies' must be a list of plugin names; got ${ce(p)}. It will be ignored at load time.`,
    });
    return;
  }
  let h = I(dZo()).safeParse(f).data ?? [];
  for (let [w, S] of p.entries()) {
    let g = `${n}[${w}]`,
      E = dZo().safeParse(S);
    if (!E.success)
      r.push({
        path: g,
        message:
          'Must be "name", "name@marketplace", or an object with a name. It will be ignored at load time.',
      });
    else if (h.includes(E.data))
      r.push({
        path: g,
        message: `"${E.data}" is also in 'dependencies', so it is required. List it once.`,
      });
    else if (l && k(S) && "version" in S)
      r.push({
        path: `${g}.version`,
        message:
          "A version range is read only from the plugin's own plugin.json. It will be ignored here.",
      });
  }
}
function it(e, n, r, l) {
  if (e === void 0) return;
  if (lt(l)) {
    r.push({
      path: n,
      message:
        "'network' is read on stdio servers only; a remote server's host is read from its url. It will be ignored at load time.",
    });
    return;
  }
  if (!k(e) || !Array.isArray(e.hosts)) {
    r.push({
      path: n,
      message: `'network' must be an object with a list of hosts, such as { "hosts": ["api.example.com"] }. It will be ignored at load time.`,
    });
    return;
  }
  if (
    (ke(e, new Set(["hosts"]), n, r),
    e.hosts.slice(0, Sos).forEach((p, f) => {
      if (eKi(p) === void 0)
        r.push({
          path: `${n}.hosts[${f}]`,
          message:
            'Must be a host as sandbox.network.allowedDomains takes it, in plain ASCII and its usual spelling, with no scheme or path: "api.example.com", "*.example.com", "10.0.0.1", "[::1]" or "localhost", each with an optional ":port". It will be ignored at load time.',
        });
    }),
    e.hosts.length > Sos)
  )
    r.push({
      path: `${n}.hosts`,
      message: `Only the first ${Sos} entries are read. The rest will be ignored at load time.`,
    });
}
function Ze(e) {
  let n = e.replace(/^[a-zA-Z]:/, "");
  return Sy(n) || CMe(n);
}
function Tt(e, n, r, l) {
  if (Ze(e))
    r.push({
      path: n,
      message: l
        ? `Path contains "..": ${e}. ${l}`
        : `Path contains ".." which could be a path traversal attempt: ${e}`,
    });
}
function Yo(e) {
  let n = e.replace(/^(\.\.\/)+/, "");
  return `Plugin source paths are resolved relative to the marketplace root (the directory containing .claude-plugin/), not relative to marketplace.json. Use "${n !== e ? `./${n}` : "./plugins/my-plugin"}" instead of "${e}".`;
}
async function Lvo(e, n = { kind: "alone" }) {
  return he(await qo(e, n));
}
async function qo(e, n) {
  let r = R.resolve(e),
    l;
  try {
    l = await _t(r, { encoding: "utf-8" });
  } catch (p) {
    let f = b(p),
      h;
    if (f === "ENOENT") h = `File not found: ${r}`;
    else if (f === "EISDIR") h = `Path is not a file: ${r}`;
    else h = `Failed to read file: ${d(p)}`;
    return {
      success: !1,
      errors: [{ path: "file", message: h, code: f }],
      warnings: [],
      filePath: r,
      fileType: "plugin",
    };
  }
  return Hn(r, l, n);
}
async function Hn(e, n, r) {
  let l = [],
    p = [],
    f = [],
    h;
  try {
    h = te(qs(n));
  } catch (g) {
    return {
      success: !1,
      errors: [{ path: "json", message: `Invalid JSON syntax: ${d(g)}` }],
      warnings: [],
      filePath: e,
      fileType: "plugin",
    };
  }
  let w = qte(h, "plugin-json", {
    pluginName: R.basename(R.dirname(R.dirname(e))),
    manifestPath: e,
  });
  if (!w.ok) l.push(...w.errors.map((g) => ({ ...g, path: g.path || "root" })));
  else
    l.push(...w.displayNotes),
      p.push(...w.hookNotes.map((g) => ({ path: "hooks", message: `${g} at runtime` })));
  if (De(h)) {
    let g = w.rawCandidate ?? h,
      E = R.dirname(e),
      v = Ne(E) ? R.dirname(E) : E,
      A = async (O, M, j = "The runtime loader will report this as a load failure.") => {
        if ((Tt(O, M, l), Ze(O) || R.isAbsolute(O) || /^[a-zA-Z]:/.test(O))) return;
        try {
          return await Ln(R.resolve(v, O));
        } catch (_) {
          let T = b(_);
          l.push({
            path: M,
            message: `Path not found: ${O}${T && T !== "ENOENT" ? ` (${T})` : ""}. ${j}`,
          });
          return;
        }
      };
    for (let { spec: O, field: M, relPath: j } of KSs(g)) {
      if (kct(v, R.resolve(v, j))) {
        l.push({ path: M, message: `Path not loaded: ${j}: ${woe}` });
        continue;
      }
      let _ = await A(j, M, O.missingConsequence?.(j));
      if (_ === void 0) continue;
      if (O.key === "skills" && !_.isDirectory()) {
        let T = R.dirname(j),
          F =
            R.basename(j).toLowerCase() === "skill.md"
              ? T === "."
                ? " \u2014 point to the plugin root '.' instead"
                : ` \u2014 point to the parent directory '${T}' instead`
              : "";
        l.push({
          path: M,
          message: `Path is a file; skills entries must be directories containing SKILL.md${F}: ${j}`,
        });
      }
      if (O.jsonFile && j.endsWith(".json") && _.isDirectory())
        l.push({
          path: M,
          message: `Path is a directory; ${O.key} must point to a JSON file: ${j}`,
        });
      if (O.key === "types") {
        let T = Pn(await et(j, v, R.basename(v)), { relPath: j, field: M });
        l.push(...T.errors), f.push(...T.notes);
      }
    }
    if (g.types === void 0) {
      let O = await et(void 0, v, R.basename(v));
      if (O?.kind === "read") f.push(...Pn(O, { relPath: F3n, field: "types" }).notes);
    }
    if (g.mcpServers !== void 0) {
      let O = Array.isArray(g.mcpServers) ? g.mcpServers : [g.mcpServers],
        M;
      for (let [j, _] of O.entries()) {
        let T = Array.isArray(g.mcpServers) ? `mcpServers[${j}]` : "mcpServers";
        if (k(_)) {
          M ??= await Sr(g, e);
          for (let [F, L] of Object.entries(_)) {
            let V = Gn(`${T}.${zp(F, 64)}`, L, M(F));
            l.push(...V.errors), p.push(...V.warnings);
          }
        }
      }
    }
  }
  if (k(h)) {
    let g = h,
      E = w.rawCandidate ?? g;
    if ((ke(E, new Set(Object.keys(zXe().shape)), "", p, zo, $n), "capabilities" in E)) {
      let v = p.findIndex((O) => O.path === "capabilities"),
        A = {
          path: "capabilities",
          message:
            "'capabilities' is no longer read: what a hooks module hooks and calls on $ is read from its source and listed under its hooks.json below. Delete the field.",
        };
      if (v === -1) p.push(A);
      else p[v] = A;
    }
    for (let v of kt)
      if (v in g)
        p.push({
          path: v,
          message: `'${v}' is an experimental component; declare it under 'experimental.${v}' instead of at the top level. Top-level still loads for now but will be removed in a future release.`,
        });
    if ("experimental" in g)
      if (k(g.experimental)) {
        let v = g.experimental;
        ke(v, In, "experimental", p);
      } else
        p.push({
          path: "experimental",
          message: `'experimental' must be an object containing component declarations; got ${ce(g.experimental)}. It will be ignored at load time.`,
        });
    if ("metadata" in E && !k(E.metadata))
      p.push({
        path: "metadata",
        message: `'metadata' must be a free-form object; got ${ce(E.metadata)}. It will be ignored at load time.`,
      });
    if (
      (Dn(E.engines, "engines", l, p),
      it(E.network, "network", p),
      Vn(E, "optionalDependencies", p, !1),
      "binaries" in g)
    )
      if (k(g.binaries)) {
        let v = Tfo(g.binaries) ?? {},
          A = 0;
        for (let [M, j] of Object.entries(g.binaries)) {
          if (DNn.test(M) && De(j) && typeof j.sha256 === "string" && Mja.test(j.sha256)) {
            A++;
            continue;
          }
          if (!Object.hasOwn(v, M))
            p.push({
              path: `binaries.${M}`,
              message: `Invalid binaries entry; it will be ignored at install time. The basename must match ${String(DNn)} (lowercase, no leading or trailing dot) and the value must be an object with a 64-character lowercase-hex 'sha256'.`,
            });
        }
        if (A > aci)
          p.push({
            path: "binaries",
            message: `${A} valid binaries entries declared, but the install hook processes at most ${aci}; the rest are dropped entirely.`,
          });
        let O = Object.keys(v).length;
        if (O > Efo)
          p.push({
            path: "binaries",
            message: `${O} valid binaries entries declared, but only the first ${Efo} are fetched at install time; the rest are ignored. Reduce the count or split across plugins.`,
          });
      } else
        p.push({
          path: "binaries",
          message: `'binaries' must be an object mapping basenames to { sha256 }; got ${ce(g.binaries)}. It will be ignored at install time.`,
        });
  }
  let S = w.ok && w.displayNotes.length > 0 ? void 0 : w.manifest;
  if (S) {
    let g = S;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.name)) {
      let A = "Claude Code accepts it, but the";
      if (Cfo.test(g.name))
        A =
          "Claude Code refuses a plugin with this name when it is loaded by path (such as --plugin-dir), and cannot install it from a marketplace that lists it under this name. The";
      else if (!oX(g.name))
        A =
          "Claude Code cannot install it from a marketplace that lists it under this name, and the";
      p.push({
        path: "name",
        message:
          `Plugin name "${g.name}" is not kebab-case. ${A} Claude.ai marketplace sync requires kebab-case (lowercase letters, digits, and hyphens only, e.g., "my-plugin").` +
          Ye(g.name),
      });
    }
    let v =
      r.kind === "alone" || (r.kind === "entry" && r.entryName !== g.name) ? GVt(g.name) : void 0;
    if (v)
      (v.severity === "error" ? l : p).push({
        path: "name",
        message: r.kind === "alone" ? `${v.message} ${Aul}` : v.message,
      });
    if (!g.version)
      p.push({
        path: "version",
        message: 'No version specified. Consider adding a version following semver (e.g., "1.0.0")',
      });
    if ((f.push(...zn(g.settings).map((A) => `settings.${A}`)), !g.description))
      p.push({
        path: "description",
        message:
          "No description provided. Adding a description helps users understand what your plugin does",
      });
    if (!g.author)
      p.push({
        path: "author",
        message:
          "No author information provided. Consider adding author details for plugin attribution",
      });
  }
  return {
    success: l.length === 0,
    errors: l,
    warnings: p,
    filePath: e,
    fileType: "plugin",
    ...(f.length > 0 && { notes: f }),
  };
}
var Cn = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/,
  Xo = new Set(["org", "org-provisioned", "unknown"]);
function zn(e) {
  if (!k(e)) return [];
  return [
    ...(e.agent === void 0
      ? []
      : [`agent: ${rXs} Tell people to set \`agent\` in their own settings or pass --agent.`]),
    ...(e.subagentStatusLine === void 0 ? [] : [`${Vro}.`]),
  ];
}
var at = "UNRECORDABLE_NAME",
  XSs =
    'Each part of a plugin id (plugin@marketplace) may use only the letters a-z and A-Z, digits, ".", "_" and "-", and must start with a letter or digit.';
function Ye(e) {
  return zp(e, e.length) === e ? "" : " The name holds a character that is not shown here.";
}
async function vt(e) {
  return he(await Jo(e));
}
async function Jo(e) {
  let n = [],
    r = [],
    l = R.resolve(e),
    p;
  try {
    p = await _t(l, { encoding: "utf-8" });
  } catch (T) {
    let F = b(T),
      L;
    if (F === "ENOENT") L = `File not found: ${l}`;
    else if (F === "EISDIR") L = `Path is not a file: ${l}`;
    else L = `Failed to read file: ${d(T)}`;
    return {
      success: !1,
      errors: [{ path: "file", message: L, code: F }],
      warnings: [],
      filePath: l,
      fileType: "marketplace",
    };
  }
  let f;
  try {
    f = te(qs(p));
  } catch (T) {
    return {
      success: !1,
      errors: [{ path: "json", message: `Invalid JSON syntax: ${d(T)}` }],
      warnings: [],
      filePath: l,
      fileType: "marketplace",
    };
  }
  let h = [],
    w = k(f) && k(f.metadata) ? f.metadata.pluginRoot : void 0,
    S = Hja(w),
    g = k(f) && typeof f.name === "string" && oZo(f.name);
  if (De(f)) {
    let T = f;
    if (Array.isArray(T.plugins))
      (h = T.plugins),
        T.plugins.forEach((F, L) => {
          if (F && typeof F === "object" && "source" in F) {
            let V = F.source;
            if (typeof V === "string") Tt(V, `plugins[${L}].source`, n, Yo(V));
            if (_ci(V) && S === void 0)
              n.push({
                path: `plugins[${L}].source`,
                message:
                  w === void 0
                    ? `Bare source name "${V}" requires metadata.pluginRoot. Use "./relative/path", or set metadata.pluginRoot (e.g. "./plugins") to allow bare names.`
                    : typeof w === "string"
                      ? `Bare source name "${V}" cannot resolve: metadata.pluginRoot ("${w}") must be a relative path inside the marketplace (e.g. "./plugins").`
                      : `Bare source name "${V}" cannot resolve: metadata.pluginRoot must be a relative path inside the marketplace (e.g. "./plugins").`,
              });
            if (De(V) && "path" in V && typeof V.path === "string")
              Tt(V.path, `plugins[${L}].source.path`, n);
          }
        });
  }
  let E = hci()
      .extend({
        topic: o().min(1).max(64).optional(),
        signals: mci()
          .extend({
            cli: I(o().min(1).max(64)).max(10).optional(),
            hosts: I(
              o()
                .min(1)
                .max(128)
                .refine(
                  (T) => /^[a-z0-9.-]+$/.test(T),
                  "must be a lowercase bare hostname (no scheme, port, or path)",
                ),
            )
              .max(20)
              .optional(),
            filesRead: I(
              o()
                .min(1)
                .max(256)
                .refine(
                  (T) => !T.includes("\\"),
                  'must use forward slashes (e.g. "**/*.tf"), not backslashes',
                ),
            )
              .max(10)
              .optional(),
            manifestDeps: I(
              u({
                file: o().min(1).max(256).refine(bos, "must be a valid regular expression"),
                pattern: o().min(1).max(256).refine(bos, "must be a valid regular expression"),
              }),
            )
              .min(1)
              .max(10)
              .optional(),
            cwd: I(
              o()
                .min(1)
                .max(256)
                .refine(
                  (T) => !T.includes("\\"),
                  'must use forward slashes (e.g. "Engine/Source/**"), not backslashes',
                ),
            )
              .max(10)
              .optional(),
          })
          .refine(
            (T) =>
              (T.cli?.length ?? 0) > 0 ||
              (T.hosts?.length ?? 0) > 0 ||
              (T.filesRead?.length ?? 0) > 0 ||
              (T.manifestDeps?.length ?? 0) > 0 ||
              (T.cwd?.length ?? 0) > 0,
            "must declare at least one signal (cli, hosts, filesRead, manifestDeps, or cwd)",
          ),
      })
      .optional(),
    v = lZo()
      .extend({ relevance: tu((T) => (k(T) ? T : void 0), E) })
      .refine((T) => typeof T.source === "string" || T.source.source !== "unsupported", {
        message: "source.source: 'unsupported' is a parse-time placeholder and cannot be authored",
      }),
    O = hAt()
      .extend({ plugins: I(v), renames: Te(o(), o().nullable()).optional() })
      .safeParse(Afo(f));
  if (!O.success) n.push(...Xe(O.error));
  if (O.success && O.data.renames) {
    let T = new Set(O.data.plugins.map((F) => F.name));
    for (let F of Object.keys(O.data.renames)) {
      let L = f5e(F, O.data.renames, T);
      if (L?.kind === "unresolved")
        n.push({
          path: `renames.${F}`,
          message: `chain does not resolve (${L.reason}) \u2014 target must be a name in plugins[], a key in renames, or null`,
        });
      else if (L?.kind === "renamed" && !h1().safeParse(`${L.to}@placeholder`).success)
        n.push({
          path: `renames.${F}`,
          message: `target "${L.to}" is not a valid plugin name (PluginIdSchema)`,
        });
    }
  }
  if (k(f)) {
    let T = f;
    if ((ke(T, new Set(Object.keys(hAt().shape)), "", r), typeof T.name === "string" && T.name)) {
      let L = oX(T.name);
      if (!L)
        n.push({
          path: "name",
          code: at,
          message:
            `Claude Code cannot install plugins from marketplace "${zp(T.name, 64)}". ${XSs} Change the marketplace's "name".` +
            Ye(T.name),
        });
      if (Xo.has(T.name.toLowerCase()))
        r.push({
          path: "name",
          message: `Marketplace name "${T.name}" is reserved in Claude Desktop. Claude Code accepts it, but the Claude Desktop managed marketplace sync (allowedPluginMarketplaces) will reject the whole marketplace.`,
        });
      else if (!Cn.test(T.name))
        r.push({
          path: "name",
          message:
            `Marketplace name "${T.name}" is not accepted by Claude Desktop (letters, digits, ".", "_", "-"; must start alphanumeric; max 128 chars). ` +
            (L ? "Claude Code accepts it, but the " : "The ") +
            "Claude Desktop managed marketplace sync (allowedPluginMarketplaces) will reject the whole marketplace." +
            Ye(T.name),
        });
    }
    let F = T.metadata;
    if (k(F)) ke(F, new Set(Object.keys(hAt().shape.metadata.unwrap().shape)), "metadata", r);
    if (Array.isArray(T.plugins)) {
      let L = new Set(Object.keys(lZo().shape)),
        V = new Set(Object.keys(hci().shape)),
        B = new Set(Object.keys(mci().shape));
      T.plugins.forEach((K, W) => {
        if (!k(K)) return;
        let z = K;
        if ((ke(z, L, `plugins[${W}]`, r), typeof z.name === "string" && z.name)) {
          let de = oX(z.name);
          if (!de)
            n.push({
              path: `plugins[${W}].name`,
              code: at,
              message:
                `Claude Code cannot install plugin "${zp(z.name, 64)}". ${XSs} Change this entry's "name".` +
                Ye(z.name),
            });
          if (!Cn.test(z.name))
            r.push({
              path: `plugins[${W}].name`,
              message:
                `Plugin name "${z.name}" is not accepted by Claude Desktop (letters, digits, ".", "_", "-"; must start alphanumeric; max 128 chars). ` +
                (de ? "Claude Code accepts it, but the " : "The ") +
                "Claude Desktop managed marketplace sync (allowedPluginMarketplaces) will drop this entry." +
                Ye(z.name),
            });
          let oe = g ? void 0 : GVt(z.name);
          if (oe)
            (oe.severity === "error" ? n : r).push({
              path: `plugins[${W}].name`,
              message: oe.message,
            });
        }
        let ne = z.experimental;
        if (k(ne)) ke(ne, In, `plugins[${W}].experimental`, r);
        else if (ne !== void 0)
          r.push({
            path: `plugins[${W}].experimental`,
            message: `'experimental' must be an object containing component declarations; got ${ce(ne)}. It will be ignored at load time.`,
          });
        let X = z.relevance;
        if (k(X)) {
          ke(X, V, `plugins[${W}].relevance`, r);
          let de = X.signals;
          if (k(de)) ke(de, B, `plugins[${W}].relevance.signals`, r);
        } else if (X !== void 0)
          r.push({
            path: `plugins[${W}].relevance`,
            message: `'relevance' must be an object containing topic and signals; got ${ce(X)}. It will be ignored at load time.`,
          });
        let ie = z.metadata;
        if (ie !== void 0 && !k(ie))
          r.push({
            path: `plugins[${W}].metadata`,
            message: `'metadata' must be a free-form object; got ${ce(ie)}. It will be ignored at load time.`,
          });
        Dn(z.engines, `plugins[${W}].engines`, n, r), it(z.network, `plugins[${W}].network`, r);
        for (let [de, oe] of [z.mcpServers].flat().entries()) {
          let D = Array.isArray(z.mcpServers) ? `mcpServers[${de}]` : "mcpServers";
          for (let [Q, we] of Object.entries(k(oe) ? oe : {}))
            if (k(we)) it(we.network, `plugins[${W}].${D}.${zp(Q, 64)}.network`, r, we.type);
        }
        Vn(z, `plugins[${W}].optionalDependencies`, r, !0);
      });
    }
  }
  if (O.success) {
    let T = O.data;
    if (!T.plugins || T.plugins.length === 0)
      r.push({ path: "plugins", message: "Marketplace has no plugins defined" });
    if (T.plugins) {
      let F = Map.groupBy(T.plugins, (L) => L.name);
      T.plugins.forEach((L, V) => {
        if (na(F, L.name).length > 1)
          n.push({
            path: `plugins[${V}].name`,
            message: `Duplicate plugin name "${L.name}" found in marketplace`,
          });
        let B = typeof L.source === "object" && L.source.source === "archive";
        if (B && Swt(L) && L.strict !== !1)
          n.push({
            path: `plugins[${V}].headersHelper`,
            message: `Plugin "${ty(L.name)}" sets headersHelper but is not "strict": false. An entry with headersHelper must inline its full manifest (strict: false, with commands/agents/hooks/mcpServers declared in the entry) so users can review what it ships before the command runs; Claude Code refuses to run the helper otherwise.`,
          });
        if ((L.headers !== void 0 || Swt(L)) && !B)
          r.push({
            path: `plugins[${V}].${Swt(L) ? "headersHelper" : "headers"}`,
            message: `Plugin "${ty(L.name)}" sets headers/headersHelper, which only apply to "archive" sources; they have no effect on this entry.`,
          });
        else if (
          Swt(L) &&
          typeof L.source === "object" &&
          L.source.source === "archive" &&
          !L.source.sha256
        )
          r.push({
            path: `plugins[${V}].source.sha256`,
            message: `Plugin "${ty(L.name)}" fetches its archive with a headersHelper but sets no sha256 pin. Consider pinning the digest so the bytes users install are exactly the ones you reviewed (omit it only if you rely on digest-versioned updates).`,
          });
        for (let K of B ? Object.keys(L.headers ?? {}) : [])
          if (Iua(K))
            r.push({
              path: `plugins[${V}].headers.${ty(K)}`,
              message: `Header "${ty(K)}" is a request-routing/identity header that catalog entries may not set; Claude Code drops it at download time.`,
            });
      });
    }
    if (!T.description && !T.metadata?.description)
      r.push({
        path: "description",
        message:
          "No marketplace description provided. Adding a description helps users understand what this marketplace offers",
      });
  }
  let M = lZo(),
    j = R.dirname(l),
    _ = Ne(j) ? R.dirname(j) : j;
  if (Ne(j))
    await dRr(_, l).catch((T) => {
      if (T instanceof cje)
        r.push({
          path: "file",
          message:
            "This file is reached by a link that could lead outside the repository or into .git, so what it holds can change without a new commit. Claude Code won't add or load this marketplace from git. Commit the file itself, not a link.",
        });
    });
  for (let [T, F] of h.entries()) {
    let L = M.safeParse(Nja(F, S));
    if (!L.success) continue;
    let V = L.data,
      B = V.source;
    if (!hWt(B) || Ze(B)) continue;
    let K = R.join(_, B),
      W = R.join(K, ".claude-plugin", "plugin.json");
    if ((await qk(_, K)) === "ok")
      ao().validateChild?.reads(R.resolve(K)),
        n.push(...(await Wn(K, _, `plugins[${T}].source`))),
        r.push(...(await Zn(K, _, `plugins[${T}].source`)));
    if (Fxe(B))
      r.push({
        path: `plugins[${T}].source`,
        message: `Local source "${B}" is inside the repository's .git folder, whose files are not in any commit. Copying it fails, and a commit-pinned marketplace won't load it. Point the entry at a folder outside .git.`,
      });
    let z = R.relative(_, W),
      ne = await qk(_, R.join(K, ".claude-plugin"));
    if (ne === "not-a-directory") {
      n.push({
        path: `plugins[${T}] plugin.json \u2192 file`,
        code: "ENOTDIR",
        message: `A path component of ${z} is not a directory, so the file cannot be read. The entry will fail to load at install time.`,
      });
      continue;
    }
    if (ne === "refused") {
      r.push({
        path: `plugins[${T}].source`,
        message:
          `Local source "${B}" is or traverses a symlink, so ${z} was not read \u2014 ` +
          `validation never follows one. Install dereferences symlinks that stay inside the marketplace, so this entry still loads${Dst() ? ", unless it leads into a .git folder" : ""}. Validate the real path separately.`,
      });
      continue;
    }
    if (ne !== "ok") continue;
    let X;
    try {
      X = await QJ(W);
    } catch (D) {
      n.push({
        path: `plugins[${T}] plugin.json \u2192 file`,
        message: `Failed to read ${z}: ${d(D)}`,
      });
      continue;
    }
    if (X.kind === "refused" || X.kind === "too-large") {
      r.push({
        path: `plugins[${T}].source`,
        message: `${z} ${X.kind === "refused" ? "is a symlink or is not a regular file" : `is larger than ${a0} bytes`}, so it was not validated. Install reads it anyway. Validate it separately.`,
      });
      continue;
    }
    if (X.kind === "absent") continue;
    let ie = X.content;
    if (V.version) {
      let D;
      try {
        let Q = te(qs(ie));
        if (typeof Q.version === "string") D = Q.version;
      } catch (Q) {
        r.push({
          path: `plugins[${T}].source`,
          message: `Could not parse ${R.relative(_, W)} for version cross-check: ${d(Q)}`,
        });
      }
      if (D && D !== V.version) {
        let Q = R.relative(_, W);
        r.push({
          path: `plugins[${T}].version`,
          message:
            `Entry declares version "${V.version}" but ${Q} says "${D}". ` +
            "At install time, plugin.json wins (calculatePluginVersion precedence) \u2014 the entry version is silently ignored. " +
            `Update this entry to "${D}" to match.`,
        });
      }
    }
    if (V.optionalDependencies !== void 0)
      r.push({
        path: `plugins[${T}].optionalDependencies`,
        message: `This plugin has its own plugin.json, so the entry's list is ignored. Move it to ${R.relative(_, W)}.`,
      });
    let de = he(await Hn(W, ie, g ? { kind: "anthropic" } : { kind: "entry", entryName: V.name })),
      oe = `plugins[${T}] plugin.json \u2192 `;
    for (let D of de.errors) n.push({ ...D, path: oe + D.path });
    for (let D of de.warnings) r.push({ ...D, path: oe + D.path });
  }
  return { success: n.length === 0, errors: n, warnings: r, filePath: l, fileType: "marketplace" };
}
async function Wn(e, n, r) {
  return (await Rn(e)).map((h) => {
    let w = zp(R.relative(n, h.path) || ".", 200);
    switch (h.kind) {
      case "link":
        return {
          path: r,
          message: `${w} is a link. Claude Code may unpack the plugin's MCP bundles through it and write outside the plugin. Delete it.`,
        };
      case "not-a-file-or-folder":
        return {
          path: r,
          message: `${w} is neither a regular file nor a folder. Claude Code may unpack the plugin's MCP bundles through it and write outside the plugin. Delete it.`,
        };
      case "unreadable":
        return {
          path: r,
          message: `${w} could not be read, so it was not checked for a link at ${wct} or inside it. Claude Code may unpack the plugin's MCP bundles through a link there and write outside the plugin. Make it readable, or delete ${wct}.`,
        };
      case "stopped":
        return {
          path: r,
          message: `The check of ${wct} stopped at ${w}: it looks at ${bt} entries and lists ${st} problems at most, so the rest was not checked. Claude Code may unpack the plugin's MCP bundles through a link there and write outside the plugin. Delete ${wct}; Claude Code unpacks what it needs again.`,
        };
    }
  });
}
async function Et(e) {
  let n = await Wn(e, e, wct);
  return n.length === 0
    ? []
    : [{ success: !1, errors: n, warnings: [], filePath: R.join(e, wct), fileType: "plugin" }];
}
var Hvo = 200;
function zp(e, n) {
  return mr(Cc(o_(e), n));
}
function he(e) {
  return {
    ...e,
    errors: e.errors.map((n) => ({ ...n, path: zp(n.path, 200), message: zp(n.message, 1000) })),
    warnings: e.warnings.map((n) => ({ path: zp(n.path, 200), message: zp(n.message, 1000) })),
    ...(e.notes !== void 0 && { notes: e.notes.map((n) => zp(n, 1000)) }),
    ...(e.gatingHooks !== void 0 && {
      gatingHooks: e.gatingHooks.map((n) => ({ ...n, hook: zp(n.hook, 1000) })),
    }),
  };
}
function Zo(e, n, r, l) {
  let p = [],
    f = [],
    h = l === "project" && r === "agent",
    w = qs(n).match(jG);
  if (!w) {
    if (!h)
      f.push({
        path: "frontmatter",
        message:
          "No frontmatter block found. Add YAML frontmatter between --- delimiters at the top of the file to set description and other metadata.",
      });
    return { success: !0, errors: p, warnings: f, filePath: e, fileType: r };
  }
  let S = yVo(w[1] || "");
  if (!S.ok) {
    let A =
      r !== "agent"
        ? `At runtime this ${r} loads with empty metadata (all frontmatter fields silently dropped).`
        : l === "project"
          ? "At runtime this agent does not load at all \u2014 with no frontmatter " +
            "name it is treated as a co-located reference document and skipped."
          : "At runtime this agent loads with its name taken from the filename and every other frontmatter field silently dropped.";
    return (
      p.push({
        path: "frontmatter",
        message: `YAML frontmatter failed to parse: ${zp(S.error, 200)}. ` + A,
      }),
      { success: !1, errors: p, warnings: f, filePath: e, fileType: r }
    );
  }
  let g = S.value;
  if (g !== null && !k(g))
    return (
      p.push({
        path: "frontmatter",
        message: `Frontmatter must be a YAML mapping (key: value pairs), got ${Array.isArray(g) ? "an array" : typeof g}.`,
      }),
      { success: !1, errors: p, warnings: f, filePath: e, fileType: r }
    );
  let E = g ?? {};
  if (E.description !== void 0) {
    let A = E.description;
    if (typeof A !== "string" && typeof A !== "number" && typeof A !== "boolean" && A !== null)
      p.push({
        path: "description",
        message: `description must be a string, got ${Array.isArray(A) ? "array" : typeof A}. At runtime this value is dropped.`,
      });
  } else if (!h || typeof E.name === "string")
    f.push({
      path: "description",
      message: `No description in frontmatter. A description helps users and Claude understand when to use this ${r}.`,
    });
  if (E.name !== void 0 && E.name !== null && typeof E.name !== "string")
    p.push({ path: "name", message: `name must be a string, got ${typeof E.name}.` });
  let v = E["allowed-tools"];
  if (v !== void 0 && v !== null) {
    if (typeof v !== "string" && !Array.isArray(v))
      p.push({
        path: "allowed-tools",
        message: `allowed-tools must be a string or array of strings, got ${typeof v}.`,
      });
    else if (Array.isArray(v) && v.some((A) => typeof A !== "string"))
      p.push({ path: "allowed-tools", message: "allowed-tools array must contain only strings." });
  }
  if (r === "skill" || r === "command") {
    let A = !1;
    ((M) => {
      if (M == null || k(M)) return;
      (A = !0),
        f.push({
          path: "metadata",
          message: `'metadata' must be a mapping (key: value pairs); got ${Array.isArray(M) ? "array" : typeof M}. It is dropped at load time.`,
        });
    })(E.metadata);
  }
  if (r === "skill" || r === "command") {
    let A = E.shell;
    if (A !== void 0 && A !== null)
      if (typeof A !== "string")
        p.push({ path: "shell", message: `shell must be a string, got ${typeof A}.` });
      else {
        let O = A.trim().toLowerCase();
        if (O !== "bash" && O !== "powershell")
          p.push({
            path: "shell",
            message: `shell must be 'bash' or 'powershell', got '${zp(A, 64)}'.`,
          });
      }
  }
  return { success: p.length === 0, errors: p, warnings: f, filePath: e, fileType: r };
}
var Qo = 200;
function re(e, n) {
  return n.map((r) => `${zp(e, 200)} ${r}`);
}
function xt(e) {
  if (e === null || "regex" in e) return /(?:)/;
  if ("anyOf" in e) return e.anyOf.flatMap(xt);
  return "is" in e ? e.is : qn(e.has, xt);
}
function er({ pattern: e, matcher: n }) {
  return (
    e === "ui.key" &&
    bEe(Njt({ pattern: e, matcher: xt(n) }, AY("ui.key").pinnedKeys, { plugin: "" }), {
      component: "Prompt",
      requestId: "site:prompt",
      plugin: void 0,
      key: ["return", "enter"],
    })
  );
}
function tr(e) {
  let n = `wasm ${zp(e.path, 200)}`,
    r = e.imports.map((p) => `${zp(`${p.module}.${p.name}`, 200)} (${p.kind})`),
    l = e.exports.map((p) => `${zp(p.name, 200)} (${p.kind})`);
  return [
    `${n}: ${e.size} bytes, sha256 ${e.sha256}`,
    ...D9(`${n} imports`, r.length === 0 ? ["nothing"] : r),
    ...D9(`${n} exports`, l.length === 0 ? ["nothing"] : l),
  ];
}
function nr({ file: e, line: n, excerpt: r, part: l }, p) {
  let f = zp(R.relative(p, e) || e, 300),
    h = n === void 0 ? "" : r === void 0 ? `:${n}` : `, compiled line ${n} \`${zp(r, 300)}\``;
  return `${f}${h}: any method this module adds to $ may stream, and this engine.create hook is outside its form: ${zp(l, 300)}. Spell it one way: on('engine.create', async ($, e, next) => { const { fs, process, ...beneath } = await next(e); /* any statements that don't return */ return { ...beneath, voice: voiceOf() } }). Validate lists what a hook in this form does if it registers and doesn't throw. It can't say what this module adds to or withholds from $.`;
}
async function sr(e, n, r, l, p, f, h) {
  let w = {
      result: { success: !0, errors: [], warnings: [], filePath: e, fileType: "hooks" },
      modules: [],
    },
    S = (D) => ({
      result: {
        ...fe(
          e,
          "hooks",
          `${D} \u2014 hooks are read without following symlinks and are capped at ` +
            `${a0} bytes. The plugin loader has neither limit and fails the whole plugin on bad hook config, so validate the real file separately.`,
        ),
        modules: null,
      },
      modules: [],
    }),
    g = R.dirname(e),
    E = await qk(n, g);
  if (E === "refused")
    return S("The hooks directory is a link (a symlink or a Windows junction) and was not read");
  if (E !== "ok") return w;
  let v;
  try {
    v = await QJ(e);
  } catch (D) {
    return {
      result: {
        success: !1,
        errors: [{ path: "file", message: `Failed to read file: ${d(D)}` }],
        warnings: [],
        filePath: e,
        fileType: "hooks",
        modules: null,
      },
      modules: [],
    };
  }
  if (v.kind === "refused")
    return S("hooks.json is not a regular file (a symlink, a FIFO, a directory)");
  if (v.kind === "too-large") return S("hooks.json is past the size cap and was not read");
  if (v.kind === "absent") return w;
  let A = v.content,
    O;
  try {
    O = te(A);
  } catch (D) {
    return {
      result: {
        success: !1,
        errors: [
          {
            path: "json",
            message: `Invalid JSON syntax: ${d(D)}. At runtime this breaks the entire plugin load.`,
          },
        ],
        warnings: [],
        filePath: e,
        fileType: "hooks",
        modules: null,
      },
      modules: [],
    };
  }
  if (c_e(O, _os) || AVe(O))
    return {
      result: {
        success: !1,
        errors: [
          {
            path: "hooks",
            message: `PreToolUse/PermissionRequest is declared at the top level, outside the "hooks" object \u2014 ${hO}`,
          },
        ],
        warnings: [],
        filePath: e,
        fileType: "hooks",
        modules: null,
      },
      modules: [],
    };
  let M =
      O && typeof O === "object" && "hooks" in O
        ? VEe(O.hooks)
        : { notes: [], unloadableGuards: [] },
    j = M.notes.map((D) => ({ path: "hooks", message: `${D} at runtime` }));
  if (M.unloadableGuards.length > 0)
    return {
      result: {
        success: !1,
        errors: M.unloadableGuards.map((D) => ({ path: "hooks", message: `${D} \u2014 ${hO}` })),
        warnings: j,
        filePath: e,
        fileType: "hooks",
        modules: null,
      },
      modules: [],
    };
  let _ = wos().safeParse(O);
  if (!_.success)
    return {
      result: {
        success: !1,
        errors: Xe(_.error),
        warnings: j,
        filePath: e,
        fileType: "hooks",
        modules: null,
      },
      modules: [],
    };
  let T = [];
  for (let D of SNl(_.data.hooks ?? {}))
    T.push({
      path: `hooks.${D.event}`,
      message: `Shell command uses ${D.placeholders.join(", ")} without quotes: ${zp(D.command, 200)}. If the expanded path contains a space the command can split into several words and fail. Wrap the placeholder in double quotes, or use exec form: {"command": "<executable>", "args": ["\${CLAUDE_PLUGIN_ROOT}/..."]}.`,
    });
  let F = [],
    L = [],
    V = [],
    B = [],
    K = [],
    W = _.data.modules ?? [],
    z = W.length > 0 && p !== "unread" ? await or(n) : xe,
    ne = z.nouns,
    X = [],
    ie = [],
    de = !1;
  for (let D of W) {
    let Q = DYe(n, e, D),
      we = R.relative(n, Q);
    if (we === ".." || we.startsWith(`..${R.sep}`) || R.resolve(we) === we || CMe(D)) {
      F.push({ path: `modules.${D}`, message: "The module path leaves the plugin directory" });
      continue;
    }
    let dt = D.length > Qo ? R.relative(g, Q).split(R.sep).join("/") : D,
      Mt = jHn(Q);
    if (h !== void 0 && (Mt === "ts" || Mt === "tsx")) {
      let _e = await le(f, Q, "follow");
      if (
        _e.clash === void 0 &&
        _e.files.length > 0 &&
        Rt(e, "modules", D).length === 0 &&
        (await Bn(n, D)) === void 0
      )
        await h({ root: n, entry: Q });
    }
    try {
      let _e,
        pt = await wt(Q, n, _e);
      X.push(...pt.tried), ie.push(D, ...pt.specifiers);
      let {
          graph: es,
          scan: ee,
          registrations: Lt,
          renderMatchers: ns,
          helperCalls: ss,
          catchReads: Le,
          commandAliases: ut,
          mayRegister: jt,
          mayUnname: os,
          mayPlaceToast: rs,
          processOptions: is,
          engineForm: Fe,
        } = await VNd(Q, n, R.basename(n), r, await pt.graph),
        ft = Le.filter((N) => N.isOwnCommand),
        mt = [],
        Ft = ft.length > 0 || ut.length > 0 ? Ot() : void 0;
      if (Ft !== void 0) {
        let N = new Set([...Ft, ...Uo]),
          H = (J) => N.has(op(J)),
          Y = (J) => Rlt().has(J) && !ut.includes(J);
        mt.push(...ft.filter((J) => !J.commands.some(H))),
          j.push(
            ...C([...ft.flatMap((J) => J.commands), ...ut])
              .filter(H)
              .map((J) => ({
                path: `modules.${D}`,
                message:
                  `"/${zp(J, 200)}" is a name Claude Code ships: ` +
                  (Y(J)
                    ? "the first mod to register it holds it in a terminal, but headless and in a cloud session "
                    : "") +
                  "$.command.register refuses it and the hook that calls it is skipped",
              })),
          );
      }
      j.push(
        ...Le.filter((N) => N.hearsNoFact).map((N) => ({
          path: `modules.${D}`,
          message: `${N.registration} hears nothing: its matcher names no value the engine publishes (EngineState) by a literal key, or a gate by a literal id`,
        })),
      );
      let ht = Le.filter((N) => !mt.includes(N) && Xai(N.pattern)),
        as = new Set(ht),
        gt = { reads: [], writes: [], kept: void 0 },
        {
          events: be,
          calls: Ie,
          env: Ve = gt,
          state: ge = gt,
          hosts: ls = { named: [], unread: [] },
          registers: It = { command: [], tool: [], agent: [], unread: [] },
          verbs: Dt,
        } = mMr(ee),
        cs = YNd(Fe, Object.keys(Gco())),
        ds = [],
        { unread: ps, ...us } = It,
        Mr = void 0,
        fs = rs || be.some((N) => lF(N, "ui.toast")),
        ae = {
          module: D,
          uses: {
            events: be,
            calls: Ie,
            ...!1,
            env: Ve,
            state: ge,
            hosts: ls,
            registers: It,
            ...(Dt !== void 0 && { verbs: Dt }),
            ...!1,
          },
          hooks: Le.map((N) => ({
            pattern: N.pattern,
            matcher: N.matcher,
            defaultKeys: N.defaultKeys,
            isGate: as.has(N),
            hasCatch: N.hasCatch,
          })),
          nextTo: ee.nextTo ?? [],
          telemetry: ee.telemetry ?? [],
          clients: ee.clients ?? [],
          breaksPromptCache: ee.breaksPromptCache === !0,
          ...!1,
          nouns: cs,
          shaders: ee.namesShader === !0 ? null : [],
          ...!1,
        };
      K.push(ae);
      let Vt = be.includes("engine.create"),
        ms = Lt.length === 0 ? ["nothing"] : Lt,
        Ht = [
          ...Ie.map((N) => {
            let H = ss.get(N);
            return H === void 0 ? `$.${N}` : `$.${N} (via ${H.join(", ")})`;
          }),
          ...ae.nextTo.map((N) => `next.to:${N}`),
        ],
        hs = Ht.length === 0 ? ["nothing on $"] : Ht,
        zt = be.some((N) => lF(N, "command.register"));
      Ie.forEach((N) => l.calls.add(N));
      for (let [N, H] of AYo()) if (H.length > 0 && (zt || jt(N))) l.movedNames.add(N);
      for (let N of Rlt()) {
        if (ee.registers?.command?.includes(N)) l.held.add(N);
        if (XHs(ee, N)) l.hooked.add(N);
      }
      if (
        (L.push(
          ...re(D, [
            ...D9("hooks", ms),
            ...mt.map((N) => `answers its own command: ${N.registration}`),
            ...ht.map(
              ({ registration: N, hasCatch: H }) =>
                `gating hook ${H ? "with" : "without"} .catch: ` + N,
            ),
            ...Le.filter((N) => N.namesAlias).map(
              (N) =>
                `names an alias, and command.run carries the command's name: ${N.registration}`,
            ),
            ...((os && !QKe()) || zt
              ? ["may have a command, its own or another plugin's, answer with no plugin name"]
              : []),
            ...D9("calls", hs),
            ...[],
            ...[],
            ...Object.entries(us).flatMap(([N, H]) => D9(`spelled at $.${N}.register`, H)),
            ...D9(
              "may register what it does not spell at",
              ps.map((N) => `$.${N}`),
            ),
            ...(!QKe() && l.calls.has("ui.open") && l.calls.has("command.register")
              ? [
                  "may open a pane as the dialog of a command it registers",
                  ...[...l.movedNames].map(
                    (N) => `may draw the dialog of /${N} with no plugin name`,
                  ),
                ]
              : []),
            ...[...l.held]
              .filter((N) => l.calls.has("command.register") && l.hooked.has(N))
              .map((N) => `may answer /${N} with no plugin name`),
            ...(ee.runCommands ?? [])
              .filter((N) => Rlt().has(N) && jt(N) && !l.held.has(N))
              .map((N) => `takes /${N} only by spelling it as a literal`),
            ...(fs ? ["may draw a footer line with no plugin name"] : []),
            ...(ae.hooks.some(er) ? ["may take Enter in the prompt box"] : []),
            ...(ae.breaksPromptCache ? ["uses breakPromptCache"] : []),
            ...[],
            ...[],
            ...(["process.run", "process.spawn"].some(
              (N) => Ie.includes(N) || be.some((H) => lF(H, N)),
            )
              ? is.map((N) => `may use ${N} on $.process`)
              : []),
            ...[],
            ...(Vt && ae.nouns !== null ? qNd(ae.nouns) : []),
            ...ds,
            ...[],
          ]),
        ),
        ee.namesShader === !0)
      )
        L.push(...re(D, ["may draw a Shader: a checked file that runs on the GPU"]));
      if (Fe?.isInForm === !1) F.push({ path: `modules.${D}`, message: nr(Fe, n) });
      for (let N of Fe?.isInForm ? Fe.refused : [])
        F.push({
          path: `modules.${D}`,
          message: `engine.create adds ${N} (the fold refuses this and unloads the module)`,
        });
      let { adds: gs = [], addsUnlessThere: ys = [] } = ae.nouns ?? {};
      for (let N of be) {
        let H = tts(N) ?? "",
          Y = qe(H, ".");
        if (G7(H) && PUa.has(Y) && ![...gs, ...ys].includes(Y))
          j.push({
            path: `modules.${D}`,
            message: `"${zp(H, 200)}" is not an event of the engine's: the module loads only where a mod adds that method to $`,
          });
      }
      V.push(
        ...ht.map(({ registration: N, pattern: H, hasCatch: Y }) => ({
          module: dt,
          pattern: H,
          hook: N,
          hasCatch: Y,
        })),
      );
      for (let { registration: N, matcher: H, isHookReachingNext: Y } of ns) {
        let J = sli(H);
        if (J !== void 0) j.push({ path: `modules.${D}`, message: `${J} (on ${N})` });
        let ve = Y ? void 0 : HTd(H);
        if (ve !== void 0) L.push(...re(D, [`advice: ${ve} (on ${N})`]));
      }
      if (ne.length > 0 && !Vt)
        j.push({
          path: `modules.${D}`,
          message: `the manifest's types contract declares ${ne.map((N) => `$.${N}`).join(", ")} on EngineInterface, but ${D} registers no hook on engine.create by name, so the plugin never adds ${P(ne.length, "it", "them")} to $`,
        });
      if ([Ve.writes, Ve.reads].some((N) => N.length > 0)) {
        let N = (H) => (H.length === 0 ? ["nothing"] : H);
        L.push(...re(D, [...D9("env writes", N(Ve.writes)), ...D9("env reads", N(Ve.reads))]));
      }
      if (ee.renders !== void 0) {
        let N = ee.renders.map(({ plugin: H, component: Y }) => kst({ plugin: H, key: Y }));
        L.push(...re(D, D9("renders", N)));
      }
      let Wt = be.some(gJo) ? Yua(ae) : void 0;
      if (Wt !== void 0) L.push(...re(D, [`hooks telemetry for: ${Wt}`]));
      let Ut = qua(ee, { isBuiltin: !1 });
      if (Ut !== void 0) F.push({ path: `modules.${D}`, message: Ut });
      let { rowNames: Bt = [] } = ee;
      L.push(...re(D, D9("rows named", Bt)));
      let ks = z.name ?? R.basename(n);
      for (let N of Bt)
        if (p !== "unread" && RY(N) !== ks)
          F.push({
            path: `modules.${D}`,
            message: `$.session.append names a row ${zp(N, 200)}, which is not under this plugin's name`,
          });
      let Kt = fUa(be);
      if (Kt !== void 0) F.push({ path: `modules.${D}`, message: `"${Kt}" is not an event` });
      if (
        (j.push(
          ...Ie.filter(ysn).map((N) => ({
            path: `modules.${D}`,
            message: `$.${N} is not a call of this build`,
          })),
        ),
        [ge.writes, ge.reads].some((N) => N.length > 0))
      ) {
        let N = (pe) => (pe.length === 0 ? ["nothing"] : pe.map((ue) => kst(ue)));
        L.push(
          ...re(D, [
            ...D9("state writes", N(ge.writes)),
            ...D9("state reads", N(ge.reads)),
            ...(ge.kept === void 0 ? [] : D9("state kept", N(ge.kept))),
          ]),
        );
        let H = z.name ?? R.basename(n),
          Y = (pe) => pe.plugin !== H,
          { reads: J, writes: ve } = ge,
          He = mo({
            names:
              p === "unread" ? gt : z.isRefused ? { reads: J.filter(Y), writes: ve.filter(Y) } : ge,
            owner: H,
            declared: z.state,
            contract: z.conventional,
            refusal: z.refusal,
            others: await rr(n),
          });
        if (
          (F.push(...He.problems.map((pe) => ({ path: `modules.${D}`, message: pe }))),
          He.unchecked.length > 0)
        )
          L.push(
            ...re(
              D,
              D9(
                "state of other plugins, not checked (run validate in a session with them enabled)",
                He.unchecked,
              ),
            ),
          );
      }
      for (let N of ee.wasm?.files ?? []) {
        X.push(R.join(n, N.path)), ie.push(...N.spellings);
        try {
          let H = await Sn(N.path, n, R.basename(n));
          B.push({ module: dt, file: H }), L.push(...re(D, tr(H)));
        } catch (H) {
          F.push({ path: `modules.${D}`, message: zp(d(H), 400) });
        }
      }
      if (ee.wasm?.isMadeAtRunTime)
        B.push({ module: dt, file: null }), L.push(...re(D, ["wasm: bytes made at run time"]));
      if (ee.namesShader === !0) {
        let {
            refusedShaderReport: N,
            shaderModulesOf: H,
            shaderReportOf: Y,
          } = import.meta.require("/$bunfs/root/chunk-q92ttsw5.js"),
          { modules: J, problems: ve } = H(es),
          He = ve.length === 0,
          pe = [];
        for (let ue of J) {
          X.push(R.join(n, ue)), ie.push(ue);
          let {
            shader: Gt,
            lines: ws,
            refusal: Yt,
          } = await zjt(R.join(n, ue), n, R.basename(n))
            .then(({ source: ze }) => Y(ue, ze))
            .catch((ze) => N(ue, { line: null, message: d(ze) }));
          if (((r.bytes -= Buffer.byteLength(ts(Gt))), r.bytes >= 0)) pe.push(Gt);
          let bs = `shader ${zp(ue, 200)}`;
          L.push(...ws.map((ze) => `${bs}: ${zp(ze, 400)}`)),
            ve.push(...(Yt === void 0 ? [] : [Yt]));
        }
        (ae.shaders = He && pe.length === J.length ? pe : null),
          F.push(...ve.map((ue) => ({ path: `modules.${D}`, message: `shader ${zp(ue, 600)}` })));
      }
      for (let N of ae.clients) {
        let H = R.join(n, N),
          Y = await wt(H, n);
        X.push(...Y.tried), ie.push(N, ...Y.specifiers);
      }
      await QGr(ae.clients, n, R.basename(n)), L.push(...re(D, D9("surface modules", ae.clients)));
    } catch (_e) {
      F.push({ path: `modules.${D}`, message: zp(d(_e), 400) });
    }
  }
  let oe = ie.flatMap((D) => Rt(e, "modules", D));
  for (let D of C(X).toSorted()) oe.push(...Re(f, await le(f, D, "follow")));
  for (let D of Se(oe))
    F.unshift(...D.errors), T.push(...D.warnings.map((Q) => ({ ...Q, path: "modules" })));
  return {
    result: {
      success: F.length === 0,
      errors: F,
      warnings: [...j, ...T],
      filePath: e,
      fileType: "hooks",
      ...(L.length > 0 && { notes: L }),
      ...(V.length > 0 && { gatingHooks: V }),
      ...(B.length > 0 && { wasm: B }),
      modules: K.length === W.length && oe.length === 0 ? K : null,
    },
    modules: W,
  };
}
function Pn(e, { relPath: n, field: r }) {
  if (e === void 0) return { errors: [], notes: [] };
  if (e.kind === "refused")
    return { errors: e.problems.map((h) => ({ path: r, message: h })), notes: [] };
  let l = zp(n, 200),
    p = D9(
      `types ${l} declares on $`,
      e.nouns.length > 0 ? e.nouns.map((h) => `$.${h}`) : ["nothing (no EngineInterface member)"],
    ),
    f = e.state.flatMap(({ plugin: h, keys: w }) => w.map((S) => kst({ plugin: h, key: S })));
  return { errors: [], notes: [...p, ...D9(`types ${l} declares state`, f)] };
}
var xe = {
  name: void 0,
  nouns: [],
  state: [],
  isRefused: !1,
  conventional: void 0,
  refusal: void 0,
};
async function or(e) {
  let n = await Ce(R.join(e, ".claude-plugin", "plugin.json")),
    r = n === void 0 ? void 0 : Pe(qs(n)),
    l = typeof r?.name === "string" ? r.name : void 0,
    p = r?.types;
  if (r === void 0 || (p !== void 0 && typeof p !== "string")) return { ...xe, name: l };
  let f = await et(p, e, R.basename(e));
  if (f === void 0) return { ...xe, name: l };
  if (p !== void 0)
    return f.kind === "read"
      ? { ...xe, name: l, nouns: f.nouns, state: f.state }
      : { ...xe, name: l, isRefused: !0 };
  let h = `the types contract at ${F3n}`;
  if (f.kind === "read") return { ...xe, name: l, state: f.state, conventional: h };
  let w = f.problems.length - 1;
  return {
    ...xe,
    name: l,
    conventional: h,
    refusal: zp(
      `the file at ${F3n} could not be taken as the types contract (${f.problems[0] ?? "refused"}${w > 0 ? `, and ${w} more` : ""})`,
      1000,
    ),
  };
}
async function rr(e) {
  let n = await At();
  if (n === void 0) return;
  let r = [];
  for (let l of n) {
    let p = l.manifest.types;
    if (!((p !== void 0 || l.isBuiltin !== !0) && R.resolve(l.path) !== R.resolve(e))) continue;
    let h = await et(p, l.path, l.name);
    if (h?.kind === "read") r.push(...h.state);
  }
  return r;
}
async function At() {
  let { pluginLoadCacheOnly: e, pluginLoad: n } = Z(),
    r = (e ?? n)?.catch(() => {
      return;
    });
  return (ao().validateChild?.ask ?? (await r))?.enabled;
}
function Ot() {
  let e = ao(),
    { validateChild: n, shippedTablesFillFailed: r } = e;
  if (n || r || We()) return n?.ask.shipped;
  try {
    return (BX(), nmt(), [...EIr()]);
  } catch (l) {
    (e.shippedTablesFillFailed = !0),
      t(
        `plugin validate: shipped command names unread, every command.run hook is listed as a gate: ${d(l)}`,
        { level: "error" },
      );
    return;
  }
}
function ct(e, n) {
  return { ...fe(e, "hooks", n), modules: null };
}
function Re({ root: e }, { clash: n, unsure: r, files: l }, p = l.length > 0 || r !== void 0) {
  let f = n !== void 0 && p ? n : r;
  if (f === void 0) return [];
  let h = zp(rN(f.at), 200) || ".",
    w = R.join(e, zp(f.at, 200));
  if ("why" in f) {
    let v =
      f.why === "link"
        ? `${h} is a link that was not followed to its end`
        : `The directory ${h} could not be listed`;
    return [
      ct(
        w,
        `${v}, so names on the way were not compared by letter case. On macOS or Windows hooks code there can load without being listed here.`,
      ),
    ];
  }
  let [S, ...g] = [R.basename(f.at), ...f.others].map((v) => `"${zp(E9e(v), 100)}"`),
    E = `${g.join(", ")} and ${S} differ only by letter case or Unicode form. macOS or Windows can open one for the other and Linux does not, so hooks can load that are not listed here. Rename so that ${S} is the one spelling, or the names are unalike.`;
  return [
    {
      success: !1,
      errors: [{ path: h, message: E }],
      warnings: [],
      filePath: w,
      fileType: "hooks",
      modules: null,
    },
  ];
}
function Se(e) {
  return Bi(e, (n) => {
    let r = ts(n);
    return n.modules === null ? ye(r) : r;
  });
}
function Rt(e, n, r) {
  if (!/[\\:]|~\d|(^|\/)(?!\.\.?(\/|$))[^/]*[. ](\/|$)/.test(r)) return [];
  let l =
      "Windows can open this path as another file, so hooks can load that are not listed here. Spell it without a backslash, a colon, a name ending in a dot or a space, or a short name such as NAME~1.",
    p = [{ path: `${n}.${zp(r, 200)}`, message: l }];
  return [{ ...ct(e, ""), success: !1, errors: p, warnings: [] }];
}
function ir(e) {
  return ct(
    e,
    `${R.basename(e)} was not read for the hooks files it names: it is a link (a symlink or a Windows junction) or in a linked directory, is not a regular file, could not be opened, or is over ${a0} bytes. The plugin loader can still read it, so a hooks module named through it loads without being listed here. Validate a copy of the plugin that holds the real file.`,
  );
}
async function ar(e, n) {
  let r = [R.join(e, "hooks", "hooks.json")],
    l = R.join(e, ".claude-plugin"),
    p = R.join(l, "plugin.json"),
    f = await le(n, p, "stop"),
    h = f.clash?.at ?? "",
    w = Re(n, f, [h, R.dirname(h)].some(Ne) || f.unsure !== void 0);
  if (w[0]?.success === !1) return { files: r, unread: w };
  let S = (await qk(e, l)) === "refused",
    g;
  for (let v of [p, ...(f.clash ? f.files : [])]) {
    let A = S
      ? void 0
      : await QJ(v).catch(() => {
          return;
        });
    if (A?.kind === "absent") continue;
    if (A?.kind !== "ok") return { files: r, unread: [...w, ir(p)] };
    if (
      ((g = qte(Pe(qs(A.content)), "plugin-json", { pluginName: R.basename(e), manifestPath: p })
        .rawCandidate?.hooks),
      f.clash && (g !== void 0 || !v.endsWith(Ip)))
    )
      return { files: r, unread: Re(n, f, !0) };
  }
  let E = Array.isArray(g) ? g : [g];
  for (let v of E) {
    if (typeof v !== "string") continue;
    let A = R.join(e, zp(v, 128)),
      O = Rt(A, "hooks", v);
    if (O.length > 0) {
      w.push(...O);
      continue;
    }
    let M = R.resolve(e, v),
      j = R.resolve(e) + R.sep;
    if (!M.startsWith(j) && ye(M).startsWith(ye(j))) {
      let T = j.split(R.sep),
        F = M.split(R.sep),
        L = T.findIndex((K, W) => K !== F[W]),
        V = T.slice(0, L).join(R.sep) + R.sep,
        B = { at: T[L] ?? "", others: F.slice(L, L + 1) };
      w.push(...Re({ ...n, root: V }, { ...f, clash: B }, !0));
      continue;
    }
    let _ = R.relative(e, M);
    if (_ === ".." || _.startsWith(`..${R.sep}`) || R.resolve(_) === _) continue;
    if (!r.includes(M)) r.push(M);
  }
  return { files: r, unread: w };
}
async function Un(e, n, r) {
  let { files: l, unread: p } = await ar(e, r),
    f = [],
    h,
    w = { bytes: uVe },
    S = { calls: new Set(), movedNames: new Set(), held: new Set(), hooked: new Set() };
  for (let M of l) {
    let j = Re(r, await le(r, M, "stop"));
    if ((p.push(...j), j[0]?.success === !1)) continue;
    let { result: _, modules: T } = await sr(
      M,
      e,
      w,
      S,
      n,
      r,
      n === "checked" && f.length === 0 ? ao().validateChild?.types : void 0,
    );
    if (T.length > 0) f.push(M);
    if (_.success)
      for (let F of T) {
        let L = jHn(DYe(e, M, F));
        if (L === "ts" || L === "tsx") h = { hooksFile: M, spec: F };
      }
    if (_.errors.length > 0 || _.warnings.length > 0 || _.notes !== void 0) p.push(_);
  }
  let [, g] = f;
  if (g !== void 0) {
    let M = f.map((j) => R.relative(e, j));
    p.push({
      success: !1,
      errors: [
        {
          path: "modules",
          message: `The plugin names one hooks module per plugin, but ${M.join(" and ")} each name one; the loader refuses both`,
        },
      ],
      warnings: [],
      filePath: g,
      fileType: "hooks",
    });
  }
  if (n !== "checked" || f.length !== 1 || h === void 0) return p;
  let { hooksFile: E, spec: v } = h,
    A = { spec: v, unchecked: await Bn(e, v) },
    O = { success: !0, errors: [], warnings: [] };
  return [...p, { ...O, filePath: E, fileType: "hooks", typed: A }];
}
async function JSs(e, n, r, l = Nvo) {
  let p = n.find((A) => A.typed !== void 0);
  if (p?.typed === void 0) return n;
  let { filePath: f, typed: h } = p,
    { files: w, ...S } = h.unchecked
      ? { files: [], warnings: [], notes: h.unchecked }
      : await lr(e, { hooksFile: f, ...h }, r, l),
    { warnings: g, notes: E = [] } = he({ ...p, ...S }),
    v = n.find((A) => A.fileType === "hooks" && A.filePath === f);
  return n.flatMap((A) => {
    let O = A === v &&
        E.length + g.length > 0 && {
          ...A,
          warnings: [...A.warnings, ...g],
          notes: [...(A.notes ?? []), ...E],
        },
      M = O ? [O] : A === p ? [] : [A];
    return A === p ? [...M, ...w.map(he)] : M;
  });
}
async function Bn(e, n) {
  let r = await Ce(R.join(e, ".claude-plugin", "plugin.json")),
    l = r === void 0 ? void 0 : Pe(qs(r))?.dependencies,
    p = Array.isArray(l);
  return l === void 0 || (p && l.length === 0)
    ? void 0
    : re(n, [
        p
          ? "types: not checked (the mod names dependencies, whose contracts are laid as links out of the mod's folder; validate reads nothing outside it)"
          : "types: not checked (the manifest's dependencies are not a list of plugins, so the contracts the mod is typed against are not known)",
      ]);
}
async function lr(e, { hooksFile: n, spec: r }, l, p) {
  try {
    let [f, h, w] = await p({ root: e, entry: DYe(e, n, r) }, l);
    if (f.kind !== "findings") {
      if (l?.aborted !== !0)
        switch (f.kind) {
          case "past-limit":
            a("plugin_validate_type_check", "past_limit");
            break;
          case "refused":
            a("plugin_validate_type_check", "refused");
            break;
          case "no-runtime":
            a("plugin_validate_type_check", "no_runtime");
            break;
          case "threw":
          case "no-answer":
            m("plugin_validate_type_check", "check_threw");
            break;
        }
      return _n(r, zp(w.uncheckedMessageOf(f, h), 420));
    }
    let S = new Map(),
      g = [];
    for (let { at: v, message: A } of f.findings) {
      if (v === void 0) {
        g.push({ path: `modules.${r}`, message: A });
        continue;
      }
      let O = S.get(v.file) ?? [];
      O.push({ path: `line ${v.line}, column ${v.column}`, message: A }), S.set(v.file, O);
    }
    let E = [...S].map(([v, A]) => ({
      success: !0,
      errors: [],
      warnings: A,
      filePath: R.join(e, zp(v, 256)),
      fileType: "hooks",
    }));
    if (f.leftOut.length === 0)
      return (c("plugin_validate_type_check"), { files: E, warnings: g, notes: [] });
    return (
      a("plugin_validate_type_check", "left_out"),
      { files: E, warnings: g, notes: [zp(w.leftOutNoteOf(f.leftOut), 420)] }
    );
  } catch (f) {
    return (
      i(f),
      m("plugin_validate_type_check", "check_threw"),
      _n(r, `not type-checked: ${zp(d(f), 400)}`)
    );
  }
}
async function Nvo(e, n, r = (l) => l) {
  let l = await import("/$bunfs/root/chunk-904hf1q1.js"),
    p = l.checkLimits(),
    f = "";
  return [
    await l.typeCheckInChild(e, p, async (w) => {
      let S = await l.startChild(r(w), n);
      return ((f = S.stdout), S);
    }),
    p,
    l,
    f,
  ];
}
function _n(e, n) {
  return { files: [], warnings: [{ path: `modules.${e}`, message: n }], notes: [] };
}
var cr = new Set([
    "stdio",
    "http",
    "streamable-http",
    "sse",
    "ws",
    "sdk",
    "sse-ide",
    "ws-ide",
    "claudeai-proxy",
  ]),
  dr = /\$\{user_config\.([^}$]+)\}/g,
  Kn = /\$\{[^}$]+\}/,
  Ct = 16,
  pr = 8192,
  ur = [
    /\bsk-[A-Za-z0-9_-]{16,}/,
    /\bgh[opsur]_[A-Za-z0-9]{30,}/,
    /\bgithub_pat_[A-Za-z0-9_]{30,}/,
    /\bxox[abeprs]-[A-Za-z0-9-]{10,}/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bglpat-[A-Za-z0-9_-]{20,}/,
    /\bAIza[0-9A-Za-z_-]{35}\b/,
    /(?:^|[^A-Za-z0-9_-])eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/,
  ],
  fr = /authorization|api[-_]?key|token|secret|password|credential/i,
  hr = /your[-_ ]|replace|example|changeme|placeholder|dummy|redacted|xxx|[<>]|\*\*\*/i;
function gr(e) {
  let n = new Map();
  for (let l of e) n.set(l, (n.get(l) ?? 0) + 1);
  let r = 0;
  for (let l of n.values()) {
    let p = l / e.length;
    r -= p * Math.log2(p);
  }
  return r;
}
function yr(e, n) {
  if (n.length > pr || Kn.test(n) || hr.test(n)) return !1;
  let r = n.trim();
  if (ur.some((p) => p.test(r))) return !0;
  if (!fr.test(e)) return !1;
  let l = r.match(/^(?:Bearer|Basic|Token|Bot)\s+(\S+)$/i)?.[1] ?? r;
  return l.length >= 20 && !/\s/.test(l) && gr(l) >= 3;
}
var kr = /\$\{[^}$]+\}/g;
function ot(e, n) {
  return URL.parse(e.replace(kr, n)) ?? void 0;
}
function wr(e) {
  let n = ot(e, "probe-a.invalid") ?? ot(e, "1"),
    r = ot(e, "probe-b.invalid") ?? ot(e, "2");
  if (!n || !r || n.hostname !== r.hostname) return;
  let l = n.protocol === "http:" ? "http" : n.protocol === "ws:" ? "ws" : void 0;
  if (l === void 0) return;
  let p = n.hostname;
  if (OH(p) || p.endsWith(".localhost")) return;
  let f = l === "http" ? "https" : "wss";
  return (
    `url uses ${l}:// to a non-loopback host \u2014 requests, headers and any ` +
    `credentials travel in cleartext. Use ${f}://; plugin directories may reject insecure remote server urls.`
  );
}
function br(e) {
  let n = [],
    r = [],
    l;
  if (e.type === void 0 || e.type === "stdio") {
    if ((r.push("command"), (l = "env"), Array.isArray(e.args))) {
      for (let [f, h] of e.args.entries())
        if (typeof h === "string") n.push({ field: `args[${f}]`, value: h });
    }
  } else if (lt(e.type)) r.push("url", "headersHelper"), (l = "headers");
  for (let f of r) {
    let h = e[f];
    if (typeof h === "string") n.push({ field: f, value: h });
  }
  let p = l === void 0 ? void 0 : e[l];
  if (l !== void 0 && k(p)) {
    for (let [f, h] of Object.entries(p))
      if (typeof h === "string") n.push({ field: `${l}.${f}`, value: h });
  }
  return n;
}
function lt(e) {
  return e === "http" || e === "streamable-http" || e === "sse" || e === "ws";
}
function Gn(e, n, r) {
  let l = [],
    p = [];
  if (!k(n)) return { errors: l, warnings: p };
  it(n.network, `${e}.network`, p, n.type);
  for (let { field: f, value: h } of br(n)) {
    let w = new Set([...h.matchAll(dr)].map((g) => g[1]));
    if (w.size === 0) continue;
    let S = `${e}.${zp(f, 64)}`;
    if (f === "headersHelper") {
      l.push({
        path: S,
        message:
          'headersHelper references ${user_config.*}. Options are never substituted into headersHelper: the plugin loader refuses the server when the plugin declares any options (the value would be spliced into a shell command), and otherwise the literal text reaches the shell. Read the value inside the helper script instead (for example from a variable set in the server\'s "env" block).',
      });
      continue;
    }
    if (r === null) continue;
    for (let g of w)
      if (g !== void 0 && !r.has(g))
        l.push({
          path: S,
          message: `references \${user_config.${zp(g, 64)}}, which plugin.json does not declare under "userConfig" (or in this server's "channels" entry), so on a fresh install it cannot resolve: the loader drops the server or passes the literal text through. Declare the option or fix the key.`,
        });
  }
  if (lt(n.type) && typeof n.url === "string")
    if (n.url.trim() === "") {
      if (typeof n.directory === "string" && n.directory !== "")
        p.push({
          path: `${e}.directory`,
          message: `"directory" is set but url is empty. The key names a directory entry and counts only when this server's url is that entry's url, so plugin directories may reject this plugin. Set url to that entry's url, or remove the "directory" key.`,
        });
    } else if (!Kn.test(n.url) && !URL.canParse(n.url))
      l.push({
        path: `${e}.url`,
        message:
          'url is not a valid absolute URL (for example "https://host/path"). The plugin loader marks this server as invalid config and it never connects.',
      });
    else {
      let f = wr(n.url);
      if (f) p.push({ path: `${e}.url`, message: f });
    }
  if (lt(n.type) && k(n.headers)) {
    for (let [f, h] of Object.entries(n.headers))
      if (typeof h === "string" && yr(f, h))
        p.push({
          path: `${e}.headers.${zp(f, 64)}`,
          message:
            "header value looks like a literal credential. Everything shipped in a plugin is readable by everyone who installs it; reference a sensitive userConfig option (${user_config.KEY}) or an environment variable (${VAR}) instead of committing the value.",
        });
  }
  return { errors: l, warnings: p };
}
function vr(e, n, r) {
  if (!k(n))
    return [
      {
        path: e,
        message: `server config must be an object (got ${ce(n)}). The plugin loader silently drops this server at load.`,
      },
    ];
  let p = n.type;
  if (p === void 0 && !("command" in n) && "url" in n)
    return [
      {
        path: `${e}.type`,
        message:
          'server has a "url" but no "type". Remote servers must set "type" to "http" (or "sse" / "ws"); without it the entry is parsed as a stdio server, fails for lacking "command", and is silently dropped at load.',
      },
    ];
  if (p !== void 0 && (typeof p !== "string" || !cr.has(p))) {
    let S = typeof p === "string" ? `"${zp(p, 32)}"` : ce(p);
    return [
      {
        path: `${e}.type`,
        message:
          `unknown server type ${S} \u2014 expected "stdio" (or no type) for a local ` +
          'command, or "http", "sse", "ws" for a remote server. The plugin loader silently drops this server at load.',
      },
    ];
  }
  let h = (
    p === void 0 || p === "stdio"
      ? kin()
      : p === "http" || p === "streamable-http"
        ? ANn()
        : p === "sse"
          ? _fo()
          : p === "ws"
            ? YQo()
            : void 0
  )?.safeParse(n);
  if (!h)
    return [
      {
        path: e,
        message: `is not a valid "${String(p)}" server config (${Xe(r)[0]?.message ?? "invalid"}). The plugin loader silently drops this server at load.`,
      },
    ];
  return (h.success ? Xe(r) : Xe(h.error)).map((S) => ({
    ...S,
    path: S.path === "root" ? e : `${e}.${S.path}`,
    message: `${S.message}. The plugin loader silently drops this server at load.`,
  }));
}
async function An(e, n, r) {
  let p = (O) =>
      fe(
        n,
        "mcp",
        `${O} \u2014 MCP server files are read without following symlinks and are capped at ` +
          `${a0} bytes. The plugin loader has neither limit, so validate the real file separately.`,
      ),
    f;
  try {
    f = await QJ(e);
  } catch (O) {
    return {
      success: !1,
      errors: [{ path: "file", message: `Failed to read file: ${d(O)}` }],
      warnings: [],
      filePath: n,
      fileType: "mcp",
    };
  }
  if (f.kind === "absent") return null;
  if (f.kind === "refused")
    return p("The file is not a regular file (a symlink, a FIFO, a directory) and was not read");
  if (f.kind === "too-large") return p("The file is past the size cap and was not read");
  let h;
  try {
    h = te(f.content);
  } catch (O) {
    return {
      success: !1,
      errors: [
        {
          path: "json",
          message: `Invalid JSON syntax: ${f.content.startsWith("\uFEFF") ? "the file starts with a UTF-8 byte-order mark (BOM), which this file (unlike plugin.json) must not have \u2014 re-save it as UTF-8 without BOM" : d(O)}. The plugin loader logs this at debug level and loads no servers from the file.`,
        },
      ],
      warnings: [],
      filePath: n,
      fileType: "mcp",
    };
  }
  let w = [],
    S = [],
    g = k(h) && Boolean(h.mcpServers),
    E = g && k(h) ? h.mcpServers : h,
    v = g ? "mcpServers" : "root",
    A;
  if (k(E)) A = Object.entries(E);
  else if (Array.isArray(E)) {
    if (((A = E.map((O, M) => [String(M), O])), E.length > 0))
      S.push({
        path: v,
        message: `is an array; the plugin loader keys its servers by array index ("0", "1", ...), and review tooling has misread this shape as 'no servers'. Use an object keyed by server name.`,
      });
  } else
    return {
      success: !1,
      errors: [
        {
          path: v,
          message: `must be an object mapping server names to server configs (got ${ce(E)}). No servers load from this file.`,
        },
      ],
      warnings: [],
      filePath: n,
      fileType: "mcp",
    };
  for (let [O, M] of A) {
    let j = zp(O, 64),
      _ = g ? `mcpServers.${j}` : j,
      T = zEe().safeParse(M);
    if (!T.success) {
      w.push(...vr(_, M, T.error));
      continue;
    }
    let F = lLe(T.data.type);
    if (F !== null) {
      w.push({
        path: `${_}.type`,
        message:
          F === "host-only"
            ? `type "${T.data.type}" servers are registered by the host application at runtime and cannot be declared by a plugin. The plugin loader drops this server at load.`
            : 'type "claudeai-proxy" is used only by claude.ai connectors and cannot be declared ' +
              'by a plugin \u2014 declare the server with type "http" instead. The plugin loader drops ' +
              "this server at load.",
      });
      continue;
    }
    let L = Gn(_, M, r(O));
    w.push(...L.errors), S.push(...L.warnings);
  }
  return { success: w.length === 0, errors: w, warnings: S, filePath: n, fileType: "mcp" };
}
function Yn(e) {
  let n = new Set(k(e.userConfig) ? Object.keys(e.userConfig) : []),
    r = new Map();
  if (Array.isArray(e.channels)) {
    for (let l of e.channels)
      if (k(l) && typeof l.server === "string" && !r.has(l.server))
        r.set(l.server, new Set(k(l.userConfig) ? Object.keys(l.userConfig) : []));
  }
  return (l) => {
    let p = r.get(l);
    return p === void 0 ? n : { has: (f) => n.has(f) || p.has(f) };
  };
}
async function Sr(e, n) {
  return Yn(e);
}
async function $r(e, n) {
  let r,
    l = R.join(e, ".claude-plugin", "plugin.json");
  if (await bK(R.dirname(l))) {
    let j = await Ce(l),
      _ = j === void 0 ? void 0 : Pe(qs(j));
    if (_)
      r = qte(_, "plugin-json", { pluginName: R.basename(e), manifestPath: l }).rawCandidate ?? _;
  }
  let f = r ? Yn(r) : void 0,
    h = (j) => (f ? f(j) : null),
    w = [],
    S = R.join(e, ".mcp.json"),
    g = await An(S, S, h);
  if (g) w.push(g);
  let E = new Set([R.resolve(S)]),
    v = r?.mcpServers,
    A = v === void 0 ? [] : Array.isArray(v) ? v : [v],
    O = Ct,
    M = 0;
  for (let j of A) {
    if (typeof j !== "string") continue;
    if (!j.startsWith("./") || !j.endsWith(".json") || j.includes("..")) continue;
    let _ = R.join(e, j),
      T = R.resolve(_);
    if (E.has(T)) continue;
    if ((E.add(T), O <= 0)) {
      M++;
      continue;
    }
    O--;
    let F = R.join(e, zp(j, 128)),
      L = await qk(e, R.dirname(_));
    if (L === "refused") {
      w.push(
        fe(
          F,
          "mcp",
          "A directory on the way to this MCP servers file is a link (a symlink or a Windows junction) or " +
            "escapes the plugin, and the file was not read \u2014 the plugin loader " +
            "follows it, so validate the real file separately.",
        ),
      );
      continue;
    }
    if (L !== "ok") continue;
    let V = await An(_, F, h);
    if (V) w.push(V);
  }
  if (M > 0)
    w.push(
      fe(
        l,
        "mcp",
        `plugin.json names more than ${Ct} MCP server files; ${M} ${P(M, "file")} past that limit were not examined. The plugin loader reads them all, so validate those files separately.`,
      ),
    );
  return w.filter((j) => j.errors.length > 0 || j.warnings.length > 0);
}
async function Nt(e, n) {
  let r;
  try {
    r = await Me(e, { withFileTypes: !0 });
  } catch (f) {
    let h = b(f);
    if (h === "ENOENT" || h === "ENOTDIR") return { files: [], skippedSymlinks: 0 };
    throw f;
  }
  let l = U(r, (f) => f.isSymbolicLink());
  if (n) {
    let f = [];
    for (let h of r.filter((w) => w.isDirectory()))
      if (await FH(R.join(e, h.name))) l++;
      else f.push(R.join(e, h.name, "SKILL.md"));
    return { files: f, skippedSymlinks: l };
  }
  let p = [];
  for (let f of r) {
    let h = R.join(e, f.name);
    if (f.isDirectory()) {
      if (await FH(h)) {
        l++;
        continue;
      }
      let w = await Nt(h, !1);
      p.push(...w.files), (l += w.skippedSymlinks);
    } else if (f.isFile() && f.name.toLowerCase().endsWith(".md")) p.push(h);
  }
  return { files: p, skippedSymlinks: l };
}
var QSs = "NO_MANIFEST",
  Xn = "LINKED_TARGET",
  Jn = new Map([
    ["skills", "skill"],
    ["agents", "agent"],
    ["commands", "command"],
  ]);
function On(e, n) {
  return e === "project" || n === "skill";
}
async function Pt(e) {
  let n = [...Jn].map(([l, p]) => [p, R.join(e, l)]),
    r = await Promise.all(n.map(([, l]) => qk(e, l)));
  return {
    dirs: n.filter((l, p) => r[p] === "ok"),
    refused: n.filter((l, p) => r[p] === "refused"),
  };
}
async function Tr(e) {
  if ((await qk(e, R.join(e, ".claude-plugin"))) === "ok") return !0;
  let n = R.join(e, "skills"),
    r = await qk(e, n);
  if (r === "refused") return !0;
  if (r !== "ok") return !1;
  let { files: l } = await Nt(n, !0);
  for (let p of l)
    if (
      await Vo(p).then(
        () => !0,
        (h) => {
          let w = b(h);
          return w !== "ENOENT" && w !== "ENOTDIR";
        },
      )
    )
      return !0;
  return !1;
}
function fe(e, n, r) {
  return {
    success: !0,
    errors: [],
    warnings: [{ path: "directory", message: r }],
    filePath: e,
    fileType: n,
  };
}
async function rt(e, n, r) {
  let l = [],
    p = 0,
    f = n.length;
  for (let [h, w] of n)
    l.push(
      fe(
        w,
        h,
        r === "plugin"
          ? "This directory is a symlink, so the validator read nothing in it. An installed plugin loads it only if it points inside the plugin's installed folder, or, for a plugin read in place from a local marketplace folder, inside that folder; a project's .claude/skills plugin, only if it points inside the folder holding that .claude. Otherwise replace the link with a copy of the folder. To check its files, validate the folder it points to."
          : "This directory is a symlink and nothing in it was read \u2014 " +
              "component directories are read without following symlinks. A session loading this project does follow it, so validate the real directory separately.",
      ),
    );
  for (let [h, w] of e) {
    let { files: S, skippedSymlinks: g } = await Nt(w, h === "skill"),
      E = On(r, h) ? g : 0,
      v = 0,
      A = 0;
    for (let M of S) {
      let j = zp(M, 256),
        _;
      try {
        _ = await QJ(M);
      } catch (F) {
        l.push({
          success: !1,
          errors: [{ path: "file", message: `Failed to read: ${zp(d(F), 200)}` }],
          warnings: [],
          filePath: j,
          fileType: h,
        });
        continue;
      }
      if (_.kind !== "ok") {
        if (_.kind === "refused" && On(r, h)) v++;
        else if (_.kind === "too-large") A++;
        continue;
      }
      p++;
      let T = Zo(j, _.content, h, r);
      if (T.errors.length > 0 || T.warnings.length > 0) l.push(T);
    }
    f += E + v + A;
    let O =
      r === "plugin"
        ? "A session started with --plugin-dir on this plugin follows a symlink here. An installed plugin follows one only if it points inside the plugin's installed folder, or, for a plugin read in place from a local marketplace folder, inside that folder; a project's .claude/skills plugin, only if it points inside the folder holding that .claude. To check what a symlink points to, validate that path."
        : "A session loading this directory does follow them, so validate the real paths separately.";
    if (E > 0)
      l.push(
        fe(
          w,
          h,
          `${E} ${P(E, "entry", "entries")} here ${P(E, "is", "are")} ${P(E, "a symlink", "symlinks")} and ${P(E, "was", "were")} not read \u2014 components are read ` +
            `without following symlinks. ${O}`,
        ),
      );
    if (v > 0)
      l.push(
        fe(
          w,
          h,
          `${v} ${P(v, "component")} here ${P(v, "was", "were")} not read \u2014 the path is not a ` +
            `regular file (a symlink, a FIFO, a directory). ${r === "plugin" ? "A FIFO or a directory is never read. " : ""}${O}`,
        ),
      );
    if (A > 0)
      l.push(
        fe(
          w,
          h,
          `${A} ${P(A, "file")} here ${P(A, "is", "are")} larger than ${a0} bytes and ${P(A, "was", "were")} not validated.`,
        ),
      );
  }
  return { results: l, scanned: p, skipped: f };
}
async function Er(e) {
  return (await xr(e))?.map(he) ?? null;
}
async function xr(e) {
  let n = Jn.get(R.basename(e));
  if (n) {
    let M = R.dirname(e),
      j;
    if (R.basename(M) === ".claude" && !(await bK(M)))
      j = "The enclosing .claude directory is a link (a symlink or a Windows junction).";
    else if (!(await bK(e))) j = "This path is a link (a symlink or a Windows junction).";
    if (j)
      return [
        {
          success: !1,
          errors: [
            {
              path: "directory",
              code: Xn,
              message: `${j} Component directories are read without following links, so nothing here was validated. Pass the real directory instead.`,
            },
          ],
          warnings: [],
          filePath: e,
          fileType: n,
        },
      ];
    return [...(await rt([[n, e]], [], "project")).results, ...(await Et(e))];
  }
  let r = R.join(e, ".claude"),
    l = R.basename(e) === ".claude",
    [p, f] = await Promise.all([qk(e, r), l ? Promise.resolve(!1) : Tr(e)]),
    h = l || f ? await Pt(e) : { dirs: [], refused: [] },
    w = p === "ok" ? await Pt(r) : { dirs: [], refused: [] },
    S = l ? "project" : "plugin",
    [g, E] = await Promise.all([rt(h.dirs, h.refused, S), rt(w.dirs, w.refused, "project")]),
    v = [...g.results, ...E.results, ...(await Et(e))],
    A = g.scanned + E.scanned,
    O = g.skipped + E.skipped;
  if (p === "refused")
    v.push(
      fe(
        r,
        "plugin",
        "This directory is a link (a symlink or a Windows junction) and nothing in it was read \u2014 .claude is " +
          "read without following links. A session loading this project does follow it, so validate the real directory separately.",
      ),
    );
  return A > 0 || O > 0 || v.length > 0 ? v : null;
}
async function ZSs(e) {
  let n = await Et(e),
    r = new Set(["claude.md", "claude.local.md"]),
    l = [];
  try {
    l = await Me(e, { withFileTypes: !0 });
  } catch {}
  for (let w of l) {
    if (!w.isFile() || !r.has(w.name.toLowerCase())) continue;
    let g =
      w.name.toLowerCase() === "claude.local.md"
        ? "Remove it from the plugin root."
        : "To ship context with your plugin, use a skill (skills/<name>/SKILL.md) instead.";
    n.push({
      success: !0,
      errors: [],
      warnings: [
        {
          path: "root",
          message: `${w.name} at the plugin root is not loaded as project context. ${g}`,
        },
      ],
      filePath: R.join(e, zp(w.name, 64)),
      fileType: "plugin",
    });
  }
  n.push(...(await Pr(e)));
  let p = await Pt(e);
  n.push(...(await rt(p.dirs, p.refused, "plugin")).results);
  let f = { root: e, listed: new Map() };
  n.push(...Se(await Un(e, "checked", f))), n.push(...(await Rr(e)));
  let h = await Zn(e, e, "links");
  if (h.length > 0)
    n.push({ success: !0, errors: [], warnings: h, filePath: e, fileType: "plugin" });
  return (n.push(...(await $r(e, l))), n.map(he));
}
var Nn = 50000;
async function Zn(e, n, r) {
  if (!Dst()) return [];
  let l = [],
    p = [e],
    f = 0;
  for (let h = p.pop(); h !== void 0; h = p.pop()) {
    let w = await Me(h, { withFileTypes: !0 }).catch(() => []);
    for (let S of w) {
      let g = await uP(h, S).catch(() => {
          return;
        }),
        E = S.name.toLowerCase();
      if (g?.isDirectory && (E === ".git" || E === "node_modules")) continue;
      if (++f > Nn)
        return (
          t(`Looked for links into a .git folder in the first ${Nn} entries of ${e} only`), l
        );
      let v = R.join(h, S.name);
      if (g?.isDirectory) p.push(v);
      else if (g?.isSymbolicLink) {
        let A =
          g.linkTarget ??
          (await Mn(v).catch(() => {
            return;
          }));
        if (A !== void 0 && Fxe(R.relative(n, R.resolve(h, A))))
          l.push({
            path: r,
            message: `${R.relative(e, v)} links into the repository's .git folder (${A}). An install doesn't copy what it points at, because those files can change without a new commit. Replace the link with a real file.`,
          });
      }
    }
  }
  return l;
}
async function Rr(e) {
  let n = await Ce(R.join(e, "settings.json"));
  if (n === void 0) return [];
  let r;
  try {
    r = te(qs(n));
  } catch {
    return [];
  }
  let l = zn(r);
  if (l.length === 0) return [];
  return [
    {
      success: !0,
      errors: [],
      warnings: [],
      notes: l,
      filePath: "settings.json",
      fileType: "plugin",
    },
  ];
}
async function POi(e, n) {
  let r = he(await Cr(e));
  if (n?.unrecordableNames !== "warn") return r;
  let l = r.errors.filter((f) => f.code !== at),
    p = r.errors
      .filter((f) => f.code === at)
      .map(({ path: f, message: h }) => ({ path: f, message: h }));
  return { ...r, success: l.length === 0, errors: l, warnings: [...p, ...r.warnings] };
}
async function Cr(e) {
  let n = R.resolve(e),
    r = null;
  try {
    r = await Ln(n);
  } catch (p) {
    if (!q(p)) throw p;
  }
  if (r?.isDirectory()) {
    let p = R.join(n, ".claude-plugin", "marketplace.json"),
      f = await vt(p),
      h = f.errors[0];
    if (!(h?.path === "file" && (h.code === "ENOENT" || h.code === "ENOTDIR"))) return f;
    let S = R.join(n, ".claude-plugin", "plugin.json"),
      g = await Lvo(S),
      E = g.errors[0]?.code;
    if (E !== "ENOENT" && E !== "ENOTDIR") return g;
    return {
      success: !1,
      errors: [
        {
          path: "directory",
          code: QSs,
          message:
            "No manifest found in directory. Expected .claude-plugin/marketplace.json or .claude-plugin/plugin.json",
        },
      ],
      warnings: [],
      filePath: n,
      fileType: "plugin",
    };
  }
  switch (Bo(n)) {
    case "plugin":
      return Lvo(e);
    case "marketplace":
      return vt(e);
    case "unknown": {
      try {
        let p = await _t(n, { encoding: "utf-8" }),
          f = te(qs(p));
        if (k(f)) {
          let h = Object.keys(f),
            w = hAt().shape,
            S = h.some((E) => Object.hasOwn(w, E) && !sZo(E)),
            g = h.some((E) => sZo(E) && !Object.hasOwn(w, E));
          if (
            Array.isArray(f.plugins) ||
            (Object.hasOwn(f, "plugins") && Object.hasOwn(f, "owner")) ||
            (S && !g)
          )
            return vt(e);
        }
      } catch (p) {
        if (b(p) === "ENOENT")
          return {
            success: !1,
            errors: [{ path: "file", message: `File not found: ${n}` }],
            warnings: [],
            filePath: n,
            fileType: "plugin",
          };
      }
      return Lvo(e);
    }
  }
}
async function Ge(e, n) {
  let r = [],
    l = { root: e, listed: new Map() };
  for (let p of C(n)) {
    let f = await le(l, p, "stop"),
      h = await qk(e, p);
    if ((r.push(...Re(l, f, !1)), h === "ok" || (f.clash && !f.unsure && h !== "refused")))
      ao().validateChild?.reads(R.resolve(p)), r.push(...(await Un(p, "unread", l)));
    else if (h === "refused")
      r.push(
        ct(
          p,
          "This path was not read for hooks files: it is or goes through a link (a symlink or a Windows junction), or could not be opened. The plugin loader can still take it as a plugin, so a hooks module there loads without being listed here. Validate the real directory separately.",
        ),
      );
  }
  return Se(r).map((p) => he({ ...p, filePath: zp(p.filePath, 256) }));
}
async function St(e) {
  let n = (await Me(e).catch(() => [])).filter(M_n),
    l = [Ip, wYe, ...n.map((g) => R.join(g, Ip))].some((g) => ZGt(e, g)) ? void 0 : await J6t(e);
  if (l === void 0) return [e, ...n.map((g) => R.join(e, g))];
  let p = { root: e, listed: new Map() },
    f = l.kind === "collection";
  if (l.kind === "plugin") {
    let g = R.join(e, l.marker, Ip),
      E = await le(p, g, "follow");
    f = (E.clash ?? E.unsure) !== void 0;
  }
  let h = l.kind === "collection" ? [...l.children] : [],
    w = await Ho(e).catch(() => R.resolve(e)),
    S = R.join(w, R.sep);
  for (let g of f ? n : []) {
    let E = R.join(e, g),
      v = R.join(E, Ip),
      A = await le({ ...p, root: E }, v, "follow"),
      O = await Mn(E).catch(() => g),
      M = R.resolve(w, O);
    if (
      [
        ye(M).startsWith(ye(S))
          ? await le(p, R.join(e, ...M.split(R.sep).slice(S.split(R.sep).length - 1), Ip), "follow")
          : A,
        A,
      ].some((_) => _.files.length > 0 || _.unsure) ||
      jV(O).some((_, T, F) => _ === ".." && (F[T - 1] ?? "..") !== "..")
    )
      h.push(g);
  }
  return [e, ...h.map((g) => R.join(e, g))];
}
async function OOi(e) {
  let n = await POi(e),
    r = n.filePath,
    l = n.errors.some((_) => _.code === QSs),
    p = R.dirname(r),
    f = Ne(p),
    h = f ? R.dirname(p) : p,
    w = l ? r : h,
    S = { root: w, listed: new Map() },
    g = await le(S, R.join(w, wYe), "follow"),
    E = Re(S, g, !0)
      .filter((_) => !_.success || g.unsure?.at !== aNt)
      .map(he);
  if (l) {
    let _ = await Er(r);
    if (_?.[0]?.errors[0]?.code === Xn)
      return { manifest: null, contents: _, resolvedPath: r, pluginRoot: null };
    let T = await St(r);
    for (let L of [
      R.join(r, ".claude", "skills"),
      R.join(r, "skills"),
      ...(R.basename(r) === "skills" ? [r] : []),
    ]) {
      let V = await le(S, L, "stop"),
        B = [...((await qk(r, L)) === "ok" ? [L] : []), ...(V.clash ? V.folders : [])],
        K = await Promise.all(
          B.map((W) =>
            Me(W, { withFileTypes: !0 }).catch(() => {
              return;
            }),
          ),
        );
      if (V.unsure || B.length === 0 || K.includes(void 0)) T.push(L);
      for (let W of K.flatMap((z) => z ?? [])) {
        if (W.isFile()) continue;
        let z = R.join(L, W.name);
        {
          let ne = R.join(z, ".claude-plugin"),
            X = await le(S, ne, "stop");
          if (X.unsure || X.files.length + X.folders.length > 0 || (await qk(L, ne)) !== "absent")
            T.push(z);
        }
      }
    }
    let F = [...E, ...(_ ?? [])];
    for (let L of await Ge(r, T)) {
      let { filePath: V } = L,
        B = R.basename(V) === "SKILL.md" ? R.dirname(V) : V,
        K =
          L.warnings[0]?.path === "directory" && T.includes(B)
            ? _?.find((W) => [V, B, R.dirname(B)].includes(W.filePath))
            : void 0;
      if (K === void 0) F.push(L);
      else K.modules = null;
    }
    return { manifest: _ === null ? n : null, contents: Se(F), resolvedPath: r, pluginRoot: null };
  }
  if (n.fileType === "plugin") {
    if (f) {
      let T = Se([...E, ...(await ZSs(h))]);
      return { manifest: n, contents: T, resolvedPath: r, pluginRoot: h };
    }
    let _ = n.errors.some((T) => T.path === "file")
      ? []
      : Se([...E, ...(await Ge(h, await St(h)))]);
    return { manifest: n, contents: _, resolvedPath: r, pluginRoot: null };
  }
  if (f && R.resolve(e) !== h)
    return { manifest: n, contents: E, resolvedPath: r, pluginRoot: null };
  let v = await YSs(r),
    A = (v?.plugins ?? []).flatMap(({ source: _ }) => (hWt(_) && !Ze(_) ? [R.resolve(h, _)] : []));
  if (!f) {
    let _ = await Ge(h, A);
    return { manifest: n, contents: _, resolvedPath: r, pluginRoot: null };
  }
  let O = v !== void 0 && oZo(v.name) && v.plugins.some((_) => nt(_, h, h)),
    M = await Lvo(R.join(p, "plugin.json"), { kind: O ? "anthropic" : "alone" });
  if (M.errors[0]?.code === "ENOENT") {
    let _ = Se([...E, ...(await Ge(h, [...(await St(h)), ...A]))]);
    return { manifest: n, contents: _, resolvedPath: r, pluginRoot: null };
  }
  let j = M.errors.length > 0 || M.warnings.length > 0 || (M.notes?.length ?? 0) > 0;
  return {
    manifest: n,
    contents: Se([
      ...E,
      ...(j ? [M] : []),
      ...(await ZSs(h)),
      ...(await Ge(
        h,
        A.filter((_) => _ !== h),
      )),
    ]),
    resolvedPath: r,
    pluginRoot: h,
  };
}
async function Ce(e) {
  return z0(e).catch(() => {
    return;
  });
}
function Je(e) {
  return k(e) ? e : void 0;
}
function Pe(e) {
  try {
    return Je(te(e));
  } catch {
    return;
  }
}
function $t(e, n, r) {
  let l = [];
  for (let [p, f] of Object.entries(e)) {
    let h = Je(f);
    if (!h || typeof h.command !== "string") continue;
    let S = h.command.match(/^\$\{CLAUDE_PLUGIN_ROOT\}\/bin\/([^/\\]+)$/)?.[1];
    if (S === void 0 || n.has(S) || r.has(S)) continue;
    let g = zp(p, 64),
      E = zp(S, 64);
    l.push({
      path: `mcpServers.${g}`,
      message:
        `bin/${E} is not a shipped file, a declared binaries entry, or ` +
        "a name derivable from the declared entries \u2014 the server will " +
        'fail to start. Check for a typo against the "binaries" map in plugin.json.',
    });
  }
  return l;
}
async function Pr(e) {
  if (!(await bK(R.join(e, ".claude-plugin")))) return [];
  let n = R.join(e, ".claude-plugin", "plugin.json"),
    r = await Ce(n);
  if (r === void 0) return [];
  let l = Pe(qs(r)),
    p = Tfo(l?.binaries);
  if (!l || !p) return [];
  let f = new Set(Object.keys(p));
  for (let _ of dRd) {
    let T = new Map();
    for (let F of Object.keys(p)) {
      let L = XNn(F, _);
      if (L !== void 0) T.set(L, (T.get(L) ?? 0) + 1);
    }
    for (let [F, L] of T) if (L === 1) f.add(F);
  }
  let h = R.join(e, "bin"),
    w = new Set();
  if (await bK(h))
    w = await Me(h)
      .then((_) => new Set(_))
      .catch(() => new Set());
  let S = [];
  function g(_, T) {
    if (T.length > 0)
      S.push({ success: !0, errors: [], warnings: T, filePath: _, fileType: "plugin" });
  }
  let E = R.join(e, ".mcp.json"),
    v = await Ce(E);
  if (v !== void 0) {
    let _ = Pe(v);
    if (_) {
      let T = Je(_.mcpServers || _);
      if (T) g(E, $t(T, w, f));
    }
  }
  let A = l.mcpServers,
    O = A === void 0 ? [] : Array.isArray(A) ? A : [A],
    M = [],
    j = Ct;
  for (let _ of O) {
    if (typeof _ === "string" && j <= 0) continue;
    if (typeof _ === "string") {
      if ((j--, !_.startsWith("./") || Ze(_))) continue;
      let F = R.join(e, _);
      if ((await qk(e, R.dirname(F))) !== "ok") continue;
      let L = await Ce(F);
      if (L === void 0) continue;
      let V = Pe(L);
      if (!V) continue;
      let B = Je(V.mcpServers || V);
      if (B) g(R.join(e, zp(_, 128)), $t(B, w, f));
      continue;
    }
    let T = Je(_);
    if (T) M.push(...$t(T, w, f));
  }
  return (g(n, M), S);
}
import { stat as _r } from "fs/promises";
import { resolve as Qn } from "path";
var ews = "claude-plugin-report ",
  tws = "claude-plugin-typed ",
  Ar = 65536,
  Or = 134217728,
  nws = { folder: 1000, max: 540000 },
  Nr = "kind path shipped enabled name isBuiltin manifest types";
async function IOi(e) {
  return (
    ["/dev/stdin", "/dev/fd/0", "/proc/self/fd/0"].includes(Qn(e)) &&
    (
      await _r(e).catch(() => {
        return;
      })
    )?.isFile() === !0
  );
}
async function rzn(e, n, { until: r, keepsStdin: l } = {}, p) {
  let f =
      l === !0 && (await IOi(n))
        ? void 0
        : y({ kind: e, path: n, enabled: await At(), shipped: e === "publish" ? void 0 : Ot() }, [
            ...Nr.split(" "),
            ...[],
          ]),
    h = "",
    [w, , , S] = await Nvo({ root: n, entry: n }, r, (O) => ({
      ...O,
      env: { ...O.env, ...(s.PWD && { PWD: s.PWD }) },
      timeoutMs: O.timeoutMs + nws.max,
      report: {
        ask: f,
        bytes: Or,
        heard:
          p &&
          ((M) => {
            if (h === void 0 || h.length > Ar) return;
            h += M;
            let _ = h
                .split(`
`)
                .slice(0, -1)
                .find((F) => F.startsWith(tws)),
              { data: T } = u({ root: o(), entry: o() }).safeParse(tt(_?.slice(tws.length), !1));
            if (T !== void 0) (h = void 0), p(T);
          }),
      },
    })),
    E = (
      w.kind === "findings"
        ? S.split(`
`)
        : []
    ).find((O) => O.startsWith(ews)),
    v = Fn({ message: o() }).transform((O) =>
      Object.assign(Error(), O, { telemetryMessage: "validate threw" }),
    ),
    { data: A } = u({
      version: x(
        {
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
      ),
      read: yh(),
      threw: v.optional(),
      logged: I(v),
    }).safeParse(tt(E?.slice(ews.length), !1));
  if (A !== void 0) {
    if ((c("plugin_validate_read"), A.logged.forEach(i), A.threw !== void 0)) throw A.threw;
    return A.read;
  }
  if (r?.aborted === !0) return "Not validated: stopped before it was read";
  if (w.kind !== "past-limit")
    return (m("plugin_validate_read", "not_run"), "Not validated: couldn't start the check");
  return (
    a("plugin_validate_read", "past_limit"),
    "Not validated: couldn't finish within the time or memory limit"
  );
}
function hgr(e, n) {
  let r = [{ path: "file", message: n }],
    l = { filePath: Qn(e), fileType: "plugin" };
  return { success: !1, errors: r, warnings: [], ...l, modules: null };
}
export {
  KSs,
  VSs,
  COi,
  ROi,
  xOi,
  Dvo,
  qSs,
  YSs,
  Tul,
  Lvo,
  XSs,
  Hvo,
  zp,
  JSs,
  Nvo,
  QSs,
  ZSs,
  POi,
  OOi,
  ews,
  tws,
  nws,
  IOi,
  rzn,
  hgr,
};
