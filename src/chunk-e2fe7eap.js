// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p, me, Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { SP } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn, WH, Ji } from "/$bunfs/root/chunk-8e8ebty4.js";
import { zn, eS, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { HY } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, ne, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Gr, O_e } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { ys } from "/$bunfs/root/chunk-jcvt2azr.js";
import { GKe, tes, Sae, i1, _s, Wt, Bh, aF } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { iA } from "/$bunfs/root/chunk-fec5znh0.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { xz, X0n, Rco, OEd, dIe, Xye, d6, bjt, At } from "/$bunfs/root/chunk-abt44fpx.js";
import { wE } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xne, Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { TZ, QT } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { yz } from "/$bunfs/root/chunk-dkyakv15.js";
import { dh } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { nGo } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Jp } from "/$bunfs/root/chunk-s0722ngg.js";
import { JLt } from "/$bunfs/root/chunk-cnwv1q22.js";
import { Kwr, Vwr, Jqt, P_l } from "/$bunfs/root/chunk-stb66vqf.js";
import { AN } from "/$bunfs/root/chunk-nx5sdkmr.js";
import {
  G6t,
  Pxr,
  Cgt,
  Wtt,
  TMt,
  G6e,
  Vxr,
  qxr,
  aMo,
  J6e,
  H8,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { QZt } from "/$bunfs/root/chunk-wevvc4bk.js";
import {
  TRe,
  A0e,
  sse,
  eGl,
  $_t,
  E7n,
  Eea,
  tGl,
  nGl,
  Q5,
  fFr,
  oGl,
  Gvn,
  zvn,
  A7n,
  j_t,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { rrt } from "/$bunfs/root/chunk-k5rps2cy.js";
import { C8t, fvn, ZHr } from "/$bunfs/root/chunk-7s42x0a7.js";
import { VEn } from "/$bunfs/root/chunk-w1xvdp8r.js";
import { s9n } from "/$bunfs/root/chunk-g5z0r4bt.js";
import { DUi, jkr } from "/$bunfs/root/chunk-p3f1ytpa.js";
import { O_l } from "/$bunfs/root/chunk-pnhfv0dp.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as Fe } from "os";
import { isAbsolute as xe, resolve as ye } from "path";
var Re = /^(https:\/\/(?:[^/?#@:]*@)?)(\[[0-9a-f:.]+\]|[a-z0-9._-]+)((?::\d*)?)((?:\/[^?#]*)?)$/i;
function Ie(t) {
  let [, e, u, o, d] = Re.exec(t) ?? [];
  if (e === void 0 || u === void 0 || o === void 0 || d === void 0) return [];
  let r = e + u + (u.endsWith(".") ? "" : ".") + o,
    i = r + (d.endsWith("/") ? d : `${d}/`);
  return [r + d, `${i}/`, `${i}//`];
}
function $e(t, e) {
  return (
    URL.canParse(t) ? ["", new URL(t).origin + "/.", t + ".", ...Ie(t).map((o) => o + ".")] : [""]
  ).flatMap((o) => Object.entries(e).flatMap(([d, r]) => ["-c", "http." + o + d + "=" + r]));
}
function ke(t) {
  let [, , e, , u] = Re.exec(t) ?? [];
  return (
    URL.canParse(t) &&
    e !== void 0 &&
    u !== void 0 &&
    !/^\.|\.\./.test(e) &&
    !/\/(?:\.|%2e){1,2}(?:\/|$)/i.test(u)
  );
}
var Be = 1e4,
  Oe = 1048576,
  Ue = 268435456,
  Ne = ":(attr:filter=lfs)",
  Pe = "2\t2";
async function we(t, e, u = []) {
  let { stdout: o, code: d } = await C8t(
    re().cwd(),
    [
      ...zn,
      ...e,
      "-c",
      "core.quotepath=false",
      "diff",
      "--no-ext-diff",
      "--no-textconv",
      eS,
      "--numstat",
      ...u,
      t,
      "--",
    ],
    {},
    { preserveOutputOnError: !1, timeout: 1e4, maxBuffer: 10485760 },
  );
  return d === 0 ? o : null;
}
function _e(t) {
  let e = t.split("\t").slice(2).join("\t");
  return e.startsWith('"') || e.includes(" => ") || e.includes("\uFFFD") ? void 0 : e;
}
async function be(t, e, u) {
  let o = { diffStat: t.stdout };
  if (t.code !== 0 || u.length === 0) return o;
  let d = _s(re().cwd());
  if (d === null) return o;
  let r = Date.now() + Be,
    i = async (T) => {
      let f = r - Date.now();
      return f <= 0
        ? { code: 1, stdout: "" }
        : At(Wt(), ["-C", d, ...zn, ...u, ...T], {
            env: es(),
            preserveOutputOnError: !1,
            timeout: f,
            maxBuffer: Oe,
          });
    },
    _ = await i(["diff-files", "--name-status", "-z", eS, "--", Ne]);
  if (_.code !== 0 || _.stdout === "") return o;
  let v = _.stdout.split("\x00"),
    E = [],
    I = new Set();
  for (let T = 0; T + 1 < v.length; T += 2)
    if ((E.push(L(v, T + 1)), v[T] === "M")) I.add(L(v, T + 1));
  let j = new Set(),
    q = await s9n(d, E, i, { maxBytes: Ue, deadlineAt: r, onUnchecked: (T) => j.add(T) }),
    k = jkr() ? q : new Set(E);
  if (k.size === 0 && j.size === 0) return o;
  let R = [...u, "-c", "diff.relative=false"],
    [Q, ee] = await Promise.all([we(e, R), we(e, R, ["--cached"])]);
  if (Q === null || ee === null) return o;
  let g = new Set(
      Q.split(`
`).map(_e),
    ),
    ie = new Set(
      ee
        .split(`
`)
        .map(_e),
    ),
    F = new Set(ie.has(void 0) ? [] : [...j].filter((T) => I.has(T) && g.has(T) && !ie.has(T))),
    x = ee
      .split(`
`)
      .filter((T) => {
        let f = _e(T);
        return f !== void 0 && (k.has(f) || !g.has(f));
      }),
    b = new Set(x.map(_e)),
    se = [
      ...Q.split(`
`).flatMap((T) => {
        let f = _e(T);
        if (f === void 0 || !k.has(f)) return [T];
        return q.has(f) || b.has(f) ? [] : [`${Pe}	${f}`];
      }),
      ...x,
    ].join(`
`),
    { linesAdded: S, linesRemoved: B } = fvn(
      se
        .split(`
`)
        .filter((T) => F.has(_e(T) ?? ""))
        .join(`
`),
      Number.POSITIVE_INFINITY,
    ).stats,
    ae = { uncheckedLfsFiles: F.size, uncheckedLfsLines: S + B };
  if (k.size === 0) return { ...o, ...ae };
  let {
    filesCount: de,
    linesAdded: le,
    linesRemoved: ce,
  } = fvn(se, Number.POSITIVE_INFINITY).stats;
  return {
    diffStat: se
      .split(`
`)
      .filter(Boolean)
      .every((T) => {
        let f = _e(T) ?? "";
        return k.has(f) && F.has(f);
      })
      ? ""
      : ` ${de} ${P(de, "file")} changed, ${le} ${P(le, "insertion")}(+), ${ce} ${P(ce, "deletion")}(-)`,
    numstat: se,
    ...ae,
  };
}
var ve = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
var xEs = `
Note: --post was ignored \u2014 posting applies only to GitHub.com pull request reviews.`,
  PEs = `
Note: --post was ignored \u2014 posting findings to the PR is currently turned off.`;
function ZAo(t) {
  let e = (i) =>
      String.raw`--fix|--comment|--post|--no-post|--max-findings(?:\s*=\s*(?!--)\S*|\s*=\S*|\s+${i})?`,
    u = new RegExp(`^(${e(String.raw`(?!--)\S+`)})(?:\\s+|$)`),
    o = new RegExp(
      `(?:^|\\s+)(${e(String.raw`(?:\d+|[Aa][Ll][Ll]|[Dd][Ee][Ff][Aa][Uu][Ll][Tt])`)})$`,
    ),
    d = new Set(),
    r = t.trim();
  for (;;) {
    let i = r.match(u);
    if (!i) break;
    d.add(i[1]), (r = r.slice(i[0].length));
  }
  for (;;) {
    let i = r.match(o);
    if (!i) break;
    d.add(i[1]), (r = r.slice(0, r.length - i[0].length));
  }
  return {
    scopeArgs: r,
    applyFixes: d.has("--fix"),
    postReview: d.has("--no-post") ? !1 : d.has("--post") ? !0 : void 0,
  };
}
async function OEs(t, e = "/code-review ultra", u) {
  if (!(await A7n()))
    return (
      l("tengu_review_remote_precondition_failed", { reason: w("not_git_repo"), cwd_is_home: V() }),
      { ok: !1, reason: "not_git_repo", error: Le(e, u?.confirmsBeforeLaunch !== !0) }
    );
  let o = t.trim(),
    d = j_t(o),
    r = d?.num.toString() ?? o.match(/^(?:#|PR[\s#]*)(\d+)$/i)?.[1] ?? o;
  if (/^\d+$/.test(r)) {
    let n = (C) => {
        if (C === "succeeded" && u?.suppressSucceededRecoveryEvent) return;
        if (r !== o)
          l("tengu_review_remote_precondition_recovery", {
            reason: w("base_ref_not_found"),
            method: w("pr_arg_normalization"),
            outcome: p(C),
          });
      },
      y = await QT(),
      h = y && TZ(y) ? null : y,
      D = O_e(d?.host, h?.host) || (!!d && !!h && Gr(d.host) && Gr(h.host));
    if (
      d &&
      (!D ||
        d.owner.toLowerCase() !== h?.owner.toLowerCase() ||
        d.repo.toLowerCase() !== h?.name.toLowerCase())
    ) {
      l("tengu_review_remote_precondition_failed", {
        reason: w("pr_url_wrong_repo"),
        has_remote: !!h,
        cwd_is_home: V(),
      }),
        n("failed");
      let C = `${d.owner}/${d.repo} on ${d.host}`,
        J = h
          ? `you're in ${h.owner}/${h.name} on ${h.host}`
          : "this directory has no GitHub remote";
      return {
        ok: !1,
        reason: "pr_url_wrong_repo",
        error: `That link is for ${C}, but ${J}. cd into a checkout of that repo and run ${e} ${d.num} from there.`,
      };
    }
    if (!h)
      return (
        l("tengu_review_remote_precondition_failed", {
          reason: w("no_github_remote"),
          cwd_is_home: V(),
        }),
        n("failed"),
        {
          ok: !1,
          reason: "no_github_remote",
          error: `${e} <PR#> needs a GitHub remote so it knows which repository the PR is in. ${VEn} If a GitHub repo already exists, run \`git remote add origin REPO_URL\`. Or run ${e} with no argument to review your current branch instead.`,
        }
      );
    if (QZt(h))
      return (
        l("tengu_review_remote_precondition_failed", {
          reason: w("monorepo_blocked"),
          cwd_is_home: V(),
        }),
        n("failed"),
        {
          ok: !1,
          reason: "monorepo_blocked",
          error: `${e} doesn't support pull requests in this repository. Run /code-review ${r}${e.startsWith("/") ? "" : " in Claude Code"} for a local review instead.`,
        }
      );
    let W,
      H,
      [{ stdout: O, code: Y }, N] = await Promise.all([
        At(
          "gh",
          [
            "pr",
            "view",
            r,
            "--repo",
            `${h.host}/${h.owner}/${h.name}`,
            "--json",
            "additions,deletions,changedFiles",
          ],
          { timeout: 5000, preserveOutputOnError: !1 },
        ),
        Gr(h.host) && tGl() && !gt() ? aMo(h.owner, h.name, u?.accessProbeBudgetMs) : null,
      ]);
    if (N && !u?.suppressOfferedRecoveryEvent)
      l("tengu_review_remote_github_access_probe", {
        verdict: p(N.verdict),
        http_status: N.httpStatus ?? void 0,
      });
    if (N?.verdict === "github_not_connected" || N?.verdict === "github_repo_not_found") {
      l("tengu_review_remote_precondition_failed", { reason: p(N.verdict), cwd_is_home: V() }),
        n("failed");
      let C = JLt()
          ? `run /web-setup${e.startsWith("/") ? "" : " in Claude Code"} to reuse your GitHub CLI login`
          : "",
        J = `then re-run ${e} ${d === null ? r : `https://${d.host}/${d.owner}/${d.repo}/pull/${r}`}`;
      return {
        ok: !1,
        reason: N.verdict,
        error:
          N.verdict === "github_not_connected"
            ? Vxr({
                subject: `Ultrareview clones ${h.owner}/${h.name} in the cloud`,
                webSetupHint: C,
                rerun: J,
              })
            : qxr({
                owner: h.owner,
                name: h.name,
                webSetupHint: C,
                rerun: J,
                leadWithWebSetup: Y === 0,
              }),
      };
    }
    if (Y === 0 && O.trim())
      try {
        let C = te(O),
          { maxFiles: J, maxLines: ge } = E7n(),
          oe = C.additions + C.deletions;
        if (Number.isFinite(C.changedFiles) && Number.isFinite(oe)) (W = C.changedFiles), (H = oe);
        if (C.changedFiles > J || oe > ge)
          return (
            l("tengu_review_remote_precondition_failed", {
              reason: w("pr_diff_too_large"),
              files: C.changedFiles,
              lines: oe,
              max_files: J,
              max_lines: ge,
              cwd_is_home: V(),
            }),
            n("failed"),
            {
              ok: !1,
              reason: "pr_diff_too_large",
              error: `PR #${r} is too large for ultrareview (${C.changedFiles} files, ${oe.toLocaleString()} lines). Split it into smaller PRs, or run \`${e}\` on a narrower local diff.`,
            }
          );
      } catch {}
    return (
      n("succeeded"),
      {
        ok: !0,
        scope: {
          mode: "pr",
          prNumber: r,
          repo: `${h.owner}/${h.name}`,
          host: h.host,
          hadArg: !0,
          diffFiles: W,
          diffLines: H,
        },
      }
    );
  }
  let i = await Te(fe()),
    _ = null;
  if (i !== null)
    try {
      _ = await WH(re().cwd());
    } catch {}
  if (i !== null && _ !== null && !Ji(i, _)) {
    let n = _s(_) !== null,
      y = n ? await Te(_) : null;
    if (!n || (y !== null && !iA(y, i) && !(await G6t(y, i))))
      return (
        l("tengu_review_remote_precondition_failed", {
          reason: w("cwd_in_other_repo"),
          cwd_is_home: V(),
        }),
        { ok: !1, reason: "cwd_in_other_repo", error: Je(e, _, n) }
      );
  }
  let v = await DUi();
  if (v.tooLarge)
    return (
      l("tengu_review_remote_precondition_failed", {
        reason: w("repo_too_large_to_bundle"),
        pack_bytes: v.sizeBytes ?? void 0,
        pack_objects: v.inPackCount ?? void 0,
        cwd_is_home: V(),
      }),
      {
        ok: !1,
        reason: "repo_too_large_to_bundle",
        error: `Repo is too large to bundle. Push a PR and use \`${e} <PR#>\` instead.`,
      }
    );
  let E = async (n) =>
      (
        await At(Wt(), [...zn, "rev-parse", "--verify", "--quiet", "--end-of-options", n], {
          preserveOutputOnError: !1,
        })
      ).code === 0,
    I = /\s/.test(o),
    j = I && ((await E(`origin/${o}`)) || (await E(o))),
    q = I && !j ? o.match(/https:\/\/\S*\/pull\/\d+\b/) : null,
    k =
      I && !j && !q
        ? (o.match(/(?<![\w/#-])(?:#|PR)[-\s#]*(\d+)\b/i) ??
          o.match(/(?<![\w/#-])pull[\s-]+request[-\s#]*(\d+)\b/i) ??
          o.match(/\/pull\/(\d+)\b/i) ??
          o.match(/^(\d+)\b/))
        : null,
    R = q ? q[0] : k?.[1];
  if (R !== void 0) {
    let n = q ? R : `#${R}`;
    return (
      l("tengu_review_remote_precondition_recovery", {
        reason: w("base_ref_not_found"),
        method: w("embedded_pr_hint"),
        outcome: w("offered"),
      }),
      l("tengu_review_remote_precondition_failed", {
        reason: w("base_ref_not_found"),
        looks_like_url: /^https?:/i.test(o),
        looks_like_sha: !1,
        starts_with_hash: o.startsWith("#"),
        has_slash: o.includes("/"),
        has_whitespace: !0,
        has_pr_ref: !0,
        has_remote: await Se(),
        cwd_is_home: V(),
      }),
      {
        ok: !1,
        reason: "base_ref_not_found",
        error: `Your request mentions what looks like a PR reference (${n}). To review that PR, run \`${e} ${R}\`. To review your current branch instead, rerun without the PR-style reference.`,
      }
    );
  }
  let Q = I && !j && !o.startsWith("-"),
    ee = Q ? o : void 0,
    g = Q ? "" : o,
    ie = !1,
    F;
  if (g) {
    if (!(await E(`origin/${g}`)) && !(await E(g))) {
      let n = await Ve(g);
      if (n.outcome === "recovered" && (n.sha !== void 0 || (await E(`origin/${g}`))))
        (ie = !0), (F = n.sha);
      else {
        if (n.outcome !== "not_found")
          l("tengu_review_remote_precondition_recovery", {
            reason: w("base_ref_not_found"),
            method: w("fetch_retry"),
            outcome: w("failed"),
          });
        l("tengu_review_remote_precondition_failed", {
          reason: w("base_ref_not_found"),
          looks_like_url: /^https?:/i.test(g),
          looks_like_sha: /^[0-9a-f]{7,40}$/i.test(g),
          starts_with_hash: g.startsWith("#"),
          has_slash: g.includes("/"),
          has_whitespace: /\s/.test(g),
          has_remote: await Se(),
          cwd_is_home: V(),
        });
        let y = Ce(g),
          h;
        switch (n.outcome) {
          case "fetch_failed": {
            let D = y ? `Run \`git fetch origin ${g}\`` : "Fetch that branch from origin with git";
            h = `"${g}" exists on origin but couldn't be fetched. ${D} and try ${e} again.`;
            break;
          }
          case "probe_failed":
          case "recovered":
          case "not_found": {
            let D = await Ye(g),
              W = D !== null && Ce(D) ? ` Did you mean \`${D}\`?` : "";
            if (W)
              l("tengu_review_remote_precondition_recovery", {
                reason: w("base_ref_not_found"),
                method: w("branch_suggestion"),
                outcome: w("offered"),
              });
            let H = y
              ? `run \`git fetch origin refs/heads/${g}:refs/remotes/origin/${g}\` and try ${e} ${g} again`
              : `fetch it from origin with git and try ${e} again`;
            h =
              n.outcome === "probe_failed"
                ? `"${g}" is not a local branch or commit, and origin couldn't be checked for it.${W} If it is a branch on origin, ${H}; ${e} also takes a PR number, a commit, or no argument (reviews your current branch).`
                : `"${g}" is not a branch or commit in this repo.${W} ${e} takes a PR number, a base branch or commit, or no argument (reviews your current branch). Try ${e} by itself.`;
            break;
          }
        }
        return { ok: !1, reason: "base_ref_not_found", error: h };
      }
    }
  }
  let x = (n) => {
      if (ie) {
        if (!(n === "succeeded" && F !== void 0 && u?.suppressSucceededRecoveryEvent === !0))
          l("tengu_review_remote_precondition_recovery", {
            reason: w("base_ref_not_found"),
            method: w("fetch_retry"),
            outcome: p(n),
          });
      }
      if (Q) {
        if (n === "succeeded" && u?.suppressSucceededRecoveryEvent) return;
        l("tengu_review_remote_precondition_recovery", {
          reason: w("base_ref_not_found"),
          method: w("prose_instructions"),
          outcome: p(n),
        });
      }
    },
    b = g || (await aF()) || "main",
    se = (await Bh()) || "HEAD",
    S = async (n) =>
      At(Wt(), [...zn, "merge-base", n, "HEAD"], { preserveOutputOnError: !1, env: es() }),
    B = F ?? `origin/${b}`,
    { stdout: ae, code: de } = await S(B);
  if (de !== 0) (B = b), ({ stdout: ae, code: de } = await S(B));
  let le = ae.trim(),
    ce = (n) => At(Wt(), [...zn, ...n], { preserveOutputOnError: !1, env: es() }),
    pe = `Your checkout has no branches (detached HEAD only), which cloud review can't bundle. Create one first \u2014 \`git checkout -b <name>\` \u2014 then rerun ${e}.`,
    T = async () =>
      g.length > 0 ||
      (await ce(["rev-parse", "--verify", "--quiet", `origin/${b}`])).code === 0 ||
      (await ce(["rev-parse", "--verify", "--quiet", b])).code === 0,
    f = X(Me, { safe: !0 }) ? rrt(["lfs"]) : [],
    A = async (n, y = se) => {
      let h = n || (await T()),
        D = await At(
          Wt(),
          [...zn, ...f, "diff", "--no-ext-diff", "--no-textconv", eS, "--shortstat", ve, "--"],
          { preserveOutputOnError: !1, env: es() },
        ),
        W = D.code,
        { diffStat: H } = await be(D, ve, f);
      if (W === 0) {
        if (n && !H.trim()) return null;
        if (!H.trim())
          return (
            l("tengu_review_remote_precondition_failed", {
              reason: w("empty_diff"),
              cwd_is_home: V(),
            }),
            x("failed"),
            {
              ok: !1,
              reason: "empty_diff",
              error: h
                ? `It doesn't look like you have any new commits or changes to review against your ${b} branch. Stage or commit them first?`
                : "It doesn't look like you have any changes to review. Stage or commit them first?",
            }
          );
        let O = ZHr(H),
          Y = O ? O.linesAdded + O.linesRemoved : 0,
          { maxFiles: N, maxLines: C } = E7n();
        if (O && (O.filesCount > N || Y > C)) {
          l("tengu_review_remote_precondition_failed", {
            reason: w("local_diff_too_large"),
            files: O.filesCount,
            lines: Y,
            max_files: N,
            max_lines: C,
            after_fallback: !0,
            cwd_is_home: V(),
            first_commit: n || void 0,
          }),
            x("failed");
          let J = n
            ? `Your first commit is the base from here on: make your changes and rerun ${e} to review only those.`
            : h
              ? `Review a smaller subset by committing it on a branch off an empty base, or push a PR and use \`${e} <PR#>\`.`
              : `This repo has no ${b} branch \u2014 if another branch is your base, pass it explicitly (\`${e} <branch>\`). Otherwise review a smaller subset by committing it on a branch off an empty base, or push a PR and use \`${e} <PR#>\`.`;
          return {
            ok: !1,
            reason: "local_diff_too_large",
            error: `This looks like a first review of the entire repository (${H.trim()}), which exceeds ultrareview's limit. ${J}`,
          };
        }
        if (!u?.suppressOfferedRecoveryEvent)
          l("tengu_review_remote_precondition_recovery", {
            reason: w("no_merge_base"),
            method: w("empty_tree_bundle"),
            outcome: w("offered"),
            files: O?.filesCount,
            lines: O ? Y : void 0,
            is_shallow: !1,
            first_commit: n || void 0,
          });
        return (
          x("succeeded"),
          {
            ok: !0,
            scope: {
              mode: "branch",
              headBranch: y,
              baseBranch: b,
              mergeBaseSha: ve,
              diffStat: H.trim(),
              hadArg: g.length > 0,
              diffFiles: O?.filesCount,
              diffLines: O ? Y : void 0,
              noMergeBase: n ? "first_commit" : h ? "unrelated_history" : "base_ref_missing",
              instructions: ee,
            },
          }
        );
      }
      return null;
    };
  if (de !== 0 || !le) {
    let n = (await ce(["rev-parse", "--verify", "--quiet", "HEAD"])).code === 0,
      y = (await ce(["rev-parse", "--is-shallow-repository"])).stdout.trim(),
      h = y === "true",
      D = y === "false",
      W = n && D && Eea(),
      H = W ? await ce(["for-each-ref", "--count=1", "refs/"]) : null,
      O = H !== null && H.stdout.trim() !== "",
      Y = H !== null && H.code === 0 && H.stdout.trim() === "",
      N = !1;
    if (W && O)
      if (u?.confirmsBeforeLaunch === !0 || u?.personRanTheCommand === !0) {
        let J = await A(!1);
        if (J) return J;
      } else N = !0;
    if (
      (l("tengu_review_remote_precondition_failed", {
        reason: w("no_merge_base"),
        cwd_is_home: V(),
        is_shallow: h,
        head_resolves: n,
        arg_was_explicit: g.length > 0,
        has_refs: O ? !0 : Y ? !1 : void 0,
        whole_repository_held_back: N || void 0,
      }),
      x("failed"),
      N)
    )
      return {
        ok: !1,
        reason: "no_merge_base",
        error: `${(await T()) ? `${b} shares no history with your checkout` : `This repository has no ${b} branch to compare with`}, so a review here would cover every file. To review it whole, a person can run /ultrareview in an interactive Claude Code session, which asks before it spends anything.`,
      };
    if (!n)
      return {
        ok: !1,
        reason: "no_merge_base",
        error: !u?.confirmsBeforeLaunch
          ? `Your current branch has no commits yet, so there is nothing to review. Commit a starting point first. ${e} then reviews the changes you make on top of that commit.`
          : `Your current branch has no commits yet, so there is nothing to review. Commit your work first, then rerun ${e}.`,
      };
    if (h)
      return (
        l("tengu_review_remote_precondition_recovery", {
          reason: w("no_merge_base"),
          method: w("deepen_hint"),
          outcome: w("offered"),
          is_shallow: !0,
        }),
        {
          ok: !1,
          reason: "no_merge_base",
          error: g
            ? `Your clone is shallow and doesn't contain the point where your branch forked from ${b}. Run \`git fetch --deepen=100 origin ${b}\` (or \`git fetch --unshallow origin\`) and rerun ${e}.`
            : `Your clone is shallow and doesn't contain the point where your branch forked from ${b}. Run \`git fetch --unshallow origin\` and rerun ${e}. If your base branch isn't ${b}, pass it explicitly (\`${e} <branch>\`).`,
        }
      );
    if (Y) return { ok: !1, reason: "no_refs", error: pe };
    let C = ie
      ? D
        ? `${b} was fetched from origin but shares no history with HEAD. If another branch is your real base, pass it explicitly (\`${e} <branch>\`).`
        : `${b} was fetched from origin but shares no history with HEAD. Try \`git fetch --unshallow origin\` (or deepen the clone) and rerun.`
      : g
        ? `Make sure ${b} exists locally or on origin (try \`git fetch origin ${b}\`).`
        : `Pass the base branch explicitly (e.g. \`${e} develop\`) or make sure you're in a git repo with a ${b} branch.`;
    return { ok: !1, reason: "no_merge_base", error: `Could not find merge-base with ${b}. ${C}` };
  }
  if (g.length > 0) {
    let n = await ce(["for-each-ref", "--count=1", "refs/"]);
    if (n.code === 0 && n.stdout.trim() === "")
      return (
        l("tengu_review_remote_precondition_failed", {
          reason: w("no_refs"),
          cwd_is_home: V(),
          arg_was_explicit: !0,
        }),
        x("failed"),
        { ok: !1, reason: "no_refs", error: pe }
      );
  }
  let z = await C8t(
      re().cwd(),
      [...zn, ...f, "diff", "--no-ext-diff", "--no-textconv", eS, "--shortstat", le, "--"],
      { LC_ALL: "C" },
      { preserveOutputOnError: !1 },
    ),
    G = z.code;
  if (dIe(G))
    return (
      l("tengu_review_remote_precondition_failed", { reason: w("no_merge_base") }),
      x("failed"),
      {
        ok: !1,
        reason: "no_merge_base",
        error: `git could not compare this checkout with ${b}, so nothing was uploaded.`,
      }
    );
  let {
    diffStat: ue,
    numstat: he,
    uncheckedLfsFiles: M = 0,
    uncheckedLfsLines: K = 0,
  } = await be(z, le, f);
  if (G === 0 && !ue.trim()) {
    let n = await De(le, b),
      y = n.headBranch,
      h =
        n.headAtMergeBase === !0 &&
        n.headIsRoot === !0 &&
        n.untrackedCount === 0 &&
        Eea() &&
        (await ce(["rev-parse", "--is-shallow-repository"])).stdout.trim() === "false" &&
        (
          await ce(["rev-parse", "--verify", "--quiet", "--end-of-options", `${B}^{commit}`])
        ).stdout.trim() === le,
      D = h && u?.confirmsBeforeLaunch !== !0;
    if (h && !D) {
      let oe = await A(!0, y);
      if (oe) return oe;
    }
    l("tengu_review_remote_precondition_failed", {
      reason: w("empty_diff"),
      used_origin_ref: B !== b,
      had_explicit_base: g.length > 0,
      cwd_is_home: V(),
      on_base_branch: n.onBaseBranch,
      head_at_merge_base: n.headAtMergeBase,
      first_commit_held_back: D || void 0,
      has_untracked: n.untrackedCount === void 0 ? void 0 : n.untrackedCount > 0,
    }),
      x("failed");
    let W = g
        ? `try a different base, e.g. \`${e} <branch>\``
        : `pass one explicitly, e.g. \`${e} <branch>\``,
      O = `${F !== void 0 && B === F ? `${b} on origin` : B} (merge-base ${le.slice(0, 7)})`,
      Y =
        M > 0
          ? "no edits to tracked files, apart from Git LFS files that could not be checked"
          : "no staged or unstaged edits to tracked files",
      N,
      C;
    if (n.headAtMergeBase && y && n.onBaseBranch) {
      let oe = `If your work is on another branch, switch to it, or if the base should be something else, ${W}.`;
      if (B === y)
        (N = `you're on ${y}, which is also the base of this review, and it has ${Y}`),
          (C = `Everything already committed on ${y} counts as the base here, so only edits you haven't committed yet would be reviewed${M > 0 ? ", and edits to those Git LFS files are not uploaded" : ""}. ${oe}`);
      else
        (N = `you're on ${y}, which is also the base of this review, and it has no commits beyond ${O} and ${Y}`),
          (C = oe);
    } else if (n.headAtMergeBase && y === "HEAD")
      (N = `the commit you have checked out is already part of ${O}, and there are ${Y}`),
        (C = `If your work is on a branch, switch to it. If you meant a different base, ${W}.`);
    else if (n.headAtMergeBase && y)
      (N = `${y} has no commits beyond ${O} and ${Y}`),
        (C = `If your work is on another branch, switch to it. If this branch was already merged or you meant a different base, ${W}.`);
    else
      (N = `the diff against ${O} is empty${M > 0 ? ", apart from Git LFS files that could not be checked" : ""}`),
        (C = `${M > 0 ? "" : "If you have local edits, stage or commit them first. "}If your branch was already merged or you meant a different base, ${W}.`);
    let J = "";
    if (n.headAtMergeBase && n.parentSha) {
      let oe = n.parentSha.slice(0, 12),
        Ae = /^\d+$/.test(oe) ? n.parentSha : oe;
      l("tengu_review_remote_precondition_recovery", {
        reason: w("empty_diff"),
        method: w("last_commit_hint"),
        outcome: w("offered"),
      }),
        (J = ` To review your latest commit anyway, run \`${e} ${Ae}\`. That id is the commit before it, and any earlier commit id or tag works the same way.`);
    }
    let ge = D
      ? " To review this first commit whole, run /ultrareview in an interactive Claude Code session, which asks before it spends anything."
      : "";
    return {
      ok: !1,
      reason: "empty_diff",
      error: `No changes to review: ${N}.${Ge(n.untrackedCount, e, M > 0)} ${C}${J}${ge}`,
    };
  }
  let Z = ZHr(ue);
  if (Z) {
    let { maxFiles: n, maxLines: y } = E7n(),
      h = Z.linesAdded + Z.linesRemoved;
    if (Z.filesCount > n || h > y) {
      l("tengu_review_remote_precondition_failed", {
        reason: w("local_diff_too_large"),
        files: Z.filesCount,
        lines: h,
        max_files: n,
        max_lines: y,
        cwd_is_home: V(),
      }),
        x("failed");
      let D = he ?? (await we(le, f)),
        W = D === null ? "" : He(D),
        H =
          M > 0
            ? ` ${M.toLocaleString()} Git LFS ${P(M, "file")} could not be checked, so ${P(M, "it counts", "they count")} as changed.`
            : "",
        Y =
          Z.filesCount - M > n || h - K > y
            ? ` Pass a closer base branch (\`${e} <branch>\`) to narrow the scope, or split the change.`
            : "";
      return {
        ok: !1,
        reason: "local_diff_too_large",
        error: `Diff is too large for ultrareview: ${Z.filesCount.toLocaleString()} ${P(Z.filesCount, "file")}, ${h.toLocaleString()} ${P(h, "line")} changed (limits: ${n.toLocaleString()} ${P(n, "file")}, ${y.toLocaleString()} ${P(y, "line")}).${W}${H}${Y}`,
      };
    }
  }
  return (
    x("succeeded"),
    {
      ok: !0,
      scope: {
        mode: "branch",
        headBranch: se,
        baseBranch: b,
        mergeBaseSha: le,
        diffStat: ue.trim(),
        hadArg: g.length > 0,
        diffFiles: Z?.filesCount,
        diffLines: Z ? Z.linesAdded + Z.linesRemoved : void 0,
        instructions: ee,
      },
    }
  );
}
async function De(t, e) {
  let [u, o, d] = await Promise.all([
      At(Wt(), [...zn, "rev-list", "--parents", "--max-count=1", "HEAD", "--"], {
        preserveOutputOnError: !1,
        env: es(),
      }),
      At(Wt(), [...zn, "symbolic-ref", "--quiet", "HEAD"], {
        preserveOutputOnError: !1,
        env: es(),
      }),
      At(
        Wt(),
        [
          ...zn,
          "ls-files",
          "--others",
          "--exclude-standard",
          "--directory",
          "--no-empty-directory",
          "-z",
          "--",
          ":/",
        ],
        {
          preserveOutputOnError: !1,
          timeout: 5000,
          maxBuffer: 1048576,
          env: es({ GIT_LITERAL_PATHSPECS: "" }),
        },
      ),
    ]),
    [r, i, ..._] = u.code === 0 ? u.stdout.trim().split(/\s+/) : [],
    v =
      o.exitCode === 0
        ? o.stdout.trim().replace(/^refs\/heads\//, "") || void 0
        : o.exitCode === 1
          ? "HEAD"
          : void 0;
  return {
    headBranch: v,
    onBaseBranch: v === void 0 ? void 0 : v !== "HEAD" && (v === e || `origin/${v}` === e),
    headAtMergeBase: r ? r === t : void 0,
    parentSha: _.length ? void 0 : i || void 0,
    headIsRoot: r ? !i : void 0,
    untrackedCount: d.code === 0 ? U(d.stdout.split("\x00"), Boolean) : void 0,
  };
}
function Ge(t, e, u) {
  if (!t) return "";
  let o = ` Git also sees ${t.toLocaleString()} untracked ${P(t, "file or folder", "files or folders")} here.`;
  return u
    ? o
    : `${o} New files aren't part of a review until git tracks them: run \`git add\` on the ones you want reviewed, then rerun ${e}.`;
}
function He(t, e = 3) {
  let { perFileStats: u } = fvn(t, Number.POSITIVE_INFINITY),
    o = [...u.entries()]
      .map(([r, i]) => ({ path: r, lines: i.added + i.removed }))
      .filter((r) => r.lines > 0);
  if (o.length === 0) return "";
  return ` Largest files: ${o
    .sort((r, i) => i.lines - r.lines)
    .slice(0, e)
    .map((r) => `${r.path} (${r.lines.toLocaleString()} ${P(r.lines, "line")})`)
    .join(", ")}.`;
}
function eCo(t, e = 80) {
  return Ot(t.replace(/\s+/g, " ").trim(), e);
}
var Me = "bot_protected_tengu_snappy_globe",
  We = "tengu_tranquil_peach";
async function Ve(t) {
  if (t.startsWith("-") || t.includes(":") || /\s/.test(t)) return { outcome: "not_found" };
  let e = {
      ...Xye(),
      GIT_SSH_COMMAND: `${s.GIT_SSH_COMMAND || "ssh"} -o BatchMode=yes -o StrictHostKeyChecking=yes`,
      GIT_ALLOW_PROTOCOL: "https:http:ssh",
    },
    u = e.GIT_ALLOW_PROTOCOL.split(":").flatMap((S) => [
      "-c",
      `alias.remote-${S}=version`,
      "-c",
      `alias.remote-${S}.command=version`,
    ]),
    o = X(We, { safe: !0 }),
    d = await At(Wt(), [...zn, "ls-remote", "--get-url", "origin"], {
      preserveOutputOnError: !1,
      env: e,
    }),
    r = d.code === 0 ? d.stdout.replace(/\r?\n$/, "") : "";
  if (r === "origin") return { outcome: "not_found" };
  let i = /^https?:/i.test(r),
    _ = { ...e, ...d6(e, (S) => S === "GIT_CONFIG") },
    v = !1;
  if (o && r !== "" && !i)
    v =
      (
        await At(Wt(), [...zn, "config", "--get", "remote.origin.vcs"], {
          preserveOutputOnError: !1,
          env: _,
        })
      ).exitCode !== 1;
  let E = r.replace(/^https?::/, "").replace(/^(https?:\/\/[^/?#@:]*):[^/?#@]*@/i, "$1@"),
    I = i && /^[\x21-\x7e]+$/.test(E) && !E.includes("=") && ke(E);
  if (!(i ? I : r !== "" && !v) && o) return { outcome: "probe_failed" };
  let q = I ? $e(E, { saveCookies: "false" }) : ["-c", "http.saveCookies=false"],
    k = await At(
      Wt(),
      [
        ...zn,
        ...bjt,
        ...u,
        "-c",
        "credential.helper=",
        "-c",
        "core.askPass=",
        ...q,
        "ls-remote",
        xz,
        "--heads",
        "--exit-code",
        "--end-of-options",
        "origin",
        t,
      ],
      { timeout: 4000, preserveOutputOnError: !1, env: e },
    );
  if (k.code !== 0) return { outcome: k.code === 2 ? "not_found" : "probe_failed" };
  let R = k.stdout
    .split(`
`)
    .find((S) => S.split("\t")[1]?.trim() === `refs/heads/${t}`);
  if (R === void 0) return { outcome: "not_found" };
  let Q = [
      ...zn,
      ...bjt,
      ...u,
      ...X0n,
      "-c",
      "credential.helper=",
      "-c",
      "core.askPass=",
      ...q,
      "-c",
      "fetch.bundleURI=",
    ],
    ee = { timeout: 15000, preserveOutputOnError: !1, env: e };
  if (!o)
    return (
      await At(
        Wt(),
        [
          ...Q,
          "fetch",
          xz,
          "--no-tags",
          "--end-of-options",
          "origin",
          `refs/heads/${t}:refs/remotes/origin/${t}`,
        ],
        ee,
      )
    ).code === 0
      ? { outcome: "recovered", sha: void 0 }
      : { outcome: "fetch_failed" };
  let g = qe(R, "\t");
  if (!/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(g)) return { outcome: "probe_failed" };
  let ie = await At(
      Wt(),
      [
        ...zn,
        "config",
        "--get-regexp",
        "^(extensions\\.partialclone|remote\\..*\\.(promisor|partialclonefilter))$",
      ],
      { preserveOutputOnError: !1, env: _ },
    ),
    F;
  if (ie.exitCode === 0)
    F = ie.stdout
      .split(`
`)
      .some((S) => {
        if (S === "") return !1;
        let B = S.indexOf(" "),
          ae = B === -1 ? S : S.slice(0, B),
          de = B === -1 ? "" : S.slice(B + 1).trim();
        return ae.endsWith(".promisor") ? B === -1 || !/^(false|no|off|0*)$/i.test(de) : de !== "";
      });
  else F = ie.exitCode !== 1;
  let x = [
      ...Q,
      ...Rco.config,
      "-c",
      "remote.origin.followRemoteHEAD=never",
      ...(F ? OEd : []),
      "fetch",
      xz,
      ...(F ? [] : ["--no-filter"]),
      ...Rco.options,
      "--end-of-options",
      "origin",
      `refs/heads/${t}`,
    ],
    b = await At(Wt(), x, ee);
  if (b.exitCode === 129)
    b = await At(
      Wt(),
      x.map((S) => (S === "--no-write-fetch-head" ? "--dry-run" : S)),
      ee,
    );
  if (b.code !== 0) return { outcome: "fetch_failed" };
  return (
    await At(
      Wt(),
      [
        ...zn,
        "rev-list",
        "--max-count=1",
        "--no-walk",
        "--missing=allow-any",
        "--end-of-options",
        `${g}^{commit}`,
      ],
      { preserveOutputOnError: !1, env: es() },
    )
  ).code === 0
    ? { outcome: "recovered", sha: g }
    : { outcome: "fetch_failed" };
}
async function Ye(t) {
  let { stdout: e, code: u } = await At(
    Wt(),
    [
      ...zn,
      "for-each-ref",
      "--format=%(refname:short)",
      "--count=2000",
      "refs/heads",
      "refs/remotes/origin",
    ],
    { preserveOutputOnError: !1, env: es() },
  );
  if (u !== 0) return null;
  let o = new Map();
  for (let _ of e.split(`
`)) {
    let v = _.trim();
    if (!v || v === "origin" || v === "origin/HEAD") continue;
    let E = v.startsWith("origin/") ? v.slice(7) : v;
    if (v.startsWith("origin/") || !o.has(E)) o.set(E, v);
  }
  let d = t === "main" ? "master" : t === "master" ? "main" : null;
  if (d !== null) {
    let _ = o.get(d);
    if (_) return _;
  }
  let r = null,
    i = 3;
  for (let [_, v] of o) {
    if (Math.abs(_.length - t.length) >= i) continue;
    let E = HY(t, _, i - 1);
    if (E > 0 && E < i) (i = E), (r = v);
  }
  return r;
}
var je =
  "Couldn't check whether this review can run, so it stopped before uploading your code. Try again shortly; if this keeps happening, open a pull request for this branch and review the pull request instead.";
async function IEs({
  overageConfirmed: t,
  credentials: e,
  skipLowCreditsNote: u = !1,
  bundleFollows: o,
}) {
  let d = await Kwr(e);
  if (!d) {
    if (o && nGl())
      return { kind: "blocked", reason: "preflight_unavailable", message: je, actionUrl: null };
    return { kind: "proceed", billingNote: "", preflightUnavailable: !0 };
  }
  let r = d.billing_note ?? "",
    i = d.github_login ?? null;
  switch (d.action) {
    case "proceed":
      return { kind: "proceed", billingNote: r, githubLogin: i };
    case "blocked":
      return {
        kind: "blocked",
        reason: d.blocked?.reason ?? "server",
        message: d.blocked?.message ?? "Ultrareview is unavailable for your organization.",
        actionUrl: d.blocked?.action_url ?? null,
      };
    case "confirm": {
      if (t) return { kind: "proceed", billingNote: r, githubLogin: i };
      let _ = u ? null : await P_l(e);
      return {
        kind: "needs-confirm",
        body: `This review bills as usage credits (${A0e()}).${
          _
            ? `
${_.text}`
            : ""
        }`,
        lowCreditsNote: _?.text ?? null,
        creditsFallShort: _?.creditsFallShort ?? !1,
        billingNote: r,
        githubLogin: i,
      };
    }
  }
}
var ze = 3,
  tCo = "Ultrareview could not start the cloud session:",
  MEs = "Ultrareview cannot launch:",
  Ee = "env_011111111111111111111113";
async function DEs(t, e, u, o) {
  let d = o?.invocation ?? "/code-review ultra",
    r = o?.forShip,
    i = r?.asksOnly === !0,
    _ = (f) => ({ launched: !1, blocks: [{ type: "text", text: f }] }),
    v =
      r && t.mode === "pr"
        ? { eligible: !0 }
        : await Cgt({ allowBundle: !0, storageV5: e.storageV5, credentials: e.credentials });
  if (!v.eligible) {
    let f = v.errors;
    if (f.length > 0) {
      l("tengu_review_remote_precondition_failed", {
        reason: w("remote_agent_ineligible"),
        precondition_errors: Gl(f.map((z) => z.type)),
        cwd_is_home: V(),
      });
      let A = f
        .map((z) => {
          if (z.type === "not_in_git_repo") return Le(d);
          if (z.type === "no_git_remote")
            return `${d} needs a GitHub remote so it can clone this repository into the cloud. ${VEn} If a GitHub repo already exists, run \`git remote add origin REPO_URL && git push -u origin HEAD\`.`;
          return Wtt(z);
        })
        .join(`
`);
      if (t.mode === "branch" && t.noMergeBase)
        l("tengu_review_remote_precondition_recovery", {
          reason: w("no_merge_base"),
          method: w("empty_tree_bundle"),
          outcome: w("failed"),
        });
      return (
        m("ultrareview_launch", "remote_agent_ineligible"),
        _(`${MEs}
${A}`)
      );
    }
  }
  let E = await Jqt();
  if (E !== null) {
    if (t.mode === "branch" && t.noMergeBase)
      l("tengu_review_remote_precondition_recovery", {
        reason: w("no_merge_base"),
        method: w("empty_tree_bundle"),
        outcome: w("failed"),
      });
    return _(E);
  }
  let I = TRe(),
    j = (f, A, z) => {
      if (typeof f !== "number" || !Number.isFinite(f)) return A;
      let G = Math.floor(f);
      if (G <= 0) return A;
      return G > z ? A : G;
    },
    q = eGl(),
    k = {
      BUGHUNTER_DRY_RUN: "1",
      AUTOPATCH_ENABLE_ASIMOV: "1",
      ...(I?.code_quality !== !1 && { BUGHUNTER_CODE_QUALITY: "1" }),
      BUGHUNTER_FLEET_SIZE: String(j(I?.fleet_size, 5, 20)),
      BUGHUNTER_MAX_DURATION: String(j(I?.max_duration_minutes, 10, 25)),
      BUGHUNTER_AGENT_TIMEOUT: String(j(I?.agent_timeout_seconds, 600, 1800)),
      BUGHUNTER_TOTAL_WALLCLOCK: String(j(I?.total_wallclock_minutes, 22, 27)),
      BUGHUNTER_RESULT_RELAY_MAX_SEC: String(($_t() - ze) * 60),
      ...(q && { BUGHUNTER_MODEL: q }),
      ...(process.env.BUGHUNTER_DEV_BUNDLE_B64 && {
        BUGHUNTER_DEV_BUNDLE_B64: process.env.BUGHUNTER_DEV_BUNDLE_B64,
      }),
    },
    R,
    Q,
    ee,
    g = "",
    ie = [],
    F,
    x,
    b,
    se,
    S,
    B,
    ae = s.CLAUDE_CODE_ULTRAREVIEW_REVIEW_MD_FILE;
  if (
    ae &&
    !(
      t.mode === "pr" &&
      s.CLAUDE_CODE_ULTRAREVIEW_PR_AS_MERGED &&
      !o?.postReviewToPR &&
      !o?.applyFixesOnComplete &&
      !r
    )
  )
    return (
      m("ultrareview_launch", "review_md_not_allowed"),
      _(
        "A draft REVIEW.md can be sent only with a pull request that is reviewed as it was merged, with no findings posted or applied, so nothing was launched. CLAUDE_CODE_ULTRAREVIEW_REVIEW_MD_FILE asked for a draft. Unset that variable to review without a REVIEW.md.",
      )
    );
  if (t.mode === "pr") {
    let f = (r && r.repository) ?? (await QT()),
      A = f && TZ(f) ? null : f;
    if (!A)
      return (
        l("tengu_review_remote_precondition_failed", {
          reason: w("no_github_remote_post_confirm"),
          cwd_is_home: V(),
        }),
        m("ultrareview_launch", "no_github_remote"),
        null
      );
    let z = s.CLAUDE_CODE_ULTRAREVIEW_PR_AS_MERGED;
    if (z && !fFr())
      return (
        m("ultrareview_launch", "as_merged_unavailable"),
        _(
          "Reviewing a pull request as it was merged is currently unavailable, so nothing was launched. CLAUDE_CODE_ULTRAREVIEW_PR_AS_MERGED asked for it: without it, the pull request is reviewed as it stands.",
        )
      );
    if (ae && yz())
      return (
        m("ultrareview_launch", "review_md_in_session"),
        _(
          "This shell looks like part of a Claude Code session, and only a person may send a draft REVIEW.md, so nothing was launched. CLAUDE_CODE_ULTRAREVIEW_REVIEW_MD_FILE asked for a draft. To send one, a person should run claude ultrareview eval --review-md <file> in a new terminal window, outside Claude Code and any tmux or screen that it started.",
        )
      );
    let G = !ae ? null : xe(ae) ? await Vwr(ae) : "not_absolute";
    if (G !== null && (typeof G === "string" || !("text" in G))) {
      let [he, M] =
        typeof G === "string"
          ? [
              G,
              {
                not_absolute: "the path isn't absolute",
                not_text: "it isn't UTF-8 text",
                blank: "it is blank",
              }[G],
            ]
          : "refused" in G
            ? ["refused", `it ${G.refused}`]
            : [
                "not_real_path",
                "the path isn't the file's real path (it goes through a symbolic link, or is spelled another way)",
              ];
      return (
        m("ultrareview_launch", `review_md_${he}`),
        _(
          `The draft REVIEW.md that CLAUDE_CODE_ULTRAREVIEW_REVIEW_MD_FILE names can't be sent, so nothing was launched: ${M}. Fix the file or the path, or unset the variable to review without a REVIEW.md.`,
        )
      );
    }
    let ue = `ultrareview: ${A.owner}/${A.name}#${t.prNumber}`;
    (R = await H8({
      initialMessage: null,
      source: "ultrareview",
      description: ue,
      title: ue,
      signal: e.abortController.signal,
      storageV5: e.storageV5,
      credentials: e.credentials,
      branchName: `refs/pull/${t.prNumber}/head`,
      ...(r && { sourceUrl: `https://${A.host}/${A.owner}/${A.name}` }),
      environmentId: Ee,
      tags: ["ultrareview"],
      environmentVariables: {
        BUGHUNTER_PR_NUMBER: t.prNumber,
        BUGHUNTER_REPOSITORY: `${A.owner}/${A.name}`,
        ...(z && { BUGHUNTER_PR_AS_MERGED: "1" }),
        ...(r && { BUGHUNTER_SHIP_SESSION: i ? "ask" : (r.session ?? "") }),
        ...(G && { BUGHUNTER_REVIEW_MD: G.text }),
        ...k,
      },
      onCreateFail: (he, M, K) => {
        (F = he),
          (x = p(M)),
          (b = K?.status),
          (se = me(K?.serverType)),
          (S = me(K?.serverReason)),
          (B = { kind: M, reason: K?.serverReason, status: K?.status, message: he });
      },
    })),
      (Q = `/ultrareview ${t.prNumber}`),
      (ee = `${A.owner}/${A.name}#${t.prNumber}`);
  } else {
    let { headBranch: f, baseBranch: A, mergeBaseSha: z, diffStat: G, noMergeBase: ue } = t;
    g = G;
    let he, M;
    if (
      ((R = await H8({
        initialMessage: null,
        source: "ultrareview",
        description: `ultrareview: ${f}`,
        signal: e.abortController.signal,
        storageV5: e.storageV5,
        credentials: e.credentials,
        useBundle: !0,
        bundleBaseRef: z,
        bundleForceScope: ue ? "squashed" : void 0,
        environmentId: Ee,
        tags: ["ultrareview"],
        environmentVariables: { BUGHUNTER_BASE_BRANCH: z, ...k },
        onBundleFail: (K, Z) => {
          (he = K), (M = p(Z));
        },
        onBundleNotice: (K) => {
          ie.push(K);
        },
        onCreateFail: (K, Z, n) => {
          (F = K), (x = p(Z)), (b = n?.status), (se = me(n?.serverType)), (S = me(n?.serverReason));
        },
      })),
      !R)
    ) {
      l("tengu_review_remote_teleport_failed", {
        mode: w("branch"),
        reason: x,
        bundle_fail_kind: M,
        status_code: b,
        server_type: se,
        server_reason: S,
      });
      let K = e.abortController.signal.aborted;
      if (ue && !K)
        l("tengu_review_remote_precondition_recovery", {
          reason: w("no_merge_base"),
          method: w("empty_tree_bundle"),
          outcome: w("failed"),
        });
      if (!K) m("ultrareview_launch", "teleport_failed");
      return _(
        he ?? (F ? `${tCo} ${F}` : `Repo is too large. Push a PR and use \`${d} <PR#>\` instead.`),
      );
    }
    (Q = "/ultrareview"),
      (ee =
        ue === "unrelated_history"
          ? `${f} (all files \u2014 no common history with ${A})`
          : ue === "base_ref_missing"
            ? `${f} (all files)`
            : ue === "first_commit"
              ? `${f} (every file in the first commit)`
              : f === A
                ? f
                : `${f} \u2192 ${A}`);
  }
  if (!R) {
    l(i ? "tengu_review_remote_ship_ask" : "tengu_review_remote_teleport_failed", {
      mode: w("pr"),
      reason: x,
      status_code: b,
      server_type: se,
      server_reason: S,
    });
    let f = B?.reason;
    if (i) {
      let A = B?.status ?? 0;
      if (
        !(B?.kind === "create_request_failed" && A >= 400 && A < 500) &&
        !e.abortController.signal.aborted
      )
        m("ultrareview_launch", "ship_ask_failed");
    } else if (
      (r &&
        (f === "ultrareview_ship_code_review_covers" ||
          f === "ultrareview_ship_code_review_on_request" ||
          f === "ultrareview_ship_code_review_ask_once" ||
          f === "ultrareview_ship_code_review_stopped" ||
          f === "ultrareview_ship_already_reviewed" ||
          f === "ultrareview_ship_order_under_way" ||
          f === "ultrareview_ship_order_spent" ||
          f === "ultrareview_ship_order_withdrawn" ||
          f === "ultrareview_ship_not_pr_author" ||
          f === "ultrareview_ship_cannot_post")) ||
      f === "ultrareview_off_for_organization"
    )
      a("ultrareview_launch", f);
    else if (!e.abortController.signal.aborted) m("ultrareview_launch", "teleport_failed");
    if (F)
      return { launched: !1, blocks: [{ type: "text", text: `${tCo} ${F}` }], createFailure: B };
    return null;
  }
  if (i)
    return (
      l("tengu_review_remote_ship_ask", { mode: w("pr"), reason: w("started_a_session") }),
      m("ultrareview_launch", "ship_ask_started_a_session"),
      {
        launched: !0,
        blocks: [],
        sessionId: R.id,
        sessionUrl: G6e(R.id),
        taskId: void 0,
        title: R.title,
      }
    );
  let de;
  if (!o?.skipTaskRegistration)
    de = TMt({
      remoteTaskType: "ultrareview",
      session: R,
      command: Q,
      context: e,
      isRemoteReview: !0,
      applyFixesOnComplete: o?.applyFixesOnComplete,
      reviewInstructions: t.mode === "branch" ? t.instructions : void 0,
      postReviewTo:
        o?.postReviewToPR && t.mode === "pr" && !o?.signal?.aborted
          ? { repo: t.repo, prNumber: t.prNumber }
          : void 0,
    }).taskId;
  if (
    (l("tengu_review_remote_launched", {
      mode: p(t.mode),
      had_arg: t.hadArg,
      post_armed: o?.postReviewToPR === !0 && t.mode === "pr" && !o?.signal?.aborted,
      had_instructions: t.mode === "branch" && !!t.instructions,
      diff_files: t.diffFiles,
      diff_lines: t.diffLines,
    }),
    t.mode === "branch" && t.noMergeBase)
  )
    if (
      (l("tengu_review_remote_precondition_recovery", {
        reason: w("no_merge_base"),
        method: w("empty_tree_bundle"),
        outcome: w("succeeded"),
      }),
      t.noMergeBase === "first_commit")
    )
      c("ultrareview_launch");
    else a("ultrareview_launch", "no_merge_base_empty_tree_fallback");
  else c("ultrareview_launch");
  O_l(e.storageV5);
  let le = G6e(R.id),
    ce = u.trim()
      ? `${u.trim()}
`
      : "",
    pe = g
      ? `
Scope: ${g}`
      : "",
    T =
      t.mode === "branch" && t.instructions
        ? o?.skipTaskRegistration
          ? `
Your text was read as a note, not a base branch \u2014 the standard review runs on the diff above.`
          : `
Your text was read as a note, not a base branch \u2014 the standard review runs on the diff above, and the findings will be related to your note when they arrive.`
        : "";
  return {
    launched: !0,
    sessionId: R.id,
    sessionUrl: le,
    taskId: de,
    title: R.title,
    blocks: [
      {
        type: "text",
        text: `${ce}Ultrareview launched for ${ee} (${sse()}, runs in the cloud).${o?.findingsArriveInSession ? " The findings arrive here when it finishes." : ""}${
          o?.postReviewToPR && t.mode === "pr"
            ? `
When it finishes, the findings will be posted to the PR as a comment from your GitHub account. (Keep this session open: the consent lives only here, so if it ends before the review finishes, nothing will be posted \u2014 even on resume.)`
            : ""
        }${pe}${T}${ie
          .map(
            (f) => `
${f}`,
          )
          .join("")}`,
      },
    ],
  };
}
function nCo(t, e) {
  return `The output above is already visible to the user. Briefly acknowledge it without repeating the target or billing note. Findings will arrive via task-notification.${t ? " The user passed --fix: when the findings arrive, apply them to the local working tree." : ""}${e ? ` The user's argument was interpreted as a review note, not a base branch: "${ne(e, Pxr)}". The cloud review runs its standard pass over the branch diff and does not see the note; when the findings arrive, prioritize and relate them to the user's request.` : ""}`;
}
var Ke = /^[a-z][a-z0-9_]{0,63}$/,
  Xe = "tengu_joyful_whisper";
async function LEs() {
  let t = J6e();
  if (t?.reason !== "restricted_session" && t?.reason !== "eval_confined") return null;
  if ((await ys().catch(() => {}), !X(Xe, { safe: !0 })))
    return (a("ultrareview_launch", "create_refusal_switched_off"), null);
  return (
    l("tengu_review_remote_teleport_failed", { reason: p(t.reason) }),
    m("ultrareview_launch", "teleport_failed"),
    `${tCo} ${t.message}`
  );
}
async function oCo(t, e) {
  if (!Q5()) {
    let k = oGl(),
      R = k === "entitlement" ? nGo() : null;
    return (
      l("tengu_review_remote_gate_blocked", {
        reason: me(k) ?? w("unknown"),
        entitlement_blocker: me(R),
      }),
      {
        status: "error",
        message: "Ultrareview is currently unavailable.",
        ...(k !== null && { gate_blocker: k }),
        ...(R !== null && { entitlement_blocker: R }),
      }
    );
  }
  await Jp();
  let u = dh("allow_remote_sessions", "Cloud sessions", "are");
  if (u) return (AN("allow_remote_sessions", "slash_command"), { status: "error", message: u });
  let o = await Jqt(0);
  if (o !== null) return { status: "error", message: o };
  let d = await LEs();
  if (d !== null) return { status: "error", message: d };
  if (e.trustSettledByCaller !== !0 && wE() && (await zvn()))
    return (
      m("cli_ultrareview_workspace_trust", "trust_withdrawn_by_host"),
      {
        status: "error",
        message:
          "Ultrareview did not start: this folder isn't trusted here, and git can run programs it names. If you trust it, in VS Code choose Review trust in the panel or reload the window, then start a new session. With another host, start Claude Code without CLAUDE_CODE_IGNORE_PERSISTED_TRUST or --ignore-persisted-trust.",
      }
    );
  let r = await OEs(t, e.invocation, {
    suppressSucceededRecoveryEvent: !e.confirm,
    suppressOfferedRecoveryEvent: e.confirm && !e.singlePass,
    confirmsBeforeLaunch: e.confirmsBeforeLaunch === !0,
    personRanTheCommand: e.personRanTheCommand === !0,
  });
  if (!r.ok) return { status: "error", message: r.error, reason: r.reason };
  let i = await IEs({
    overageConfirmed: e.overageConfirmed,
    credentials: e.context.credentials,
    skipLowCreditsNote: e.confirm && !e.singlePass,
    bundleFollows: r.scope.mode === "branch",
  });
  if (i.kind === "blocked")
    return (
      l("tengu_review_overage_blocked", { reason: SP(i.reason) }),
      {
        status: "blocked",
        message: i.message,
        actionUrl: i.actionUrl,
        ...(Ke.test(i.reason) && { reason: i.reason }),
      }
    );
  let _ = () => {
    let k =
        r.scope.mode === "pr"
          ? `Reviewing PR ${r.scope.repo}#${r.scope.prNumber}.`
          : r.scope.noMergeBase
            ? "Reviewing all files on the current branch."
            : `Reviewing current branch against ${r.scope.baseBranch}.`,
      R =
        r.scope.mode === "branch" && r.scope.instructions
          ? ` Note for findings (not a base branch): "${eCo(r.scope.instructions)}"`
          : "";
    return `
${k}${R}`;
  };
  if (
    i.kind === "proceed" &&
    i.preflightUnavailable &&
    e.withholdOverageConsent &&
    !e.overageConfirmed
  )
    return {
      status: "needs-confirm",
      body: `Couldn't verify your review quota right now, so this review may bill as usage credits (${A0e()}).${_()}`,
      billingNote: "",
    };
  if (i.kind === "needs-confirm") {
    if (e.withholdOverageConsent)
      return { status: "needs-confirm", body: `${i.body}${_()}`, billingNote: i.billingNote };
    if ((l("tengu_review_overage_dialog_shown", {}), !e.confirm))
      return { status: "needs-confirm", body: `${i.body}${_()}`, billingNote: i.billingNote };
    e.markOverageConfirmed();
  }
  if (e.confirm && r.scope.mode === "branch" && r.scope.noMergeBase)
    l("tengu_review_remote_precondition_recovery", {
      reason: w("no_merge_base"),
      method: w("empty_tree_bundle"),
      outcome: w("accepted"),
    });
  if (!e.confirm) {
    let k =
        r.scope.mode === "pr"
          ? `Reviewing PR ${r.scope.repo}#${r.scope.prNumber}`
          : r.scope.noMergeBase === "unrelated_history"
            ? `Reviewing all files (no common history with ${r.scope.baseBranch})
Scope: ${r.scope.diffStat}`
            : r.scope.noMergeBase === "base_ref_missing"
              ? `Reviewing all files (no ${r.scope.baseBranch} branch to compare against)
Scope: ${r.scope.diffStat}`
              : r.scope.noMergeBase === "first_commit"
                ? `Reviewing every file in the first commit (there is nothing earlier to compare with)
Scope: ${r.scope.diffStat}`
                : `Reviewing current branch against ${r.scope.baseBranch}
Scope: ${r.scope.diffStat}`,
      R =
        r.scope.mode === "branch" && r.scope.instructions
          ? `
Note for findings (not a base branch): "${eCo(r.scope.instructions)}"`
          : "";
    return {
      status: "needs-confirm",
      body: `${k}${R}
${sse()} \xB7 Est. cost ${A0e()} USD`,
      billingNote: i.billingNote,
    };
  }
  let v = e.postReview === !0 && !Gvn(),
    E = e.postReview === !0 && !v && r.scope.mode === "pr" && Gr(r.scope.host),
    I = await DEs(r.scope, e.context, i.billingNote, {
      skipTaskRegistration: e.skipTaskRegistration,
      invocation: e.invocation,
      applyFixesOnComplete: e.applyFixes,
      postReviewToPR: E,
    });
  if (!I?.launched)
    return {
      status: "error",
      message:
        I?.blocks
          .map((k) => (k.type === "text" ? k.text : ""))
          .join("")
          .trim() || "Failed to launch cloud review session.",
    };
  let j = e.postReview === !0 && !E,
    q = I.blocks
      .map((k) => (k.type === "text" ? k.text : ""))
      .join("")
      .trim();
  return {
    status: "launched",
    sessionId: I.sessionId,
    sessionUrl: I.sessionUrl,
    taskId: I.taskId,
    title: I.title,
    message: v ? `${q}${PEs}` : j ? `${q}${xEs}` : q,
    billingNote: i.billingNote,
    postReviewTo:
      E && r.scope.mode === "pr" ? { repo: r.scope.repo, prNumber: r.scope.prNumber } : void 0,
    postIgnored: j || void 0,
    lowCreditsNote: (e.singlePass && i.kind === "needs-confirm" && i.lowCreditsNote) || void 0,
  };
}
async function Se() {
  let t = await QT();
  return !!t && !TZ(t);
}
function Le(t, e = !1) {
  let u = e
      ? `run "git init" and commit a starting point. ${t} then reviews the changes you make on top of that commit.`
      : `run "git init" and commit your work. ${t} then reviews that first commit whole if it is small enough, and after that the changes you make on top of it.`,
    o = rl()
      ? "Open a folder that is a git repository with at least one commit, then try again."
      : `If your project already uses git, cd into its folder and rerun ${t}. If it doesn't yet, ${u}`;
  return `${t} reviews the changes a git branch makes on top of an earlier commit, but ${fe()} is not inside a git repository. ${o}`;
}
async function Te(t) {
  let e = await Sae(t),
    u = e === null ? null : await WH((await i1(e)) ?? e);
  return u !== null && (await tes(u)) && (await Ze(u)) ? u : null;
}
async function Ze(t) {
  return !(
    await Promise.all(
      [GKe.objects, GKe.refs].map((u) =>
        re()
          .lstat(ye(t, u))
          .then(
            (o) => o.isDirectory() || o.isSymbolicLink(),
            () => !1,
          ),
      ),
    )
  ).includes(!1);
}
function Je(t, e, u) {
  let o = `"${Xne(Ms(e))}"`,
    d = `"${Xne(Ms(fe()))}"`,
    r = `\`${t}\` didn't start. Nothing was uploaded, and no review was used or charged. Claude Code is running in ${o}`,
    i = `To review the second folder, open a pull request from its branch and run \`${t} <PR#>\`, or ${rl() ? "open that folder, then try again" : "start Claude Code there"}.`;
  return u
    ? `${r}, but its shell has moved to ${d}, which is in a different git repository. A review now would measure your changes in the first folder and upload the second, so it could fail or cover the wrong code. To review the first folder, ask Claude to cd back to it and run \`${t}\` again. ${i}`
    : `${r}, which isn't inside a git repository, but its shell has moved to ${d}, which is. \`${t}\` measures your changes from the folder Claude Code is running in, and that folder has no repository to measure. ${i}`;
}
function V() {
  try {
    let t = Fe();
    if (!t) return !1;
    return iA(cn(ye(fe())), cn(ye(t)));
  } catch {
    return !1;
  }
}
function Ce(t) {
  return /^[A-Za-z0-9_./-]+$/.test(t);
}
export { xEs, PEs, ZAo, OEs, eCo, IEs, tCo, MEs, DEs, nCo, LEs, oCo };
