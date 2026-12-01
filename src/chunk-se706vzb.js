// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _0, xE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Lg } from "/$bunfs/root/chunk-16659z4r.js";
import { oie } from "/$bunfs/root/chunk-z69z4cas.js";
function jaa(e) {
  if (e.loadedFrom === void 0) return Boolean(e.isMcp);
  switch (e.loadedFrom) {
    case "skills":
    case "commands_DEPRECATED":
    case "plugin":
    case "managed":
    case "bundled":
      return !1;
    case "syncedSkills":
    case "mcp":
    case "memoryStore":
    case "attachedFolder":
    case "userElsewhere":
      return !0;
  }
}
function BSt(e) {
  if (e.bodyWrittenElsewhere) return !0;
  if (e.loadedFrom === "syncedSkills") return !yHt() || jd().textAlone;
  return jaa(e);
}
function yHt() {
  return Boolean(s.CLAUDE_CODE_REMOTE) || Boolean(s.CLAUDE_CODE_IS_COWORK) || Lg();
}
function QTn() {
  return {
    hooks: void 0,
    allowedTools: [],
    disallowedTools: [],
    executionContext: void 0,
    agent: void 0,
    background: void 0,
    model: void 0,
    effort: void 0,
    shell: void 0,
    paths: void 0,
    fallback: void 0,
    createdBy: void 0,
    displayName: void 0,
    metadata: void 0,
  };
}
function KJn(e) {
  return {
    description: i(e.description),
    argumentHint: e.argumentHint === void 0 ? void 0 : i(e.argumentHint),
    whenToUse: e.whenToUse === void 0 ? void 0 : i(e.whenToUse),
    argumentNames: e.argumentNames.map(i),
  };
}
function ZTn(e) {
  return { ...KJn(e), argumentHint: e.argumentHint === void 0 ? void 0 : t(e.argumentHint) };
}
function T3l(e) {
  return { ...ZTn(e), displayName: Waa(e.displayName), fallback: void 0 };
}
function Waa(e) {
  return e === void 0 ? void 0 : oie(e);
}
function i(e) {
  return _0(t(e));
}
function t(e) {
  return xE(e, " ", { keepSpelledJoiners: !0 });
}
function eAn(e) {
  return _0(
    e.replace(/[\p{Cc}\p{Cs}]/gu, (n) =>
      n === "\t" ||
      n ===
        `
` ||
      n === "\r"
        ? n
        : "",
    ),
  );
}
export { jaa, BSt, yHt, QTn, KJn, ZTn, T3l, Waa, eAn };
