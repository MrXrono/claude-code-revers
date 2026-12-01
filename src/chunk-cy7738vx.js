// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, kpi, z4a, K4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Er, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { fF } from "/$bunfs/root/chunk-km97xqf9.js";
import { FGo, l2r } from "/$bunfs/root/chunk-7sm8z7yb.js";
import { BNe } from "/$bunfs/root/chunk-n8pccja5.js";
import { XM } from "/$bunfs/root/chunk-axthnxg7.js";
import { Yte } from "/$bunfs/root/chunk-hrbek959.js";
function jsl(e) {
  lt().skippedDynamicServers.push(...e);
}
function Wsl() {
  return lt().skippedDynamicServers;
}
import { createHash as P } from "crypto";
var k = /^v1:([1-9][0-9]{0,8}):([0-9a-f]{64})$/,
  A = /^[\s\u001c-\u001f\u0085]+$/,
  b = 1024;
function E(e, t) {
  if (!s.CLAUDE_CODE_REMOTE) return { outcome: "not_remote" };
  if (!t) return { outcome: "no_append" };
  let n = k.exec(e);
  if (!n) return { outcome: "bad_designator" };
  let o = Number(n[1]),
    r = Buffer.from(t, "utf8"),
    c = r.subarray(0, o);
  if (
    r.length < o + 2 ||
    r[o] !== 10 ||
    r[o + 1] !== 10 ||
    P("sha256").update(c).digest("hex") !== n[2]
  )
    return { outcome: "no_match" };
  let a = c.toString("utf8");
  if (
    !t.startsWith(`${a}

`)
  )
    return { outcome: "no_match" };
  return { outcome: "verified_at_startup", head: a };
}
function Gsl(e) {
  try {
    return O(s.CLAUDE_CODE_APPEND_PROMPT_HEAD, e);
  } finally {
    s.unset("CLAUDE_CODE_APPEND_PROMPT_HEAD");
  }
}
function O(e, t) {
  if (!e) return;
  try {
    let { outcome: n, head: o } = E(e, t);
    return (
      l("tengu_append_head_designator", {
        outcome: p(n),
        appendHeadBytes: o === void 0 ? 0 : Buffer.byteLength(o, "utf8"),
      }),
      o
    );
  } catch (n) {
    i(n);
    return;
  }
}
function zsl(e, t, n, o) {
  if (!n) return;
  try {
    let r = B(e, t, n, o);
    return (
      l("tengu_append_head_render", {
        outcome: p(r.outcome),
        appendHeadBytes: Buffer.byteLength(n, "utf8"),
      }),
      r.outcome === "moved" ? { base: r.base, append: r.append } : void 0
    );
  } catch (r) {
    i(r);
    return;
  }
}
function B(e, t, n, o) {
  if (!o) return { outcome: "no_cache_scope" };
  if (!t) return { outcome: "no_append" };
  let r = e.indexOf(fF);
  if (r === -1) return { outcome: "no_boundary" };
  let c = t.indexOf(n),
    a = c + n.length;
  if (
    c === -1 ||
    t.indexOf(n, c + 1) !== -1 ||
    !t.startsWith(
      `

`,
      a,
    ) ||
    (c !== 0 &&
      (c < 2 ||
        t.slice(c - 2, c) !==
          `

`))
  )
    return { outcome: "head_not_found" };
  let d = t.slice(0, c) + t.slice(a + 2),
    m = e.slice(0, r),
    f = e.slice(r + 1),
    y = u([...m, n]),
    _ = u([...f, d]);
  if ([n, d, t, y, _, u([...m, n, ...f, d]), u(m), u([...f, t]), u([...m, ...f, t])].some(v))
    return { outcome: "own_block_text" };
  if ([d, y, _].some((h) => A.test(h))) return { outcome: "blank_text" };
  if (y.length <= 2 * b && Array.from(y).length <= b) return { outcome: "short_block" };
  return { outcome: "moved", base: FGo(e, [["shared", n]], o), append: d };
}
function v(e) {
  return e === fF || l2r(e) || Yte({ text: e });
}
function u(e) {
  return e
    .filter((t) => t && !v(t))
    .join(`

`);
}
function C() {
  return !s.CLAUDE_CODE_DISABLE_PROACTIVITY && S("tengu_proactivity_selector", !0);
}
function Ksl(e = XM, t, n) {
  return (kpi(!1), () => {});
}
function Vfr(e) {
  {
    let t = () => e && C() && (ye() || !BNe());
    kpi(t());
    let n = e
      ? Er(() => {
          z4a(t());
        })
      : () => {};
    return (K4a(n), n);
  }
  return () => {};
}
function Vsl() {
  if (ye() || !BNe()) return Vfr(!0);
  return () => {};
}
export { jsl, Wsl, Gsl, zsl, Ksl, Vfr, Vsl };
