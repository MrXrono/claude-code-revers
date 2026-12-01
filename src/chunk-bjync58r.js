// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var n3r = [
  "mcp__Claude_Preview__",
  "mcp__Claude_Browser__",
  "mcp__remote-devices__Claude_Browser__",
];
var w4o = "mcp__claude-device__chrome_",
  Bce = [
    "mcp__claude-in-chrome__",
    "mcp__Claude_in_Chrome__",
    "mcp__remote-devices__claude-in-chrome__",
    "mcp__remote-devices__Claude_in_Chrome__",
    "mcp__claude-device__chrome_",
    ...n3r,
  ];
function c(_) {
  if (!_.startsWith("mcp__claude-device__chrome_")) return null;
  let e = _.slice(27);
  return e === "" || e.startsWith("_") || e.includes("__") ? null : e;
}
function EEa(_) {
  let e = c(_);
  return e === null ? _ : "mcp__claude-in-chrome__" + e;
}
function Ndd(_, e) {
  let n = c(_);
  return n !== null && e === "chrome_" + n ? n : e;
}
var t = new RegExp("(?<![\\w-])mcp__claude-device__chrome_[\\w-]*", "g");
function C7s(_) {
  return _.replace(t, (e) =>
    e === "mcp__claude-device__chrome_" ? "mcp__claude-in-chrome__" : EEa(e),
  );
}
var o3r = "Claude in Chrome action on ";
function Dx(_) {
  return Bce.some((e) => _.startsWith(e));
}
var s = [
  "mcp__remote-devices__Claude_Preview__",
  "mcp__claude-for-chrome__",
  "mcp__remote-devices__claude-for-chrome__",
];
function Men(_) {
  return Dx(_) || s.some((e) => _.startsWith(e));
}
var E = [
  "mcp__claude-device__lcl-claude-in-chrome-",
  "mcp__claude-device__lcl-Claude_in_Chrome-",
  "mcp__claude-device__lcl-claude-for-chrome-",
  "mcp__claude-device__lcl-Claude_Browser-",
  "mcp__claude-device__lcl-Claude_Preview-",
];
function TEa(_) {
  return E.some((e) => _.startsWith(e));
}
var o = "browser_batch",
  i = `mcp__remote-browser__${o}`;
function r3r(_, e) {
  if (
    !_.endsWith(o) ||
    !(Men(_) || TEa(_) || _ === i) ||
    typeof e !== "object" ||
    e === null ||
    !("actions" in e) ||
    !Array.isArray(e.actions)
  )
    return [];
  let n = _.slice(0, -o.length);
  return e.actions.flatMap((r) =>
    typeof r === "object" && r !== null && "name" in r && typeof r.name === "string"
      ? [{ toolName: n + r.name.replace(/^.*__/s, ""), toolInput: "input" in r ? r.input : {} }]
      : [],
  );
}
function _kt(_) {
  return n3r.some((e) => _.startsWith(e));
}
export { n3r, w4o, Bce, EEa, Ndd, C7s, o3r, Dx, Men, TEa, r3r, _kt };
