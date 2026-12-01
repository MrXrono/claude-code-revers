// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Jt, s9o } from "/$bunfs/root/chunk-146dcaqz.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Sze, aPe, DR, lPe } from "/$bunfs/root/chunk-6n4d71ge.js";
import { md } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { cht, _Vn } from "/$bunfs/root/chunk-n6s92vn2.js";
import { rK } from "/$bunfs/root/chunk-67afmpra.js";
import { Mu } from "/$bunfs/root/chunk-13kvryr4.js";
import { snd, bVr } from "/$bunfs/root/chunk-emxvxqz4.js";
function d() {
  return (DR() || (aPe() && lPe())) && _Vn();
}
function aws(t) {
  return t.policyKey === void 0 || Pn(t.policyKey);
}
function h(t) {
  return !rK() && (s.CLAUDE_CODE_HOST_ARTIFACT_TYPE_COMMANDS?.includes(t) ?? !1) && !Sze();
}
function lws(t) {
  return h(t) || d();
}
function p(t) {
  return lws(t.name) && aws(t);
}
var izn = {
    name: "design",
    intent: "design",
    typeTitle: "Design",
    policyKey: "allow_cobalt_plinth_bramble",
    nounPhrase: "a design",
    askWhenNoBrief: "what they want designed",
    description: "Make a new Design artifact from a brief",
    argumentHint: "[what to design]",
  },
  y = {
    name: bVr,
    intent: "slides",
    typeTitle: "Slides",
    policyKey: "allow_cobalt_plinth_juniper",
    nounPhrase: "a slide deck",
    askWhenNoBrief: "what the deck should be about",
    description: "Make a new Slides deck artifact from a brief",
    argumentHint: "[what the deck is about]",
  },
  u = {
    name: "motion",
    typeTitle: "Motion",
    nounPhrase: "an animation",
    description: "Make a new Motion artifact from a brief",
    argumentHint: "[what the animation shows]",
    rowFromHost: !0,
  };
function dws(
  { name: t, intent: o, typeTitle: e, nounPhrase: i, askWhenNoBrief: r, whyNotListed: n },
  c,
) {
  let l = c.trim(),
    f = n === void 0 ? "say so plainly" : `say plainly that ${n},`;
  return [
    (md() || h(t) || (aPe() && !DR())
      ? o !== void 0
        ? `\`/${t}\` was invoked: a request for ${i} made as a NEW Artifact from the published Artifact type titled "${e}". Find that type among the Artifact types your artifact tools offer this user, the way their own guidance says to (if that leaves more than one with that title, ask the user which before creating). Create the new Artifact from it with a \`title\` drawn from the brief and nothing else yet, because the result of that call carries the type's instructions, then fill it by following them. If no type titled "${e}" is offered to this user, say so plainly; if the tool result that told you so suggests another route, take it, and otherwise offer to make ${i} another way.`
        : `\`/${t}\` was invoked: a request for ${i} made as a NEW Artifact from the published Artifact type titled "${e}". Skip any quickstart step your artifact tools have, which has no option for this type: list all the Artifact types they offer this user and take the first-party type titled "${e}" (a first-party row starts with a tier in brackets, such as \`[core]\`; if no row has one, go by title alone; if more than one row fits, ask the user which before creating). Create the new Artifact from it with a \`title\` drawn from the brief and nothing else yet, because the result of that call carries the type's instructions, then fill it by following them. If no type that fits is offered to this user, ${f} and offer to make ${i} another way.`
      : void 0) ??
      (o === void 0
        ? `\`/${t}\` was invoked: a request for ${i} made as a NEW Artifact from the published Artifact type titled "${e}". ${cht() ? "No quickstart call is needed: use" : "Use"} the \`${Jt}\` tool to list the Artifact types available to this user (\`type_query: "${e}"\`), take the first-party type titled "${e}" (a first-party row opens with its tier in brackets, such as \`[core]\`; if more than one has that title, ask the user which before creating), create the new Artifact from its \`type_url\` \u2014 a \`title\` drawn from the brief, and no files at first so the type's instructions arrive \u2014 then fill it by following those instructions. If no first-party type titled "${e}" is listed for this user, ${f} and offer to make ${i} another way.`
        : cht()
          ? `\`/${t}\` was invoked: a request for ${i} made as a NEW Artifact from the published Artifact type titled "${e}". Call the \`${Jt}\` tool with \`action: "quickstart"\` and \`intent: "${o}"\` (adding \`design_systems: false\` if you already have a design system's link or the user declined one), then do what its result says: create the new Artifact from the type it names \u2014 a \`title\` drawn from the brief, and no files at first so the type's instructions arrive \u2014 and fill it by following those instructions. If it says no such type is listed for this user, say so plainly, then do what it says instead.`
          : `\`/${t}\` was invoked: a request for ${i} made as a NEW Artifact from the published Artifact type titled "${e}". Use the \`${Jt}\` tool the way its Artifact-types guidance describes: list the Artifact types available to this user (\`type_query: "${e}"\`), take the listed type whose title is "${e}" (if more than one has that title, ask the user which before creating), create the new Artifact from its \`type_url\` \u2014 a \`title\` drawn from the brief, and no files at first so the type's instructions arrive \u2014 then fill it by following those instructions. If no type titled "${e}" is listed for this user, say so plainly and offer to make ${i} another way.`),
    l
      ? `The brief:

${l}`
      : r === void 0
        ? "No brief was given. Ask nothing yet and use a short placeholder title: the type's instructions say how to ask the user, and that one round of questions covers the subject."
        : `No brief was given \u2014 ask the user ${r} before creating anything. Ask once, with one card, one form or one plain message. Once that has been answered, skipped or timed out, treat any questions the type's instructions ask about what to make as settled: decide, use clearly marked placeholders if there is still no subject, and say what you assumed.`,
  ].join(`

`);
}
function cws() {
  a(y);
}
function uws() {
  a(u);
}
function FOi() {
  a(
    {
      name: snd,
      typeTitle: "Whiteboard",
      policyKey: s9o,
      nounPhrase: "a whiteboard",
      askWhenNoBrief: "what the whiteboard is for",
      whyNotListed: "Whiteboard is in beta and may not be available on their account yet",
      description: "Make a new Whiteboard artifact from a brief",
      argumentHint: "[what the whiteboard is for]",
    },
    { policy: "allow_cobalt_plinth" },
  );
}
function a(t, o) {
  Mu({
    name: t.name,
    description: t.description,
    argumentHint: t.argumentHint,
    policyGate: o,
    isEnabled: () => p(t),
    userInvocable: !0,
    rowFromHost: t.rowFromHost,
    disableModelInvocation: !0,
    async getPromptForCommand(e) {
      return [{ type: "text", text: dws(t, e) }];
    },
  });
}
export { aws, lws, izn, dws, cws, uws, FOi };
