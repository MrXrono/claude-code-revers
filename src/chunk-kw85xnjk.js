// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { xpd, J8r, VQ, lH, Lie, kD } from "/$bunfs/root/chunk-jcvt2azr.js";
import { doe, crn, _E, pZ } from "/$bunfs/root/chunk-tgngjq0q.js";
import { ySl } from "/$bunfs/root/chunk-kea9kwcq.js";
async function yar() {
  if (!pZ() || !crn()) return !1;
  if (lH("afterSignIn") !== void 0) return !0;
  return (
    !VQ({ skipDaemonLoginSnapshot: !0, skipTokensThatLoginClears: !0 }) &&
    !Lie() &&
    _E() === "profile-explicit" &&
    (await ySl())
  );
}
class GBn extends A {
  constructor() {
    super(
      "Claude Code didn't start this sign-in, and nothing on this computer changed. This sign-in creates an API key, which Claude Code won't use while ANTHROPIC_PROFILE stays as it is, and it removes any sign-in that Claude Code has saved. To sign in to the named profile, run `ant auth login --profile <name>` with the name in ANTHROPIC_PROFILE, then restart Claude Code. Or correct or unset ANTHROPIC_PROFILE wherever it is set (shell, launcher, or a settings file), restart Claude Code, and sign in again.",
      "A Console key sign-in was not started: ANTHROPIC_PROFILE would set the key aside",
    );
    this.name = "KeySignInNotStartedError";
  }
}
function XXa() {
  let e = J8r();
  if (e === void 0 || !doe(pZ() ?? "")) return e;
  return "ANTHROPIC_PROFILE is set, so Claude Code won't use a Claude account sign-in made here until you unset that variable and restart. If the named profile has no working sign-in, Claude Code will stop sending your prompts once you have signed in. Signing in can also sign the named profile out. To sign in to the named profile, run `ant auth login --profile <name>` with the name in ANTHROPIC_PROFILE, then restart Claude Code.";
}
function Hyo() {
  let e = kD();
  return e === void 0 ? void 0 : xpd(e);
}
export { yar, GBn, XXa, Hyo };
