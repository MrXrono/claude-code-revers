// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ke, zr, XVa } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Tp } from "/$bunfs/root/chunk-fec5znh0.js";
import { VEt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { tg, RVe, l0, js, JXe } from "/$bunfs/root/chunk-km97xqf9.js";
import {
  pRr,
  YS,
  YF,
  pNs,
  j3n,
  _3i,
  tp,
  GLo,
  A3i,
  _Ns,
  Dme,
  SNs,
  Vwn,
  I3i,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { bat } from "/$bunfs/root/chunk-txv8ydw0.js";
import { isAbsolute as D, resolve as R } from "path";
function DRi(r, i, l) {
  let n = [],
    o = [],
    u = [];
  for (let [c, p] of Object.entries(r)) {
    let s = YS(i, c),
      g = y(p.source, l?.projectRoot);
    if (!s) n.push(c);
    else if (p.sourceIsFallback) u.push(c);
    else if (!_Ns(g, s.source))
      o.push({ name: c, declaredSource: g, materializedSource: s.source });
    else u.push(c);
  }
  return { missing: n, sourceChanged: o, upToDate: u };
}
async function dmr(r) {
  let i = r?.storageV5;
  await GLo(i).catch((e) => {
    t(`reconciler: could not clear lapsed declarations: ${d(e)}`, { level: "warn" });
  });
  let l = YF();
  if (Object.keys(l).length === 0)
    return { installed: [], updated: [], failed: [], upToDate: [], skipped: [] };
  let n;
  try {
    n = await tp(i);
  } catch (e) {
    t(`reconciler: failed to load known_marketplaces.json, treating as empty: ${d(e)}`, {
      level: "error",
    }),
      (n = {});
  }
  let o = DRi(l, n, { projectRoot: ke() });
  await A3i(o.upToDate, n, i).catch((e) => {
    t(`reconciler: could not record declared sources: ${d(e)}`, { level: "warn" });
  });
  let u = [
      ...o.missing.map((e) => ({ name: e, source: y(l[e].source), action: "install" })),
      ...o.sourceChanged.map(({ name: e, declaredSource: m }) => ({
        name: e,
        source: m,
        action: "update",
      })),
    ],
    c = [],
    p = [],
    s = [];
  for (let e of u) {
    if (_3i(e.name)) {
      t(
        `[reconcile] '${e.name}' is the built-in ${js}'s name: a settings entry under it adds no marketplace. Only an autoUpdate from ${j3n} counts, and only while the Directory is turned on.`,
      ),
        c.push(e.name);
      continue;
    }
    let m = Vwn(e.name);
    if (l0(e.name) || m !== void 0) {
      let f = `${m === void 0 ? JXe(e.name) : SNs(e.name, m)} This marketplace was not added. Remove it from extraKnownMarketplaces in settings.`;
      t(`[reconcile] '${e.name}' ${f}`, { level: "warn" }),
        s.push({ name: e.name, error: f }),
        r?.onProgress?.({ type: "failed", name: e.name, error: f });
      continue;
    }
    if (r?.skip?.(e.name, e.source)) {
      c.push(e.name);
      continue;
    }
    if (bat(e.name)) {
      let a = `not materialized: names starting with "${RVe}" are reserved for marketplaces hosted on claude.ai \u2014 rename the declaration`;
      t(`[reconcile] '${e.name}' ${a}`, { level: "warn" }),
        s.push({ name: e.name, error: a }),
        r?.onProgress?.({ type: "failed", name: e.name, error: a });
      continue;
    }
    if (M(e.source)) {
      let a = `${e.action === "update" ? "not updated" : "not added"}: its path in extraKnownMarketplaces starts with "~", and only "~/" means your home folder. Write the full path, or put "./" in front for a folder in the project.`;
      t(`[reconcile] '${e.name}' ${a}`, { level: "warn" }),
        s.push({ name: e.name, error: a }),
        r?.onProgress?.({ type: "failed", name: e.name, error: a });
      continue;
    }
    if (e.action === "update" && tg(e.source) && !(await Tp(e.source.path))) {
      t(`[reconcile] '${e.name}' declared path does not exist; keeping materialized entry`),
        c.push(e.name);
      continue;
    }
    p.push(e);
  }
  let g = [],
    h = [];
  if (p.length > 0) {
    t(
      `[reconcile] ${p.length} marketplace(s): ${p.map((e) => `${e.name}(${e.action})`).join(", ")}`,
    );
    for (let { name: e, source: m, action: a } of p) {
      r?.onProgress?.({ type: "installing", name: e });
      try {
        if ((await Dme(m, r?.isBackground ? pRr : void 0, i, e), a === "install")) g.push(e);
        else h.push(e);
        r?.onProgress?.({ type: "installed", name: e });
      } catch (f) {
        let k = d(f);
        s.push({ name: e, error: k }),
          r?.onProgress?.({ type: "failed", name: e, error: k }),
          t(`[reconcile] failed to ${a} marketplace '${e}': ${k}`, { level: "error" });
      }
    }
  }
  return (await I3i(i), { installed: g, updated: h, failed: s, upToDate: o.upToDate, skipped: c });
}
function y(r, i) {
  if ((r.source === "directory" || r.source === "file") && !D(r.path) && !M(r)) {
    let l = zr(),
      n = l ?? i ?? ke(),
      o = XVa(),
      u = o !== void 0 ? o : l === null ? VEt(n) : null;
    return { ...r, path: R(u ?? n, r.path) };
  }
  return r;
}
function M(r) {
  return tg(r) && r.path.startsWith("~") && pNs();
}
export { DRi, dmr };
