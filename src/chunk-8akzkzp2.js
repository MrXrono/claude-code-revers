// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Qn } from "/$bunfs/root/chunk-65c7tjb8.js";
import { S, ri, M2e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { hmi, QJe, pho, mho } from "/$bunfs/root/chunk-4ja1j94k.js";
import { aos } from "/$bunfs/root/chunk-km97xqf9.js";
import { nol } from "/$bunfs/root/chunk-29fdzbea.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var w = "tengu_joyful_flamingo",
  T = "tengu_greedy_globe",
  y = "tengu_deep_marble",
  b = "tengu_lazy_locket",
  JEi = "tengu_tidy_sparrow",
  k = "tengu_crispy_fairy",
  f = new Map([
    ["help", "For help, run claude --help"],
    ["version", "For the version, run claude --version"],
    ["login", "To log in, run claude auth login"],
    ["logout", "To log out, run claude auth logout"],
    ["status", "To see whether you are logged in, run claude auth status"],
    [
      "config",
      "To see or change settings, run claude at a terminal and type /config, or open your settings files",
    ],
    ["migrate-installer", "To move to the native installer, run claude install"],
  ]),
  O = new Set(["config", "migrate-installer"]),
  r = {
    word: "code",
    instead: 'To run a command, put it right after claude, without "code", as in claude mcp list',
  };
function Xnl(n) {
  return pho().find(({ word: t }) => g(t, n));
}
function Jnl(n) {
  let t = n.args.length > 1 && n.args[0]?.toLowerCase() === r.word;
  if (!QJe() || (!t && (n.getOptionValue("continue") || n.getOptionValue("resume")))) return;
  let e = n.args.length > 0 ? n.args.slice(0, 1) : c();
  for (let o of e) {
    let s = o.toLowerCase(),
      a = f.get(s);
    if (a !== void 0) return { word: s, instead: a };
  }
  return e.some((o) => o.toLowerCase() === r.word) ? r : void 0;
}
function Qnl(n) {
  if (!QJe() || n.getOptionValue("continue") || n.getOptionValue("resume")) return;
  let t = [
    ...c().map((e) => ({ value: e, isAttached: !1 })),
    ...mho().map((e) => ({ value: e, isAttached: !0 })),
  ];
  for (let { value: e, isAttached: o } of t) {
    let s = e.toLowerCase(),
      a = s === r.word ? r.instead : f.get(s),
      d = g(e, n);
    if (!o && (d || (a !== void 0 && n.args.length === 0))) continue;
    if (o && e.length < 3 && !d) continue;
    let u = d ? e : aos(e, n.commands),
      l = a ?? (u && `If you meant the ${u} command, run claude ${u}`);
    if (l !== void 0)
      return {
        word: o ? `-d${e}` : e,
        instead: `${o ? "-d" : "--debug"} took ${e} as its value. ${l}. If you trust this folder and meant a debug filter, write --debug=${e}, which runs the folder's hooks and settings`,
        exitCode: 1,
      };
  }
  return;
}
function QEi(n) {
  if (!QJe()) return;
  return (n.args.length > 0 ? n.args.slice(0, 1) : c()).find((e) => e.startsWith("/"));
}
function Znl(n) {
  if (n.getOptionValue("continue") || n.getOptionValue("resume")) return [];
  let t = QEi(n);
  return [...c(), ...mho()].filter((e) => e.startsWith("/") && e !== t);
}
async function eol({ flag: n, word: t }, e) {
  let o = await yfn(w, e);
  if (o === void 0) return;
  let s =
    (n === "--debug" || n === "-d") && !hmi.has(t)
      ? `write --debug= in place of ${n}`
      : `start the line with "claude ${t}" and leave ${n} out`;
  Qn(
    `${n} took "${t}" as its value, so this line would start a session, not run that command. It stopped here because output isn't going to a terminal and ${o}. Nothing from this folder ran.
To run the command, ${s}. To start a session, run this at a terminal and accept the trust prompt, or, if you trust this folder, add -p and a prompt: -p runs its hooks and settings.`,
    void 0,
    "command_taken_as_value",
  );
}
async function ZEi(
  { word: n, instead: t, exitCode: e = O.has(n) ? 0 : 1 },
  o,
  s = n === r.word ? y : T,
) {
  let a = await yfn(s, o);
  if (a === void 0) return;
  Qn(
    `"${n}" isn't a Claude Code command, so this would have started a session. Claude Code stopped because output isn't going to a terminal and ${a}. Nothing from this folder ran.
${t}. To start a session, run this at a terminal. If you trust this folder, add -p and a prompt instead: -p runs the folder's hooks and settings.`,
    void 0,
    "command_word_in_launch",
    e,
  );
}
async function eTi(
  n,
  t,
  e = b,
  o = "For a command of your own with this name, if you trust this folder, add -p, which runs the folder's hooks and settings",
) {
  let s = await yfn(e, t);
  if (s === void 0) return;
  let [
      { buildBuiltinCommandTable: a, getRuntimeGatedBuiltinCommands: d },
      { c4eUpsellCommands: u },
      { isDispatchableInHeadless: l },
      { hasCommand: C },
      { parseSlashCommandInput: _ },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-pn4twqwg.js"),
      import("/$bunfs/root/chunk-wpms8vn3.js"),
      import("/$bunfs/root/chunk-8pbx9mz1.js"),
      import("/$bunfs/root/chunk-0yx2eqq9.js"),
      import("/$bunfs/root/chunk-vqw4r6at.js"),
    ]),
    { name: m } = _(n),
    p = [...a(), ...d()].filter((h) => !u.includes(h) && C(m, [h]));
  if (p.length === 0 || p.some(l)) return;
  Qn(
    `/${m} isn't available in this launch. Claude Code stopped because output isn't going to a terminal and ${s}. Nothing from this folder ran.
${f.get(m) ?? `Run claude /${m} at a terminal with output not redirected`}. ${o}.`,
    void 0,
    "terminal_command_in_piped_launch",
  );
}
async function tol(n, t) {
  await eTi(
    n,
    t,
    JEi,
    "The debug option took that command as its value, so it would not run. To start a session, run this line at a terminal or, if you trust this folder, add -p and a prompt: -p runs the folder's hooks and settings",
  );
}
function vpt(n) {
  let t = nol(n);
  if (t === void 0 || S(k, !0) === !1) return;
  let { option: e, problem: o, fix: s } = t;
  return (
    `${o} \xB7 ${s}
` + `Claude Code stopped before granting tools \xB7 for a tool list, repeat ${e} before it`
  );
}
async function yfn(n, t) {
  let e = "this folder isn't trusted, so no prompt could ask you to trust it";
  try {
    if ((await M2e(ae() ? t?.backend : void 0), ri() || S(n, !0) === !1)) return;
  } catch (o) {
    i(o),
      (e = "Claude Code couldn't read its config, so it can't tell whether this folder is trusted");
  }
  return e;
}
function c() {
  return pho()
    .filter(({ flag: n }) => n === "--debug" || n === "-d")
    .map(({ word: n }) => n);
}
function g(n, t) {
  return hmi.has(n) || t.commands.some((e) => e.name() === n || e.aliases().includes(n));
}
export { JEi, Xnl, Jnl, Qnl, QEi, Znl, eol, ZEi, eTi, tol, vpt, yfn };
