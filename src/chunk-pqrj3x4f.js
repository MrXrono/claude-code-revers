// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, zJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Zr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ewt, Tqs } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Ww, jC, g4s } from "/$bunfs/root/chunk-gxfgh1q1.js";
function ULt() {
  if (E() === "macos") return !0;
  return !1;
}
var gL = () => o() && !jC(),
  o = () => !ye() && !s.CLAUDE_CODE_REMOTE && Ewt(),
  SHr = () =>
    (o() ? ao().namesKeptInChild : [])
      .filter((e) => e !== "cc-plugin-keep-awake" || ULt())
      .map((e) => ({
        name: e,
        manifest: { name: e },
        path: Zr,
        source: `${e}@${Zr}`,
        repository: `${e}@${Zr}`,
        enabled: Tqs(`${e}@${Zr}`),
      })),
  wHr = () =>
    gL() ||
    (ye() &&
      Ww() === void 0 &&
      zJe() === void 0 &&
      !jC() &&
      !s.CLAUDE_JOB_DIR &&
      !s.CLAUDE_CODE_EVAL_CONFINED &&
      Ewt() &&
      (!s.CLAUDE_CODE_REMOTE || g4s()));
export { ULt, gL, SHr, wHr };
