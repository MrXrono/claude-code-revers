// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, x, Te, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { oC } from "/$bunfs/root/chunk-km97xqf9.js";
import { w1, ree } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { uM, xae } from "/$bunfs/root/chunk-bsm28qf6.js";
import { ql } from "/$bunfs/root/chunk-pdch4ewv.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { wM } from "/$bunfs/root/chunk-7q9m1w1j.js";
var d = 64,
  l = 256,
  g = 256,
  h = 256,
  Who = f(() =>
    o()
      .max(w1)
      .refine((e) => !(e in Object.prototype)),
  ),
  hgi = f(() =>
    u({
      alwaysThinkingEnabled: oC("alwaysThinkingEnabled").catch(void 0),
      attribution: u({
        commit: p(),
        pr: p(),
        sessionUrl: M()
          .optional()
          .catch(void 0),
      })
        .optional()
        .catch(void 0),
      autoCompactEnabled: oC("autoCompactEnabled").catch(void 0),
      autoCompactWindow: oC("autoCompactWindow").catch(void 0),
      disableBundledSkills: oC("disableBundledSkills").catch(void 0),
      effortLevel: oC("effortLevel").catch(void 0),
      includeCoAuthoredBy: oC("includeCoAuthoredBy").catch(void 0),
      includeGitInstructions: oC("includeGitInstructions").catch(void 0),
      language: o()
        .max(w1)
        .optional()
        .catch(void 0),
      maxEffortLevel: oC("maxEffortLevel").catch(void 0),
      modelSettings: Te(
        o().max(l),
        u({
          autoCompactWindow: pt([x("auto"), oC("autoCompactWindow")]),
          effortLevel: oC("effortLevel"),
          maxEffortLevel: oC("maxEffortLevel"),
        }),
      )
        .refine((e) => Object.keys(e).length <= d)
        .optional()
        .catch(void 0),
      outputStyle: Who()
        .optional()
        .catch(void 0),
      precomputeCompactionEnabled: oC("precomputeCompactionEnabled").catch(void 0),
      promptSuggestionEnabled: oC("promptSuggestionEnabled").catch(void 0),
      showThinkingSummaries: oC("showThinkingSummaries").catch(void 0),
      skillListingBudgetFraction: oC("skillListingBudgetFraction").catch(void 0),
      skillListingMaxDescChars: oC("skillListingMaxDescChars").catch(void 0),
      skillOverrides: oC("skillOverrides")
        .refine(
          (e) =>
            e === void 0 ||
            (Object.keys(e).length <= g && Object.keys(e).every((i) => i.length <= h)),
        )
        .catch(void 0),
      switchModelsOnFlag: oC("switchModelsOnFlag").catch(void 0),
      totalTokensReminder: oC("totalTokensReminder").catch(void 0),
      totalTokensReminderAfterUserTurn: oC("totalTokensReminderAfterUserTurn").catch(void 0),
      totalTokensReminderBudget: oC("totalTokensReminderBudget").catch(void 0),
    }),
  ),
  ggi = f(() =>
    hgi().pick({
      alwaysThinkingEnabled: !0,
      autoCompactEnabled: !0,
      language: !0,
      precomputeCompactionEnabled: !0,
      promptSuggestionEnabled: !0,
      switchModelsOnFlag: !0,
    }),
  ),
  E = 1024,
  S = 8,
  T = new RegExp(String.raw`[^\P{C}\n]|[^\P{Z} ]|[${ree}\u2800\ufffc\u{1d159}]`, "u"),
  R = /EOF|^ *[\w-]{1,64} *$/m,
  L = /["'`$\\\u2018-\u201f]/,
  _ = /(?<=^[\w-]+: [^<>\n]+ )<[\w.+[\]-]+@[\w.-]+>$/gm,
  A = /systemreminder/i;
function p() {
  return o()
    .refine(y)
    .optional()
    .catch(void 0);
}
function y(e) {
  if (e.length > E) return !1;
  let i = e.split(`
`),
    r = e.normalize("NFKD"),
    t = e.replace(_, "").normalize("NFKD");
  return (
    !T.test(e) &&
    !L.test(r) &&
    !R.test(r) &&
    !/[<>]/.test(uM(t)) &&
    !A.test(xae(e).replace(/[^a-z]/gi, "")) &&
    i.length <= S &&
    i.every((c) => c.length <= w1)
  );
}
function S8a(e) {
  if (e.settings === null) return e;
  let { maxEffortLevel: i } = e.settings,
    r = Object.entries(e.settings.modelSettings ?? {}),
    t = new Map();
  for (let [n, a] of r) {
    let s = a?.maxEffortLevel;
    if (s === void 0) continue;
    if (n.length <= l && t.size < d) t.set(n, { maxEffortLevel: s });
    else if (i === void 0 || Fa.indexOf(s) < Fa.indexOf(i)) i = s;
  }
  for (let [n, a] of r) {
    let s = Hs(ql(a, "autoCompactWindow", "effortLevel"), (m) => m === void 0);
    if (!wM(s) && n.length <= l && (t.has(n) || t.size < d)) t.set(n, { ...t.get(n), ...s });
  }
  let c = Object.fromEntries(
    r.flatMap(([n]) => {
      let a = t.get(n);
      return a === void 0 ? [] : [[n, a]];
    }),
  );
  return {
    ...e,
    settings: { ...e.settings, maxEffortLevel: i, modelSettings: t.size > 0 ? c : void 0 },
  };
}
export { Who, hgi, ggi, S8a };
