// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { OJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { OAn, lYe, mK, TN } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { zn } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { HH, Vss } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { aTe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Ec, Isi, kXo, yEd, _s, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { uri, fri, oHa, rHa, xdt, eC } from "/$bunfs/root/chunk-tgngjq0q.js";
import { gdt } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { oR } from "/$bunfs/root/chunk-831b47zw.js";
import { lk, vl } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { aZ } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { SK } from "/$bunfs/root/chunk-jmttc0gz.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { dSt } from "/$bunfs/root/chunk-k5rps2cy.js";
import { rB, SRe } from "/$bunfs/root/chunk-7s42x0a7.js";
import { hxe } from "/$bunfs/root/chunk-p2nm2wdf.js";
import { tqt } from "/$bunfs/root/chunk-3p323a2d.js";
import { KAs, VAs } from "/$bunfs/root/chunk-hr4ce96a.js";
import { PMi } from "/$bunfs/root/chunk-s0j8tqcs.js";
import { hrt } from "/$bunfs/root/chunk-zp6z0yzh.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { constants as z } from "fs";
import {
  access as q,
  appendFile as x,
  lstat as M,
  mkdir as J,
  mkdtemp as Q,
  readdir as V,
  rm as Z,
  writeFile as G,
} from "fs/promises";
import { tmpdir as ee } from "os";
import { basename as oe, join as O, resolve as te } from "path";
import { isAbsolute as B, join as A, relative as N, resolve as D } from "path";
function F(o) {
  let i = SK([o]),
    e = eC(),
    w = gdt();
  return C(
    SK([
      ...lk(),
      ...(e === null ? [] : [D(e), ...uri.map((f) => A(D(e), f))]),
      ...(w === null ? [] : [w]),
    ]).flatMap((f) =>
      i.flatMap((E) => {
        if (Bs(f, E, !0)) return [""];
        return Bs(E, f, !1) ? [`${N(E, f)}/`] : [];
      }),
    ),
  );
}
function k(o) {
  let i = eC(),
    e = i === null ? void 0 : D(i),
    w = aZ(),
    f = e === void 0 ? [] : C([xdt(e), ...rHa(e)]),
    E = [
      ...f.map((l) => ({ dir: e ?? "", profile: l })),
      ...(w === void 0 || (w.dir === e && f.includes(w.profile)) ? [] : [w]),
    ],
    p = e === void 0 ? [] : fri.map((l) => A(e, l));
  for (let { dir: l, profile: g } of E) {
    let { credentialsPath: I, identityTokenPath: r } = oHa(l, g);
    p.push(A(l, "configs", `${g}.json`));
    for (let _ of [I, r]) if (_) p.push(...(B(_) ? [D(_)] : [D(l, _), D(_)]));
  }
  for (let l of [
    s.ANTHROPIC_IDENTITY_TOKEN_FILE,
    s.CLAUDE_SESSION_INGRESS_TOKEN_FILE,
    s.AWS_WEB_IDENTITY_TOKEN_FILE,
    s.CLAUDE_CODE_HOST_CREDS_FILE,
    s.GOOGLE_APPLICATION_CREDENTIALS,
    s.google_application_credentials,
    s.AWS_SHARED_CREDENTIALS_FILE,
    s.AWS_CONFIG_FILE,
    s.CLAUDE_CODE_CLIENT_KEY,
    process.env.CLAUDE_SESSION_INGRESS_TOKEN_FILE,
    process.env.AWS_WEB_IDENTITY_TOKEN_FILE,
    process.env.AWS_SHARED_CREDENTIALS_FILE,
    process.env.AWS_CONFIG_FILE,
    process.env.GOOGLE_APPLICATION_CREDENTIALS,
    process.env.google_application_credentials,
  ])
    if (l) p.push(D(l));
  let h = SK([o]);
  return C(SK(C(p)).flatMap((l) => h.flatMap((g) => (Bs(g, l, !1) ? [N(g, l)] : []))));
}
var ie = "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391",
  ne = "4b825dc642cb6eb9a060e54bf8d69288fbee4904",
  re = 1e4,
  se = 256,
  fe = 32,
  ae = new RegExp(`^(?:[^/]*/){${fe + 1}}`),
  le = [...kXo, "head", ...Isi.map((o) => o.toLowerCase())],
  W = "[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}",
  ce = new RegExp(`^((?:[^]*\\/)?)projects\\/[^/]+\\/${W}\\.jsonl$`),
  de = new RegExp(`^${W}\\.jsonl$`),
  v = 256,
  j = ["EMFILE", "ENFILE", "ENOMEM"],
  me = /[^\x20-\x7e]|["\\]/,
  pe = 20000000,
  ue = 1e8,
  H = [".gitignore", ".gitattributes"],
  U = ["node_modules", "site-packages", "__pycache__"],
  _e = ["/.*", ...H.map((o) => `!/${o}`), ".*/", ...U.map((o) => `${o}/`), ""].join(`
`);
function Ee(o) {
  let i = o.split("/").slice(0, -1);
  return (o.startsWith(".") && !H.includes(o)) || i.some((e) => e.startsWith(".") || U.includes(e));
}
var ge = `[core]
	repositoryformatversion = 0
	bare = false
	excludesFile = ${hrt}
	attributesFile = ${hrt}
`,
  we = {
    GIT_AUTHOR_NAME: "Claude Code",
    GIT_AUTHOR_EMAIL: "noreply@anthropic.com",
    GIT_COMMITTER_NAME: "Claude Code",
    GIT_COMMITTER_EMAIL: "noreply@anthropic.com",
  };
function K() {
  if (!Tn() || s.CLAUDE_CODE_REPO_CHECKOUTS) return !1;
  if (!HH() && !Vss()) return !1;
  return X("tengu_misty_waterfall", { safe: !1 }) && !Me.isSandboxingEnabled();
}
function Pyr(o) {
  if (tqt()) return { listed: null, noDiffReason: "no-repository" };
  let i = SRe();
  if (_s(i) !== null)
    return {
      listed: null,
      noDiffReason: dSt() && Me.isSandboxingEnabled() ? "repository-refused" : "diff-failed",
    };
  try {
    return K() ? { listed: i } : { listed: null, noDiffReason: "no-repository" };
  } catch {
    if (
      (t(
        "workspace diff (launch folder not in a git repository): reading the settings that switch this listing on threw an error, so no listing was made",
        { level: "warn" },
      ),
      o !== void 0 && oR.of(o).claim("workspace_diff_no_repository:failed"))
    )
      m("workspace_diff_no_repository", "failed");
    return { listed: null, noDiffReason: "diff-failed" };
  }
}
async function cpl(o, i, e, w) {
  let f,
    E = !1,
    p = { diff: null, noDiffReason: "diff-failed" };
  try {
    if (!K()) return null;
    f = await Q(O(ee(), "ccdiff-empty-"));
    for (let I of ["objects", O("refs", "heads"), "info"]) await J(O(f, I), { recursive: !0 });
    let l = VAs(f, f, e);
    for (let [I, r] of [
      [
        "HEAD",
        `ref: refs/heads/main
`,
      ],
      ["config", ge],
      [O("info", "exclude"), _e],
    ])
      await G(O(f, I), r, { flag: "wx" });
    if (!(await KAs(e, l, void 0))) {
      if (
        (t(
          "workspace diff (launch folder not in a git repository): files not listed: this needs git 2.32 or later, and git here is older or its version could not be read",
          { level: "warn" },
        ),
        oR.of(o).claim("workspace_diff_no_repository:old_or_unknown_git"))
      )
        m("workspace_diff_no_repository", "old_or_unknown_git");
      return null;
    }
    let g = await Te(l, e, f);
    if (g === null) return null;
    (E = g.launchDirLeftOut), await Se(l, e, f, g.files, i), (p = await w(l));
  } catch {
    t(
      "workspace diff (launch folder not in a git repository): a step failed; its error is not logged because it can contain file names",
      { level: "warn" },
    );
  } finally {
    if (f !== void 0) {
      let l = Ec().gitDirByCwd,
        g = te(e);
      if (l.get(g) === null) l.delete(g);
      await Z(f, { recursive: !0, force: !0 }).catch(() => {
        return;
      });
    }
  }
  let h = p.diff === null ? "failed" : E ? "launch_directory_left_out" : "ok";
  if (oR.of(o).claim(`workspace_diff_no_repository:${h}`))
    if (h === "ok") c("workspace_diff_no_repository");
    else if (h === "failed") m("workspace_diff_no_repository", h);
    else a("workspace_diff_no_repository", h);
  return p;
}
async function Te(o, i, e) {
  let f = (await R(o, i, ["ls-files", "-z", "--others", "--exclude-standard"]))
      .split("\x00")
      .filter((r) => r !== "" && !ae.test(r) && !Ee(r)),
    E = f.filter((r) => !r.endsWith("/"));
  if (f.some((r) => /^[^/]+\/$/.test(r)) || E.length > re) return null;
  let p = new Set(),
    h = new Set([""]),
    l = performance.now();
  for (let r of E) {
    let _ = r.lastIndexOf("/");
    if (Isi.includes(r.slice(_ + 1))) p.add(r.slice(0, _ + 1));
    let y = ce.exec(r)?.[1];
    if (y !== void 0) p.add(y);
    for (let n = r.lastIndexOf("/"); n > 0; n = r.lastIndexOf("/", n - 1)) {
      let d = r.slice(0, n + 1);
      if (h.has(d)) break;
      h.add(d);
    }
    if (performance.now() - l >= 10) await ei(), (l = performance.now());
  }
  let g = new Set(E);
  for (let r of aTe(Array.from(h), se))
    await Promise.all(
      r.map(async (_) => {
        if (await yEd(O(i, _))) {
          p.add(_);
          return;
        }
        let y = O(i, _, "projects"),
          n,
          d = [];
        if (g.has(`${_}projects`)) {
          if (
            ((n = await M(y).then(
              (u) =>
                u.isFile()
                  ? void 0
                  : u.isSymbolicLink()
                    ? "an entry named projects is a link, which is not followed"
                    : "an entry named projects that git listed as a file is now neither a file nor a link",
              (u) => {
                if (dn(u)) return;
                let S = b(u) ?? "no error code";
                if (j.includes(S)) throw u;
                return `an entry named projects that git listed could not be looked at (${S})`;
              },
            )),
            n === void 0)
          )
            return;
        } else {
          let u = await P(y);
          if (typeof u === "string") n = `a folder named projects could not be read (${u})`;
          else if (u.some((S) => S.isSymbolicLink()))
            n = "a folder named projects holds a link, which is not followed";
          else if (((d = u.filter((S) => !S.isFile())), d.length > v))
            n = `a folder named projects holds more than ${v} entries besides its files`;
        }
        let T = !1;
        for (let u of n === void 0 ? d : []) {
          let S = await P(O(y, u.name));
          if (typeof S === "string") {
            n = `a folder inside a folder named projects could not be read (${S})`;
            break;
          }
          if (S.some((L) => de.test(L.name))) {
            T = !0;
            break;
          }
        }
        if (n !== void 0)
          t(
            `workspace diff (launch folder not in a git repository): ${n}, so the folder that holds projects is left out of the listing in case it is a copy of a Claude Code config folder`,
            { level: "warn" },
          );
        if (n !== void 0 || T) p.add(_);
      }),
    );
  for (let r of F(i)) p.add(r);
  if (p.size === 0) return { files: E, launchDirLeftOut: !1 };
  await x(O(e, "info", "exclude"), Array.from(p, Y).join(""));
  let I = p.has("");
  return {
    launchDirLeftOut: I,
    files: I
      ? []
      : E.filter(
          (r) =>
            !Array.from(r.matchAll(/\//g), (_) => r.slice(0, _.index + 1)).some((_) => p.has(_)),
        ),
  };
}
async function Se(o, i, e, w, f) {
  let E = (
    await R({ ...o, env: { ...o.env, ...we } }, i, ["commit-tree", ne, "-m", "empty"])
  ).trim();
  await G(
    O(e, "refs", "heads", "main"),
    `${E}
`,
    { flag: "wx" },
  );
  let p = OJe(),
    h = await Promise.all(
      w.map(async (n) => {
        let d = O(i, n),
          T = await M(d).catch(() => null);
        if (T !== null && Math.max(T.mtimeMs, T.ctimeMs) < p) return "untouched";
        if (!T?.isFile() || T.nlink !== 1 || T.size > pe) return null;
        return q(d, z.R_OK).then(
          () => T.size,
          () => null,
        );
      }),
    );
  await x(
    O(e, "info", "exclude"),
    w
      .filter((n, d) => h[d] === "untouched" && me.test(n))
      .map(Y)
      .join(""),
  );
  let l = ue,
    g = [],
    I = PMi(i),
    r = k(i),
    _ = (n) => {
      if (r.length === 0) return !1;
      let d = n.lastIndexOf("/") + 1,
        T = lYe(n.slice(d));
      return r.some((u) => {
        if (u.slice(0, u.lastIndexOf("/") + 1) !== n.slice(0, d)) return !1;
        let S = u.slice(d).toLowerCase();
        return (
          n === u ||
          T.some((L) => L === S || L === `.${S}`) ||
          (n.startsWith(`${u}.`) && n.endsWith(".tmp"))
        );
      });
    },
    y = performance.now();
  for (let [n, d] of w.entries()) {
    let T = h[n];
    if (typeof T !== "number" || T > l) continue;
    if (performance.now() - y >= 10) await ei(), (y = performance.now());
    let u = O(i, d);
    if (
      !lYe(oe(d)).some((S) => le.includes(S)) &&
      !TN(d) &&
      !mK(d) &&
      !OAn(d) &&
      !I(d) &&
      !_(d) &&
      hxe(u, f).allowed &&
      vl(u, f, "read", "ask") === null
    )
      (l -= T), g.push(d);
  }
  if (g.length > 0)
    await R(
      o,
      i,
      ["update-index", "-z", "--index-info"],
      g.map((n) => `100644 ${ie} 0	${n}\x00`).join(""),
    );
}
async function R(o, i, e, w) {
  let {
    code: f,
    stdout: E,
    timedOut: p,
  } = await At(Wt(), [...zn, ...e], {
    ...o,
    cwd: i,
    ...(w === void 0 ? { stdin: "ignore" } : { input: w }),
    timeout: rB,
    preserveOutputOnError: !1,
    maxBuffer: 50000000,
  });
  if (f === 0) return E;
  throw (
    t(
      `workspace diff (launch folder not in a git repository): git ${e[0]} ${p ? `timed out after ${rB} ms` : `exited with code ${f}`}`,
      { level: "warn" },
    ),
    Error("a git step failed")
  );
}
function Y(o) {
  if (
    o.includes(`
`)
  )
    return "";
  return `/${
    o
      .replace(/[\\*?[]/g, "\\$&")
      .replace(/ +$/, (e) => e.replaceAll(" ", "\\ "))
      .replaceAll("\r", "[\r]") || "*"
  }
`;
}
function P(o) {
  return V(o, { withFileTypes: !0 }).catch((i) => {
    if (dn(i)) return [];
    let e = b(i) ?? "no error code";
    if (j.includes(e)) throw i;
    return e;
  });
}
export { Pyr, cpl };
