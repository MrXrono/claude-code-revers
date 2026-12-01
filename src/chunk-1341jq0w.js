// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, TM } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Pce, mQ, Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { lb } from "/$bunfs/root/chunk-c7yrpf76.js";
import { ist } from "/$bunfs/root/chunk-42d244n7.js";
import { basename as l } from "path";
var Ahr = 1024,
  xPi = 64,
  PPi = ["claude", "anthropic"],
  o = 200,
  h = /[^A-Za-z0-9_ .\-/(),\u0080-\uFFFF]/,
  _ = /(?:^|\/)(?:__MACOSX\/|(?:\.DS_Store|Thumbs\.db|desktop\.ini)$)/,
  f = /[<\uFE64\uFF1C]/,
  p = /[>\uFE65\uFF1E]/;
function OPi(t) {
  let e = t.search(f);
  return e !== -1 && p.test(t.slice(e + 2));
}
function bcl(t) {
  let e = l(t);
  return e === "SKILL.md" || e.toLowerCase().endsWith(".skill");
}
function kcl(t, e) {
  if (l(t) === "SKILL.md") return d(e);
  let n = [],
    a = 0,
    s;
  try {
    [s] = Object.values(
      ist(e, ({ name: r, originalSize: c, bytesToInflate: u }) => {
        if (r.endsWith("/") || _.test(r)) return !1;
        if ((n.push(r), !/^(?:[^/]+\/)?SKILL\.md$/.test(r))) return !1;
        return (a++, a === 1 && Math.max(c, u) <= lb);
      }),
    );
  } catch {
    return;
  }
  if (n.length > o)
    return {
      rule: "too_many_files",
      why: `it holds ${n.length} files, and a saved skill can hold ${o}`,
    };
  let i = n.flatMap((r) => h.exec(r) ?? []);
  if (i[0] !== void 0)
    return {
      rule: "path_character",
      why: `${i.length} of its file ${P(i.length, "paths has", "paths have")} a character that a saved skill's paths cannot hold, such as ${y(i[0])}; they can hold letters, digits, spaces, _ . - / ( ) and the comma`,
    };
  return s !== void 0 && a === 1 ? d(s) : void 0;
}
function d(t) {
  let [, e] = mQ.exec(Buffer.from(t.subarray(0, Pce)).toString("utf8")) ?? [];
  if (e === void 0 || e.includes("---")) return;
  let { frontmatter: n } = Jd(
      `---
${e}
---
`,
      void 0,
      { untrusted: !0 },
    ),
    a = typeof n.name === "string" ? n.name.toLowerCase() : "";
  if (PPi.some((r) => a.includes(r)))
    return {
      rule: "reserved_word_in_name",
      why: `the name in its SKILL.md header contains "claude" or "anthropic", which a saved skill's name cannot include`,
    };
  if (typeof n.description !== "string") return;
  let s = n.description.trim(),
    i = TM(s);
  if (i > Ahr)
    return {
      rule: "description_too_long",
      why: `the description in its SKILL.md header has ${i} characters, and a saved skill's description can hold ${Ahr}`,
    };
  return OPi(s)
    ? {
        rule: "description_has_xml_tag",
        why: "the description in its SKILL.md header contains angle brackets, which a saved skill's description cannot include",
      }
    : void 0;
}
export { Ahr, xPi, PPi, OPi, bcl, kcl };
