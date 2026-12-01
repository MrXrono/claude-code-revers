// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { JPd, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qno } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { w8e, t4r, n4r, o4r } from "/$bunfs/root/chunk-gtd5r3j9.js";
import { uQ, jFt, xce } from "/$bunfs/root/chunk-wpzkgvee.js";
import { join as O, posix as P } from "path";
import { constants as p } from "fs";
import { lstat as x, mkdir as C, open as y } from "fs/promises";
import F, { dirname as v } from "path";
var h = p.O_NOFOLLOW ?? 0,
  B = p.O_WRONLY | p.O_CREAT | p.O_EXCL | h;
async function T(e, r, s = 384) {
  let o = await y(e, B, s);
  try {
    if (s !== 384) await o.chmod(s);
    await o.writeFile(r, "utf8");
  } finally {
    await o.close();
  }
}
function R(e, r, s = F) {
  let o = s.normalize(r);
  if (s.isAbsolute(o) || o.split(s.sep).includes("..") || o.split("/").includes(".."))
    throw Error("bundled file path escapes its extraction dir");
  return s.join(e, o);
}
async function Tno(e, r, s) {
  let o = new Map();
  for (let [u, i] of Object.entries(r)) {
    let l = R(e, u),
      d = v(l),
      g = [l, i, s?.mode?.(u) ?? 384],
      a = o.get(d);
    if (a) a.push(g);
    else o.set(d, [g]);
  }
  await Promise.all(
    [...o].map(async ([u, i]) => {
      await C(u, { recursive: !0, mode: 448 }),
        await Promise.all(
          i.map(([l, d, g]) =>
            T(l, d, g).catch((a) => {
              if (s?.tolerateExisting && b(a) === "EEXIST") {
                if (s.tolerateExisting !== "verify-content")
                  return x(l).then((n) => {
                    if (!n.isFile()) throw a;
                  });
                return y(l, p.O_RDONLY | h | (p.O_NONBLOCK ?? 0))
                  .then((n) =>
                    n
                      .stat()
                      .then((S) => {
                        if (!S.isFile()) throw a;
                        return n.readFile({ encoding: "utf8" });
                      })
                      .finally(() => n.close()),
                  )
                  .then((n) => {
                    if (n !== d) throw a;
                  });
              }
              throw a;
            }),
          ),
        );
    }),
  );
}
function uVo(e) {
  ao().bundledSkillSessionResetHooks.push(e);
}
function yZt() {
  for (let e of ao().bundledSkillSessionResetHooks)
    try {
      e();
    } catch (r) {
      t(`[skills] session-reset hook failed: ${r instanceof Error ? r.message : String(r)}`);
    }
}
function hFd(e) {
  let { files: r } = e,
    s = e.readsOtherSessions
      ? (...d) => (Ct().markIncomplete(void 0, JPd), e.getPromptForCommand(...d))
      : e.getPromptForCommand,
    o = typeof r === "function";
  if (!r || (!o && Object.keys(r).length === 0))
    return { skillRoot: void 0, getPromptForCommand: s };
  let u,
    i,
    l = async (d, g) => {
      i ??= (async () => {
        let k = u ?? (o ? await r(g) : r);
        if (Object.keys(k).length > 0) u = k;
        return E(e.name, k);
      })();
      let a = i,
        f;
      try {
        f = await a;
      } catch (k) {
        if (i === a) (i = void 0), (u = void 0);
        throw k;
      }
      if (i === a) i = void 0;
      let n = await s(d, g, f);
      if (f === null) return n;
      let S = `Base directory for this skill: ${f}

`;
      if (n[0] !== void 0 && n[0].type === "text")
        return [{ type: "text", text: S + n[0].text }, ...n.slice(1)];
      return [{ type: "text", text: S }, ...n];
    };
  return { skillRoot: _Zt(e.name), getPromptForCommand: l };
}
function Mu(e) {
  let { skillRoot: r, getPromptForCommand: s } = hFd(e),
    o = {
      type: "prompt",
      name: e.name,
      description: typeof e.description === "function" ? "" : e.description,
      menuDescription: typeof e.menuDescription === "function" ? void 0 : e.menuDescription,
      listingDescription:
        typeof e.listingDescription === "function" ? void 0 : e.listingDescription,
      aliases: e.aliases,
      subcommands: e.subcommands,
      subcommandsBareOnly: e.subcommandsBareOnly,
      hasUserSpecifiedDescription: !0,
      allowedTools: e.allowedTools ?? [],
      getAllowedTools: e.getAllowedTools,
      disallowedTools: e.disallowedTools ?? [],
      argumentHint: typeof e.argumentHint === "function" ? void 0 : e.argumentHint,
      whenToUse: typeof e.whenToUse === "function" ? void 0 : e.whenToUse,
      model: e.model,
      disableModelInvocation:
        typeof e.disableModelInvocation === "function" ? !0 : (e.disableModelInvocation ?? !1),
      disableBridgeInvocation: e.disableBridgeInvocation,
      userInvocable: e.userInvocable ?? !0,
      terminalOriented: e.terminalOriented,
      argsMayContainSlashCommands: e.argsMayContainSlashCommands,
      contentLength: 0,
      source: "bundled",
      loadedFrom: "bundled",
      hooks: e.hooks,
      skillRoot: r,
      context: e.context,
      getContext: e.getContext,
      agent: e.agent,
      background: e.background,
      formatForegroundForkResult: e.formatForegroundForkResult,
      isEnabled: e.isEnabled,
      policyGate: typeof e.policyGate === "function" ? void 0 : e.policyGate,
      requires: e.requires,
      isHidden: e.rowFromHost || !(e.userInvocable ?? !0),
      rowFromHost: e.rowFromHost,
      userFacingName: e.userFacingName,
      progressMessage: e.progressMessage ?? "running",
      getPromptForCommand: s,
      getEffort: e.getEffort,
      getDefaultEffort: e.getDefaultEffort,
      onUserTypedArgs: e.onUserTypedArgs,
      getArgumentCompletions: e.getArgumentCompletions,
      enterTakesArgumentCompletion: e.enterTakesArgumentCompletion,
    };
  w8e(o, "description", e.description),
    w8e(o, "menuDescription", e.menuDescription),
    w8e(o, "listingDescription", e.listingDescription),
    w8e(o, "argumentHint", e.argumentHint),
    w8e(o, "whenToUse", e.whenToUse),
    t4r(o, "disableModelInvocation", e.disableModelInvocation),
    o4r(o, e.policyGate),
    n4r(o, e.isHidden);
  let { aliases: u = [], moreAliases: i } = e;
  if (i)
    Object.defineProperty(o, "aliases", {
      get: () => [...u, ...i()],
      enumerable: !0,
      configurable: !0,
    });
  let l = ao();
  if (e.survivesBundledKillSwitch) l.bundledSkillKillSwitchSurvivors.add(o);
  if (e.cannotBeShadowed) l.unshadowableBundledSkills.add(o);
  if (e.isNameClosedToRepositories)
    l.skillsClosedToRepositories.set(o, e.isNameClosedToRepositories);
  for (let d of e.readsSkillFolders ?? []) l.skillFoldersReadByBundledSkills.add(d);
  l.bundledSkills.push(o);
}
function LN() {
  let e = ao();
  if (uQ()) return e.bundledSkills.filter((r) => e.bundledSkillKillSwitchSurvivors.has(r));
  if (jFt())
    return e.bundledSkills.filter((r) => e.bundledSkillKillSwitchSurvivors.has(r) || !xce(r.name));
  return [...e.bundledSkills];
}
function BFt(e) {
  if (e.type !== "prompt" || e.source !== "bundled") return !1;
  for (let r of ao().bundledSkillKillSwitchSurvivors) if (r === e || r.name === e.name) return !1;
  return xce(e.name);
}
function S8e() {
  return [...ao().bundledSkills];
}
function _Zt(e) {
  let r = ao().bundledSkillFilesElsewhere;
  return r ? P.join(r.root, e) : O(qno(), e);
}
async function E(e, r) {
  if (Object.keys(r).length === 0) return null;
  let s = _Zt(e);
  try {
    return (await w(s, r, "verify-content"), c("skill_bundled_extract"), s);
  } catch (o) {
    return (
      t(
        `Failed to extract bundled skill '${e}' to ${s}: ${o instanceof Error ? o.message : String(o)}`,
      ),
      m("skill_bundled_extract", "skill_bundled_extract_write_failed"),
      null
    );
  }
}
async function UYs(e, r) {
  if (Object.keys(r).length === 0) return null;
  let s = _Zt(e);
  try {
    return (await w(s, r, !0), s);
  } catch (o) {
    return (
      t(
        `Failed to extract additional skill files for '${e}' to ${s}: ${o instanceof Error ? o.message : String(o)}`,
      ),
      null
    );
  }
}
function w(e, r, s) {
  let o = ao().bundledSkillFilesElsewhere;
  return o ? o.write(e, r) : Tno(e, r, { tolerateExisting: s });
}
export { Tno, uVo, yZt, hFd, Mu, LN, BFt, S8e, _Zt, UYs };
