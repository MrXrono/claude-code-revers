// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { OUt, lH, fl, Hm, Rt, blt, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { o4 } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { T1l } from "/$bunfs/root/chunk-62p71cx8.js";
import { qhe } from "/$bunfs/root/chunk-a8gvj3v1.js";
function i8t() {
  if (!Sa()) return !1;
  return blt();
}
function i() {
  return !s() && i8t() && !ye() && S("tengu_c4e_slash_upsell", !1);
}
T1l({ isC4EUpsellCommandEnabled: i });
function t() {
  try {
    return (
      fl().source === "none" && Hm({ skipRetrievingKeyFromApiKeyHelper: !0 }).source === "none"
    );
  } catch {
    return !1;
  }
}
function o(e) {
  if (e.managedDisabled?.isDisabled())
    return { variant: "policy_disabled", value: e.managedDisabled.reason };
  if (t()) {
    let n = lH();
    return {
      variant: "signed_out",
      value:
        n === void 0
          ? `/${e.name} requires a claude.ai subscription. Run /login to sign in with your claude.ai account.`
          : OUt(n, `/${e.name} can't be used`, { needs: `/${e.name} needs`, toUse: "To use it" }),
    };
  }
  return {
    variant: "c4e",
    value: `/${e.name} is available with Claude for Enterprise \u2014 ask your admin about migrating from API-key access.`,
  };
}
function a(e) {
  return {
    type: "local",
    name: e.name,
    aliases: e.aliases,
    description: `${e.description} \u2014 available with Claude for Enterprise`,
    isEnabled: i,
    isHidden: !0,
    supportsNonInteractive: !1,
    load: () =>
      Promise.resolve({
        call: async () => {
          let { variant: n, value: r } = o(e);
          return (
            l("tengu_c4e_slash_upsell_shown", { command: p(e.name), variant: p(n) }),
            { type: "text", value: r }
          );
        },
      }),
  };
}
function s() {
  return Rt();
}
var OJi = [
  a({ name: "ultraplan", description: "A cloud session drafts a plan you can edit and approve" }),
  a({
    name: "ultrareview",
    description: "Find and verify bugs in your branch using a cloud session",
  }),
  a({ name: "teleport", aliases: ["tp"], description: "Resume a cloud session here" }),
  a({
    name: "remote-control",
    aliases: ["rc"],
    description: "Control this session from your phone or claude.ai/code",
    managedDisabled: { isDisabled: () => o4(), reason: qhe },
  }),
  a({
    name: "schedule",
    aliases: ["routines"],
    description: "Create and manage scheduled tasks that run in the cloud",
  }),
  a({ name: "autofix-pr", description: "Monitor and autofix any issues with the current PR" }),
];
export { i8t, OJi };
