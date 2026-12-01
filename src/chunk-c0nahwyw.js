// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { o, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { yHr, tse, Xwe } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { S_t } from "/$bunfs/root/chunk-214bhva8.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Sb, Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { bM } from "/$bunfs/root/chunk-7j8074g4.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readdir as U, readFile as A, stat as H } from "fs/promises";
import { basename as E, extname as M, join as w } from "path";
import { isDeepStrictEqual as D } from "util";
class N {
  customThemeBases = void 0;
  userThemes = void 0;
  pluginThemes = Br([]);
  systemTheme = void 0;
  systemThemeChanged = ze();
  onSystemThemeChange = this.systemThemeChanged.subscribe;
  customThemeBase(e) {
    return this.customThemeBases?.get(e);
  }
  addCustomThemeBases(e) {
    this.customThemeBases ??= new Map();
    for (let r of e) this.customThemeBases.set(r.slug, r.base);
  }
  commitUserThemes(e) {
    if (
      ((this.customThemeBases = new Map(e.map((r) => [r.slug, r.base]))),
      this.addCustomThemeBases(this.pluginThemes.getState()),
      this.userThemes === void 0 || !D(this.userThemes, e))
    )
      this.userThemes = e;
    return this.userThemes;
  }
  cachedUserThemes() {
    return this.userThemes ?? [];
  }
  cachedSystemTheme() {
    return this.systemTheme;
  }
  setSystemTheme(e) {
    if (this.systemTheme === e) return;
    (this.systemTheme = e), this.systemThemeChanged.emit();
  }
}
var I = new W(() => new N());
function Zre() {
  return I.of(F().host);
}
var R = "custom:";
function G5(e) {
  return e.startsWith("custom:") ? e.slice(7) : null;
}
var z = 262144;
function NXi(e) {
  return Zre().customThemeBase(e);
}
function aBs() {
  return Zre().cachedUserThemes();
}
function FXi(e) {
  let r = Zre();
  return (
    r.cachedUserThemes().find((i) => i.slug === e) ??
    r.pluginThemes.getState().find((i) => i.slug === e)
  );
}
function akn() {
  return w(ot(), "themes");
}
function QLe(e) {
  return `${R}${e}`;
}
function B(e, r, i) {
  let s;
  try {
    s = te(r);
  } catch {
    t(`[theme] ${e}.json: invalid JSON`, { level: "warn" });
    return;
  }
  if (!k(s)) return;
  let a = yHr(s.base) ? s.base : "dark",
    c = typeof s.name === "string" ? s.name : e,
    p = {};
  if (typeof s.overrides === "object" && s.overrides !== null) {
    let g = tse(a);
    for (let [n, m] of Object.entries(s.overrides)) if (Object.hasOwn(g, n) && Xwe(m)) p[n] = m;
  }
  return { slug: e, name: c, base: a, overrides: p, source: i };
}
async function j(e, r, i, s, a, c, p) {
  if (s && a) {
    let n;
    try {
      n = await s.read([a]);
    } catch (C) {
      if (c) c.readErrors++;
      t(`[theme] failed to read ${e}: ${d(C)}`, { level: "warn" });
      return;
    }
    if (!n.ok) {
      if (c) c.readErrors++;
      t(`[theme] failed to read ${e}: ${bn(n.error)}`, { level: "warn" });
      return;
    }
    let m = n.value.items[0];
    return m?.found ? B(r, Buffer.from(m.value).toString("utf8"), i) : void 0;
  }
  let g;
  try {
    let n = await H(e);
    if (!n.isFile()) return;
    if (n.size > z) {
      t(`[theme] ${e} exceeds 256KB; skipping`, { level: "warn" });
      return;
    }
    g = await A(e, "utf8");
  } catch (n) {
    if ((p?.(n), !q(n))) t(`[theme] failed to read ${e}`, { level: "warn" });
    return;
  }
  return B(r, g, i);
}
async function $Xi(e, r, i = "", s, a) {
  return (await _(e, r, i, void 0, s, a)) ?? [];
}
async function _(e, r, i, s, a, c) {
  if (s && r === "user" && e === akn()) {
    let n = { namespace: "userConfigDir", dir: "themes" },
      m = [],
      C = await Tc(
        (h) => s.listEntries(n, h === void 0 ? void 0 : { cursor: h }),
        (h) => {
          for (let l of h) {
            if (l.kind !== "key") continue;
            let T = l.key.namespace === "userConfigDir" ? (l.key.relPath.at(-1) ?? "") : "";
            if (M(T) !== ".json") continue;
            if ((l.size ?? 0) > z) {
              t(`[theme] ${w(e, T)} exceeds 256KB; skipping`, { level: "warn" });
              continue;
            }
            m.push({ slug: i + E(T, ".json"), name: T });
          }
        },
      ).catch(
        (h) => (
          t(`[theme] list themes failed: ${d(h)}; keeping the previously loaded themes (if any)`, {
            level: "warn",
          }),
          null
        ),
      );
    if (C === null) return null;
    switch (C.status) {
      case "done":
        break;
      case "error":
        return (
          t(
            `[theme] list themes failed: ${bn(C.error)}; keeping the previously loaded themes (if any)`,
            { level: "warn" },
          ),
          null
        );
      case "capped":
        return (
          t(
            `[theme] list themes exceeded ${Sb} pages; keeping the previously loaded themes (if any)`,
            { level: "warn" },
          ),
          null
        );
    }
    if (m.length === 0) return [];
    let x = m.map((h) => ut.userConfigDir("themes", [h.name])),
      S;
    try {
      S = await s.read(x);
    } catch (h) {
      t(`[theme] batched theme read failed: ${d(h)}`, { level: "warn" });
    }
    let v = [];
    if (S?.ok) {
      for (let [h, l] of S.value.items.entries()) {
        if (!l.found) continue;
        let T = B(L(m, h).slug, Buffer.from(l.value).toString("utf8"), r);
        if (T) v.push(T);
      }
      return v;
    }
    let P = { readErrors: 0 };
    for (let [h, l] of m.entries()) {
      let T = await j(w(e, l.name), l.slug, r, s, x[h], P);
      if (T) v.push(T);
    }
    if (v.length === 0 && P.readErrors > 0)
      return (
        t(
          `[theme] could not read any of ${m.length} listed theme files; keeping the previously loaded themes (if any)`,
          { level: "warn" },
        ),
        null
      );
    return v;
  }
  let p;
  try {
    p = await U(e);
  } catch (n) {
    if (b(n) === "ENOTDIR") {
      let m = await j(e, i + E(e, ".json"), r, void 0, void 0, void 0, c);
      return m ? [m] : [];
    }
    if ((c?.(n), !_n(n))) t(`[theme] readdir ${e} failed`, { level: "warn" });
    return [];
  }
  let g = [];
  for (let n of p) {
    if (M(n) !== ".json") continue;
    if (a !== void 0 && (await a(e, n))) continue;
    let m = await j(w(e, n), i + E(n, ".json"), r, void 0, void 0, void 0, c);
    if (m) g.push(m);
  }
  return g;
}
var J8n = bM(async (e) => {
    let r = Zre(),
      i = or("themes") ? [] : ((await _(akn(), "user", "", e)) ?? r.cachedUserThemes());
    return (i.sort((s, a) => s.name.localeCompare(a.name)), r.commitUserThemes(i));
  }),
  K = f(() => u({ name: o(), base: o(), overrides: Te(o(), o()) }));
async function aNo(e, r) {
  let i = { name: e.name, base: e.base, overrides: e.overrides },
    s = `${e.slug}.json`;
  if (ae() && r !== void 0 && Hr(s)) {
    let a =
        y(i, null, 2) +
        `
`,
      c = await r.write(ut.userConfigDir("themes", [s]), a, {
        publishDiscipline: "atomic",
        mode: 438 & ~process.umask(),
      });
    if (!c.ok)
      throw (
        t(`[theme] v5 save ${e.slug} failed: ${bn(c.error)}`, { level: "warn" }),
        Error("theme save failed")
      );
    return;
  }
  await S_t(w(akn(), `${e.slug}.json`), K, {
    defaultValue: () => ({ name: e.slug, base: "dark", overrides: {} }),
    ensureDir: !0,
    indent: 2,
    trailingNewline: !0,
  }).write(i);
}
function UXi(e) {
  return (
    e
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "theme"
  );
}
function lBs(e) {
  if (or("themes")) return () => {};
  let r = PL.watch(akn(), {
    persistent: !0,
    ignoreInitial: !0,
    depth: 0,
    awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 100 },
    ignorePermissionErrors: !0,
  });
  return (
    r.on("add", e),
    r.on("change", e),
    r.on("unlink", e),
    r.on("error", (i) => t(`[theme] watcher error: ${d(i)}`, { level: "warn" })),
    () => void r.close()
  );
}
export { G5, Zre, NXi, aBs, FXi, akn, QLe, $Xi, J8n, aNo, UXi, lBs };
