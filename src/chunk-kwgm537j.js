// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { V8o } from "/$bunfs/root/chunk-1qref4py.js";
import { Sp } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Wk } from "/$bunfs/root/chunk-2n7ver93.js";
import { Sq, xre, Yee, nOr, hG, xl, rLs, eDo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Gyt } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { zy } from "/$bunfs/root/chunk-9kq0m2q0.js";
async function Vpr(
  t,
  o,
  s,
  {
    parentAgentId: n,
    origin: a,
    signal: k,
    refuseGitWorktree: l,
    tmuxSessionName: d,
    mayStartThere: f,
  },
) {
  let p = {
      name: t,
      from: o,
      for: "session",
      ...(n !== void 0 && { parentAgentId: n }),
      base: s.fromHead ? "head" : xre(),
    },
    m = Sq.get()?.isHooked("vcs.isolate", p, a);
  if (m) {
    if ((rLs(), Gyt(t)))
      throw new xl("A worktree name can't start with a dash. Choose a different name.");
  }
  let u = ke(),
    e = {},
    {
      worktreePath: i,
      realPath: g,
      copy: h,
    } = await Yee(p, {
      origin: a,
      signal: k,
      mayStartThere: f,
      onFolderRefused() {
        if (!lo(o)) V8o(o);
      },
      async make() {
        try {
          return (
            (e.made = await eDo(B(), t, d, {
              ...s,
              fromCwd: o,
              ...(zy("session") && {
                askedMod: {
                  refuseGitWorktree: l,
                  onUnobtainable() {
                    e.isUnobtainable = !0;
                  },
                },
              }),
            })),
            nOr(e.made)
          );
        } catch (r) {
          throw ((e.failure = r), r);
        }
      },
    }).catch((r) => {
      if (e.isUnobtainable && r === e.failure) V8o(o);
      throw r;
    });
  if (e.made !== void 0 && !m) return e.made;
  let c = {
    ...(e.made ?? {
      originalCwd: o,
      preEnterOriginalCwd: u,
      worktreePath: i,
      worktreeName: t,
      sessionId: B(),
      tmuxSessionName: d,
      hookBased: !0,
      madeAs: Sp(i),
      realPath: f && Wk(o, i) !== "distinct" ? void 0 : g,
    }),
    vcsCopy: h,
  };
  return (hG(c, s.storageV5), c);
}
export { Vpr };
