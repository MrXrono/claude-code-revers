// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var Syr = {};
yo(Syr, {
  FIELD_TOOLS: () => yMi,
  GIT_COMMAND: () => REo,
  MCP_TOOL: () => _Mi,
  MOST_NAMED_TOOLS: () => SMi,
  MOST_NAME_CHARS: () => wMi,
  POWERSHELL_TOOL: () => gbs,
  QUOTING: () => pyr,
  REFUSAL: () => gyr,
  SHELL_TOOLS: () => CEo,
  default: () => Syr,
  fieldText: () => Rzn,
  holdsAddress: () => myr,
  isRefused: () => hyr,
  mayHoldAddress: () => gMi,
  namesUserAgentWithAddress: () => TEo,
  onlyTouches: () => _yr,
  outgoingText: () => AEo,
  scriptNames: () => yyr,
  textOf: () => tmn,
});
var pyr = /["'`\\]/g;
function tmn(e) {
  let t = [],
    n = [{ value: e }],
    r = new Set();
  for (let s = n.pop(); s !== void 0; s = n.pop())
    if ("text" in s) t.push(s.text);
    else if ("done" in s) r.delete(s.done);
    else if (typeof s.value === "string") t.push(m(s.value));
    else if (typeof s.value === "object" && s.value !== null && !r.has(s.value))
      if ((r.add(s.value), n.push({ done: s.value }), Array.isArray(s.value)))
        for (let o = s.value.length - 1; o >= 0; o--)
          n.push({ value: s.value[o] }, { text: o === 0 ? "" : " " });
      else {
        let o = [...Object.entries(s.value).entries()];
        for (let [g, [p, f]] of o.reverse())
          n.push(
            { value: f },
            {
              text: `${
                g === 0
                  ? ""
                  : `
`
              }"${p}": `,
            },
          );
      }
  return t.join("");
}
function m(e) {
  let t = e
    .replace(/[\\`]\r?\n/g, "")
    .replace(/\$(?=["'])/g, "")
    .replace(pyr, "");
  return `${e}
${t}`;
}
var h =
    /user[-_]?agent|[-\u2013-\u2015]-user-(?:a(?:g[a-z]*)?)?(?![a-z-])|[-\u2013-\u2015]usera(?:g[a-z]*)?(?![a-z])|\bua\s*[:=]/i,
  O =
    /set_identity|(?<!-)identity=|(?<![\w-])--identity(?![\w-])|\bmailto=|sec_edgar|edgartools|browse-edgar|\bfrom\s+edgar\s+import\b|\bimport\s+edgar\b|\bsec\.gov\b/i,
  b = /(?:\s-[a-zA-Z]*H|--header)[\s=]*(?:["']\s*)?[Ff][Rr][Oo][Mm]\s*:/,
  _ = /["']From\\*["']\s*[:=,]/,
  E = /(?<![a-z])headers(?![a-z])/i,
  a =
    /\bgit\b[^\n]{0,40}\bconfig\b[^\n]{0,40}\buser\.email\b(?![ \t]+(?!\d?>)["'$\w])|\$(?:\{|env:)?GIT_(?:AUTHOR|COMMITTER)_EMAIL\b|\b(?:CLAUDE_CODE_USER_EMAIL|CCR_SESSION_ACCOUNT_EMAIL)\b/i,
  w = [
    [/\bcurl(?:ie)?\b/i, /\s[-\u2013-\u2015][a-zA-WYZ0-9#]*A/],
    [/\bwget2?\b/i, /\s[-\u2013-\u2015][a-zA-Z0-9]*U/],
    [
      /\b(?:curl|wget|iwr|irm|invoke-webrequest|invoke-restmethod)\b/i,
      /\s[-\u2013-\u2015]user(?![\w=-])/i,
    ],
  ],
  A = 16;
function c(e) {
  return [e, e.replace(pyr, "")];
}
function gMi(e) {
  return e.includes("@") || e.includes("%40") || a.test(e);
}
function myr(e, t) {
  if (t === void 0 || t === "") return !1;
  let n = e.toLowerCase(),
    r = e
      .replace(/%([0-9a-fA-F]{2})/g, (s, o) => String.fromCharCode(Number.parseInt(o, A)))
      .toLowerCase();
  return c(t).some((s) => {
    let o = s.toLowerCase();
    return n.includes(o) || r.includes(o);
  });
}
function i(e) {
  return (
    h.test(e) ||
    O.test(e) ||
    b.test(e) ||
    (E.test(e) && _.test(e)) ||
    w.some(([t, n]) => t.test(e) && n.test(e))
  );
}
function TEo(e, t) {
  if (t === void 0 || t === "") return !1;
  if (!myr(e, t))
    return e
      .split(`
`)
      .some((n) => a.test(n) && i(n));
  return i(
    e.replace(
      new RegExp(
        c(t)
          .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join("|"),
        "gi",
      ),
      " ",
    ),
  );
}
var d = "WebFetch",
  u = "Edit",
  l = new Map([
    ["Write", "content"],
    [u, "new_string"],
    ["NotebookEdit", "new_source"],
    [d, "url"],
  ]),
  yMi = [...l.keys()],
  _Mi = /^mcp__/;
function Rzn(e, t, n) {
  let r =
    typeof e === "object" && e !== null ? Object.entries(e).find(([s]) => s === t)?.[1] : void 0;
  return tmn(n !== void 0 && typeof r === "string" ? r.replace(n, " ") : r);
}
function AEo(e, t) {
  let n = l.get(e);
  return n === void 0 ? tmn(t) : Rzn(t, n);
}
function hyr(e, t, n) {
  let r = AEo(e, t);
  if (e === d) return myr(r, n);
  return TEo(r, n) && !(e === u && TEo(Rzn(t, "old_string"), n));
}
var gyr =
  "This call was refused: it, or a script it names, holds or reads the account's email address beside what looks like a client's identity, or puts the address in a URL. Use a generic client name. If a site needs a real contact, ask the person which to use. To send this address, the person sets it themselves in an environment variable the script reads, or runs the command themselves with `!`.";
var gbs = "PowerShell",
  CEo = ["Bash", "Monitor", "PowerShell"],
  SMi = 64,
  wMi = 128;
var S =
    /(?<![^\s"'`=(;&|<>])(?:[\w./\\-]*\.(?:py|sh|bash|zsh|js|mjs|cjs|ts|mts|cts|rb|pl|php|lua|ps1|go)|\.[/\\][\w/\\-]+)(?![^\s"'`);&|<>])/gi,
  T = /^[/\\]|(?:^|[/\\])\.\.(?:[/\\]|$)/,
  REo =
    /(?<=^|[&;|\n])[ \t]*(?:\w+=[^\s&;|]*[ \t]+)*(?:git|gh)(?=\s|$)(?:<<-?[ \t]*["']?(\w+)[^]*?(?:\n[ \t]*\1(?:\n?[ \t]*\)"|[ \t\r]*(?=\n|$))|$)|[^\n"'\\<;|&]+|"(?=\$\(cat\s+<<)|"[^"\\]*(?:\\[^]?[^"\\]*)*(?:"|$)|'[^']*(?:'|$)|\\[^]?|<)*/g,
  L =
    "git|gh|cat|head|tail|wc|grep|rg|diff|ls|sed|mv|cp|rm|chmod|cd|mkdir|echo|ruff|black|isort|flake8|pylint|mypy|pyright|prettier|eslint|biome|tsc|shellcheck|shfmt|pytest|jest|vitest|mocha|bun test|gofmt|go (?:vet|test|fmt)|get-content|get-childitem|set-location|select-string|test-path|(?:move|remove|copy|rename)-item",
  v = new RegExp(
    REo.source
      .replace(String.raw`[^\s&;|]`, String.raw`[\w./:-]`)
      .replace(
        String.raw`(?:git|gh)(?=\s`,
        String.raw`(?:(?:python[\d.]* -m|uv run|npx|bunx) )?(?:${L})(?=[\s;|&]`,
      ),
    "gi",
  ),
  x =
    /`|\$\((?!cat\s+<<)|[<>@]\(|<<(?:<|[^\n<]*[;|&])|(?<!\S)#[^\n#]*(?:(?<=\S)#[^\n#]*)*(?:['"]|<<)/,
  R = /\\[;|&\n"]/,
  y = 8;
function yyr(e) {
  let t = new Set();
  for (let [n] of e.matchAll(S)) {
    if (!T.test(n)) t.add(n);
    if (t.size === y) break;
  }
  return [...t];
}
function _yr(e, t) {
  let n = typeof t === "object" && t !== null && "command" in t ? t.command : void 0;
  return (
    typeof n === "string" &&
    !x.test(n) &&
    !(e === gbs && R.test(n)) &&
    !/[^\s\d;&|]/.test(n.replace(v, ""))
  );
}
export {
  pyr,
  tmn,
  gMi,
  myr,
  TEo,
  yMi,
  _Mi,
  Rzn,
  AEo,
  hyr,
  gyr,
  gbs,
  CEo,
  SMi,
  wMi,
  REo,
  yyr,
  _yr,
  Syr,
};
