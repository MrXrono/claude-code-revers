// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readdir as I, readFile as S, writeFile as x } from "fs/promises";
import { join as g } from "path";
class P {
  script = void 0;
  owner = void 0;
  store(a, e) {
    (this.script = a), (this.owner = e);
  }
  reset() {
    (this.script = void 0), (this.owner = void 0);
  }
}
var D = new W(() => new P());
function C() {
  return D.of(F().host);
}
async function hLr(a = B()) {
  let e = g(ot(), "session-env", a);
  return (await re().mkdir(e), e);
}
function N(a, e) {
  return ut.userConfigDir("session-env", [a, e]);
}
async function _(a, e) {
  let o = [],
    n;
  do {
    let c = await a.listEntries(
      { namespace: "userConfigDir", dir: "session-env", relPath: [e] },
      n === void 0 ? void 0 : { cursor: n },
    );
    if (!c.ok) return { error: c.error };
    for (let r of c.value.items) {
      if (r.kind !== "key" || r.key.namespace !== "userConfigDir") continue;
      let i = r.key.relPath.at(-1);
      if (i !== void 0) o.push(i);
    }
    n = c.value.cursor;
  } while (n !== void 0);
  return o;
}
async function _Fl(a, e, o) {
  let n = a.toLowerCase();
  return g(await hLr(o), `${n}-hook-${e}.sh`);
}
async function SFl(a) {
  if (ae() && a !== void 0) {
    let e = B(),
      o = await _(a, e);
    if (!Array.isArray(o)) {
      t(`Failed to clear cwd env files: ${bn(o.error)}`);
      return;
    }
    let n = o.filter(
        (r) => (r.startsWith("filechanged-hook-") || r.startsWith("cwdchanged-hook-")) && h.test(r),
      ),
      c = await Promise.all(n.map((r) => a.write(N(e, r), "", { publishDiscipline: "inPlace" })));
    for (let r of c) if (!r.ok) t(`Failed to clear cwd env files: ${bn(r.error)}`);
    return;
  }
  try {
    let e = await hLr(),
      o = await I(e);
    await Promise.all(
      o
        .filter(
          (n) =>
            (n.startsWith("filechanged-hook-") || n.startsWith("cwdchanged-hook-")) && h.test(n),
        )
        .map((n) => x(g(e, n), "")),
    );
  } catch (e) {
    if (b(e) !== "ENOENT") t(`Failed to clear cwd env files: ${d(e)}`);
  }
}
function Vre() {
  t("Invalidating session environment cache"), C().reset();
}
async function Tbn(a) {
  let e = B(),
    o = C();
  if (o.script !== void 0 && o.owner === e) return o.script;
  let n = [],
    c = s.CLAUDE_ENV_FILE;
  if (c)
    try {
      let i = (await S(c, "utf8")).trim();
      if (i)
        n.push(i), t(`Session environment loaded from CLAUDE_ENV_FILE: ${c} (${i.length} chars)`);
    } catch (i) {
      if (b(i) !== "ENOENT") t(`Failed to read CLAUDE_ENV_FILE: ${d(i)}`);
    }
  if (ae() && a !== void 0) {
    let i = await _(a, e);
    if (!Array.isArray(i)) t(`Failed to load session environment from hooks: ${bn(i.error)}`);
    else {
      let u = i.filter((m) => h.test(m)).sort(y);
      if (u.length > 0) {
        let m = await Promise.all(u.map((f) => a.read([N(e, f)])));
        for (let f = 0; f < u.length; f++) {
          let p = L(m, f);
          if (!p.ok) {
            t(`Failed to read hook file ${u[f]}: ${bn(p.error)}`);
            continue;
          }
          let v = p.value.items[0];
          if (!v?.found) continue;
          let w = Buffer.from(v.value).toString("utf-8").trim();
          if (w) n.push(w);
        }
        t(`Session environment loaded from ${u.length} hook file(s)`);
      }
    }
    if (n.length === 0) return (t("No session environment scripts found"), o.store(null, e), null);
    let l = n.join(`
`);
    return (o.store(l, e), t(`Session environment script ready (${l.length} chars total)`), l);
  }
  try {
    let i = await hLr(),
      u = (await I(i)).filter((m) => h.test(m)).sort(y);
    for (let m of u) {
      let f = g(i, m);
      try {
        let p = (await S(f, "utf8")).trim();
        if (p) n.push(p);
      } catch (p) {
        if (b(p) !== "ENOENT") t(`Failed to read hook file ${f}: ${d(p)}`);
      }
    }
    if (u.length > 0) t(`Session environment loaded from ${u.length} hook file(s)`);
  } catch (i) {
    if (b(i) !== "ENOENT") t(`Failed to load session environment from hooks: ${d(i)}`);
  }
  if (n.length === 0) return (t("No session environment scripts found"), o.store(null, e), null);
  let r = n.join(`
`);
  return (o.store(r, e), t(`Session environment script ready (${r.length} chars total)`), r);
}
var A =
    /^(?:\s*(?:#.*)?|(?:export +|declare -x +)?([A-Za-z_]\w*)=((?:[\w@%+=:,./-]|'[^'\0]*'|"(?:[^"\\$`\0]|\\[^\0])*")*))$/,
  O = /'([^']*)'|"((?:[^"\\]|\\.)*)"/g,
  H = /[/\\]/;
async function wFl(a) {
  let e = await Tbn(a),
    o = new Map();
  for (let n of e?.split(`
`) ?? []) {
    let c = A.exec(n.trimEnd());
    if (c === null) return (t("Session environment is not all plain assignments"), new Map());
    let [, r, i] = c;
    if (r === void 0 || i === void 0) continue;
    let l = i.replace(O, (u, m, f) => m ?? f?.replace(/\\([$`"\\])/g, "$1") ?? "");
    if (E() === "windows" && H.test(l)) o.delete(r);
    else o.set(r, l);
  }
  return o;
}
var k = { setup: 0, sessionstart: 1, cwdchanged: 2, filechanged: 3 },
  h = /^(setup|sessionstart|cwdchanged|filechanged)-hook-(\d+)\.sh$/;
function y(a, e) {
  let o = a.match(h),
    n = e.match(h),
    c = o?.[1] || "",
    r = n?.[1] || "";
  if (c !== r) return (k[c] ?? 99) - (k[r] ?? 99);
  let i = parseInt(o?.[2] || "0", 10),
    l = parseInt(n?.[2] || "0", 10);
  return i - l;
}
export { hLr, _Fl, SFl, Vre, Tbn, wFl };
