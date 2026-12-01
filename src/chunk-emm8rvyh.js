// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var f_r = `(async () => {'use strict';
`,
  hml = `
})()`;
function p_r(t) {
  return `(async () => {'use strict';
${t}
})()`;
}
function vTo(t) {
  Function(`async function _check() {'use strict';
${t}
}`);
}
function m_r(t, r) {
  let { parse: n } = import.meta.require("/$bunfs/root/chunk-v4qdr15h.js");
  return n(t, { sourceType: "script", ...r });
}
export { f_r, hml, p_r, vTo, m_r };
