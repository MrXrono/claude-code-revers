// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sl, SF, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, M, x, j, I, u, pt, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { Iae } from "/$bunfs/root/chunk-dp4gr656.js";
import { ol, Tu } from "/$bunfs/root/chunk-amve48s7.js";
import { Ew } from "/$bunfs/root/chunk-t20x3018.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { nr, wF, gX, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me, Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rd } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { S, Vt, nY, fYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { qss, kS } from "/$bunfs/root/chunk-16659z4r.js";
import { wH } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Kh, Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { zBt, clo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { If } from "/$bunfs/root/chunk-4he3ta8c.js";
import { y_ } from "/$bunfs/root/chunk-ckpg1crf.js";
import { WC } from "/$bunfs/root/chunk-mk7zm5hs.js";
import { Zbe, Xm, IRn, KYe, VYe } from "/$bunfs/root/chunk-xej8keg9.js";
import { n9n } from "/$bunfs/root/chunk-8k0va0wg.js";
import { t3, _he, ZKl, cGs, eVl, tVl } from "/$bunfs/root/chunk-h6e6qcxv.js";
import { Jq, i$, Uhe } from "/$bunfs/root/chunk-cm7q9ne9.js";
import { j9e } from "/$bunfs/root/chunk-8t269xcn.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var tT = "GetTask",
  pql =
    ". GetTask is not a tool you can call. A background command's or task's result reaches you by itself when it finishes, unless the message that started it said otherwise, so you don't need to check on it.";
var Zoa = [
    "<tool_use_error>Error: No such tool available: GetTask. GetTask is not a tool you can call. A background command's or task's result reaches you by itself when it finishes, unless the message that started it said otherwise, so you don't need to check on it.</tool_use_error>",
    "<tool_use_error>Error: No such tool available: GetTask. GetTask is not a tool you can call. A background command's result reaches you by itself when it finishes, unless the message that started it said otherwise, so you don't need to check on it.</tool_use_error>",
  ],
  q9t = "Repeated GetTask call; not answered again.";
function era() {
  return s.CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS ?? n9n;
}
function P0t() {
  return S("tengu_tidy_sloth", !0);
}
function IGs() {
  return era() > 0 && S("tengu_lonely_heron", !0);
}
var MGs = {
    memory_pressure: "stopped because the system is running low on memory",
    deadline: "stopped after reaching its background time limit",
  },
  vXn = {
    memory_pressure:
      "This is not a failure of the command. Claude Code stopped it because the system was critically low on memory while the session was idle, which says nothing about the command or its own memory use, so there is nothing in it to debug. Do not start it again on your own, even if the work seems to need it: memory may still be short. Report what was stopped and why, and start it again only when asked. The user can turn this behavior off by starting Claude Code with CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP=1 in its environment; setting it from a shell command has no effect.",
    deadline:
      "If the work in progress still needs it, start it again with `run_in_background` and a longer `timeout`. If it already had the longest `timeout` allowed, do not restart it. Either way, report that it was stopped.",
  };
var Oe = 12000,
  EXn = 4 * Oe,
  Ie = "gettask_",
  EUo = 2,
  Et = f(() => u({ roundLayout: x(EUo) }));
function mql(e) {
  return Et().safeParse(e).success;
}
var oe = { taskId: o(), statusMessage: o(), createdAt: o(), lastUpdatedAt: o() },
  tra = f(() =>
    u({
      type: x("image"),
      source: u({
        type: x("base64"),
        media_type: j(["image/jpeg", "image/png", "image/gif", "image/webp"]),
        data: o(),
      }),
    }),
  ),
  nra = f(() =>
    jo("status", [
      u({ ...oe, status: x("working") }),
      u({
        ...oe,
        status: x("completed"),
        result: u({ content: I(pt([u({ type: x("text"), text: o() }), tra()])), isError: M() }),
      }),
      u({ ...oe, status: x("failed"), error: u({ code: T(), message: o() }) }),
      u({ ...oe, status: x("cancelled") }),
    ]),
  );
function DGs(e) {
  let n = clo(e);
  return k(n) && typeof n.taskId === "string" ? n.taskId : void 0;
}
function ZWe(e) {
  let n = nra().safeParse(clo(e));
  return n.success ? n.data : null;
}
function TXn(e) {
  return y(At(e));
}
function LGs(e) {
  let n = ZWe(e);
  return n !== null && rra(n).length > 0;
}
function ora(e) {
  if (zBt(e)) {
    let n = Re(e.mcpTaskSnapshot);
    return n === e.mcpTaskSnapshot ? e : { ...e, mcpTaskSnapshot: n };
  }
  return Re(e);
}
function Re(e) {
  if (!LGs(e) || e.status !== "completed") return e;
  return {
    ...e,
    result: {
      ...e.result,
      content: e.result.content.map((n) =>
        n.type === "image" ? { type: "text", text: "[image]" } : n,
      ),
    },
  };
}
function rra(e) {
  return e.status === "completed" ? e.result.content.filter((n) => n.type === "image") : [];
}
function At(e) {
  let { taskId: n, statusMessage: r, createdAt: l, lastUpdatedAt: a } = e;
  switch (e.status) {
    case "working":
      return { taskId: n, status: "working", statusMessage: r, createdAt: l, lastUpdatedAt: a };
    case "completed":
      return {
        taskId: n,
        status: "completed",
        statusMessage: r,
        createdAt: l,
        lastUpdatedAt: a,
        result: {
          content: e.result.content.flatMap((m) =>
            m.type === "text" ? [{ type: m.type, text: m.text }] : [],
          ),
          isError: e.result.isError,
        },
      };
    case "failed":
      return {
        taskId: n,
        status: "failed",
        statusMessage: r,
        createdAt: l,
        lastUpdatedAt: a,
        error: { code: e.error.code, message: e.error.message },
      };
    case "cancelled":
      return { taskId: n, status: "cancelled", statusMessage: r, createdAt: l, lastUpdatedAt: a };
  }
}
function Rt(e) {
  return e === ""
    ? ""
    : ` Output is being written to ${e}; use ${xe} on that path for interim output.`;
}
function pe(e, n) {
  return n === "" ? "" : ` ${e}: ${n}`;
}
var Pe =
    "between your tool calls if you are still working, or by starting a new turn if you have already replied",
  Ot = "Its result is delivered to the agent that started it, not to you.",
  Ct = `Do not call ${tT} again for this task: when the command finishes, its result is delivered to you automatically \u2014 ${Pe} (usually as a ${tT} result, otherwise as a task notification). If that result is all you are waiting for, end your turn; otherwise continue with other work.`,
  Pt = `Do not call ${tT} again for this task: if the command finishes while you are still working, its result is delivered to you automatically between your tool calls (usually as a ${tT} result, otherwise as a task notification). If you need that result before you reply and nothing else is left to do, wait with one foreground shell command that blocks until the output file shows what you need; otherwise continue with other work.`;
function SUr() {
  return wF() || gX();
}
function FEn() {
  return SUr() && !P0t();
}
function Me() {
  return `If you still need its result and have other work, keep working \u2014 it reaches you between your tool calls if it exits in time; if waiting for it is all that is left, wait with one foreground shell command that blocks until the output file shows what you need, rather than checking on it repeatedly. Next time, run a command you must wait on in the foreground (with a timeout of up to ${Math.floor(_he() / 60000)} minutes) and keep the background for work you can start and forget.`;
}
function Mt() {
  return `Its result reaches you only if it finishes while you are still working: it is terminated when you give your final response, and nothing can follow that. ${Me()}`;
}
function wUr(e, n, { backgroundedByUser: r = !1, ending: l } = {}) {
  let a =
      l === "final_response"
        ? Me()
        : Ew()
          ? "If it finishes while you are still working, its result is delivered to you automatically between your tool calls, so there is no need to check whether it is done or to sleep; if you need its result before you reply, wait with one foreground shell command that blocks until the output file shows what you need."
          : r
            ? "Its result is delivered to you automatically when it finishes; carry on without waiting for it."
            : `When it finishes, its result is delivered to you automatically \u2014 ${Pe} \u2014 so there is no need to check whether it is done or to sleep; if that result is all you are waiting for, end your turn.`,
    m = { resultType: "task", taskId: e, status: "working", statusMessage: `${n} ${a}` };
  return y(m);
}
function ae(e) {
  return new Date(e).toISOString();
}
function sra({ content: e, omittedBytes: n }, r) {
  let l = Sl(e, Oe),
    a = n > 0 || l.length < e.length,
    m = l.replace(/^\n+/, "").trimEnd();
  return a
    ? `${Tu(ol(e), m)}[\u2026 earlier output omitted; full output: ${r}]
${m}`
    : m;
}
function TUo({
  taskId: e,
  outcome: n,
  exitCode: r,
  startTime: l,
  endTime: a,
  outputFile: m,
  output: h,
  stopCause: d,
  stopExplanation: g,
  endNote: _,
}) {
  let b = { createdAt: ae(l), lastUpdatedAt: ae(a) };
  if (n === "killed") {
    let D = d ? `${MGs[d]}. ${g ?? vXn[d]}` : "stopped before it completed.";
    return {
      taskId: e,
      status: "cancelled",
      statusMessage: `The command was ${D}${pe("Output so far", m)}`,
      ...b,
    };
  }
  let E = [h ? sra(h, m) : "", _?.note].filter(Boolean).join(`

`);
  return {
    taskId: e,
    status: "completed",
    statusMessage:
      r === void 0
        ? `Exited; the exit code is not known.${pe("Full output", m)}`
        : `Exited with code ${r}.${pe("Full output", m)}`,
    ...b,
    result: { content: E ? [{ type: "text", text: E }] : [], isError: n === "failed" },
  };
}
function hql(e) {
  switch (e) {
    case "pending":
    case "running":
    case "paused":
      return "working";
    case "completed":
    case "failed":
      return "completed";
    case "killed":
      return "cancelled";
  }
}
function gql(e, n, r) {
  switch (e.status) {
    case "pending":
    case "running":
    case "paused":
      return {
        taskId: e.id,
        status: "working",
        statusMessage: `Still running.${Rt(e.outputFile)} ${r === "other_agent" ? Ot : r ? Mt() : Ew() ? Pt : Ct}`,
        createdAt: ae(e.startTime),
        lastUpdatedAt: ae(e.startTime),
      };
    case "completed":
    case "failed":
      return TUo({
        taskId: e.id,
        outcome: e.status,
        exitCode: e.isAdopted ? void 0 : e.result?.code,
        startTime: e.startTime,
        endTime: e.endTime ?? e.startTime,
        outputFile: e.outputFile,
        output: n,
      });
    case "killed":
      return TUo({
        taskId: e.id,
        outcome: "killed",
        exitCode: void 0,
        startTime: e.startTime,
        endTime: e.endTime ?? e.startTime,
        outputFile: e.outputFile,
        output: void 0,
      });
  }
}
function yql(e) {
  return `${Ie}${e.replaceAll("-", "")}`;
}
function bUr(e) {
  return typeof e === "string" && e.startsWith(Ie);
}
function AUo() {
  return S("tengu_jiggly_mochi", !1);
}
function $En() {
  return S("tengu_velvet_panda", !0);
}
function ira() {
  return $En() && S("tengu_bubbly_meteor", !0);
}
function CUo() {
  return $En() && S("tengu_mellow_minsky", !0);
}
function kUr(e) {
  return e && !gX() && ira();
}
var bhe = ":inner",
  O0t = ":preamble-";
function Y9t(e) {
  let n = e.indexOf(O0t);
  return n === -1 ? e : e.slice(0, n);
}
function Zot(e) {
  if (e === void 0) return;
  let n = Y9t(e);
  return n.endsWith(bhe) ? void 0 : Ce(n);
}
var Lt = new Set([1]),
  Bt = new Set(["plugin"]),
  Nt = /^[ \t]*<claude-code-hint[ \t][^>\r\n]*\/>[ \t]*$/,
  Be = 1024,
  Dt = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}@[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/,
  Ft = /(\w+)=(?:"([^"]*)"|([^\s/>]+))/g,
  G = "<claude-code-hint";
function RUo(e, n) {
  if (!e.includes(G)) return { hints: [], stripped: e };
  let r = Wt(n),
    l = [],
    a = Ne(e, (h, d) => {
      if (h.length > Be) {
        t("[claudeCodeHints] dropped over-long hint line");
        return;
      }
      let g = jt(d),
        _ = Number(g.v),
        { type: b, value: E } = g;
      if (!Lt.has(_)) {
        t(`[claudeCodeHints] dropped hint with unsupported v=${g.v}`);
        return;
      }
      if (!b || !Bt.has(b)) {
        t(`[claudeCodeHints] dropped hint with unsupported type=${b}`);
        return;
      }
      if (!E) {
        t("[claudeCodeHints] dropped hint with empty value");
        return;
      }
      if (b === "plugin" && !Dt.test(E)) {
        t("[claudeCodeHints] dropped plugin hint whose value is not name@marketplace");
        return;
      }
      l.push({ v: _, type: b, value: E, sourceCommand: r });
    }),
    m =
      l.length > 0 || a !== e
        ? a.replace(
            /\n{3,}/g,
            `

`,
          )
        : a;
  return { hints: l, stripped: m };
}
function AXn(e) {
  if (!e.includes(G)) return e;
  return Ne(e).replace(
    /\n{3,}/g,
    `

`,
  );
}
function HGs(e) {
  if (e.length > Be || !e.includes(G)) return !1;
  return Nt.test(e);
}
function ert(e) {
  if (!e.includes(G)) return e;
  return e
    .split(`
`)
    .filter((n) => !HGs(n.trim()))
    .join(`
`);
}
function fe(e) {
  return e === 32 || e === 9;
}
function Le(e) {
  return e === 8232 || e === 8233;
}
function $t(e) {
  let n = [],
    r = e.indexOf(G);
  while (r !== -1) {
    let l = e.indexOf(">", r);
    if (l === -1) break;
    let a = l + 1;
    while (fe(e.charCodeAt(a))) a++;
    if (e[l - 1] === "/" && (a === e.length || Le(e.charCodeAt(a))))
      for (let m = r; m !== -1 && m < l; m = e.indexOf(G, m + G.length)) {
        let h = m + G.length + 1,
          d = m;
        while (fe(e.charCodeAt(d - 1))) d--;
        if (fe(e.charCodeAt(h - 1)) && h < l && (d === 0 || Le(e.charCodeAt(d - 1)))) {
          n.push({ start: d, end: a, body: e.slice(h, l - 1) });
          break;
        }
      }
    r = e.indexOf(G, l + 1);
  }
  return n;
}
function Ne(e, n) {
  let r = "",
    l = 0,
    a = 0,
    m = -2,
    h = -2;
  for (let d = e.indexOf(G); d !== -1; d = e.indexOf(G, a)) {
    let g = e.slice(a, d),
      _ =
        a +
        Math.max(
          g.lastIndexOf(`
`),
          g.lastIndexOf("\r"),
        ) +
        1;
    if (m !== -1 && m < d)
      m = e.indexOf(
        `
`,
        d,
      );
    if (h !== -1 && h < d) h = e.indexOf("\r", d);
    let b = Math.min(m === -1 ? e.length : m, h === -1 ? e.length : h),
      E = e.slice(_, b);
    for (let D of $t(E))
      (r += e.slice(l, _ + D.start)), (l = _ + D.end), n?.(E.slice(D.start, D.end), D.body);
    a = b;
  }
  return r + e.slice(l);
}
function jt(e) {
  let n = {};
  for (let r of e.matchAll(Ft)) n[L(r, 1)] = r[2] ?? r[3] ?? "";
  return n;
}
function Wt(e) {
  let n = e.trim(),
    r = n.search(/\s/);
  return r === -1 ? n : n.slice(0, r);
}
function I0t() {
  return kS() && !If().backgroundDeadlineDisabled;
}
function ara() {
  return I0t() && S("tengu_cosmic_shore", !0);
}
function _ql() {
  return S("tengu_woolly_toast", !1);
}
var Ut = 600000;
function M0t() {
  return Math.min(
    wF()
      ? Math.max(Ut, t3())
      : tVl(De(ZKl, "tengu_rustling_gizmo", () => Vt("tengu_rustling_gizmo", 0))),
    j0e(),
  );
}
function j0e() {
  return eVl(De(cGs, "tengu_crispy_glade", () => Vt("tengu_crispy_glade", 0)));
}
function lra(e) {
  return ara() ? xUo(e) : void 0;
}
function xUo(e) {
  return Math.min(e ?? M0t(), j0e());
}
function vUr(e) {
  let n = lra(void 0);
  return n === void 0
    ? void 0
    : `If it is still running after ${Mn(n, { hideTrailingZeros: !0 })} in the background${e && CUo() ? " (plus the timeout it was started with, up to the background maximum)" : ""}, it will be stopped${Ew() ? "" : " and you will be notified"}.`;
}
function EUr() {
  return I0t()
    ? `Set to true to run this command in the background. With it, \`timeout\` limits how long the command may run in the background before it is stopped (default ${M0t()} ms, max ${j0e()} ms).`
    : "Set to true to run this command in the background.";
}
function TUr() {
  if (!I0t()) return "";
  let e = M0t(),
    n = j0e(),
    r = n < cGs ? `${Math.round(n / 60000)} minutes` : `${Math.round(n / 3600000)} hours`;
  return ` With \`run_in_background\` the timeout is instead how long the command may run in the background (default ${e}ms / ${Math.round(e / 60000)} minutes, max ${n}ms / ${r}); at that limit it is stopped${j9e() ? "" : " and you are notified"}.`;
}
function Sql() {
  let e = j0e();
  return e < cGs
    ? `${vXn.deadline} The longest \`timeout\` allowed in this session is ${e} ms (${Math.round(e / 60000)} minutes).`
    : vXn.deadline;
}
function De(e, n, r) {
  if (!I0t() || !qss()) return e;
  let l = nY(n) === void 0,
    a = r();
  if (typeof a === "number" && Number.isInteger(a) && a % 60000 === 0 && a >= 300000 && a <= e)
    return a;
  if (l && a !== 0)
    J("warn", "background_limit_flag_ignored", {
      flag: n,
      code_limit_ms: e,
      ...(typeof a === "number" && Number.isFinite(a)
        ? { value: a }
        : { value_type: a === null ? "null" : typeof a }),
    });
  return e;
}
var Ht = [
    "vcs",
    "github_cli",
    "network",
    "lang_runtime",
    "package_manager",
    "build_test",
    "file_read",
    "file_search",
    "text_transform",
    "fs_mutation",
    "shell_builtin",
    "process_system",
    "container_infra",
    "document_media",
    "db_client",
    "claude_cli",
    "other",
    "unparsed",
  ],
  ye = {
    vcs: ["git", "hg", "svn"],
    github_cli: ["gh"],
    network: ["curl", "wget", "ssh", "scp", "rsync", "ping", "nc", "dig", "nslookup"],
    lang_runtime: [
      "python",
      "node",
      "bun",
      "deno",
      "ruby",
      "perl",
      "php",
      "java",
      "Rscript",
      "swift",
      "tsx",
      "ts-node",
      "bash",
      "sh",
      "zsh",
      "pwsh",
    ],
    package_manager: [
      "npm",
      "npx",
      "bunx",
      "pip",
      "uv",
      "uvx",
      "poetry",
      "yarn",
      "pnpm",
      "cargo",
      "go",
      "gradle",
      "gradlew",
      "mvn",
      "nuget",
      "brew",
      "apt",
      "apt-get",
      "apk",
      "conda",
      "gem",
      "composer",
      "nix",
      "nix-shell",
      "nix-build",
      "nix-env",
    ],
    build_test: [
      "make",
      "cmake",
      "bazel",
      "tsc",
      "jest",
      "vitest",
      "pytest",
      "eslint",
      "prettier",
      "ruff",
      "mypy",
      "vite",
      "webpack",
      "nx",
      "turbo",
      "xcodebuild",
      "dotnet",
      "msbuild",
      "gcc",
      "clang",
      "rustc",
    ],
    file_read: [
      "cat",
      "head",
      "tail",
      "less",
      "more",
      "wc",
      "stat",
      "file",
      "strings",
      "od",
      "hexdump",
      "xxd",
      "base64",
      "sha256sum",
      "sha1sum",
      "md5sum",
      "shasum",
      "diff",
      "cmp",
      "comm",
      "readlink",
      "realpath",
      "basename",
      "dirname",
    ],
    file_search: [
      "ls",
      "find",
      "fd",
      "tree",
      "grep",
      "egrep",
      "fgrep",
      "rg",
      "ag",
      "which",
      "whereis",
      "locate",
      "du",
    ],
    text_transform: [
      "sed",
      "awk",
      "gawk",
      "jq",
      "yq",
      "cut",
      "tr",
      "sort",
      "uniq",
      "paste",
      "column",
      "fold",
      "fmt",
      "rev",
      "tac",
      "nl",
      "expand",
      "unexpand",
      "numfmt",
      "iconv",
      "xargs",
    ],
    fs_mutation: [
      "mkdir",
      "touch",
      "rm",
      "rmdir",
      "mv",
      "cp",
      "ln",
      "chmod",
      "chown",
      "chgrp",
      "tar",
      "zip",
      "unzip",
      "gzip",
      "gunzip",
      "tee",
      "install",
      "truncate",
      "patch",
    ],
    shell_builtin: [
      "echo",
      "printf",
      "cd",
      "pwd",
      "export",
      "source",
      "true",
      "false",
      "test",
      "sleep",
      "date",
      "env",
      "set",
      "unset",
      "read",
      "exit",
      "wait",
      "eval",
      "exec",
      "trap",
      "alias",
      "type",
      "seq",
      "yes",
      "printenv",
    ],
    process_system: [
      "ps",
      "pgrep",
      "pkill",
      "kill",
      "killall",
      "lsof",
      "netstat",
      "ss",
      "df",
      "free",
      "uname",
      "id",
      "whoami",
      "hostname",
      "uptime",
      "nproc",
      "top",
      "htop",
      "timeout",
      "nohup",
      "sudo",
      "time",
      "watch",
      "crontab",
      "systemctl",
      "ulimit",
    ],
    container_infra: [
      "docker",
      "docker-compose",
      "podman",
      "kubectl",
      "helm",
      "terraform",
      "aws",
      "gcloud",
      "gsutil",
      "az",
      "vercel",
      "flyctl",
      "heroku",
    ],
    document_media: [
      "libreoffice",
      "soffice",
      "pandoc",
      "ffmpeg",
      "ffprobe",
      "convert",
      "magick",
      "pdftotext",
      "qpdf",
    ],
    db_client: ["sqlite3", "psql", "mysql", "mongosh", "redis-cli", "duckdb"],
    claude_cli: ["claude"],
  },
  Se = Object.fromEntries(
    Ht.flatMap((e) =>
      (Object.hasOwn(ye, e) ? ye[e] : []).map((r) => [r, { argv0: r, commandClass: e }]),
    ),
  ),
  Fn = Object.keys(Se),
  Fe = {
    python3: "python",
    python2: "python",
    pip3: "pip",
    nodejs: "node",
    gmake: "make",
    gsed: "sed",
    ggrep: "grep",
    ".": "source",
  },
  $e = {
    git: [
      "status",
      "diff",
      "log",
      "show",
      "add",
      "commit",
      "push",
      "pull",
      "fetch",
      "checkout",
      "switch",
      "branch",
      "merge",
      "rebase",
      "stash",
      "clone",
      "remote",
      "tag",
      "reset",
      "restore",
      "rev-parse",
      "config",
      "worktree",
      "cherry-pick",
      "blame",
      "grep",
      "ls-files",
      "apply",
      "am",
      "init",
      "mv",
      "rm",
      "describe",
      "submodule",
      "bisect",
      "revert",
      "clean",
      "ls-remote",
      "symbolic-ref",
      "merge-base",
      "cat-file",
      "format-patch",
    ],
    gh: [
      "pr",
      "issue",
      "repo",
      "run",
      "workflow",
      "release",
      "api",
      "auth",
      "search",
      "gist",
      "label",
      "secret",
      "variable",
      "codespace",
      "browse",
      "status",
      "extension",
      "cache",
    ],
    npm: [
      "install",
      "ci",
      "run",
      "test",
      "start",
      "build",
      "exec",
      "publish",
      "init",
      "ls",
      "list",
      "view",
      "outdated",
      "update",
      "uninstall",
      "link",
      "pack",
      "audit",
      "version",
    ],
    pnpm: ["install", "add", "run", "test", "exec", "dlx", "build", "update", "remove", "list"],
    yarn: [
      "install",
      "add",
      "run",
      "test",
      "build",
      "remove",
      "upgrade",
      "workspace",
      "workspaces",
      "dlx",
    ],
    pip: ["install", "uninstall", "list", "show", "freeze", "download", "wheel", "check", "index"],
    uv: [
      "run",
      "pip",
      "sync",
      "lock",
      "add",
      "remove",
      "venv",
      "tool",
      "python",
      "init",
      "build",
      "publish",
      "tree",
    ],
    cargo: [
      "build",
      "test",
      "run",
      "check",
      "clippy",
      "fmt",
      "add",
      "install",
      "update",
      "doc",
      "bench",
      "clean",
      "publish",
      "tree",
      "metadata",
      "nextest",
    ],
    go: [
      "build",
      "test",
      "run",
      "mod",
      "get",
      "vet",
      "fmt",
      "install",
      "generate",
      "env",
      "list",
      "tool",
      "version",
      "work",
    ],
    docker: [
      "build",
      "run",
      "exec",
      "ps",
      "images",
      "pull",
      "push",
      "compose",
      "logs",
      "stop",
      "rm",
      "rmi",
      "inspect",
      "tag",
      "login",
      "system",
      "volume",
      "network",
      "cp",
      "start",
      "kill",
    ],
    kubectl: [
      "get",
      "describe",
      "apply",
      "delete",
      "logs",
      "exec",
      "port-forward",
      "rollout",
      "scale",
      "config",
      "create",
      "patch",
      "edit",
      "top",
      "cp",
      "wait",
      "annotate",
      "label",
      "explain",
      "api-resources",
      "version",
      "cluster-info",
      "auth",
      "debug",
      "events",
      "diff",
      "kustomize",
      "replace",
      "expose",
      "run",
      "set",
      "cordon",
      "drain",
      "taint",
      "uncordon",
      "attach",
      "proxy",
      "certificate",
      "completion",
      "plugin",
    ],
  },
  zt = [
    "view",
    "list",
    "create",
    "edit",
    "comment",
    "checks",
    "status",
    "diff",
    "merge",
    "close",
    "reopen",
    "review",
    "checkout",
    "ready",
    "download",
    "upload",
    "watch",
    "rerun",
    "cancel",
    "delete",
    "clone",
    "fork",
    "sync",
    "login",
    "logout",
    "token",
    "set",
    "get",
  ],
  rt = {
    sudo: ["-u", "-g", "-U", "-p", "-C", "-D", "-h", "-r", "-t"],
    doas: ["-u", "-C"],
    env: ["-u", "-C", "-S", "--unset", "--chdir"],
    time: ["-f", "-o", "--format", "--output"],
    nice: ["-n", "--adjustment"],
    nohup: [],
    timeout: ["-k", "-s", "--kill-after", "--signal"],
    command: [],
    builtin: [],
    noglob: [],
    xargs: [
      "-n",
      "-I",
      "-P",
      "-d",
      "-L",
      "-s",
      "-a",
      "-E",
      "--max-args",
      "--max-procs",
      "--delimiter",
      "--arg-file",
      "--replace",
    ],
    stdbuf: ["-i", "-o", "-e", "--input", "--output", "--error"],
    caffeinate: ["-w", "-t"],
  },
  Kt = 4,
  Gt = {
    git: ["-C", "-c", "--git-dir", "--work-tree", "--namespace", "--exec-path"],
    gh: ["-R", "--repo"],
    docker: ["-H", "--host", "--context", "-c", "--config", "-l", "--log-level"],
    kubectl: ["-n", "--namespace", "--context", "--kubeconfig", "--cluster", "-o"],
    npm: ["--prefix", "-w", "--workspace"],
    cargo: ["--manifest-path", "--config", "-Z"],
    go: ["-C"],
    uv: ["--directory", "--project", "--python"],
  },
  ve = ["runs_tests", "builds", "lints", "installs_packages", "serves_or_watches"],
  PUo = [
    "python",
    "node",
    "shell_script",
    "other_runtime",
    "compiled_lang",
    "os_packages",
    "browser",
    "office",
    "typeset",
    "pdf",
    "ocr",
    "image",
    "audio_video",
    "archive",
    "file_change",
    "wait",
    "shell_word",
    "vcs",
    "github_cli",
    "network",
    "file_read",
    "file_search",
    "text_transform",
    "process_system",
    "container_infra",
    "db_client",
    "claude_cli",
    "other",
    ...ve,
    "starts_background_job",
    "searches_whole_disk",
    "python_inline",
    "incomplete",
    "unparsed",
  ],
  Yt = {
    vcs: "vcs",
    github_cli: "github_cli",
    network: "network",
    file_read: "file_read",
    file_search: "file_search",
    text_transform: "text_transform",
    fs_mutation: "file_change",
    shell_builtin: "shell_word",
    process_system: "process_system",
    container_infra: "container_infra",
    db_client: "db_client",
    claude_cli: "claude_cli",
  },
  ot = {
    python: [
      "python",
      "ipython",
      "pip",
      "pipx",
      "uv",
      "uvx",
      "poetry",
      "pipenv",
      "pdm",
      "hatch",
      "conda",
      "mamba",
      "micromamba",
      "virtualenv",
      "pytest",
      "py.test",
      "tox",
      "nox",
      "coverage",
      "ruff",
      "mypy",
      "pyright",
      "black",
      "flake8",
      "pylint",
      "isort",
      "pre-commit",
      "jupyter",
      "uvicorn",
      "gunicorn",
      "streamlit",
      "flask",
      "pyinstaller",
      "ty",
      "basedpyright",
      "dmypy",
      "behave",
      "django-admin",
      "fastapi",
      "maturin",
    ],
    node: [
      "node",
      "bun",
      "deno",
      "tsx",
      "ts-node",
      "npm",
      "npx",
      "bunx",
      "yarn",
      "pnpm",
      "corepack",
      "tsc",
      "jest",
      "vitest",
      "mocha",
      "cypress",
      "eslint",
      "prettier",
      "biome",
      "stylelint",
      "vite",
      "webpack",
      "esbuild",
      "rollup",
      "parcel",
      "swc",
      "babel",
      "tsup",
      "tailwindcss",
      "next",
      "ng",
      "nuxt",
      "astro",
      "remix",
      "gatsby",
      "expo",
      "svelte-kit",
      "react-scripts",
      "vue-cli-service",
      "storybook",
      "nx",
      "turbo",
      "nodemon",
      "pm2",
      "http-server",
      "serve",
      "tsgo",
      "vue-tsc",
      "svelte-check",
      "oxlint",
      "knip",
      "ava",
      "jasmine",
      "karma",
      "tap",
      "nyc",
      "c8",
      "rspack",
      "rsbuild",
      "tsdown",
    ],
    shell_script: ["bash", "sh", "zsh", "dash", "ksh", "fish", "pwsh", "shellcheck"],
    other_runtime: [
      "ruby",
      "perl",
      "php",
      "Rscript",
      "R",
      "julia",
      "gem",
      "bundle",
      "rake",
      "rails",
      "rspec",
      "rubocop",
      "composer",
      "phpunit",
      "pest",
      "phpstan",
      "php-cs-fixer",
      "elixir",
      "mix",
    ],
    compiled_lang: [
      "gcc",
      "g++",
      "cc",
      "c++",
      "clang",
      "clang++",
      "ld",
      "make",
      "cmake",
      "ctest",
      "ninja",
      "meson",
      "bazel",
      "clang-format",
      "clang-tidy",
      "rustc",
      "cargo",
      "rustup",
      "rustfmt",
      "go",
      "gofmt",
      "golangci-lint",
      "java",
      "javac",
      "kotlin",
      "kotlinc",
      "scala",
      "scalac",
      "sbt",
      "mvn",
      "mvnw",
      "gradle",
      "gradlew",
      "swift",
      "swiftc",
      "xcodebuild",
      "dotnet",
      "msbuild",
      "nuget",
      "configure",
      "just",
      "task",
      "conan",
      "bazelisk",
      "zig",
      "dart",
      "flutter",
      "protoc",
      "buf",
      "wasm-pack",
      "valgrind",
      "cppcheck",
      "gotestsum",
      "ginkgo",
      "staticcheck",
      "ktlint",
      "swiftlint",
    ],
    os_packages: [
      "apt",
      "apt-get",
      "apt-cache",
      "dpkg",
      "apk",
      "brew",
      "dnf",
      "yum",
      "pacman",
      "snap",
      "rpm",
      "nix",
      "nix-shell",
      "nix-build",
      "nix-env",
    ],
    browser: [
      "chromium",
      "chromium-browser",
      "chrome",
      "google-chrome",
      "google-chrome-stable",
      "chrome-headless-shell",
      "headless_shell",
      "msedge",
      "firefox",
      "chromedriver",
      "geckodriver",
      "playwright",
      "puppeteer",
      "lighthouse",
      "mmdc",
    ],
    office: [
      "soffice",
      "soffice.bin",
      "libreoffice",
      "lowriter",
      "localc",
      "loimpress",
      "unoconv",
      "unoconvert",
      "unoserver",
    ],
    typeset: [
      "pandoc",
      "quarto",
      "markitdown",
      "extract-text",
      "latex",
      "pdflatex",
      "xelatex",
      "lualatex",
      "latexmk",
      "tectonic",
      "bibtex",
      "biber",
      "typst",
      "weasyprint",
      "asciidoctor",
      "mkdocs",
      "sphinx-build",
      "hugo",
    ],
    pdf: [
      "pdftotext",
      "pdftoppm",
      "pdftocairo",
      "pdftohtml",
      "pdfimages",
      "pdfinfo",
      "pdffonts",
      "pdfunite",
      "pdfseparate",
      "pdfdetach",
      "pdftk",
      "pdfgrep",
      "pdfcrop",
      "pdf2ps",
      "ps2pdf",
      "qpdf",
      "mutool",
      "gs",
      "img2pdf",
      "wkhtmltopdf",
    ],
    ocr: ["tesseract", "ocrmypdf"],
    image: [
      "convert",
      "magick",
      "identify",
      "mogrify",
      "composite",
      "montage",
      "gm",
      "vips",
      "vipsthumbnail",
      "exiftool",
      "cwebp",
      "dwebp",
      "optipng",
      "pngquant",
      "jpegoptim",
      "gifsicle",
      "inkscape",
      "rsvg-convert",
      "dot",
      "wkhtmltoimage",
    ],
    audio_video: [
      "ffmpeg",
      "ffprobe",
      "ffplay",
      "avconv",
      "sox",
      "lame",
      "flac",
      "mediainfo",
      "mkvmerge",
      "MP4Box",
      "yt-dlp",
      "whisper",
    ],
    archive: [
      "tar",
      "zip",
      "unzip",
      "zipinfo",
      "gzip",
      "gunzip",
      "zcat",
      "pigz",
      "bzip2",
      "bunzip2",
      "xz",
      "unxz",
      "zstd",
      "unzstd",
      "lz4",
      "brotli",
      "7z",
      "7za",
      "7zr",
      "unrar",
      "unar",
      "cpio",
    ],
    wait: ["sleep", "wait"],
    shell_word: [
      ":",
      "command",
      "builtin",
      "pushd",
      "popd",
      "shopt",
      "let",
      "shift",
      "return",
      "break",
      "continue",
      "umask",
      "hash",
      "jobs",
      "fg",
      "bg",
      "disown",
    ],
  },
  qt = {
    runs_tests: [
      "pytest",
      "py.test",
      "tox",
      "nox",
      "coverage",
      "jest",
      "vitest",
      "mocha",
      "cypress",
      "ctest",
      "rspec",
      "phpunit",
      "ava",
      "jasmine",
      "karma",
      "tap",
      "nyc",
      "c8",
      "behave",
      "pest",
      "gotestsum",
      "ginkgo",
    ],
    builds: [
      "gcc",
      "g++",
      "cc",
      "c++",
      "clang",
      "clang++",
      "ld",
      "cmake",
      "ninja",
      "meson",
      "rustc",
      "javac",
      "kotlinc",
      "scalac",
      "swiftc",
      "xcodebuild",
      "msbuild",
      "tsc",
      "webpack",
      "esbuild",
      "rollup",
      "parcel",
      "swc",
      "babel",
      "tsup",
      "tailwindcss",
      "pyinstaller",
      "sphinx-build",
      "tsgo",
      "rspack",
      "tsdown",
      "maturin",
      "configure",
      "protoc",
    ],
    lints: [
      "ruff",
      "mypy",
      "pyright",
      "black",
      "flake8",
      "pylint",
      "isort",
      "pre-commit",
      "eslint",
      "prettier",
      "biome",
      "stylelint",
      "clang-format",
      "clang-tidy",
      "rustfmt",
      "gofmt",
      "golangci-lint",
      "rubocop",
      "shellcheck",
      "ty",
      "basedpyright",
      "dmypy",
      "vue-tsc",
      "svelte-check",
      "oxlint",
      "knip",
      "phpstan",
      "php-cs-fixer",
      "cppcheck",
      "staticcheck",
      "ktlint",
      "swiftlint",
    ],
    installs_packages: ["virtualenv", "rustup", "corepack"],
    serves_or_watches: [
      "vite",
      "nodemon",
      "pm2",
      "http-server",
      "serve",
      "uvicorn",
      "gunicorn",
      "streamlit",
    ],
  },
  Xt = ot,
  Zt = new Map(PUo.flatMap((e) => (Xt[e] ?? []).map((n) => [n, e]))),
  Jt = new Map(ve.flatMap((e) => qt[e].map((n) => [n, e]))),
  at = new Map([...Object.values(ye), ...Object.values(ot)].flatMap((e) => e.map((n) => [n, n]))),
  Qt = {
    runs_tests: ["test", "tests", "e2e"],
    builds: ["build", "compile", "bundle"],
    lints: ["lint", "typecheck", "type-check", "format", "check"],
    serves_or_watches: [
      "dev",
      "develop",
      "start",
      "serve",
      "server",
      "watch",
      "preview",
      "storybook",
    ],
  },
  ie = {
    verbs: {
      installs_packages: [
        "install",
        "i",
        "ci",
        "add",
        "update",
        "upgrade",
        "up",
        "remove",
        "rm",
        "uninstall",
        "link",
        "rebuild",
        "dedupe",
        "prune",
      ],
      runs_tests: ["t"],
    },
    scriptAfter: ["run", "run-script"],
    commandAfter: ["exec", "dlx", "x"],
    verbMayBeScript: !0,
    valueFlags: [
      "--prefix",
      "-w",
      "--workspace",
      "workspace",
      "-C",
      "--cwd",
      "--dir",
      "--filter",
      "-F",
    ],
  },
  P = { scriptAfter: ["run"], verbMayBeScript: !0, verbIsTarget: !0 },
  V = {
    verbs: {
      installs_packages: [
        "install",
        "add",
        "update",
        "upgrade",
        "lock",
        "sync",
        "remove",
        "uninstall",
        "create",
        "env",
        "venv",
        "pip",
        "tool",
        "python",
        "inject",
      ],
      builds: ["build"],
    },
    commandAfter: ["run"],
    valueFlags: [
      "-n",
      "--name",
      "-p",
      "--prefix",
      "--cwd",
      "--directory",
      "--project",
      "--python",
      "--with",
      "--with-requirements",
      "--extra",
      "--group",
      "--env-file",
    ],
  },
  ne = {
    anywhere: {
      runs_tests: ["test", "verify", "check", "integration-test"],
      builds: ["compile", "package", "install", "build", "assemble", "jar", "bootJar"],
    },
    valueFlags: ["-x", "--exclude-task"],
  },
  Z = {
    verbs: {
      installs_packages: [
        "install",
        "reinstall",
        "add",
        "update",
        "upgrade",
        "dist-upgrade",
        "full-upgrade",
        "remove",
        "purge",
        "autoremove",
      ],
    },
  },
  je = [
    "-r",
    "--reporter",
    "-x",
    "--exclude",
    "-n",
    "--include",
    "--branches",
    "--functions",
    "--lines",
    "--statements",
  ],
  We = { anywhere: { lints: ["--noEmit"], serves_or_watches: ["-w"] } },
  Ue = { verbs: { runs_tests: ["test", "coverage"], builds: ["build"] } },
  He = {
    npm: ie,
    pnpm: ie,
    bun: ie,
    yarn: { ...ie, bare: "installs_packages" },
    npx: { runsTheRest: !0, valueFlags: ["-p", "--package", "-c", "--call"] },
    bunx: { runsTheRest: !0 },
    nx: P,
    turbo: P,
    vite: P,
    next: P,
    ng: P,
    nuxt: P,
    astro: P,
    remix: P,
    gatsby: P,
    expo: P,
    "svelte-kit": P,
    "react-scripts": P,
    "vue-cli-service": P,
    storybook: P,
    mkdocs: P,
    hugo: P,
    rspack: P,
    rsbuild: P,
    nyc: {
      runsTheRest: !0,
      ownVerbs: ["report", "check-coverage", "instrument", "merge"],
      valueFlags: [
        ...je,
        "-e",
        "--extension",
        "-t",
        "--temp-dir",
        "--cwd",
        "--nycrc-path",
        "--report-dir",
        "-i",
        "--require",
      ],
    },
    c8: {
      runsTheRest: !0,
      ownVerbs: ["report", "check-coverage"],
      valueFlags: [...je, "-o", "--reports-dir", "--temp-directory", "-c", "--config", "--src"],
    },
    node: { anywhere: { runs_tests: ["--test"] } },
    tsx: { verbs: { serves_or_watches: ["watch"] } },
    deno: {
      verbs: {
        runs_tests: ["test", "bench"],
        lints: ["lint", "fmt", "check"],
        installs_packages: ["install", "add", "cache"],
        builds: ["compile", "bundle"],
        serves_or_watches: ["serve"],
      },
      scriptAfter: ["task"],
    },
    tsc: We,
    tsgo: We,
    webpack: {
      verbs: { serves_or_watches: ["serve", "watch"] },
      anywhere: { serves_or_watches: ["-w"] },
    },
    playwright: { verbs: { runs_tests: ["test"], installs_packages: ["install", "install-deps"] } },
    pip: { verbs: { installs_packages: ["install", "uninstall", "download", "wheel"] } },
    uv: V,
    poetry: V,
    pipenv: V,
    pdm: V,
    hatch: V,
    pipx: V,
    conda: V,
    mamba: V,
    micromamba: V,
    uvx: { runsTheRest: !0, valueFlags: ["--from", "--with", "--python", "-p"] },
    jupyter: { verbs: { serves_or_watches: ["notebook", "lab", "server"] } },
    flask: { verbs: { serves_or_watches: ["run"] } },
    fastapi: { verbs: { serves_or_watches: ["dev", "run"] } },
    "django-admin": { verbs: { runs_tests: ["test"], serves_or_watches: ["runserver"] } },
    cargo: {
      verbs: {
        runs_tests: ["test", "nextest", "bench"],
        builds: ["build", "doc", "rustc"],
        lints: ["check", "clippy", "fmt"],
        installs_packages: ["install", "add", "update", "fetch"],
        serves_or_watches: ["watch"],
      },
      valueFlags: ["--manifest-path", "--config", "-Z"],
    },
    go: {
      verbs: {
        runs_tests: ["test"],
        builds: ["build", "generate"],
        lints: ["vet", "fmt"],
        installs_packages: ["get", "install", "mod"],
      },
      valueFlags: ["-C"],
    },
    dotnet: {
      verbs: {
        runs_tests: ["test"],
        builds: ["build", "publish", "pack"],
        lints: ["format"],
        installs_packages: ["restore", "add"],
      },
    },
    bazel: Ue,
    bazelisk: Ue,
    make: {
      bare: "builds",
      verbs: { builds: ["all", "install"], runs_tests: ["check"] },
      verbMayBeScript: !0,
      verbIsTarget: !0,
      valueFlags: ["-C", "-f", "-j"],
    },
    just: {
      verbMayBeScript: !0,
      verbIsTarget: !0,
      valueFlags: ["-f", "--justfile", "-d", "--working-directory"],
    },
    task: {
      verbMayBeScript: !0,
      verbIsTarget: !0,
      valueFlags: ["-t", "--taskfile", "-d", "--dir"],
    },
    mvn: ne,
    mvnw: ne,
    gradle: ne,
    gradlew: ne,
    sbt: ne,
    swift: { verbs: { runs_tests: ["test"], builds: ["build"] } },
    zig: {
      verbs: {
        runs_tests: ["test"],
        lints: ["fmt"],
        builds: ["build-exe", "build-lib", "build-obj", "cc", "c++"],
      },
      scriptAfter: ["build"],
      anywhere: { builds: ["build"] },
    },
    dart: {
      verbs: {
        runs_tests: ["test"],
        builds: ["compile"],
        lints: ["analyze", "format", "fix"],
        installs_packages: ["pub"],
      },
    },
    flutter: {
      verbs: {
        runs_tests: ["test", "drive"],
        builds: ["build"],
        lints: ["analyze"],
        installs_packages: ["pub", "upgrade", "precache"],
        serves_or_watches: ["run"],
      },
    },
    conan: {
      verbs: {
        runs_tests: ["test"],
        builds: ["build", "create"],
        installs_packages: ["install", "download"],
      },
    },
    buf: { verbs: { builds: ["build", "generate"], lints: ["lint", "format", "breaking"] } },
    "wasm-pack": { verbs: { runs_tests: ["test"], builds: ["build", "pack"] } },
    valgrind: { runsTheRest: !0 },
    apt: Z,
    "apt-get": Z,
    apk: Z,
    brew: Z,
    dnf: Z,
    yum: Z,
    snap: Z,
    gem: { verbs: { installs_packages: ["install", "update"] } },
    composer: { verbs: { installs_packages: ["install", "update", "require"] } },
    bundle: { verbs: { installs_packages: ["install", "update", "add"] }, commandAfter: ["exec"] },
    rake: { verbs: { runs_tests: ["spec"] }, verbMayBeScript: !0, verbIsTarget: !0 },
    rails: { verbs: { runs_tests: ["test", "t"], serves_or_watches: ["server", "s"] } },
    mix: {
      verbs: {
        runs_tests: ["test"],
        builds: ["compile", "release"],
        lints: ["format", "credo", "dialyzer"],
        installs_packages: ["deps.get", "deps.update", "local.hex", "local.rebar"],
        serves_or_watches: ["phx.server"],
      },
    },
  },
  ze = {
    unittest: "runs_tests",
    doctest: "runs_tests",
    venv: "installs_packages",
    ensurepip: "installs_packages",
    "http.server": "serves_or_watches",
    build: "builds",
    compileall: "builds",
    py_compile: "builds",
  },
  it = ["unittest", "doctest"],
  $n = [...at.keys(), ...it, "other", "none", "incomplete", "unparsed"],
  es = ["markitdown", "weasyprint", "ocrmypdf", "whisper"],
  Ke = {
    "@playwright/test": "playwright",
    "@puppeteer/browsers": "puppeteer",
    "@mermaid-js/mermaid-cli": "mmdc",
    "@angular/cli": "ng",
    "@biomejs/biome": "biome",
  },
  Ge = {
    py: "python",
    js: "node",
    mjs: "node",
    cjs: "node",
    ts: "node",
    sh: "shell_script",
    bash: "shell_script",
    rb: "other_runtime",
    pl: "other_runtime",
    php: "other_runtime",
  },
  ts = {
    ...rt,
    exec: ["-a"],
    coproc: [],
    setsid: [],
    unbuffer: [],
    ionice: ["-c", "-n", "--class", "--classdata"],
    taskset: ["-c", "--cpu-list"],
    strace: ["-o", "-e", "-p", "-s"],
    parallel: ["-j", "--jobs"],
    "xvfb-run": [
      "-n",
      "-s",
      "-e",
      "-f",
      "-p",
      "-w",
      "--server-num",
      "--server-args",
      "--error-file",
      "--auth-file",
      "--wait",
    ],
  },
  ss = ["bash", "sh", "zsh", "dash", "ksh"],
  ns = ["-exec", "-execdir", "-ok", "-okdir"],
  he = {
    descendsUnder: /^-[A-Za-z]*[rR]|^--(dereference-)?recursive$/,
    patternFirstUnless: /^-e.|^--(regexp|file)=/,
  },
  rs = new Map([
    ["find", { stopsUnder: /^-maxdepth$/ }],
    ["du", {}],
    ["tree", { stopsUnder: /^-[A-Za-z]*L/ }],
    ["ls", { descendsUnder: /^-[A-Za-z]*R|^--recursive$/ }],
    ["grep", he],
    ["egrep", he],
    ["fgrep", he],
    [
      "rg",
      {
        stopsUnder: /^-d|^--max-?depth(=|$)/,
        patternFirstUnless: /^-e.|^--(regexp|file)=|^--files$/,
      },
    ],
    ["fd", { stopsUnder: /^-d|^--(max|exact)-depth(=|$)/, patternFirstUnless: /^--search-path$/ }],
  ]),
  os = /^\/[/.]*\*?$/,
  as = ["nohup", "setsid"],
  is = ["--version", "--help", "-v", "-V", "-h", "-n", "-q"],
  ls = ["--watch", "--watchAll", "--reload"],
  ds = 6,
  cs = 24,
  us = 2,
  ps = 2000,
  ms = 20,
  fs = [
    "whole",
    "unknown",
    "narrowed_to_folders",
    "narrowed",
    "changed_or_failed_only",
    "runs_no_tests",
  ],
  hs = [
    "runs_no_tests",
    "changed_or_failed_only",
    "narrowed",
    "narrowed_to_folders",
    "takes_expression",
    "takes_value",
    "says_nothing",
  ],
  X = ["", ".", "test", "tests", "spec", "specs", "__tests__"],
  _s = ["src", "lib", "app", "apps", "packages", "e2e", "integration", "unit"],
  gs = /\.\w+$|:\w/,
  lt = {
    runs_no_tests: ["--listTests", "--list", "--showConfig", "--clearCache"],
    changed_or_failed_only: [
      "--onlyChanged",
      "-o",
      "--changedSince",
      "--changed",
      "--lastCommit",
      "--changedFilesWithAncestor",
      "--findRelatedTests",
      "--onlyFailures",
      "-f",
      "--last-failed",
      "--only-changed",
      "--affected",
    ],
    narrowed: [
      "-t",
      "--testNamePattern",
      "--testPathPattern",
      "--testPathPatterns",
      "--runTestsByPath",
      "--testMatch",
      "--testRegex",
      "--testFile",
      "--include",
      "-g",
      "--grep",
      "--shard",
      "--only",
      "--test-name-pattern",
      "--test-only",
      "--test-shard",
    ],
    takes_value: [
      "--prefix",
      "-w",
      "--workspace",
      "-C",
      "--cwd",
      "--dir",
      "--filter",
      "-F",
      "--loglevel",
      "-c",
      "--config",
      "--project",
      "--projects",
      "--selectProjects",
      "--ignoreProjects",
      "--root",
      "--rootDir",
      "--roots",
      "--reporter",
      "--reporters",
      "--outputFile",
      "--output",
      "--coverageDirectory",
      "--coverageReporters",
      "--coverageProvider",
      "--collectCoverageFrom",
      "--coverage-reporter",
      "--coverage-dir",
      "--setupFiles",
      "--setupFilesAfterEnv",
      "--env",
      "--environment",
      "--testEnvironment",
      "--tsconfig",
      "-r",
      "--require",
      "--import",
      "--loader",
      "--preload",
      "--maxWorkers",
      "--workers",
      "-j",
      "--pool",
      "--mode",
      "--browser",
      "--trace",
      "--exclude",
      "--testPathIgnorePatterns",
      "--grep-invert",
      "--test-skip-pattern",
      "--test-reporter",
      "--test-reporter-destination",
    ],
    says_nothing: [
      "--coverage",
      "--collectCoverage",
      "--ci",
      "--silent",
      "--verbose",
      "--quiet",
      "--run",
      "--watch",
      "--watchAll",
      "--passWithNoTests",
      "--pass-with-no-tests",
      "--forceExit",
      "--detectOpenHandles",
      "--runInBand",
      "--fully-parallel",
      "--bail",
      "--headed",
      "--ui",
      "--debug",
      "--update",
      "--updateSnapshot",
      "--colors",
      "--expand",
      "--json",
      "--all",
      "--test",
      "--if-present",
      "--recursive",
      "--experimental-vm-modules",
      "--experimental-strip-types",
      "--experimental-test-coverage",
    ],
  },
  ee = { flags: lt, operands: "name_tests", bareOperands: "folders_by_form", wholeOperands: X },
  le = {
    ...ee,
    verbs: {
      runs_no_tests: ["list"],
      changed_or_failed_only: ["related"],
      says_nothing: ["run", "watch", "dev", "bench"],
    },
  },
  _e = {
    flags: lt,
    operands: "name_tests_after_dashes",
    bareOperands: "folders_by_form",
    wholeOperands: X,
  },
  Q = {
    flags: {
      runs_no_tests: [
        "--collect-only",
        "--co",
        "--fixtures",
        "--fixtures-per-test",
        "--markers",
        "--setup-plan",
        "--setup-only",
        "--cache-show",
      ],
      changed_or_failed_only: ["--lf", "--last-failed", "--testmon", "--picked"],
      takes_expression: ["-k", "-m"],
      takes_value: [
        "-c",
        "--rootdir",
        "--confcutdir",
        "--basetemp",
        "-p",
        "-o",
        "--override-ini",
        "-n",
        "--numprocesses",
        "--dist",
        "--cov",
        "--cov-report",
        "--cov-config",
        "--junitxml",
        "--junit-xml",
        "--html",
        "--ignore",
        "--ignore-glob",
        "--deselect",
        "--tb",
        "-W",
        "--pythonwarnings",
        "--log-file",
        "--log-level",
        "--log-cli-level",
        "--color",
        "--capture",
        "--show-capture",
        "--import-mode",
        "--asyncio-mode",
        "--ds",
        "--lfnf",
        "--last-failed-no-failures",
        "-r",
      ],
      says_nothing: [
        "--ff",
        "--failed-first",
        "--nf",
        "--new-first",
        "--sw",
        "--stepwise",
        "--verbose",
        "--quiet",
        "--exitfirst",
        "--disable-warnings",
        "--showlocals",
        "--full-trace",
        "--strict-markers",
        "--strict-config",
        "--cache-clear",
        "--cov-branch",
        "--cov-append",
        "--forked",
        "--pdb",
        "--runxfail",
        "--doctest-modules",
        "--create-db",
        "--reuse-db",
        "--nomigrations",
        "--self-contained-html",
      ],
    },
    operands: "name_tests",
    bareOperands: "folders",
    wholeOperands: X,
  },
  re = {
    flags: {
      runs_no_tests: ["-DskipTests", "-Dmaven.test.skip", "--dry-run"],
      narrowed: ["-Dtest", "-Dit.test", "--tests"],
    },
  },
  Ve = {
    flags: {
      narrowed: [
        "--test_filter",
        "--test_tag_filters",
        "--test_size_filters",
        "--test_lang_filters",
      ],
      says_nothing: [
        "--keep_going",
        "--nocache_test_results",
        "--cache_test_results",
        "--verbose_failures",
        "--build_tests_only",
        "--test_keep_going",
        "--sandbox_debug",
        "--announce_rc",
        "--collect_code_coverage",
        "--check_tests_up_to_date",
        "--test_verbose_timeout_warnings",
      ],
    },
    wholeOperands: [
      "//...",
      "//...:all",
      "//...:*",
      "//...:all-targets",
      "...",
      "...:all",
      "...:*",
      "...:all-targets",
    ],
    wholeNeedsOperand: !0,
    lessThanPackage: /:(?!all$|all-targets$)\w|^@?[\w.-]*\/\/(?![^:]*\.\.\.$)[^:]*$/,
  },
  Ye = {
    flags: {
      runs_no_tests: ["--list-tests", "--list-suites", "--list-groups"],
      changed_or_failed_only: ["--dirty"],
      narrowed: ["--filter", "--group", "--testsuite", "--covers", "--uses"],
      takes_value: [
        "-c",
        "--configuration",
        "--bootstrap",
        "-d",
        "--exclude-group",
        "--coverage-html",
        "--coverage-clover",
        "--log-junit",
        "--order-by",
        "--cache-directory",
      ],
      says_nothing: [
        "--testdox",
        "--stop-on-failure",
        "--stop-on-error",
        "--debug",
        "--verbose",
        "--display-warnings",
        "--display-deprecations",
        "--parallel",
      ],
    },
    operands: "name_tests",
    bareOperands: "folders",
    wholeOperands: X,
  },
  qe = {},
  Xe = {
    npm: le,
    pnpm: le,
    yarn: le,
    vitest: le,
    bun: ee,
    node: ee,
    jest: ee,
    playwright: ee,
    "react-scripts": ee,
    "vue-cli-service": ee,
    nx: _e,
    turbo: _e,
    ng: _e,
    mocha: {
      flags: {
        runs_no_tests: ["--dry-run"],
        narrowed: ["-g", "--grep", "-f", "--fgrep", "--spec"],
        takes_value: [
          "-t",
          "--timeout",
          "-s",
          "--slow",
          "-R",
          "--reporter",
          "-u",
          "--ui",
          "-r",
          "--require",
          "--import",
          "--loader",
          "--config",
          "--extension",
          "--file",
          "--ignore",
          "--exclude",
          "-n",
          "--node-option",
          "-j",
          "--jobs",
        ],
        says_nothing: [
          "--recursive",
          "--exit",
          "--bail",
          "--parallel",
          "--watch",
          "--check-leaks",
          "--forbid-only",
          "--color",
        ],
      },
      operands: "name_tests",
      bareOperands: "folders",
      wholeOperands: X,
    },
    cypress: {
      verbs: { runs_no_tests: ["open", "install", "verify", "info", "cache", "version", "help"] },
      flags: { narrowed: ["-s", "--spec"] },
    },
    deno: {
      flags: {
        runs_no_tests: ["--no-run"],
        narrowed: ["--filter"],
        takes_value: ["-c", "--config", "--import-map", "--reporter", "--junit-path", "--ignore"],
        says_nothing: [
          "--allow-all",
          "--allow-read",
          "--allow-write",
          "--allow-net",
          "--allow-env",
          "--allow-run",
          "--parallel",
          "--fail-fast",
          "--quiet",
          "--watch",
          "--doc",
          "--coverage",
          "--shuffle",
          "--trace-leaks",
          "--permit-no-files",
        ],
      },
      operands: "name_tests",
      bareOperands: "folders",
      wholeOperands: X,
    },
    pytest: Q,
    "py.test": Q,
    uv: Q,
    poetry: Q,
    pipenv: Q,
    pdm: Q,
    hatch: Q,
    coverage: {
      verbs: {
        runs_no_tests: [
          "report",
          "html",
          "xml",
          "json",
          "lcov",
          "annotate",
          "combine",
          "erase",
          "debug",
          "help",
        ],
      },
    },
    unittest: {
      verbs: { says_nothing: ["discover"] },
      flags: {
        narrowed: ["-k"],
        takes_value: ["-p", "--pattern", "-t", "--top-level-directory"],
        says_nothing: [
          "--start-directory",
          "--verbose",
          "--quiet",
          "--failfast",
          "--buffer",
          "--catch",
          "--locals",
        ],
      },
      operands: "name_tests",
      bareOperands: "folders_by_form",
      wholeOperands: X,
    },
    doctest: { operands: "name_tests" },
    go: {
      flags: {
        runs_no_tests: ["-list", "--list", "-c"],
        narrowed: ["-run", "--run"],
        takes_value: ["-coverpkg"],
      },
      wholeOperands: ["..."],
      wholeNeedsOperand: !0,
      lessThanPackage: /\.go$/,
    },
    cargo: {
      verbs: { runs_no_tests: ["list"], says_nothing: ["run"] },
      verbsOnlyAfter: "nextest",
      flags: {
        runs_no_tests: ["--no-run", "--list"],
        narrowed_to_folders: ["-p", "--package"],
        narrowed: [
          "--test",
          "--lib",
          "--doc",
          "--bin",
          "--bins",
          "--example",
          "--examples",
          "--bench",
          "--benches",
          "--ignored",
          "--partition",
        ],
        takes_expression: ["-E", "--filter-expr", "--filterset"],
        takes_value: [
          "--manifest-path",
          "--config",
          "-Z",
          "--features",
          "-F",
          "--target",
          "--target-dir",
          "--profile",
          "-P",
          "--cargo-profile",
          "--color",
          "--message-format",
          "--exclude",
          "--skip",
          "--format",
          "-j",
          "--jobs",
          "--test-threads",
          "--run-ignored",
          "--failure-output",
          "--success-output",
          "--status-level",
          "--final-status-level",
        ],
        says_nothing: [
          "--workspace",
          "--all",
          "--all-features",
          "--all-targets",
          "--release",
          "--tests",
          "--exact",
          "--nocapture",
          "--show-output",
          "--include-ignored",
          "--fail-fast",
          "--quiet",
          "--verbose",
          "--locked",
          "--offline",
          "--frozen",
        ],
      },
      operands: "name_tests",
    },
    mvn: re,
    mvnw: re,
    gradle: re,
    gradlew: re,
    sbt: re,
    dotnet: { flags: { runs_no_tests: ["-t", "--list-tests"], narrowed: ["--filter"] } },
    bazel: Ve,
    bazelisk: Ve,
    make: qe,
    rake: qe,
    just: { operands: "go_to_recipe" },
    task: { operands: "go_to_recipe" },
    ctest: {
      flags: {
        runs_no_tests: ["-N", "--show-only"],
        changed_or_failed_only: ["--rerun-failed"],
        narrowed: ["-R", "--tests-regex", "-L", "--label-regex", "-I", "--tests-information"],
      },
    },
    swift: {
      verbs: { runs_no_tests: ["list"] },
      flags: { runs_no_tests: ["--list-tests", "-l"], narrowed: ["--filter"] },
    },
    rspec: {
      flags: {
        runs_no_tests: ["--dry-run"],
        changed_or_failed_only: ["--only-failures", "--next-failure", "-n"],
        narrowed: ["-e", "--example", "-E", "--example-matches", "-P", "--pattern"],
        takes_expression: ["-t", "--tag"],
        takes_value: [
          "-f",
          "--format",
          "-o",
          "--out",
          "-r",
          "--require",
          "-I",
          "-O",
          "--options",
          "--order",
          "--default-path",
          "--exclude-pattern",
        ],
        says_nothing: [
          "--fail-fast",
          "--color",
          "--backtrace",
          "--profile",
          "--warnings",
          "--bisect",
        ],
      },
      operands: "name_tests",
      bareOperands: "folders",
      wholeOperands: X,
    },
    phpunit: Ye,
    pest: Ye,
  },
  bs = ["--help", "-h", "--version"],
  ys = ["xargs", "parallel"],
  ce = /^[A-Za-z_]\w*=/,
  Te = new Map([
    ["remotion", "remotion"],
    ["@remotion/cli", "remotion"],
    ["hyperframes", "hyperframes"],
    ["manim", "manim"],
    ["blender", "blender"],
    ["ffmpeg", "ffmpeg"],
    ["avconv", "ffmpeg"],
  ]),
  dt = [...Te.keys()].join("|"),
  ct = new RegExp(dt, "i"),
  ut = new RegExp(
    `(?:^|[/\\\\])(${dt})(?:-(?:linux|macos|osx|win)[\\w-]*-v\\d[\\d.]*)?(?:\\.exe)?(?:@[\\w.-]+)?$`,
    "i",
  ),
  Ss = /^\$\{?([A-Za-z_]\w*)\}?$/,
  ks = /^(?:\$\(.*\)|`.*`)$/s,
  Ze = /\.(mp4|m4v|mov|webm|mkv|avi|mpe?g|wmv|flv|ogv|3gp)$/i,
  Je = {
    bash_command_class: w("unparsed"),
    bash_argv0: w("other"),
    bash_last_argv0: w("other"),
    bash_command_kinds: w("unparsed"),
    bash_programs: w("unparsed"),
    has_pipe: !1,
    has_redirect: !1,
    has_chain: !1,
    has_subshell: !1,
    has_heredoc: !1,
    simple_command_count: 0,
  },
  ws = new Set([
    "&&",
    "||",
    ";",
    "&",
    `
`,
  ]),
  vs = new Set(["subshell", "command_substitution", "process_substitution"]),
  Ts = /^\d*>&\d+$|^&?\d*>{1,2}\s*\/dev\/null$/;
function mt(e, n) {
  switch (e.type) {
    case "command":
      n.commands.push(e);
      break;
    case "pipeline":
      n.has_pipe = !0;
      break;
    case "file_redirect":
      if (!Ts.test(e.text.trim())) n.has_redirect = !0;
      break;
    case "heredoc_redirect":
    case "herestring_redirect":
      n.has_heredoc = !0;
      break;
    default:
      if (ws.has(e.type)) (n.has_chain = !0), (n.has_background_job ||= e.type === "&");
      else if (vs.has(e.type)) n.has_subshell = !0;
  }
  for (let r of e.children)
    if ((mt(r, n), r.type === "variable_assignment" && e.type !== "command")) n.assignments.push(r);
}
function ue(e) {
  let n = e.lastIndexOf("/");
  return n >= 0 ? e.slice(n + 1) : e;
}
function ft(e) {
  let n = ue(e);
  return (
    (Object.hasOwn(Fe, n) ? Fe[n] : void 0) ??
    (/^python[0-9.]+$/.test(n) ? "python" : /^pip[0-9.]+$/.test(n) ? "pip" : n)
  );
}
function ke(e) {
  if (e === void 0) return;
  let n = ft(e);
  return Object.hasOwn(Se, n) ? Se[n] : void 0;
}
function Qe(e) {
  let n = e.trim().split(/\s+/).filter(Boolean);
  while (n.length > 0 && ce.test(n[0])) n = n.slice(1);
  return ht(n, rt);
}
function ht(e, n) {
  let r = e;
  for (let l = 0; l < Kt; l++) {
    let a = r[0] === void 0 ? void 0 : ue(r[0]),
      m = a !== void 0 && Object.hasOwn(n, a) ? n[a] : void 0;
    if (m === void 0 || r.length < 2) break;
    let h = 1;
    while (h < r.length) {
      let d = r[h];
      if (d === "--") {
        h++;
        break;
      }
      if (m.includes(d)) h += 2;
      else if (d.startsWith("-") || ce.test(d)) h++;
      else if ((a === "timeout" || a === "nice") && /^[0-9.]+[smhd]?$/.test(d)) h++;
      else break;
    }
    if (h >= r.length) break;
    r = r.slice(h);
  }
  return r;
}
function de(e, n, r) {
  let l = n;
  while (l < e.length) {
    let a = e[l];
    if (r.includes(a)) l += 2;
    else if (a.startsWith("-")) l++;
    else return { token: a, index: l };
  }
  return { token: void 0, index: l };
}
function xs(e, n) {
  if (e === void 0 || !Object.hasOwn($e, e)) return {};
  let r = $e[e],
    l = Gt[e] ?? [],
    a = de(n, 1, l),
    m = r.find((d) => d === a.token),
    h = { bash_subcommand: m !== void 0 ? p(m) : w("other") };
  if (e === "gh" && m !== void 0) {
    let d = de(n, a.index + 1, l),
      g = zt.find((_) => _ === d.token);
    h.bash_subcommand2 = g !== void 0 ? p(g) : w("other");
  }
  return h;
}
function Es(e) {
  let n = e.indexOf("@", e.lastIndexOf("/") + 2),
    r = n < 0 ? e : e.slice(0, n);
  if (!r.startsWith("@")) return ft(r);
  return Object.hasOwn(Ke, r) ? Ke[r] : "";
}
function et(e, n, r) {
  let l = de(e, n, r);
  while (l.token !== void 0 && ce.test(l.token)) l = de(e, l.index + 1, r);
  return l;
}
function we(e, n) {
  return e && ve.find((r) => e[r]?.some(n));
}
function ge(e) {
  return e === void 0
    ? void 0
    : we(Qt, (n) => e.startsWith(n) && (e.length === n.length || ":-_".includes(e[n.length])));
}
function tt(e, n) {
  return e && hs.find((r) => e[r]?.includes(n));
}
function _t(e, n, r, l) {
  let a = Object.hasOwn(Xe, e) ? Xe[e] : void 0,
    m = !1,
    h = !1,
    d = !1,
    g = a === void 0 || l,
    _ = !1,
    b = !1,
    E = a?.verbsOnlyAfter === void 0 || a.verbsOnlyAfter === n[r - 1],
    D = !1,
    se = !1;
  for (let C = r; C < n.length; C++) {
    let R = n[C],
      U = se;
    if (((se = !1), /^\d+$/.test(R))) continue;
    let O;
    if (R.length > 1 && R.startsWith("-")) {
      let F = R.indexOf("="),
        v = F < 0 ? R : R.slice(0, F),
        N = F < 0 ? n[C + 1] : R.slice(F + 1);
      if (((O = bs.includes(v) ? "runs_no_tests" : tt(a?.flags, v)), F >= 0 && N === "false"))
        O = "says_nothing";
      else if (O === "takes_expression")
        O = /^['"]?(not |~|!)/.test(N ?? "") ? "takes_value" : "narrowed";
      if (O !== void 0 && O !== "says_nothing" && F < 0 && !N?.startsWith("-")) C++;
      (D ||= R === "--"), (se = O === void 0 && F < 0 && /^--(?!no-)[^-]/.test(R));
    } else (O = E ? tt(a?.verbs, R) : void 0), (E = !1);
    if (O === "runs_no_tests") return "runs_no_tests";
    if (
      ((m ||= O === "changed_or_failed_only"),
      (h ||= O === "narrowed"),
      (d ||= O === "narrowed_to_folders"),
      O !== void 0 || R.startsWith("-"))
    )
      continue;
    let B = R.replace(/^\.\//, "").replace(/\/$/, "");
    if (a?.wholeOperands?.includes(B)) _ = !0;
    else if (ce.test(R)) g ||= !L(n, C - 1).startsWith("-");
    else if (/^[$`]|\*|^\{\}$/.test(R) || a?.operands === "go_to_recipe") g = !0;
    else if (a?.operands === "name_tests" || (a?.operands === "name_tests_after_dashes" && D)) {
      let F = U || l || (a.wholeOperands?.includes(ue(B)) ?? !1),
        v =
          !gs.test(R) &&
          (a.bareOperands === "folders" ||
            (a.bareOperands === "folders_by_form" && (R.includes("/") || _s.includes(B))));
      (g ||= F), (d ||= !F && v), (h ||= !F && !v);
    } else if (a?.lessThanPackage?.test(B)) b ||= !U;
  }
  if (m) return "changed_or_failed_only";
  if (h) return "narrowed";
  if (d) return "narrowed_to_folders";
  if (g) return "unknown";
  if (!a?.wholeNeedsOperand || _) return "whole";
  return b ? "narrowed" : "narrowed_to_folders";
}
function st(e) {
  let n = e.length >= 2 && e.at(-1) === e[0] ? e[0] : "";
  return n === "'"
    ? e.slice(1, -1)
    : n === '"'
      ? e.slice(1, -1).replace(/\\(["\\$`])/g, "$1")
      : e.startsWith("\\")
        ? e.slice(1)
        : e;
}
function gt(e, n) {
  if (e.has_background_job) n.kinds.add("starts_background_job");
  let r = 0;
  for (let l of e.commands) {
    for (
      let m = e.assignments[r];
      m !== void 0 && m.endIndex <= l.startIndex;
      m = e.assignments[++r]
    ) {
      let [h, , d] = m.children,
        g = st(d?.text ?? ""),
        _ = ks.test(g) ? ct.exec(g)?.[0] : ut.exec(g)?.[1];
      n.videoToolVariables.set(h?.text ?? "", Te.get(_?.toLowerCase() ?? ""));
    }
    let a = [];
    for (let { type: m, text: h } of l.children) {
      if (m === "variable_assignment" || m.endsWith("_redirect")) continue;
      a.push(st(h));
    }
    (n.fedMoreWords = !1), te(a, n, 0);
  }
}
function bt(e, n) {
  n.scriptTextDeadline ??= performance.now() + ms;
  let r = Math.max(0, n.scriptTextDeadline - performance.now());
  n.scriptTextCharsLeft -= e.length;
  let l = n.scriptTextDepth < us && n.scriptTextCharsLeft >= 0 ? Ee(e, r) : null;
  if (!l) {
    n.gaveUp = !0;
    return;
  }
  n.scriptTextDepth++, gt(l, n), n.scriptTextDepth--;
}
function As(e, n) {
  for (let r = 1; r < e.length; r++) {
    let l = e[r];
    if (/^-[A-Za-z]+$/.test(l) && l.includes("c")) {
      let a = e[r + 1] === "--" ? e[r + 2] : e[r + 1];
      if (a) {
        bt(a, n);
        return;
      }
      break;
    }
    if (/^[-+][A-Za-z]*[oO]$|^--(rcfile|init-file)$/.test(l)) r++;
    else if (!l.startsWith("-")) break;
  }
  n.kinds.add("shell_script");
}
function nt(e, n, r) {
  for (let l = 1; l < e.length && e[l] !== "-"; l++) {
    let a = L(e, l);
    if (!a.startsWith("-") || /^--(version|help)/.test(a)) return;
    let m = a.startsWith("--") ? -1 : a.search(/[Vh?cmWX]/),
      h = a[m],
      d = a.slice(m + 1);
    if (h === "V" || h === "h" || h === "?") return;
    if (h === "c") break;
    if (h === "m") {
      let g = d ? [d, ...e.slice(l + 1)] : e.slice(l + 1),
        _ = g[0] ?? "";
      if (Object.hasOwn(ze, _)) {
        n.kinds.add(ze[_]);
        let b = it.find((E) => E === _);
        if (b !== void 0) n.programs.add(b), n.testScopes.add(_t(b, g, 1, n.fedMoreWords));
      } else if (es.includes(_)) te(g, n, r + 1);
      else te(g, n, r + 1, "python");
      return;
    }
    if ((h === "W" || h === "X") && !d) l++;
  }
  n.kinds.add("python_inline");
}
function Rs(e, n) {
  switch (e) {
    case "remotion":
    case "hyperframes":
      return n[1] === "render" && !n.includes("--help");
    case "manim":
      return n.some((r) => r.endsWith(".py"));
    case "blender":
      return n.includes("-a") || n.includes("--render-anim") || n.some((r) => Ze.test(r));
    case "ffmpeg":
      return n.some((r, l) => Ze.test(r) && n[l - 1] !== "-i");
  }
}
function te(e, n, r, l, a) {
  if (r > ds) n.gaveUp = !0;
  if (n.gaveUp) return;
  let { kinds: m, programs: h } = n;
  if (e[0] === "command" && /^-[vV]$/.test(e[1] ?? "")) {
    m.add("shell_word"), h.add("command");
    return;
  }
  let d = ht(e, ts);
  if (d[0] === void 0) return;
  let g =
    Te.get(ut.exec(d[0])?.[1]?.toLowerCase() ?? "") ??
    n.videoToolVariables.get(Ss.exec(d[0])?.[1] ?? "");
  if (g !== void 0 && Rs(g, d)) n.videoTool ??= g;
  let _ = Es(d[0]),
    b = Zt.get(_);
  if (l !== void 0 && b !== l && b !== "browser") return;
  if (!a) h.add(at.get(_) ?? "other");
  let E = e.slice(0, e.length - d.length).map(ue);
  if (_ === "disown" || E.some((v) => as.includes(v))) m.add("starts_background_job");
  if (((n.fedMoreWords ||= E.some((v) => ys.includes(v))), ss.includes(_))) {
    As(d, n);
    return;
  }
  let D = _ === "eval" ? d.slice(1).join(" ").trim() : "";
  if (D) {
    bt(D, n);
    return;
  }
  if (_ === "find") {
    for (let v = 1; v < d.length; v++)
      if (ns.includes(d[v])) {
        let N = v + 1;
        while (N < d.length && d[N] !== ";" && d[N] !== "+") N++;
        te(d.slice(v + 1, N), n, r + 1), (v = N);
      }
  }
  let se = rs.get(_);
  if (se !== void 0) {
    let { descendsUnder: v, stopsUnder: N, patternFirstUnless: q } = se,
      Ae =
        _ === "find"
          ? d.findIndex((K, xt) => xt > 0 && /^[-(!]/.test(K) && !/^-[HLP]$/.test(K))
          : -1,
      Tt = q !== void 0 && !d.some((K) => q.test(K));
    if (
      (v === void 0 || d.some((K) => v.test(K))) &&
      !d.some((K) => N?.test(K)) &&
      d
        .slice(1, Ae < 0 ? void 0 : Ae)
        .filter((K) => !K.startsWith("-"))
        .slice(Tt ? 1 : 0)
        .some((K) => os.test(K))
    )
      m.add("searches_whole_disk");
  }
  if (b === void 0) {
    let v = ke(_)?.commandClass,
      N = _.lastIndexOf("."),
      q = N > 0 ? _.slice(N + 1) : "";
    m.add((v && Yt[v]) ?? (Object.hasOwn(Ge, q) ? Ge[q] : "other"));
    return;
  }
  if ((m.add(b), _ === "python")) nt(d, n, r);
  else if (_ === "coverage" && d[1] === "run") nt(d.slice(1), n, r);
  let C = Object.hasOwn(He, _) ? He[_] : {},
    R = C.valueFlags ?? [],
    U = et(d, 1, R),
    O = et(d, U.index + 1, R);
  if (U.token !== void 0 && C.ownVerbs?.includes(U.token)) return;
  let B = we(C.verbs, (v) => v === U.token),
    F = U.index + 1;
  if (C.runsTheRest) te(d.slice(U.index), n, r + 1);
  else if (U.token === void 0) {
    if (!is.some((v) => d.includes(v, 1))) B = C.bare;
  } else if (C.scriptAfter?.includes(U.token)) (B = ge(O.token)), (F = O.index + 1);
  else if (C.commandAfter?.includes(U.token)) {
    if (((B = ge(O.token)), (F = O.index + 1), B === void 0)) {
      te(d.slice(O.index), n, r + 1);
      return;
    }
  } else if (B === void 0 && C.verbMayBeScript) {
    if (((B = ge(U.token)), B === void 0)) te(d.slice(U.index), n, r + 1, b, C.verbIsTarget);
  }
  if (B === void 0)
    (B =
      we(C.anywhere, (v) => d.some((N, q) => q > 0 && N === v && !R.includes(d[q - 1]))) ??
      Jt.get(_)),
      (F = 1);
  if (B !== void 0) m.add(B);
  if (B === "runs_tests" && !C.runsTheRest && !(_ === "coverage" && d[1] === "run"))
    n.testScopes.add(_t(_, d, F, n.fedMoreWords));
  if (ls.some((v) => d.includes(v, 1))) m.add("serves_or_watches");
}
function Ee(e, n) {
  if (!e || e.length > WC) return null;
  let r;
  try {
    r = y_().parse(e, n);
  } catch {
    r = null;
  }
  if (!r) return null;
  let l = {
    commands: [],
    assignments: [],
    has_background_job: !1,
    has_pipe: !1,
    has_redirect: !1,
    has_chain: !1,
    has_subshell: !1,
    has_heredoc: !1,
  };
  return (mt(r, l), l);
}
function yt(e) {
  let n = {
    kinds: new Set(),
    programs: new Set(),
    testScopes: new Set(),
    videoTool: void 0,
    videoToolVariables: new Map(),
    fedMoreWords: !1,
    scriptTextDepth: 0,
    scriptTextCharsLeft: ps,
    scriptTextDeadline: void 0,
    gaveUp: !1,
  };
  return (gt(e, n), n);
}
function St(e, n) {
  let r = ct.test(e) ? Ee(e, n) : null;
  if (!r) return;
  let { kinds: l, videoTool: a } = yt(r);
  return l.has("starts_background_job") ? void 0 : a;
}
function LJ(e, n) {
  try {
    let r = Ee(e, n);
    if (!r) return Je;
    let l = Qe(r.commands[0]?.text ?? ""),
      a = ke(l[0]),
      m = ke(Qe(r.commands.at(-1)?.text ?? "")[0]),
      h = yt(r);
    if (h.kinds.size === 0) h.kinds.add("shell_word");
    return {
      bash_command_class: a !== void 0 ? p(a.commandClass) : w("other"),
      bash_argv0: a !== void 0 ? p(a.argv0) : w("other"),
      bash_last_argv0: m !== void 0 ? p(m.argv0) : w("other"),
      ...xs(a?.argv0, l),
      bash_command_kinds: h.gaveUp ? w("incomplete") : Gl([...h.kinds]),
      bash_programs:
        h.gaveUp || h.programs.size > cs
          ? w("incomplete")
          : h.programs.size === 0
            ? w("none")
            : Gl([...h.programs]),
      ...(!h.gaveUp &&
        h.kinds.has("runs_tests") && {
          bash_test_scope: p(fs.find((d) => h.testScopes.has(d)) ?? "unknown"),
        }),
      has_pipe: r.has_pipe,
      has_redirect: r.has_redirect,
      has_chain: r.has_chain,
      has_subshell: r.has_subshell,
      has_heredoc: r.has_heredoc,
      simple_command_count: r.commands.length,
    };
  } catch (r) {
    return (
      Jq(
        new A(
          `Bash command classifier threw (${i$(r)}), so the command is read as unparsed, like one too long to parse.`,
          "Bash command classifier threw, so the command is read as unparsed, like one too long to parse.",
        ),
        r,
      ),
      Je
    );
  }
}
var kt = [
    "project_notes",
    "project_uploads",
    "project_files",
    "user_uploads",
    "user_data",
    "memory",
    "skills_or_plugins",
    "tool_results",
    "tmp",
    "home",
    "other_absolute_path",
  ],
  jn = [...kt, "none", "too_long"],
  z = String.raw`(?![\w.-])`,
  be = String.raw`(?<![\w.-])`,
  Y = String.raw`(?<![\w./~})-])`,
  Os = {
    project_notes: new RegExp(`${be}\\.notes${z}`),
    project_uploads: new RegExp(`${Y}/mnt/project-files/+uploads${z}`),
    project_files: new RegExp(`${Y}/mnt/project-files(?!/+(?:\\.notes|uploads)${z})${z}`),
    user_uploads: new RegExp(`(?:${Y}/mnt/user-data/+|\\.claude/+)uploads${z}`),
    user_data: new RegExp(`${Y}/mnt/user-data(?!/+uploads${z})${z}`),
    memory: new RegExp(`(?:/memor(?:y|ies)${z}|${be}(?:memor(?:y|ies)/|MEMORY\\.md${z}))`),
    skills_or_plugins: new RegExp(
      `(?:${Y}/mnt/skills|${Y}/opt/claude-plugins-official|\\.claude/+(?:skills|plugins)|${be}SKILL\\.md)${z}`,
    ),
    tool_results: new RegExp(`/tool-results${z}`),
    tmp: new RegExp(`${Y}/tmp${z}`),
    home: new RegExp(`(?:${Y}(?:~|/home|/root)|\\$HOME|\\$\\{HOME\\})${z}`),
    other_absolute_path: new RegExp(
      `${Y}/(?!(?:tmp|home|root|dev/null|mnt/project-files|mnt/user-data|mnt/skills|opt/claude-plugins-official)${z})[\\w.-]`,
    ),
  };
function wql(e) {
  if (e.length > WC) return w("too_long");
  let n = kt.filter((r) => Os[r].test(e));
  return n.length === 0 ? w("none") : Gl(n);
}
var Cs = new Set([
    "wait",
    "shell_word",
    "file_read",
    "file_search",
    "searches_whole_disk",
    "text_transform",
  ]),
  NRe = 50;
function AUr(e, n) {
  let r = LJ(e, n).bash_command_kinds.split(",");
  if (r.includes("serves_or_watches")) return "serve_or_watch";
  return r.includes("wait") && r.every((l) => Cs.has(l)) ? "wait" : "other";
}
var bql = ["user", "classifier", "auto_mode", "hook"];
function UEn(e) {
  let n = e.behavior === "allow" ? e.decisionReason : void 0;
  switch (n?.type) {
    case "permissionPromptTool":
      return "user";
    case "classifier":
      return n.classifier === "auto-mode" && n.classifierAllowed === !0 ? "classifier" : void 0;
    case "mode":
      return n.mode === "auto" && n.denialLimitRun !== !0 && n.scriptCheckDeferred !== !0
        ? "auto_mode"
        : void 0;
    case "hook":
      return "hook";
    default:
      return;
  }
}
var Is = /[\p{L}\p{M}\p{N}_)}]\.(mp4|m4v|mov|webm|mkv|avi|mpe?g|wmv|flv|ogv|3gp)\b/iu;
function D0t(e, n) {
  if (n !== 0) return;
  try {
    let r = St(e, NRe);
    if (r !== void 0) c("shell_video_render", { video_tool: p(r) });
    if (Is.test(e) && ll().claim("shell_video_file_named")) c("shell_video_file_named");
  } catch (r) {
    Jq(
      new A(
        `Shell telemetry: counting a video render in a finished command threw (${i$(r)}), so none is counted. The command was not affected.`,
        "Shell telemetry: counting a video render in a finished command threw, so none is counted. The command was not affected.",
      ),
      r,
    );
  }
}
var Ps = new W(() => ({}));
function wt(e = "/sys/module/rcutree/parameters/jiffies_to_sched_qs") {
  if (!Tn() || Kh() || Ed()) return {};
  let n = nr(Ps);
  if (n.keys === void 0) {
    let r = /^\d{1,9}$/.exec(wH(e, 65536)?.trim() ?? "");
    n.keys = r === null ? {} : { limit: Number(r[0]) };
  }
  return n.keys;
}
function BEn(e) {
  if (e === void 0) return {};
  return {
    duration_ms: Math.round(e.wallMs * 1000) / 1000,
    ...(e.spawnMs !== void 0 && {
      stall_duration_ms: Math.round(e.spawnMs * 1000) / 1000,
      ...wt(),
    }),
    ...(e.cpu !== void 0 && {
      command_cpu_user_ms: e.cpu.userMs,
      command_cpu_system_ms: e.cpu.systemMs,
      left_process_running: e.cpu.leftProcessRunning,
    }),
    ...(e.procCpuMs !== void 0 && { command_proc_cpu_ms: e.procCpuMs }),
    ...(e.cpuAccount !== void 0 && {
      command_cgroup_cpu_ms: Math.round(e.cpuAccount.cpuMs * 1000) / 1000,
      command_cgroup_shared: e.cpuAccount.shared,
      ...(e.cpuAccount.sharedWithLeftRunningOnly && { reason: w("left_running_only") }),
    }),
  };
}
function Mde(e) {
  if (e.length <= 1000) return e;
  let n = SF(e, 500, 300, fYo),
    r = Tu(ol(e), n).trimEnd();
  return r
    ? `${n}
${r}`
    : n;
}
var Ms = 8192,
  vt = [
    [
      /^(?:=* ?(?:\d+ \w+, ){0,9}[1-9]\d* (?:failed|errors?)\b.{0,200} in \d[\d.]*s\b|FAIL Required test coverage of [\d.]+% not reached\.)/m,
      /^=* ?\d+ passed\b.{0,200} in \d[\d.]*s\b/m,
    ],
    [/^FAILED \([a-z ]+=\d/m, /^Ran \d+ tests? in [\d.]+s\s+OK\b/m],
    [
      /^(?:Tests?(?: Suites)?: +(?:\d+ \w+, ){0,9}[1-9]\d* failed\b|Jest: (?:".{0,200}" coverage threshold for \w+ \(.{0,20}\) not met: |Uncovered count for \w+ \(\d+\) exceeds |Coverage data for .{0,200} was not found\.))/m,
      /^Tests: +(?:\d+ \w+, ){0,9}\d+ passed, \d+ total\b/m,
    ],
    [
      /^ *(?:Tests?(?: Files)? +(?:\d+ \w+ \| ){0,9}[1-9]\d* failed\b.{0,80}\(\d+\)|Errors +[1-9]\d* errors?\b|ERROR: (?:Coverage for \w+ \([\d.]+%\) does not meet |Uncovered \w+ \(\d+\) exceed ).{0,200}threshold \()/m,
      /^ *Tests +(?:\d+ \w+ \| ){0,9}\d+ passed\b.{0,80}\(\d+\)/m,
    ],
    [/^ *[1-9]\d* failing\b/m, /^ *\d+ passing\b/m],
    [/^ *[1-9]\d* failed$/m, /^ *\d+ passed \([\d.]+(?:ms|s|m|h)\)/m, /^ {4}\S.{0,400} \u203A /m],
    [/^ *(?:[1-9]\d* fail|\d+ fail\r?\n *[1-9]\d* errors?)$/m, /^ *0 fail$/m],
    [/^[#\u2139] (?:fail|cancelled) [1-9]\d*$/m, /^[#\u2139] fail 0$/m],
    [/^FAILED \| \d+ passed\b/m, /^ok \| \d+ passed\b/m],
    [/^(?:--- FAIL: |FAIL(?:\t|$))/m, /^(?:ok {2}\t|PASS$)/m],
    [
      /^(?:test result: FAILED\.|error: (?:test failed|test run failed|\d+ targets? failed|could not compile)\b)/m,
      /^test result: ok\./m,
    ],
    [
      /^ *Summary \[[^\]\n]{0,40}\] [\d/]+ tests? run: .{0,200}\b[1-9]\d* (?:failed|timed out|exec failed)\b/m,
      /^ *Summary \[[^\]\n]{0,40}\] [\d/]+ tests? run: \d+ passed\b/m,
    ],
    [
      /^(?:\[\w+\] +)?Tests run: \d+, Failures: (?:[1-9]\d*, Errors: \d+|0, Errors: [1-9])/m,
      /^(?:\[\w+\] +)?Tests run: \d+, Failures: 0, Errors: 0\b/m,
    ],
    [
      /^(?:(?:\[\w+\] +)?BUILD FAIL(?:URE|ED)\b|\d+ tests? completed, [1-9]\d* failed\b)/m,
      /^(?:\[\w+\] +)?BUILD SUCCESS(?:FUL)?\b/m,
    ],
    [/^Failed! +- Failed:/m, /^Passed! +- Failed:/m],
    [
      /^\d+% tests passed, [1-9]\d* tests? failed out of \d+/m,
      /^100% tests passed, 0 tests failed out of \d+/m,
    ],
    [
      /^\d+ examples?, (?:[1-9]\d* failures?|0 failures, \d+ errors? occurred)\b/m,
      /^\d+ examples?, 0 failures\b/m,
    ],
    [/^(?:FAILURES|ERRORS)!$/m, /^OK \(\d+ tests?, \d+ assertions?\)/m],
  ];
function Ls(e) {
  let n = e.length - Ms,
    r = rd(
      n > 0
        ? e.slice(
            e.indexOf(
              `
`,
              n - 1,
            ),
          )
        : e,
    );
  if (vt.some(([l]) => l.test(r))) return "failed";
  return vt.some(([, l, a]) => l.test(r) && a?.test(r) !== !0) ? "passed" : "unknown";
}
var Bs = /^head(?:[ \t]+-(?:n[ \t]*)?([1-9]\d{0,8}))?(?:[ \t]+[\w./][\w./-]*)*$/;
function Ns(e, n) {
  let r;
  try {
    r = y_().parse(e, NRe);
  } catch {
    return !1;
  }
  let l = 0,
    a = 1 / 0,
    m = r ? [[r, !0]] : [];
  for (let h = m.pop(); h; h = m.pop()) {
    let [d, g] = h;
    if (d.type === "ERROR" || d.text === "" || d.type === "&") return !1;
    let _ = g && d.type === "command" ? Bs.exec(d.text) : null;
    if (_) l++, (a = Math.min(a, Number(_[1] ?? 10)));
    for (let b of d.children)
      m.push([
        b,
        g &&
          (d.type === "program" ||
            d.type === "list" ||
            d.type === "subshell" ||
            (d.type === "pipeline" && b === d.children.at(-1))),
      ]);
  }
  return (
    l === e.match(/\bhead\b/g)?.length &&
    It(
      n,
      `
`,
    ) < a &&
    !/^head: /m.test(n)
  );
}
function CUr(e, n, r, l) {
  try {
    if (
      e.bash_test_scope === void 0 ||
      e.bash_test_scope === "runs_no_tests" ||
      r.backgroundTaskId !== void 0
    )
      return;
    let a = Ls(r.outputFilePath === void 0 ? n : n.slice(r.stdout.length).replace(/^\n.*/, "")),
      m = e.bash_programs.split(",");
    return a === "passed" &&
      (r.code !== 0 ||
        r.interrupted ||
        r.timedOut === !0 ||
        m.includes("incomplete") ||
        (m.includes("head") &&
          (m.includes("exec") || l === void 0 || r.outputFilePath !== void 0 || !Ns(l, n))))
      ? "unknown"
      : a;
  } catch (a) {
    Jq(
      new A(
        `Bash telemetry: reading a command's test outcome threw (${i$(a)}), so its event has no bash_test_outcome. The command was not affected.`,
        "Bash telemetry: reading a command's test outcome threw, so its event has no bash_test_outcome. The command was not affected.",
      ),
      a,
    );
    return;
  }
}
function RUr(e, n, r, l, a) {
  try {
    let m = LJ(e, NRe);
    if (
      m.bash_test_scope === void 0 ||
      m.bash_test_scope === "runs_no_tests" ||
      r === void 0 ||
      r.outputFileSize !== void 0 ||
      n.outputFileSize > Zbe
    )
      return { commandClass: m, testOutcome: void 0 };
    let h = { code: r.code, interrupted: l, stdout: "" },
      d = n.outputFileRedundant ? r.stdout : a;
    return {
      commandClass: m,
      testOutcome:
        d !== void 0
          ? me(CUr(m, d, h, n.outputFileRedundant ? e : void 0))
          : VYe(n.taskId, EXn, n.outputFileSize, 1 / 0)
              .then((g) => me(CUr(m, g.content, h, void 0)))
              .catch((g) => {
                t(
                  `Background command ${n.taskId}: could not read the end of its output (${Uhe(g)}; the error's text is not logged, as it can name a file), so its tengu_background_shell_settled event has no bash_test_outcome. The command was not affected.`,
                );
                return;
              }),
    };
  } catch (m) {
    return (
      Jq(
        new A(
          `Bash telemetry: reading a finished background command threw (${i$(m)}), so its tengu_background_shell_settled event has none of its bash_ fields. The command was not affected.`,
          "Bash telemetry: reading a finished background command threw, so its tengu_background_shell_settled event has none of its bash_ fields. The command was not affected.",
        ),
        m,
      ),
      { commandClass: void 0, testOutcome: void 0 }
    );
  }
}
function xUr(e, n) {
  if (e instanceof Promise) e.then(n).catch((r) => i(H(r)));
  else n(e);
}
var Ds = 5000,
  Fs = 45000,
  $s = 1024,
  js = [
    /\(y\/n\)/i,
    /\[y\/n\]/i,
    /\(yes\/no\)/i,
    /\b(?:Do you|Would you|Shall I|Are you sure|Ready to)\b.*\? *$/i,
    /Press (any key|Enter)/i,
    /Continue\?/i,
    /Overwrite\?/i,
  ];
function Ws(e) {
  let n =
    e
      .trimEnd()
      .split(`
`)
      .pop() ?? "";
  return js.some((r) => r.test(n));
}
var kql =
  "The command is likely blocked on an interactive prompt. Stop this task and re-run with piped input (e.g., `echo y | command`) or a non-interactive flag if one exists.";
function vql(e) {
  return Mde(`${Iae}"${e}" appears to be waiting for interactive input`);
}
function PUr(e, n, r) {
  let l = Xm(e),
    a = 0,
    m = Date.now(),
    h = !1,
    d = !1,
    g = !1,
    _ = 0,
    b = setInterval(() => {
      if (g && ++_ < 6) return;
      (_ = 0),
        (g = !0),
        IRn(e).then(
          (E) => {
            if (((g = !1), h)) return;
            if (E > a) {
              if (((a = E), (m = Date.now()), d)) (d = !1), r?.();
              return;
            }
            if (d || Date.now() - m < Fs) return;
            KYe(l, $s).then(
              ({ content: D }) => {
                if (h || d || a !== E) return;
                if (!Ws(D)) {
                  m = Date.now();
                  return;
                }
                if (((d = !0), r === void 0)) (h = !0), clearInterval(b);
                n(AXn(D).trimEnd());
              },
              () => {},
            );
          },
          () => {
            g = !1;
          },
        );
    }, Ds);
  return (
    b.unref(),
    () => {
      (h = !0), clearInterval(b);
    }
  );
}
export {
  tT,
  pql,
  Zoa,
  q9t,
  era,
  P0t,
  IGs,
  MGs,
  vXn,
  EXn,
  EUo,
  mql,
  tra,
  nra,
  DGs,
  ZWe,
  TXn,
  LGs,
  ora,
  rra,
  SUr,
  FEn,
  wUr,
  sra,
  TUo,
  hql,
  gql,
  yql,
  bUr,
  AUo,
  $En,
  ira,
  CUo,
  kUr,
  bhe,
  O0t,
  Y9t,
  Zot,
  RUo,
  AXn,
  HGs,
  ert,
  I0t,
  ara,
  _ql,
  M0t,
  j0e,
  lra,
  xUo,
  vUr,
  EUr,
  TUr,
  Sql,
  PUo,
  LJ,
  wql,
  NRe,
  AUr,
  D0t,
  bql,
  UEn,
  Mde,
  BEn,
  CUr,
  RUr,
  xUr,
  kql,
  vql,
  PUr,
};
