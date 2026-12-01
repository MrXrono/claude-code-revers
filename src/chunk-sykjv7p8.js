// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ile } from "/$bunfs/root/chunk-af3e88xz.js";
function E() {
  if (
    process.env.CLAUDE_CODE_REMOTE_SESSION_ORIGIN === "review" &&
    process.env.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc" &&
    process.env.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted"
  )
    ile(() => {});
}
export { E as guardRunnerReviewTokens };
