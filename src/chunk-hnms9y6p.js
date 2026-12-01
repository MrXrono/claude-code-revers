// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var _Eo = (o) => {
  let { WorktreeCreate: r, WorktreeRemove: t } = Object(o.hooks);
  return [r, t].some((e) => Array.isArray(e) && e.length > 0);
};
export { _Eo };
