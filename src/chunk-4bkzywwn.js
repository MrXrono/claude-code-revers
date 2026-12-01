// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qrt } from "/$bunfs/root/chunk-ng8177a5.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { vse } from "/$bunfs/root/chunk-s47hvmxn.js";
import { lGn } from "/$bunfs/root/chunk-rnv33257.js";
import { eNr, tNr } from "/$bunfs/root/chunk-5bqex4kg.js";
import { Oj, WZt } from "/$bunfs/root/chunk-yw50bzga.js";
import { readFile as R, stat as w } from "fs/promises";
function Lpr(e, r) {
  return { readFileState: r, bashTools: eNr(e), bashHosts: tNr(e) };
}
function Hpr(e, r) {
  let n = r;
  if (
    !n?.signals ||
    (!n.signals.cli?.length &&
      !n.signals.filesRead?.length &&
      !n.signals.manifestDeps?.length &&
      !n.signals.hosts?.length &&
      !n.signals.cwd?.length)
  )
    return null;
  let c;
  try {
    if (n.signals.manifestDeps?.length)
      c = n.signals.manifestDeps.map((l) => ({
        file: new RegExp(l.file, "i"),
        pattern: new RegExp(l.pattern),
      }));
  } catch (l) {
    return (
      t(`Skipping relevance signals for "${e}": invalid RegExp in relevance.signals: ${l}`, {
        level: "warn",
      }),
      null
    );
  }
  let f = n.signals.hosts?.map((l) => l.toLowerCase());
  return {
    cli: n.signals.cli,
    hosts: f,
    filesRead: n.signals.filesRead,
    manifestDep: c,
    cwd: n.signals.cwd,
  };
}
async function Npr(e, r) {
  let { bashTools: n, bashHosts: c } = r ?? {};
  if (e.cli && n?.size) {
    let i = e.cli.find((s) => n.has(s));
    if (i) return { signal: "cli", command: i };
  }
  if (e.hosts?.length && c?.size) {
    let i = e.hosts.find((s) => c.has(s));
    if (i) return { signal: "hosts", host: i };
  }
  if (e.cwd?.length) {
    let i = fe().replaceAll("\\", "/"),
      s = lo(fe())?.replaceAll("\\", "/"),
      a = [i];
    if (s && i.startsWith(`${s}/`)) a.push(i.slice(s.length + 1));
    for (let u of e.cwd) {
      let g = u.replace(/\/+$/, "").replace(/\/\*\*$/, "");
      if (!g) continue;
      if (a.some((o) => Qrt.isMatch(o, [g, `${g}/**`], { nocase: !0, dot: !0 })))
        return { signal: "cwd" };
    }
  }
  let f = r?.readFileState;
  if (!f || !(e.filesRead?.length || e.manifestDep)) return null;
  let l = lGn(),
    p = WZt(f);
  if (p.every(l)) return null;
  if (e.filesRead?.length) {
    let i = Qrt(e.filesRead, { nocase: !0, dot: !0, windows: !1 }),
      s = p.find((a) => i(a.replaceAll("\\", "/")) && !l(a));
    if (s) return { signal: "filesRead", file: s };
  }
  let { manifestDep: h } = e;
  if (h) {
    let i = new Map(f.entries()),
      s = (async () => {
        for (let { file: u, pattern: g } of h)
          for (let o of p) {
            if (!u.test(o) || l(o)) continue;
            try {
              let d = i.get(o),
                m = d && Oj(d) ? d.content : void 0;
              if (!m) {
                if (K()) {
                  vse("plugin_relevance");
                  continue;
                }
                if ((await w(o)).size > 524288) continue;
                m = await R(o, "utf8");
              }
              if (g.test(m)) return o;
            } catch {}
          }
        return null;
      })(),
      a = await rn(s, 50, "manifestDep scan").catch(() => null);
    if (a) return { signal: "manifestDep", file: a };
  }
  return null;
}
export { Lpr, Hpr, Npr };
