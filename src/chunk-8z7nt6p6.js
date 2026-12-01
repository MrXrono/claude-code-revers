// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Sss } from "/$bunfs/root/chunk-h74qjyr6.js";
import { u1r } from "/$bunfs/root/chunk-w7egdcfq.js";
import { RN } from "/$bunfs/root/chunk-h4ftnyhr.js";
var e = 2000;
async function Ljn() {
  if (E() === "windows") {
    RN();
    return;
  }
  await ue(
    u1r().catch(() => {
      return;
    }),
    e,
  );
}
function mel() {
  return E() === "windows" || Sss() !== void 0;
}
export { Ljn, mel };
