// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, ne, zW } from "/$bunfs/root/chunk-09sg9z2y.js";
import { xPd, Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { BAe, upl } from "/$bunfs/root/chunk-hrdzmrmw.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { o, T, M, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { mT } from "/$bunfs/root/chunk-jcvt2azr.js";
import { QL, AZ, Zrn, z0n, _s, Wt, aIe, hjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { eS, Uan, tb, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { Gae, P_e, Gr, xss } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { LZ } from "/$bunfs/root/chunk-km97xqf9.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { iO } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Evn, z1l, l$o, j_t, P7n, y$o, Yea, O7n } from "/$bunfs/root/chunk-nmxv13n0.js";
import { S8 } from "/$bunfs/root/chunk-fmhq102w.js";
import { Sp } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { vl } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Gf } from "/$bunfs/root/chunk-n8pccja5.js";
import { bd } from "/$bunfs/root/chunk-mkmtpesx.js";
import { vs, ia, Rc, tr, Gi } from "/$bunfs/root/chunk-w7t30t52.js";
import { tB } from "/$bunfs/root/chunk-g3ax5pvp.js";
import { r7t, qEn, M3e, kte } from "/$bunfs/root/chunk-k5rps2cy.js";
import { rB, R8t, Q9n } from "/$bunfs/root/chunk-7s42x0a7.js";
import { HT, mx } from "/$bunfs/root/chunk-80fdvzwc.js";
import { M0e } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { jk } from "/$bunfs/root/chunk-tsb49zfq.js";
import { GV } from "/$bunfs/root/chunk-nh4bkx8v.js";
import { URo, P1e, oBi } from "/$bunfs/root/chunk-bt9vhmnm.js";
import { Nde } from "/$bunfs/root/chunk-6537py46.js";
import { SL } from "/$bunfs/root/chunk-y6p8k00y.js";
import { RS } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Pb, jq, X0e } from "/$bunfs/root/chunk-va6jkwmn.js";
import { gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { MB } from "/$bunfs/root/chunk-hbh2z188.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var joe = {
    start: "What are you starting with?",
    pickRepo: "Pick a repo and Claude suggests where to start.",
    openRepo: "Open a repo and Claude suggests where to start.",
    somethingNew: "Something new",
    noCodeYet: "I don\u2019t have code for this yet",
    askAgain: "Claude can\u2019t see your code until you pick a repo",
    sendAnyway: "Send without one",
    mayType: "You can type at any time.",
    pickTask: "Choose one to work on with Claude",
    somethingElse: "Something else",
    orPlaceholder: "Or describe something to build, change, or fix",
    placeholder: "Describe something to build, change, or fix",
  },
  Mzt = {
    title: "Fix refunds that can pay out twice",
    reason: "refund.py sends a new request on each retry",
    shortReason: "refund.py, new request on each retry",
    diff: [
      { mark: " ", code: "def refund(charge, retries=3):" },
      { mark: "+", code: " key = idempotency_key(charge)" },
      { mark: " ", code: " for _ in range(retries):" },
      { mark: "-", code: "   post(charge)" },
      { mark: "+", code: "   post(charge, key=key)" },
    ],
    result: "14 refund tests pass",
  };
import { basename as St } from "path";
import { lstat as $e, readdir as le } from "fs/promises";
import { basename as Ce, join as W } from "path";
var Ne = [
    ["code"],
    ["projects"],
    ["src"],
    ["dev"],
    ["developer"],
    ["repos"],
    ["workspace"],
    ["github"],
    ["git"],
    ["source", "repos"],
  ],
  De = new Set(["Desktop", "Documents", "Downloads", "Movies", "Music", "Pictures"]),
  Le = 200,
  Me = 3,
  Ge = 1500;
async function ce(e, n) {
  let s = await ue(
      He().then((a) =>
        Promise.all(
          C([...(e === null ? [] : [e]), ...a])
            .filter((p) => !P1e(p))
            .map((p) => ze(p, n)),
        ),
      ),
      Ge,
    ),
    i = [...new Map((s ?? []).flat().map((a) => [a.folderId, a])).values()]
      .toSorted((a, p) => p.usedAt - a.usedAt)
      .slice(0, Me);
  return (
    await Promise.all(
      i.map(async ({ path: a }) => {
        let p = Sp(a),
          g = p && (await AZ(p.gitDir));
        return g && { path: a, name: Ce(a), branch: g.type === "branch" ? g.name : null };
      }),
    )
  ).filter((a) => a !== null);
}
async function He() {
  let e = URo();
  if (e === null || P1e(e)) return [];
  let n = await le(e).catch(() => []);
  return Ne.flatMap(([s, ...d]) =>
    n.filter((i) => i.toLowerCase() === s).map((i) => W(e, i, ...d)),
  );
}
async function ze(e, n) {
  let s = await le(e, { withFileTypes: !0 }).catch(() => []);
  return (
    await Promise.all(
      s
        .filter(
          (i) =>
            i.isDirectory() &&
            !i.name.startsWith(".") &&
            !zW.test(i.name) &&
            !De.has(i.name) &&
            !oBi(i.name, E()),
        )
        .slice(0, Le)
        .map(async (i) => {
          let r = W(e, i.name),
            a = await $e(W(r, ".git")).catch(() => null);
          return a === null || a.isSymbolicLink() || tB(r, n)
            ? null
            : { path: r, folderId: E() === "linux" ? r : r.toLowerCase(), usedAt: a.mtimeMs };
        }),
    )
  ).filter((i) => i !== null);
}
import { lstat as je } from "fs/promises";
import { join as N, relative as Be, sep as We } from "path";
var me = 3,
  qe = 200,
  Ve = 300,
  Ye = 14,
  Ke = 20,
  Qe = 100,
  Xe = 200,
  Je = 1e6,
  Ze = 3000,
  et = 86400000,
  tt =
    /secret|credential|password|token|\.claude|claude[^/]*\.json|mcp\.json|\.lock$|-lock\.(json|yaml)$|\.lockb$|(^|\/)go\.sum$|\.min\.(js|css)$|\.map$|\.tfstate|\.tfvars$/i,
  ot =
    /^(?:git (?:add|branch -[dm]|checkout|cherry-pick|clean|clone|commit|config|fetch|filter-branch|gc|init|merge|mv|prune|pull|push|rebase|remote|reset|restore|revert|rm|stash (?:clear|drop|pop)|submodule|switch|tag|update-ref|worktree)|gh (?:auth|extension|gist|issue (?:close|comment|create|delete|edit)|pr (?:checkout|close|comment|create|edit|merge|ready|review)|release|repo|secret|ssh-key|variable|workflow))(?![\w-])/,
  st = [
    "git log",
    "git log -p",
    "git log --patch",
    "git show",
    "git diff",
    "git status",
    "git branch",
    "git blame",
    "git reflog",
    "git shortlog",
    "git rev-list",
    "gh pr view",
    "gh pr diff",
    "gh pr checks",
    "gh pr list",
    "gh api",
  ];
async function xgo(e) {
  let n = _s(e);
  return n === null || (await hjt(n)) ? null : n;
}
function x(e) {
  return ne(Ys(xPd(e)), qe);
}
async function de(e, n) {
  let s = await xgo(e),
    d = { name: xe };
  if (
    s === null ||
    !mT(e) ||
    xt().promptSuggestionEnabled === !1 ||
    tr(n, d) !== null ||
    Gi(n, d) !== null
  )
    return null;
  let i = (l, _) =>
      ["PreToolUse", "PermissionRequest", "PostToolUse", "PostToolBatch"].some((A) =>
        HT({
          hookEvent: A,
          toolName: l,
          toolInput: void 0,
          tools: void 0,
          toolAliases: n.toolAliases,
          sessionHooks: void 0,
          sessionId: [],
          exceptCallbacks: !0,
          exceptOwnSettings: _,
        }),
      ) ||
      jq(
        l,
        Z().loadedModules.filter((A) => !bd(A)),
      ) ||
      X0e(SL({ name: l }), Pb("tool.check")),
    r = !(await rt()) || i(xe, !1) || mx("PostToolBatch", void 0, []) || jk("PostToolBatch"),
    a = Sp(s);
  if (a === null) return null;
  let p =
      r ||
      [N(s, ".git"), a.gitDir, a.commonDir]
        .flatMap((l) => ["HEAD", "logs/HEAD", "objects/x", "refs/heads/x"].map((_) => N(l, _)))
        .some((l) => tB(l, n) || vl(l, n, "read", "ask") !== null) ||
      [Ee, kt].some(
        (l) =>
          i(l, !0) ||
          [...vs(n), ...ia(n)].some(
            (_) =>
              Rc(n, { name: l }, _) &&
              (_.ruleValue.ruleContent === void 0
                ? l === Ee || !gc()
                : nt(_.ruleValue.ruleContent)),
          ),
      ),
    [g, h] = await Promise.all([
      kte(s, { pin: a }),
      q(s, a, ["config", "-z", "--name-only", "--list"]),
    ]);
  if (!g.ok || g.entries.some(([l]) => l === "include.path") || h === null) return null;
  let S = [...g.entries, ...h.split("\x00").map((l) => [l, null])],
    R = r7t(S.map(([l]) => l)),
    w = M3e(S);
  if (!w.ok || w.args.join(" ").length > qEn || R.some((l) => l.includes("\uFFFD"))) return null;
  let y = (l) => q(s, a, [...w.args, ...l]),
    k = Be(s, e).split(We).join("/"),
    O = k === "" ? [] : ["--", k],
    v = Date.now(),
    [F, X, J, ee, _e] = await Promise.all([
      y([Uan, "status", "--porcelain", "-z", "--no-renames", "--untracked-files=all", eS, ...O]),
      y(["ls-files", "-z", "--cached", "--ignored", "--exclude-standard", ...O]),
      y(["config", "user.email"]),
      AZ(a.gitDir),
      z0n(a.gitDir),
    ]);
  if (F === null || X === null) return null;
  let te = F.split("\x00").filter((l) => l !== ""),
    z = te.filter((l) => l.startsWith(" M ")),
    oe =
      R.length > 0 && z.length > 0
        ? await q(
            s,
            a,
            ["check-attr", "-z", "--stdin", "filter"],
            z.map((l) => `${l.slice(3)}\x00`).join(""),
          )
        : "";
  if (oe === null) return null;
  let Se = oe.split("\x00"),
    Re = new Set(
      z.filter((l, _) => {
        let A = Se[_ * 3 + 2];
        return A !== void 0 && R.includes(A);
      }),
    ),
    se = ee?.type === "branch" ? ee.name : "",
    re = J?.trim() ? `<${J.trim()}>` : null,
    Ae =
      re === null
        ? []
        : await at(y, { author: re, branch: se, defaultBranch: _e, below: k, now: v }),
    ie = te
      .filter((l) => !Re.has(l))
      .map((l) => ({ path: l.slice(3), deleted: l.slice(0, 2).includes("D") })),
    Te = new Set(X.split("\x00")),
    { credentialFileTest: Oe } = import.meta.require("/$bunfs/root/chunk-xhq9cfpz.js"),
    Pe = Oe(s),
    ae = (l) =>
      !r &&
      l.length <= Ve &&
      (k === "" || l.startsWith(`${k}/`)) &&
      Q9n(l) &&
      !Te.has(l) &&
      !tt.test(l) &&
      !Nde(l) &&
      !Pe(l) &&
      Ys(l) === l &&
      !tB(N(s, l), n) &&
      vl(N(s, l), n, "read", "ask") === null,
    ve = await Promise.all(
      ie
        .slice(0, Xe)
        .filter(({ path: l, deleted: _ }) => !_ && ae(l))
        .map(async (l, _) => {
          let A = N(s, l.path),
            Fe = _ < Qe && !QL(A, s) ? await je(A).catch(() => null) : null;
          return { ...l, editedAt: Fe?.mtimeMs };
        }),
    ),
    [B] = ve.toSorted((l, _) => (_.editedAt ?? 0) - (l.editedAt ?? 0));
  return {
    branch: x(se),
    uncommittedCount: ie.length,
    newestFile: B && { path: B.path, daysAgo: V((B.editedAt ?? v) / 1000, v) },
    branches: Ae,
    mayNameFiles: !r,
    historyMayBeGuarded: p,
    git: y,
    mayName: ae,
  };
}
async function q(e, n, s, d) {
  let i = await At(Wt(), [...tb, "--literal-pathspecs", ...s], {
    cwd: e,
    env: es(void 0, { repository: n }),
    timeout: rB,
    maxBuffer: Je,
    preserveOutputOnError: !1,
    stripFinalNewline: !1,
    ...(d === void 0 ? { stdin: "ignore" } : { input: d }),
  });
  return i.code === 0 ? i.stdout : null;
}
function nt(e) {
  let n = e
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/^(?:\S*[\\/]|[* ]+)(?=git|gh)/, "")
    .replace(/^(git|gh)\.exe/, "$1")
    .replace(/:\*$/, "*");
  return /^(?:git|gh)(?![\w-])/.test(n) ? !ot.test(n) : st.some((s) => LZ(n, s) || LZ(n, `${s} x`));
}
async function rt() {
  let e = new Set(),
    n = AbortSignal.timeout(Ze);
  for (let s = MB(); s !== void 0 && !e.has(s); s = MB()) {
    e.add(s);
    try {
      await gn(s, n, () => new Ie());
    } catch {
      return !1;
    }
  }
  return !RS();
}
async function it(e, n, s) {
  for (let d of s) {
    let i = await e([...R8t, "--no-renames", "--name-only", "-z", `${d}...${n}`, "--"]),
      r = i?.split("\x00").filter((a) => a !== "") ?? [];
    if (i === "" || (r.length > 0 && (await e([...R8t, "--name-only", d, n, "--", ...r])) === ""))
      return !0;
  }
  return !1;
}
async function at(e, { author: n, branch: s, defaultBranch: d, below: i, now: r }) {
  let a = [d, ...Zrn],
    g = (
      (await e([
        "for-each-ref",
        "--sort=-committerdate",
        `--count=${Ke}`,
        "--format=%(refname:lstrip=2)%00%(committerdate:unix)%00%(authoremail)",
        "refs/heads",
      ])) ?? ""
    )
      .split(`
`)
      .flatMap((w) => {
        let [y = "", k = "", O = ""] = w.split("\x00");
        return y !== "" &&
          x(y) === y &&
          y !== s &&
          !a.includes(y) &&
          O.toLowerCase() === n.toLowerCase() &&
          V(k, r) < Ye
          ? [{ name: y, daysAgo: V(k, r) }]
          : [];
      }),
    S = (
      await Promise.all(
        g
          .slice(0, me * 2)
          .map(async (w) => ({
            ...w,
            commitsAhead: Number(
              await e([
                "rev-list",
                "--count",
                "--ignore-missing",
                `refs/heads/${w.name}`,
                ...a.flatMap((y) => [`^refs/heads/${y}`, `^refs/remotes/origin/${y}`]),
                "--",
                ...(i === "" ? [] : [i]),
              ]),
            ),
          })),
      )
    ).filter((w) => w.commitsAhead > 0),
    R = await Promise.all(
      S.map((w) =>
        it(
          e,
          `refs/heads/${w.name}`,
          C(a).flatMap((y) => [`refs/remotes/origin/${y}`, `refs/heads/${y}`]),
        ),
      ),
    );
  return S.filter((w, y) => !R[y]).slice(0, me);
}
function V(e, n) {
  return Math.max(0, Math.floor((n - Number(e) * 1000) / et));
}
var ct = 5000,
  mt = 5000000,
  pe = 5,
  ut = ["OWNER", "MEMBER", "COLLABORATOR"],
  dt = `query($o:String!,$r:String!,$n:Int!){repository(owner:$o,name:$r){pullRequest(number:$n){
title viewerDidAuthor
commits(last:1){nodes{commit{statusCheckRollup{contexts(first:50){nodes{
... on CheckRun{name status conclusion}
... on StatusContext{name:context state}}}}}}}
reviewThreads(first:30){nodes{isResolved isOutdated path comments(first:1){nodes{authorAssociation}}}}}}}`,
  pt = f(() => {
    let e = u({
        name: o(),
        status: o().optional(),
        conclusion: o().nullish(),
        state: o().optional(),
      }),
      n = u({
        isResolved: M(),
        isOutdated: M(),
        path: o(),
        comments: u({ nodes: I(u({ authorAssociation: o().catch("") })) }),
      }),
      s = u({ statusCheckRollup: u({ contexts: u({ nodes: I(e) }) }).nullable() });
    return u({
      data: u({
        repository: u({
          pullRequest: u({
            title: o(),
            viewerDidAuthor: M(),
            commits: u({ nodes: I(u({ commit: s })) }),
            reviewThreads: u({ nodes: I(n) }),
          }),
        }),
      }),
    });
  });
async function Y(e, n, s) {
  let d = Gae.test(e) && !s.aborted && (await l$o(e));
  if (!d) return;
  let i = xss(e),
    r = { Authorization: `Bearer ${d}`, "User-Agent": qi() };
  try {
    return (
      await ec.post(i, n, {
        headers: r,
        timeout: ct,
        maxRedirects: 0,
        maxContentLength: mt,
        signal: s,
        ...iO(i, r),
      })
    ).data;
  } catch {
    return;
  }
}
async function fe(e, { mayName: n }, s) {
  let d = y$o((await aIe()) ?? "");
  if (d === null || !Gae.test(d.host)) return;
  let i = await P7n(e, { gitHubOnly: !0 }),
    r = typeof i === "object" && i !== null ? j_t(i.url) : null;
  if (!r) return;
  let a = await Y(r.host, { query: dt, variables: { o: r.owner, r: r.repo, n: r.num } }, s),
    p = pt().safeParse(a).data?.data.repository.pullRequest;
  if (!p?.viewerDidAuthor) return;
  let g = p.commits.nodes[0]?.commit.statusCheckRollup?.contexts.nodes ?? [];
  return {
    number: r.num,
    title: x(p.title),
    failingChecks: g
      .filter((h) => Yea([h]).failed > 0)
      .slice(0, pe)
      .map((h) => ({ name: x(h.name) })),
    reviewComments: p.reviewThreads.nodes
      .filter(
        (h) =>
          !h.isResolved &&
          !h.isOutdated &&
          n(h.path) &&
          ut.includes(h.comments.nodes[0]?.authorAssociation ?? ""),
      )
      .slice(0, pe)
      .map(({ path: h }) => ({ path: h })),
  };
}
import { posix as ge } from "path";
var ft = 2,
  ht = 160,
  yt = 70,
  L = /^[\w#./-]{1,80}$/;
function we(
  { newestFile: e, uncommittedCount: n, branches: s, mayNameFiles: d, historyMayBeGuarded: i },
  r,
  a,
) {
  let { issue: p, review: g } = i ? {} : a,
    h = (k) => (i ? "" : k),
    [S] = r?.failingChecks ?? [],
    [R] = s,
    w = n - 1;
  return [
    ...[
      r &&
        S && {
          kind: "waiting",
          about: "check",
          title: "Fix the failing check on my pull request",
          reason: `${L.test(S.name) ? S.name : D(S.name)} fails on ${D(r.title)}`,
          label: h(L.test(S.name) ? S.name : `#${r.number}`),
        },
      r &&
        r.reviewComments.length > 0 && {
          kind: "waiting",
          about: "comments",
          title: "Address the review comments on my pull request",
          reason: `Open comments on ${D(r.title)}`,
          label: h(`#${r.number}`),
        },
      e && {
        kind: "half",
        about: "uncommitted",
        title: "Finish my uncommitted change",
        reason: `${ge.basename(e.path)}${w > 0 ? ` and ${w} more ${P(w, "file")}` : ""}, edited ${he(e.daysAgo)}`,
        label: ge.basename(e.path),
      },
      !d &&
        n > 0 && {
          kind: "half",
          about: "uncommitted",
          title: "Finish my uncommitted change",
          reason: `${n} ${P(n, "file")} not committed`,
          label: "",
        },
      g &&
        ye(g.ref) && {
          kind: "review",
          title: "Review the pull request waiting for me",
          reason: `${g.ref} ${D(g.title)}`,
          label: g.ref,
        },
      p &&
        ye(p.ref) && {
          kind: "issue",
          title: "Start on the issue assigned to me",
          reason: `${p.ref} ${D(p.title)}`,
          label: p.ref,
        },
      R &&
        L.test(R.name) && {
          kind: "half",
          about: "branch",
          title: "Pick up my unfinished branch",
          reason: `${R.name}, last commit ${he(R.daysAgo)}`,
          label: h(R.name),
        },
      {
        kind: "walk",
        title: "Walk me through this repo",
        reason: "How it\u2019s laid out and where to start",
        label: "",
      },
    ]
      .filter((k) => k !== void 0 && k !== !1)
      .slice(0, ft),
    {
      kind: "find",
      title: "Find something to work on",
      reason: "Claude reads this repo, pull requests, and issues to suggest tasks",
      label: "",
    },
  ].map(({ reason: k, label: O, ...v }) => {
    let F = ne(GV(k), ht);
    return { ...v, reason: F, prompt: wt(v.title, F, O) };
  });
}
function K(e) {
  return e === "review" || e === "walk" || e === "find";
}
function H(e) {
  return e === "walk" || e === "find";
}
function he(e) {
  return ["today", "yesterday"][e] ?? `${e} days ago`;
}
function wt(e, n, s) {
  return L.test(s) && !e.includes(s) && (n.includes(s) || /^#\d+$/.test(s))
    ? `${e} (${M0e(s)})`
    : e;
}
function ye(e) {
  return L.test(e) && M0e(e) === e;
}
function D(e) {
  let n = GV(e)
      .replace(
        /[\u201C\u201D"\u201E\u201F\u2033\uFF02\u00AB\u00BB\u300C\u300D\u300E\u300F\u301D\u301E\u275D\u275E\u02EE\u02DD]/g,
        "",
      )
      .replace(/['\u2018\u2019]{2,}/g, "")
      .trim(),
    s = ne(n, yt);
  return `\u201C${s}${s === n ? "" : "\u2026"}\u201D`;
}
var bt = `query($issue:String!,$review:String!){
issue:search(query:$issue,type:ISSUE,first:10){nodes{... on Issue{number title authorAssociation}}}
review:search(query:$review,type:ISSUE,first:10){nodes{... on PullRequest{number title authorAssociation}}}}`,
  _t = f(() => {
    let e = u({
        number: T().int().positive(),
        title: o(),
        authorAssociation: j(["OWNER", "MEMBER", "COLLABORATOR"]),
      }),
      n = u({ nodes: I(e.optional().catch(void 0)) })
        .transform(({ nodes: s }) => s.find((d) => d !== void 0))
        .catch(void 0);
    return u({ data: u({ issue: n, review: n }) });
  });
async function be({ git: e }, n) {
  if (gt() || O7n()) return {};
  let s = y$o((await e(["config", "--local", "--get", "remote.origin.url"])) ?? "");
  if (s === null || !P_e.test(s.owner) || !P_e.test(s.repo)) return {};
  let d = `${s.owner}/${s.repo}`,
    i = `repo:${d} is:open sort:updated-desc`,
    r = await Y(
      s.host,
      {
        query: bt,
        variables: {
          issue: `${i} is:issue assignee:@me`,
          review: `${i} is:pr draft:false user-review-requested:@me`,
        },
      },
      n,
    ),
    { issue: a, review: p } = _t().safeParse(r).data?.data ?? {},
    g = Gr(s.host) ? d : `${s.host}/${d}`;
  return {
    issue: a && { ref: `${g}#${a.number}`, title: a.title },
    review: p && { ref: `${g}#${p.number}`, title: p.title },
  };
}
var Q = 6000,
  Rt = ["plain_0", "plain_1", "plain_2"],
  G = { step: "none" };
async function Nsr(e, { folder: n, isTrusted: s }, d) {
  let i = n === null ? null : await xgo(n),
    r = await ce(i === null && s ? n : null, d);
  if (Evn(e.marks) === 0) {
    let { size: a } = new Set([...r.map((p) => p.path), i ?? []].flat());
    e.log(a === 0 ? "repos_found_0" : a === 1 ? "repos_found_1" : "repos_found_2plus"),
      e.log(i === null ? "start_outside_repo" : "start_in_repo");
  }
  return i === null ? r : [];
}
class ke {
  version = 0;
  #e = Br(G, () => {
    this.version++;
  });
  subscribe = this.#e.subscribe;
  getSnapshot = this.#e.getSnapshot;
  isOnEmptyScreen = Br(!1);
  askBeforeSend;
  #o = new AbortController();
  #n;
  #t = [];
  #s;
  reads = 0;
  showNoRepo() {
    this.#e.setState(() => ({ step: "no_repo" }));
  }
  async read(e, n) {
    let s = S8.of(n.session.host);
    if ((this.reads++, (this.#t = []), this.#e.setState(() => G), !s.mayLookAtRepo)) {
      this.#o.abort();
      return;
    }
    let d = this.#i(),
      i = GV(St(e));
    try {
      let r = await de(e, n.permissions());
      if (d.aborted || !s.mayLookAtRepo) return;
      if (r === null) {
        s.log((await xgo(e)) === null ? "scan_not_repo" : "scan_not_allowed");
        return;
      }
      if (!r.mayNameFiles) s.log("scan_not_allowed");
      this.#r(d, {
        step: "reading",
        repo: i,
        branch: GV(r.branch),
        found: Et(r),
        reading: "Checking for pull requests and issues",
      });
      let a = AbortSignal.any([d, AbortSignal.timeout(Q)]),
        [p, g = {}] = await Promise.all([
          ue(fe(n.session.host, r, a), Q),
          r.historyMayBeGuarded ? void 0 : ue(be(r, a), Q),
        ]);
      if (d.aborted) return;
      (this.#n = { ...n, repo: i, outline: r }),
        (this.#t = we(r, p, g)),
        s.log(Rt[U(this.#t, (h) => !H(h.kind))] ?? "plain_2"),
        s.log("find_shown"),
        c("first_tasks_read"),
        this.#r(d, Pt(this.#n, this.#t));
    } catch (r) {
      this.#a(s, d, r);
    }
  }
  noteSend(e) {
    let n = this.getSnapshot();
    if (n.step === "none") this.#o.abort();
    else this.leave(e, n.step === "no_repo" ? "repo_typed_past" : "tasks_typed_past");
  }
  start(e, n) {
    let s = this.#n,
      d = this.#t[e],
      i = this.getSnapshot();
    if (s === void 0 || d === void 0 || i.step !== "tasks") return;
    let r = S8.of(s.session.host),
      { kind: a } = d;
    if (((this.#t = []), this.#e.setState(() => G), a === "find")) r.log("find_clicked");
    else r.log(`task_started_${a}`), r.log("task_started_plain");
    if (d.about !== void 0) r.log(`task_picked_${d.about}`);
    if (!H(a)) r.addMarks("ft-started");
    Tt();
    let p = BAe(s.session, n),
      g = a === "find" ? "find_task" : K(a) ? "read_task" : "first_task",
      { version: h, words: S } = r.mayLookAtRepo ? z1l(g) : { version: 0, words: void 0 };
    if (((p.taskNote = { kind: g, words: S }), r.log(`notes_${h}`), K(a))) return d.prompt;
    return (
      (p.edited = !1),
      this.#s?.(),
      (this.#s = upl(s.session, (R) => {
        if (s.session.id !== p.sessionId) {
          this.#s?.();
          return;
        }
        if (r.checkIns?.includes("stop_step")) this.#s?.();
        else if (R.edited && !R.stopped) this.#s?.(), r.log(`task_done_${a}`);
      })),
      d.prompt
    );
  }
  leave(e, n) {
    if (n !== void 0 && this.getSnapshot().step !== "none") e.log(n);
    this.#o.abort(), (this.#t = []), this.#e.setState(() => G);
  }
  #i() {
    return (this.#o.abort(), (this.#o = new AbortController()), this.#o.signal);
  }
  #r(e, n) {
    if (!e.aborted) this.#e.setState(() => n);
  }
  #a(e, n, s) {
    if (n.aborted) return;
    t(`first tasks: the read failed (${b(s)})`),
      e.log("scan_failed"),
      m("first_tasks_read", "threw"),
      this.#e.setState(() => G);
  }
}
var uQe = new Ue(() => new ke());
function Tt() {
  try {
    Ct().recordEvent(void 0, void 0, { source: { type: "unknown", id: null } });
  } catch (e) {
    Gf(e);
  }
}
function Ot(e) {
  return `${e} ${P(e, "file")}`;
}
function Et({ branch: e, uncommittedCount: n }) {
  let s = [e !== "" && `On ${GV(e)}`, n > 0 && `${Ot(n)} not committed`].filter((d) => d !== !1);
  return s.length > 0 ? [s.join(", with ")] : [];
}
function Pt({ repo: e, outline: n }, s) {
  let d = [
    s.some((i) => i.kind === "half") && "your branch",
    s.some((i) => i.kind === "issue" || i.kind === "review")
      ? "GitHub"
      : s.some((i) => i.kind === "waiting") && "your pull request",
  ].filter((i) => i !== !1);
  return {
    step: "tasks",
    repo: e,
    branch: GV(n.branch),
    title: "Places to start",
    from: s.every((i) => H(i.kind)) ? joe.mayType : `From ${d.join(" and ")}`,
    tasks: s.map(({ title: i, reason: r }) => ({ title: i, reason: r })),
  };
}
export { joe, Mzt, xgo, Nsr, uQe };
