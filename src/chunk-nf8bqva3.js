// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { tHn } from "/$bunfs/root/chunk-fpen4vnx.js";
import { zn } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Rw } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { DH } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { YOe } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { vx } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { ZWn, _ys, zBe } from "/$bunfs/root/chunk-2zbykhq2.js";
import { o3, OXn, n7t, XUo, JUo, KUr } from "/$bunfs/root/chunk-w1xvdp8r.js";
import { $3e } from "/$bunfs/root/chunk-zp6z0yzh.js";
var h = 1000,
  E = [".claude/settings.local.json", `.claude/${DH}`];
function Jur() {
  return {
    git: XUo(void 0).file,
    gitEnvPins: {
      ...$3e,
      HOME: "/dev/null",
      XDG_CONFIG_HOME: "/dev/null",
      PATH: Si(o3(void 0), "PATH") ?? "",
    },
    unsetInGitChildren: [
      ...YOe(),
      ...tHn,
      "CLAUDE_CODE_SESSION_ACCESS_TOKEN",
      "CLAUDE_SESSION_INGRESS_TOKEN_FILE",
    ],
  };
}
async function FTi(r, n, { treeFirst: s = !1 } = {}) {
  let e = Rw(r);
  if (!e) return { tree: "no_repository" };
  let i = Jur(),
    l = performance.now(),
    m = () => g(e, n, { ...i, gitEnvPins: { ...i.gitEnvPins, ..._(e) } }),
    [[o, f], a, u] = await Promise.all([
      O(e, n, i).then((p) => [p, performance.now() - l]),
      s ? void 0 : m(),
      zBe(i, e, ["rev-parse", "--verify", "--quiet", "refs/stash"]),
    ]);
  if (o === null) return { tree: "unknown", cause: f >= n ? "timed_out" : "failed", commits: a };
  if (o instanceof ZWn) return { tree: "unknown", cause: o.bit, commits: a };
  if (o.submodules_unverified) return { tree: "unknown", cause: "submodules", commits: a };
  let c = {
    midOperation: o.mid_operation !== null,
    hasLfs: o.has_lfs,
    ...((u.exitCode === 0 || u.exitCode === 1) && { hasStash: u.exitCode === 0 }),
  };
  return o.is_dirty
    ? { tree: "uncommitted", ...c, commits: a }
    : { tree: "clean", ...c, commits: a ?? (await m()) };
}
function _(r) {
  let { gitDir: n, commonDir: s } = vx(r);
  return { GIT_DIR: n, GIT_WORK_TREE: r, GIT_COMMON_DIR: s };
}
async function O(r, n, s) {
  try {
    return await _ys(r, null, n, {
      ...s,
      entersSubmodules: !1,
      readsHeadSha: !1,
      statusLeavesOut: E,
      ignoresByTheTreeAlone: !0,
      looksBehindIndexBits: !0,
    });
  } catch (e) {
    if (e instanceof ZWn) return e;
    return (t(`idle work look: the tree could not be read: ${d(e)}`), null);
  }
}
async function g(r, n, { gitEnvPins: s, unsetInGitChildren: e }) {
  let i = await KUr({
    gitRoot: r,
    remoteName: "origin",
    branch: "HEAD",
    namesTip: !1,
    sessionRoot: void 0,
    gitEnvPins: s,
    unsetInGitChildren: e,
    deadlineMs: n,
  });
  switch (i.kind) {
    case "pushed_ancestor":
      return { known: !0, count: Math.min(i.aheadCount, h) };
    case "none":
      return { known: !1, cause: "no_pushed_history" };
    case "unknown":
      return {
        known: !1,
        cause: i.cause === "refspec_not_covering" ? "refspec_not_covering" : "failed",
      };
    case "on_remote":
    case "not_on_remote":
      return { known: !1, cause: "failed" };
  }
}
async function $Ti(r, n, s) {
  let { gitEnvPins: e, unsetInGitChildren: i } = Jur(),
    l = performance.now() + s,
    m = (a, u) =>
      OXn(XUo(void 0), [...zn, ...n7t, "--no-replace-objects", ...a], {
        dir: r,
        env: {
          ...JUo(
            { ...e, ..._(r), GIT_GRAFT_FILE: "/dev/null", GIT_NO_REPLACE_OBJECTS: "1" },
            void 0,
          ),
          ...Object.fromEntries(i.map((c) => [c, void 0])),
        },
        timeout: Math.max(1, Math.ceil(l - performance.now())),
        preserveOutputOnError: !1,
        input: u
          .map(
            (c) => `${c}
`,
          )
          .join(""),
      }),
    o =
      n.length === 0
        ? { exitCode: 0, stdout: "", timedOut: !1 }
        : await m(["cat-file", "--batch-check"], n),
    f =
      o.exitCode === 0
        ? await m(
            [
              "rev-list",
              "--max-count=1",
              "--stdin",
              "--branches",
              "--not",
              "--remotes=origin",
              "--",
            ],
            o.stdout
              .split(`
`)
              .flatMap((a) => {
                let u = /^([0-9a-f]+) commit \d+$/.exec(a)?.[1];
                return u === void 0 ? [] : [`^${u}`];
              }),
          )
        : o;
  if (f.exitCode === 0) return f.stdout.trim() !== "";
  return f.timedOut ? "timed_out" : "failed";
}
export { Jur, FTi, $Ti };
