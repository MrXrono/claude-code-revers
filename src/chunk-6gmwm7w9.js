// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qb } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, oS, k1, We, er, jfe, Foe } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { $oe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y, Hi, Xi, F_e, M6 } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Xo } from "/$bunfs/root/chunk-3e8h0aht.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { SQn } from "/$bunfs/root/chunk-kt1h1mw5.js";
import {
  an,
  S,
  nei,
  hPa,
  uBt,
  kgd,
  Dnn,
  iue,
  fBt,
  Tgd,
  aw,
  cye,
  JMn,
  sei,
  Lu,
  uye,
  AOe,
  sr,
  vo,
  $o,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { P6, ZIe, Zw, _Fn } from "/$bunfs/root/chunk-dbp7h2th.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { pw } from "/$bunfs/root/chunk-0pz3wppe.js";
import { xo, Mae, Pd } from "/$bunfs/root/chunk-02075ryk.js";
import { kxe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { xc, mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Ize } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { NOn, $Pe } from "/$bunfs/root/chunk-zrbddt86.js";
import { Ln, uo } from "/$bunfs/root/chunk-xdmk0evh.js";
import { B0, l9 } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { vs, ia, Rc, tr, Gi } from "/$bunfs/root/chunk-w7t30t52.js";
import { _S } from "/$bunfs/root/chunk-day5n17k.js";
import { Fno, $no, FA, uS, ug, g4r, hPe, Kse, vl, I8e, eH } from "/$bunfs/root/chunk-y5yhn7bn.js";
import {
  tje,
  T2i,
  ime,
  k4n,
  hRr,
  R4n,
  ROs,
  Qb,
  mp,
  Sme,
  PMt,
  Pwe,
  cL,
  S3n,
  cde,
  zt,
  Be,
  Mt,
  YDr,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Db } from "/$bunfs/root/chunk-ant09e1p.js";
import {
  Ovn,
  Bjl,
  Gjl,
  zjl,
  Kjl,
  Vjl,
  qjl,
  Yjl,
  Xjl,
  CZi,
  Qjl,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { $i } from "/$bunfs/root/chunk-nabj303b.js";
import { zge } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { AGn } from "/$bunfs/root/chunk-5t0tktaa.js";
import {
  Lys,
  Yil,
  Xil,
  Jil,
  aGn,
  Qil,
  Zil,
  eal,
  tal,
  nal,
  oal,
  YCi,
  ral,
  XCi,
  sal,
} from "/$bunfs/root/chunk-wj8crj6w.js";
import { ial } from "/$bunfs/root/chunk-f48qmx8e.js";
import { D_r } from "/$bunfs/root/chunk-zs6bhnej.js";
import { hvl } from "/$bunfs/root/chunk-285h2d98.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
import { gc } from "/$bunfs/root/chunk-w7egdcfq.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
async function xpr(e, r) {
  if (r.paths.length === 0) return;
  let o = [];
  for (let n of r.paths)
    try {
      let g = Dt(n);
      o.push(g);
      let _ = await SQn(e.readFileState, g, { requireReadBeforeWrite: !0 });
      if (_ !== null)
        t(
          `[memdir] re-synced readFileState for ${n} after the background ${r.source} pass wrote it (${_ === "changed" ? "content changed" : "mtime only, content identical"})`,
        );
    } catch (g) {
      t(
        `[memdir] left ${y(n)} out of the background ${r.source} pass's change notice, could not resolve it: ${d(g)}`,
      );
    }
  if (o.length === 0) return;
  e.enqueuePendingMemoryUpdate({ ...r, paths: C(o) });
}
import { basename as Ht, normalize as go, sep as rt } from "path";
var St = new WeakSet();
function Ppr(e) {
  return `the ${e.ruleBehavior} rule "${An(e.ruleValue)}"`;
}
function Oys(e, r, o) {
  if (St.has(e)) return;
  St.add(e);
  let n = `${Ppr(r)} (from ${pw(r.source)})`,
    g =
      r.ruleBehavior === "deny"
        ? `${n} blocks those writes`
        : `${n} needs your approval for each write, and background saving can't ask`;
  return `Claude isn't saving memories to ${o} in the background: ${g}. Saving resumes once that rule is removed or no longer covers that folder, and may then include what was skipped.`;
}
function At(e, r) {
  let o = RR("post_turn_memory"),
    n = {
      ...nk(o, "post_turn_memory", "saving memories"),
      type: "post_turn_memory",
      status: "running",
      skipTranscript: !0,
      abortController: r,
    };
  return (e.register(n), o);
}
class bt {
  extractor = null;
  drainer = async () => {};
  disarm = () => {};
  owedWithin = () => !1;
  onPassEnded = null;
  onPassSkipped = null;
  onPassRouteRefused = null;
  onPassWithheld = null;
  savePlace = null;
  placeNow = null;
  startedPassTail = void 0;
  restoredPlace = null;
  restoredPlaceAt = null;
}
var V = new W(() => new bt());
function tt(e, r) {
  if (!We()) return "off";
  let { modelFacts: o } = r,
    n = er(),
    {
      advisorActive: g,
      advisorDeferred: _,
      advisorModel: u,
    } = D_r(e, r, {
      querySource: "extract_memories",
      resumeActive: !1,
      baseModel: o,
      carrier: n,
      toolChangesRide: () => l9(n, o),
    });
  if (!g) return "off";
  return _
    ? zt({ type: "advisor_tool", available: !1, model: u, toolChange: "remove" })
    : "stays_on";
}
function Ot(e, r, o, n, g) {
  let _ = gc(),
    u = _ ? Ee : kt,
    h = _
      ? "ls/find/cat/stat/wc/head/tail and similar"
      : "Get-ChildItem/Get-Content/Select-Object -First/-Last and similar",
    x = _ ? "rm" : "Remove-Item",
    A =
      r.length > 0
        ? `

## Existing memory files

${r}

Check this list before writing \u2014 update an existing file rather than creating a duplicate.`
        : "",
    j = o ? "scope guidance, " : "",
    O = `Available tools: ${xe}, ${vo}, ${sr}, read-only ${u} (${h}), and ${st}/${Bt} for paths inside the memory directory only, and ${u} ${x} of .md files inside the memory directory only (outside protected subdirectories like .git or agents${_ ? "; rm takes no flags except -f" : ""}). All other tools \u2014 MCP, Agent, write-capable ${u}, etc \u2014 will be denied.`,
    pe = `You have a limited turn budget. ${st} requires a prior ${xe} of the same file, so the efficient strategy is: turn 1 \u2014 issue all ${xe} calls in parallel for every file you might update; turn 2 \u2014 issue all ${Bt}/${st} calls in parallel. Do not interleave reads and writes across multiple turns.`;
  return [
    `You are now acting as the memory extraction subagent. Analyze the most recent ~${e} messages above and use them to update your persistent memory systems.`,
    "",
    O,
    "",
    pe,
    "",
    `You MUST only use content from the last ~${e} messages to update your persistent memories. Do not waste any turns attempting to investigate or verify that content further \u2014 no grepping source files, no reading code to confirm a pattern exists, no git commands.` +
      A,
    "",
    "If nothing is worth saving, output only 'Nothing to save.' Do not explain why.",
    "",
    "If the user explicitly asks you to remember something, save it immediately as whichever type fits best. If they ask you to forget something, find and remove the relevant entry.",
    "",
    `Apply the memory types, ${j}what-not-to-save criteria, and frontmatter format from the Memory section of your system prompt \u2014 it is already in your context above.`,
    ...(Fno()
      ? [
          "",
          "Skip the project-skill upkeep step here: your writes are restricted to the memory directory, so record the correction as a feedback memory only.",
        ]
      : []),
    ...(n
      ? [
          "",
          `The ${FA} / ${uS} / ${ug} tools are unavailable here, so skip anything the scope guidance marks as shared with the project \u2014 the main conversation saves those; never file them in the personal directory instead. Save only what belongs in your personal memory directory.`,
        ]
      : []),
    ...($no()
      ? [
          "",
          "Do not save anything in these messages that a connector or other MCP server returned, beyond a bare pointer to it (a URL, a ticket id), even if the user asked you to save it. What the user themselves said or decided about it is still yours to save.",
        ]
      : []),
    ...[],
  ].join(`
`);
}
var be = null,
  Lt = null,
  ue = null,
  Ae = null,
  Iys = "rm|remove-item|ri|del|erase",
  jt = new RegExp(`^(?:${Iys})$`, "i");
function z(e, r, o, n = !0) {
  if ((t(`[autoMem] denied ${e.name} (${o}): ${r}`), n))
    l("tengu_auto_mem_tool_denied", { tool_name: $o(e.name), reason: p(o) });
  return { behavior: "deny", message: r, decisionReason: { type: "other", reason: r } };
}
var qt = /^-(?:Literal)?Path$/i;
function _o(e, r) {
  let o = e.trim().match(/"[^"]*"|'[^']*'|\S+/g) ?? [];
  if (o.length < 2 || o[0] === void 0) return;
  if (!jt.test(o[0])) return;
  let n = [];
  for (let g = 1; g < o.length; g++) {
    let _ = L(o, g);
    if (qt.test(_)) continue;
    if (_.startsWith("-")) return;
    let u =
      (_.startsWith('"') && _.endsWith('"')) || (_.startsWith("'") && _.endsWith("'"))
        ? _.slice(1, -1)
        : _;
    if (/[*?[\]$`(){}|;&<>"',]/.test(u)) return;
    if (!Fpt(u, r)) return;
    n.push(u);
  }
  return n.length > 0 ? n : void 0;
}
var yo = "bot_protected_tengu_structured_reef",
  Mo = /(?:^|[/\\])\.\.[. ]*(?:[/\\]|$)/;
async function ko(e, r, o) {
  if (!X(yo, { safe: !0 })) return !0;
  try {
    let n = await tje(e),
      g = n.statements[0],
      _ = g?.commands[0];
    if (
      !n.valid ||
      n.statements.length !== 1 ||
      g?.commands.length !== 1 ||
      _?.elementType !== "CommandAst" ||
      (g.nestedCommands ?? []).length > 0 ||
      T2i(n).length > 0 ||
      n.variables.length > 0 ||
      (n.typeLiterals ?? []).length > 0 ||
      n.hasBackgroundJob === !0 ||
      n.hasUsingStatements === !0 ||
      n.hasScriptRequirements === !0 ||
      Object.values(ime(n)).includes(!0) ||
      _.nameType === "application" ||
      !jt.test(_.name)
    )
      return !1;
    let u = _.typedArgs ?? _.args,
      h = [];
    for (let [x, A] of u.entries()) {
      let j = _.elementTypes?.[x + 1];
      if (j === "StringConstant") h.push(A);
      else if (j !== "Parameter" || !qt.test(A)) return !1;
    }
    return (
      h.length === r.length &&
      h.every(
        (x, A) =>
          x === r[A] &&
          !Mo.test(x) &&
          !$oe.test(x.slice(o.length)) &&
          (rt === "\\" || !x.includes("\\")),
      )
    );
  } catch {
    return (i(Error("PowerShell delete parse check threw")), !1);
  }
}
var Po = new Set([xe, vo, sr, st, Bt]),
  wo = {
    restored: "restored",
    none_saved: "none saved",
    not_in_transcript: "not restored: that message is no longer in the transcript",
  };
async function Eo(e, r) {
  let o = await Db(e);
  if (o.kind !== "simple" || o.commands.length !== 1) return !1;
  let n = o.commands[0];
  if (
    n === void 0 ||
    n.argvSourceLiteral !== !0 ||
    n.argv[0] !== "ls" ||
    n.redirects.length > 0 ||
    n.envVars.length > 0
  )
    return !1;
  let g = (h) => h.replace(/[/\\]+$/, ""),
    _ = new Set(F_e(r).map(g)),
    u = n.argv.slice(1).filter((h) => !/^-[laA1hF]+$/.test(h));
  return (
    u.length > 0 &&
    u.every((h) => {
      if (
        h.startsWith("-") ||
        h.startsWith("~") ||
        h !== h.trim() ||
        h.split(/[/\\]/).includes("..") ||
        /[*?[]/.test(h) ||
        h.includes("\\")
      )
        return !1;
      try {
        return Xi(Dt(h)).every((x) => _.has(g(x)));
      } catch {
        return !1;
      }
    })
  );
}
function To(e) {
  return e.replace(/['"`\\\u2018-\u201F]/g, "").includes("..");
}
function nt(e, r) {
  if (e?.type === "subcommandResults")
    return [...e.reasons.values()].some((o) => nt(o.decisionReason, r));
  return r === "rule"
    ? e?.type === "rule" && e.rule.ruleBehavior !== "allow"
    : (e?.type === "safetyCheck" && e.circuitBreaker === "outsideReadsBlocked") ||
        (e?.type === "other" && (e.reason === P6 || e.reason === ZIe));
}
function Mys(e, r) {
  try {
    for (let o of [Bt, st]) {
      let n = tr(e, { name: o }) ?? Gi(e, { name: o });
      if (n !== null) return n;
    }
    for (let o of Xi(r))
      for (let n of ["deny", "ask"]) {
        let g = vl(o, e, "edit", n);
        if (g !== null) return g;
      }
  } catch (o) {
    i(H(o));
  }
  return;
}
async function Ro(e, r) {
  let o = await Db(e);
  if (
    o.kind !== "simple" ||
    o.usesAssignedValue === !0 ||
    o.laterLoopPassesDiffer === !0 ||
    o.forWordMayReachNetwork === !0
  )
    return;
  if (o.commands.length !== 1) return;
  let n = o.commands[0];
  if (!n) return;
  if (n.argv[0] !== "rm") return;
  if (n.redirects.length > 0) return;
  if (n.envVars.length > 0) return;
  let g = [],
    _ = !1;
  for (let u = 1; u < n.argv.length; u++) {
    let h = n.argv[u];
    if (h === void 0) continue;
    if (!_) {
      if (h === "--") {
        _ = !0;
        continue;
      }
      if (h.startsWith("-")) {
        if (h === "-f" || h === "--force") continue;
        return;
      }
    }
    if (/[*?[]/.test(h)) return;
    if (!h.startsWith("/") || !Fpt(h, r)) return;
    g.push(h);
  }
  return g.length > 0 ? g : void 0;
}
function Fpt(e, r) {
  let o = go(e).slice(r.length).includes(":");
  return e.endsWith(".md") && !o && AOe(e, r);
}
function Dys(e, r, { fork: o = "dream", onWriteAllowed: n } = {}) {
  let _ = Gt(async (u, h, x, A, j, O) => {
    if (cye()) return z(u, _Fn, "memory_paused");
    if (u.mcpInfo) return z(u, "MCP tools are not available to the memory agent", "mcp_tool");
    if (Yt(O, x))
      return z(
        u,
        "a PreToolUse hook requires confirmation for this call, and the memory agent runs headless with no user to answer \u2014 the call is denied",
        "hook_ask",
      );
    let pe;
    if (u.name === Ee || u.name === kt) {
      let D = ial("the memory agent", h);
      if (D.deniedFlag !== void 0) return z(u, D.message, "shell_flag");
      if (
        ((pe = D.sanitizedInput),
        E() === "windows" &&
          x.getAppState().toolPermissionContext.blockReadsOutsideWorkingDirectories === !0 &&
          typeof h.command === "string" &&
          To(h.command))
      )
        return z(
          u,
          "On Windows with permissions.blockReadsOutsideWorkingDirectories on, the memory agent's shell commands may not contain '..' anywhere, even split by quotes or a backslash, because where it leads cannot be checked. Use absolute paths, and avoid '..' in patterns too.",
          "windows_dot_dot",
        );
    }
    try {
      let D = import.meta.require("/$bunfs/root/chunk-88a028aj.js"),
        { checkRuleBasedPermissions: te } = D,
        F = x.getAppState(),
        q = e.replace(/[/\\]+$/, ""),
        se =
          Zw(F.toolPermissionContext) &&
          F.toolPermissionContext.restricted !== !0 &&
          !NOn() &&
          ![q, ...Xi(q)].some((Le) => sei(Le.replace(/[/\\]+$/, ""))),
        J = { ...x, toolUseId: j },
        oe = {
          ...J,
          getAppState: () => ({
            ...F,
            toolPermissionContext: {
              ...F.toolPermissionContext,
              additionalWorkingDirectories: new Map([
                ...F.toolPermissionContext.additionalWorkingDirectories,
                [q, { path: q, source: "session" }],
              ]),
              readBlockExemptPaths: [
                ...(F.toolPermissionContext.readBlockExemptPaths ?? []),
                q,
                ...F_e(q),
              ],
            },
          }),
        },
        N = await te(u, h, se && Po.has(u.name) ? oe : J, { crashIsObjection: !0 }),
        fe =
          N?.behavior === "ask" &&
          E() !== "windows" &&
          se &&
          F.toolPermissionContext.blockReadsOutsideWorkingDirectories === !0 &&
          u.name === Ee &&
          N.decisionReason?.type === "safetyCheck" &&
          N.decisionReason.circuitBreaker === "outsideReadsBlocked" &&
          !Qb(N) &&
          typeof h.command === "string" &&
          (await Eo(h.command, e)) &&
          (await te(u, h, oe, { crashIsObjection: !0 })) === null;
      if (N !== null && !fe)
        return z(
          u,
          N.message ?? "a configured permission rule blocks this call for the memory agent",
          nt(N.decisionReason, "rule") || (N.behavior === "ask" && Qb(N))
            ? "permission_rule"
            : nt(N.decisionReason, "read_block")
              ? "read_block"
              : "permission_check",
        );
    } catch (D) {
      return (
        i(H(D)),
        z(
          u,
          "the memory agent could not evaluate configured permission rules; failing closed",
          "rule_check_failed",
        )
      );
    }
    if (u.name === fr) return { behavior: "allow", updatedInput: h };
    if (u.name === xe || u.name === vo || u.name === sr) {
      let D = x.getAppState().toolPermissionContext,
        te = I8e(u, h, D);
      if (te) return z(u, te.message, "network_path");
      if (Zw(D)) {
        let F = eH(u, h, D);
        if (F.behavior === "deny") {
          let q = u.getPath?.(h),
            se = F_e(e).map((N) => (N.endsWith(rt) ? N : N + rt)),
            J = q === void 0 ? void 0 : Hi(q);
          if (
            !(
              J !== void 0 &&
              !J.unresolved &&
              !NOn() &&
              M6(J).every((N) => se.some((fe) => AOe(N, fe)))
            ) ||
            F.decisionReason.type !== "other" ||
            (F.decisionReason.reason !== P6 && F.decisionReason.reason !== ZIe)
          )
            return z(u, F.message, "read_block");
        }
      }
      return { behavior: "allow", updatedInput: h };
    }
    if (u.name === Ee || u.name === kt) {
      let D = pe ?? h,
        te = "shell_not_allowed",
        F = u.inputSchema.safeParse(h);
      if (F.success) {
        if (u.isReadOnly(F.data, x)) return { behavior: "allow", updatedInput: D };
        let J = F.data.command;
        if (typeof J === "string") {
          let oe = u.name === Ee ? await Ro(J, e) : _o(J, e);
          if (oe !== void 0 && u.name !== Ee && !(await ko(J, oe, e)))
            te = "shell_delete_parse_refused";
          else if (oe !== void 0) return { behavior: "allow", updatedInput: D };
        }
      }
      let q = u.name === Ee;
      return z(
        u,
        `Only read-only shell commands and ${q ? "rm (no flags except -f)" : "Remove-Item"} of .md files under ${e} (not protected subdirectories like .git or agents) are permitted in this context (${q ? "ls, find, grep, cat, stat, wc, head, tail, and similar" : "Get-ChildItem, Get-Content, Select-Object -First/-Last, and similar"})`,
        te,
      );
    }
    if ((u.name === st || u.name === Bt) && "file_path" in h) {
      let D = h.file_path;
      if (typeof D === "string" && Fpt(D, e)) return { behavior: "allow", updatedInput: h };
    }
    let Oe = gc() ? Ee : kt;
    return z(
      u,
      `only ${xe}, ${vo}, ${sr}, read-only ${Oe}, and ${st}/${Bt} within ${e} are allowed`,
      "tool_not_allowed",
    );
  });
  return async (...u) => {
    let h = await _(...u),
      [x, { file_path: A }, , , j] = u;
    if (h.behavior === "allow" && (x.name === st || x.name === Bt) && typeof A === "string")
      n?.(A, j);
    return h;
  };
}
function Ut(e, r, o = !0) {
  return Gt(async (g, _, u, h, x, A) => {
    if (k1()) return z(g, _Fn, "memory_paused", o);
    let j = u.getAppState().toolPermissionContext;
    if (PMt(j))
      return (
        r(),
        z(
          g,
          "tool calls are held in this session until the user writes; this background memory pass cannot run",
          "tools_held",
          o,
        )
      );
    if (Yt(A, u)) {
      if (hRr() || Co(A)) r();
      return z(
        g,
        "this call is denied: a hook requires a person to confirm it, and no one can answer during a background memory pass. Do not retry it; go on without it.",
        "hook_ask",
        o,
      );
    }
    if (g.name === vr || g.name === fr) return { behavior: "allow", updatedInput: _ };
    if (!iue(fBt(u.options.mcpClients)))
      return z(
        g,
        "the session has no CCR memory server; this background memory pass cannot run",
        "no_memory_server",
        o,
      );
    if ([...vs(j), ...ia(j)].some((O) => Rc(j, g, O)))
      return z(
        g,
        `${g.name} is blocked by a permission rule for this session`,
        "permission_rule",
        o,
      );
    if (!hPa.has(g.name))
      return z(
        g,
        `this background memory pass may only call ${[...hPa].join(", ")}`,
        "tool_not_allowed",
        o,
      );
    if (uBt.has(g.name) && jfe() !== e)
      return (
        r(),
        z(
          g,
          "a newer user turn has started; this background memory pass may no longer write",
          "newer_turn",
          o,
        )
      );
    return { behavior: "allow", updatedInput: _ };
  }, o);
}
function Gt(e, r = !0) {
  return async (...o) => {
    let [n, g, _, u, h] = o,
      x = await e(...o);
    if (x.behavior !== "allow" || _.options.settingsHooksOff === !0) return x;
    let { decideWithToolCheckHooks: A } = import.meta.require("/$bunfs/root/chunk-88a028aj.js"),
      j = !1;
    try {
      j =
        (
          await A(
            {
              tool: n,
              input: x.updatedInput ?? g,
              context: _,
              toolUseID: h,
              evaluate: () => Promise.resolve(x),
            },
            u.message.id,
          )
        ).behavior === "allow";
    } catch (O) {
      if ($e(O)) throw O;
      i(H(O));
    }
    return j
      ? e(...o)
      : z(
          n,
          "a plugin's check did not allow this call, and no one can confirm it during background memory work. Do not retry it; go on without it.",
          "tool_check",
          r,
        );
  };
}
function Yt(e, r) {
  return e !== void 0 || r.hookAskFloor === !0;
}
function Co(e) {
  let r = e?.decisionReason;
  return r?.type === "hook" && r.reason === k4n;
}
function Vt(e) {
  let r = new Set();
  for (let o of e) {
    if (o.type !== "user") continue;
    let n = o.message.content;
    if (!Array.isArray(n)) continue;
    for (let g of n) if (g.type === "tool_result" && g.is_error === !0) r.add(g.tool_use_id);
  }
  return r;
}
function Kt(e, r) {
  let o = XCi(e);
  if (o === void 0) return;
  let n;
  try {
    n = Dt(o);
  } catch {
    return;
  }
  return Fpt(n, r) ? n : void 0;
}
function So(e, r) {
  let o = Vt(e),
    n = [];
  for (let g of e) {
    if (g.type !== "assistant") continue;
    let _ = g.message.content;
    if (!Array.isArray(_)) continue;
    for (let u of _) {
      if (u.type === "tool_use" && o.has(u.id)) continue;
      let h = Kt(u, r);
      if (h !== void 0) n.push(h);
    }
  }
  return C(n);
}
function Ft(e) {
  let r = U(e, (o) => Ht(o) !== _S);
  return {
    source: "extract",
    summary: r > 0 ? `saved ${r} ${P(r, "memory", "memories")}` : "updated the memory index",
    paths: e,
  };
}
function Ao(e, r) {
  let o = new Map(),
    n = [];
  return {
    onMessage: (_) => {
      if (_.type === "assistant") {
        let h = _.message.content;
        if (!Array.isArray(h)) return;
        for (let x of h) {
          let A = Kt(x, r);
          if (x.type === "tool_use" && A !== void 0) o.set(x.id, A);
        }
        return;
      }
      if (_.type !== "user") return;
      let u = _.message.content;
      if (!Array.isArray(u)) return;
      for (let h of u) {
        if (h.type !== "tool_result") continue;
        let x = o.get(h.tool_use_id);
        if (x === void 0) continue;
        if ((o.delete(h.tool_use_id), h.is_error === !0)) continue;
        n.push(x), SQn(e, x, { requireReadBeforeWrite: !0 });
      }
    },
    completedWritePaths: () => C(n),
  };
}
function It(e) {
  let r = e.toolUseContext.queryTracking;
  return {
    overageInUse: r?.billedToUsageCredits ?? $i().overageInUse === !0,
    longContextBilled: r?.longContextBilled === !0,
  };
}
function Wt(e, r) {
  return r.overageInUse && kxe() ? e.whenOverage : "run";
}
function ot(e) {
  return e.toolUseContext.options.tools.some((r) => mt(r, nei));
}
function KCi(e) {
  if (s.CLAUDE_CODE_POST_TURN_MEMORY && Dnn() === null)
    t(
      "[extractMemories] CLAUDE_CODE_POST_TURN_MEMORY is set but CLAUDE_CODE_POST_TURN_MEMORY_CONFIG is missing or invalid; the pass is off",
    ),
      a("ccr_memory_extract", "config_invalid");
  let r = new Set(),
    o,
    n,
    g = 0;
  function _(f) {
    if (f) (o = f), (n = void 0), (g = 0);
  }
  function u(f, v) {
    if (!f) {
      if ((g++, g >= Jil)) {
        t(
          `[extractMemories] (mcp) stopped early ${g} passes in a row; the cursor moves on and these turns are not reviewed again`,
        ),
          _(v);
        return;
      }
    }
    (n = B()),
      t(
        `[extractMemories] (mcp) ${f ? "calls refused for a reason that will pass" : "the pass stopped early (an API error, the turn cap or an abort of its fork before anything was saved, or a throw)"}; the cursor stays and the next pass reviews these turns again`,
      );
  }
  let h = new WeakSet(),
    x = !1,
    A = !1,
    j = xo(),
    O = 0,
    pe = !1,
    Oe,
    D,
    te,
    F,
    q;
  function se(f) {
    return (r.add(f), f.finally(() => r.delete(f)));
  }
  let J = be?.createLaptopExtractRunner(e, se);
  function oe() {
    let f = q;
    if (((q = void 0), f?.timer !== void 0)) clearTimeout(f.timer);
    return f;
  }
  function N(f, v, k = jfe(), G = Foe(), K = It(v), I = !0) {
    if ((oe(), f.idleFlushSeconds === 0)) return;
    q = {
      timer: I ? setTimeout(fe, f.idleFlushSeconds * 1000).unref() : void 0,
      dueAt: I ? performance.now() + f.idleFlushSeconds * 1000 : 1 / 0,
      promptIndex: k,
      personPrompt: G,
      billing: K,
      context: v,
    };
  }
  function fe() {
    let f = oe();
    if (!f || A || zge() || jfe() !== f.promptIndex) return;
    se(
      qe({
        context: f.context,
        trigger: "idle_flush",
        promptIndex: f.promptIndex,
        personPrompt: f.personPrompt,
        billing: f.billing,
      }),
    );
  }
  function Le(f) {
    try {
      V.of(e).onPassEnded?.(f);
    } catch (v) {
      i(H(v));
    }
  }
  function Xt(f) {
    try {
      V.of(e).onPassSkipped?.(f);
    } catch (v) {
      i(H(v));
    }
  }
  function Jt(f, v) {
    try {
      V.of(e).onPassRouteRefused?.(f, v);
    } catch (k) {
      i(H(k));
    }
  }
  function ke(f, v) {
    try {
      V.of(e).onPassWithheld?.(f, v);
    } catch (k) {
      i(H(k));
    }
  }
  function at(f) {
    if (pe) return;
    pe = !0;
    let { restoredPlace: v, restoredPlaceAt: k } = V.of(e);
    if (!v) return;
    let G = v.passAt !== null && (k ?? Date.now()) >= v.passAt,
      K = G ? v.tail : v.cursor;
    if (((O = G ? 0 : v.turns), (Oe = O), (D = G), K !== null && f.some((w) => w.uuid === K)))
      o = K;
    let I = o !== void 0 ? "restored" : K === null ? "none_saved" : "not_in_transcript";
    (te = p(I)),
      t(
        `[extractMemories] (mcp) resumed from the previous worker: ${O} turn end(s) since its last pass${G ? " (the pass it had scheduled is counted as run)" : ""}; cursor ${wo[I]}`,
      );
  }
  function le(f, v) {
    let k = { turns: O, cursor: o ?? null, tail: f.at(-1)?.uuid ?? null, passAt: v };
    try {
      V.of(e).savePlace?.(k);
    } catch (G) {
      i(H(G));
    }
  }
  async function qe({
    context: f,
    appendSystemMessage: v,
    trigger: k,
    promptIndex: G,
    personPrompt: K,
    billing: I,
  }) {
    let { messages: w } = f,
      M = Dnn(),
      ne = M?.carryAcrossRestarts === !0 && k === void 0;
    if (M?.carryAcrossRestarts) at(w);
    let Q = Xil(w, o),
      Z = M ? Kjl(e) : void 0;
    if (Z === "account_denied" || Z === "code_off") {
      if (
        (t(
          `[extractMemories] skipping (mcp) \u2014 CCR withholds memory (${Z}); the cursor moves past these turns`,
        ),
        l("tengu_extract_memories_skipped_memory_withheld", {
          message_count: Q,
          trigger: p(k ?? "cadence"),
          reason: p(Z),
        }),
        _(w.at(-1)?.uuid),
        ne)
      )
        le(w, null);
      Jt(k ?? "cadence", Z);
      return;
    }
    if (n !== void 0 && n !== B()) (n = void 0), (g = 0);
    if (n === void 0 && eal(w, o, !!M, !!M && S("tengu_mellow_ember", !1) === !0)) {
      if (
        (t("[extractMemories] skipping \u2014 conversation already wrote to memory in this range"),
        _(w.at(-1)?.uuid),
        ne)
      )
        le(w, null);
      if ((l("tengu_extract_memories_skipped_direct_write", { message_count: Q }), M))
        Xt(k ?? "cadence");
      return;
    }
    let b = M ? ral(w, o) : void 0,
      de = M?.proseGate === "chat",
      lt = de ? Math.max(M.reviewWindow, b?.userTurns ?? 0) : 0,
      eo = de ? oal(w, M.minProseWords, lt) : nal(w, o),
      Ue = M && b ? Yil(de ? Lys(YCi(w, lt)) : b.proseWords) : void 0;
    if (!eo) {
      if ((t("[extractMemories] skipping \u2014 not enough user prose"), _(w.at(-1)?.uuid), ne))
        le(w, null);
      l("tengu_extract_memories_skipped_no_prose", {
        message_count: Q,
        prose_gate: me(M?.proseGate),
        prose_words_bucket: me(Ue),
      });
      return;
    }
    let Ge = M?.everyNTurns ?? S("tengu_bramble_lintel", null) ?? 1,
      Fe = Pwe(f),
      Ie = M ? Wt(M, I) : "run",
      _e = M ? tt(w, f.toolUseContext) : "off",
      dt = Ie === "skip" || _e === "stays_on";
    if (k === void 0) {
      if ((O++, O < Ge)) {
        if (M) {
          let T = O >= M.idleFlushMinTurns;
          if ((N(M, f, G, K, I, T), ne))
            le(
              w,
              T && M.idleFlushSeconds > 0 && !dt ? Date.now() + M.idleFlushSeconds * 1000 : null,
            );
        }
        return;
      }
    }
    let ct = O;
    if (((O = 0), ne)) le(w, Date.now());
    let { toolPermissionContext: ut } = f.toolUseContext.getAppState(),
      Ye = M ? void 0 : Mys(ut, uye());
    if (Ye !== void 0) {
      if (
        (t(`[extractMemories] skipping \u2014 ${Ppr(Ye)} would refuse memory writes`),
        l("tengu_extract_memories_skipped_permission_rule", { message_count: Q }),
        v !== void 0)
      ) {
        let T = Oys(e, Ye, Lu());
        if (T !== void 0) v(Mt(T, "warning"));
      }
      return;
    }
    let pt = {
      toolsReadAgain: h.has(f),
      chatWasCompacted: w.some(Ln),
      memorySnapshotShown: Bjl(uo(w)),
    };
    A = !0;
    let De = Date.now(),
      Ve,
      { taskRegistry: ze } = f.toolUseContext,
      Pe,
      Ke,
      ft,
      we = !1,
      Xe = 0,
      he = !1;
    try {
      if (M) {
        if (jfe() !== G) {
          t("[extractMemories] skipping (mcp) \u2014 a newer turn started");
          return;
        }
        if (PMt(ut)) {
          if (
            (t("[extractMemories] skipping (mcp) \u2014 tool calls are held until a person writes"),
            ke("tools_held"),
            ne)
          )
            le(w, null);
          return;
        }
        if (dt) {
          if (
            ((n = B()),
            t(
              `[extractMemories] skipping (mcp) \u2014 ${_e === "stays_on" ? "an advisor is on that the pass cannot withdraw" : "the turn was billed to Extra Usage and when_overage is 'skip'"}; these turns wait for the next pass`,
            ),
            ke(_e === "stays_on" ? "advisor_stays_on" : "overage_skip"),
            _e === "stays_on")
          )
            a("ccr_memory_extract", "advisor_stays_on");
          else
            l("tengu_extract_memories_skipped_overage", {
              message_count: Q,
              trigger: p(k ?? "cadence"),
              long_context_billed: I.longContextBilled,
              prose_words_bucket: me(Ue),
              own_words_turns: b?.ownWordsTurns,
            });
          if (ne) le(w, null);
          return;
        }
        let re =
            M.firstLook === void 0 ? "off" : Ie === "first_look" ? "enforce" : M.firstLook.mode,
          Ze =
            M.firstLook !== void 0 && re !== "off"
              ? sal({
                  config: M.firstLook,
                  messages: w,
                  sinceUuid: o,
                  window: M.reviewWindow,
                  signal: f.toolUseContext.abortController.signal,
                  credentials: f.toolUseContext.credentials,
                })
              : void 0;
        if (Ze !== void 0 && re === "enforce") {
          let R = await Ze;
          if (
            (t(
              `[extractMemories] first look (enforce, a "no" skips the pass) answered ${R.verdict} after ${R.durationMs}ms`,
            ),
            jfe() !== G)
          ) {
            (O = ct),
              t(
                "[extractMemories] skipping (mcp) \u2014 a newer turn started during the first look",
              );
            return;
          }
          if (PMt(f.toolUseContext.getAppState().toolPermissionContext)) {
            t("[extractMemories] skipping (mcp) \u2014 tool calls were held during the first look"),
              ke("tools_held");
            return;
          }
          if (
            ((V.of(e).startedPassTail = w.at(-1)?.uuid),
            R.verdict === "no" || R.verdict === "empty")
          ) {
            t(
              `[extractMemories] skipping (mcp) \u2014 the first look answered ${R.verdict}; these turns wait for the next pass`,
            ),
              l("tengu_extract_memories_skipped_first_look", {
                message_count: Q,
                trigger: p(k ?? "cadence"),
                overage_in_use: I.overageInUse,
                when_overage: p(Ie),
                first_look_verdict: p(R.verdict),
                first_look_model: an(R.model),
                first_look_ms: R.durationMs,
                first_look_input_chars: R.inputChars,
                first_look_user_turns: R.userTurns,
                prose_words_bucket: me(Ue),
                own_words_turns: b?.ownWordsTurns,
              });
            return;
          }
        }
        t(`[extractMemories] starting (mcp, ${k ?? "cadence"}) \u2014 ${Q} new messages`),
          (V.of(e).startedPassTail = w.at(-1)?.uuid);
        let He = 0,
          ye = Pd(f.toolUseContext.abortController);
        if (M.declareTask) (Pe = At(ze, ye)), (Ke = ye.signal);
        if (M.maxPassSeconds !== void 0)
          ft = setTimeout(() => {
            (we = !0), ye.abort(), a("ccr_memory_extract", "pass_time_limit");
          }, M.maxPassSeconds * 1000).unref();
        let yt = Ae?.servedTrial(M),
          Pt =
            Ae !== null && yt !== void 0
              ? await Ae.runTrial({
                  served: yt,
                  config: M,
                  context: f,
                  host: e,
                  sinceUuid: o,
                  drainSignal: j.signal,
                  parentAbort: ye,
                  promptIndex: G,
                  makeGate: Ut,
                })
              : void 0,
          je = M.staleNote ? Gjl(e) : void 0,
          et = aGn(w),
          wt = Ovn(e, uo(et), void 0, !1, !0),
          Re = wt.length === 0 ? et : [...et, ...wt.map((R) => zt(R))],
          vt = je ? CZi(je, uo(Re), Qjl) : "",
          Et = M.listingNote ? Xjl(e, uo(Re)) : { note: "", named: 0 },
          ao = qjl(e),
          xt = zjl(e),
          Tt = hvl(uo(Re)),
          lo = Ut(G, () => {
            He++;
          }),
          co = Date.now(),
          Ce = await Mae(
            e,
            ye,
            cL({
              promptMessages: [
                Be({ content: (xt ?? M.instruction) + vt + Et.note }),
                ...(_e === "off" ? [] : [_e]),
              ],
              cacheSafeParams: { ...Fe, forkContextMessages: Re },
              canUseTool: async (R, ...ho) => {
                let Ct = await lo(R, ...ho);
                if (Ct.behavior === "allow" && uBt.has(R.name)) Xe++;
                return Ct;
              },
              querySource: "extract_memories",
              forkLabel: "extract_memories",
              overrides: {
                mcpRequestMeta: Tgd({ citesEvent: tal(w, K), roleLine: Tt && y(Tt) }),
                abortController: ye,
                options: {
                  ...Fe.toolUseContext.options,
                  ccsSenderRun: cde(Re, Fe.toolUseContext.agentContext),
                },
              },
              skipTranscript: Ize() === void 0,
              maxTurns: M.maxTurns,
              skipCacheWrite: !0,
              ...(We() && {
                noServerToolCalls: {
                  onForcedNone: () =>
                    i(
                      Error(
                        "extractMemories: a request of the pass carried a tool or MCP servers that the API runs itself, so it allowed no tool calls and the pass can save nothing",
                      ),
                    ),
                },
              }),
            }),
          ),
          mo = Date.now() - co;
        he = we || Ke?.aborted === !0;
        let ie = await Ze;
        if (ie !== void 0 && re === "shadow")
          t(
            `[extractMemories] first look (shadow, the pass ran regardless) answered ${ie.verdict} after ${ie.durationMs}ms`,
          );
        let ae = Ce.messages;
        if (je) Vjl(e, je, ae);
        if (M.listingNote) Yjl(e, ae, ao);
        let po = Vt(ae),
          Me = U(
            ae.flatMap((R) =>
              R.type === "assistant" && Array.isArray(R.message.content) ? R.message.content : [],
            ),
            (R) => R.type === "tool_use" && uBt.has(R.name) && !po.has(R.id),
          ),
          Rt = Qil(ae),
          Se = Zil(ae) || (Me === 0 && (Rt || he)),
          fo = Se && Me === 0 ? g + 1 : 0;
        if (Me > 0 || (we && Xe > 0) || (He === 0 && !Se)) _(w.at(-1)?.uuid);
        else u(!Se, w.at(-1)?.uuid);
        if (
          (l("tengu_extract_memories_extraction", {
            mode: p("mcp"),
            trigger: p(k ?? "cadence"),
            account_memory_line_rendered: !1,
            every_n_turns: Ge,
            input_tokens: Ce.totalUsage.input_tokens,
            output_tokens: Ce.totalUsage.output_tokens,
            cache_read_input_tokens: Ce.totalUsage.cache_read_input_tokens,
            cache_creation_input_tokens: Ce.totalUsage.cache_creation_input_tokens,
            message_count: Q,
            parent_context_tokens: mp(w),
            compacted_in_fork: ae.some(Ln),
            turn_count: U(ae, (R) => R.type === "assistant"),
            written: Me,
            superseded_writes: He,
            instruction_source: p(xt === void 0 ? "env" : "memory_context"),
            stale_note_rendered: vt !== "",
            listing_additions: M.listingNote ? Et.named : void 0,
            review_unfinished: Se,
            unfinished_in_a_row: fo,
            reached_cap: Rt,
            duration_ms: mo,
            fork_model: an(f.toolUseContext.modelFacts.model),
            turns_since_last_pass: ct,
            prose_gate: p(M.proseGate),
            prose_words_bucket: me(Ue),
            user_turns: b?.userTurns,
            own_words_turns: b?.ownWordsTurns,
            own_words_chars: b?.ownWordsChars,
            task_notification_turns: b?.taskNotificationTurns,
            unstamped_turns: b?.unstampedTurns,
            overage_in_use: I.overageInUse,
            long_context_billed: I.longContextBilled,
            when_overage: p(Ie),
            first_look_mode: p(re),
            first_look_verdict: me(ie?.verdict),
            first_look_error: me(ie?.error),
            first_look_model: an(ie?.model),
            first_look_ms: ie?.durationMs,
            first_look_input_chars: ie?.inputChars,
            first_look_user_turns: ie?.userTurns,
            idle_flush_min_turns: M.idleFlushMinTurns,
            carry_across_restarts: M.carryAcrossRestarts,
            resumed_turns: Oe,
            resumed_pass_counted_run: D,
            resumed_cursor: te,
          }),
          c("ccr_memory_extract"),
          Le({
            outcome:
              Me > 0 ? "saved" : Se ? "unfinished" : He > 0 ? "writes_refused" : "nothing_to_save",
            trigger: k ?? "cadence",
            written: Me,
            durationMs: Date.now() - De,
            ...pt,
          }),
          Ae !== null && Pt !== void 0)
        )
          Ae.logPair(Pt, ae, k ?? "cadence", f.toolUseContext.modelFacts.model);
        return;
      }
      let T = Lu();
      t(`[extractMemories] starting \u2014 ${Q} new messages, memoryDir=${T}`);
      let ve = g4r(),
        Je = hPe() || ve,
        to = Dys(T, void 0, { fork: "extraction" }),
        oo = ROs(await R4n(T, xo().signal, f.toolUseContext.storageV5, { datesFirst: !0 })),
        ht = !1,
        Qe =
          ue?.isPromoterExtractorOn() === !0
            ? ue.typedTurnsInWindow(e, f.toolUseContext.session.id, w, o)
            : [],
        ro = Ot(Q, oo, Je, ve, ht) + (ue?.typedTurnsPromptBlock(Qe) ?? ""),
        Ne = ue !== null && Qe.length > 0 ? qb("extract_memories") : void 0,
        no = Ne === void 0 ? void 0 : ue?.registerExtractorFork(e, Ne, Qe);
      Ve = Ao(f.toolUseContext.readFileState, T);
      let ee = await cL({
        promptMessages: [Be({ content: ro })],
        cacheSafeParams: Fe,
        canUseTool: to,
        querySource: "extract_memories",
        forkLabel: "extract_memories",
        ...(Ne !== void 0 && { overrides: { agentId: Ne } }),
        skipTranscript: !0,
        maxTurns: 5,
        skipCacheWrite: S3n(),
        onMessage: Ve.onMessage,
      }).finally(() => no?.());
      _(w.at(-1)?.uuid);
      let ce = So(ee.messages, T),
        so = U(ee.messages, (re) => re.type === "assistant"),
        gt =
          ee.totalUsage.input_tokens +
          ee.totalUsage.cache_creation_input_tokens +
          ee.totalUsage.cache_read_input_tokens,
        io = gt > 0 ? ((ee.totalUsage.cache_read_input_tokens / gt) * 100).toFixed(1) : "0.0";
      if (
        (t(
          `[extractMemories] finished \u2014 ${ce.length} files written, cache: read=${ee.totalUsage.cache_read_input_tokens} create=${ee.totalUsage.cache_creation_input_tokens} input=${ee.totalUsage.input_tokens} (${io}% hit)`,
        ),
        ce.length > 0)
      )
        t(`[extractMemories] memories saved: ${ce.join(", ")}`);
      else t("[extractMemories] no memories saved this run");
      let Te = ce.filter((re) => Ht(re) !== _S),
        _t = U(Te, Kse);
      if (
        (l("tengu_extract_memories_extraction", {
          mode: p("file"),
          input_tokens: ee.totalUsage.input_tokens,
          output_tokens: ee.totalUsage.output_tokens,
          cache_read_input_tokens: ee.totalUsage.cache_read_input_tokens,
          cache_creation_input_tokens: ee.totalUsage.cache_creation_input_tokens,
          message_count: Q,
          parent_context_tokens: mp(w),
          compacted_in_fork: ee.messages.some(Ln),
          turn_count: so,
          files_written: ce.length,
          memories_saved: Te.length,
          team_memories_saved: _t,
          account_memory_line_rendered: ht,
          duration_ms: Date.now() - De,
        }),
        t(
          `[extractMemories] writtenPaths=${ce.length} memoryPaths=${Te.length} appendSystemMessage defined=${v != null}`,
        ),
        Te.length > 0)
      ) {
        let re = YDr(Te);
        (re.teamCount = _t), v?.(re);
      }
      if (ce.length > 0) await xpr(f.toolUseContext, Ft(ce));
      c("memory_extract");
    } catch (T) {
      if (((he = we || Ke?.aborted === !0), t(`[extractMemories] error: ${T}`), !he))
        l("tengu_extract_memories_error", {
          duration_ms: Date.now() - De,
          mode: p(M ? "mcp" : "file"),
        }),
          m(M ? "ccr_memory_extract" : "memory_extract", "agent_error");
      if (M) {
        if (Pe !== void 0 && !he) Sme(ze, Pe, "failed");
        if (
          (Le({
            outcome: he ? "unfinished" : "failed",
            trigger: k ?? "cadence",
            written: 0,
            durationMs: Date.now() - De,
            ...pt,
          }),
          we && Xe > 0)
        )
          _(w.at(-1)?.uuid);
        else u(!1, w.at(-1)?.uuid);
      }
      let ve = Ve?.completedWritePaths() ?? [];
      if (ve.length > 0)
        try {
          await xpr(f.toolUseContext, Ft(ve));
        } catch (Je) {
          t(
            `[extractMemories] could not queue the notice for writes that landed before the error: ${d(Je)}`,
          );
        }
    } finally {
      if (((A = !1), clearTimeout(ft), Pe !== void 0)) Sme(ze, Pe, he ? "killed" : "completed");
      let T = F;
      if (((F = void 0), T && Ge <= 1))
        t("[extractMemories] running trailing extraction for stashed context"),
          await qe({
            context: T.context,
            appendSystemMessage: T.appendSystemMessage,
            trigger: "trailing",
            promptIndex: T.promptIndex,
            personPrompt: T.personPrompt,
            billing: T.billing,
          });
      else if (T && M) N(M, T.context, T.promptIndex, T.personPrompt, T.billing);
    }
  }
  async function Qt(f, v) {
    if (f.toolUseContext.agentId) return;
    let k = J?.onTurnEnd(f, v);
    try {
      if (JMn() || Nt()) await Zt(f, v);
    } finally {
      await k;
    }
  }
  async function Zt(f, v) {
    oe();
    let k = f,
      G = { promptIndex: jfe(), personPrompt: Foe(), billing: It(k) },
      K = Dnn(),
      I = K !== null,
      w = (Z) => {
        if (K?.carryAcrossRestarts) at(k.messages), le(k.messages, Z);
      };
    if (I && (k1() || Ds() || oS())) {
      w(null);
      return;
    }
    let M = I && !ot(k) && tr(Y(k.toolUseContext), { name: nei }) !== null;
    if (I && !ot(k) && !M && S("tengu_belated_wren", !1) === !0) {
      let Z = B0(k.toolUseContext.abortController.signal);
      if (Z !== void 0) {
        if ((await Z, jfe() !== G.promptIndex || V.of(e).extractor === null)) return;
      }
      try {
        let { options: b } = k.toolUseContext;
        (k = {
          ...k,
          toolUseContext: {
            ...k.toolUseContext,
            options: {
              ...b,
              tools: b.refreshTools?.() ?? b.tools,
              mcpClients: [...xc(k.toolUseContext)],
            },
          },
        }),
          h.add(k);
      } catch (b) {
        i(H(b));
      }
    }
    let ne = I ? fBt(k.toolUseContext.options.mcpClients) : void 0,
      Q = iue(ne);
    if (I && !(Q && ot(k))) {
      let Z = Q && M,
        b = Q ? ne : void 0,
        de =
          b?.type === "pending"
            ? "connecting"
            : b?.type === "failed"
              ? b.errorCode === "CONNECT_TIMEOUT"
                ? "timed_out"
                : "failed"
              : b?.type === "needs-auth"
                ? "needs_auth"
                : b?.type === "connected" && b.toolsListError !== void 0
                  ? "tools_not_listed"
                  : void 0;
      if (
        (t(
          `[extractMemories] skipping (mcp) \u2014 ${Z ? "a deny rule holds CCR memory server's write tool" : de ? `CCR memory server is not ready (${de})` : "CCR memory server not mounted, turned off, or it lists no write tool"}`,
        ),
        Z)
      )
        ke("deny_rule");
      else if (de) ke("server_not_ready", de);
      w(null);
      return;
    }
    if (I && ad() && AGn(k.toolUseContext.options.tools.filter((Z) => mt(Z, nei))).length === 0) {
      t(
        "[extractMemories] skipping (mcp) \u2014 coordinator mode: the write tool is held on the memory server's word alone",
      ),
        w(null);
      return;
    }
    if (!I && !S("tengu_passport_quail", !1) && !Nt()) return;
    if (!I && !aw()) {
      if (cye()) o = k.messages.at(-1)?.uuid ?? o;
      return;
    }
    if (!I && $Pe()) return;
    if (Xo() !== null) return;
    if (A) {
      if (
        (t("[extractMemories] extraction in progress \u2014 stashing for trailing run"),
        l("tengu_extract_memories_coalesced", {}),
        (F = { context: k, appendSystemMessage: v, ...G }),
        K)
      )
        w(
          (K.everyNTurns <= 1 || K.idleFlushSeconds > 0) &&
            Wt(K, G.billing) !== "skip" &&
            tt(k.messages, k.toolUseContext) !== "stays_on"
            ? Date.now() + K.idleFlushSeconds * 1000
            : null,
        );
      return;
    }
    await qe({ context: k, appendSystemMessage: v, ...G });
  }
  let ge = V.of(e);
  (ge.extractor = (f, v) => se(Qt(f, v))),
    (ge.drainer = async (f = 60000) => {
      let v = Date.now() + f;
      j.abort(), fe(), J?.disarmIdleFlush();
      while (r.size > 0 && Date.now() < v)
        await Promise.race([
          Promise.all(r).catch(() => {}),
          new Promise((k) => setTimeout(k, v - Date.now()).unref()),
        ]),
          fe();
    }),
    (ge.disarm = () => {
      (ge.extractor = null), (F = void 0), oe(), J?.disarmIdleFlush();
    }),
    (ge.owedWithin = (f) =>
      r.size > 0 ||
      (q?.timer !== void 0 && q.promptIndex === jfe() && q.dueAt - performance.now() <= f)),
    (ge.placeNow = () => ({ turns: O, cursor: o ?? null }));
}
function Nt() {
  return ue !== null && ue.EXTRACTOR_RUNS_FOR_PROMOTER && ue.isPromoterExtractorOn();
}
function cWd(e) {
  return be !== null && be.isLaptopExtractDispatched(e);
}
function uWd(e) {
  return be !== null && be.isLaptopExtractSync(e);
}
async function fWd(e, r) {
  await V.of(e.toolUseContext.session.host).extractor?.(e, r);
}
async function pWd(e, r) {
  await V.of(e).drainer(r);
}
function bo(e) {
  V.of(e).disarm();
}
function mWd(e, r) {
  let o = V.of(e);
  (o.restoredPlace = kgd(r)), (o.restoredPlaceAt = Date.now());
}
function VCi(e, r) {
  V.of(e).savePlace = r;
}
function $t(e, r) {
  return V.of(e).owedWithin(r);
}
function qCi(e, r) {
  if (r === void 0 || r.passAt === null) return null;
  if ($t(e, Number.NEGATIVE_INFINITY)) return null;
  if (V.of(e).startedPassTail === r.tail) return null;
  let o = V.of(e).placeNow?.();
  if (r.tail !== null && o?.cursor === r.tail) return null;
  let n = $t(e, 1 / 0);
  return (
    bo(e), { place: { ...r, ...o, passAt: null }, timerArmed: n, pastDue: Date.now() >= r.passAt }
  );
}
export { xpr, Ppr, Oys, Iys, Mys, Fpt, Dys, KCi, cWd, uWd, fWd, pWd, mWd, VCi, qCi };
