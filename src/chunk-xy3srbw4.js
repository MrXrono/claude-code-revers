// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { OEe, X$e, ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, oqe, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Hb } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { ZC, C7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Z, G8o } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { krt } from "/$bunfs/root/chunk-xw9sc4q9.js";
import { LO, M$l } from "/$bunfs/root/chunk-a52n9wh5.js";
import { tme, Gee, yMt, wSn, bIl, oi } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fq } from "/$bunfs/root/chunk-nmxv13n0.js";
import { CL, INe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { yqt } from "/$bunfs/root/chunk-gp9vkfte.js";
import { r4r } from "/$bunfs/root/chunk-wpzkgvee.js";
import { QG, R4 } from "/$bunfs/root/chunk-hbh2z188.js";
import { Sb, Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { join as P } from "path";
async function v(r, l, i, n, k, p) {
  let u = re(),
    e;
  try {
    e = await u.readdir(r);
  } catch {
    return [];
  }
  return (
    await Promise.all(
      e.map(async (d) => {
        if (!(d.isFile() || d.isSymbolicLink())) return null;
        if (!d.name.endsWith(".js")) return null;
        let o = p === void 0 ? void 0 : await Gee(p, r, d.name);
        if (o !== void 0)
          return (
            t(`Plugin ${l}: did not read the workflow ${P(r, d.name)}: ${o}`, { level: "error" }),
            null
          );
        return _(P(r, d.name), l, i, n, k);
      }),
    )
  ).filter((d) => d !== null);
}
async function _(r, l, i, n, k) {
  let p = re();
  if (oqe(p, r, k)) return null;
  try {
    let u = await ZC(p, r, CL);
    if (u === null)
      return (
        t(`Plugin workflow ${r}: not a regular file or exceeds ${CL} bytes \u2014 skipping`, {
          level: "warn",
        }),
        null
      );
    let e = INe(u),
      f = LO(e, { validateBody: !1 });
    if ("error" in f)
      return (
        t(`Plugin workflow ${r} has invalid meta: ${f.error} \u2014 skipping`, { level: "warn" }),
        null
      );
    let d = `${l}:${f.meta.name}`;
    return {
      source: "plugin",
      plugin: i,
      pluginManifest: n,
      name: d,
      description: f.meta.description,
      whenToUse: f.meta.whenToUse,
      phases: f.meta.phases,
      script: e,
      filePath: r,
    };
  } catch (u) {
    return (t(`Failed to load workflow from ${r}: ${u}`, { level: "error" }), null);
  }
}
function S(r) {
  let l = Z();
  return (
    (l.workflows ??= (async () => {
      let { enabled: i, errors: n } = await R4(await oi(r)),
        k = i.filter((e) => !Fq(e)),
        p = [];
      if (n.length > 0) t(`Plugin loading errors: ${n.map((e) => Hb(e)).join(", ")}`);
      let u = null;
      for (let e of k) {
        let f = new Set(),
          d = p.length;
        if (e.workflowsPath)
          try {
            let o = await v(e.workflowsPath, e.name, e.source, e.manifest, f, e.entriesAnchor);
            if ((p.push(...o), o.length > 0))
              t(`Loaded ${o.length} workflows from plugin ${e.name} default directory`);
          } catch (o) {
            (u = "plugin_load_workflows_dir_failed"),
              t(`Failed to load workflows from plugin ${e.name} default directory: ${o}`, {
                level: "error",
              });
          }
        if (e.workflowsPaths)
          for (let o of e.workflowsPaths)
            try {
              let h = await re().stat(o);
              if (h.isDirectory()) {
                let g = await v(o, e.name, e.source, e.manifest, f, e.entriesAnchor);
                if ((p.push(...g), g.length > 0))
                  t(`Loaded ${g.length} workflows from plugin ${e.name} custom path: ${o}`);
              } else if (h.isFile() && o.endsWith(".js")) {
                let g = await _(o, e.name, e.source, e.manifest, f);
                if (g) p.push(g), t(`Loaded workflow from plugin ${e.name} custom file: ${o}`);
              }
            } catch (w) {
              (u = "plugin_load_workflows_path_failed"),
                t(`Failed to load workflows from plugin ${e.name} custom path ${o}: ${w}`, {
                  level: "error",
                });
            }
        if (
          (p.push(...p.splice(d).filter((o) => QG(e.source, "workflows", o.name))),
          e.serverPluginId !== void 0)
        )
          for (let o of p.slice(d)) o.serverPluginId = e.serverPluginId;
      }
      if ((t(`Total plugin workflows loaded: ${p.length}`), u)) m("plugin_load_workflows", u);
      else c("plugin_load_workflows");
      return p;
    })()),
    l.workflows
  );
}
import { join as W } from "path";
function y(r, l) {
  if (!l || M$l(r.script)) return !0;
  return (
    t(
      `Workflow ${r.filePath ?? r.name} (${r.source}) would override ${r.name} but does not parse \u2014 keeping the ${l.source} copy`,
      { level: "warn" },
    ),
    !1
  );
}
function D(r) {
  let l = new Map();
  for (let i of r) {
    if (!y(i, l.get(i.name))) continue;
    l.set(i.name, i);
  }
  return [...l.values()];
}
async function E(r, l) {
  try {
    return bIl(await tme("workflows", r));
  } catch (i) {
    if (ka(i))
      return (
        t(`loadWorkflowsDir: project-dir walk failed: ${i.code}`, { level: "error" }),
        (l.walkFailed = !0),
        []
      );
    throw i;
  }
}
async function b(r, l, i, n) {
  if (n !== void 0 && l === "userSettings") return T(n, r, i);
  let k = re(),
    p;
  try {
    p = await k.readdir(r);
  } catch {
    return [];
  }
  return (
    await Promise.all(
      p.map(async (e) => {
        if (!(e.isFile() || e.isSymbolicLink())) return null;
        if (!e.name.endsWith(".js")) {
          if (/\.(mjs|cjs|ts)$/.test(e.name)) i.nearMissExt++;
          return null;
        }
        let f = W(r, e.name),
          d;
        try {
          if (e.isSymbolicLink() && (await C7e(k, f, Number.POSITIVE_INFINITY)).verdict !== "read")
            return (
              t(
                `Workflow ${f} is a link to no regular file, or one refused for where it leads \u2014 skipping`,
                { level: "warn" },
              ),
              i.skippedUnreadable++,
              null
            );
          d = await k.readFileBytes(f, CL + 1);
        } catch {
          return (i.skippedUnreadable++, null);
        }
        if (d.byteLength > CL)
          return (
            t(`Workflow ${f} exceeds ${CL} bytes \u2014 skipping`, { level: "warn" }),
            i.skippedOversize++,
            null
          );
        let o = INe(d.toString("utf-8")),
          w = LO(o, { validateBody: !1 });
        if ("error" in w)
          return (
            t(`Workflow ${f} has invalid meta: ${w.error} \u2014 skipping`, { level: "warn" }),
            i.skippedInvalidMeta++,
            null
          );
        return {
          source: l,
          name: w.meta.name,
          description: w.meta.description,
          whenToUse: w.meta.whenToUse,
          phases: w.meta.phases,
          script: o,
          filePath: f,
        };
      }),
    )
  ).filter((e) => e !== null);
}
async function T(r, l, i) {
  let n = [];
  switch (
    (
      await Tc(
        (u) =>
          r.listEntries(
            { namespace: "userConfigDir", dir: "workflows" },
            u === void 0 ? void 0 : { cursor: u },
          ),
        (u) => {
          for (let e of u) {
            if (e.kind !== "key" || e.key.namespace !== "userConfigDir") continue;
            let f = e.key.relPath.at(-1);
            if (f === void 0 || e.key.relPath.length !== 1) continue;
            if (!f.endsWith(".js")) {
              if (/\.(mjs|cjs|ts)$/.test(f)) i.nearMissExt++;
              continue;
            }
            n.push({ key: e.key, name: f });
          }
        },
      )
    ).status
  ) {
    case "done":
      break;
    case "error":
      return [];
    case "capped":
      t(
        `User workflows listing of ${l} truncated at ${Sb} pages \u2014 loading the ${n.length} workflow files seen`,
        { level: "warn" },
      ),
        (i.userListingTruncated = !0);
      break;
  }
  return (
    await Promise.all(
      n.map(async ({ key: u, name: e }) => {
        let f = await r.read([{ key: u, offset: 0, length: CL + 1 }]);
        if (!f.ok)
          return (
            t(
              `Workflow ${W(l, e)} could not be read through the storage backend (${f.error.code}) \u2014 skipping`,
              { level: "warn" },
            ),
            i.skippedUnreadable++,
            null
          );
        let d = f.value.items[0];
        if (d === void 0 || !d.found) return (i.skippedUnreadable++, null);
        let o = W(l, e);
        if (d.value.byteLength > CL)
          return (
            t(`Workflow ${o} exceeds ${CL} bytes \u2014 skipping`, { level: "warn" }),
            i.skippedOversize++,
            null
          );
        let w = INe(Buffer.from(d.value).toString("utf-8")),
          h = LO(w, { validateBody: !1 });
        if ("error" in h)
          return (
            t(`Workflow ${o} has invalid meta: ${h.error} \u2014 skipping`, { level: "warn" }),
            i.skippedInvalidMeta++,
            null
          );
        return {
          source: "userSettings",
          name: h.meta.name,
          description: h.meta.description,
          whenToUse: h.meta.whenToUse,
          phases: h.meta.phases,
          script: w,
          filePath: o,
        };
      }),
    )
  ).filter((u) => u !== null);
}
async function O(r, l) {
  let i = yMt(),
    n = {
      skippedInvalidMeta: 0,
      skippedOversize: 0,
      skippedUnreadable: 0,
      nearMissExt: 0,
      walkFailed: !1,
      userListingTruncated: !1,
    },
    k = await E(r, n),
    [p, ...u] = await Promise.all([
      Yt("userSettings") ? b(i, "userSettings", n, l) : Promise.resolve([]),
      ...(Yt("projectSettings") ? k.map((o) => b(o, "projectSettings", n)) : []),
    ]),
    e = new Map();
  for (let o of p) {
    if (!y(o, e.get(o.name))) continue;
    e.set(o.name, o);
  }
  for (let o = u.length - 1; o >= 0; o--)
    for (let w of u[o]) {
      if (!y(w, e.get(w.name))) continue;
      e.set(w.name, w);
    }
  let f = n.walkFailed && Yt("projectSettings"),
    d = n.skippedInvalidMeta + n.skippedOversize + n.skippedUnreadable;
  if (f || n.userListingTruncated || d > 0 || n.nearMissExt > 0)
    a(
      "workflow_discover",
      f
        ? "project_dir_walk_failed"
        : n.userListingTruncated
          ? "user_listing_truncated"
          : n.skippedInvalidMeta > 0
            ? "invalid_meta"
            : n.skippedOversize > 0
              ? "oversize"
              : n.skippedUnreadable > 0
                ? "unreadable"
                : "near_miss_extension",
      {
        found: e.size,
        skipped_invalid_meta: n.skippedInvalidMeta,
        skipped_oversize: n.skippedOversize,
        skipped_unreadable: n.skippedUnreadable,
        near_miss_ext: n.nearMissExt,
        ...(n.userListingTruncated && { user_listing_truncated: !0 }),
      },
    );
  else c("workflow_discover", { found: e.size });
  return [...e.values()].sort((o, w) => o.name.localeCompare(w.name));
}
var Oml = "CLAUDE_REMOTE_WORKFLOW_SCRIPT",
  QDi = "CLAUDE_REMOTE_WORKFLOW_ARGS",
  Iml = "CLAUDE_WORKFLOW_NAME_ONLY";
function Amn() {
  return s.CLAUDE_WORKFLOW_NAME_ONLY;
}
function eOt(r, l) {
  return OEe(ao().allWorkflows, `${r4r()}:${Amn()}:${wSn()}:${X$e(r)}`, () => L(r, l));
}
async function L(r, l) {
  if (or("workflows") || Amn()) return [...yqt()];
  let [i, n] = await Promise.all([O(r, l), S(l)]),
    k = D(n),
    p = yqt(),
    u = new Map(p.map((g) => [g.name, g])),
    e = F(k, u);
  for (let g of e) u.set(g.name, g);
  let f = F(i, u),
    d = new Set(f.map((g) => g.name)),
    o = e.filter((g) => !d.has(g.name)),
    w = new Set([...d, ...o.map((g) => g.name)]);
  return [...p.filter((g) => !w.has(g.name)), ...o, ...f];
}
function F(r, l) {
  return r.filter((i) => y(i, l.get(i.name)));
}
async function DTo(r, l, i) {
  let k = (await eOt(l, i)).find((p) => p.name === r);
  if (k?.source === "plugin") krt(k.plugin);
  return k;
}
function pks() {
  ao().allWorkflows.clear(), G8o();
}
export { Oml, QDi, Iml, Amn, eOt, DTo, pks };
