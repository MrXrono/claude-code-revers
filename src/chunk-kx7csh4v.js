// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { zi } from "/$bunfs/root/chunk-n4zf9tpy.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
function pi(k) {
  let A = v(7),
    {
      action: K,
      context: w,
      fallback: N,
      description: n,
      twice: R,
      parens: r,
      bold: i,
      terse: a,
      format: c,
    } = k,
    t = zi(K, w, N);
  const s = R && t ? `${t} ${t}` : t;
  let p;
  if (A[0] !== i || A[1] !== n || A[2] !== c || A[3] !== r || A[4] !== s || A[5] !== a)
    (p = e(Ae, { chord: s, action: n, parens: r, bold: i, terse: a, format: c })),
      (A[0] = i),
      (A[1] = n),
      (A[2] = c),
      (A[3] = r),
      (A[4] = s),
      (A[5] = a),
      (A[6] = p);
  else p = A[6];
  return p;
}
export { pi };
