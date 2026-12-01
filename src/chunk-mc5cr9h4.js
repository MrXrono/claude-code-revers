// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H, d, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { CMe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { mo, ey, SV, Vn } from "/$bunfs/root/chunk-km97xqf9.js";
import { sP } from "/$bunfs/root/chunk-h74qjyr6.js";
import { $C } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Od } from "/$bunfs/root/chunk-zj3ykcev.js";
import { y6e, o_n, v_n, Gee, nOs, IMr, VLo, PDt, X9i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Jd, PNe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { o$ } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { ZTn } from "/$bunfs/root/chunk-se706vzb.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import * as p from "fs/promises";
import * as u from "path";
async function tus(n, e) {
  if (e === "builtin") {
    let g = $C(n.name);
    if (!g) throw Error(`Built-in plugin ${n.name} not found`);
    return {
      commands: [],
      agents: [],
      skills: g.skills?.map((L) => ({ name: L.name })) ?? [],
      hooks: g.hooks ? Object.keys(g.hooks) : [],
      mcpServers: g.mcpServers ? Object.keys(g.mcpServers) : [],
      lspServers: [],
    };
  }
  let r = ey(e),
    o = Vn(n.source).name || n.name,
    m =
      e === mo
        ? ((await PDt(`${o}@${e}`, void 0, "load"))?.entry ?? (await IMr(o, void 0, !0))?.entry)
        : void 0,
    c = r ? void 0 : (m ?? (await VLo(e, void 0)).plugins.find((g) => g.name === o));
  if (!c && !r) throw Error(`Plugin ${o} not found in marketplace ${e}`);
  let [a, f, l] = await Promise.all([
      O([n.commandsPath, ...(n.commandsPaths ?? [])]),
      O([n.agentsPath, ...(n.agentsPaths ?? [])]),
      A([n.skillsPath, ...(n.skillsPaths ?? [])], n.name, n.entriesAnchor),
    ]),
    y = n.hooksConfig ? Object.keys(n.hooksConfig) : k(c?.hooks),
    s = n.mcpServers ? Object.keys(n.mcpServers) : C(await _(n)),
    P = s.length > 0 ? s : k(c?.mcpServers),
    h = n.lspServers ? Object.keys(n.lspServers) : (await M(n)).concat(k(n.manifest.lspServers)),
    w = h.length > 0 ? C(h) : k(c?.lspServers);
  return { commands: a, agents: f, skills: l, hooks: y, mcpServers: P, lspServers: w };
}
async function Y1d(n, e, r) {
  let [o, m, c] = await Promise.all([
      Promise.all(n.skills.map((s) => S(s.path ? u.join(s.path, "SKILL.md") : void 0, I(s, r)))),
      Promise.all(n.agents.map((s) => S(s.path, s.name, "agent"))),
      Promise.all(n.commands.map((s) => S(s.path, I(s, r)))),
    ]),
    a = [...o, ...m, ...c],
    f = a
      .map((s) => s.alwaysOn)
      .filter(Boolean)
      .join(`
`),
    l = a
      .map((s) => s.onInvoke)
      .filter(Boolean)
      .join(`

`),
    y = {};
  for (let s of e) {
    let [P, h] = await Promise.all([F(f, s), F(l, s)]);
    if (P !== null && h !== null) y[s] = { always_on: P, on_invoke: h };
  }
  return {
    tokens: y,
    inventory: { ...n, skills: v(n.skills, o), agents: v(n.agents, m), commands: v(n.commands, c) },
  };
}
function X1d(n, e, r, o = 4) {
  if (r !== void 0 && e > 0) return Math.round((n / e) * r);
  return Od(" ".repeat(n), o);
}
var b = 1048576;
function I(n, e) {
  if (!e) return n.name;
  return `${e}:${n.name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
}
async function S(n, e, r = "skill") {
  if (!n) return { alwaysOn: "", onInvoke: "" };
  let o;
  try {
    o = await j(n, b);
  } catch (s) {
    return (E(n, s), { alwaysOn: "", onInvoke: "" });
  }
  let { frontmatter: m, content: c } = Jd(o, n, { normalizeKeys: !0 }),
    a = {
      description: PNe(m.description, e) ?? y6e(c, "Skill"),
      whenToUse: m.when_to_use != null ? String(m.when_to_use) : void 0,
    },
    { description: f, whenToUse: l } =
      r === "agent" ? a : ZTn({ ...a, argumentHint: void 0, argumentNames: [] });
  return { alwaysOn: X9i({ name: e, description: f, whenToUse: l }), onInvoke: c.trim() };
}
async function j(n, e) {
  let r = await p.open(n, "r");
  try {
    let { size: o } = await r.stat(),
      m = Math.min(o, e),
      c = Buffer.alloc(m),
      { bytesRead: a } = await r.read(c, 0, m, 0);
    return c.toString("utf8", 0, a);
  } finally {
    await r.close();
  }
}
function v(n, e) {
  return n.map((r, o) => {
    let m = e[o];
    if (!m) return r;
    return { ...r, chars: { always_on: m.alwaysOn.length, on_invoke: m.onInvoke.length } };
  });
}
async function F(n, e) {
  if (!n) return 0;
  return o_n([{ role: "user", content: n }], [], e);
}
function k(n) {
  return [n]
    .flat()
    .filter((e) => e != null && typeof e === "object")
    .flatMap(Object.keys);
}
async function _(n) {
  if (n.isBuiltin) return [];
  let e = [await D(await T(n, ".mcp.json"))];
  for (let r of [n.manifest.mcpServers ?? []].flat())
    if (typeof r !== "string") e.push(k(r));
    else if (!o$(r) && !sP(r) && !CMe(r))
      e.push(
        await D(
          n.filesAnchor === void 0
            ? await v_n(n, r)
            : (await nOs(n.filesAnchor, n.path, r))
              ? null
              : u.join(n.path, r),
        ),
      );
  return e.flat();
}
async function D(n) {
  if (n === null) return [];
  try {
    let e = te(await j(n, b));
    if (e == null || typeof e !== "object") return [];
    let r = "mcpServers" in e && typeof e.mcpServers === "object" ? e.mcpServers : e;
    return r == null ? [] : Object.keys(r);
  } catch {
    return [];
  }
}
async function M(n) {
  try {
    let e = await T(n, ".lsp.json");
    if (e === null) return [];
    let r = await p.readFile(e, "utf-8"),
      o = te(r);
    if (o == null || typeof o !== "object") return [];
    return Object.keys(o);
  } catch {
    return [];
  }
}
async function T(n, e) {
  if (SV(n)) return v_n(n, e);
  if (n.filesAnchor !== void 0 && (await nOs(n.filesAnchor, n.path, e))) return null;
  return u.join(n.path, e);
}
async function O(n) {
  let e = [],
    r = new Set();
  for (let o of n) {
    if (!o) continue;
    let m;
    try {
      m = await p.readdir(o, { withFileTypes: !0 });
    } catch (c) {
      E(o, c);
      continue;
    }
    for (let c of m)
      if (c.isFile() && c.name.endsWith(".md")) {
        let a = u.join(o, c.name),
          f = u.resolve(a);
        if (r.has(f)) continue;
        r.add(f), e.push({ name: u.basename(c.name, ".md"), path: a });
      }
  }
  return e;
}
async function A(n, e, r) {
  let o = [],
    m = new Set(),
    c = (a, f) => {
      let l = u.resolve(f);
      if (m.has(l)) return;
      m.add(l), o.push({ name: a, path: f });
    };
  for (let a of n) {
    if (!a) continue;
    try {
      let l = u.join(a, "SKILL.md");
      if (
        (await p.stat(l)).isFile() &&
        (r === void 0 || (await Gee(r, a, "SKILL.md")) === void 0)
      ) {
        let s = "";
        try {
          let P = await j(l, b),
            { frontmatter: h } = Jd(P, l),
            w = typeof h.name === "string" ? h.name.trim() : "";
          s = w.startsWith(`${e}:`) ? w.slice(e.length + 1) : w;
        } catch {}
        c(s || u.basename(a), a);
        continue;
      }
    } catch {}
    let f;
    try {
      f = await p.readdir(a, { withFileTypes: !0 });
    } catch (l) {
      E(a, l);
      continue;
    }
    for (let l of f) {
      if (!l.isDirectory() && !l.isSymbolicLink()) continue;
      let y = u.join(a, l.name);
      try {
        if (
          (await p.stat(u.join(y, "SKILL.md"))).isFile() &&
          (r === void 0 || (await Gee(r, a, u.join(l.name, "SKILL.md"))) === void 0)
        )
          c(l.name, y);
      } catch {}
    }
  }
  return o;
}
function E(n, e) {
  if ((t(`Failed to read plugin components from ${n}: ${d(e)}`, { level: "error" }), ka(e))) return;
  i(H(e));
}
export { tus, Y1d, X1d };
