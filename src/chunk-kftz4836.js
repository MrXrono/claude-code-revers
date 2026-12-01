// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, KD, b1, Dut, zCt, wnr, XW, jGt } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { G4, Sg, mT, xPa, ROe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { vg } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, Xi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { El } from "/$bunfs/root/chunk-16659z4r.js";
import { Ec, Qrn, Gue, kco } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { th } from "/$bunfs/root/chunk-fec5znh0.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { u6 } from "/$bunfs/root/chunk-n2z8bn4h.js";
import { E$a, XR } from "/$bunfs/root/chunk-fzmgw72k.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { qR, vd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Zs, USd } from "/$bunfs/root/chunk-1qref4py.js";
import { mXo } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { vNo } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { BI, Gg, $bt, RZt, Qno, O8e, DNe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { ZNe } from "/$bunfs/root/chunk-88t0xg7c.js";
import { pro } from "/$bunfs/root/chunk-kbbmkpst.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import {
  tme,
  fCe,
  Cxl,
  F_n,
  i5t,
  ux,
  YOo,
  xxl,
  Mxl,
  MOs,
  egt,
  B1,
  wRr,
  Fxl,
  obn,
  q1,
  e9i,
  e$s,
  Gwe,
  uYt,
  Cq,
  Ii,
  kYt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { bqo } from "/$bunfs/root/chunk-53atcq13.js";
import { GG, vs } from "/$bunfs/root/chunk-w7t30t52.js";
import { cSt } from "/$bunfs/root/chunk-k5rps2cy.js";
import { Ubn } from "/$bunfs/root/chunk-hgve582x.js";
import { Qh, gj } from "/$bunfs/root/chunk-ya9crvy2.js";
import { x1e } from "/$bunfs/root/chunk-qyntn9ry.js";
import { Q8, n$ } from "/$bunfs/root/chunk-eeesbz4w.js";
import { hce } from "/$bunfs/root/chunk-chra29tn.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { homedir as J } from "os";
import { realpath as O, stat as Q } from "fs/promises";
import { dirname as I, parse as Y } from "path";
var B = "Cd";
function E(e, r) {
  let n = C([...Xi(e.requestedPath), e.canonicalPath]),
    a = C([e.canonicalPath, DNe(e.canonicalPath)]),
    c = (o, m, g) => g.some((y) => z(o, m, y, r));
  for (let o of vs(r)) {
    if (o.ruleValue.toolName !== B) continue;
    let m = o.ruleValue.ruleContent;
    if (m === void 0 || c(m, o, n)) return { result: "blockedByRule", rule: o };
  }
  let u = GG(r).filter((o) => o.ruleValue.toolName === B);
  if (u.length === 0) return { result: "allowed" };
  for (let o of u) {
    let m = o.ruleValue.ruleContent;
    if (m === void 0 || c(m, o, a)) return { result: "allowed" };
  }
  return {
    result: "outsideAllowedPatterns",
    allowedPatterns: u.map((o) => o.ruleValue.ruleContent).filter((o) => o !== void 0),
  };
}
function z(e, { source: r, ruleBehavior: n }, a, c) {
  let { relativePattern: u, root: o } = O8e(e, r),
    m = u
      .replace(/\/{2,}/g, "/")
      .replace(/^\//, "")
      .replace(/\/$/, ""),
    g = K(m);
  return (o !== null ? [o] : Qno(n, c, a)).some((y) => {
    let h = $bt(y, a);
    return h !== ".." && !h.startsWith("../") && g.test(h);
  });
}
function K(e) {
  let r = "^";
  for (let n = 0; n < e.length; n++) {
    let a = e.charAt(n);
    if (n === 0 && a === "*" && e[1] === "*" && e[2] === "/") (r += "(?:.*/)?"), (n += 2);
    else if (a === "/" && e[n + 1] === "*" && e[n + 2] === "*") (r += "(/.*)?"), (n += 2);
    else if (a === "*")
      if (e[n + 1] === "*") (r += ".*"), n++;
      else r += "[^/]+";
    else if ("\\^$.|?+()[]{}".includes(a)) r += `\\${a}`;
    else r += a;
  }
  return new RegExp(`${r}$`, "i");
}
var Z = "bot_protected_tengu_twinkly_garden";
async function rZe(e, r) {
  if (await ee(e)) return (XW(!0), jGt(!0), !1);
  return xPa(e, r);
}
async function ee(e) {
  let r = async (n) => {
    let a = n;
    try {
      a = await O(n);
    } catch {}
    return th(cn(a));
  };
  return (await r(e)) === (await r(J()));
}
async function ehs(e, r) {
  let n = Dt(e);
  try {
    if (!(await Q(n)).isDirectory()) return { result: "not_a_directory", path: n, parent: I(n) };
  } catch (o) {
    if (!_n(o)) i(Object.assign(Error("cd: unexpected stat errno"), { code: b(o) }));
    return { result: "not_found", path: n };
  }
  let a = n;
  try {
    a = await O(n);
  } catch {
    a = n;
  }
  let c = cn(a);
  if (c === fe() && c === ke()) return { result: "same", directory: a };
  let u = E({ requestedPath: n, canonicalPath: a }, r);
  if (u.result !== "allowed") return { result: "blocked_by_rule", directory: a, check: u };
  return { result: "ok", directory: a };
}
function ths(e, r, n = (c) => c, a) {
  let c = a?.terminalAffordances !== !1,
    u = a?.display ?? ((o) => o);
  if (((e = u(e)), r.result === "blockedByRule")) {
    let o = u(An(r.rule.ruleValue)),
      m = hce(r.rule.source);
    if (r.rule.ruleValue.ruleContent === void 0)
      return c
        ? `Can't move to ${n(e)} \u2014 /cd is turned off by the ${n(o)} rule in ${m}. Update the rule in /permissions to move between directories again.`
        : `Can't move to ${n(e)} \u2014 directory changes are turned off by the ${n(o)} permission rule in ${m}.`;
    return c
      ? `Can't move to ${n(e)} \u2014 it's excluded by the ${n(o)} rule in ${m}. Pick a directory outside that rule, or update it in /permissions.`
      : `Can't move to ${n(e)} \u2014 it's excluded by the ${n(o)} permission rule in ${m}. Pick a directory outside that rule.`;
  }
  return c
    ? `Can't move to ${n(e)} \u2014 /cd is limited to directories matching ${r.allowedPatterns.map((o) => n(u(o))).join(", ")}. Pick a matching directory, or add a Cd rule in /permissions.`
    : `Can't move to ${n(e)} \u2014 directory changes are limited to ${r.allowedPatterns.map((o) => n(u(o))).join(", ")}. Pick a matching directory.`;
}
async function te(e, r, n) {
  if (s.CLAUDE_CODE_DISABLE_CLAUDE_MDS) return "";
  let a = new Set();
  for (let h of await ux(e, !1, n)) a.add(th(h.path));
  let c = [],
    u = r;
  while (u !== Y(u).root) {
    if (!u6(u)) c.push(u);
    u = I(u);
  }
  let o = F_n(r),
    { held: m, keep: g } = Cxl(e),
    y = [];
  for (let h of c.reverse())
    y.push(
      ...(await MOs(h, r, a, { skipProject: i5t(h, o), held: h === r ? m?.within : m?.above(h) })),
    );
  return (g(), Mxl(y));
}
async function Qjn(
  e,
  r,
  n,
  { storageV5: a, credentials: c, freshSession: u = !1, confirmFresh: o, requestBuilt: m } = {},
) {
  let g = fe(),
    y = ke(),
    h = C([y, g]),
    S = C(
      [
        ...(vd("projectSettings")?.permissions?.additionalDirectories ?? []),
        ...(vd("localSettings")?.permissions?.additionalDirectories ?? []),
      ].flatMap((d) => {
        try {
          return h.map((k) => Dt(d, k));
        } catch {
          return [];
        }
      }),
    );
  using _ = Me.markFolderMove();
  let f = uYt(r);
  b1(fe());
  let { resolvedSandboxConfigPaths: w } = Cy(),
    G = e$s(),
    A = w.get("."),
    j = X(Z, { safe: !0 });
  if (j) RZt(ke()), e9i(ke()), w.set(".", [".", ke()]);
  let { rootPins: H } = Ec();
  cSt(fe(), mT);
  let R = !0;
  try {
    await obn(a);
  } catch (d) {
    R = !1;
    let k = Gwe(g, (q) => q === g);
    if (k && f()) {
      if ((Cq(k, void 0), b1(y), (Ec().rootPins = H), j))
        if ((e9i(G), A === void 0)) w.delete(".");
        else w.set(".", A);
      throw d;
    }
    t(
      `directory move: transcript move failed and the session or the process could not go back; completing the move with the transcript left in its previous home: ${d}`,
      { level: "error" },
    );
  }
  USd();
  try {
    let d = Zs();
    if (n === "set_cwd" && d !== null && El()) {
      let k = gj(Qh(fe()), Qh(d.worktreePath));
      q1(k ? d : null, a);
    }
  } catch (d) {
    t(`directory move: saving the worktree record failed (continuing): ${d}`, { level: "error" });
  }
  if (R)
    try {
      await vNo(fe(), a);
    } catch (d) {
      t(`directory move: bg session state rehome failed (continuing): ${d}`, { level: "error" });
    }
  ROe();
  try {
    await vi.rehome();
  } catch (d) {
    t(
      `directory move: re-targeting the settings watcher failed (continuing with the previous watch): ${d}`,
      { level: "error" },
    );
  }
  try {
    ZNe(), vi.notifyChange("projectSettings", { prevCwd: y, countsAsStart: u && o?.() === !0 });
  } catch (d) {
    t(
      `directory move: re-resolving settings and hooks for the new directory failed (continuing): ${d}`,
      { level: "error" },
    );
  }
  try {
    await x1e.rehome();
  } catch (d) {
    t(
      `directory move: re-targeting the skill watcher failed (continuing with the previous watch): ${d}`,
      { level: "error" },
    );
  }
  let D = u && (o === void 0 || o());
  if (D) Dut(fe()), cSt(fe());
  else
    try {
      await kYt(await tme("skills", fe()));
    } catch (d) {
      t(
        `directory move: registering the new directory's skills failed (continuing without them): ${d}`,
        { level: "error" },
      );
    }
  if ((Gue(), kco(e), _c()?.refreshGitBranch?.(), n === "cd_command")) Me.releaseRootMoveHold();
  Me.refreshConfig(),
    _[Symbol.dispose](),
    Ubn(),
    l("tengu_cd_command", { source: p(n), fresh_session: D });
  let T = Me.configLeftBehindRefusal();
  if (T !== void 0)
    t(
      "directory move: the sandbox config could not be rebuilt for the new directory, so sandboxed commands are refused",
      { level: "error" },
    );
  if (D) {
    try {
      fCe(),
        YOo(e, "session_start"),
        xxl(e),
        Fxl(e),
        bqo.of(e).clear(),
        wRr(e),
        wnr(null),
        mXo(),
        Qrn(),
        Gg.cache.clear?.(),
        BI(a),
        G4().reset(),
        egt(e),
        B1(e, a, c);
    } catch (d) {
      t(
        `directory move: re-deriving start-of-session state for the new directory failed (continuing): ${d}`,
        { level: "error" },
      );
    }
    return {
      modelMessage: "",
      transcriptRelocated: R,
      projectGrantsGated: !1,
      gatedNotice: "",
      departedAdditionalDirectories: S,
      freshSession: !0,
    };
  }
  let M = "";
  try {
    M = await te(e, r, a);
  } catch (d) {
    t(
      `directory move: loading the new directory's memory context failed (continuing without it): ${d}`,
      { level: "error" },
    );
  }
  let v = vg(r),
    L = n === "cd_command" ? "via /cd" : "by the user",
    F = zCt(),
    P = F === null ? null : vg(F),
    W =
      m === void 0 || m()
        ? "The environment block at the start of this conversation still names the " +
          "previous directory \u2014 that information is stale. "
        : "",
    U = Ii(
      `The session's working directory has changed to ${v} (${L}). ` +
        W +
        `All tool calls and relative paths now resolve from ${v}. ` +
        (P === null
          ? `Project settings (permission rules, hooks), project MCP servers, and project skills now come from ${v}; its CLAUDE.md, if any, follows below. Environment variables set by the previous directory's ` +
            "settings stay in effect for this process \u2014 they cannot be unset \u2014 and " +
            "the new directory's settings env is applied on top of them."
          : `Project settings (permission rules, hooks), project MCP servers, and project skills still come from ${P}, where this session was launched, and not from ${v}, whose CLAUDE.md, if any, follows below.`),
    ),
    x = !1;
  try {
    x = !s.CLAUDE_CODE_SANDBOXED && !KD() && !Sg() && pro();
  } catch (d) {
    t(`directory move: probing the gated project grants failed (continuing): ${d}`, {
      level: "error",
    });
  }
  let N = x
      ? Ii(
          P === null
            ? `Note: ${v} declares project permission rules and/or additional directories in its settings, but they are NOT applied \u2014 the workspace is trusted only through a parent directory's grant, and project-scoped grants require trusting this directory explicitly. Tool calls those rules would have pre-approved will ask for permission.`
            : `Note: ${P} declares project permission rules and/or additional directories in its settings, but they are NOT applied \u2014 while the session is outside ${P}, they count only if both it and ${v} have been trusted explicitly. Tool calls those rules would have pre-approved will ask for permission.`,
        )
      : "",
    V = T === void 0 ? "" : Ii(T);
  return {
    modelMessage: [U, V, N, M].filter(Boolean).join(`

`),
    transcriptRelocated: R,
    projectGrantsGated: x,
    gatedNotice: N,
    departedAdditionalDirectories: S,
    freshSession: !1,
  };
}
function nhs() {
  ROe(), ZNe(), vi.notifyChange("projectSettings", { trustFlip: !0 });
}
function ohs(e) {
  if (e.gatedNotice === "") return e.modelMessage;
  return e.modelMessage.replace(
    e.gatedNotice,
    Ii(
      "The user trusted this directory explicitly: its project permission rules and additional directories are now applied.",
    ),
  );
}
function iMd(e, r) {
  return E$a.test(e) ? r : e;
}
async function Djd(e, r) {
  if (r.fromRemoteControlClient && X("tengu_idempotent_blossom", { safe: !0 }))
    return (
      l("tengu_set_cwd_remote_refused", {}),
      {
        kind: "response",
        response: {
          status: "rejected",
          reason: "remote_origin",
          message:
            "This Remote Control session stays in the folder it was started in. To work in another folder, start a new session there.",
        },
      }
    );
  if (r.isBusy())
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "busy",
        message:
          "A turn is in progress \u2014 the working directory can only change while the session is idle. Wait for the turn to finish (or interrupt it), then retry.",
      },
    };
  if (typeof e.path !== "string" || e.path.trim() === "")
    return {
      kind: "invalid",
      message: "set_cwd: invalid request \u2014 path must be a non-empty string",
    };
  let n = e.trust_accepted === !0;
  if (n && typeof e.trusted_directory !== "string")
    return {
      kind: "invalid",
      message:
        "set_cwd: invalid request \u2014 trust_accepted requires trusted_directory (echo the directory from the needs_trust response)",
    };
  let a = !1;
  try {
    a = Q8(e.path, Dt(e.path), r.toolPermissionContext.trustedNetworkDirectories, {
      allowLinkTextClimbs: !0,
    }).ok;
  } catch {
    a = !1;
  }
  if (!a)
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "unsafe_path",
        message:
          "The target is a network path or an obfuscated spelling, which cannot be set as the working directory from a remote host. The path is deliberately not echoed back.",
      },
    };
  let c = await ehs(e.path.trim(), r.toolPermissionContext),
    u = "directory" in c ? c.directory : c.path;
  if (XR(u))
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "unsafe_path",
        message:
          "The target path contains invisible or non-printing characters (control, formatting, zero-width, or non-standard space characters such as the narrow no-break space macOS puts in screenshot folder names), so it cannot safely cross the trust boundary. The path is deliberately not echoed back.",
      },
    };
  if (
    "directory" in c &&
    n$(c.directory, r.toolPermissionContext.trustedNetworkDirectories) !== void 0
  )
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "unsafe_path",
        message:
          "The target resolved to a network path or an obfuscated spelling, which cannot be set as the working directory from a remote host. The path is deliberately not echoed back.",
      },
    };
  if (c.result === "not_found")
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "not_found",
        message: `Couldn't find a directory at ${c.path}.`,
      },
    };
  if (c.result === "not_a_directory")
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "not_a_directory",
        message: `${c.path} is not a directory.`,
      },
    };
  if (c.result === "blocked_by_rule")
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "blocked_by_rule",
        message: iMd(
          ths(c.directory, c.check, void 0, { terminalAffordances: !1 }),
          "A Cd permission rule blocks this directory. The rule text contains control or invisible characters, so it is not echoed here \u2014 check the Cd(...) entries in your settings.",
        ),
      },
    };
  if (c.result === "same")
    return {
      kind: "response",
      response: { status: "ok", cwd: c.directory, changed: !1, transcript_relocated: !0 },
    };
  let o = c.directory;
  if (!mT(o)) {
    let f = qR(o);
    if (f != null && XR(f))
      return {
        kind: "response",
        response: {
          status: "rejected",
          reason: "unsafe_path",
          message:
            "The repository the target path belongs to has a root path with invisible or non-printing characters, so trust for it cannot be shown or recorded here. The path is deliberately not echoed back. To use the folder, trust it from a terminal session started there, or move the repository to a path without such characters.",
        },
      };
    let w = f != null && f !== o ? f : void 0;
    if (!n)
      return {
        kind: "response",
        response:
          w != null
            ? { status: "needs_trust", directory: o, trust_root: w }
            : { status: "needs_trust", directory: o },
      };
    if (e.trusted_directory !== o)
      return {
        kind: "response",
        response:
          w != null
            ? { status: "needs_trust", directory: o, trust_root: w }
            : { status: "needs_trust", directory: o },
      };
    await rZe(o, r.storageV5);
  }
  if (r.isBusy())
    return {
      kind: "response",
      response: {
        status: "rejected",
        reason: "busy",
        message:
          "A turn started while the request was being validated. Retry when the session is idle.",
      },
    };
  let m = r.isFreshSession(),
    {
      modelMessage: g,
      transcriptRelocated: y,
      departedAdditionalDirectories: h,
      freshSession: S,
    } = await Qjn(r.session, o, "set_cwd", {
      storageV5: r.storageV5,
      credentials: r.credentials,
      freshSession: m,
      confirmFresh: () => !r.isBusy() && r.isFreshSession(),
      requestBuilt: r.requestBuilt,
    });
  try {
    if (S) r.settlePlanAutoMode();
  } catch (f) {
    t(`set_cwd: settling the plan setting for the new directory failed (continuing): ${f}`, {
      level: "error",
    });
  }
  try {
    r.retireDepartedAdditionalDirectories?.(h);
  } catch (f) {
    t(`set_cwd: retiring the previous project's additional directories failed (continuing): ${f}`, {
      level: "error",
    });
  }
  try {
    if (g) r.enqueueMoveNotice(g);
  } catch (f) {
    t(`set_cwd: enqueueing the move notice failed (continuing): ${f}`, { level: "error" });
  }
  let _ = fe();
  return {
    kind: "response",
    response: { status: "ok", cwd: XR(_) ? o : _, changed: !0, transcript_relocated: y },
    freshSession: S,
  };
}
export { rZe, ehs, ths, Qjn, nhs, ohs, iMd, Djd };
