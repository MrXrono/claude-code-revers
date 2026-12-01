// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lt, JEe, dWa } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { st } from "/$bunfs/root/chunk-1qref4py.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { jb } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { PAt, dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { xj, jVo, Wit } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { HNe } from "/$bunfs/root/chunk-w7t30t52.js";
import { Z_l } from "/$bunfs/root/chunk-rw8y43fb.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
function V6(s, e, r, o) {
  let n = Z_l(s);
  for (let [l, { source: a }] of n.additionalWorkingDirectories) if (a !== "cliArg") jVo(l);
  let i = Cy();
  return (
    (i.repoReadBlockSeen ||= Object.values(o ?? {}).some((l) => l.blocksOutsideReads)),
    {
      ...n,
      ...Xhi(n, e, r, o, "native"),
      ...(n.blockReadsOutsideWorkingDirectories !== !0 &&
        o !== void 0 &&
        i.repoReadBlockSeen && {
          blockReadsOutsideWorkingDirectories: !0,
          readBlockExemptPaths: [JEe, dWa],
        }),
    }
  );
}
function Xhi(s, e, r, o, n) {
  let i = (a) =>
      Object.fromEntries(
        HNe.map((m) => [
          m,
          [
            ...p(s[a][m] ?? [], m, a === "alwaysDenyRules" ? "deny" : "ask", o),
            ...(e[a][m] ?? [])
              .filter((u) => {
                if (!jb.test(u)) return !0;
                return (
                  t(
                    `Ignoring the launch ${a === "alwaysDenyRules" ? "deny" : "ask"} rule "${u}" (from CLAUDE_CODE_MCP_SERVE_SETTINGS, or for ReadFileForRemote and ListDirectoryForRemote a settings file here): a rule starting with "!" removes paths from the rules listed before it instead of restricting anything, and here those include the calling session's own rules. Spell the rule without the exception instead.`,
                    { level: "warn" },
                  ),
                  !1
                );
              })
              .flatMap((u) => [u, ...c(u, r)]),
          ],
        ]),
      ),
    l = { alwaysDenyRules: i("alwaysDenyRules"), alwaysAskRules: i("alwaysAskRules") };
  return o === void 0 ? l : d(l, n);
}
function d(s, e) {
  let { composedRepoRules: r } = Cy(),
    o = r[e];
  if (o !== void 0 && Lt(o, s)) return o;
  let n = { alwaysDenyRules: R(s.alwaysDenyRules), alwaysAskRules: R(s.alwaysAskRules) };
  return ((r[e] = n), n);
}
function R(s) {
  return (Object.values(s).forEach((e) => Object.freeze(e)), Object.freeze(s));
}
function p(s, e, r, o) {
  if (o === void 0 || (e !== "userSettings" && e !== "projectSettings" && e !== "localSettings"))
    return s;
  return [...o[e][r], ...s.filter((n) => !jb.test(n))];
}
function c(s, e) {
  let { toolName: r, ruleContent: o } = dr(s);
  if (o === void 0 || (r !== xe && r !== st)) return [];
  let { relativePattern: n, root: i } = Wit(o, e);
  if (i !== null) return [];
  return [An({ toolName: r, ruleContent: `/${PAt(`${xj(e)}/`, { escapeGlobs: !0 })}**/${n}` })];
}
export { V6, Xhi };
