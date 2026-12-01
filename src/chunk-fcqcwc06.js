// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wo, Cp, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { d, b, q, dn, G6 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, mC, Vv, wu, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { F, uVa } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Fza, wTe, nGt } from "/$bunfs/root/chunk-fec5znh0.js";
import { xYr, w6o } from "/$bunfs/root/chunk-yhn4vepf.js";
import { Con, ISd, LSd, HSd, fH } from "/$bunfs/root/chunk-1qref4py.js";
import { CDn } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { $8t } from "/$bunfs/root/chunk-0xf49qc0.js";
import { ihe } from "/$bunfs/root/chunk-0fsj24xh.js";
import { iZi } from "/$bunfs/root/chunk-3mvbw5wn.js";
import { jHt } from "/$bunfs/root/chunk-9jwz28cc.js";
import { fPe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { aMe, Kza, kfe, yF, vTe, AV } from "/$bunfs/root/chunk-7jg200t7.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { resolve as ce } from "path";
var te = 268435456;
function D(e, n, { context: r, timeout: i, maxSearchSteps: o = te }) {
  return ihe("", "", e, n, "", "", {
    context: r,
    timeout: i,
    maxSearchSteps: o,
    skipsSearchOfUnshared: !0,
  })?.hunks;
}
var Qbn = 3,
  R = 5000;
function o0r(e, n) {
  if (n === 0) return e;
  return e.map((r) => ({ ...r, oldStart: r.oldStart + n, newStart: r.newStart + n }));
}
function r0r(e, n, r, i) {
  let o = 0,
    u = 0;
  if (e.length === 0 && (r || i))
    (o = r
      ? It(
          r,
          `
`,
        ) + 1
      : 0),
      (u = i
        ? It(
            i,
            `
`,
          ) + 1
        : 0);
  else
    (o = e.reduce((c, a) => c + U(a.lines, (f) => f.startsWith("+")), 0)),
      (u = e.reduce((c, a) => c + U(a.lines, (f) => f.startsWith("-")), 0));
  return (
    uVa(o, u),
    xYr(() => {
      iZi()?.add(o, { type: "added", model: w6o(n) }),
        iZi()?.add(u, { type: "removed", model: w6o(n) });
    }),
    { lines_added: o, lines_removed: u }
  );
}
function H8n(...e) {
  l("tengu_file_changed", r0r(...e));
}
function B5e({
  filePath: e,
  oldContent: n,
  newContent: r,
  singleHunk: i = !1,
  convertTabs: o = !1,
  isForToolResult: u = !1,
}) {
  let c = i ? 1e5 : Qbn,
    a = u
      ? D(n, r, { context: c, timeout: R })
      : ihe(e, e, n, r, void 0, void 0, { context: c, timeout: R })?.hunks;
  if (!a) return [];
  return o ? N8n(a) : a;
}
function j5e({ filePath: e, fileContents: n, edits: r }) {
  let i = ihe(
    e,
    e,
    n,
    r.reduce((o, u) => {
      let { old_string: c, new_string: a } = u;
      if ("replace_all" in u ? u.replace_all : !1) return o.replaceAll(c, () => a);
      else return o.replace(c, () => a);
    }, n),
    void 0,
    void 0,
    { context: Qbn, timeout: R },
  );
  if (!i) return [];
  return N8n(i.hunks);
}
function N8n(e) {
  return e.map((n) => ({ ...n, lines: n.lines.map((r) => r.slice(0, 1) + wTe(r.slice(1))) }));
}
function jUs(e) {
  return e
    .flatMap((n) => n.lines.map((r) => r.slice(1)))
    .join(`
`);
}
var ne = 24,
  ie = 16777216;
class z {
  cache;
  constructor(e = ne, n = ie) {
    this.cache = new Nd({
      max: e,
      maxSize: n,
      sizeCalculation: (r) => Math.max(1, r.content.length),
    });
  }
  readFile(e) {
    let n = re(),
      r;
    try {
      r = n.statSync(e);
    } catch (a) {
      throw (this.cache.delete(e), a);
    }
    if (!r.isFile() || r.size > Con) this.cache.delete(e), aMe(r, e, Con);
    let i = this.cache.get(e);
    if (i && i.mtime === r.mtimeMs) return { content: i.content, encoding: i.encoding };
    let o, u;
    if (r.size === 0) {
      this.cache.delete(e);
      let a = Kza(e, (f) => CDn(e, f) !== void 0);
      (o = vTe(a)), (u = a.toString(o));
    } else (o = Fza(e)), (u = n.readFileSync(e, { encoding: o }));
    let c = u.replaceAll(
      `\r
`,
      `
`,
    );
    return (
      this.cache.set(e, { content: c, encoding: o, mtime: r.mtimeMs }), { content: c, encoding: o }
    );
  }
  getStats() {
    return {
      size: this.cache.size,
      totalChars: this.cache.calculatedSize,
      entries: Array.from(this.cache.keys()),
    };
  }
}
var oe = new W(() => new z());
function I(e) {
  let { content: n } = oe.of(F().host).readFile(e);
  return n;
}
import { parse as se, resolve as le } from "path";
function F8n() {
  let e = s.CLAUDE_CODE_REMOTE_MEMORY_DIR;
  if (!e) return;
  let n = le(e);
  return n === se(n).root ? void 0 : n;
}
function Zbn(e) {
  return /\.(md|mdx)$/i.test(e);
}
function hLt(e) {
  if (!/[^\S\r\n](?:[\r\n]|$)/.test(e)) return e;
  let n = e.split(/(\r\n|\n|\r)/),
    r = "";
  for (let i = 0; i < n.length; i++) {
    let o = n[i];
    if (o !== void 0)
      if (i % 2 === 0) r += o.replace(/\s+$/, "");
      else r += o;
  }
  return r;
}
var ue = {
  "<fnr>": "<function_results>",
  "<n>": "<name>",
  "</n>": "</name>",
  "<o>": "<output>",
  "</o>": "</output>",
  "<e>": "<error>",
  "</e>": "</error>",
  "<s>": "<system>",
  "</s>": "</system>",
  "<r>": "<result>",
  "</r>": "</result>",
  "< META_START >": "<META_START>",
  "< META_END >": "<META_END>",
  "< EOT >": "<EOT>",
  "< META >": "<META>",
  "< SOS >": "<SOS>",
  "\n\nH:": `

Human:`,
  "\n\nA:": `

Assistant:`,
};
function VHo(e) {
  let n = e,
    r = [];
  for (let [i, o] of Object.entries(ue)) {
    let u = n;
    if (((n = n.replaceAll(i, o)), u !== n)) r.push({ from: i, to: o });
  }
  return { result: n, appliedReplacements: r };
}
var M = "\u2018",
  w = "\u2019",
  P = "\u201C",
  O = "\u201D";
function j(e) {
  return e.replaceAll(M, "'").replaceAll(w, "'").replaceAll(P, '"').replaceAll(O, '"');
}
var v = /\\u[0-9a-fA-F]{4}/,
  H = /[\u0080-\uffff]/;
function k(e) {
  return e.replace(/(\\\\)|\\u([0-9a-fA-F]{4})/g, (n, r, i) =>
    r !== void 0 ? n : String.fromCharCode(parseInt(i, 16)),
  );
}
function ae(e) {
  let n = "";
  for (let r = 0; r < e.length; r++) {
    let i = e.charCodeAt(r);
    if (i >= 128) {
      n += "\\\\u";
      for (let o of i.toString(16).padStart(4, "0")) n += o >= "a" ? `[${o}${o.toUpperCase()}]` : o;
    } else n += Wo(e.charAt(r));
  }
  return n;
}
function Q(e) {
  let n = 0;
  for (let r = 0; r < e.length; r++) if (e.charCodeAt(r) >= 128) n++;
  return e.length + 5 * n;
}
function X(e, n) {
  let r = 0;
  while (e[n - 1 - r] === "\\") r++;
  return r;
}
function Y(e, n) {
  if (X(e, e.length) % 2 === 1) return null;
  let r = e[0] === "\\" ? [0] : [],
    i = 0;
  for (let u = 0; u < e.length; u++)
    if (e.charCodeAt(u) >= 128) r.push(i), (i += 6);
    else i += 1;
  let o = ae(e);
  try {
    let u = new RegExp(o, "g");
    for (let c = u.exec(n); c !== null; c = u.exec(n)) {
      let a = c.index;
      if (r.every((f) => X(n, a + f) % 2 === 0)) return n.indexOf(c[0]) === a ? c[0] : null;
      u.lastIndex = a + 1;
    }
    return null;
  } catch (u) {
    return (
      t(
        `Edit: skipped the \\uXXXX-escape search; the regex engine refused a ${o.length}-character pattern (${u instanceof Error ? u.name : "non-Error"})`,
      ),
      null
    );
  }
}
function z$l(e) {
  return v.test(e) || H.test(e);
}
function fe(e, n, r) {
  if (e === n) return r;
  if (H.test(e) && Q(e) === n.length && Y(e, n) !== null) {
    let i = new Map(),
      o = 0,
      u = 0;
    for (let c = 0, a = 0; c < e.length; c++) {
      let f = e.charCodeAt(c);
      if (f >= 128) {
        let p = n.slice(a + 2, a + 6);
        i.set(f, p);
        for (let E of p)
          if (E >= "a" && E <= "f") u++;
          else if (E >= "A" && E <= "F") o++;
        a += 6;
      } else a += 1;
    }
    return r.replace(/[\u0080-\uffff]/g, (c) => {
      let a = c.charCodeAt(0),
        f = i.get(a);
      if (f !== void 0) return "\\u" + f;
      let p = a.toString(16).padStart(4, "0");
      return "\\u" + (o > u ? p.toUpperCase() : p);
    });
  }
  if (v.test(e) && k(e) === n) return k(r);
  return r;
}
function Hyt(e, n) {
  if (e.includes(n)) return n;
  let r = j(n),
    o = j(e).indexOf(r);
  if (o !== -1) return e.substring(o, o + n.length);
  if (v.test(n)) {
    let u = k(n);
    if (u !== n && e.includes(u)) return u;
  }
  if (H.test(n)) {
    if (Q(n) > e.length || !e.includes("\\u")) return null;
    return Y(n, e);
  }
  return null;
}
function sXi(e, n, r) {
  if (e === n) return r;
  let i = n.includes(P) || n.includes(O),
    o = n.includes(M) || n.includes(w);
  if (!i && !o) return r;
  let u = r;
  if (i) u = de(u);
  if (o) u = pe(u);
  return u;
}
function G(e, n) {
  if (n === 0) return !0;
  let r = e[n - 1];
  return (
    r === " " ||
    r === "\t" ||
    r ===
      `
` ||
    r === "\r" ||
    r === "(" ||
    r === "[" ||
    r === "{" ||
    r === "\u2014" ||
    r === "\u2013"
  );
}
function de(e) {
  let n = [...e],
    r = [];
  for (let [i, o] of n.entries())
    if (o === '"') r.push(G(n, i) ? P : O);
    else r.push(o);
  return r.join("");
}
function pe(e) {
  let n = [...e],
    r = [];
  for (let [i, o] of n.entries())
    if (o === "'") {
      let u = i > 0 ? n[i - 1] : void 0,
        c = i < n.length - 1 ? n[i + 1] : void 0,
        a = u !== void 0 && /\p{L}/u.test(u),
        f = c !== void 0 && /\p{L}/u.test(c);
      if (a && f) r.push(w);
      else r.push(G(n, i) ? M : w);
    } else r.push(o);
  return r.join("");
}
function qHo(e, n, r) {
  return fe(e, n, sXi(e, n, r));
}
function YHo(e, n, r, i = !1) {
  let o = i ? (c, a, f) => c.replaceAll(a, () => f) : (c, a, f) => c.replace(a, () => f),
    u = WUs(n, r);
  return u !== void 0 && e.includes(u) ? o(e, u, r) : o(e, n, r);
}
function WUs(e, n) {
  return n === "" &&
    !e.endsWith(`
`)
    ? `${e}
`
    : void 0;
}
function XHo({
  filePath: e,
  fileContents: n,
  oldString: r,
  newString: i,
  replaceAll: o = !1,
  isForToolResult: u,
}) {
  return iXi({
    filePath: e,
    fileContents: n,
    edits: [{ old_string: r, new_string: i, replace_all: o }],
    isForToolResult: u,
  });
}
function iXi({ filePath: e, fileContents: n, edits: r, isForToolResult: i }) {
  if (K(n, r))
    return {
      patch: j5e({
        filePath: e,
        fileContents: n,
        edits: [{ old_string: n, new_string: n, replace_all: !1 }],
      }),
      updatedFile: "",
    };
  let o = N(n, r);
  return {
    patch: B5e({ filePath: e, oldContent: n, newContent: o, convertTabs: !0, isForToolResult: i }),
    updatedFile: o,
  };
}
function K(e, n) {
  return (
    !e && n.length === 1 && n[0] !== void 0 && n[0].old_string === "" && n[0].new_string === ""
  );
}
function aXi(e, n, r) {
  if (r === "") return n.trim() === "" ? void 0 : { message: LSd, errorCode: 3 };
  return e.endsWith(".ipynb") ? { message: HSd, errorCode: 5 } : void 0;
}
function JHo(e, n) {
  let r = e.indexOf(n);
  return r !== -1 && e.indexOf(n, r + n.length) !== -1;
}
function lXi(e, n, r, i = n) {
  if (r || n === "" || !JHo(e, n)) return;
  return `Found ${e.split(n).length - 1} matches of the string to replace, but replace_all is false. To replace all occurrences, set replace_all to true. To replace only one occurrence, please provide more context to uniquely identify the instance.
String: ${i}`;
}
function N(e, n) {
  if (K(e, n)) return "";
  let r = e,
    i = [];
  for (let o of n) {
    let u = Cp(
      o.old_string,
      `
`,
    );
    for (let f of i)
      if (u !== "" && f.includes(u))
        throw Error(
          "Cannot edit file: old_string is a substring of a new_string from a previous edit.",
        );
    let c = lXi(r, o.old_string, o.replace_all);
    if (c !== void 0) throw new fH(c);
    let a = r;
    if (
      ((r = o.old_string === "" ? o.new_string : YHo(r, o.old_string, o.new_string, o.replace_all)),
      r === a)
    )
      throw new fH(ISd);
    i.push(o.new_string);
  }
  if (r === e) throw Error("Original and edited file match exactly. Failed to apply edit.");
  return r;
}
var L = 8192;
function K$l(e, n) {
  let r = ihe("file.txt", "file.txt", e, n, void 0, void 0, { context: 8, timeout: R });
  if (!r) return "";
  let i = $8t(),
    o = r.hunks
      .map((_) => ({
        startLine: _.oldStart,
        content: _.lines
          .filter((g) => !g.startsWith("-") && !g.startsWith("\\"))
          .map((g) => g.slice(1))
          .join(`
`),
        tabAwareSeparator: i,
      }))
      .map(nGt)
      .join(`
...
`);
  if (o.length <= L) return o;
  let u = o.lastIndexOf(
      `
`,
      L,
    ),
    c = u > 0 ? o.slice(0, u) : o.slice(0, L),
    a = 1,
    f = 1,
    E =
      It(
        o,
        `
`,
        c.length + a,
      ) + f;
  return `${c}

... [${E} lines truncated] ...`;
}
function V$l(e) {
  return e.map((n) => {
    let r = [],
      i = [];
    for (let o of n.lines)
      if (o.startsWith(" ")) r.push(o.slice(1)), i.push(o.slice(1));
      else if (o.startsWith("-")) r.push(o.slice(1));
      else if (o.startsWith("+")) i.push(o.slice(1));
    return {
      old_string: r.join(`
`),
      new_string: i.join(`
`),
      replace_all: !1,
    };
  });
}
function Z(e) {
  return dn(e) || G6(e) || kfe(e) || yF(e);
}
function GUs({ file_path: e, edits: n }) {
  if (n.length === 0) return { file_path: e, edits: n };
  let r = Zbn(e);
  if (
    n.every(
      (i) =>
        VHo(i.old_string).appliedReplacements.length === 0 &&
        (r || hLt(i.new_string) === i.new_string),
    )
  )
    return { file_path: e, edits: n };
  try {
    let i = Dt(e);
    if (((Qo(e) || Qo(i)) && !(wu(e) || wu(i))) || mC(e) || mC(i) || Vv(e) || Vv(i))
      return { file_path: e, edits: n };
    let o = F8n();
    if (
      o !== void 0 &&
      fPe(i, o) &&
      n.every((c) => VHo(c.old_string).appliedReplacements.length === 0)
    )
      return {
        file_path: e,
        edits: n.map((c) => (c.old_string === "" ? c : { ...c, new_string: hLt(c.new_string) })),
      };
    let u = I(i);
    return {
      file_path: e,
      edits: n.map(({ old_string: c, new_string: a, replace_all: f }) => {
        let p = r ? a : hLt(a);
        if (u.includes(c)) return { old_string: c, new_string: p, replace_all: f };
        let { result: E, appliedReplacements: _ } = VHo(c);
        if (u.includes(E)) {
          let g = p;
          for (let { from: h, to: y } of _) g = g.replaceAll(h, y);
          return { old_string: E, new_string: g, replace_all: f };
        }
        return { old_string: c, new_string: p, replace_all: f };
      }),
    };
  } catch (i) {
    if (!Z(i))
      t(
        `Failed to read ${e} for edit normalization: ${i instanceof Error ? i.message : String(i)}`,
        { level: "error" },
      );
  }
  return { file_path: e, edits: n };
}
function ge(e, n, r) {
  let i = null,
    o = null,
    u = null,
    c = null;
  try {
    i = N(r, e);
  } catch (a) {
    o = d(a);
  }
  try {
    u = N(r, n);
  } catch (a) {
    c = d(a);
  }
  if (o !== null && c !== null) return o === c;
  if (o !== null || c !== null) return !1;
  return i === u;
}
function dXi(e, n) {
  return (
    e.file_path === n.file_path &&
    e.edits.length === n.edits.length &&
    e.edits.every((r, i) => {
      let o = n.edits[i];
      return (
        o !== void 0 &&
        r.old_string === o.old_string &&
        r.new_string === o.new_string &&
        r.replace_all === o.replace_all
      );
    })
  );
}
function q$l(e, n) {
  if (e.file_path !== n.file_path) return !1;
  if (dXi(e, n)) return !0;
  let r = "";
  if (
    (!Qo(e.file_path) || wu(e.file_path)) &&
    !mC(e.file_path) &&
    !Vv(e.file_path) &&
    !Vv(ce(e.file_path))
  )
    try {
      r = I(e.file_path);
    } catch (i) {
      if (yF(i) || kfe(i) || b(i) === "EAGAIN") return !1;
      if (!Z(i)) throw i;
    }
  else return !1;
  return ge(e.edits, n.edits, r);
}
import { open as me } from "fs/promises";
var S = 8192,
  HYt = 10485760,
  B = 10,
  he = 13;
async function Y$l(e, n, r = 3) {
  let i = await cXi(e);
  if (i === null) return null;
  try {
    return await zUs(i, n, r);
  } finally {
    await i.close();
  }
}
async function cXi(e) {
  if (Oa(e) || Vv(e)) return null;
  if (e.includes("\x00")) return null;
  try {
    return await me(e, "r");
  } catch (n) {
    if (q(n)) return null;
    throw n;
  }
}
async function zUs(e, n, r) {
  if (n === "") return { content: "", lineOffset: 1, truncated: !1 };
  let i = Buffer.from(n, "utf8"),
    o = 0;
  for (let g = 0; g < i.length; g++) if (i[g] === B) o++;
  let u,
    c = i.length + o - 1,
    a = Math.max(S, c),
    f = Buffer.allocUnsafe(a + c),
    p = 0,
    E = 0,
    _ = 0;
  while (p < HYt) {
    let { bytesRead: g } = await e.read(f, _, a, p);
    if (g === 0) break;
    let h = _ + g;
    if (p === 0 && vTe(f.subarray(0, h)) !== "utf8")
      return { content: "", lineOffset: 1, truncated: !1 };
    let y = J(f, i, h),
      x = i.length;
    if (y === -1 && o > 0)
      (u ??= Buffer.from(
        n.replaceAll(
          `
`,
          `\r
`,
        ),
        "utf8",
      )),
        (y = J(f, u, h)),
        (x = u.length);
    if (y !== -1) {
      let A = p - _ + y;
      return await xe(e, f, A, x, r, E + jHt(f.subarray(0, y)));
    }
    p += g;
    let T = Math.min(c, h);
    (E += jHt(f.subarray(0, h - T))), (_ = T), f.copyWithin(0, h - _, h);
  }
  return { content: "", lineOffset: 1, truncated: p >= HYt };
}
async function uXi(e) {
  let n = Buffer.allocUnsafe(S),
    r = 0;
  for (;;) {
    if (r === n.length) {
      let o = Buffer.allocUnsafe(Math.min(n.length * 2, HYt + S));
      n.copy(o, 0, 0, r), (n = o);
    }
    let { bytesRead: i } = await e.read(n, r, n.length - r, r);
    if (i === 0) break;
    if (((r += i), r > HYt)) return null;
  }
  return AV(n.subarray(0, r));
}
function J(e, n, r) {
  let i = e.indexOf(n);
  return i === -1 || i + n.length > r ? -1 : i;
}
function V(e) {
  return (e & 192) === 128;
}
function Ee(e) {
  return e >= 240 ? 4 : e >= 224 ? 3 : e >= 192 ? 2 : 1;
}
function _e(e, n) {
  let r = e.toString("utf8", 0, n);
  return r.includes("\r")
    ? r.replaceAll(
        `\r
`,
        `
`,
      )
    : r;
}
async function xe(e, n, r, i, o, u) {
  let c = Math.min(r, S),
    { bytesRead: a } = await e.read(n, 0, c, r - c),
    f = r,
    p = 0;
  for (let m = a - 1; m >= 0 && p <= o; m--) {
    if (n[m] === B) {
      if ((p++, p > o)) break;
    }
    f--;
  }
  let E = r - a;
  for (let m = 0; m < 3 && f < r && V(n[f - E]); m++) f++;
  let _ = r - f,
    g = u - jHt(n.subarray(a - _, a)) + 1,
    h = r + i,
    { bytesRead: y } = await e.read(n, 0, S, h),
    x = h;
  p = 0;
  for (let m = 0; m < y; m++)
    if ((x++, n[m] === B)) {
      if ((p++, p >= o + 1)) break;
    }
  for (let m = 0; m <= 3 && x - 1 - m >= h; m++) {
    let C = n[x - 1 - m - h];
    if (V(C)) continue;
    if (C >= 192 && Ee(C) > m + 1) x -= m + 1;
    break;
  }
  if (x > h && n[x - 1 - h] === he) x--;
  let T = x - f,
    A = T <= n.length ? n : Buffer.allocUnsafe(T),
    { bytesRead: ee } = await e.read(A, 0, T, f);
  return { content: _e(A, ee), lineOffset: g, truncated: !1 };
}
export {
  Qbn,
  o0r,
  r0r,
  H8n,
  B5e,
  j5e,
  N8n,
  jUs,
  F8n,
  Zbn,
  hLt,
  VHo,
  z$l,
  Hyt,
  sXi,
  qHo,
  YHo,
  WUs,
  XHo,
  iXi,
  aXi,
  JHo,
  lXi,
  K$l,
  V$l,
  GUs,
  dXi,
  q$l,
  HYt,
  Y$l,
  cXi,
  zUs,
  uXi,
};
