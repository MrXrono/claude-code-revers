// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, j, I, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var fws = ["important", "pre_existing", "nit"],
  $Oi = f(() =>
    u({
      file: o().describe("Repo-relative path of the file the finding is in"),
      line: T().int().optional().describe("1-indexed line the finding anchors to"),
      summary: o().describe("Statement of the defect"),
      short_summary: o()
        .max(60)
        .optional()
        .describe(
          "Compressed label for compact UI (\u226460 chars): the claim alone, no rationale or consequence clause",
        ),
      failure_scenario: o().describe("Concrete inputs/state \u2192 wrong output/crash"),
      category: o()
        .max(40)
        .optional()
        .describe(
          'Short kebab-case slug of the finding type, e.g. "correctness", "simplification", "efficiency", "test-coverage"',
        ),
      severity: j(fws)
        .optional()
        .describe(
          "Set when the review instructions ask for it. important: a bug the change adds or makes worse; pre_existing: a bug that was there before the change; nit: a minor issue",
        ),
      verdict: j(["CONFIRMED", "PLAUSIBLE"])
        .optional()
        .describe("Set when a verify pass ran; absent on inline-only reviews"),
      outcome: j(["fixed", "skipped", "no_change_needed"])
        .optional()
        .describe("Set ONLY when re-reporting after applying fixes: what happened to this finding"),
    }),
  ),
  Dul = f(() =>
    Ne({
      level: j(["low", "medium", "high", "xhigh", "max"])
        .optional()
        .describe("Effort level the review ran at"),
      findings: I($Oi())
        .max(32)
        .describe("Verified findings, most-severe first; empty if none survived"),
    }),
  );
export { fws, $Oi, Dul };
