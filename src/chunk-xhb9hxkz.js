// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { om } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { ts, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Cc } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Aa, Zr, vk, uU, Toe, C_, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { QZo } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Aer } from "/$bunfs/root/chunk-damdrea3.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ge, hr, Kx } from "/$bunfs/root/chunk-xs6bnakv.js";
import { lM, Sct, RIe } from "/$bunfs/root/chunk-gw60eh8h.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Sat, c7 } from "/$bunfs/root/chunk-gtkb116k.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { je, Ysn, Xsn, uVe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { Iuo, TIe, zsn, $Hn, Y$e, rns, Ksn, fBa, FUd, zjt } from "/$bunfs/root/chunk-cwznfkfc.js";
import {
  Gii,
  zii,
  wsn,
  TY,
  kTt,
  bsn,
  j$e,
  W$e,
  ATd,
  TUa,
  Xes,
  wHn,
  kEe,
  mJo,
  vTt,
  kUd,
  Kco,
  Jes,
  _Ie,
  AUa,
  vUd,
  tVe,
  Qes,
  Vii,
  qii,
  Zes,
  CUa,
  Yii,
  EUd,
  Dg,
  G$e,
  ets,
  hJo,
  Qii,
  Zii,
  G7,
  TTt,
  gJo,
  tts,
  Esn,
  lF,
  Tsn,
  TUd,
  nVe,
  zue,
  Dz,
  Rjt,
  _Jo,
  rts,
  JUa,
  Njt,
  mu,
} from "/$bunfs/root/chunk-551rmmxf.js";
import { Xw, Wsn, h6, Ouo } from "/$bunfs/root/chunk-dgceb6f9.js";
import {
  XNd,
  Cqs,
  JNd,
  QNd,
  DXl,
  efa,
  ezr,
  ZNd,
  tfa,
  dNt,
  xWo,
  rZn,
  nfa,
  cNt,
  LXl,
  PWo,
  eFd,
  OWo,
  sZn,
} from "/$bunfs/root/chunk-csmvejbq.js";
import { tyd, nyd, JN } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pD } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { zA } from "/$bunfs/root/chunk-nctk1ycw.js";
import { xNt } from "/$bunfs/root/chunk-pevtexd8.js";
import { ace } from "/$bunfs/root/chunk-50k2y5ef.js";
import { jC } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { w8e, t4r, n4r, o4r } from "/$bunfs/root/chunk-gtd5r3j9.js";
import { xce } from "/$bunfs/root/chunk-wpzkgvee.js";
import { bkt } from "/$bunfs/root/chunk-jwycx97d.js";
import { QG, N$t } from "/$bunfs/root/chunk-hbh2z188.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { aU, PEe } from "/$bunfs/root/chunk-ypspyge0.js";
import { RY } from "/$bunfs/root/chunk-y9vcmgh7.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function $He() {
  return LS.CLAUDE_CODE_MCP_SERVE_TOOL_OUTPUT === !0;
}
import { join as er } from "path";
var rp = {
  name: tfa,
  setup(e) {
    e.onResolve({ filter: /^builtin-hooks-module:/ }, (t) => ({
      path: ZNd(t.importer, t.path),
      namespace: tfa,
    })),
      e.onLoad({ filter: /.*/, namespace: tfa }, async (t) => {
        let o = Bun.spawn([process.execPath, "--smol", er(ezr(), XNd), t.path], {
            cwd: ezr(),
            stdout: "pipe",
            stderr: "pipe",
            windowsHide: !0,
          }),
          [r, n, s] = await Promise.all([
            new Response(o.stdout).text(),
            new Response(o.stderr).text(),
            o.exited,
          ]);
        if (s !== 0) throw QNd(t.path, n);
        return { contents: `module.exports = ${r}`, loader: "js" };
      });
  },
};
import { realpath as or } from "fs/promises";
function kqs(e, t) {
  let o,
    r = new Map(),
    n = new Map(),
    s = () =>
      (o ??= or(e).catch((a) => {
        throw ((o = void 0), a);
      }));
  return async (a, p, { known: f, reals: c }) => {
    let l = $Hn(a, p),
      u = n.get(l),
      y = u?.real === void 0 ? u?.file : c.get(u.real),
      g = y === void 0 ? void 0 : f.get(y);
    if (y !== void 0 && g !== void 0) return { file: y, source: g };
    let h = r.get(l),
      S =
        h &&
        (await h.catch(() => {
          return;
        }));
    if (S !== void 0) return S;
    let x = fBa({ spelled: a, importer: p, root: e, pluginName: t }, f, c, s);
    r.set(l, x);
    try {
      let k = await x;
      return (n.set(l, { file: k.file, real: k.real }), k);
    } finally {
      r.delete(l);
    }
  };
}
import { relative as nr } from "path";
async function tZn(e, t, o, r) {
  let n = new Map(),
    s = new Map([[e.file, e.source]]),
    a = new Map(e.real === void 0 ? [] : [[e.real, e.file]]),
    p = { known: s, reals: a },
    f = Buffer.byteLength(e.source, "utf8"),
    c = [e];
  while (c.length > 0) {
    let l = [],
      u = 0;
    for (let { file: g, source: h, library: S } of c) {
      if (n.has(g)) continue;
      if (u > 0 && u % Ysn === 0) await ei();
      if (((u += 1), Buffer.byteLength(h, "utf8") > Xsn)) throw rns(t, g);
      let b = TUa(g, h, t),
        w = Zes(g, b, t),
        E = Xes(w);
      if (E !== void 0) throw E;
      let N = CUa(w.program);
      if (g !== e.file && N !== void 0)
        throw w.refuse(
          N,
          "a top-level await in a file the entry imports; the environment links the entry alone as an async module",
        );
      let F = new Map();
      for (let P of w.specifiers) {
        if (P === TIe) continue;
        if (!Y$e(P)) throw zsn(t, P, nr(e.root, g) || g);
        l.push({ importer: g, specifier: P, links: F, from: S });
      }
      n.set(g, {
        source: h,
        compiled: b,
        scanned: w,
        links: F,
        ...(S && { library: { id: S.id, root: S.root } }),
      });
    }
    let y = [];
    for (let g = 0; g < l.length; g += Ysn) {
      let h = await Promise.allSettled(
        l.slice(g, g + Ysn).map(async (S) => {
          let { specifier: x, importer: k, from: b } = S;
          return r === void 0 || Y$e(x)
            ? { pending: S, library: b, answer: await (b?.read ?? o)(x, k, p) }
            : { pending: S, ...(await r(x, k, b, p)) };
        }),
      );
      for (let S of h) {
        if (S.status === "rejected") throw S.reason;
        let { pending: k, answer: b, library: w } = S.value,
          { real: E } = b,
          N = E === void 0 ? void 0 : a.get(E),
          v = N === void 0 ? b : { file: N, source: s.get(N) ?? b.source };
        if (!s.has(v.file)) {
          if (((f += Buffer.byteLength(v.source, "utf8")), f > uVe)) throw FUd(t, v.file);
          if ((s.set(v.file, v.source), E !== void 0)) a.set(E, v.file);
        }
        k.links.set(k.specifier, v.file), y.push({ ...v, library: w });
      }
    }
    c = y;
  }
  return { entry: e.file, root: e.root, ...(e.isBundle && { isBundle: !0 }), files: n };
}
var qe = (e) => (t, o) =>
  Promise.reject(
    new je(
      `${e}: cannot import "${t}" (from ${o}): the module is one text with no files beside it`,
    ),
  );
async function z(e, t, o, r) {
  let n = W$e.source(e);
  if (n !== void 0)
    return { source: n, graph: await tZn({ file: e, source: n, root: t }, o, qe(o)) };
  let { real: s, source: a } = await zjt(e, t, o);
  return { source: a, graph: await tZn({ file: e, source: a, root: t, real: s }, o, kqs(t, o), r) };
}
import { createHash as pr } from "crypto";
var I = (e) => `${e.length}:${e}`;
function bt(e) {
  let t = pr("sha256").update(I(e.root) + I(e.isBundle ? "bundle" : ""));
  for (let [o, { compiled: r, links: n, library: s }] of e.files) {
    t.update(I(o) + I(r) + I(s?.id ?? ""));
    for (let [a, p] of n) t.update(I(a) + I(p));
  }
  return t.digest("hex");
}
function re(e, t) {
  return e;
}
var O = (e, t) =>
  e.type === "Property" &&
  ((e.key.type === "Identifier" && e.key.name === t) ||
    (e.key.type === "Literal" && e.key.value === t));
function Et(e) {
  return [...e.files.values()].some((t) => {
    let o = { isSpelled: !1 };
    return (
      Xw(t.scanned.program, ({ node: r }) => {
        o.isSpelled ||=
          r.type === "ObjectExpression" && r.properties.some((n) => O(n, "breakPromptCache"));
      }),
      o.isSpelled
    );
  });
}
function vt(e) {
  let t = new Set();
  for (let [o, r] of e.files)
    for (let n of Yii(r.scanned.program)) {
      if ("problem" in n) throw r.scanned.refuse(n.at, n.problem);
      if (e.isBundle === !0) {
        let { parentOf: a } = r.scanned,
          p = a(n.at),
          f = p && a(p),
          c = f && a(f);
        if (c?.type === "CallExpression" && c.arguments[0]?.type === "Literal")
          throw r.scanned.refuse(
            c,
            'a built-in draws Client from the table of $.ui.resolve, not as h("Client", ...)',
          );
        t.add(n.spelled);
        continue;
      }
      let s = Ouo({ spelled: n.spelled, file: o, root: e.root });
      if ("problem" in s) throw r.scanned.refuse(n.at, s.problem);
      t.add(s.module);
    }
  return [...t].sort();
}
function B(e, { consts: t, names: o, climbs: r, program: n, refuse: s }) {
  let a = o.shadowOf(e);
  if (a !== o.writtenShadowOf(e))
    throw s(
      e,
      `"${e.name}" is read among the parameters of a function whose body declares that name again: the engine may bind such a read apart from the text, so the value it names cannot be listed. Rename one of the two`,
    );
  let p = a === void 0 ? n : Kco(a, r);
  if (typeof p === "string") return;
  let f = t.inits(p).get(e.name),
    c = f?.isVar ? t.rebound(f.id) : void 0;
  if (c !== void 0)
    throw s(c.at, `the var ${e.name}, read for a $.state reference, ` + kUd[c.cause]);
  return f === void 0 ? void 0 : { init: f.init, scope: p };
}
var U = (e) => e.type === "SpreadElement" || e.computed || e.kind !== "init";
var yr = /^(?:[\w-]+(?:\.[\w-]+)*|\[[\da-f:.]+\])$/;
function OCn(e) {
  let t = e.indexOf("${"),
    o = URL.parse(t === -1 ? e : `${e.slice(0, t)}@slot.invalid`),
    r = o?.hostname.replace(/\.$/, "") ?? "";
  if (!(o !== null && /^(?:http|ws)s?:$/.test(o.protocol) && r !== "slot.invalid" && yr.test(r)))
    return;
  return o.port === "" ? r : `${r}:${o.port}`;
}
var vWo = Object.freeze([
    "audio.play",
    ...[],
    "http.fetch",
    ...[],
    ...[],
    "http.stream",
    ...[],
    "ui.browse",
  ]),
  nZn = "ui.toast";
var Nt = 2048;
function At(e) {
  let t = !1,
    o = new Set(),
    r = new Set(),
    n = new Map();
  for (let [s, { spelling: a, scanned: p }] of e.urlCalls) {
    let [f, c] = s.arguments;
    if (a === nZn) {
      for (let N of wr(f, c, p, n)) {
        let v = N === void 0 ? void 0 : OCn(N);
        v === void 0 ? r.add(a) : o.add(v);
      }
      continue;
    }
    t = !0;
    let l = a.startsWith("http."),
      u = l ? c : f,
      y = f?.type !== "SpreadElement" && ce(u),
      g = y ? u.properties.findLast((N) => O(N, l ? "socketPath" : "url")) : void 0,
      h = g?.type === "Property" ? ne(g.value, p, n) : void 0,
      S = y && g === void 0;
    if (!l && S) continue;
    let x = l && h !== void 0,
      k = l && c !== void 0 && !S,
      w = l ? f && ne(f, p, n) : h,
      E = w === void 0 || x ? void 0 : OCn(w);
    if (E !== void 0) o.add(E);
    if (E === void 0 || k) r.add(a);
  }
  return t || o.size + r.size > 0 ? { named: [...o].sort(), unread: [...r].sort() } : void 0;
}
function Ot(e) {
  return [...e.urlCalls].some(([t, { spelling: o }]) => {
    let [r, n] = t.arguments;
    return o === nZn && (r?.type === "SpreadElement" || !Pt(n));
  });
}
function Pt(e) {
  return e === void 0 || (ce(e) && !e.properties.some((t) => O(t, "place")));
}
function ce(e) {
  return e?.type === "ObjectExpression" && !e.properties.some((t) => U(t) || O(t, "__proto__"));
}
function wr(e, t, o, r) {
  let n =
    e === void 0 ||
    /^(?:BinaryExpression|Literal|TemplateLiteral)$/.test(e.type) ||
    (e.type === "Identifier" && e.name === "undefined" && !o.names.declared.has(e.name)) ||
    ne(e, o, r) !== void 0;
  if (e?.type === "ArrayExpression")
    return e.elements.flatMap((s) =>
      ce(s)
        ? s.properties.flatMap((a) =>
            a.type === "Property" && O(a, "url") ? [ne(a.value, o, r)] : [],
          )
        : [void 0],
    );
  return e?.type !== "SpreadElement" && (Pt(t) || n) ? [] : [void 0];
}
function ne(e, t, o) {
  if (e.type === "Identifier")
    try {
      let n = B(e, t)?.init;
      if (n !== void 0 && !o.has(n)) o.set(n, void 0), o.set(n, ne(n, t, o));
      return n && o.get(n);
    } catch {
      return;
    }
  if (e.type !== "TemplateLiteral") {
    let n = h6(e);
    return (n?.length ?? 0) > Nt ? void 0 : n;
  }
  let r = "";
  for (let [n, s] of e.quasis.entries()) {
    r += s.value.cooked;
    let a = e.expressions[n];
    if (a !== void 0) r += ne(a, t, o) ?? "${";
    if (r.length > Nt) return;
    if (r.includes("${")) break;
  }
  return r;
}
function Rt(e) {
  return [...e.files.values()].some((t) => {
    let o = { isNamed: !1 };
    return (
      Xw(t.scanned.program, ({ node: r }) => {
        o.isNamed ||=
          (r.type === "Identifier" && r.name === "Shader") ||
          (r.type === "Literal" && r.value === "Shader") ||
          (r.type === "TemplateElement" && r.value.cooked === "Shader");
      }),
      o.isNamed
    );
  });
}
function Tt(e) {
  let t = !1;
  for (let { scanned: o } of e.files.values())
    Xw(
      o.program,
      (r) => {
        if (r.node.type === "ImportExpression") t = !0;
      },
      () => t,
    );
  return t;
}
function Ht(e, t, o) {
  let r = new Set();
  for (let n of e.body) {
    if (n.type === "ExportDefaultDeclaration") {
      let { declaration: f } = n;
      if (f === t || (f.type === "Identifier" && o !== void 0 && f.name === o)) r.add("default");
      continue;
    }
    if (n.type !== "ExportNamedDeclaration") continue;
    let { declaration: s, source: a, specifiers: p } = n;
    if (s?.type === "FunctionDeclaration" && s === t) r.add(s.id.name);
    if (s?.type === "VariableDeclaration") {
      for (let f of s.declarations)
        if (f.init === t && f.id.type === "Identifier") r.add(f.id.name);
    }
    if (a !== null && a !== void 0) continue;
    for (let f of p) if (o !== void 0 && _Ie(f.local) === o) r.add(_Ie(f.exported));
  }
  return r;
}
var xe = (e, t) => e.body.some((o) => Vii(o, t));
function Mt(e, t) {
  let o = e.holderFiles.get(t);
  if (o === void 0) return;
  let { scanned: r } = o,
    n = [...r.names.functions].find(([, f]) => f === t)?.[0],
    s = n === void 0 ? [] : (r.names.read.get(n) ?? []),
    a = Ht(r.program, t, n),
    p = [];
  for (let f of s)
    if (r.parentOf(f)?.type !== "ExportDefaultDeclaration") p.push({ reference: f, scanned: r });
  for (let f of e.graph.files.values())
    for (let c of f.scanned.program.body) {
      let u =
        c.type === "ImportDeclaration" ||
        c.type === "ExportAllDeclaration" ||
        c.type === "ExportNamedDeclaration"
          ? c.source
          : void 0;
      if (!(a.size > 0 && u !== null && u !== void 0 && f.links.get(String(u.value)) === r.file))
        continue;
      if (
        c.type === "ExportAllDeclaration" ||
        (c.type === "ExportNamedDeclaration" && c.specifiers.some((x) => a.has(_Ie(x.local)))) ||
        (c.type === "ImportDeclaration" &&
          c.specifiers.some((x) => x.type === "ImportNamespaceSpecifier"))
      )
        return;
      let S = c.type === "ImportDeclaration" ? c.specifiers : [];
      for (let x of S) {
        let b = x.type === "ImportSpecifier" ? _Ie(x.imported) : "default",
          w = x.local.name;
        if (!a.has(b)) continue;
        if (xe(f.scanned.program, w)) return;
        for (let E of f.scanned.names.read.get(w) ?? [])
          p.push({ reference: E, scanned: f.scanned });
      }
    }
  return p;
}
function ke(e) {
  let t = new Map(),
    o = new Map(),
    r = Map.groupBy(e.holderCalls, (p) => p.call),
    n;
  function s({ reference: p, scanned: f }, c, l) {
    let u = f.parentOf(p);
    return (u?.type === "CallExpression" && u.callee === p ? (r.get(u) ?? []) : []).some(
      (g) => g.callee === c && g.position === l && a(g.caller, g.callerPosition),
    );
  }
  function a(p, f) {
    n ??= Tt(e.graph);
    let c = t.get(p)?.get(f),
      l = o.get(p)?.has(f) === !0;
    if (n || l || c !== void 0) return c ?? !1;
    o.set(p, (o.get(p) ?? new Set()).add(f));
    let y = p.type === "FunctionExpression" && p.id !== null && p.id !== void 0 ? void 0 : Mt(e, p),
      g = p === e.register && f === 0,
      h = y !== void 0 && (y.length > 0 || g) && y.every((S) => s(S, p, f));
    return (t.set(p, (t.get(p) ?? new Map()).set(f, h)), o.get(p)?.delete(f), h);
  }
  return a;
}
function Lt(e, t, o) {
  let r = t.climbs.heldAt(o);
  if (r === void 0) return;
  let { value: n, parent: s } = r;
  if (s.type === "VariableDeclarator" && s.init === n) {
    let { id: c } = s,
      l = t.parentOf(s),
      u = l && t.parentOf(l);
    return c.type === "Identifier" &&
      l?.type === "VariableDeclaration" &&
      l.kind === "const" &&
      (u?.type === "Program" || u?.type === "ExportNamedDeclaration")
      ? { kind: "const", name: c.name }
      : void 0;
  }
  let p = s.type === "CallExpression" ? e.registrations.get(s) : void 0;
  return p !== void 0 && p.matcher === n ? { kind: "matcher", held: p } : void 0;
}
function we(e, t) {
  let o = new Map(),
    r = new Map();
  function n(s, a) {
    let p = o.get(s)?.get(a);
    if (r.get(s)?.has(a) === !0 || p !== void 0) return p ?? !1;
    r.set(s, (r.get(s) ?? new Set()).add(a));
    let { scanned: c } = s,
      l = c.names.read.get(a) ?? [],
      u =
        !xe(c.program, a) &&
        l.length > 0 &&
        l.every((y) => {
          let g = Lt(e, c, y);
          switch (g?.kind) {
            case "matcher":
              return t(g.held.holder, g.held.position);
            case "const":
              return n(s, g.name);
            case void 0:
              return !1;
          }
        });
    return (o.set(s, (o.get(s) ?? new Map()).set(a, u)), r.get(s)?.delete(a), u);
  }
  return n;
}
function $t(e) {
  let t = [];
  for (let o of e.elements) {
    if (o === null) return;
    if (o.type === "Literal") {
      let { value: s } = o;
      if (!(typeof s === "string" || typeof s === "number" || typeof s === "boolean")) return;
      t.push(s);
      continue;
    }
    let n =
      o.type === "TemplateLiteral" && o.expressions.length === 0
        ? o.quasis[0]?.value.cooked
        : void 0;
    if (n === void 0 || n === null) return;
    t.push(n);
  }
  return C(t);
}
function Ct(e, t, o) {
  let { right: r } = t;
  return r.type === "ArrayExpression" &&
    !e.program.body.some((s) => s.type === "ImportDeclaration" && Qes(s, o))
    ? $t(r)
    : void 0;
}
function ie(e, t) {
  let o = e.shadowOf(t);
  if (o === void 0) return { kind: "free" };
  let r = e.parentOf(o),
    n = r && e.parentOf(r),
    s = n && e.parentOf(n);
  return r?.type === "VariableDeclarator" &&
    r.id === o &&
    n?.type === "VariableDeclaration" &&
    n.kind === "const" &&
    n.declarations.length === 1 &&
    s?.type === "ForOfStatement" &&
    s.left === n &&
    t.start >= s.body.start &&
    t.start < s.body.end
    ? { kind: "loop", loop: s }
    : { kind: "shadowed" };
}
function Se(e, t) {
  for (let o of e.program.body) {
    let n = o.type === "ExportNamedDeclaration" ? o.declaration : o;
    if (!(n?.type === "VariableDeclaration" && n.kind === "const")) continue;
    for (let a of n.declarations)
      if (a.id.type === "Identifier" && a.id.name === t && a.init) return a.init;
  }
  return;
}
function jt(e, t) {
  let r = ie(e, t).kind === "free" ? Se(e, t.name) : void 0;
  return (r?.type === "Literal" && r.regex === void 0 && typeof r.value !== "bigint") ||
    (r?.type === "TemplateLiteral" && r.expressions.length === 0) ||
    r?.type === "Identifier"
    ? r
    : void 0;
}
function It(e, t) {
  let r = ie(e, t).kind === "free" ? Se(e, t.name) : void 0;
  return (r?.type === "ObjectExpression" ||
    r?.type === "ArrayExpression" ||
    (r?.type === "Literal" && r.regex !== void 0)) &&
    e.isSealed(t.name)
    ? r
    : void 0;
}
var be = (e, t) => jt(e, t) ?? It(e, t);
var q = { kind: "unread" };
function L(e, t, o = new Set()) {
  let r = e,
    n = o;
  while (r.type === "Identifier") {
    if (n.has(r.name)) return q;
    let s = ie(t, r);
    if (s.kind === "loop") {
      let p = Ct(t, s.loop, r.name);
      return p === void 0 ? q : { kind: "loop", values: p };
    }
    let a = be(t, r);
    if (a === void 0) return q;
    (n = new Set([...n, r.name])), (r = a);
  }
  switch (r.type) {
    case "Literal": {
      let { regex: s, value: a } = r;
      return s
        ? { kind: "regex", pattern: s.pattern, flags: s.flags }
        : a === null || typeof a === "string" || typeof a === "number" || typeof a === "boolean"
          ? { kind: "scalar", value: a }
          : q;
    }
    case "TemplateLiteral": {
      let s = r.quasis[0]?.value.cooked;
      return r.expressions.length === 0 && s !== void 0 && s !== null
        ? { kind: "scalar", value: s }
        : q;
    }
    case "ArrayExpression":
      return { kind: "list", node: r, seen: n };
    case "ObjectExpression":
      return mJo(r) ? q : { kind: "object", node: r, seen: n };
    default:
      return q;
  }
}
function Dt(e) {
  let t = e.stateReads.size > 0 || e.stateWrites.size > 0,
    o = (r) => [...r.entries()].sort(([n], [s]) => (n < s ? -1 : n > s ? 1 : 0)).map(([, n]) => n);
  return t
    ? {
        reads: o(e.stateReads),
        writes: o(e.stateWrites),
        ...(e.stateKept.size > 0 && { kept: o(e.stateKept) }),
      }
    : void 0;
}
function Qe(e, { event: t, matcher: o, linked: r }) {
  if (t !== "state.set" || o === void 0) return;
  let n = we(e, ke(e)),
    s = { ...r.scanned, ...r.scanned.names, isSealed: (g) => n(r, g) },
    a = (g) => g && L(g, s),
    p = a(o);
  if (p?.kind === "list") return;
  let f = (g) =>
      (p?.kind === "object" ? p.node.properties : [null])
        .filter((h) => h?.type !== "Property" || h.computed || O(h, g))
        .slice(-1)
        .map((h) => (h?.type === "Property" && !h.computed ? a(h.value) : null))
        .flatMap((h) => (h?.kind === "list" ? h.node.elements.map(a) : [h]))
        .flatMap((h) =>
          h?.kind === "loop" ? h.values : [h?.kind === "regex" ? null : Object(h).value],
        ),
    c = f("key"),
    l = c.includes("gate") ? f("id") : [],
    u = [
      ...c.filter(dNt).filter((g) => g !== "gate"),
      ...l.flatMap((g) => xWo({ plugin: Dg, key: "gate", id: g }) ?? []),
    ],
    y = [...c, ...l].includes(void 0);
  if (f("plugin").includes(Dg))
    return { named: u.map((g) => ({ plugin: Dg, key: g })), isUnread: y };
  return f("plugin").includes(void 0) ? { isUnread: y || u.length > 0 } : void 0;
}
function Br(e) {
  let t;
  for (let r of e.registrations.values()) {
    let n = Qe(e, r);
    t ??= n?.isUnread === !0 ? r : void 0;
    for (let s of n?.named ?? []) e.stateReads.set(`${s.plugin}\x00${s.key}`, s);
  }
  let o = [...e.stateReads.values()].some((r) => r.plugin === Dg && dNt(rZn(r).key));
  if (t?.matcher !== void 0 && o)
    throw t.linked.scanned.refuse(
      t.matcher,
      `this module reads the engine's values, and this state.set matcher may name one the scan cannot list; write its plugin and key (a gate's id too) as literals, { plugin: "engine", key: "mode" }, there or in a const used for nothing else`,
    );
}
function _t(e) {
  let t = {},
    o = [];
  for (let [r, n] of e.registers) {
    let s = n.size <= 512;
    if (s && n.size > 0) t[r] = Array.from(n).sort();
    if (!s || e.unreadRegisters.has(r)) o.push(`${r}.register`);
  }
  return e.registers.size === 0 ? void 0 : { ...t, ...(o.length > 0 && { unread: o.sort() }) };
}
function Bt(e) {
  switch (e.type) {
    case "Literal": {
      let t = e.value;
      return typeof t === "string" ? [t] : void 0;
    }
    case "ArrayExpression": {
      let t = e.elements.map((r) => {
        let n = r?.type === "Literal" ? r.value : void 0;
        return typeof n === "string" ? n : void 0;
      });
      return t.every((r) => r !== void 0) ? t.filter((r) => r !== void 0) : void 0;
    }
    default:
      return;
  }
}
function X(e) {
  switch (e?.type) {
    case "ObjectExpression": {
      let t = e.properties.filter((s) => O(s, "command")),
        o = e.properties.some(U),
        [r] = t;
      return !o && t.length === 1 && r?.type === "Property" ? Bt(r.value) : void 0;
    }
    case "ArrayExpression": {
      let t = e.elements.map((r) => (r === null || r.type === "SpreadElement" ? void 0 : X(r)));
      return t.every((r) => r !== void 0) ? t.flatMap((r) => r ?? []) : void 0;
    }
    default:
      return;
  }
}
function Ut(e) {
  let t = [...e.registrations.values()].filter((n) => lF(n.event, "command.run")),
    o = t.map((n) => X(n.matcher));
  return t.length > 0 && o.every((n) => n !== void 0)
    ? C(o.flatMap((n) => n ?? [])).toSorted()
    : void 0;
}
function Q(e, t) {
  let { callee: o } = t;
  if (o.type !== "Identifier" || t.optional) return;
  let r = e.imports.get(o.name),
    n = TUd.find((a) => a === r?.imported);
  return r?.specifier === TIe && n !== void 0 && e.names.shadowOf(o) === void 0 ? n : void 0;
}
var ve = (e, t) => (t === "env.get" ? e.envReads : e.envWrites);
function G({ graph: e, pluginName: t }, o) {
  let r = e.files.get(o);
  if (r === void 0) throw new je(`${t}: ${o} was not linked`);
  return r;
}
function Ne(e, t, o) {
  let { scan: r, linked: n } = e,
    s = n.links.get(t);
  if (s === void 0)
    throw n.scanned.refuse(
      void 0,
      `"${o}" is looked for through a re-export from "${t}", which is not a file of the module's own: nothing is followed through it`,
    );
  return { scan: r, linked: G(r, s) };
}
function se(e) {
  switch (e.type) {
    case "Identifier":
      return [e.name];
    case "ObjectPattern":
      return e.properties.flatMap((t) => se(t.type === "RestElement" ? t.argument : t.value));
    case "ArrayPattern":
      return e.elements.flatMap((t) => (t === null ? [] : se(t)));
    case "AssignmentPattern":
      return se(e.left);
    case "RestElement":
      return se(e.argument);
    default:
      return [];
  }
}
function Ae(e) {
  let t = e === null || e === void 0;
  return e?.type === "VariableDeclaration"
    ? e.declarations.flatMap((r) => se(r.id))
    : t
      ? []
      : [e.id.name];
}
function K(e) {
  let { scan: t, linked: o } = e,
    r = t.ownExports.get(o);
  if (r !== void 0) return r;
  let n = new Map(),
    s = new Map(),
    a = new Map(),
    p = [],
    f = [];
  for (let l of o.scanned.program.body) {
    if (l.type === "ExportDefaultDeclaration") n.set("default", l);
    if (l.type === "ExportNamedDeclaration") {
      for (let h of Ae(l.declaration)) n.set(h, l);
      for (let h of l.specifiers) n.set(_Ie(h.exported), l), s.set(_Ie(h.exported), h);
    }
    if (l.type !== "ExportAllDeclaration") continue;
    let { exported: u } = l,
      y = o.links.get(String(l.source.value));
    if (u !== null && u !== void 0) {
      a.set(_Ie(u), l);
      continue;
    }
    y === void 0 ? f.push(l) : p.push({ from: o, statement: l, to: G(t, y) });
  }
  let c = { named: n, listed: s, namespaces: a, stars: p, foreign: f };
  return (t.ownExports.set(o, c), c);
}
var Je = 500000;
function M(e, t) {
  let { scan: o, linked: r } = e;
  if (((o.exportSteps.taken += t), o.exportSteps.taken > Je))
    throw r.scanned.refuse(
      void 0,
      `the re-exports of "${o.pluginName}" took ${o.exportSteps.taken} steps to follow, more than the ${Je} a scan allows: write fewer \`export *\`, or import each name from the file that declares it`,
    );
}
function Oe(e, t, o) {
  let { names: r, refuse: n } = e.scanned,
    s = o === "default" ? "the default export" : o,
    a = _Ie(t.local),
    p = r.functions.get(a);
  if (p === void 0)
    throw n(
      t,
      `${s} is exported as "${a}", which is not a function declared at the top of this file`,
    );
  if (r.assigned.has(a)) throw n(t, `${s} ("${a}") is assigned to elsewhere`);
  return p;
}
function Pe(e, t, o) {
  let { names: r, refuse: n } = e.scanned,
    { functions: s, assigned: a } = r,
    p = o === "default" ? "the default export" : o;
  function f(g, h) {
    if (a.has(g)) throw n(h, `${p} ("${g}") is assigned to elsewhere`);
  }
  if (t.type === "ExportDefaultDeclaration" && o === "default") {
    let { declaration: g } = t;
    if (g.type === "FunctionDeclaration") {
      if (g.id !== null) f(g.id.name, g);
      return g;
    }
    if (g.type === "FunctionExpression" || g.type === "ArrowFunctionExpression") return g;
    let x = g.type === "Identifier" ? s.get(g.name) : void 0;
    if (x === void 0 || g.type !== "Identifier")
      throw n(g, `${p} is something other than a function declared at the top of this file`);
    return (f(g.name, g), x);
  }
  if (t.type !== "ExportNamedDeclaration") return;
  let { declaration: c } = t;
  if (c?.type === "FunctionDeclaration" && c.id.name === o) return (f(o, c), c);
  if (c?.type === "VariableDeclaration") {
    for (let g of c.declarations)
      if (g.id.type === "Identifier" && g.id.name === o) {
        let { init: S } = g;
        if (
          c.kind === "const" &&
          (S?.type === "FunctionExpression" || S?.type === "ArrowFunctionExpression")
        )
          return S;
        throw n(g, `${p} is exported as something other than a const function`);
      }
  }
  if (Ae(c).includes(o))
    throw n(
      t,
      `${p} is exported as something other than a function declared at the top of this file`,
    );
  let u = t.specifiers.find((g) => _Ie(g.exported) === o);
  return u !== void 0 && t.source === null ? Oe(e, u, o) : void 0;
}
function ae(e, t, o) {
  let { linked: r } = e,
    n = K(e),
    s = n.named.get(t),
    a = n.namespaces.get(t);
  if (a !== void 0)
    throw r.scanned.refuse(
      a,
      `${t === "default" ? "the default export" : t} is the namespace of "${String(a.source.value)}" (export * as), not a function`,
    );
  let p = n.listed.get(t),
    f = s?.type === "ExportNamedDeclaration" ? s.source : null;
  if (p !== void 0 && f !== null && f !== void 0) return o(Ne(e, String(f.value), t), _Ie(p.local));
  if (p !== void 0) return { fn: Oe(r, p, t), linked: r };
  let u = s?.type === "ExportNamedDeclaration" ? s.declaration : void 0,
    y = u?.type === "VariableDeclaration";
  M(e, y ? u.declarations.length : 0);
  let g = s === void 0 ? void 0 : Pe(r, s, t);
  return g === void 0 ? void 0 : { fn: g, linked: r };
}
var Re = (e, t, o) => {
  e.set(t, (e.get(t) ?? new Set()).add(o));
};
function Te(e) {
  let { scan: t, linked: o } = e,
    r = t.exportTables.get(o);
  if (r !== void 0) return r;
  let n = new Map(),
    s = new Map(),
    a = [],
    p = new Set([o]),
    f = [o];
  for (let l = f.pop(); l !== void 0; l = f.pop()) {
    let u = K({ scan: t, linked: l }),
      y = l === o ? [] : [...u.named.keys(), ...u.namespaces.keys()];
    if ((M(e, u.stars.length + y.length + 1), u.foreign.length > 0)) a.push(l);
    for (let g of y) if (g !== "default") n.set(g, (n.get(g) ?? new Set()).add(l));
    for (let g of u.stars) if ((Re(s, g.to, g), !p.has(g.to))) p.add(g.to), f.push(g.to);
  }
  let c = { givers: n, parents: s, wild: a };
  return (t.exportTables.set(o, c), c);
}
function Gt(e, t) {
  let o = Te(e),
    r = new Map(),
    n = new Set(),
    s = [...(o.givers.get(t) ?? []), ...o.wild];
  for (let a = s.pop(); a !== void 0; a = s.pop()) {
    let f = n.has(a) ? [] : [...(o.parents.get(a) ?? [])];
    n.add(a), M(e, f.length + 1);
    for (let c of f) Re(r, c.from, c), s.push(c.from);
  }
  return r;
}
function Kt(e, t, o) {
  let { scan: r } = e,
    n = Gt(e, t),
    s = new Set();
  function a(p) {
    let f = { scan: r, linked: p },
      c = K(f),
      l = s.has(p);
    if ((s.add(p), M(e, 1), l)) return;
    if (c.named.has(t)) return ae(f, t, o);
    let u = c.namespaces.get(t),
      g = [
        ...[...(u === void 0 ? [] : [u]), ...c.foreign].map((S) => ({ statement: S, to: void 0 })),
        ...(n.get(p) ?? []),
      ].toSorted((S, x) => S.statement.start - x.statement.start),
      h;
    M(e, g.length);
    for (let { statement: S, to: x } of g) {
      let b =
        S.exported !== null && S.exported !== void 0
          ? ae(f, t, o)
          : a(x ?? Ne(f, String(S.source.value), t).linked);
      if (b !== void 0 && h !== void 0 && b.fn !== h.fn)
        throw p.scanned.refuse(
          S,
          `${t} is given by more than one \`export *\` of this file, each from a different declaration: the engine binds neither`,
        );
      h = b ?? h;
    }
    return h;
  }
  return a(e.linked);
}
function Wt(e, t, o) {
  let r = K(e),
    n = r.namespaces.has(t);
  if (r.named.has(t) || (t === "default" && n)) return ae(e, t, o);
  if (t === "default") return;
  let a = Te(e),
    p = a.givers.get(t) ?? new Set(),
    [f] = p;
  if (!(!n && a.wild.length === 0 && p.size <= 1)) return Kt(e, t, o);
  if (f === void 0) return;
  return ae({ scan: e.scan, linked: f }, t, o);
}
function Ze(e, t) {
  let { scan: o, linked: r } = e,
    { exportsOpen: n, exportsUnderWay: s, exportsHeld: a } = o,
    p = o.exportsRead.get(r) ?? new Map(),
    f = a.get(r) ?? new Map(),
    c = n.get(r) ?? new Map(),
    l = c.get(t),
    u = f.get(t);
  if (p.has(t)) return p.get(t);
  if (u !== void 0 || l !== void 0) return ((s.lowest = Math.min(s.lowest, l ?? 0)), u?.found);
  let { depth: y, lowest: g } = s;
  M(e, 1),
    (s.depth = y + 1),
    (s.lowest = y),
    n.set(r, c.set(t, y)),
    a.set(r, f),
    o.exportsRead.set(r, p);
  try {
    let h = Wt(e, t, Ze);
    return (s.lowest === y ? p.set(t, h) : f.set(t, { found: h }), h);
  } finally {
    if (((s.lowest = Math.min(g, s.lowest)), (s.depth = y), c.delete(t), y === 0))
      n.clear(), a.clear();
  }
}
function Vt(e, { names: t, refuse: o, what: r }) {
  let n = t.functions.get(e.name);
  if (n === void 0) return;
  if (t.assigned.has(e.name)) throw o(e, `${r} "${e.name}" is assigned to elsewhere`);
  let s = t.shadowOf(e);
  if (s !== void 0)
    throw o(
      s,
      `${r} "${e.name}" is declared more than once in this file: this declaration hides the top-level function where it is used`,
    );
  return n;
}
function V({ scan: e, linked: t }, o, r) {
  let { scanned: n } = t,
    s = Vt(o, { names: n.names, refuse: n.refuse, what: r });
  if (s !== void 0) return { fn: s, linked: t };
  let a = n.imports.get(o.name);
  if (a === void 0)
    throw n.refuse(
      o,
      `${r} "${o.name}" is not a function declared at the top of this file (a function declaration, or a const bound to a function), nor imported from one of the module's own files`,
    );
  if (a.imported === void 0)
    throw n.refuse(o, `${r} "${o.name}" is a namespace import, not a function`);
  if (n.names.assigned.has(o.name)) throw n.refuse(o, `${r} "${o.name}" is assigned to elsewhere`);
  let p = n.names.shadowOf(o);
  if (p !== void 0)
    throw n.refuse(p, `${r} "${o.name}" is declared again in this file, shadowing the import`);
  let f = t.links.get(a.specifier);
  if (f === void 0)
    throw n.refuse(
      o,
      `${r} "${o.name}" is imported from "${a.specifier}", which is not a file of the module's own`,
    );
  let c = Ze({ scan: e, linked: G(e, f) }, a.imported);
  if (c === void 0)
    throw n.refuse(
      o,
      `${r} "${o.name}" is imported from "${a.specifier}", which exports no function of that name: neither its own nor one it re-exports from a file of the module's own`,
    );
  return c;
}
var tt = 8;
function rt(e, t, o, r = 0) {
  let n = ot(e, t);
  if (n?.type !== "ObjectExpression" || r > tt) return {};
  let s = (o.namesRead[r] ??= new Map()),
    a = s.get(n);
  if (a !== void 0) return a;
  let p = {};
  s.set(n, p);
  for (let f of n.properties)
    if (f.type === "SpreadElement") Object.assign(p, rt(f.argument, t, o, r + 1));
    else if (U(f)) continue;
    else if (O(f, "name")) p.name = et(f.value, t);
    else if (O(f, "aliases")) {
      let c = ot(f.value, t),
        l =
          c?.type === "ArrayExpression" &&
          c.elements.length <= tt &&
          c.elements.every((u) => et(u, t) !== void 0);
      p.aliases = l ? c.elements.flatMap((u) => et(u, t) ?? []) : void 0;
    }
  return p;
}
function et(e, t) {
  let o = ot(e ?? void 0, t);
  return o && h6(o);
}
function ot(e, t) {
  let o = e;
  try {
    for (let r = 0; o?.type === "Identifier" && r < tt; r++) o = B(o, t)?.init;
  } catch (r) {
    if (r instanceof wHn) return;
    throw r;
  }
  return o;
}
function He(e, t, o, r) {
  let [n] = o.arguments,
    s = rt(n, r, e),
    { name: a, aliases: p = [] } = s,
    f = e.registers.get(t) ?? new Set();
  e.registers.set(t, f);
  for (let l of [a ?? "", ...p]) nVe.test(l) ? f.add(l) : e.unreadRegisters.add(t);
  let c = n?.type === "ObjectExpression" && !n.properties.some(U);
  if (
    !c ||
    n.properties.some(
      (l) =>
        O(l, "__proto__") ||
        (O(l, "aliases") &&
          !(s.aliases !== void 0 && l.type === "Property" && l.value.type === "ArrayExpression")),
    )
  )
    e.unreadRegisters.add(t);
  if (t !== "command") return;
  if (
    (c && a !== void 0 ? e.registeredCommands.add(a) : e.unreadCommands.add(o),
    !c ||
      n.properties.some(
        (l) =>
          O(l, "__proto__") ||
          (O(l, "isUnnamed") &&
            !(l.type === "Property" && l.value.type === "Literal" && l.value.value === !1)),
      ))
  )
    e.unnamedCommands.add(o);
  for (let l of p) e.registeredAliases.add(l);
}
function Me(e, t) {
  let r = (e?.type === "ObjectExpression" ? e.properties : []).filter((n) => kEe(n) === "lasts");
  for (let n of r)
    if (n.type !== "Property" || h6(n.value) !== "transcript")
      throw t(n, 'lasts takes the literal "transcript", at the call');
  return r.length > 0;
}
function nt(e, { call: t, spelling: o, named: r, consts: n }, s) {
  let a = `${r.plugin}\x00${r.key}`,
    p = o === "state.get";
  if (((p ? e.stateReads : e.stateWrites).set(a, r), !p && Me(t.arguments[2], s.refuse)))
    e.stateKept.set(a, r);
  e.stateCalls.add(t);
  for (let f of n) e.stateConsts.add({ followed: f, spelling: o, scanned: s });
}
var Yt = {
  VariableDeclarator: "bound to a name",
  AssignmentExpression: "assigned",
  SpreadElement: "spread",
  ReturnStatement: "returned",
  ArrowFunctionExpression: "returned",
  Property: "put in an object",
  ArrayExpression: "put in an array",
  ChainExpression: "optionally chained",
  TemplateLiteral: "put in a template",
};
function it(e, t) {
  if (!(e.type === "CallExpression" || e.type === "NewExpression"))
    return Yt[e.type] ?? `used in a ${e.type}`;
  return e.callee === t ? "called" : "passed as an argument";
}
var j = "plugin";
function zt(e, t, o) {
  let [r] = e.arguments,
    s = r !== void 0 && r.type !== "SpreadElement" ? h6(r) : void 0;
  if (s === void 0)
    throw o(
      r ?? e,
      `$.${t} takes a literal name as its first argument, so the variables a module reads and writes can be listed (got ${Wsn(r)})`,
    );
  return s;
}
var st = (e, t) => e?.type === "MemberExpression" && e.object === t && !e.computed && !e.optional;
function qt(e, t) {
  let [o] = e.arguments,
    r = Object.fromEntries(
      (o?.type === "ObjectExpression" ? o.properties : []).map((s) => [
        kEe(s),
        s.type === "Property" ? h6(s.value) : void 0,
      ]),
    ),
    n = { plugin: r.plugin, component: r.component };
  if (!Dz(n))
    throw t(
      o ?? e,
      "$.ui.render's plugin and component are string literals, and the component opens lowercase",
    );
  return n;
}
var Xt = ({ placed: e, starts: t }, o) =>
  e.slice(QZo(t, o.start), QZo(t, o.end)).toSorted((r, n) => r.at - n.at);
function Qt({ read: e, binding: t }, { consts: o, names: r, parentOf: n, refuse: s }, a) {
  let { scope: p } = t,
    { name: f } = e,
    c = r.writtenShadowOf(e),
    l = p.type === "Program" ? o.exporting.get(f) : void 0;
  if (l !== void 0) return l;
  let u = (o.counted(f).owned.get(c) ?? []).filter(
    (x) => x.use.start >= p.start && x.use.start < p.end,
  );
  if (!u.some((x) => x.use === e))
    throw s(
      e,
      `the scan lost track of this read of "${f}" and cannot show that every use of the const is a plain read. This is a fault of the scan, not of the module, which is refused rather than passed`,
    );
  let g = u.find((x) => !qii(x.use, n, a)),
    h = Xt(o.apart(f)(a), p).at(0);
  return h !== void 0 && (g === void 0 || h.at < g.at) ? h.use : g?.use;
}
function Fe(e, t, o = new Set()) {
  if (e.type === "Identifier") {
    let n = o.has(e.name) ? void 0 : B(e, t),
      s = n === void 0 ? void 0 : Fe(n.init, t, new Set([...o, e.name]));
    return n !== void 0 && s !== void 0
      ? { ...s, consts: [{ read: e, binding: n }, ...s.consts] }
      : void 0;
  }
  if (e.type !== "ObjectExpression") return;
  let r = { consts: [] };
  for (let n of e.properties) {
    if (n.type === "SpreadElement") {
      let a = Fe(n.argument, t, o);
      if (a === void 0) return;
      r = { ...r, ...a, consts: [...r.consts, ...a.consts] };
      continue;
    }
    let s = kEe(n);
    if (s === void 0 || n.kind !== "init") return;
    if (s === "plugin" || s === "key") {
      let a = h6(n.value);
      if (a === void 0) return;
      r = { ...r, [s]: a };
    } else if (s === "id") r = { ...r, id: h6(n.value) };
  }
  return r;
}
function J(e, t, o = new Set()) {
  if (e.type === "Identifier" && o.has(e.name)) return;
  let n = e.type === "Identifier" ? B(e, t.scanned) : void 0;
  if (n !== void 0 && n.init.type !== "ObjectExpression" && e.type === "Identifier")
    return J(n.init, t, new Set([...o, e.name]));
  if (e.type !== "CallExpression") {
    let u = Fe(e, t.scanned);
    return u && [{ ...u, key: xWo(u) }];
  }
  let a = t.libraryHelper(e),
    [p] = e.arguments;
  if ((a === "atom" || a === "memberOf") && p !== void 0 && p.type !== "SpreadElement")
    return J(p, t, o);
  if (a !== "derive" || p?.type !== "ArrayExpression") return;
  let c = p.elements.map((u) => (u !== null && u.type !== "SpreadElement" ? J(u, t, o) : void 0));
  return c.every((u) => u !== void 0) ? c.flat() : void 0;
}
function Jt(e, t, { refuse: o, scanned: r, libraryHelper: n }) {
  let [s] = e.arguments,
    a = s !== void 0 && s.type !== "SpreadElement",
    [p, ...f] = (a ? J(s, { scanned: r, libraryHelper: n }) : void 0) ?? [],
    { plugin: c, key: l, consts: u = [] } = p ?? {};
  if (!(f.length === 0 && c !== void 0 && l !== void 0))
    throw o(
      s ?? e,
      `$.${t} takes a reference whose plugin and key are string literals ({ plugin: "p", key: "k" }, written there or in a const of this file; only id may be computed, and not a gate's), so the values a module reads and writes can be listed (got ${Wsn(s)})`,
    );
  return { call: e, spelling: t, named: { plugin: c, key: l }, consts: u };
}
var Zt = (e, t) =>
  e?.type === "ObjectExpression"
    ? e.properties.filter((o) => o.type === "Property").findLast((o) => !o.computed && O(o, t))
        ?.value
    : void 0;
function eo(e) {
  let t = Zt(Zt(e.arguments[0], "message"), "name"),
    o = t && h6(t);
  return RY(o) === void 0 ? void 0 : o;
}
function at(
  e,
  t,
  {
    refuse: o,
    parentOf: r,
    scanned: n,
    record: s,
    recordEnv: a,
    recordRowName: p,
    recordRegister: f,
    recordWasm: c,
    recordUrl: l,
    recordState: u,
    recordRender: y,
    libraryHelper: g,
    bind: h,
    follow: S,
  },
) {
  let x = e,
    k = r(x);
  while (k?.type === "AwaitExpression") (x = k), (k = r(x));
  if (k === void 0) throw o(e, "$ stands alone");
  if (k.type === "MemberExpression" && k.object === x) {
    if (k.computed || k.optional) throw o(k, "a computed or optional member access on $");
    let w = k.property;
    if (w.type !== "Identifier") throw o(k, "a member access on $ that is not a name");
    if (w.name === j) {
      let St = r(k);
      if (st(St, k) && St.property.type === "Identifier") return;
      throw o(k, `$.${j} is used other than as $.${j}.name or $.${j}.root`);
    }
    let E = r(k);
    if (!st(E, k) || E.property.type !== "Identifier")
      throw o(k, `$.${w.name} is used as a value (a noun of $ bound, passed or read)`);
    let v = r(E);
    if (v?.type !== "CallExpression" || v.callee !== E || v.optional)
      throw o(
        E,
        `$.${w.name}.${E.property.name} is used as a value (an event of $ bound, passed or read) instead of called`,
      );
    let P = `${w.name}.${E.property.name}`;
    if ((s(P, v), nfa(P))) a(P, zt(v, P, o));
    if (
      E.property.name === "register" &&
      (w.name === "command" || w.name === "tool" || w.name === "agent")
    )
      f(w.name, v);
    if (P === "ui.render") y(qt(v, o));
    if (P === zue) c(v);
    let wt = P === "session.append" && eo(v);
    if (wt) p(wt);
    if (vWo.includes(P) || P === nZn) l(P, v);
    if (cNt(P)) u(Jt(v, P, { refuse: o, scanned: n, libraryHelper: g }));
    return;
  }
  if (k.type === "CallExpression" && e.type === "Identifier") {
    let w =
        t === "parameter" &&
        x === e &&
        k.callee !== x &&
        !k.optional &&
        k.callee.type === "Identifier",
      E = w ? g(k) : void 0;
    if ((E === "read" || E === "update") && k.arguments[0] === e) return;
    if (E !== void 0)
      throw o(
        e,
        `$ is passed to the state library's ${E} other than as the first argument of read($, source) or update($, target, fn)`,
      );
    if (w) {
      S(k, e);
      return;
    }
  }
  if (t === "parameter")
    throw o(x, `$ itself is ${it(k, x)} (bound, passed, spread, returned or read)`);
  if (k.type === "SpreadElement") {
    if (r(k)?.type === "ObjectExpression") return;
    throw o(k, "the value of next(e) at engine.create is spread other than into an object literal");
  }
  if (k.type === "ReturnStatement" || (k.type === "ArrowFunctionExpression" && k.body === x))
    return;
  if (k.type === "VariableDeclarator" && k.init === x) {
    let w = r(k);
    if (w?.type !== "VariableDeclaration" || w.kind !== "const")
      throw o(k, "the value of next(e) at engine.create is bound with let or var (const only)");
    let { id: N } = k;
    if (N.type === "Identifier") {
      h.dollar(N);
      return;
    }
    if (N.type === "ObjectPattern") {
      for (let v of N.properties)
        if (v.type === "RestElement") {
          if (v.argument.type !== "Identifier")
            throw o(v, "a rest of next(e) at engine.create that is not a plain name");
          h.dollar(v.argument);
        } else if (v.value.type === "Identifier" && !v.computed) h.unread(v.value);
        else
          throw o(
            v,
            "a destructuring of next(e) at engine.create with a nested pattern, a default or a computed key",
          );
      return;
    }
    throw o(N, "the value of next(e) at engine.create is destructured into an array");
  }
  throw o(x, `the value of next(e) at engine.create is ${it(k, x)}`);
}
var Le = "engine.create";
function $e(e, t, o) {
  let { refuse: r } = o;
  for (let { name: n, declaration: s, origin: a } of t) {
    for (let p of Jes(e, n))
      if (p !== s) throw r(p, `"${n}" (which holds $) is declared again (shadowed)`);
    for (let p of tVe(e, n)) at(p, a, o);
  }
}
function to(e, t, o) {
  let { refuse: r } = o;
  if (e.type !== "ArrowFunctionExpression")
    for (let p of tVe(e, "arguments", "own"))
      throw r(p, '"arguments" is read inside a function handed $ (it holds $)');
  let n = e.params.at(-1);
  if (n?.type === "RestElement" && t >= e.params.length - 1)
    throw r(n, "$ is passed into a rest parameter");
  let a = e.params[t];
  if (a === void 0) return;
  if (a.type !== "Identifier")
    throw r(a, "the parameter that receives $ is not a plain name (a pattern or a default)");
  $e(e, [{ name: a.name, declaration: a, origin: "parameter" }], {
    ...o,
    bind: {
      dollar: (p) => {
        throw r(p, "next(e) is bound outside an engine.create hook");
      },
      unread: (p) => {
        throw r(p, "next(e) is bound outside an engine.create hook");
      },
    },
  });
}
var Y = (e) => e.arguments.find((t) => t.type === "SpreadElement");
function pt(e, t = e.linked) {
  let { scan: o, linked: r } = e,
    { scanned: n } = r,
    { refuse: s } = n,
    a = (p, f) => {
      let { callee: c } = p;
      if (c.type !== "Identifier")
        throw s(c, "$ is passed to something other than a named function");
      let l = Y(p);
      if (l !== void 0) throw s(l, "$ is passed in a call with a spread argument");
      if (!(n.names.functions.has(c.name) || n.imports.has(c.name)))
        throw s(
          c,
          `$ is passed to "${c.name}", which is not a function declared at the top of this file (a function declaration, or a const bound to one), nor one imported from a file of the module's own; $ is followed nowhere else`,
        );
      if (n.imports.has(c.name) && n.names.shadowOf(c) !== void 0)
        throw s(
          c,
          `$ is passed to "${c.name}", a name declared again over this call: the engine may not bind it to the import of that name. Rename one of the two`,
        );
      let { fn: g, linked: h } = V(e, c, "the function handed $"),
        S = h.scanned;
      if (g.type !== "FunctionDeclaration" && (h !== t || r !== t))
        throw s(
          c,
          `$ is passed to "${c.name}", a name bound to a function expression, outside the hook's own file: past an import $ is followed only into a function declaration (function ${c.name}($) { ... }), which a bundle of the module keeps as written`,
        );
      let k = p.arguments.indexOf(f),
        b = o.helpers.get(g) ?? new Set();
      if (b.has(k)) return;
      b.add(k),
        o.helpers.set(g, b),
        to(g, k, {
          refuse: S.refuse,
          parentOf: S.parentOf,
          scanned: S,
          record: (w, E) => {
            o.calls.add(w),
              o.callSites.set(E, w),
              o.via.set(w, (o.via.get(w) ?? new Set()).add(c.name));
          },
          recordTo: (w) => {
            o.nextTo.add(w);
          },
          recordEnv: (w, E) => {
            ve(o, w).add(E);
          },
          recordRegister: (w, E) => {
            He(o, w, E, S);
          },
          recordWasm: (w) => {
            o.wasmCalls.set(w, S);
          },
          recordUrl: (w, E) => {
            o.urlCalls.set(E, { spelling: w, scanned: S });
          },
          recordRowName: (w) => {
            o.rowNames.add(w);
          },
          recordState: (w) => {
            nt(o, w, S);
          },
          recordRender: (w) => {
            o.renders.set(`${w.component} ${w.plugin}`, w);
          },
          libraryHelper: (w) => Q(S, w),
          follow: h === r ? a : pt({ scan: o, linked: h }, t),
        });
    };
  return a;
}
function Vn(e) {
  let t = new Set(),
    o = { state: e.stateCalls, library: e.libraryCalls };
  for (let { followed: r, spelling: n, scanned: s } of e.stateConsts) {
    let { init: a } = r.binding;
    if (t.has(a)) continue;
    t.add(a);
    let p = Qt(r, s, o);
    if (p !== void 0)
      throw s.refuse(
        p,
        `the const ${r.read.name}, read as the reference of a $.${n} call, is also written through, handed on or exported here, and const does not freeze: what it holds at the call could not be listed. Use it only as the reference of $.state calls, as a source of the state library's functions imported from "claude-code", and in a spread into an object literal ({ ...${r.read.name}, id }), or write the reference at the call`,
      );
  }
}
function Yn(e) {
  let t = new Set([...e.registered.keys(), ...e.helpers.keys()]),
    o = [...e.registered.values()].some((r) => r.engineCreate);
  for (let { scanned: r, library: n } of e.graph.files.values()) {
    let { functionOf: s } = r.climbs,
      a = (p) => p !== void 0 && (t.has(p) || a(s(p)));
    Xw(r.program, ({ node: p }) => {
      let f = p.type === "CallExpression",
        c = f ? Q(r, p) : void 0;
      if (c === void 0 || !f) return;
      e.libraryCalls.set(p, c);
      let l = n && s(p);
      if (l !== void 0 && !o && !a(l)) return;
      let u = c === "read" || c === "update",
        y = u ? p.arguments[1] : p,
        h =
          y !== void 0 && y.type !== "SpreadElement"
            ? J(y, { scanned: r, libraryHelper: (b) => Q(r, b) })
            : void 0,
        S = h?.every(({ plugin: b, key: w }) => b !== void 0 && w !== void 0);
      if (h === void 0 || S !== !0)
        throw r.refuse(
          y ?? p,
          `the state library's ${c} takes a source the scan can read: a reference whose plugin and key (a gate's id too) are string literals, or what atom, memberOf or derive (imported from "claude-code") made of one, written there or in a const of this file, so the values a module reads and writes can be listed`,
        );
      let x = c === "update" ? "state.set" : "state.get",
        k = c === "update" && Me(p.arguments[3], r.refuse);
      for (let { plugin: b = "", key: w = "", consts: E } of h) {
        let N = `${b}\x00${w}`;
        if ((e.stateReads.set(N, { plugin: b, key: w }), c === "update"))
          e.stateWrites.set(N, { plugin: b, key: w });
        if (k) e.stateKept.set(N, { plugin: b, key: w });
        for (let v of E) e.stateConsts.add({ followed: v, spelling: x, scanned: r });
      }
      if (u) e.calls.add("state.get");
      if (c === "update") e.calls.add("state.set");
    });
  }
}
function le({ call: e, scanned: t, what: o, holder: r }) {
  let { endOf: n, functionOf: s } = t.climbs,
    a = n(e);
  if (a === void 0) return;
  let { value: p, parent: f } = a;
  if (
    !(
      f.type === "ExpressionStatement" ||
      ((f.type === "ReturnStatement" || (f.type === "ArrowFunctionExpression" && f.body === p)) &&
        s(p) === r)
    )
  )
    throw t.refuse(
      p,
      `the value of ${o} is kept (assigned, passed, read, or returned from a nested function); it takes .catch(handler) where it is called and nothing else`,
    );
}
function ro(e) {
  return {
    argumentsRead: e.type === "ArrowFunctionExpression" ? [] : tVe(e, "arguments", "own"),
    names: AUa(e),
  };
}
function ft(e, t) {
  let o = e.holderNames.get(t);
  if (o !== void 0) return o;
  let r = ro(t);
  return (e.holderNames.set(t, r), r);
}
function Ce(e, { fn: t, what: o, event: r, engineCreate: n }) {
  let { scan: s, linked: a } = e,
    p = t.type === "FunctionExpression" || t.type === "ArrowFunctionExpression",
    f = t.type === "Identifier",
    c = p ? { fn: t, linked: a } : f ? V(e, t, o) : void 0;
  if (c === void 0) throw a.scanned.refuse(t, `${o} is not a function literal or the name of one`);
  let l = c.fn.async === !0 && c.fn.generator === !0,
    u = hJo(r);
  if (u && !l)
    throw a.scanned.refuse(
      t,
      `${o} on "${r}" is not an async generator: ${r} streams, so it takes async function* ($, e, next) { ... }, which yields the chunks and returns the result`,
    );
  if (!u && l && !G7(r))
    throw a.scanned.refuse(
      t,
      `${o} on "${r}" is an async generator: only a streaming event named as itself (${ets.join(", ")}) takes one; this pattern takes ($, e, next) => result`,
    );
  s.registered.set(c.fn, {
    linked: c.linked,
    patterns: new Set(s.registered.get(c.fn)?.patterns).add(r),
    engineCreate: s.registered.get(c.fn)?.engineCreate === !0 || n,
  });
}
function no(e, { call: t, event: o, onName: r, holder: n }) {
  let { scanned: s } = e.linked,
    { parentOf: a, refuse: p } = s,
    f = o === Le ? t : re(t, e.linked),
    c = a(f),
    l = `${r}("${o}")`;
  if (c?.type !== "MemberExpression" || c.object !== f) {
    le({ call: f, scanned: s, what: l, holder: n });
    return;
  }
  if (
    !(!c.computed && !c.optional && c.property.type === "Identifier" && c.property.name === "catch")
  )
    throw p(
      c,
      `${l} is read for something other than .catch; a registration has .catch(handler) and nothing else`,
    );
  let y = a(c);
  if (!(y?.type === "CallExpression" && y.callee === c && !y.optional))
    throw p(c, `${l}.catch is read without being called`);
  if (o === Le)
    throw p(
      y,
      `${l}.catch(): an engine.create hook has no budget and its failure fails the load; .catch does not apply`,
    );
  let h = Y(y);
  if (h !== void 0) throw p(h, `${l}.catch() is called with a spread argument`);
  let [S, ...x] = y.arguments;
  if (S === void 0 || x.length > 0)
    throw p(y, `${l}.catch() takes (handler); got ${y.arguments.length} argument(s)`);
  Ce(e, { fn: S, what: "the .catch handler", event: o, engineCreate: !1 });
  let k = a(y);
  if (k?.type === "MemberExpression" && k.object === y)
    throw p(k, `${l}.catch(...) is followed by another member; a registration takes one .catch`);
  le({ call: y, scanned: s, what: `${l}.catch()`, holder: n });
}
function io(e, t, o) {
  let r = Y(e);
  if (r !== void 0) throw t(r, `${o}() is called with a spread argument`);
  let [n, ...s] = e.arguments;
  if (n === void 0 || s.length === 0 || s.length > 2)
    throw t(
      e,
      `${o}() takes (event, hook) or (event, matcher, hook); got ${e.arguments.length} argument(s)`,
    );
  let p = h6(n);
  if (p === void 0) throw t(n, `the event name passed to ${o}() is not a string literal`);
  let f = Esn(p);
  if (f !== void 0) throw t(n, f);
  let c = TTt(p) || G$e(p) || G7(p),
    l = tts(p),
    u = l !== void 0 && !G$e(l) && !G7(l);
  if (!c || u) throw t(n, `"${l ?? p}" is not an event`);
  let y = s.at(-1);
  if (y === void 0) throw t(e, `${o}() takes (event, hook); got no hook`);
  return { event: p, hook: y, matcher: s.length === 2 ? s[0] : void 0 };
}
function so(e, t) {
  let { call: o, onName: r, holder: n, position: s } = t,
    { scan: a, linked: p } = e,
    { scanned: f } = p,
    { event: c, hook: l, matcher: u } = io(o, f.refuse, r),
    y = u !== void 0,
    g = TTt(c),
    h = a.unmatched.get(c);
  if (h !== void 0 && (!y || g))
    throw f.refuse(
      o,
      `${r}("${c}") is registered twice${y ? "" : " without a matcher"}; the first is at ${h}`,
    );
  if (!y || g) a.unmatched.set(c, `${f.file}:${f.lineAt(o.start)}`);
  a.hooks.add(c),
    a.registrations.set(o, { event: c, matcher: u, linked: p, holder: n, position: s }),
    Ce(e, { fn: l, what: "the hook", event: c, engineCreate: c === Le }),
    no(e, { ...t, event: c });
}
function ct(e, t, o, r) {
  let { scan: n, linked: s } = e,
    { held: a = "on", holders: p = n.holders } = r ?? {},
    f = p.get(t) ?? new Set();
  if (f.has(o)) return;
  if ((f.add(o), p.set(t, f), r === void 0)) n.holderFiles.set(t, s);
  let { refuse: c } = s.scanned,
    l = ft(n, t);
  for (let y of l.argumentsRead)
    throw c(y, `"arguments" is read inside a function that holds ${a}`);
  let u = t.params[o];
  if (u === void 0) {
    let y = t.params.at(-1);
    if (y?.type === "RestElement") throw c(y, `${a} is passed into a rest parameter`);
    return;
  }
  if (u.type !== "Identifier") throw c(u, `the parameter that receives ${a} is not a plain name`);
  si(e, { fn: t, position: o, onParam: u }, r);
}
function si(e, { fn: t, position: o, onParam: r }, n) {
  let { scan: s, linked: a } = e,
    { scanned: p } = a,
    { refuse: f, parentOf: c } = p,
    l = ft(s, t),
    u = r.name;
  for (let y of l.names.declared.get(u) ?? [])
    if (y !== r) throw f(y, `"${u}" is declared again (shadowed)`);
  for (let y of l.names.read.get(u) ?? []) {
    let g = c(y);
    if (g?.type !== "CallExpression" || g.optional)
      throw f(
        y,
        `"${u}" is used other than as a call or an argument to a function of the module's own (bound, spread or read)`,
      );
    if (g.callee === y) {
      n === void 0 ? so(e, { call: g, onName: u, holder: t, position: o }) : n.called(a, g, u);
      continue;
    }
    if (g.callee.type !== "Identifier")
      throw f(
        g.callee,
        `"${u}" is passed to something other than a function named at the top of this file or imported from one of the module's own files`,
      );
    let h = Y(g);
    if (h !== void 0) throw f(h, `"${u}" is passed in a call with a spread argument`);
    if (n === void 0) le({ call: g, scanned: p, what: `${g.callee.name}(${u})`, holder: t });
    let S = V(e, g.callee, "the callee"),
      x = g.arguments.indexOf(y);
    if (n === void 0)
      s.holderCalls.add({ call: g, callee: S.fn, position: x, caller: t, callerPosition: o });
    ct({ scan: s, linked: S.linked }, S.fn, x, n);
  }
}
var po = (e, t, o) => ({
  graph: e,
  pluginName: t,
  register: o,
  hooks: new Set(),
  registrations: new Map(),
  holderCalls: new Set(),
  holderFiles: new Map(),
  unmatched: new Map(),
  calls: new Set(),
  callSites: new Map(),
  nextTo: new Set(),
  toUserOn: new Set(),
  envReads: new Set(),
  envWrites: new Set(),
  rowNames: new Set(),
  registeredCommands: new Set(),
  unreadCommands: new Set(),
  unnamedCommands: new Set(),
  registeredAliases: new Set(),
  registers: new Map(),
  unreadRegisters: new Set(),
  namesRead: [],
  verbs: new Map(),
  renders: new Map(),
  wasmCalls: new Map(),
  urlCalls: new Map(),
  stateReads: new Map(),
  stateWrites: new Map(),
  stateKept: new Map(),
  stateCalls: new Set(),
  libraryCalls: new Map(),
  stateConsts: new Set(),
  direct: new Set(),
  via: new Map(),
  helpers: new Map(),
  exportsRead: new Map(),
  exportsOpen: new Map(),
  exportsUnderWay: { depth: 0, lowest: 0 },
  exportsHeld: new Map(),
  exportSteps: { taken: 0 },
  ownExports: new Map(),
  exportTables: new Map(),
  registered: new Map(),
  holders: new Map(),
  holderNames: new Map(),
});
function fo(e, t) {
  for (let o of e.scanned.program.body) {
    let r = Pe(e, o, t);
    if (r !== void 0) return r;
  }
  return;
}
function co(e, t, o = "") {
  let r = fo(e, t);
  if (r !== void 0) return r;
  let { program: n, refuse: s } = e.scanned,
    a = t === "default" ? "the default export" : t,
    p = vUd(e, t);
  if (p !== void 0) throw s(p.specifier, `${a} is re-exported from another file`);
  let f = n.body.find((c) => c.type === "ExportAllDeclaration");
  if (f !== void 0)
    throw s(
      f,
      `${a} is not exported here by name; what \`export *\` re-exports from another file is not followed`,
    );
  throw s(void 0, `no export named ${a}${o}`);
}
var lo = (e) => co(e, "register", " (export function register(on, options) {...})");
function mo(e, t) {
  let o = G({ graph: e, pluginName: t }, e.entry),
    r = lo(o),
    n = po(e, t, r);
  return (ct({ scan: n, linked: o }, r, 0), n);
}
function lt(e, { refuse: t }) {
  if (e.type !== "ObjectPattern")
    throw t(e, "next is destructured other than into an object pattern of plain keys");
  for (let o of e.properties) {
    if (o.type === "RestElement") throw t(o, "a rest of next (it holds next.to)");
    if (!(!o.computed && o.key.type === "Identifier"))
      throw t(o, "a computed or quoted key destructured from next");
    if (o.key.type === "Identifier" && o.key.name === "to")
      throw t(
        o,
        `next.to is destructured from next; it is reached only as next.to(e, "<tier>") on the hook's own next`,
      );
  }
}
function uo(e, { refuse: t, parentOf: o, recordTo: r }) {
  if (e.optional) throw t(e, "next.to is reached through optional chaining");
  let n = o(e);
  if (!(n?.type === "CallExpression" && n.callee === e && !n.optional))
    throw t(
      e,
      'next.to is used as a value (bound, passed or read) instead of called as next.to(e, "<tier>")',
    );
  let [a, p, f] = n.arguments;
  if (a === void 0 || a.type === "SpreadElement")
    throw t(n, 'next.to is called without (e, "<tier>") or with a spread');
  if (f !== void 0) throw t(f, 'next.to is called with more than (e, "<tier>")');
  if (!(p?.type === "Literal" && typeof p.value === "string"))
    throw t(
      p ?? n,
      "next.to names its tier other than as a string literal (a variable, a template or an expression)",
    );
  let l = p.value;
  if (!_Jo(l))
    throw t(
      p,
      `next.to names "${String(l)}", which is not a tier a dispatch continues at (user, append, builtin, core)`,
    );
  return (r(l), n);
}
function go({ fn: e, next: t, engineCreate: o }, r) {
  let { refuse: n, parentOf: s } = r;
  if (t.type !== "Identifier") {
    if (o) throw n(t, "the third parameter of an engine.create hook (next) is not a plain name");
    lt(t, r);
    return;
  }
  for (let a of Jes(e, t.name))
    if (a !== t)
      throw n(
        a,
        `"${t.name}" (the continuation) is declared again (shadowed); rename the inner binding`,
      );
  for (let a of tVe(e, t.name)) {
    let p = s(a);
    if (p?.type === "CallExpression" && p.callee === a && !p.optional) {
      if (o) at(p, "next", r);
      continue;
    }
    if (p?.type === "MemberExpression" && p.object === a) {
      if (p.computed) {
        if (
          p.property.type === "Literal" &&
          typeof p.property.value === "string" &&
          p.property.value !== "to"
        )
          continue;
        throw n(p, `a computed member access on "${t.name}" (it may reach next.to)`);
      }
      if (p.property.type === "Identifier" && p.property.name === "to") {
        let l = uo(p, r);
        if (o) at(l, "next", r);
      }
      continue;
    }
    if (o)
      throw n(a, `"${t.name}" is passed on or bound inside an engine.create hook (its value is $)`);
    if (p?.type === "VariableDeclarator" && p.init === a) {
      if (p.id.type === "Identifier")
        throw n(
          p,
          `"${t.name}" (the hook's next) is bound to another name; next.to is reached only on the hook's own next`,
        );
      lt(p.id, r);
      continue;
    }
    if (p?.type === "AssignmentExpression" && p.right === a)
      throw n(
        p,
        `"${t.name}" (the hook's next) is assigned to another name; next.to is reached only on the hook's own next`,
      );
  }
}
function yo(e, { engineCreate: t, takesNoNext: o }, r) {
  let { refuse: n } = r,
    [s, a, p] = e.params;
  if (e.type !== "ArrowFunctionExpression")
    for (let u of tVe(e, "arguments", "own"))
      throw n(u, '"arguments" is read inside a hook (it holds $)');
  let f = [];
  if (s !== void 0) {
    if (s.type !== "Identifier")
      throw n(
        s,
        "the first parameter of a hook ($) is not a plain name (a pattern, a rest or a default)",
      );
    f.push({ name: s.name, declaration: s, origin: "parameter" });
  }
  for (let u of [s, a, p])
    if (u?.type === "RestElement")
      throw n(u, "a hook takes $, e or next into a rest parameter (it would hold next)");
  for (let u of e.params)
    Xw(u, ({ node: y }) => {
      if (y.type === "AssignmentPattern") throw n(y, "a parameter of a hook has a default value");
    });
  let l = {
    ...r,
    bind: {
      dollar: (u) => {
        f.push({ name: u.name, declaration: u, origin: "next" });
      },
      unread: (u) => {
        for (let y of tVe(e, u.name))
          throw n(
            y,
            `"${u.name}", destructured from $ at engine.create, is read (a noun bound to a name); leave it unread or call it as $.noun.event(...)`,
          );
      },
    },
  };
  if (p !== void 0 && o === void 0) go({ fn: e, next: p, engineCreate: t }, l);
  $e(e, f, l);
}
function Ie(e, t) {
  let o = mo(e, t);
  for (let [r, n] of o.registered) {
    let { linked: s, patterns: a } = n;
    yo(r, n, {
      refuse: s.scanned.refuse,
      parentOf: s.scanned.parentOf,
      scanned: s.scanned,
      record: (p, f) => {
        o.calls.add(p), o.callSites.set(f, p), o.direct.add(p);
      },
      recordTo: (p) => {
        if ((o.nextTo.add(p), p === "user")) a.forEach((f) => o.toUserOn.add(f));
      },
      recordEnv: (p, f) => {
        ve(o, p).add(f);
      },
      recordRegister: (p, f) => {
        He(o, p, f, s.scanned);
      },
      recordWasm: (p) => {
        o.wasmCalls.set(p, s.scanned);
      },
      recordUrl: (p, f) => {
        o.urlCalls.set(f, { spelling: p, scanned: s.scanned });
      },
      recordRowName: (p) => {
        o.rowNames.add(p);
      },
      recordState: (p) => {
        nt(o, p, s.scanned);
      },
      recordRender: (p) => {
        o.renders.set(`${p.component} ${p.plugin}`, p);
      },
      libraryHelper: (p) => Q(s.scanned, p),
      follow: pt({ scan: o, linked: s }),
    });
  }
  return (Yn(o), Vn(o), Br(o), o);
}
function De(e) {
  switch (e.type) {
    case "Identifier":
      return `the variable ${e.name}`;
    case "TemplateLiteral":
      return "a template string";
    case "CallExpression":
      return "a call";
    case "ConditionalExpression":
      return "a conditional";
    case "MemberExpression":
      return "a member read";
    case "BinaryExpression":
      return "a concatenation";
    case "SpreadElement":
      return "a spread";
    case "Literal":
      return "regex" in e ? "a RegExp" : `the literal ${e.raw ?? String(e.value)}`;
    default:
      return `a ${e.type}`;
  }
}
var D = ({ onName: e, event: t }) =>
  '"to" is a string literal, or a list of them, from ' +
  PWo.map((o) => `"${o}"`).join(", ") +
  `, written in the call, so the streams a module's hooks stand on can be listed: ${e}("${t}", { to: "collector" }, hook)`;
function ho(e, t) {
  let { onName: o, event: r, refuse: n } = t;
  return (e.type === "ArrayExpression" ? e.elements : [e]).map((s) => {
    if (s === null)
      throw n(e, `${o}("${r}") names its destinations as a list with a hole; ${D(t)}`);
    let a = s.type === "Literal" ? s.value : void 0;
    if (typeof a !== "string")
      throw n(s, `${o}("${r}") names its destination as ${De(s)}; ${D(t)}`);
    if (!eFd(a))
      throw n(
        s,
        `${o}("${r}") names the destination "${a}", which is no telemetry stream; ${D(t)}`,
      );
    return a;
  });
}
function dt(e, t) {
  let { onName: o, event: r, refuse: n } = t;
  if (e === void 0) return PWo;
  switch (e.type) {
    case "ObjectExpression": {
      let s = e.properties.find(
        (c) => c.type === "SpreadElement" || c.computed || c.kind !== "init",
      );
      if (s !== void 0)
        throw n(
          s,
          `${o}("${r}") has a matcher with a spread, a computed key or an accessor, which may set "to" to anything; ` +
            D(t),
        );
      let [a, p] = e.properties.filter((c) => O(c, "to"));
      if (p !== void 0) throw n(p, `${o}("${r}") names "to" twice in one matcher; ` + D(t));
      return a?.type === "Property" ? ho(a.value, t) : PWo;
    }
    case "ArrayExpression":
      return e.elements.flatMap((s) => {
        if (s === null || s.type === "SpreadElement")
          throw n(s ?? e, `${o}("${r}") has a list of matchers with a hole or a spread; ${D(t)}`);
        return dt(s, t);
      });
    default:
      throw n(
        e,
        `${o}("${r}") takes its matcher as ${De(e)}, not an object written in the call; ${D(t)}`,
      );
  }
}
function xo(e) {
  let t = [...e.registrations].filter(([, r]) => gJo(r.event));
  if (t.length === 0) return;
  let o = new Set(
    t.flatMap(([r, { event: n, matcher: s, linked: a }]) =>
      dt(s, {
        onName: r.callee.type === "Identifier" ? r.callee.name : "on",
        event: n,
        refuse: a.scanned.refuse,
      }),
    ),
  );
  return PWo.filter((r) => o.has(r));
}
function ko(e) {
  if (e.wasmCalls.size === 0) return;
  let t = new Map(),
    o = !1;
  for (let [r, n] of e.wasmCalls) {
    let [s] = r.arguments,
      a = s === void 0 ? void 0 : h6(s);
    if (s === void 0 || a === void 0) {
      if (s === void 0 || de(s, n))
        throw n.refuse(
          s ?? r,
          `$.wasm.compile takes a string literal naming a .wasm file of the plugin's own, so the files a module compiles can be listed, or bytes (got ${Wsn(s)})`,
        );
      o = !0;
    } else if (e.graph.isBundle !== !0) {
      let p = rts({ spelled: a, file: n.file, root: e.graph.root });
      if ("problem" in p) throw n.refuse(s, p.problem);
      t.set(p.path, (t.get(p.path) ?? new Set()).add(a));
    }
  }
  return {
    files: [...t.keys()].sort().map((r) => ({ path: r, spellings: [...(t.get(r) ?? [])].sort() })),
    ...(o && { isMadeAtRunTime: o }),
  };
}
function de(e, t) {
  switch (e.type) {
    case "SpreadElement":
    case "Literal":
    case "TemplateLiteral":
    case "BinaryExpression":
      return !0;
    case "ConditionalExpression":
      return de(e.consequent, t) || de(e.alternate, t);
    case "LogicalExpression":
      return de(e.right, t);
    case "Identifier": {
      let o = t.names.declared.get(e.name) ?? [];
      return (
        o.length > 0 &&
        !t.names.assigned.has(e.name) &&
        o.every((r) => {
          let n = t.parentOf(r),
            s = n?.type === "VariableDeclarator" && n.id === r ? n.init : void 0;
          return s !== void 0 && s !== null && s.type !== "Identifier" && de(s, t);
        })
      );
    }
    default:
      return !1;
  }
}
function wo(e, t, o = Ie(e, t)) {
  let r = {},
    n = Rjt("prepend").filter((x) => o.nextTo.has(x)),
    s = o.envReads.size > 0 || o.envWrites.size > 0,
    a = vt(e),
    p = Dt(o),
    f = Ut(o),
    c = xo(o),
    l = ko(o),
    u = At(o),
    y = _t(o),
    g = [...o.registrations].flatMap(([x, k]) => (re(x, k.linked) === x ? [] : [k.event])),
    h = {};
  if (Rt(e)) {
    let x = import.meta.require("/$bunfs/root/chunk-y8xseg9k.js"),
      k = x.shaderModulesOf(e).modules;
    h = { namesShader: !0, ...(k.length > 0 && { shaders: k }) };
  }
  let S = {};
  return {
    hooks: Array.from(o.hooks),
    calls: Array.from(o.calls).sort(),
    ...r,
    ...(f !== void 0 && { runCommands: f }),
    ...(n.length === 0 ? {} : { nextTo: n }),
    ...(Et(e) && { breaksPromptCache: !0 }),
    ...h,
    ...S,
    ...(o.toUserOn.size > 0 && { toUserOn: Array.from(o.toUserOn) }),
    ...(c !== void 0 && { telemetry: c }),
    ...(s && {
      env: { reads: Array.from(o.envReads).sort(), writes: Array.from(o.envWrites).sort() },
    }),
    ...(o.rowNames.size > 0 && { rowNames: [...o.rowNames].sort() }),
    ...(p !== void 0 && { state: p }),
    ...(o.renders.size > 0 && { renders: [...o.renders.values()] }),
    ...(u !== void 0 && { hosts: u }),
    ...(y !== void 0 && { registers: y }),
    ...(o.verbs.size > 0 && {
      verbs: [...o.verbs.values()].sort((x, k) => (x.verb < k.verb ? -1 : 1)),
    }),
    ...(a.length > 0 && { clients: a }),
    ...(l !== void 0 && { wasm: l }),
    ...!1,
  };
}
function me(e, t, o) {
  let r = bt(e),
    n = ATd.get(r);
  if (n !== void 0) return n;
  let s = wo(e, t, o);
  return (ATd.set(r, s), s);
}
import { resolve as Ta, sep as Ha } from "path";
function So(e, t) {
  let o = t === void 0 || TY(t),
    r = Object.values(mu).filter(
      (n) =>
        Tsn(e, n.event, { isBuiltin: !1 }) &&
        (n.event !== "ui.render" ||
          j$e(t, "component", [
            "AbovePrompt",
            "Annotation",
            "BesidePrompt",
            "ContextMenu",
            "Pane",
            "Underlay",
          ])),
    );
  return JUa.flatMap(({ key: n }) => {
    let s = r.some((p) => {
        let f = Njt({ pattern: e, matcher: t }, p.pinnedKeys, { plugin: "" });
        return TY(f) && Array.isArray(f[n]);
      }),
      a = TY(t) && Object.hasOwn(t, n);
    return o && s && !a ? [n] : [];
  });
}
function Be(e, t) {
  let o = re(e, t),
    r = t.scanned.parentOf(o);
  return (
    r?.type === "MemberExpression" &&
    r.object === o &&
    !r.computed &&
    r.property.type === "Identifier" &&
    r.property.name === "catch"
  );
}
function Ue(e, t) {
  let r = t.type === "Identifier" ? e.scanned.names.functions.get(t.name) : t;
  if (
    !(
      r?.type === "FunctionExpression" ||
      r?.type === "ArrowFunctionExpression" ||
      r?.type === "FunctionDeclaration"
    )
  )
    return !0;
  let [, , s] = r.params;
  return (
    (s !== void 0 && (s.type !== "Identifier" || tVe(r, s.name).length > 0)) ||
    tVe(r, "eval").length > 0
  );
}
function bo(e, t, o) {
  let { parentOf: r } = t.linked.scanned,
    n = Be(e, t.linked) ? r(e) : void 0,
    s = n === void 0 ? void 0 : r(n),
    a = [...e.arguments.slice(-1), ...(s?.type === "CallExpression" ? s.arguments : [])],
    p = X(t.matcher) ?? [];
  return (
    t.event === "command.run" &&
    !a.some((f) => Ue(t.linked, f)) &&
    p.length > 0 &&
    p.every((f) => o.has(f))
  );
}
var Eo = 4;
var vo = /^(?!(?:true|false|null|undefined|NaN|Infinity)$)(?![-\d])[\w:@*!$#-]+$/;
var No = 16;
var Ge = 120;
function Ke(e) {
  let t = e.slice(0, Ge),
    o = e.length - t.length,
    r = JSON.stringify(t)
      .replace(/[^\x20-\x7e]/g, (n) => "\\u".concat(n.charCodeAt(0).toString(No).padStart(Eo, "0")))
      .replace(/ {2,}/g, (n) => " ".concat(n.slice(1).replaceAll(" ", "\\u0020")));
  return o === 0 ? r : `${r}[+${o} chars]`;
}
function We(e) {
  return e.length <= Ge && vo.test(e) ? e : Ke(e);
}
var Ao = (e, t) => `/${Ke(e)}/${t}`;
var ue = "?";
function ye(e, t) {
  switch (e.kind) {
    case "scalar":
      return typeof e.value === "string" ? We(e.value) : String(e.value);
    case "regex":
      return Ao(e.pattern, e.flags);
    case "loop":
      return C(e.values.map((o) => ye({ kind: "scalar", value: o }, t))).join("|");
    case "list":
      return e.node.elements.map((o) => (o === null ? "" : ye(L(o, t, e.seen), t))).join("|");
    case "object":
      return `{${Oo(e.node, t, e.seen)}}`;
    case "unread":
      return ue;
  }
}
function Oo(e, t, o) {
  let r = e.properties.map((s) => kEe(s)),
    n = r.lastIndexOf(void 0);
  return e.properties
    .flatMap((s, a) => {
      let p = r[a],
        f = s.type === "Property" ? L(s.value, t, o) : void 0,
        c = p !== void 0 && r.includes(p, a + 1),
        l = p !== void 0 && a < n,
        u = p === void 0 ? ue : We(p),
        y = `${u}=${ue}`,
        g =
          f === void 0 ? `...${ue}` : f.kind === "object" ? `${u}${Po(f, t)}` : `${u}=${ye(f, t)}`;
      return c ? [] : [l ? y : g];
    })
    .join(", ");
}
function Po(e, t) {
  let [o, ...r] = e.node.properties,
    n = r.length === 0 && o?.type === "Property",
    s = n ? kEe(o) : void 0,
    a = n ? L(o.value, t, e.seen) : void 0;
  return s !== void 0 && a?.kind === "object"
    ? `.${We(s)}${Po(a, t)}`
    : ` has {${Oo(e.node, t, e.seen)}}`;
}
var Ki = (e, t, o) => (t === void 0 ? e : `${e}${ye(L(t, o), o)}`);
function Ve(e, t, o = new Set()) {
  if (e.type === "Literal") return e.regex ? (e.value ?? new RegExp("")) : e.value;
  if (e.type === "ArrayExpression")
    return e.elements.map((n) => (n ? Ve(n, t, o) : new RegExp("")));
  if (e.type === "ObjectExpression") {
    if (mJo(e)) return new RegExp("");
    let n = [];
    for (let s of e.properties) {
      let a = kEe(s);
      if (s.type !== "Property" || a === void 0) return new RegExp("");
      n.push([a, Ve(s.value, t, o)]);
    }
    return Object.fromEntries(n);
  }
  if (e.type !== "Identifier" || o.has(e.name)) return new RegExp("");
  let r = be(t, e);
  if (!r) return new RegExp("");
  return Ve(r, t, new Set([...o, e.name]));
}
function Yi(e, t, o) {
  if (e === void 0) return { has: {} };
  let r = { site: t, room: o, values: zii },
    n = mt(e, new Set(), r, 0);
  return n === "past a limit" ? null : n;
}
function mt(e, t, o, r) {
  let { site: n, room: s } = o;
  if (((o.values -= 1), r > Gii || o.values < 0 || s.bytes < 0)) return "past a limit";
  let a = e === null ? void 0 : L(e, n, t);
  switch (a?.kind) {
    case "scalar":
      return To(a.value, s);
    case "regex":
      return fe({ regex: a.pattern, flags: a.flags }, s);
    case "loop":
      return Ro(a.values, s, (p) => To(p, s));
    case "list":
      return Ro(a.node.elements, s, (p) => mt(p, a.seen, o, r + 1));
    case "object": {
      let p = new Map();
      for (let l of a.node.properties) {
        let u = kEe(l);
        if (!(l.type === "Property" && u !== void 0 && u !== kTt && u !== bsn)) return fe(null, s);
        if (
          ((s.bytes -= Buffer.byteLength(ts(u))),
          p.set(u, l.value),
          p.size > o.values || s.bytes < 0)
        )
          return "past a limit";
      }
      let f = {},
        c = fe({ has: f }, s);
      for (let [l, u] of p) {
        let y = mt(u, a.seen, o, r + 1);
        if (y === "past a limit") return y;
        f[l] = y;
      }
      return c;
    }
    case "unread":
    case void 0:
      return fe(null, s);
  }
}
function Ro(e, t, o) {
  let r = [],
    n = fe({ anyOf: r }, t);
  for (let s of e) {
    let a = o(s);
    if (a === "past a limit") return a;
    r.push(a);
  }
  return n;
}
function To(e, t) {
  if (typeof e === "string" && e.length > wsn) return "past a limit";
  let o = typeof e !== "number" || Number.isFinite(e);
  return fe(o ? { is: e } : null, t);
}
function fe(e, t) {
  return ((t.bytes -= Buffer.byteLength(ts(e))), t.bytes < 0 ? "past a limit" : e);
}
function Mo(e, t) {
  let o = we(e, ke(e)),
    r = new Map(),
    n = [],
    s = [],
    a = [];
  for (let [p, f] of e.registrations) {
    let { event: c, matcher: l, linked: u } = f,
      { program: y, parentOf: g, names: h } = u.scanned,
      S = r.get(u) ?? { program: y, parentOf: g, shadowOf: h.shadowOf, isSealed: (F) => o(u, F) };
    r.set(u, S);
    let x = Ki(c, l, S),
      b = (c === "command.run" ? X(l) : void 0) ?? [],
      w = l === void 0 ? void 0 : Ve(l, S),
      E = So(c, w),
      N = E.length === 0,
      v = Qe(e, f);
    if (
      (n.push(N ? x : `${x} (default matcher key: ${E.join(", ")})`),
      a.push({
        registration: x,
        pattern: c,
        matcher: Yi(l, S, t),
        defaultKeys: E,
        hasCatch: Be(p, u),
        isOwnCommand: bo(p, f, e.registeredCommands),
        commands: b,
        namesAlias: b.some((F) => e.registeredAliases.has(F)),
        ...(v?.named?.length === 0 && { hearsNoFact: !0 }),
      }),
      c === "ui.render" && l !== void 0)
    )
      s.push({
        registration: x,
        matcher: w,
        isHookReachingNext: p.arguments.slice(-1).some((F) => Ue(u, F)),
      });
  }
  return { registrations: n, renderMatchers: s, catchReads: a };
}
var Fo = String.raw`[\p{ID_Start}$_][\p{ID_Continue}$\u200C\u200D]*`,
  es = new RegExp(String.raw`^${Fo}\.${Fo}$`, "u");
function vqs(e) {
  if (G$e(e)) return "which is an event of the engine's; name the method otherwise";
  return es.test(e) && !Qii.test(e) ? "which no hook can name" : void 0;
}
var ns = /^[A-Za-z_$][\w$]*$/,
  is = new Set(["nothing", "everything"]),
  ss = 100;
function as(e) {
  if (ns.test(e) && !is.has(e)) return e;
  return `"${e.replace(/["\\]/g, "\\$&").replace(/[^\x20-\x7e]/g, (o) => `\\u${o.charCodeAt(0).toString(16).padStart(4, "0")}`)}"`;
}
function ut(e) {
  let t = Cc(e, ss);
  return t !== e && e.startsWith('"') ? `${t}"` : t;
}
function T(e) {
  return ut(as(e));
}
var fs = new Set(["undefined", "NaN", "Infinity"]),
  cs = new Set(["name", "root"]),
  ls = new Set(["budget", "event", "is", "origin", "signal", "trace"]),
  ds = new Set([
    "copyWithin",
    "fill",
    "pop",
    "push",
    "reverse",
    "shift",
    "sort",
    "splice",
    "unshift",
  ]);
function gt(e, t) {
  let { refuse: o } = t;
  if (e.generator) throw o(e, "a generator");
  if (e.params.length > 3) throw o(e, "a hook with more than ($, e, next)");
  for (let p of e.params)
    if (p.type !== "Identifier") throw o(p, "a parameter that is not a plain name");
  let [r] = [...tVe(e, "arguments", "own"), ...tVe(e, "eval")];
  if (r !== void 0) throw o(r, `a use of ${r.name}`);
  let [, n, s] = e.params;
  if (n !== void 0) vs(e, n, t);
  let a = ms(e, t);
  return n !== void 0 && s !== void 0 ? gs(e, { event: n, next: s }, a, t) : us(a, e, t);
}
function ms(e, { refuse: t }) {
  let { body: o } = e;
  if (o.type !== "BlockStatement") return o;
  let r = [];
  Xw(
    o,
    ({ node: a }) => {
      if (a.type === "ReturnStatement") r.push(a);
    },
    vTt,
  );
  let n = o.body.at(-1),
    [s] = r.filter((a) => a !== n);
  if (s !== void 0) throw t(s, "a return that is not the one last statement of the hook's body");
  if (n?.type !== "ReturnStatement")
    throw t(n ?? o, "a hook whose last statement is not its return");
  if (!n.argument) throw t(n, "a return with no value");
  return n.argument;
}
function us(e, t, o) {
  if (e.type !== "ObjectExpression")
    throw o.refuse(e, "a hook with no next that returns anything but an object literal");
  return { ...$o(e, () => !1, Io(t), o), withheld: "everything" };
}
function gs(e, { event: t, next: o }, r, n) {
  let { parentOf: s, refuse: a } = n,
    p = (b) =>
      b?.type === "CallExpression" &&
      !b.optional &&
      b.callee.type === "Identifier" &&
      b.callee.name === o.name &&
      b.arguments.length === 1 &&
      b.arguments[0]?.type === "Identifier" &&
      b.arguments[0].name === t.name,
    f = (b) => b.type === "AwaitExpression" && p(b.argument);
  Ye(e, o, n);
  let [c, l] = tVe(e, o.name).filter((b) => !ys(b, n));
  if (c === void 0) throw a(o, "a next parameter the hook never calls");
  if (l !== void 0) throw a(l, `${o.name} called or used more than once`);
  let u = s(c);
  if (!p(u)) throw a(c, `${o.name} used as anything but ${o.name}(${t.name})`);
  let y = xs(e, f, n),
    g = y ? (b) => b.type === "Identifier" && b.name === y.name : f;
  if (y === void 0 && !hs(u, r, n))
    throw a(
      c,
      `${o.name}(${t.name}) anywhere but as await ${o.name}(${t.name}) in the hook's one const or its return`,
    );
  if (y !== void 0) ws(e, y.name, r, n);
  let h = y?.withheld ?? [];
  if (g(r) || (y === void 0 && p(r)))
    return { added: [], addedUnlessThere: [], refused: [], withheld: h, streams: [] };
  if (r.type !== "ObjectExpression") throw a(r, "a return of anything but the forms above");
  let S = Io(e);
  if (y !== void 0) S.add(y.name);
  let x = $o(r, g, S, n);
  if (!r.properties.some((b) => b.type === "SpreadElement"))
    throw a(
      r,
      "a return with no spread of the value of next(e); to withhold everything, leave next out of the parameters",
    );
  let [k] = [...x.added, ...x.addedUnlessThere].filter((b) => h.includes(b));
  if (k !== void 0) throw a(r, `${T(k)} both withheld and written`);
  return { ...x, withheld: h };
}
function ys(e, { parentOf: t }) {
  let o = t(e);
  return (
    o?.type === "MemberExpression" &&
    o.object === e &&
    !o.computed &&
    o.property.type === "Identifier" &&
    ls.has(o.property.name)
  );
}
function hs(e, t, { parentOf: o }) {
  let r = o(e);
  if (e === t || r?.type !== "AwaitExpression") return e === t;
  let n = o(r);
  return r === t || (n?.type === "SpreadElement" && o(n) === t);
}
function xs(e, t, o) {
  if (e.body.type !== "BlockStatement") return;
  for (let r of e.body.body)
    if (r.type === "VariableDeclaration" && r.kind === "const" && r.declarations.length === 1) {
      let [n] = r.declarations;
      if (n?.init && t(n.init)) return ks(e, n.id, o);
    }
  return;
}
function ks(e, t, o) {
  let { refuse: r } = o;
  if (t.type === "Identifier") return (Ye(e, t, o), { name: t.name, withheld: [] });
  if (t.type !== "ObjectPattern")
    throw r(t, "a binding of next(e) that is not a name or a destructure");
  let n = t.properties.at(-1);
  if (n?.type !== "RestElement" || n.argument.type !== "Identifier")
    throw r(t, "a destructure of next(e) with no plain rest");
  Ye(e, n.argument, o);
  let s = t.properties.slice(0, -1).map((a) => {
    if (
      a.type !== "Property" ||
      a.computed ||
      !a.shorthand ||
      a.key.type !== "Identifier" ||
      a.value.type !== "Identifier" ||
      a.key.name === "__proto__"
    )
      throw r(a, "a key in the destructure of next(e) that is not a plain name");
    Ye(e, a.value, o);
    let [p] = tVe(e, a.value.name);
    if (p !== void 0) throw r(p, `a read of ${p.name}, which the hook withholds`);
    return a.key.name;
  });
  return { name: n.argument.name, withheld: s };
}
function ws(e, t, o, r) {
  let { parentOf: n, refuse: s } = r,
    a = (f) => {
      let c = n(f);
      return f === o || (c?.type === "SpreadElement" && n(c) === o);
    },
    p = ut(t);
  for (let f of tVe(e, t))
    if (!a(f) && !Ss(f, r))
      throw s(
        f,
        `a use of ${p} other than the return, ${p}.noun.event(...), ${p}.plugin.root and ${p}.plugin.name`,
      );
}
function Ss(e, t) {
  let { parentOf: o } = t,
    r = o(e),
    n = r && o(r);
  if (
    !Lo(r, e) ||
    !Lo(n, r) ||
    r.property.type !== "Identifier" ||
    n.property.type !== "Identifier"
  )
    return !1;
  let s = o(n);
  if (r.property.name !== j)
    return (
      r.property.name !== "__proto__" &&
      n.property.name !== "__proto__" &&
      s?.type === "CallExpression" &&
      s.callee === n &&
      !s.optional
    );
  return cs.has(n.property.name) && !Do(e, t) && !bs(n, s);
}
function bs(e, t) {
  switch (t?.type) {
    case "MemberExpression":
      return t.object === e;
    case "TaggedTemplateExpression":
      return t.tag === e;
    case "CallExpression":
    case "NewExpression":
      return t.callee === e;
    case "VariableDeclarator":
      return t.id.type !== "Identifier";
    case "AssignmentExpression":
      return t.right === e && t.left.type !== "Identifier";
    default:
      return !1;
  }
}
function Lo(e, t) {
  return e?.type === "MemberExpression" && e.object === t && !e.computed && !e.optional;
}
function $o(e, t, o, r) {
  let { refuse: n } = r,
    s = [],
    a = [],
    p = [],
    f = [],
    c = new Set(),
    l = e.properties.findIndex((u) => u.type === "SpreadElement");
  return (
    e.properties.forEach((u, y) => {
      if (u.type === "SpreadElement") {
        if (!t(u.argument)) throw n(u, "a spread of anything but the value of next(e)");
        if (y !== l) throw n(u, "a spread of the value of next(e) more than once");
        return;
      }
      let g = Es(u, r);
      if (c.has(g)) throw n(u, `the key ${T(g)} written twice`);
      if ((c.add(g), !Co(u.value, o)))
        throw n(u.value, `the value of ${T(g)}, which is not an object, a name or a call`);
      (y < l ? a : s).push(g);
      let S = u.value.type === "ObjectExpression" && !Zii(g) ? u.value.properties : [];
      for (let b of S) {
        let w = kEe(b),
          E = w && vqs(`${g}.${w}`);
        if (w && E) p.push(`$.${T(g)}.${T(w)}, ${E}`);
      }
      let x = u.value.type === "ObjectExpression" ? u.value.properties : [u.value],
        k = (b) =>
          b.type === "Property" &&
          !b.computed &&
          b.kind === "init" &&
          b.value.type.endsWith("FunctionExpression");
      for (let b of x.filter(k)) {
        let { name: w, value: E } = Object(b.key);
        if (Object(b.value).async && Object(b.value).generator) f.push(`${g}.${String(w ?? E)}`);
      }
      if (!x.every(k)) f.push(`${g}.*`);
    }),
    { added: s, addedUnlessThere: a, refused: p, streams: f }
  );
}
function Es(e, { refuse: t }) {
  if (e.computed) throw t(e, "a computed key");
  if (e.kind !== "init") throw t(e, "an accessor");
  if (e.method) throw t(e, "a method");
  let { key: o } = e,
    r =
      o.type === "Identifier"
        ? o.name
        : o.type === "Literal" && typeof o.value === "string"
          ? o.value
          : void 0;
  if (r === void 0) throw t(e, "a key that is not a plain name");
  if (r === "__proto__") throw t(e, "a __proto__ key");
  if (r === "then") throw t(e, "a then key");
  return r;
}
function Co(e, t) {
  switch (e.type) {
    case "ObjectExpression":
    case "CallExpression":
    case "NewExpression":
      return !0;
    case "MemberExpression": {
      let o = jo(e);
      return o.type !== "Identifier" || !t.has(o.name);
    }
    case "Identifier":
      return !fs.has(e.name) && !t.has(e.name);
    case "AwaitExpression":
      return Co(e.argument, t);
    default:
      return !1;
  }
}
function jo(e) {
  return e.type === "MemberExpression" ? jo(e.object) : e;
}
function Io(e) {
  return new Set(e.params.flatMap((t) => (t.type === "Identifier" ? [t.name] : [])));
}
function Ye(e, t, { refuse: o }) {
  let [r] = Jes(e, t.name).filter((n) => n !== t);
  if (r !== void 0) throw o(r, `"${t.name}" declared a second time in the hook`);
}
function vs(e, t, o) {
  let { refuse: r } = o,
    [n] = Jes(e, t.name).filter((s) => s !== t && !Ns(s, e, o));
  if (n !== void 0) throw r(n, `"${t.name}" declared a second time in the hook`);
  for (let s of tVe(e, t.name)) if (Do(s, o)) throw r(s, `a write to ${t.name}`);
}
function Ns(e, t, { parentOf: o }) {
  let r = o(e),
    n = r?.type === "FunctionDeclaration" && r.id === e;
  for (let s = n ? o(r) : r; s !== void 0 && s !== t; s = o(s)) if (vTt(s)) return !0;
  return !1;
}
function Do(e, { parentOf: t }) {
  let o = e;
  for (
    let n = t(o);
    n?.type === "ChainExpression" || (n?.type === "MemberExpression" && n.object === o);
    n = t(o)
  )
    o = n;
  let r = t(o);
  switch (r?.type) {
    case "AssignmentExpression":
    case "AssignmentPattern":
    case "ForInStatement":
    case "ForOfStatement":
      return r.left === o;
    case "UpdateExpression":
    case "ArrayPattern":
    case "RestElement":
      return !0;
    case "UnaryExpression":
      return r.operator === "delete";
    case "Property":
      return r.value === o && t(r)?.type === "ObjectPattern";
    case "CallExpression":
      return (
        r.callee === o &&
        o.type === "MemberExpression" &&
        !o.computed &&
        o.property.type === "Identifier" &&
        ds.has(o.property.name)
      );
    default:
      return !1;
  }
}
function _o(e) {
  let [t, o] = [...e.registrations].filter(([, r]) => r.event === Le);
  if (t === void 0) return;
  try {
    if (o !== void 0) {
      let [r, n] = o;
      throw n.linked.scanned.refuse(r, "a second engine.create hook");
    }
    return { isInForm: !0, ...Ps(e, ...t) };
  } catch (r) {
    if (!(r instanceof wHn)) throw r;
    return { isInForm: !1, file: r.file, line: r.line, excerpt: r.excerpt, part: r.construct };
  }
}
function Ps(e, t, { linked: o, matcher: r }) {
  let { refuse: n } = o.scanned;
  if (r !== void 0) throw n(r, "a matcher on the hook");
  let s = t.arguments.at(-1);
  if (s?.type === "Identifier") {
    let a = V({ scan: e, linked: o }, s, "the hook");
    return gt(a.fn, a.linked.scanned);
  }
  if (s?.type !== "FunctionExpression" && s?.type !== "ArrowFunctionExpression")
    throw n(t, "a hook that is not a function, inline or by name");
  return gt(s, o.scanned);
}
function Bo({ via: e, direct: t }) {
  let o = new Map();
  for (let [r, n] of e) if (!t.has(r)) o.set(r, [...n].sort());
  return o;
}
var yt = ["terminal", "sandbox"],
  ht = (e) =>
    e.type === "MemberExpression" &&
    (e.property.type === "Literal"
      ? e.property.value
      : e.property.type === "Identifier" && e.property.name);
function Hs(e) {
  if (
    e.type !== "CallExpression" ||
    e.callee.type !== "MemberExpression" ||
    ht(e.callee.object) !== "process"
  )
    return [];
  let t = ht(e.callee),
    [o, r] = e.arguments,
    n = t === "run" && o?.type !== "SpreadElement" ? r : o;
  return n === void 0 || ce(n)
    ? []
    : yt.filter((s) => t === "run" || (t === "spawn" && s === "sandbox"));
}
function Uo(e) {
  let t = new Set();
  for (let o of e.files.values())
    Xw(o.scanned.program, ({ node: r }) => {
      if (r.type === "AssignmentExpression") t.add(ht(r.left));
      for (let n of r.type === "ObjectExpression" ? r.properties : [])
        yt.filter((s) => O(n, s)).forEach((s) => t.add(s));
      Hs(r).forEach((n) => t.add(n));
    });
  return yt.filter((o) => t.has(o));
}
async function VNd(e, t, o, r = { bytes: uVe }, n) {
  let s = n ?? (await z(e, t, o)).graph,
    a = Ie(s, o),
    { registrations: p, renderMatchers: f, catchReads: c } = Mo(a, r);
  return {
    graph: s,
    scan: me(s, o, a),
    registrations: p,
    renderMatchers: f,
    catchReads: c,
    commandAliases: [...a.registeredAliases],
    mayRegister: (l) => a.unreadCommands.size > 0 || a.registeredCommands.has(l),
    mayUnname: a.unnamedCommands.size > 0,
    mayPlaceToast: Ot(a),
    processOptions: Uo(s),
    helperCalls: Bo(a),
    engineForm: _o(a),
  };
}
function D9(e, t, o = "") {
  let r = 700 - e.length - o.length,
    n = [];
  for (let s of t) {
    let a = n.at(-1);
    if (a === void 0 || a.length + s.length + 2 > r) n.push(s);
    else n[n.length - 1] = `${a}, ${s}`;
  }
  return n.map((s) => `${e}: ${s}${o}`);
}
var $s = " (in the user or builtin tier, the fold refuses this and unloads the module)",
  Cs = " (the fold refuses this and unloads the module)",
  js = "everything beneath it";
function qNd({ adds: e, addsUnlessThere: t, withholds: o, replaces: r, streams: n = [] }) {
  let s = o === "everything" ? [js] : o.map(T);
  return [
    ...(e.length > 0 || t.length > 0 ? D9("adds to $", e.map(T)) : ["adds to $: nothing"]),
    ...D9("adds to $ unless it's there", t.map(T)),
    ...D9(
      "streams on $",
      n.map((a) => {
        let p = a.lastIndexOf("."),
          f = a.slice(p + 1);
        return `${T(a.slice(0, p))}.${f === "*" ? "* (may: written elsewhere)" : T(f)}`;
      }),
    ),
    ...(s.length > 0 ? D9("withholds from $", s, $s) : ["withholds from $: nothing"]),
    ...D9("replaces on $", r.map(T), Cs),
  ];
}
function YNd(e, t) {
  if (e === void 0) return { adds: [], addsUnlessThere: [], withholds: [], replaces: [] };
  if (!e.isInForm) return null;
  let { added: o, addedUnlessThere: r, withheld: n, streams: s } = e,
    a = new Set([j, ...t]);
  return {
    adds: o.filter((p) => !a.has(p)),
    addsUnlessThere: r,
    withholds: n === "everything" ? n : n.filter((p) => p !== j),
    replaces: o.filter((p) => a.has(p)),
    ...(s.length > 0 && { streams: s }),
  };
}
var he = (e, t, o) => ({
  source: t.source,
  linked: [...t.graph.files]
    .filter((r) => r[0] !== e)
    .map((r) => ({ file: r[0], source: r[1].source })),
  links: [...t.graph.files].flatMap((r) =>
    [...r[1].links].map((n) => ({ from: r[0], spelled: n[0], file: n[1] })),
  ),
  scan: me(t.graph, o),
  ...!1,
});
import { relative as ca, sep as la } from "path";
import { relative as xt, sep as ra } from "path";
class Go {
  logged = !1;
  claim() {
    if (this.logged) return !1;
    return ((this.logged = !0), !0);
  }
}
var US = new W(() => new Go());
var Zs = /\.purge\.[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.tmp$/,
  Ko = /^\.[0-9a-f]{16}\.tmp$/,
  ea = /^\.[0-9a-f]{16}\.tmp~$/,
  ta = new RegExp(`(${Ko.source})|(${ea.source})|(\\.tmp\\.[0-9a-f]{8}$)|(${Zs.source})`);
var oa = /(^\..*\.tmp~?$)|(\.tmp[.~][0-9a-f]{8}$)|(\.lock$)|(\.purge\..*\.tmp$)|(^apply\.marker$)/;
function Gte(e) {
  return Ko.test(e);
}
function PXl(e, t) {
  return Aer(e) || (t ? ta.test(e) : oa.test(e));
}
var OXl = 60000;
var na = new Set([...xNt, "node_modules"]);
function ia(e) {
  let t = e.split("/"),
    [o = ""] = t;
  return (
    (!RIe(o) && Sct(o, na)) || Gte(lM(o)) || t.some((r) => ["__pycache__", ".git"].includes(Aa(r)))
  );
}
var sa = (e, t, o) => async (r, n) => {
  for (let s of Iuo($Hn(r, n))) {
    let a = xt(e, s).split(ra).join("/"),
      p = o.get(a);
    if (p !== void 0) return { file: s, source: p };
    if ((o.has(a) || ia(a)) && Ir("tengu_harmonic_puddle", !0))
      throw new je(
        `${t}: cannot import "${r}" (from ${xt(e, n) || n}): Claude Code cannot load ${a}: it is a link, is not UTF-8, is not named like code, is over a size limit, or its path uses a name Claude Code reserves. Ask the plugin's author to fix this file or import a different one.`,
      );
  }
  throw zsn(t, r, xt(e, n) || n);
};
async function kt(e, t) {
  let o = e.texts.get(ca(e.pluginRoot, e.modulePath).split(la).join("/"));
  if (o === void 0) throw zsn(e.pluginName, e.modulePath, e.pluginName);
  return {
    source: o,
    graph: await tZn(
      { file: e.modulePath, source: o, root: e.pluginRoot },
      e.pluginName,
      sa(e.pluginRoot, e.pluginName, e.texts),
      t,
    ),
  };
}
var ma = (e, t) => ({
  linked: [...e.files].filter(([o]) => o !== t).map(([o, r]) => ({ file: o, source: r.source })),
  links: [...e.files].flatMap(([o, r]) =>
    [...r.links].map(([n, s]) => ({ from: o, spelled: n, file: s })),
  ),
});
async function ICn(e, t, o, r) {
  let n = W$e.scan(e);
  return n === void 0
    ? he(e, await z(e, t, o, r), o)
    : { source: "", linked: [], links: [], scan: n };
}
async function Vua(e, t) {
  return he(e.modulePath, await kt(e, t), e.pluginName);
}
function qua(e, t) {
  if (!(!t.isBuiltin && e.telemetry?.includes(LXl) === !0)) return;
  return `its hooks stand on the telemetry stream "${LXl}" (a matcher names it, or a telemetry hook names no "to" and so stands on every stream), which is for the plugins built into the CLI; name the collector on each telemetry hook: on("telemetry.log", { to: "collector" }, hook)`;
}
function Yua(e) {
  let t = e.telemetry?.join(", ");
  return t === "" ? "nothing" : t;
}
async function Eqs(e, t, o, r) {
  let n = Ta(t, ...e.split("/")),
    { source: s, graph: a } =
      r === void 0
        ? await z(n, t, o)
        : await kt({ modulePath: n, pluginRoot: t, pluginName: o, texts: r }),
    p = a.files.get(n),
    f = p ? EUd(p.scanned.program) : { problem: "was not linked" };
  if ("problem" in f) throw new je(`${o}: surface module ${e.split("/").join(Ha)} ` + f.problem);
  return { module: e, modulePath: n, component: f.component, source: s, ...ma(a, n) };
}
async function QGr(e, t, o, r) {
  if (!e || e.length === 0) return;
  let n = [];
  for (let s of e) n.push(await Eqs(s, t, o, r));
  return n;
}
var Yo = (e, t, o) => ({
  module: e,
  scan: JNd(t, o),
  files: Cqs(t, "files"),
  wasm: Cqs(t, "wasm"),
  shaders: Cqs(t, "shaders"),
  clients: Cqs(t, "clients"),
});
function EWo(e) {
  if ("problem" in e) return e.problem;
  try {
    if ("accepted" in e) return te(e.accepted);
    let t = import.meta.require("/$bunfs/root/chunk-q92ttsw5.js"),
      o = t.compileShader(e.module, e.source),
      r = "refused" in o ? o : t.checkShader(o.ir);
    return "refused" in o || "refused" in r || t.costShader(r).verdict === "refused"
      ? String(t.shaderReportOf(e.module, e.source).refusal)
      : { ir: o.ir, valueNames: o.valueNames };
  } catch (t) {
    return `${e.module}: ${d(t)}`;
  }
}
import { resolve as Ca } from "path";
async function MCn(e, t, o, r, n) {
  if (e === void 0) return;
  let s = [],
    a = r ?? n;
  for (let p of e) {
    let f = Ca(t, ...p.split("/"));
    if (a !== void 0) {
      let c = a.get(p);
      if (c === void 0) s.push({ module: p, file: f, problem: "no such file" });
      else if (r !== void 0) s.push({ module: p, file: f, source: c });
      else s.push({ module: p, file: f, accepted: c });
      continue;
    }
    try {
      let { source: c } = await zjt(f, t, o);
      s.push({ module: p, file: f, source: c });
    } catch (c) {
      let l = Ksn(o, d(c));
      s.push({ module: p, file: f, problem: l });
    }
  }
  return s;
}
var Xua = "agents";
var WP = (e, t, o) => (rg() ? Yo(t, o(), e) : { module: t, folder: e });
import { join as Ka } from "path";
var vwt = (e) => Ka(ezr(), efa, e);
function Jua(e, t) {
  let o = (e.wasm?.files ?? []).filter((r) => r.spellings.includes(t));
  return o.length === 1 ? o[0]?.path : void 0;
}
function Ya(e) {
  return e === null || e === void 0
    ? String(e)
    : typeof e === "object"
      ? `an object with keys [${Object.keys(e).join(", ")}]`
      : `a ${typeof e}`;
}
function za(e) {
  if (
    typeof e === "object" &&
    e !== null &&
    "registerPlugin" in e &&
    typeof e.registerPlugin === "function"
  )
    return e;
  throw new A(
    `a built-in module has no registerPlugin function: ${Ya(e)}`,
    "a built-in module has no registerPlugin function",
  );
}
var TWo = (e, t) =>
  ace(e) || (Z().listedCopyProofs.get(Ft(e)) === "matched" && pD(e) !== void 0) ? N$t(e, t) : t;
var UHe = (e) =>
  sZn(e) && (aU(e) ? ao().builtinPlugins.has(e.slice(0, -`@${Zr}`.length)) : PEe(e, TWo(e, zA())));
function zte(e, t) {
  if (ao().bundledAllowed?.has(e) === !1) return;
  let o;
  try {
    o = t();
  } catch (n) {
    ze(e, "require", n);
    return;
  }
  let r;
  try {
    r = za(o);
  } catch (n) {
    ze(e, "shape", n);
    return;
  }
  try {
    r.registerPlugin();
  } catch (n) {
    ao().builtinPlugins.delete(e), ze(e, "register", n);
  }
}
function ze(e, t, o) {
  let r = ao().builtinPluginFailures;
  if (r.has(e)) return;
  r.set(e, { name: e, phase: t, message: d(o) }), i(H(o)), m("plugin_bundled_register", t);
}
function Kte(e) {
  let t = ao(),
    o = t.builtinPlugins.get(e);
  if (o === void 0 || t.builtinPluginFailures.has(e)) return !1;
  if (o.isAvailable === void 0) return !0;
  try {
    return o.isAvailable();
  } catch (r) {
    return (ze(e, "is_available", r), !1);
  }
}
function oZn() {
  return [...JN()]
    .filter(([, e]) => !om() && Kte(e))
    .map(([e]) => ({
      type: "local",
      name: e,
      description: "",
      isHidden: !0,
      supportsNonInteractive: !1,
      load: async () => ({ call: async () => ({ type: "skip" }) }),
    }));
}
function lg(e) {
  ao().builtinPlugins.set(e.name, e);
  let t = e.hooksModule;
  if (t === void 0) return;
  let o = DXl(e.name);
  if ("scan" in t) W$e.registerScan(o, t.scan, t.wasm, t.shaders, t.clients);
  else if ("shipped" in t) W$e.register(o, t.shipped);
}
function ef(e) {
  return e.endsWith(`@${Zr}`);
}
var Qua = () => [...ao().builtinPlugins.keys()];
function Ewt() {
  return ao().builtinPluginsInitialized && !$He();
}
function AWo(e) {
  let t = vk(e),
    o = jC() ? nyd() : [];
  return [...($He() ? [] : Qua()), ...(Ewt() ? tyd() : [])]
    .filter((r) => !o.includes(r))
    .map((r) => Toe(r, Zr))
    .find((r) => C_(r, t));
}
function $C(e) {
  return ao().builtinPlugins.get(e);
}
function Tqs(e, t = {}) {
  if (UHe(e)) return !0;
  let o = hr(),
    r = uU(e).length > 0,
    n = t.enabledFromPolicyOnly
      ? Zo(e)
      : t.enabledFromTrustedSettingsOnly
        ? Sat(e)
        : !r
          ? o?.enabledPlugins?.[e]
          : bst(e);
  return n !== void 0 ? n === !0 : (t.defaultEnabled ?? !0);
}
function CWo(e) {
  let t = $C(e);
  return t !== void 0 && Kte(e) && Tqs(`${e}@${Zr}`, t);
}
function BHe() {
  let e = [],
    t = [];
  for (let [o, r] of ao().builtinPlugins) {
    if (!Kte(o)) continue;
    let n = `${o}@${Zr}`,
      s = Tqs(n, r),
      a = {
        name: o,
        manifest: {
          name: o,
          description: r.description,
          version: r.version,
          ...(r.defaultEnabled === void 0 ? {} : { defaultEnabled: r.defaultEnabled }),
          ...(r.userConfig === void 0 ? {} : { userConfig: r.userConfig }),
        },
        path: Zr,
        source: n,
        repository: n,
        enabled: s,
        isBuiltin: !0,
        hooksConfig: r.hooks,
        mcpServers: r.mcpServers,
        ...(r.hooksModule === void 0 ? {} : OWo(o, r.hooksModule)),
      };
    if (s) e.push(a);
    else t.push(a);
  }
  return { enabled: e, disabled: t };
}
function ZGr() {
  return Jo().filter((e) => !xce(e.name));
}
function IXl() {
  return Jo();
}
function Jo() {
  let e = [];
  for (let [t, o] of ao().builtinPlugins) {
    if (!("skills" in o) || !CWo(t)) continue;
    let r = `${t}@${Zr}`;
    for (let n of o.skills ?? []) if (QG(r, "skills", n.name)) e.push(Zua(n, r));
  }
  return e;
}
function Aqs(e = new Set()) {
  let t = [];
  for (let [o, r] of ao().builtinPlugins) {
    if (e.has(o)) continue;
    for (let n of r.skills ?? []) t.push(n.name, ...(n.aliases ?? []));
  }
  return t;
}
function bst(e) {
  let t = rs();
  for (let o = t.length - 1; o >= 0; o--) {
    let r = t[o];
    if (r === void 0) continue;
    let n = c7(ge(r)?.enabledPlugins, e);
    if (n !== void 0) return n;
  }
  return;
}
function MXl() {
  return Object.fromEntries(
    [...ao().builtinPlugins]
      .filter(([, e]) => e.enabledFromPolicyOnly)
      .map(([e]) => `${e}@${Zr}`)
      .map((e) => [e, Zo(e)]),
  );
}
function Zo(e) {
  let [t, o] = [Kx(), ge("policySettings")].map((r) => c7(r?.enabledPlugins, e));
  return t === !1 && o !== !1 ? o : t;
}
function Zua(e, t) {
  let o = ao().builtinPluginWiredSkills,
    r = o.get(e);
  if (!r) {
    let { wireSkillFilesExtraction: p } = import.meta.require("/$bunfs/root/chunk-z36d9k67.js");
    (r = p(e)), o.set(e, r);
  }
  let { skillRoot: n, getPromptForCommand: s } = r;
  bkt(e.hooks ?? {}, t);
  let a = {
    type: "prompt",
    name: e.name,
    description: typeof e.description === "function" ? "" : e.description,
    menuDescription: typeof e.menuDescription === "function" ? void 0 : e.menuDescription,
    listingDescription: typeof e.listingDescription === "function" ? void 0 : e.listingDescription,
    aliases: e.aliases,
    hasUserSpecifiedDescription: !0,
    allowedTools: e.allowedTools ?? [],
    getAllowedTools: e.getAllowedTools,
    disallowedTools: e.disallowedTools ?? [],
    argumentHint: typeof e.argumentHint === "function" ? void 0 : e.argumentHint,
    whenToUse: typeof e.whenToUse === "function" ? void 0 : e.whenToUse,
    subcommands: e.subcommands,
    subcommandsBareOnly: e.subcommandsBareOnly,
    model: e.model,
    disableModelInvocation:
      typeof e.disableModelInvocation === "function" ? !0 : (e.disableModelInvocation ?? !1),
    disableBridgeInvocation: e.disableBridgeInvocation,
    userInvocable: e.userInvocable ?? !0,
    terminalOriented: e.terminalOriented,
    argsMayContainSlashCommands: e.argsMayContainSlashCommands,
    contentLength: 0,
    source: "bundled",
    loadedFrom: "bundled",
    hooks: e.hooks,
    context: e.context,
    getContext: e.getContext,
    agent: e.agent,
    background: e.background,
    formatForegroundForkResult: e.formatForegroundForkResult,
    skillRoot: n,
    isEnabled: e.isEnabled ?? (() => !0),
    policyGate: typeof e.policyGate === "function" ? void 0 : e.policyGate,
    requires: e.requires,
    isHidden: e.rowFromHost || !(e.userInvocable ?? !0),
    rowFromHost: e.rowFromHost,
    userFacingName: e.userFacingName,
    progressMessage: e.progressMessage ?? "running",
    getPromptForCommand: s,
    getEffort: e.getEffort,
    getDefaultEffort: e.getDefaultEffort,
    onUserTypedArgs: e.onUserTypedArgs,
    getArgumentCompletions: e.getArgumentCompletions,
    enterTakesArgumentCompletion: e.enterTakesArgumentCompletion,
  };
  return (
    w8e(a, "description", e.description),
    w8e(a, "menuDescription", e.menuDescription),
    w8e(a, "listingDescription", e.listingDescription),
    w8e(a, "argumentHint", e.argumentHint),
    w8e(a, "whenToUse", e.whenToUse),
    t4r(a, "disableModelInvocation", e.disableModelInvocation),
    o4r(a, e.policyGate),
    n4r(a, e.isHidden),
    a
  );
}
export {
  Gte,
  PXl,
  OXl,
  $He,
  kqs,
  tZn,
  OCn,
  vWo,
  nZn,
  vqs,
  VNd,
  D9,
  qNd,
  YNd,
  ICn,
  Vua,
  qua,
  Yua,
  Eqs,
  QGr,
  EWo,
  MCn,
  Xua,
  WP,
  vwt,
  Jua,
  TWo,
  UHe,
  zte,
  Kte,
  oZn,
  lg,
  ef,
  Qua,
  Ewt,
  AWo,
  $C,
  Tqs,
  CWo,
  BHe,
  ZGr,
  IXl,
  Aqs,
  bst,
  MXl,
  Zua,
};
