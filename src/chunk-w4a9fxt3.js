// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn, VD } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ot, Jut } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ne, OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { Cfe } from "/$bunfs/root/chunk-z59grn2w.js";
import { rmo } from "/$bunfs/root/chunk-hyt2v425.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
import { randomUUID as Te } from "crypto";
import {
  closeSync as be,
  constants as x,
  fstatSync as ke,
  lstatSync as xe,
  openSync as Pe,
  readSync as _e,
} from "fs";
import {
  lstat as te,
  open as B,
  lstat as I,
  readdir as P,
  realpath as re,
  rename as Ee,
  stat as Le,
} from "fs/promises";
import { basename as N, dirname as C, isAbsolute as Re, join as S } from "path";
import { createInterface as Oe } from "readline";
var Ser =
    `

This is how Claude Code surfaces a prompt a plugin submits between ` +
    "turns \u2014 it starts this turn in the user's place. Address the message above.",
  cza = (e) =>
    "The " +
    e +
    ` plugin sent a message:
`,
  Nrs = (e, n) =>
    `The ${e} plugin sent a message while you were working:
${n}

This is how Claude Code surfaces prompts a plugin submits mid-turn ` +
    "\u2014 within the running turn, often alongside the next tool result. " +
    "Address the message above as you continue this turn.",
  cpo = (e) => `Prompt from the ${e} plugin`,
  aX = (e) => e.origin?.kind === "plugin" && e.promptSource !== void 0,
  fe = (e) =>
    typeof e === "object" &&
    e !== null &&
    "text" in e &&
    typeof e.text === "string" &&
    e.text !== "",
  pe = (e) =>
    e.length > 28 &&
    e.startsWith("The ") &&
    e.endsWith(` plugin sent a message:
`);
function upo(e, n) {
  let t = e.slice(
    0,
    e.indexOf(`
`) + 1,
  );
  return fe(n) && pe(t) && e === t + n.text + Ser
    ? { label: t.slice(4, -24), text: n.text }
    : void 0;
}
function D(e, n, t) {
  let r = upo(e, n);
  if (r === void 0) return e;
  return `${cpo(r.label)}${t}${r.text}`;
}
var uTe = (e, n) => D(e, n, ": "),
  uza = (e, n) =>
    D(
      e,
      n,
      `
`,
    );
var aJe = "pasted_content",
  yan = 4,
  lJe = '<pasted_content id="',
  fza = `">
`,
  Frs = '</pasted_content id="';
function NAt(e) {
  return `<pasted_content id="${e}">
`;
}
function _an(e) {
  return `</pasted_content id="${e}">
`;
}
function pza(e) {
  if (e.length !== 4) return !1;
  for (let n = 0; n < e.length; n++) {
    let t = e.charCodeAt(n);
    if (!((t >= 48 && t <= 57) || (t >= 97 && t <= 102))) return !1;
  }
  return !0;
}
var mza = /[([{"'`]/,
  hza = /[)\]}"'`.,;:!?]/;
function gza(e, n = 0, t = e.length) {
  let r = n;
  while (r < t && hza.test(e[r])) r++;
  return r >= t || /\s/.test(e[r]);
}
function FAt(e) {
  let n = [],
    t = 0,
    r = 0;
  for (;;) {
    let i = e.indexOf('<pasted_content id="', r);
    if (i === -1) break;
    let o = i + 20,
      s = e.slice(o, o + 4);
    if (
      !pza(s) ||
      !e.startsWith(
        `">
`,
        o + 4,
      )
    ) {
      r = o;
      continue;
    }
    let a = o + 4 + 3,
      c = _an(s).slice(0, -1),
      d =
        e.indexOf(
          `
${c}`,
          a - 1,
        ) + 1;
    if (d === 0) break;
    let p = i;
    for (
      let l = 0;
      l < 2 &&
      p > t &&
      e[p - 1] ===
        `
`;
      l++
    )
      p--;
    if (p > t) n.push({ kind: "text", text: e.slice(t, p) });
    t = d + c.length;
    for (
      let l = 0;
      l < 2 &&
      e[t] ===
        `
`;
      l++
    )
      t++;
    n.push({ kind: "block", id: s, body: e.slice(a, d - 1), raw: e.slice(p, t) }), (r = t);
  }
  if (t < e.length) n.push({ kind: "text", text: e.slice(t) });
  return n;
}
function $rs(e) {
  let n = FAt(e);
  if (!n.some((t) => t.kind === "block")) return e;
  return n
    .map((t) => (t.kind === "text" ? t.text : t.body))
    .join(`

`)
    .trim();
}
function WVe(e) {
  let n = FAt(e);
  if (n.length === 1 && n[0] !== void 0 && n[0].kind === "text") return e;
  return n.map((t) => (t.kind === "text" ? t.text : t.body)).join("");
}
function WRd(e, n) {
  let t = FAt(e);
  if (!t.some((o) => o.kind === "block" && o.id === n)) return e;
  let r = "",
    i = !1;
  for (let [o, s] of t.entries()) {
    let a = t[o + 1],
      u = a?.kind === "block" && a.id === n;
    if (s.kind === "text" || s.id !== n) {
      let f = s.kind === "text" ? s.text : s.raw;
      if (i) f = f.replace(/^\s+/, "");
      if (
        u &&
        a.body.includes(`
`)
      )
        f = f.replace(/\s+$/, "");
      if (f === "") continue;
      if (i && r !== "")
        r += `
`;
      (r += f), (i = !1);
      continue;
    }
    let c = s.body.includes(`
`),
      d = r.length;
    while (d > 0 && mza.test(r[d - 1])) d--;
    let p = d === 0 || /\s/.test(r[d - 1]);
    if ((c || i || !p) && r !== "")
      r += `
`;
    r += s.body;
    let l = a === void 0 ? "" : a.kind === "text" ? a.text : a.raw;
    i = c || u || /^\s\s/.test(l) || !gza(l);
  }
  return r;
}
var yza = /^(?:\s*<[a-z][\w-]*[\s>]|\[Request interrupted by user[^\]]*\])/,
  ge = /<command-name>(.*?)<\/command-name>/;
function KWt(e, n, t = "stored") {
  if (e.type !== "user") return;
  if (e.isMeta === !0 || e.isCompactSummary === !0) return;
  let r = e.message;
  if (!r) return;
  let i = r.content,
    o = t === "shown" && typeof i === "string" ? uTe(i, e.pluginPrompt) : i,
    s = o !== i,
    a = [];
  if (typeof o === "string") a.push(o);
  else if (Array.isArray(i))
    for (let u of i) {
      if (!u || typeof u !== "object") continue;
      if (u.type === "tool_result") return;
      if (u.type === "text" && typeof u.text === "string") a.push(u.text);
    }
  for (let u of a) {
    let c = WVe(u)
      .replaceAll(
        `
`,
        " ",
      )
      .trim();
    if (!c) continue;
    let d = s ? null : ge.exec(c);
    if (d?.[1] !== void 0) {
      if (!n.commandFallback) n.commandFallback = d[1];
      continue;
    }
    let p = s ? null : /<bash-input>([\s\S]*?)<\/bash-input>/.exec(c);
    if (p?.[1] !== void 0) return `! ${p[1].trim()}`;
    if (yza.test(c)) continue;
    if (c.length > 200) c = ne(c, 200).trim() + "\u2026";
    return c;
  }
  return;
}
import { once as W } from "events";
import { createWriteStream as me } from "fs";
var ye = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function LW(e) {
  if (typeof e !== "string") return null;
  return ye.test(e) ? e : null;
}
async function $At(e, n, t) {
  return H(e, n, "w", t);
}
async function cui(e, n, t) {
  return H(e, n, "a", t);
}
var he = 262144;
async function H(e, n, t, r) {
  if (r !== void 0 && r.hoverRestOn && (t === "w" || n.length > 0)) return Se(r.source, n, t);
  let i = me(e, { mode: 384, flags: t });
  try {
    let o = "";
    for (let s of n)
      if (
        ((o +=
          JSON.stringify(s) +
          `
`),
        o.length >= he)
      ) {
        let a = i.write(o);
        if (((o = ""), !a)) await W(i, "drain");
      }
    if (o !== "") i.write(o);
    i.end(), await W(i, "finish");
  } catch (o) {
    throw (i.destroy(), o);
  }
}
async function Se(e, n, t) {
  let { backend: r, key: i } = e,
    o = n.map((a) => ({
      data:
        JSON.stringify(a) +
        `
`,
    }));
  if (t === "w") {
    let a = await r.replaceRecords(i, o, { publishDiscipline: "inPlace", mode: 384 });
    if (!a.ok) throw Error("transcript stream replace failed", { cause: a.error });
    return;
  }
  let s = await r.append(i, o);
  if (!s.ok) throw Error("transcript stream append failed", { cause: s.error });
}
var Fae = 200;
function we(e) {
  return Math.abs(Cfe(e)).toString(36);
}
function T(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "-");
}
function y1(e) {
  let n = T(e);
  if (n.length <= Fae) return n;
  return `${n.slice(0, Fae)}-${we(e)}`;
}
function mI(e) {
  return Jut() ?? y1(e);
}
var GRd = "voice_call_talk_line_v1",
  zRd = "voice-call-talk/1",
  wer = '"subtype":"voice_call_talk"';
function ber(e) {
  if (e.type === "user" && e.origin?.kind === "voice-call") {
    let { type: l, message: f, origin: g, ...m } = e;
    return { ...m, ...j(f?.content), origin: e.origin };
  }
  if (
    e.type !== "attachment" ||
    e.attachment?.type !== "queued_command" ||
    e.attachment.origin?.kind !== "voice-call"
  )
    return e;
  let { type: n, prompt: t, origin: r, ...i } = e.attachment,
    {
      type: o,
      attachment: s,
      rendered: a,
      renderedInHumanTurn: u,
      renderedRole: c,
      renderedBesideToolResult: d,
      ...p
    } = e;
  return {
    ...p,
    ...j(t),
    origin: e.attachment.origin,
    fold: {
      command: i,
      rendered: a,
      renderedInHumanTurn: u,
      renderedRole: c,
      renderedBesideToolResult: d,
    },
  };
}
function ker(e) {
  if (!k(e) || e.type !== "system" || e.subtype !== "voice_call_talk") return e;
  let { subtype: n, level: t, msgV: r, content: i, blocks: o, fold: s, ...a } = e;
  if (typeof i !== "string" || !k(a.origin) || a.origin.kind !== "voice-call") return e;
  let u = Array.isArray(o) ? o : i;
  if (s === void 0) return { ...a, type: "user", message: { role: "user", content: u } };
  if (!k(s) || !k(s.command)) return e;
  let { isMeta: c, origin: d, ...p } = a,
    { command: l, ...f } = s;
  return {
    ...f,
    ...p,
    type: "attachment",
    attachment: { ...l, type: "queued_command", prompt: u, origin: d },
  };
}
function j(e) {
  return {
    type: "system",
    subtype: "voice_call_talk",
    level: "info",
    isMeta: !0,
    msgV: 1,
    ...(Array.isArray(e)
      ? {
          content: e
            .flatMap((n) => (n?.type === "text" ? [n.text] : []))
            .join(`
`),
          blocks: e,
        }
      : { content: typeof e === "string" ? e : "" }),
  };
}
var Z_ = 65536,
  ver = new Set(["sdk-cli", "sdk-ts", "sdk-py"]);
function _za(e, n) {
  let t = hUe(e, "entrypoint") ?? UAt(n, "entrypoint");
  if (t && ver.has(t)) return !0;
  let r =
      e
        .split(`
`)
        .find((o) => o.includes('"parentUuid":')) ?? e,
    i = hUe(r, "sessionKind");
  return i === "daemon" || i === "daemon-worker";
}
var U = [
  '"customTitle":',
  '"aiTitle":',
  '"tag":',
  '"lastPrompt":',
  '"summary":',
  '"relocatedCwd":',
];
class Urs extends Error {}
class uui {
  longestPart = "";
  longestText = "";
  lastKeyAt;
  latin1;
  constructor(e) {
    this.latin1 = e.toString("latin1");
  }
  decode(e) {
    if (e === this.longestPart) return this.longestText;
    let n;
    try {
      n = Buffer.from(e, "latin1").toString("utf8");
    } catch (t) {
      throw new Urs("no text for the window", { cause: t });
    }
    if (e.length > this.longestPart.length) (this.longestPart = e), (this.longestText = n);
    return n;
  }
  upToLastLineWith(e) {
    let n = `"${e}":`;
    if (!U.includes(n)) return this.latin1;
    if (this.lastKeyAt === void 0) {
      this.lastKeyAt = new Map();
      let i = /(?:tle|tag|mpt|ary|Cwd)":/g;
      while (i.test(this.latin1))
        for (let o of U)
          if (this.latin1.endsWith(o, i.lastIndex)) this.lastKeyAt.set(o, i.lastIndex);
    }
    let t = this.lastKeyAt.get(n);
    if (t === void 0) return "";
    let r = this.latin1.indexOf(
      `
`,
      t,
    );
    return r < 0 ? this.latin1 : this.latin1.slice(0, r);
  }
}
function b_e(e) {
  return typeof e === "string" ? e : e.latin1;
}
function dJe(e, n) {
  return typeof e === "string" ? n : e.decode(n);
}
function ie(e) {
  if (!e.includes("\\")) return OE(e);
  try {
    return JSON.parse(`"${e}"`);
  } catch {
    return OE(e);
  }
}
function hUe(e, n) {
  let t = b_e(e),
    r = [`"${n}":"`, `"${n}": "`];
  for (let i of r) {
    let o = t.indexOf(i);
    if (o < 0) continue;
    let s = o + i.length,
      a = s;
    while (a < t.length) {
      if (t[a] === "\\") {
        a += 2;
        continue;
      }
      if (t[a] === '"') return ie(dJe(e, t.slice(s, a)));
      a++;
    }
  }
  return;
}
var Ae = 8192;
function UAt(e, n) {
  let t = b_e(e),
    r = `"${n}":"`,
    i = [r, `"${n}": "`],
    o = t.indexOf(`",${r}`, t.length - Ae),
    a =
      (o > 0 && t[o - 1] !== "\\" && !t.endsWith(r, o + 1) ? G(t, i, o + 2) : void 0) ?? G(t, i, 0);
  return a === void 0 ? void 0 : ie(dJe(e, a));
}
function G(e, n, t) {
  let r,
    i = -1;
  for (let o of n) {
    let s = t;
    while (!0) {
      let a = e.indexOf(o, s);
      if (a < 0) break;
      let u = a + o.length,
        c = u;
      while (c < e.length) {
        if (e[c] === "\\") {
          c += 2;
          continue;
        }
        if (e[c] === '"') {
          if (a > i) (r = e.slice(u, c)), (i = a);
          break;
        }
        c++;
      }
      s = c + 1;
    }
  }
  return r;
}
function VY(e, n, t) {
  return F(e, t, n);
}
var ve = { "custom-title": "customTitle", "ai-title": "aiTitle", tag: "tag" };
function $ae(e, n, t = "older") {
  return F(e, ve[n], n, t);
}
function V(e, n, t) {
  try {
    let r = JSON.parse(e);
    if (De(r) && (t === void 0 || r.type === t)) {
      let i = r[n];
      if (typeof i === "string") return i;
    }
    return;
  } catch {
    return null;
  }
}
var J = 4096;
function F(e, n, t, r) {
  let i = typeof e === "string" || r === "none" ? b_e(e) : e.upToLastLineWith(n),
    o =
      t === void 0
        ? void 0
        : r === void 0
          ? [`"type":"${t}"`]
          : [`"type":"${t}"`, `"type": "${t}"`],
    s = `"${n}":`,
    a = r !== "none" && i.length > J,
    u = [],
    { length: c, length: d } = i;
  while (d > 0) {
    let p = d - 1;
    if (a) {
      c = Math.min(c, d);
      while (u.length === 0 && c >= s.length) {
        let h = Math.max(0, c - J),
          y = i.slice(h, c),
          w = y.indexOf(s);
        while (w >= 0) u.push(h + w), (w = y.indexOf(s, w + 1));
        c = h + s.length - 1;
      }
      let g = u.pop();
      if (g === void 0) break;
      if (g >= d) continue;
      p = g;
      let m = i.indexOf(
        `
`,
        p,
      );
      d = m < 0 ? i.length : m;
    }
    let l = i.lastIndexOf(
        `
`,
        p,
      ),
      f = i.slice(l + 1, d);
    if (
      ((d = l), (f.includes(s) || r === "none") && (o === void 0 || o.some((g) => f.includes(g))))
    ) {
      let g = dJe(e, f),
        m = V(g, n, t);
      if (m === null && r !== void 0) {
        let h = g.lastIndexOf(`{${o?.[0]}`);
        if (
          ((m = h > 0 && !":,[".includes(g.charAt(h - 1)) ? V(g.slice(h), n, t) : null),
          m === null && r === "none")
        )
          return;
      }
      if (typeof m === "string") return m;
    }
    if (l < 0) break;
  }
  return;
}
function mfe(e, n) {
  let t = b_e(e),
    r = `"${n}":`,
    i = 0;
  while (i < t.length) {
    let o = t.indexOf(
        `
`,
        i,
      ),
      s = o < 0 ? t.slice(i) : t.slice(i, o);
    if (((i = o < 0 ? t.length : o + 1), s.includes(r))) {
      let a = dJe(e, s);
      try {
        let u = JSON.parse(a);
        if (De(u)) {
          let c = u[n];
          if (typeof c === "string") return c;
        }
      } catch {}
    }
  }
  return;
}
function GVe(e, n) {
  return F(e, n);
}
function KRd(e, n) {
  return e?.realWorkspacePath === void 0
    ? void 0
    : { hoverRestOn: n, realPath: e.realWorkspacePath };
}
function Sza(e, n = "stored") {
  let t = b_e(e),
    r = 0,
    i = { commandFallback: "" };
  while (r < t.length) {
    let o = t.indexOf(
        `
`,
        r,
      ),
      s = o >= 0 ? t.slice(r, o) : t.slice(r);
    if (
      ((r = o >= 0 ? o + 1 : t.length),
      !s.includes('"type":"user"') && !s.includes('"type": "user"'))
    )
      continue;
    if (s.includes('"tool_result"')) continue;
    if (s.includes('"isMeta":true') || s.includes('"isMeta": true')) continue;
    if (s.includes('"isCompactSummary":true') || s.includes('"isCompactSummary": true')) continue;
    let a = dJe(e, s);
    try {
      let u = JSON.parse(a),
        c = KWt(u, i, n);
      if (c !== void 0) return c;
    } catch {
      continue;
    }
  }
  return i.commandFallback;
}
function wza(e) {
  let n = 0;
  while (n < e.length) {
    let t = e.indexOf(
        `
`,
        n,
      ),
      r = t >= 0 ? e.slice(n, t) : e.slice(n);
    if (
      ((n = t >= 0 ? t + 1 : e.length),
      !r.includes('"type":"user"') && !r.includes('"type": "user"'))
    )
      continue;
    if (r.includes('"tool_result"')) continue;
    if (r.includes('"isMeta":true') || r.includes('"isMeta": true')) continue;
    if (r.includes('"type":"image"') || r.includes('"type": "image"')) return "Image";
    if (r.includes('"type":"document"') || r.includes('"type": "document"')) return "Document";
  }
  return "";
}
function _5d(e, n = "stored") {
  let t = { commandFallback: "" };
  for (let r of e) {
    if (!De(r)) continue;
    let i = KWt(r, t, n);
    if (i !== void 0) return i;
  }
  return t.commandFallback;
}
var _ = x.O_RDONLY | x.O_NOFOLLOW | x.O_NONBLOCK;
async function O(e, n, t) {
  let r = 0;
  while (r < Z_) {
    let { bytesRead: i } = await e.read(n, r, Z_ - r, t + r);
    if (i <= 0) break;
    r += i;
  }
  return r;
}
async function Xct(e, n, t, r, i) {
  if (r !== void 0 && r.hoverRestOn) return Be(r.source);
  try {
    if (_ === x.O_RDONLY) {
      if (!(await te(e)).isFile()) return { head: "", tail: "" };
    }
    let o = await B(e, _);
    try {
      if (!(await o.stat()).isFile()) return { head: "", tail: "" };
      let s = await O(o, t, 0);
      if (s === 0) return { head: "", tail: "" };
      let a = i ? i(t.subarray(0, s), "head") : t.toString("utf8", 0, s),
        u = Math.max(0, n - Z_),
        c = a;
      if (u > 0) {
        let d = await O(o, t, u);
        if (((c = i ? i(t.subarray(0, d), "tail") : t.toString("utf8", 0, d)), d < Z_))
          return { head: a, tail: c, tailCameShort: !0 };
      } else if (n < Z_ && s === Z_) return { head: a, tail: c, tailCameShort: !0 };
      return { head: a, tail: c };
    } finally {
      await o.close();
    }
  } catch {
    return { head: "", tail: "" };
  }
}
function bza(e) {
  let n;
  try {
    if (_ === x.O_RDONLY) {
      let u = xe(e);
      if (!u.isFile()) return u.isSymbolicLink() ? void 0 : { head: "", tail: "" };
    }
    n = Pe(e, _);
    let t = ke(n);
    if (!t.isFile()) return { head: "", tail: "" };
    let r = Buffer.allocUnsafe(Z_),
      i = n,
      o = (u) => {
        let c = 0;
        while (c < Z_) {
          let d = _e(i, r, c, Z_ - c, u + c);
          if (d <= 0) break;
          c += d;
        }
        return r.toString("utf8", 0, c);
      },
      s = o(0),
      a = Math.max(0, t.size - Z_);
    return { head: s, tail: a > 0 ? o(a) : s };
  } catch (t) {
    return L(t) ? { head: "", tail: "" } : void 0;
  } finally {
    if (n !== void 0) be(n);
  }
}
async function Be(e) {
  let n = await oe(e);
  return n === null ? { head: "", tail: "" } : { head: n.head, tail: n.tail };
}
function BAt(e) {
  let n = e.indexOf(`
`);
  return n >= 0 ? e.slice(n + 1) : "";
}
async function oe(e) {
  let { backend: n, key: t } = e;
  try {
    let r = await n.read([
      { key: t, offset: 0, length: Z_ },
      { key: t, tail: Z_ },
    ]);
    if (!r.ok) return null;
    let [i, o] = r.value.items;
    if (!i.found || i.value.length === 0) return null;
    let s = z(i.value),
      a = o.found && o.value.length > 0 ? z(o.value) : s;
    return { head: s, tail: a, mtimeMs: i.mtimeMs, totalBytes: i.totalBytes };
  } catch {
    return null;
  }
}
function z(e) {
  return Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("utf8");
}
async function Brs(e, n) {
  return (await San(e, n)) !== "none";
}
async function San(e, n) {
  if (n !== void 0 && n.hoverRestOn) return Eer(n.source);
  try {
    if (!(await I(e)).isFile()) return "none";
  } catch (r) {
    return L(r) ? "none" : "unknown";
  }
  let t;
  try {
    t = await B(e, "r");
  } catch (r) {
    return L(r) ? "none" : "unknown";
  }
  try {
    let r = Oe({ input: t.createReadStream() });
    for await (let i of r)
      if (i.includes('"type":"user"') || i.includes('"type":"assistant"') || i.includes(wer))
        return (r.close(), "has");
    return "none";
  } catch {
    return "unknown";
  } finally {
    await t.close().catch(() => {});
  }
}
var Ie = 65536,
  Ne = 4194304,
  Ce = Buffer.from('"type":"user"'),
  Fe = Buffer.from('"type":"assistant"'),
  Me = Buffer.from(wer);
function Ke(e) {
  return e.includes(Ce) || e.includes(Fe) || e.includes(Me);
}
var fui = 1e4;
function Jct(e, n) {
  if (
    e.kind !== "scope" ||
    e.scope.namespace !== "transcript" ||
    e.scope.projectKey === void 0 ||
    e.scope.sessionId !== void 0 ||
    !n(e.scope.projectKey)
  )
    return;
  return e.scope.projectKey;
}
async function Eer(e, n = Ke) {
  let { backend: t, key: r } = e,
    i,
    o = !1,
    s = 0,
    a = 0;
  try {
    for (;;) {
      if (++a > fui) return "unknown";
      let u = await t.readRecords(r, {
        order: "forward",
        maxBytes: i === void 0 ? Ie : Ne,
        ...(i !== void 0 && { fromSeq: i }),
      });
      if (!u.ok) return u.error.code === "NotFound" ? "none" : "unknown";
      s += u.value.items.length;
      for (let d of u.value.items) {
        let p = Buffer.from(d.data.buffer, d.data.byteOffset, d.data.byteLength);
        if (n(p)) return "has";
        if (d.truncated === !0) o = !0;
      }
      let c = u.value.nextSeq;
      if (c === void 0) {
        if (o) return "unknown";
        if (u.value.items.length === 0 && i !== void 0) return "unknown";
        let d = await t.statStream(r);
        if (!d.ok) return d.error.code === "NotFound" ? "none" : "unknown";
        return d.value.recordCount > s ? "unknown" : "none";
      }
      if (i !== void 0 && c <= i) return "unknown";
      i = c;
    }
  } catch {
    return "unknown";
  }
}
async function VWt(e, n) {
  let t = `orphaned-${Date.now()}-${Te().slice(0, 8)}`,
    r = n !== void 0 && n.hoverRestOn ? n.source : void 0,
    i = r !== void 0 && e.endsWith(".jsonl") ? se(e, N(e, ".jsonl"), r) : void 0;
  if (i !== void 0 && r !== void 0) {
    let { key: s } = i;
    if (s.namespace !== "transcript") return !1;
    try {
      return (await i.backend.move(s, r.transcriptKey(s.projectKey, `${s.sessionId}.${t}`))).ok;
    } catch {
      return !1;
    }
  }
  let o = `${e.endsWith(".jsonl") ? e.slice(0, -6) : e}.${t}.jsonl`;
  try {
    return (await Ee(e, o), !0);
  } catch {
    return !1;
  }
}
function jAt(e) {
  return Re(e) && e.endsWith(".jsonl");
}
async function fTe(e, n, t, r, i) {
  let o = await Wv(n, KRd(i?.source, i?.hoverRestOn === !0));
  if (LW(e) === null)
    return { path: S(oP(o), "invalid-resume-id.jsonl"), hasMessages: !1, via: "computed" };
  let s = S(oP(o), `${e}.jsonl`),
    a = [];
  if (t !== void 0)
    a.push(
      t.endsWith(`${e}.jsonl`)
        ? { path: t, via: "linkScanPath" }
        : { path: S(C(t), `${e}.jsonl`), via: "linkScanDir" },
    );
  let u = i !== void 0 && i.hoverRestOn ? { ...i, source: jrs(i.source) } : void 0;
  for (let l of await oMe(o, u)) a.push({ path: S(l, `${e}.jsonl`), via: "projectDir" });
  a.push({ path: s, via: "computed" });
  let c = new Set(),
    d = (l) => We(l, e, u),
    p;
  for (let l of a) {
    if (c.has(l.path)) continue;
    c.add(l.path);
    let f = await d(l.path);
    if (f === "has") return { ...l, hasMessages: !0 };
    if (f === "unverifiable" && p === void 0) p = l;
  }
  if (r?.crossWorktree !== !1)
    for (let { projectDir: l } of await ue(o, u)) {
      let f = S(l, `${e}.jsonl`);
      if (u !== void 0) {
        if (c.has(f)) continue;
        c.add(f);
      }
      let g = await d(f);
      if (g === "has") return { path: f, via: "worktreeProjectDir", hasMessages: !0 };
      if (g === "unverifiable" && p === void 0) p = { path: f, via: "worktreeProjectDir" };
    }
  if (r?.crossWorktree !== !1) {
    let l = await fpo(e, c, u);
    if (l !== null) return { path: l, via: "projectsScan", hasMessages: !0 };
  }
  if (p !== void 0) return { ...p, hasMessages: !0, unverifiable: !0 };
  return { ...a[0], hasMessages: !1 };
}
function se(e, n, t) {
  let r = wan(C(e), t.isKeySegment);
  if (r === void 0 || N(e) !== `${n}.jsonl` || !t.isKeySegment(n)) return;
  return { backend: t.backend, key: t.transcriptKey(r, n) };
}
async function We(e, n, t) {
  let r = t !== void 0 && t.hoverRestOn ? se(e, n, t.source) : void 0;
  if (r === void 0) return (await Brs(e)) ? "has" : "none";
  let i = await Eer(r);
  if (i === "has") return "has";
  try {
    if (!(await I(e)).isFile()) return "none";
  } catch (o) {
    if (!L(o)) return "has";
    return i === "unknown" ? "unverifiable" : "none";
  }
  return (await Brs(e)) ? "has" : "none";
}
function L(e) {
  return e !== null && typeof e === "object" && "code" in e && e.code === "ENOENT";
}
function M(e) {
  return { skipScopeStats: !0, skipKeyStats: !0, ...(e !== void 0 && { cursor: e }) };
}
function jrs(e) {
  let n = new Map(),
    t = new Proxy(e.backend, {
      get(r, i, o) {
        let s = Reflect.get(r, i, o);
        if (i !== "listEntries") return typeof s === "function" ? s.bind(r) : s;
        return (u, c) => {
          if (
            !(
              u.namespace === "transcript" &&
              !("projectKey" in u) &&
              Object.keys(c ?? {}).every(
                (f) => f === "cursor" || f === "skipScopeStats" || f === "skipKeyStats",
              )
            )
          )
            return r.listEntries(u, c);
          let p = [c?.cursor ?? "", c?.skipScopeStats, c?.skipKeyStats].map(String).join("\x00"),
            l = n.get(p);
          if (l === void 0) {
            (l = r.listEntries(u, c)), n.set(p, l);
            let f = () => {
              n.delete(p);
            };
            l.then((g) => {
              if (!g.ok) f();
            }, f);
          }
          return l;
        };
      },
    });
  return { ...e, backend: t };
}
var Y = 4;
async function fpo(e, n = new Set(), t) {
  if (LW(e) === null) return null;
  if (t !== void 0 && t.hoverRestOn && t.source.isKeySegment(e)) return He(e, n, t.source);
  let r = Ep(),
    i = null;
  try {
    let o = (await P(r, { withFileTypes: !0 }))
      .filter((s) => s.isDirectory())
      .map((s) => S(r, s.name, `${e}.jsonl`))
      .filter((s) => !n.has(s));
    for (let s = 0; s < o.length; s += Y) {
      let a = o.slice(s, s + Y).map((u) => ({ path: u, absent: I(u).then(() => !1, L) }));
      for (let { path: u, absent: c } of a) {
        if ((await c) || (await San(u)) !== "has") continue;
        if (i !== null) return null;
        i = u;
      }
    }
  } catch {
    return null;
  }
  return i;
}
async function He(e, n, t) {
  let { backend: r, transcriptKey: i, isKeySegment: o } = t,
    s = Ep(),
    a = null,
    u = !1,
    c = new Set();
  try {
    let d = await Tc(
      (p) => r.listEntries({ namespace: "transcript" }, M(p)),
      async (p) => {
        for (let l of p) {
          let f = Jct(l, o);
          if (f === void 0) continue;
          let g = S(s, f, `${e}.jsonl`);
          if (c.has(g) || n.has(g)) continue;
          c.add(g);
          let m = await Eer({ backend: r, key: i(f, e) });
          if (m === "unknown")
            try {
              m = (await I(g)).isFile() ? await San(g) : "none";
            } catch {}
          if (m !== "has") continue;
          if (a !== null) {
            u = !0;
            return;
          }
          a = g;
        }
      },
      { until: () => u },
    );
    if (u || d.status !== "done") return null;
  } catch {
    return null;
  }
  return a;
}
var je = 600000;
function $e(e) {
  return Date.now() - Math.max(e.mtimeMs, e.ctimeMs) > je
    ? `${e.ino}:${e.size}:${e.mtimeMs}:${e.ctimeMs}`
    : void 0;
}
async function pTe(e, n, t, r) {
  if (n !== void 0 && n.hoverRestOn) return ae(n.source);
  try {
    if (_ === x.O_RDONLY) {
      if (!(await te(e)).isFile()) return null;
    }
    let i = await B(e, _);
    try {
      let o = await i.stat();
      if (!o.isFile()) return null;
      let s = t && $e(o);
      if (t?.read !== void 0 && t.read.statKey === s) {
        let { bytesRead: g } = await i.read(Buffer.allocUnsafe(1), 0, 1, 0);
        return g === 0 ? null : t.read;
      }
      let a = Buffer.allocUnsafe(Z_),
        u = await O(i, a, 0);
      if (u === 0) return null;
      let c = r?.(a.subarray(0, u)) ?? a.toString("utf8", 0, u),
        d = Math.max(0, o.size - Z_),
        p = c,
        l = u;
      if (d > 0) (l = await O(i, a, d)), (p = r?.(a.subarray(0, l)) ?? a.toString("utf8", 0, l));
      let f = o.size - d;
      return {
        mtime: o.mtime.getTime(),
        size: o.size,
        head: c,
        tail: p,
        ...(s !== void 0 && u === f && l === f && { statKey: s }),
      };
    } finally {
      await i.close();
    }
  } catch {
    return null;
  }
}
async function ae(e) {
  let n = await oe(e);
  if (n === null) return null;
  return { mtime: Math.trunc(n.mtimeMs), size: n.totalBytes, head: n.head, tail: n.tail };
}
function mTe(e, n) {
  let t = e.replaceAll("\\", "/");
  return n ? t.toLowerCase() : t;
}
function Wrs(e, n, t) {
  let r = cn(e),
    i = cn(n),
    o = (s) => (t ? s.toLowerCase() : s);
  if (o(T(r)) !== o(T(i))) return !1;
  return mTe(r, t) !== mTe(i, t);
}
async function ppo(e, n, t, r, i) {
  if (!Wrs(e, n, t)) return !1;
  if (VD(e) || VD(n)) return !1;
  if ((await r(e)) || (await r(n))) return !1;
  let o;
  try {
    if (i !== void 0 && i.hoverRestOn) {
      let a = await i.realPath(e);
      if (!a.ok || !a.value.found) return !1;
      o = cn(a.value.path);
    } else o = cn(await re(e));
  } catch {
    return !1;
  }
  let s = await Wv(n, i);
  return Wrs(o, s, t);
}
function mpo(e, n, t) {
  if (n === void 0) return !1;
  let r = mTe(cn(e), t);
  return n.some((i) => {
    let o = mTe(cn(i), t);
    return r === o || r.startsWith(o.endsWith("/") ? o : o + "/");
  });
}
function hTe() {
  return !1;
}
function Ep() {
  return S(ot(), "projects");
}
function hpo(e) {
  let n = y1(e);
  return n === mI(e) ? void 0 : n;
}
function oP(e, n = Ep()) {
  return S(n, mI(e));
}
function cJe() {
  let e = Jut();
  return e === void 0 ? null : S(Ep(), e);
}
function wan(e, n) {
  let t = N(e);
  return C(e) === Ep() && n(t) ? t : void 0;
}
async function Wv(e, n) {
  try {
    if (n !== void 0 && n.hoverRestOn) {
      let t = await n.realPath(e);
      return cn(t.ok && t.value.found ? t.value.path : e);
    }
    return cn(await re(e));
  } catch {
    return cn(e);
  }
}
function pui(e, n) {
  return [n];
}
async function ban(e, n, t, r) {
  let i = r !== void 0 && r.hoverRestOn ? r.source : void 0,
    o = i === void 0 ? void 0 : wan(e, i.isKeySegment);
  if (i !== void 0 && o !== void 0) {
    let u = await Ue(o, n, t, i);
    if (u !== void 0) return u;
  }
  if (K()) return !1;
  let s = T(n),
    a;
  try {
    a = await P(e, { withFileTypes: !0 });
  } catch {
    return !1;
  }
  for (let u of a) {
    if (!u.isFile() || !u.name.endsWith(".jsonl")) continue;
    let c = await pTe(S(e, u.name));
    if (c === null) continue;
    if (ce(c, s, t)) return !0;
  }
  return !1;
}
function ce(e, n, t) {
  let r = VY(e.tail, "relocated", "relocatedCwd") ?? mfe(e.head, "cwd");
  if (r === void 0) return !1;
  let i = T(cn(r));
  return t ? i.toLowerCase() === n.toLowerCase() : i === n;
}
async function Ue(e, n, t, r) {
  let { backend: i, transcriptKey: o, isKeySegment: s } = r,
    a = T(n),
    u = !1,
    c = new Set();
  try {
    let d = await Tc(
      (p) => i.listEntries({ namespace: "transcript", projectKey: e }, M(p)),
      async (p) => {
        for (let l of p) {
          if (
            l.kind !== "key" ||
            l.key.namespace !== "transcript" ||
            l.key.projectKey !== e ||
            l.key.agentId !== void 0 ||
            !s(l.key.sessionId) ||
            c.has(l.key.sessionId)
          )
            continue;
          let f = l.key.sessionId,
            g = await ae({ backend: i, key: o(e, f) });
          if (g === null) continue;
          if ((c.add(f), ce(g, a, t))) {
            u = !0;
            return;
          }
        }
      },
      { until: () => u },
    );
    if (u) return !0;
    if (d.status !== "done") return;
  } catch {
    return;
  }
  return !1;
}
async function oMe(e, n, t = Ep()) {
  if (n !== void 0 && n.hoverRestOn) return Ge(e, n);
  if (K()) return [];
  let r = oP(e, t),
    i = [];
  try {
    await P(r), i.push(r);
  } catch {}
  let o = hpo(e);
  if (o !== void 0) {
    let p = S(t, o);
    try {
      await P(p), i.push(p);
    } catch {}
    return i;
  }
  let s = y1(e);
  if (s.length <= Fae) return i;
  let a = !1,
    u = (p) => (a ? p.toLowerCase() : p),
    c = u(s.slice(0, Fae) + "-"),
    d = u(r);
  try {
    for (let p of await P(t, { withFileTypes: !0 })) {
      if (!p.isDirectory() || !u(p.name).startsWith(c)) continue;
      let l = S(t, p.name);
      if (u(l) !== d && (await ban(l, e, a))) i.push(l);
    }
  } catch {}
  return i;
}
async function Ge(e, n) {
  let t = await Grs(n.source);
  if (t === null) {
    let r = hpo(e);
    return [oP(e), ...(r !== void 0 ? [S(Ep(), r)] : [])];
  }
  return mui(e, t, !1, n);
}
async function Grs(e) {
  let { backend: n, isKeySegment: t } = e,
    r = [],
    i = new Set(),
    o = 0;
  try {
    if (
      (
        await Tc(
          (a) => n.listEntries({ namespace: "transcript" }, M(a)),
          (a) => {
            for (let u of a) {
              let c = Jct(u, t);
              if (c !== void 0 && !i.has(c)) i.add(c), r.push(c);
            }
            o++;
          },
        )
      ).status === "error"
    )
      return o === 0 ? null : r;
  } catch {
    return o === 0 ? null : r;
  }
  return r;
}
async function mui(e, n, t, r) {
  let i = mI(e),
    o = oP(e),
    s = hpo(e),
    a = s === void 0 && i.length > Fae ? i.slice(0, Fae) + "-" : void 0,
    u = Ep(),
    c = (y) => (t ? y.toLowerCase() : y),
    d = a !== void 0 ? c(a) : void 0,
    p = c(i),
    l = !1,
    f,
    g = [],
    m = new Set();
  for (let y of n)
    if (y === i) l = !0;
    else if (s !== void 0) {
      if (f === void 0 && c(y) === c(s)) f = S(u, y);
    } else if (d !== void 0 && c(y).startsWith(d) && c(y) !== p && !m.has(c(y)))
      m.add(c(y)), g.push(y);
  let h = [];
  for (let y of g) {
    let w = S(u, y);
    if (await ban(w, e, t, r)) h.push(w);
  }
  return [...(l ? [o] : []), ...(f !== void 0 ? [f] : []), ...h];
}
async function kza(e, n) {
  return (await oMe(e, n))[0];
}
async function ue(e, n, t = Ep()) {
  let r = [],
    { getWorktreePathsPortable: i } = await import("/$bunfs/root/chunk-5aah4k0r.js");
  for (let o of await i(e)) {
    if (o === e) continue;
    let s = await oMe(o, n, t);
    if (n !== void 0 && n.hoverRestOn) {
      let a = oP(o);
      if (!s.includes(a)) s.push(a);
    }
    for (let a of s) r.push({ worktreePath: o, projectDir: a });
  }
  return r;
}
async function gpo(...e) {
  for await (let n of fBd(...e)) return n;
  return;
}
async function* fBd(e, n, t, r, i = Ep()) {
  let o = `${e}.jsonl`,
    s = r && t !== void 0 && t.isKeySegment(e) ? jrs(t) : void 0,
    a = s === void 0 ? void 0 : { source: s, hoverRestOn: r };
  async function u(d, p) {
    let l = S(d, o);
    if (s) {
      let f = wan(d, s.isKeySegment);
      if (f !== void 0) {
        try {
          let g = await s.backend.stat(s.transcriptKey(f, e));
          if (g.ok) {
            let m = g.value.storedBytes ?? g.value.size;
            if (m > 0) return { filePath: l, projectPath: p, fileSize: m };
          }
        } catch {}
        return;
      }
    }
    try {
      let f = await Le(l);
      if (f.size > 0) return { filePath: l, projectPath: p, fileSize: f.size };
    } catch {}
    return;
  }
  if (n) {
    let d = await Wv(n, KRd(t, r)),
      p = new Set();
    for (let l of pui(n, d))
      for (let f of await oMe(l, a, i)) {
        let g = f;
        if (p.has(g)) continue;
        p.add(g);
        let m = await u(f, l);
        if (m) yield m;
      }
    for (let { worktreePath: l, projectDir: f } of await ue(d, a, i)) {
      let g = await u(f, l);
      if (g) yield g;
    }
    return;
  }
  if (s) {
    let d = new Map();
    try {
      if (
        (
          await Tc(
            (f) =>
              s.backend.listEntries(
                { namespace: "transcript" },
                f !== void 0 ? { cursor: f } : void 0,
              ),
            (f) => {
              for (let g of f) {
                let m = Jct(g, s.isKeySegment);
                if (m === void 0) continue;
                let h =
                    g.kind === "scope" && g.mtimeMs !== void 0
                      ? g.mtimeMs
                      : Number.NEGATIVE_INFINITY,
                  y = d.get(m);
                if (y === void 0) d.set(m, { projectKey: m, mtimeMs: h });
                else if (h > y.mtimeMs) y.mtimeMs = h;
              }
            },
          )
        ).status === "error"
      )
        return;
    } catch {
      return;
    }
    let p = [...d.values()];
    p.sort((l, f) =>
      l.mtimeMs !== f.mtimeMs
        ? f.mtimeMs - l.mtimeMs
        : l.projectKey < f.projectKey
          ? -1
          : l.projectKey > f.projectKey
            ? 1
            : 0,
    );
    for (let { projectKey: l } of p) {
      let f = await u(S(i, l), void 0);
      if (f) yield f;
    }
    return;
  }
  let c;
  try {
    c = await P(i);
  } catch {
    return;
  }
  for (let d of c) {
    let p = await u(S(i, d), void 0);
    if (p) yield p;
  }
}
var zrs = 1048576,
  gTe = 5242880,
  vFn = Buffer.from('"compact_boundary"');
function Ak(e, n, t, r) {
  if (r >= e.length && e.length <= 2147483647) return e.indexOf(n, t);
  let i = e.subarray(t, r).indexOf(n);
  return i < 0 ? -1 : t + i;
}
function de(e) {
  try {
    let n = JSON.parse(e);
    if (n.type !== "system" || n.subtype !== "compact_boundary") return null;
    return {
      hasPreservedSegment: Boolean(
        n.compactMetadata?.preservedSegment || n.compactMetadata?.preservedMessages,
      ),
    };
  } catch {
    return null;
  }
}
function b(e, n, t, r) {
  let i = r - t;
  if (i <= 0) return;
  if (e.len + i > e.buf.length) {
    let o = Buffer.allocUnsafe(Math.min(Math.max(e.buf.length * 2, e.len + i), e.cap));
    e.buf.copy(o, 0, 0, e.len), (e.buf = o);
  }
  n.copy(e.buf, e.len, t, r), (e.len += i);
}
function A(e, n, t, r) {
  return r - t >= n.length && e.compare(n, 0, n.length, t, t + n.length) === 0;
}
var v = Buffer.from('{"type":"attribution-snapshot"'),
  Ve = Buffer.from('{"type":"system"'),
  E = 10,
  le = Buffer.from([E]),
  R = 2147483647,
  Je = 256;
function Ter(e, n) {
  if (e.length <= R) return e.indexOf(E, n);
  for (let t = n; t < e.length; t += R) {
    let r = Ak(e, le, t, t + R);
    if (r !== -1) return r;
  }
  return -1;
}
function hui(e, n, t) {
  if (t - n > R)
    throw RangeError("This session can't be read: its transcript has a line of 2 GiB or more");
  return e.subarray(n, t).toString("utf-8");
}
function q(e, n, t) {
  if (((e.straddleSnapCarryLen = 0), (e.straddleSnapTailEnd = 0), e.carryLen === 0)) return 0;
  let r = e.carryBuf,
    i = n.indexOf(E);
  if (i === -1 || i >= t) return 0;
  let o = i + 1;
  if (A(r, v, 0, e.carryLen))
    (e.straddleSnapCarryLen = e.carryLen), (e.straddleSnapTailEnd = o), (e.lastSnapSrc = null);
  else if (e.carryLen < v.length) return 0;
  else {
    if (A(r, Ve, 0, e.carryLen)) {
      let s = de(hui(r, 0, e.carryLen) + n.toString("utf-8", 0, i));
      if (s && !(s.hasPreservedSegment && e.keepsPreserved))
        (e.out.len = 0), (e.lastSnapSrc = null);
    }
    b(e.out, r, 0, e.carryLen), b(e.out, n, 0, o);
  }
  return ((e.carryLen = 0), o);
}
function X(e, n, t) {
  let r = n.indexOf(t),
    i = 0,
    o = 0,
    s = -1,
    a = -1,
    u = n.indexOf(E);
  while (u !== -1) {
    let c = u + 1;
    if (r !== -1 && r < o) r = n.indexOf(t, o);
    if (A(n, v, o, c)) b(e.out, n, i, o), (s = o), (a = c), (i = c);
    else if (r >= o && r < Math.min(o + Je, c)) {
      let d = de(n.toString("utf-8", o, u));
      if (d && !(d.hasPreservedSegment && e.keepsPreserved))
        (e.out.len = 0), (e.lastSnapSrc = null), (s = -1), (e.straddleSnapCarryLen = 0), (i = o);
      r = n.indexOf(t, r + t.length);
    }
    (o = c), (u = n.indexOf(E, o));
  }
  return (b(e.out, n, i, o), { lastSnapStart: s, lastSnapEnd: a, trailStart: o });
}
function Z(e, n, t, r, i) {
  if (r !== -1) {
    if (((e.lastSnapLen = i - r), e.lastSnapBuf === void 0 || e.lastSnapLen > e.lastSnapBuf.length))
      e.lastSnapBuf = Buffer.allocUnsafe(e.lastSnapLen);
    n.copy(e.lastSnapBuf, 0, r, i), (e.lastSnapSrc = e.lastSnapBuf);
  } else if (e.straddleSnapCarryLen > 0) {
    if (
      ((e.lastSnapLen = e.straddleSnapCarryLen + e.straddleSnapTailEnd),
      e.lastSnapBuf === void 0 || e.lastSnapLen > e.lastSnapBuf.length)
    )
      e.lastSnapBuf = Buffer.allocUnsafe(e.lastSnapLen);
    e.carryBuf.copy(e.lastSnapBuf, 0, 0, e.straddleSnapCarryLen),
      t.copy(e.lastSnapBuf, e.straddleSnapCarryLen, 0, e.straddleSnapTailEnd),
      (e.lastSnapSrc = e.lastSnapBuf);
  }
}
function Q(e, n, t) {
  if (((e.carryLen = n.length - t), e.carryLen > 0)) {
    if (e.carryBuf === void 0 || e.carryLen > e.carryBuf.length)
      e.carryBuf = Buffer.allocUnsafe(e.carryLen);
    n.copy(e.carryBuf, 0, t, n.length);
  }
}
function ee(e) {
  if (e.carryLen > 0) {
    let n = e.carryBuf;
    if (A(n, v, 0, e.carryLen)) (e.lastSnapSrc = n), (e.lastSnapLen = e.carryLen);
    else b(e.out, n, 0, e.carryLen);
  }
  if (e.lastSnapSrc) {
    if (e.out.len > 0 && e.out.buf[e.out.len - 1] !== E) b(e.out, le, 0, 1);
    b(e.out, e.lastSnapSrc, 0, e.lastSnapLen);
  }
}
async function ze(e, n, t, r) {
  let i = 0,
    o;
  while (i < t) {
    let s = await e.readRecords(n, {
      order: "forward",
      maxBytes: zrs,
      ...(o !== void 0 && { fromSeq: o }),
    });
    if (!s.ok) throw Error("transcript record page failed during load", { cause: s.error });
    let a = [],
      u = 0;
    for (let d of s.value.items) {
      if (i + u + d.data.byteLength > t) break;
      a.push(d.data), (u += d.data.byteLength);
    }
    if (u > 0) r(Buffer.concat(a, u)), (i += u);
    let c = s.value.nextSeq;
    if (c === void 0 || a.length < s.value.items.length) return;
    if (o !== void 0 && c <= o) throw Error("transcript record cursor did not advance during load");
    o = c;
  }
}
async function vza(e, n, t, r = "keep") {
  let i = vFn,
    o = zrs,
    s = {
      out: { buf: Buffer.allocUnsafe(Math.min(n, 8388608)), len: 0, cap: n + 1 },
      keepsPreserved: r === "keep",
      lastSnapSrc: null,
      lastSnapLen: 0,
      lastSnapBuf: void 0,
      carryLen: 0,
      carryBuf: void 0,
      straddleSnapCarryLen: 0,
      straddleSnapTailEnd: 0,
    };
  if (t !== void 0 && t.hoverRestOn) {
    let { backend: c, key: d } = t.source,
      p = 0,
      l = (f) => {
        let g = f.length;
        p += g;
        let m = q(s, f, g),
          h;
        if (s.carryLen > 0) {
          let w = s.carryLen + (g - m);
          (h = Buffer.allocUnsafe(w)),
            s.carryBuf.copy(h, 0, 0, s.carryLen),
            f.copy(h, s.carryLen, m, g);
        } else h = f.subarray(m, g);
        let y = X(s, h, i);
        Z(s, h, f, y.lastSnapStart, y.lastSnapEnd), Q(s, h, y.trailStart);
      };
    while (p < n) {
      let f = await c.read([{ key: d, offset: p, length: Math.min(o, n - p) }]);
      if (!f.ok) {
        if (p === 0 && rmo(f.error)) {
          await ze(c, d, n, l);
          break;
        }
        throw Error("transcript ranged read failed", { cause: f.error });
      }
      let [g] = f.value.items;
      if (!g.found) throw Error("transcript stream absent during load");
      if (g.value.length === 0) break;
      l(Buffer.from(g.value.buffer, g.value.byteOffset, g.value.length));
    }
    return (ee(s), { postBoundaryBuf: s.out.buf.subarray(0, s.out.len) });
  }
  if (typeof e !== "string")
    throw Error(
      "readTranscriptForLoad: this transcript has a storage key and no file, so it can be read only through a storage backend. The caller passed none, or tengu_hover_rest is off.",
    );
  let a = Buffer.allocUnsafe(o),
    u = await B(e, "r");
  try {
    let c = 0;
    while (c < n) {
      let { bytesRead: d } = await u.read(a, 0, Math.min(o, n - c), c);
      if (d === 0) break;
      c += d;
      let p = q(s, a, d),
        l;
      if (s.carryLen > 0) {
        let g = s.carryLen + (d - p);
        (l = Buffer.allocUnsafe(g)),
          s.carryBuf.copy(l, 0, 0, s.carryLen),
          a.copy(l, s.carryLen, p, d);
      } else l = a.subarray(p, d);
      let f = X(s, l, i);
      Z(s, l, a, f.lastSnapStart, f.lastSnapEnd), Q(s, l, f.trailStart);
    }
    ee(s);
  } finally {
    await u.close();
  }
  return { postBoundaryBuf: s.out.buf.subarray(0, s.out.len) };
}
var ypo = /^[0-9a-f]{16}(?:[0-9a-f]{48})?@v\d+$/;
function WAt(e) {
  return LW(e) !== null;
}
function kan(e, n, t) {
  return {
    type: "history-suppression",
    sessionId: e,
    cause: n,
    ...(t && { vetoedAgainstAccountUuid: t }),
    ts: new Date().toISOString(),
  };
}
export {
  Ser,
  cza,
  Nrs,
  cpo,
  aX,
  upo,
  uTe,
  uza,
  aJe,
  yan,
  lJe,
  fza,
  Frs,
  NAt,
  _an,
  pza,
  mza,
  hza,
  gza,
  FAt,
  $rs,
  WVe,
  WRd,
  yza,
  KWt,
  LW,
  $At,
  cui,
  Fae,
  y1,
  mI,
  GRd,
  zRd,
  wer,
  ber,
  ker,
  Z_,
  ver,
  _za,
  Urs,
  uui,
  b_e,
  dJe,
  hUe,
  UAt,
  VY,
  $ae,
  mfe,
  GVe,
  KRd,
  Sza,
  wza,
  _5d,
  Xct,
  bza,
  BAt,
  Brs,
  San,
  fui,
  Jct,
  Eer,
  VWt,
  jAt,
  fTe,
  jrs,
  fpo,
  pTe,
  mTe,
  Wrs,
  ppo,
  mpo,
  hTe,
  Ep,
  hpo,
  oP,
  cJe,
  wan,
  Wv,
  pui,
  ban,
  oMe,
  Grs,
  mui,
  kza,
  gpo,
  fBd,
  zrs,
  gTe,
  vFn,
  Ak,
  Ter,
  hui,
  vza,
  ypo,
  WAt,
  kan,
};
