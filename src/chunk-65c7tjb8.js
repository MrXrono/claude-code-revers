// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { sx } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { Yon, E1t } from "/$bunfs/root/chunk-12d113ev.js";
import { pSd } from "/$bunfs/root/chunk-9zhqsfn2.js";
import { yH } from "/$bunfs/root/chunk-gf8j5gbz.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { Dl } from "/$bunfs/root/chunk-sd318h3n.js";
function uso(e, r, t = "now") {
  if (e <= 0 || e >= 128) return;
  try {
    J(
      "error",
      "cli_exit_cause",
      {
        exit_code: e,
        cause: r,
        spawned_by_session: Boolean(s.CLAUDE_CODE_CHILD_SESSION || s.CLAUDECODE),
      },
      t,
    );
  } catch {}
}
function Jm(e) {
  console.error(Pe.red(e));
}
function Qn(e, r = "cli_error", t = "unnamed_cli_error", i = 1) {
  if (e) Jm(e);
  if (!Ed()) sx(r);
  uso(i, t), process.exit(i);
  return;
}
function xne(e) {
  if (e)
    process.stdout.write(
      e +
        `
`,
    );
  process.exit(0);
  return;
}
function O9e(e) {
  process.exit(e);
  return;
}
async function bp(e) {
  await new Promise((r) => {
    process.stdout.write(e, () => r());
  });
}
function LB(e) {
  process.stderr.write(
    Pe.yellow(As(e)) +
      `
`,
  );
}
var n = 2000,
  o = 250;
async function z3({ waitForOAuthRefresh: e = !0, exitsNext: r = !1 } = {}) {
  let t = Yon();
  if (e && !t) await E1t();
  if ((await ue(yH(), n), r && !t)) pSd();
  try {
    let { flushAnalyticsSinks: i } = await import("/$bunfs/root/chunk-53tpah52.js");
    await i();
  } catch {}
  if (e && t) await E1t(), await ue(yH(), o);
}
async function Qr(e) {
  await z3({ exitsNext: !0 }), process.exit(e);
  return;
}
function EAa(e) {
  let r = Dl(() => void Qr(0));
  e.on("end", r), e.on("error", r);
}
async function us(e, r, t) {
  if (e) Jm(e);
  return (await z3({ exitsNext: !0 }), Qn(void 0, void 0, r, t));
}
async function Nb(e) {
  if (e)
    process.stdout.write(
      e +
        `
`,
    );
  return (await z3({ exitsNext: !0 }), xne());
}
export { uso, Jm, Qn, xne, O9e, bp, LB, z3, Qr, EAa, us, Nb };
