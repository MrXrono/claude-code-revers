// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe, Q2e } from "/$bunfs/root/chunk-d8nsajt0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ac, zW } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { VYr, xso, uve, r2e, FQ, TCa, ACa, H9e } from "/$bunfs/root/chunk-x38cttzz.js";
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import { CWe } from "/$bunfs/root/chunk-b5wnjpke.js";
import { Dy, bja, kja, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { AA, yko } from "/$bunfs/root/chunk-f4dse1e0.js";
import { Wni, XB } from "/$bunfs/root/chunk-146dcaqz.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Vrn } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { cr, Fan } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { hL, V5e, KM } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { RYr, hAa, vXs, S6o } from "/$bunfs/root/chunk-ebg7hwkt.js";
import { Ede } from "/$bunfs/root/chunk-9t6vcwgw.js";
import { gde } from "/$bunfs/root/chunk-80fdvzwc.js";
import { K2 } from "/$bunfs/root/chunk-2ve8w7yg.js";
import { eKt, tKt } from "/$bunfs/root/chunk-yq1f37f0.js";
import { TA, tRi } from "/$bunfs/root/chunk-213t36v6.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { f0r } from "/$bunfs/root/chunk-3ww4hjjp.js";
import { lA } from "/$bunfs/root/chunk-axfqtr52.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { mA } from "/$bunfs/root/chunk-wk2fs3n6.js";
var Oe = new Set([
  "iTerm.app",
  "vscode",
  "WezTerm",
  "WarpTerminal",
  "Hyper",
  "Tabby",
  "rio",
  "contour",
  "alacritty",
]);
function wdr() {
  if (s.CLAUDE_CODE_FORCE_STRIKETHROUGH) return !0;
  let e = s.TERM;
  if (s.TERM_PROGRAM === "Apple_Terminal" || e === "linux") return !1;
  return (
    Oe.has(s.TERM_PROGRAM ?? "") ||
    _x.isGhostty() ||
    _x.isMintty() ||
    _x.isJetBrainsIdeTerminal() ||
    s.LC_TERMINAL === "iTerm2" ||
    !!e?.includes("kitty") ||
    !!e?.includes("alacritty") ||
    !!e?.startsWith("foot") ||
    !!s.KITTY_WINDOW_ID ||
    !!s.ALACRITTY_LOG ||
    !!s.KONSOLE_VERSION ||
    !!s.WT_SESSION ||
    !!s.ZED_TERM ||
    parseInt(s.VTE_VERSION ?? "", 10) >= 4400
  );
}
var Ce = /^[ \t>]+/gm,
  $e = /[ \t]+/g,
  De = /\n{3,}/g;
function Me() {
  let e = new WeakMap(),
    t = (n) => (e.get(n) ?? 0) >= 100;
  return {
    isAtMaxNesting: t,
    lexLevel: (n, r) => {
      if (t(n)) return;
      let o = e.get(n) ?? 0;
      e.set(n, o + 1);
      try {
        return r();
      } finally {
        e.set(n, o);
      }
    },
  };
}
var j = Me(),
  J = (e) =>
    e
      .replace(Ce, (t) => t.replace($e, " ").trimStart())
      .replace(
        De,
        `

`,
      )
      .trimEnd();
var He = 6,
  Be = 16,
  P = `
`,
  K = (e) => ({ rows: e, isDone: !1 }),
  te = (e) => (e === "" || e.endsWith(P) ? e : e + P),
  Y = (e) => (e === "" ? [] : [K(e)]),
  ne = (e) => ar(e).trim() !== "";
function We(e) {
  let t = Pe.dim(kja);
  return K(
    e
      .split(P)
      .map((n) => (ne(n) ? `${t} ${Pe.italic(n)}` : n))
      .join(P),
  );
}
function ee(e) {
  let t = `${kja} `.repeat(Math.max(0, e)).trimEnd();
  return t === "" ? "" : `${Pe.dim(t)} `;
}
function je(e, t, n) {
  let r = Math.min(t + 1, Be) - n.around,
    i = n.around === 0,
    o = ee(i ? 1 : r),
    l = ee(i ? r - 1 : 0),
    u = i ? Pe.italic : (f) => f;
  return {
    rows: te(e)
      .split(P)
      .map((f) => (ne(f) ? o + u(l + f) : f))
      .join(P),
    isDone: !0,
  };
}
function ve(e) {
  let t = [],
    n = "";
  for (let r of e)
    if (r.isDone) t.push(...Y(te(n)), r), (n = "");
    else n += r.rows;
  return [...t, ...Y(n)];
}
function re(e, t, n) {
  let i = t < He ? We : (o) => je(o, t, n);
  return ve(
    e.flatMap((o) =>
      o.type === "blockquote" ? re(o.tokens ?? [], t + 1, n) : [K(n.draw(o, t + 1))],
    ),
  ).map((o) => (o.isDone ? o : i(o.rows)));
}
var oe = (e, t, n) =>
  re(e, t, { around: t, draw: n })
    .map((r) => r.rows)
    .join("");
function Ips(e) {
  let n = e.some((o) => eKt.test(o.raw)) ? [e] : [];
  for (let o of n)
    for (let [l, u] of Object.entries(o)) {
      let f = typeof u === "string" && l !== "href";
      if (typeof u === "object" && u !== null) n.push(u);
      else if (f) Reflect.set(o, l, tKt(u));
    }
  let r = n.some((o) =>
      Object.entries(o).some(
        ([l, u]) => l !== "href" && typeof u === "string" && u.includes("\x1B"),
      ),
    ),
    i = n.filter(
      (o) => "type" in o && (o.type === "link" || o.type === "image" || o.type === "codespan"),
    );
  for (let o of r ? i : []) Object.assign(o, { afterStyle: !0 });
  return e;
}
var x = `
`,
  Ee = new RegExp(`^[${RYr}]+`, "u"),
  Ue = new RegExp(`(?:^|[^${RYr}])([${RYr}]*)$`, "u");
function Q(e) {
  let t = Ue.exec(e)?.[1]?.length ?? 0;
  return t === 0 ? e : e.slice(0, e.length - t);
}
var Te = /\x1b\]8;[^;\x07\x1b]*;([^\x07\x1b]*)(?:\x07|\x1b\\)/g,
  Fe = /\x9d|\x1b(?!\[)/,
  Ge = /\x9d/g,
  Ke = /\x1b(?!\[)/g,
  D = (e) =>
    Array.from(e)
      .filter((t) => {
        let n = t.codePointAt(0) ?? 0;
        return n !== 10697 && !XB(n);
      })
      .join(""),
  be = "\x1B[28m\x1B[39m\x1B[49m",
  G = (e) => ("afterStyle" in e && e.afterStyle === !0 ? be : ""),
  le = (e, t) => `${t}${D(e)}`,
  z = (e, t, n = "") => `${t} (${D(e)}${n})`,
  X = (e) => z(e, be);
function ae(e, t = AA()) {
  if (!e.includes("\x1B]8;")) return e;
  let n = [],
    r = (c) => {
      if (t || e.slice(c.openEnd, c.closeStart) !== c.href) n.push(c);
    },
    i = null;
  for (let c of e.matchAll(Te)) {
    let p = c.index + c[0].length;
    if (i !== null)
      r({ href: i.href, openEnd: i.openEnd, closeStart: c.index, closeEnd: p }), (i = null);
    let w = c[1] ?? "";
    if (w !== "" && !CWe(w)) i = { href: w, openEnd: p };
  }
  if (i !== null) r({ href: i.href, openEnd: i.openEnd, closeStart: e.length, closeEnd: e.length });
  let o = "",
    l = 0,
    u = 0,
    f = !1,
    R = e.indexOf(Dy);
  for (let c of n) {
    let p = e.lastIndexOf("\x1B]8;", c.openEnd - 1),
      w = R !== -1 && R < p && Q(ar(e.slice(0, p))).endsWith(Dy),
      E = u;
    u = c.closeStart;
    let a = Wni(c.href),
      m = f;
    if (((f = a), !a)) {
      let h = ar(e.slice(E, p)),
        d = h.includes(Dy),
        T = m && Q(h) === "";
      if (!d && !w && !T) continue;
    } else if (!w) continue;
    if (a) {
      let h = e.slice(c.openEnd, c.closeStart),
        d = ar(h).startsWith(`${Dy} `) ? h.indexOf(`${Dy} `) : -1;
      if (d !== -1)
        (o += e.slice(l, c.openEnd)),
          (o += h.slice(0, d)),
          (o += h.slice(d + Dy.length + 1)),
          (l = c.closeStart);
      else {
        let T = e.slice(l, p),
          _ = `${Dy} `;
        if (T.endsWith(_)) {
          let b = T.slice(0, -_.length);
          if (Q(ar(o + b)).endsWith(Dy)) (o += b), (l = p);
        }
      }
      continue;
    }
    let g = X(c.href),
      y = c.closeEnd;
    if (e.startsWith(g, y)) continue;
    (o += e.slice(l, y) + g), (l = y);
  }
  return o + e.slice(l);
}
function xSo(e, t, n) {
  let r = n();
  if (!r.includes("\x1B]8;")) return r;
  let i = ae(r, t);
  if (!r.includes(Dy) && i === r) return r;
  let o = xe(e ?? []);
  if (o.length === 0) return i;
  try {
    for (let l of o) Object.assign(l, { defanged: !0 });
    return ae(n(), t);
  } finally {
    for (let l of o) Reflect.deleteProperty(l, "defanged");
  }
}
function xe(e) {
  return e.flatMap((t) => {
    if (t.type === "codespan")
      return !("defanged" in t && t.defanged === !0) && ke.test(t.text) ? [t] : [];
    return "tokens" in t && Array.isArray(t.tokens) ? xe(t.tokens) : [];
  });
}
class ye {
  #e = !1;
  get configured() {
    return this.#e;
  }
  set() {
    this.#e = !0;
  }
  reset() {
    (this.#e = !1), (FQ.defaults = new r2e().defaults);
  }
}
var ce = se(new ye(), (e) => e.reset());
class Re {
  #e = new Nd({ max: 200, ttl: 30000 });
  get(e) {
    return this.#e.get(e);
  }
  record(e, t) {
    this.#e.set(e, t);
  }
}
var Pn = new W(() => new Re()),
  ue = uve.prototype.table,
  Qe = uve.prototype.blockquote,
  qe = uve.prototype.list,
  ze = uve.prototype.emStrong,
  Z = String.raw`[\p{sc=Han}\p{sc=Hangul}\u3001-\u31ff\uff01-\uffe6]`,
  Xe = String.raw`(?:${Z}\*{2,3}[^\s*]|[^\s*]\*{2,3}${Z})`,
  Se = new RegExp(`^${Xe}`, "u"),
  Ze = String.raw(
    mA([
      "(?![.:!?][!-~])[\\p{Term}\\p{Pe}\\p{Pf}\u30FB]",
    ])`(?![.:!?][!-~])[\p{Term}\p{Pe}\p{Pf}\u30FB]`,
  ),
  Ve = String.raw(mA(["[(\uFF08](?![^*]*[)\uFF09]\\*)"])`[(\uFF08](?![^*]*[)\uFF09]\*)`),
  Je = new RegExp(String.raw`^\*+(?:["']?(?:\s|$|${Ze})|${Ve})`, "u"),
  Ye = new RegExp(Z, "u"),
  et = /\p{Ps}/u,
  tt = 8,
  V = {
    tokenizer: {
      del(e) {
        return e.startsWith("~~") ? !1 : void 0;
      },
      blockquote(e) {
        return this.rules.other.blockquoteStart.test(e)
          ? j.lexLevel(this.lexer, () => Qe.call(this, e))
          : void 0;
      },
      list(e) {
        return this.rules.block.list.test(e)
          ? j.lexLevel(this.lexer, () => qe.call(this, e))
          : void 0;
      },
      emStrong(e, t, n = "") {
        if (!this.rules.inline.emphasisOpener.test(e)) return;
        let r = Se.test(n + e.slice(0, 5)) && !Je.test(e);
        return j.lexLevel(this.lexer, () =>
          ze.call(this, e, t, r ? "" : n, /^\*{2,3}(?!\*)/.test(e) ? nt : void 0),
        );
      },
      paragraph(e) {
        let t = de(this, e);
        return t ? { type: "paragraph", ...t } : !1;
      },
      text(e) {
        let t = de(this, e);
        return t ? { type: "text", ...t } : !1;
      },
      def() {
        return;
      },
      lheading(e) {
        return ACa.isHeld() && !TCa.test(e) ? void 0 : !1;
      },
      table(e) {
        let t = this.isGfm ? VYr(e) : -1;
        if (t === -1) return;
        let n = e.indexOf(`
`),
          r = xso(e.slice(n + 1, t)).length,
          i = e === this.lexer.blockRest,
          o = i ? this.lexer.wideRows : void 0;
        while ((o?.ahead.at(-1)?.left ?? -1) >= e.length - t) o?.ahead.pop();
        let l = (o?.ahead.at(-1)?.cells ?? 0) > r,
          u = o && l ? o.reads : 0;
        if (u >= tt || xso(me(e.slice(0, n))).length !== r) return;
        let f = this.rules.block.table.exec(e)?.[0] ?? "",
          R = f.split(`
`),
          c = R.map(me),
          p = c.join(`
`),
          w = p === f ? ue.call(this, e) : ue.call(this, p + e.slice(f.length));
        if (w) {
          let E = [],
            a = 0,
            m = e.length - f.length - 1;
          for (let g = R.length - 1; g > 1; g--) {
            m += L(R, g).length + 1;
            let h = Lt(L(c, g)).findLastIndex((d) => d.trim() !== "") + 1;
            if (h > a) (a = h), E.push({ left: m, cells: h });
          }
          if (a > r) {
            if (i) this.lexer.wideRows = { ahead: E, reads: u + 1 };
            return;
          }
          if (p !== f) w.raw = f;
        }
        return w;
      },
    },
  };
function nt(e, t, n) {
  let r = String.fromCodePoint(e);
  return (t === 2 || t === 3) && !et.test(r) && Ye.test(r + String.fromCodePoint(n));
}
var rt = { '"': '"', "'": "'", ")": "(", "]": "[", "}": "{", ">": "<" },
  st = /^\\.[\p{L}\p{N}\\*_`~]/u,
  ot = /[\p{L}\p{N}].$/u,
  it = {
    extensions: [
      {
        name: "wrappedBackslash",
        level: "inline",
        tokenizer(e, t) {
          let n = e[1];
          if (e[0] !== "\\" || n === void 0 || this.lexer.state.inLink) return;
          let r = rt[n],
            i = t.at(-1);
          if (
            r === void 0 ||
            i?.type !== "text" ||
            !i.raw.endsWith(r) ||
            ot.test(i.raw) ||
            st.test(e)
          )
            return;
          let o = t.at(-2);
          if (
            i.raw === r &&
            o !== void 0 &&
            o.type !== "br" &&
            !(o.type === "escape" && o.text === o.raw)
          )
            return;
          let l = `\\${n}`;
          return { type: "escape", raw: l, text: l };
        },
      },
    ],
  },
  lt = /^\\[._\-[({$@#~!%+*]+(?=[\p{L}\p{N}\\])/u,
  at = /\\[^\s\\]+(?: [^\s\\]+){0,2}$/,
  ct = /^\\[^\s\\]+\\[\p{L}\p{N}]/u,
  ut = /[\p{L}\p{N}]$/u,
  ft = /[\s("'[](?:[a-z]:|\.\.?|~|%\w+%|\$env:\w+|\$HOME)\\[._]$/i,
  dt = {
    extensions: [
      {
        name: "windowsPath",
        level: "inline",
        tokenizer(e, t) {
          let n = lt.exec(e)?.[0],
            r = t.at(-1);
          if (n === void 0 || r?.type !== "text" || this.lexer.state.inLink) return;
          let i = t.length === 1 ? " " : "";
          if (
            !at.test(r.raw) &&
            !(ct.test(e) && ut.test(r.raw)) &&
            !ft.test(i + r.raw + n.slice(0, 2))
          )
            return;
          return { type: "text", raw: n, text: n, escaped: this.lexer.state.inRawBlock };
        },
      },
    ],
  };
function de(e, t) {
  if (
    !j.isAtMaxNesting(e.lexer) ||
    !(e.rules.block.list.test(t) || e.rules.other.blockquoteStart.test(t))
  )
    return;
  let n = J(t);
  return { raw: t, text: n, tokens: e.lexer.inline(n) };
}
var pt = /^(?: {0,3}(?:\+|- +\*[\s/]|-(?! \S| {3}\S))| \*)/,
  mt = /^ +[-*](?![^]*\n {4,}(?:```|~~~))/;
function Oxt() {
  if (ce.configured) return;
  ce.set(), FQ.use(V, it, dt);
}
var we = String.raw`(?<=")(?=\*+")|(?<=')(?=\*+')`,
  Le = String.raw`(?<=[\w/\\.)\]*])|(?=\*+(?:[\s/\\.,;:)\]}|]|$))|${we}`,
  gt = String.raw`(?<=^|[\s/\\([{])|(?=\*+(?:[\w/\\]|\.\w))|${we}`,
  ht = new RegExp(`^[^](?:${Le})`),
  Et = /^\*+[^]?/,
  Tt = new RegExp(`(?<!\\*)(?:${Le})(?:${gt})\\*+`, "g"),
  vZa = new r2e(V, {
    tokenizer: {
      emStrong(e, t, n = "") {
        if (
          !e.startsWith("*") ||
          (ht.test((n || " ") + (n === "*" ? "*" : e.match(Et)?.[0])) &&
            !Se.test(n + e.slice(0, 5)))
        )
          return;
        let r = this.lexer.notes();
        return (
          (r.ownMask ??= t.replace(Tt, (i) => "+".repeat(i.length))),
          V.tokenizer?.emStrong?.call(this, e, r.ownMask, n)
        );
      },
      table() {
        return;
      },
      list(e) {
        return pt.test(e) || (this.lexer.state.top && mt.test(e)) ? void 0 : !1;
      },
      blockquote() {
        return;
      },
      hr() {
        return;
      },
      lheading() {
        return;
      },
      code(e) {
        let t = this.rules.block.code.exec(e)?.[0];
        if (t === void 0) return;
        let n = t.indexOf(
            `
`,
            t.trimEnd().length,
          ),
          r = n === -1 ? t : t.slice(0, n);
        return { type: "code", raw: r, text: r, codeBlockStyle: "indented" };
      },
      link() {
        return;
      },
      autolink() {
        return;
      },
      url() {
        return;
      },
      escape() {
        return;
      },
      br() {
        return;
      },
    },
  });
function xun(e, t, n = null) {
  Oxt();
  let { tokens: r, isWindowed: i } = H9e(FQ, gde(e)),
    o = !i && AA();
  return Ips(r)
    .map((l) =>
      VV(l, t, {
        listDepth: 0,
        orderedListNumber: null,
        parent: null,
        highlight: n,
        linkCap: o,
        windowed: i,
      }),
    )
    .join("")
    .trim();
}
var bt = /\s/,
  xt = /&(?:nbsp|#0{0,4}160|#[xX]0{0,4}[aA]0);/g,
  pki = 32;
function ajn(e) {
  if (
    !e.endsWith(`
`)
  )
    return !1;
  for (let t = e.length - 2; t >= 0; t--) {
    let n = e[t];
    if (
      n ===
      `
`
    )
      return !0;
    if (!bt.test(n)) return !1;
  }
  return !1;
}
function VV(e, t, n) {
  let r = yt(e, t, n);
  return n.windowed && Fe.test(r) ? r.replace(Te, "").replace(Ge, "").replace(Ke, "") : r;
}
function yt(e, t, n) {
  let {
      listDepth: r = 0,
      orderedListNumber: i = null,
      parent: o = null,
      highlight: l = null,
      glueProse: u = !1,
      screenReader: f = !1,
      listIndent: R = "",
      promptMode: c = !1,
      windowed: p,
      quotesAround: w = 0,
    } = n,
    E = !p && (n.linkCap ?? AA());
  switch (e.type) {
    case "blockquote":
      return oe(e.tokens ?? [], w, (a, m) =>
        VV(a, t, {
          listDepth: 0,
          orderedListNumber: null,
          parent: null,
          highlight: l,
          glueProse: !1,
          linkCap: E,
          windowed: p,
          screenReader: f,
          promptMode: c,
          quotesAround: m,
        }),
      );
    case "code": {
      let a = e.lang ?? "";
      if (!a && e.codeBlockStyle !== "indented")
        return e.text.replace(/\S(?:.*\S)?/g, Ws("permission", t)) + x;
      let m = a.match(/^[\w.+#-]+/)?.[0] ?? "",
        g = l && a && l.supportsLanguage(a) ? a : l && m && l.supportsLanguage(m) ? m : "plaintext",
        y = a && !l?.supportsLanguage(a) ? Pe.dim(a) + x : "";
      if (!l) return y + e.text + x;
      return y + l.highlight(e.text, { language: g, theme: t, fence: e }) + x;
    }
    case "codespan": {
      let a = Ws("permission", t)(e.text);
      if (
        !(
          c ||
          o?.type === "link" ||
          ("defanged" in e && e.defanged === !0) ||
          ("afterStyle" in e && e.afterStyle === !0)
        ) &&
        ke.test(e.text) &&
        URL.canParse(e.text) &&
        (E || (!p && yko(e.text)))
      )
        return TA(e.text, a, { themeName: t, supportsHyperlinks: !0 });
      return a;
    }
    case "em":
      return Pe.italic(
        (e.tokens ?? [])
          .map((a) =>
            VV(a, t, {
              listDepth: 0,
              orderedListNumber: null,
              parent: o,
              highlight: l,
              glueProse: u,
              linkCap: E,
              windowed: p,
              promptMode: c,
            }),
          )
          .join(""),
      );
    case "strong":
      return Pe.bold(
        (e.tokens ?? [])
          .map((a) =>
            VV(a, t, {
              listDepth: 0,
              orderedListNumber: null,
              parent: o,
              highlight: l,
              glueProse: u,
              linkCap: E,
              windowed: p,
              promptMode: c,
            }),
          )
          .join(""),
      );
    case "del": {
      let a = (e.tokens ?? [])
        .map((m) =>
          VV(m, t, {
            listDepth: 0,
            orderedListNumber: null,
            parent: o,
            highlight: l,
            glueProse: u,
            linkCap: E,
            windowed: p,
            promptMode: c,
          }),
        )
        .join("");
      return wdr() && Pe.level > 0 ? Pe.strikethrough(a) : `~~${a}~~`;
    }
    case "heading": {
      let a = () =>
        (e.tokens ?? [])
          .map((g) =>
            VV(g, t, {
              listDepth: 0,
              orderedListNumber: null,
              parent: null,
              highlight: l,
              glueProse: !1,
              linkCap: E,
              windowed: p,
              promptMode: c,
            }),
          )
          .join("");
      return (e.depth === 1 ? Pe.bold.italic.underline : Pe.bold)(xSo(e.tokens, E, a)) + x + x;
    }
    case "hr":
      return "---" + x;
    case "image": {
      if (!e.text && !e.title) return le(e.href, G(e));
      let a = e.title ? ` "${e.title}"` : "",
        m = z(e.href, G(e), a);
      return e.text ? `${e.text}${m}` : m.replace(" (", "(");
    }
    case "link": {
      let a = e.title ? ` ("${e.title}")` : "";
      if (/^mailto:/i.test(e.href)) {
        let N = e.href.replace(/^mailto:/i, ""),
          U = G(e);
        return (e.text && e.text !== D(N) ? `${e.text}${z(N, U)}` : le(N, U)) + a;
      }
      let m = E ? pe(e.href) : null,
        g = "defanged" in e && e.defanged === !0,
        y = m !== null && !g,
        h = G(e),
        d = y ? m : D(m ?? e.href),
        T = !p && !g && yko(d) && pe(e.href) !== null,
        _ = (e.tokens ?? [])
          .map((N) =>
            VV(N, t, {
              listDepth: 0,
              orderedListNumber: null,
              parent: e,
              highlight: l,
              glueProse: !1,
              linkCap: E,
              windowed: p,
              promptMode: c,
            }),
          )
          .join(""),
        b = ar(_),
        k = Wni(e.href),
        A = Boolean(b && b !== e.href),
        I = (N) => N.replace(Ee, "").startsWith(Dy),
        S = I(b) || I(e.text ?? ""),
        v = b.includes(Dy) || (e.text ?? "").includes(Dy);
      if (k && A) {
        let N = Array.from(b)
            .filter((Ie) => {
              let F = Ie.codePointAt(0) ?? 0;
              if (F === 8205 || (F >= 65024 && F <= 65039)) return !0;
              return !XB(F);
            })
            .join(""),
          U = S ? N : bja(N);
        return (
          TA(d, U, {
            themeName: t,
            supportsHyperlinks: y,
            shownUrlStart: h,
            mayWriteHyperlink: T,
          }) +
          (y && e.title ? X(d) : "") +
          a
        );
      }
      let O = !A || tRi(d, b),
        M = y && O ? h : "",
        H = M === "" ? _ : D(b),
        C = A ? H : y ? D(e.href) : d,
        B = TA(d, C, {
          themeName: t,
          supportsHyperlinks: y,
          shownUrlStart: h,
          mayWriteHyperlink: T,
        }),
        Ne = (!k && v) || Boolean(e.title);
      if (y && A && Ne) return M + B + X(d) + a;
      return M + (k ? bja(B) : B) + a;
    }
    case "list":
      return e.items
        .map((a, m) =>
          VV(a, t, {
            listDepth: r,
            orderedListNumber: e.ordered ? e.start + m : null,
            parent: e,
            highlight: l,
            glueProse: !1,
            linkCap: E,
            windowed: p,
            screenReader: f,
            listIndent: R,
            promptMode: c,
            quotesAround: w,
          }),
        )
        .join("");
    case "list_item": {
      let m =
          (c && i !== null ? /^ *(\d+[.)])/.exec(e.raw)?.[1] : void 0) ??
          hki(r, i !== null && o?.type === "list" ? { number: i, ...mki(o) } : null),
        g = R + Ac(" ", ie(m) + 1),
        y = Ac(" ", Math.min(g.length, pki)),
        h = e.tokens ? Mps(e) : e,
        d = h.tokens ?? [],
        T = d.findIndex((S) => S.type !== "space"),
        _ = T === -1 ? [] : d.slice(T),
        b = _[0],
        k =
          b !== void 0 &&
          (b.type === "code" ||
            b.type === "blockquote" ||
            b.type === "hr" ||
            b.type === "table" ||
            b.type === "list"),
        A = !k,
        I = _.map((S) => {
          let v = S.type === "blockquote" ? ljn(S, l) : void 0,
            O = VV(v ?? S, t, {
              listDepth: r + 1,
              orderedListNumber: i,
              parent: h,
              highlight: l,
              glueProse: !1,
              linkCap: E,
              windowed: p,
              screenReader: f,
              listIndent: y,
              promptMode: c,
              quotesAround: w,
            });
          if (S.type === "code" && O === x) return "";
          if (
            S.type === "code" ||
            S.type === "blockquote" ||
            S.type === "hr" ||
            S.type === "table" ||
            S.type === "list" ||
            S.type === "space"
          )
            return (S.type === "blockquote" && v === void 0) ||
              S.type === "hr" ||
              S.type === "table"
              ? O.replace(/^\n+/, "")
              : O;
          let M = A ? `${R}${m} ` : g;
          A = !1;
          let H = O.split(x)
            .map((C, B) => (B === 0 ? M + C : C === "" ? C : g + C))
            .join(x);
          return S.type === "html" && !H.endsWith(x) ? H + x : H;
        }).join("");
      return A || k ? `${R}${m}${x}${I}` : I;
    }
    case "paragraph":
      return (
        xSo(e.tokens, E, () =>
          (e.tokens ?? [])
            .map((a) =>
              VV(a, t, {
                listDepth: 0,
                orderedListNumber: null,
                parent: null,
                highlight: l,
                glueProse: !1,
                linkCap: E,
                windowed: p,
                promptMode: c,
              }),
            )
            .join(""),
        ) + x
      );
    case "space":
      return x;
    case "br":
      return x;
    case "text": {
      if (o?.type === "link") return e.text;
      let a = !c && e.escaped === !1 ? e.text.replace(xt, " ") : e.text;
      if (o?.type === "list_item") {
        let g = e.tokens
            ? xSo(e.tokens, E, () =>
                (e.tokens ?? [])
                  .map((d) =>
                    VV(d, t, {
                      listDepth: r,
                      orderedListNumber: i,
                      parent: e,
                      highlight: l,
                      glueProse: !0,
                      linkCap: E,
                      windowed: p,
                      promptMode: c,
                    }),
                  )
                  .join(""),
              )
            : he(ge(a, t, E, o, c)),
          y = o.tokens?.[0] === e;
        return `${o.task && y ? `[${o.checked ? "x" : " "}] ` : ""}${g}${x}`;
      }
      let m = ge(a, t, E, o, c);
      return u ? he(m) : m;
    }
    case "table": {
      let m = function (d) {
          return xSo(
            d,
            E,
            () =>
              d
                ?.map((T) =>
                  VV(T, t, {
                    listDepth: 0,
                    orderedListNumber: null,
                    parent: null,
                    highlight: l,
                    glueProse: !1,
                    linkCap: E,
                    windowed: p,
                    promptMode: c,
                  }),
                )
                .join("") ?? "",
          );
        },
        g = function (d) {
          return ar(m(d));
        },
        a = e;
      if (f)
        return (
          gki(
            a.header.map((d) => g(d.tokens)),
            a.rows.map((d) => d.map((T) => g(T.tokens))),
          ) +
          x +
          x
        );
      let y = a.header.map((d, T) => {
          let _ = ie(g(d.tokens));
          for (let b of a.rows) {
            let k = ie(g(b[T]?.tokens));
            _ = Math.max(_, k);
          }
          return Math.max(_, 3);
        }),
        h = "| ";
      return (
        a.header.forEach((d, T) => {
          let _ = m(d.tokens),
            b = g(d.tokens),
            k = y[T],
            A = a.align?.[T];
          h += Dps(_, ie(b), k, A) + " | ";
        }),
        (h = h.trimEnd() + x),
        (h += "|"),
        y.forEach((d) => {
          let T = "-".repeat(d + 2);
          h += T + "|";
        }),
        (h += x),
        a.rows.forEach((d) => {
          let T = "| ";
          d.forEach((_, b) => {
            let k = m(_.tokens),
              A = g(_.tokens),
              I = y[b],
              S = a.align?.[b];
            T += Dps(k, ie(A), I, S) + " | ";
          }),
            (h += T.trimEnd() + x);
        }),
        h + x
      );
    }
    case "escape":
      return e.text;
    case "html":
      return e.text;
    case "def":
      return "";
  }
  return e.raw;
}
var Rt = /(^|[^\w./-])([A-Za-z0-9][\w-]*\/[A-Za-z0-9][\w.-]*)#(\d+)\b/g,
  St = new Set([
    "gitlab.com",
    "bitbucket.org",
    "codeberg.org",
    "gitea.com",
    "git.sr.ht",
    "dev.azure.com",
  ]),
  _e = /^[a-z][a-z0-9+.-]*:/i,
  ke = /^https?:\/\/[\w\-.~:/?#[\]@!$&'()*+,;=%]+$/i;
function wt(e, t) {
  let n = _e.exec(e)?.[0];
  if (n !== void 0) return !t.has(n.slice(0, -1).toLowerCase());
  let r = e.split(/[/?#]/, 1)[0] ?? "";
  return t.size === 0 || !/^[A-Za-z0-9._~-]*$/.test(r);
}
function bdr(e, t) {
  for (let n of e) {
    if (n.type === "codespan" || (n.type === "link" && wt(n.href, t)))
      Object.assign(n, { defanged: !0 });
    if (n.type === "table") {
      let r = n;
      for (let i of [...r.header, ...r.rows.flat()]) bdr(i.tokens, t);
    } else if (n.type === "list") for (let r of n.items) bdr(r.tokens, t);
    else if ("tokens" in n && Array.isArray(n.tokens)) bdr(n.tokens, t);
  }
}
function pe(e) {
  let t = f0r(e);
  if (t === null || zW.test(t) || Ee.test(t) || t !== t.trimEnd()) return null;
  if (_e.test(t)) return t;
  let n = S6o(t),
    r = n.some((i) => /^file:/i.test(hAa(i)));
  return vXs(t, n) || r ? null : t;
}
function me(e) {
  if (!e.includes("`") || !e.includes("|")) return e;
  let t = [],
    n = [];
  for (let u = e.indexOf("`"); u !== -1; u = e.indexOf("`", u)) {
    let f = 0;
    while (e[u + f] === "`") f++;
    t.push(u), n.push(f), (u += f);
  }
  let r = Array(t.length).fill(-1),
    i = new Map();
  for (let u = t.length - 1; u >= 0; u--) {
    let f = i.get(n[u]);
    if (f !== void 0) r[u] = f;
    i.set(n[u], u);
  }
  let o = "",
    l = 0;
  for (let u = 0; u < t.length; u++) {
    let f = r[u];
    if (f === -1) continue;
    let R = t[f],
      c = 0;
    for (let p = t[u] + n[u]; p < R; p++) {
      let w = e[p];
      if (w === "\\") {
        c++;
        continue;
      }
      if (w === "|" && c % 2 === 0) (o += e.slice(l, p) + "\\"), (l = p);
      c = 0;
    }
    u = f;
  }
  return o + e.slice(l);
}
function Lt(e) {
  let t = e.includes("\\")
    ? e
        .replace(/\|/g, (n, r, i) => {
          let o = !1,
            l = r;
          while (--l >= 0 && i[l] === "\\") o = !o;
          return o ? "|" : " |";
        })
        .split(/ \|/)
    : e.split("|");
  if (!t[0]?.trim()) t.shift();
  if (t.length > 0 && !t.at(-1)?.trim()) t.pop();
  return t;
}
function _t() {
  return KM() && hL() !== "off" && V5e();
}
function EZa() {
  return [Q2e(), Ede.pluginGrammarGeneration, Af(), _t(), fe(), Vrn(), K2()];
}
function ge(e, t, n, r, i) {
  if (i) return e;
  return kt(At(e, t, n), t, n, r);
}
function kt(e, t, n = AA(), r) {
  return e;
}
function At(e, t, n = AA()) {
  if (!n) return e;
  if (!e.includes("#")) return e;
  let r = Vrn(),
    i = r !== null && lA(r) === "gitlab";
  if (!i && r !== null && St.has(Fan(r))) return e;
  let o = r ?? cr,
    l = i ? "/-/issues/" : "/issues/";
  return e.replace(
    Rt,
    (u, f, R, c) =>
      f + TA(`https://${o}/${R}${l}${c}`, `${R}#${c}`, { themeName: t, supportsHyperlinks: n }),
  );
}
function Nt(e) {
  let t = "";
  while (e > 0) e--, (t = String.fromCharCode(97 + (e % 26)) + t), (e = Math.floor(e / 26));
  return t;
}
var It = [
  [1000, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"],
];
function Ot(e) {
  let t = "";
  for (let [n, r] of It) while (e >= n) (t += r), (e -= n);
  return t;
}
function he(e) {
  return e.replace(/ (\d{1,9}[.)])(?!\w)/g, "\xA0$1");
}
function mki(e) {
  let t = e.start === "" ? 1 : e.start;
  return { first: t, last: t + e.items.length - 1 };
}
function Mps(e) {
  let t = e.tokens.map((n) => {
    if (n.type !== "list" || !n.ordered) return n;
    let r = [];
    for (let o of n.items) {
      let l = /^ *(\d{1,9}[.)])/.exec(o.raw)?.[1];
      if (o.tokens.length > 0 || l === void 0) return n;
      r.push(l);
    }
    let i = r.join(`
`);
    return { type: "text", raw: i, text: i };
  });
  return t.every((n, r) => n === e.tokens[r]) ? e : { ...e, tokens: t };
}
function Ae(e, t) {
  switch (e.type) {
    case "space":
      return !0;
    case "code":
      return e.text === "" && (!e.lang || t?.supportsLanguage(e.lang) === !0);
    case "heading":
      return e.text === "";
    case "blockquote":
      return (e.tokens ?? []).every((n) => Ae(n, t));
    default:
      return !1;
  }
}
function ljn(e, t) {
  let n = e.tokens.findIndex((o) => !Ae(o, t)),
    r = e.tokens[n],
    i = r?.type === "blockquote" ? ljn(r, t) : r?.type === "code" ? r : void 0;
  return i && { ...e, tokens: [i, ...e.tokens.slice(n + 1)] };
}
function hki(e, t) {
  return t === null ? "-" : `${Ct(e + 1, t)}.`;
}
function Ct(e, { number: t, first: n, last: r }) {
  switch (e) {
    case 2:
      return n >= 1 ? Nt(t) : t.toString();
    case 3:
      return n >= 1 && r <= 3999 ? Ot(t) : t.toString();
    default:
      return t.toString();
  }
}
function Dps(e, t, n, r) {
  let i = Math.max(0, n - t);
  if (r === "center") {
    let o = Math.floor(i / 2);
    return " ".repeat(o) + e + Ac(" ", i - o);
  }
  if (r === "right") return " ".repeat(i) + e;
  return e + " ".repeat(i);
}
function gki(e, t) {
  function n(l) {
    return l.replace(/\s+/g, " ").trim();
  }
  function r(l) {
    return /[.!?\u2026]["')\]]*$/.test(l) ? l : `${l}.`;
  }
  function i(l) {
    return l
      .map((u, f) => {
        let R = n(e[f] ?? ""),
          c = n(u);
        if (!R && !c) return null;
        return r(R ? `${R}: ${c}` : c);
      })
      .filter((u) => u !== null)
      .join(" ");
  }
  return (t.length > 0 ? t.map(i) : [e.map(n).filter(Boolean).map(r).join(" ")])
    .filter((l) => l.length > 0)
    .join(x);
}
export { wdr, Ips, xSo, Oxt, vZa, xun, pki, ajn, VV, bdr, EZa, mki, Mps, ljn, hki, Dps, gki };
