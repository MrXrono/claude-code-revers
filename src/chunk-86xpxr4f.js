// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
class YX extends Error {
  timeoutMs;
  constructor(e, r) {
    super(`${e} timed out after ${r}ms`);
    this.timeoutMs = r;
    this.name = "BoundedTimeoutError";
  }
}
async function fa(e, r, n) {
  let t,
    o = new Promise((c, i) => {
      t = setTimeout((s, u, m) => s(new YX(u, m)), Math.min(r, 2147483647), i, n, r);
    });
  try {
    return await Promise.race([e, o]);
  } finally {
    if (t) clearTimeout(t);
    e.catch(() => {});
  }
}
var X4e = 5000;
function $w(e, r) {
  return fa(e, X4e, `[runner:stuck] fs op '${r}' (check TMPDIR mount health)`);
}
export { YX, fa, X4e, $w };
