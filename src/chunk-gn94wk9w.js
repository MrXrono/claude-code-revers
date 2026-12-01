// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G$n, z$n } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { G0n } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { fO, Fz } from "/$bunfs/root/chunk-92yg74mg.js";
import { yZr, En } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xne } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { k3r } from "/$bunfs/root/chunk-88t0xg7c.js";
import { l7 } from "/$bunfs/root/chunk-kbbmkpst.js";
import { rhs, Fwo, Zjn, eWn, ihs, ahs, lhs, dhs, chs } from "/$bunfs/root/chunk-55syv7rt.js";
import { join as m, resolve as S } from "path";
function sEi(o, { backstop: s = !1 } = {}) {
  return (
    o.allowRules.sources.length > 0 ||
    o.additionalDirectories.sources.length > 0 ||
    (!s && (o.hookSources.length > 0 || o.commandHelperSources.length > 0))
  );
}
function iEi() {
  return {
    settingsFiles: [],
    allowRules: Zjn(),
    additionalDirectories: eWn(),
    hookSources: [],
    commandHelperSources: [],
  };
}
function Ytl(o) {
  let s = E();
  if (s === "macos" || s === "windows" || !G0n()) return !1;
  try {
    let { projectPath: n, storeLocalPath: c, legacyLocalPath: a } = j(S(o)),
      l = { ...G$n(), automount: [] },
      r = new Map();
    return [n, c, a].some((g) => {
      let i = z$n(g, r, l);
      return i !== "none" && i !== "closed";
    });
  } catch (n) {
    return (t(`/cd: following the target's settings links failed: ${n}`, { level: "error" }), !0);
  }
}
function Bcr(o) {
  let s = S(o),
    { projectPath: n, storeLocalPath: c, legacyLocalPath: a } = j(s),
    l = fO(n).settings,
    r = [fO(c).settings, ...(a === c ? [] : [fO(a).settings])].filter((e) => e !== null),
    g =
      r.length === 0
        ? null
        : {
            permissions: {
              additionalDirectories: r.flatMap((e) => e.permissions?.additionalDirectories ?? []),
            },
          },
    i = { projectSettings: l, localSettings: g },
    p = {
      sources: [
        ["projectSettings", ".claude/settings.json"],
        ["localSettings", ".claude/settings.local.json"],
      ],
      read: (e) => i[e] ?? null,
      rules: (e) => (e === "localSettings" ? r.flatMap((y) => l7(y, e)) : l7(i[e] ?? null, e)),
    },
    h = (e) => ahs(e) || lhs(e) || dhs(e) || ihs(e) || chs(e),
    u = [],
    d = [];
  if (rhs(l)) u.push(".claude/settings.json");
  if (r.some(rhs)) u.push(".claude/settings.local.json");
  let f = k3r(s);
  if (f !== null) u.push(Xne(f));
  if (h(l)) d.push(".claude/settings.json");
  if (r.some(h)) d.push(".claude/settings.local.json");
  let P = n === En("userSettings");
  return {
    settingsFiles: Fwo(p, s).filter((e) => !(P && e === ".claude/settings.json")),
    allowRules: Zjn(p),
    additionalDirectories: eWn(p),
    hookSources: u,
    commandHelperSources: d,
  };
}
function j(o) {
  let s = Fz(o, yZr);
  return {
    projectPath: m(o, ".claude", "settings.json"),
    storeLocalPath: m(s, ".claude", "settings.local.json"),
    legacyLocalPath: m(o, ".claude", "settings.local.json"),
  };
}
export { sEi, iEi, Ytl, Bcr };
