// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { dI } from "/$bunfs/root/chunk-fpen4vnx.js";
import { CTe } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { mE } from "/$bunfs/root/chunk-jcvt2azr.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var l = {
    uncommitted_changes: "uncommitted changes",
    unfinished_operation: "an unfinished merge, rebase or the like",
    unpushed_commits: "commits that are not pushed",
    unpushed_branch: "commits on a local branch that are not pushed",
    moved_since_start:
      "new commits, or a different commit checked out, that the resumed session would not have",
    stash: "a stash",
    own_folder_entries:
      "files or folders beside what the runner put there; the debug log names the first",
    submodules: "it has submodules, which are not checked",
    hidden_files: "its index hides files from git status",
    pushed_unknown:
      "git cannot tell what is pushed: no 'origin', one that does not fetch every branch, or a history cut off from it",
    too_slow: "git took too long",
    unreadable: "git could not read it",
    own_folder_unknown: "the runner could not list it",
    own_folder_too_slow: "the runner could not list it in time",
    own_folder_not_linux:
      "the runner checks this folder only on Linux, so on this system it keeps every session at this limit",
    own_folder_start_named:
      "Anthropic's control plane started the session in a folder inside it, which the runner does not check",
    own_folder_no_look: "the runner has no way to look at it yet",
    own_folder_behind_script:
      "the runner cannot tell that it sees the folder in which --exec-path or a command hook started the session; the debug log names the cause",
    start_unknown: "the runner could not tell at which commit it started",
    branches_unknown:
      "the runner could not list the clone's local branches when it picked the session up",
    started_by_script:
      "the runner does not check the checkouts of sessions that --exec-path or a command hook starts",
    look_timed_out: "the check of its checkouts did not finish in time",
    look_failed: "the check of its checkouts failed",
  },
  p = [
    "uncommitted_changes",
    "unfinished_operation",
    "unpushed_commits",
    "unpushed_branch",
    "stash",
    "own_folder_entries",
  ];
function _(e) {
  return typeof e === "string" && Object.hasOwn(l, e);
}
var k = "work-look",
  Zhs = "work-look-answer: ",
  w = 90000,
  g = 65536;
function S(e, n) {
  let r = e
      .split(`
`)
      .findLast((i) => i.startsWith(Zhs)),
    s = tt(r?.slice(Zhs.length) ?? "", !1);
  if (!Array.isArray(s) || s.length !== n) return;
  let d = [];
  for (let i of s) {
    if (i !== null && !_(i)) return;
    d.push(i ?? void 0);
  }
  return d;
}
function _ol(e, n, r, s = w) {
  let d;
  return async (i) => {
    let a = (o) => i.map(() => o);
    if (d !== void 0) return a("look_timed_out");
    let t;
    try {
      t = dI(
        e.execPath,
        [
          ...e.execArgs,
          "self-hosted-runner",
          k,
          y(
            i.map((o) => ({
              path: o,
              ...e.checkoutStarts.get(o),
              branchTips: void 0,
              tipsOnStdin: !0,
            })),
          ),
        ],
        {
          cwd: e.cwd,
          env: {
            ...e.env,
            ...Object.fromEntries(CTe.map((o) => [o, void 0])),
            CLAUDE_CODE_SESSION_ACCESS_TOKEN: void 0,
            CLAUDE_CODE_OAUTH_TOKEN: void 0,
            CLAUDE_SESSION_INGRESS_TOKEN_FILE: void 0,
          },
          extendEnv: !1,
          stdio: ["pipe", "pipe", "ignore"],
          windowsHide: !0,
          detached: !0,
          toolCgroupClass: "agent",
        },
      );
    } catch {
      return a("look_failed");
    }
    (d = t),
      t.once("exit", () => {
        d = void 0;
      }),
      t.stdin?.on("error", () => {}),
      t.stdin?.end(y(i.map((o) => e.checkoutStarts.get(o)?.branchTips ?? null)));
    let h = "",
      u = () => {},
      c = await ue(
        new Promise((o) => {
          if (
            (t.stdout?.on("data", (m) => {
              if (((h += String(m)), h.length > g)) o(!1);
            }),
            t.once("error", () => {
              (d = void 0), o(!1);
            }),
            t.once("close", () => void o(!0)),
            (u = () => void o(!1)),
            n.addEventListener("abort", u, { once: !0 }),
            n.aborted)
          )
            u();
        }),
        s,
      );
    if (
      (n.removeEventListener("abort", u),
      t.stdout?.removeAllListeners("data"),
      t.stdout?.destroy(),
      t.stdin?.destroy(),
      t.pid !== void 0 && t.exitCode === null && t.signalCode === null)
    )
      mE(t.pid);
    let f = c ? S(h, i.length) : void 0;
    if (f === void 0)
      r(
        `the check of the checkouts gave no answer: ${c === void 0 ? `stopped after ${s} ms` : `exit code ${t.exitCode}, signal ${t.signalCode}, ${h.length} characters of output`}`,
      );
    return f ?? a(c === void 0 ? "look_timed_out" : "look_failed");
  };
}
async function Sol(e, n) {
  if (e.length === 0) return [];
  if (n === void 0) return e.map(() => "started_by_script");
  let r = await n(e).catch(() => {
    return;
  });
  return r?.length === e.length ? r.filter((s) => s !== void 0) : e.map(() => "look_failed");
}
async function wol(e) {
  return e === void 0 ? "own_folder_no_look" : e().catch(() => "own_folder_unknown");
}
function Xur(e) {
  let n = C(e);
  return Object.keys(l)
    .filter(_)
    .filter((r) => n.includes(r));
}
function bol(e, n) {
  return `kept_${Xur(n === void 0 ? e : [...e, n])[0]}`;
}
function kol(e, n, r) {
  let s = Xur(e),
    d = n === 1 ? "its checkout" : `${e.length} of its ${n} checkouts`,
    i = s.every((a) => p.includes(a)) ? (n === 1 || e.length === 1 ? "holds" : "hold") : "may hold";
  return [
    ...(e.length > 0
      ? [`${d} ${i} work that a release would lose (${s.map((a) => l[a]).join("; ")})`]
      : []),
    ...(r === void 0
      ? []
      : [
          `its own folder under --base-dir/_sessions ${p.includes(r) ? "holds" : "may hold"} work that a release would lose (${l[r]})`,
        ]),
  ].join(" and ");
}
export { Zhs, _ol, Sol, wol, Xur, bol, kol };
