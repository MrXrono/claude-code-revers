// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var jyr = "/extra-usage is now /usage-credits",
  PGd = async (a, t) => {
    let { call: e } = await import("/$bunfs/root/chunk-mn1847a7.js");
    return {
      type: "text",
      value: `/extra-usage is now /usage-credits

${(await e(a, t)).value}`,
    };
  };
export { jyr, PGd };
