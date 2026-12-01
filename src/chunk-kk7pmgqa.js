// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { yp, Rf } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { WE } from "/$bunfs/root/chunk-85ahdjc2.js";
function TSe(e, t) {
  let n = e.trimStart();
  return (
    WE(n) !== "prompt" ||
    n.startsWith("/") ||
    (t?.tempo === "blocked" && (t.block?.questions.length ?? 0) > 0)
  );
}
function Qfn(e) {
  return e.queuedPrompt !== void 0 && TSe(e.queuedPrompt, null) ? void 0 : e.queuedPrompt;
}
function OCi(e, t) {
  return (
    e === t ||
    e.endsWith(`

${t}`)
  );
}
async function NAe(e, t, n, o, u) {
  if (TSe(n, null)) return !1;
  let r = u ? Qfn(t) : void 0;
  return yp(
    e,
    {
      ...t,
      queuedPrompt: !r
        ? n
        : OCi(r, n)
          ? r
          : `${r}

${n}`,
      updatedAt: new Date().toISOString(),
    },
    o,
  ).then(
    () => !0,
    (i) => (Rf(i), !1),
  );
}
export { TSe, Qfn, OCi, NAe };
