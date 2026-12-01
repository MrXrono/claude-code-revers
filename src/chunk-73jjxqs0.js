// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ede, Ynt } from "/$bunfs/root/chunk-9t6vcwgw.js";
import { Wgd } from "/$bunfs/root/chunk-jcvt2azr.js";
var i = null,
  r = {
    loadCore() {
      let { Highlighter: e } = import.meta.require("/$bunfs/root/chunk-hwk7fr2n.js");
      return new e();
    },
    resolveId: Ynt,
    get loaders() {
      let { LOADERS: e } = import.meta.require("/$bunfs/root/chunk-a4sxmjcb.js");
      return e;
    },
    subLanguageDeps: Wgd,
    compiledPatterns: i?.PATTERNS,
  };
function PSo() {
  return Ede.core(r);
}
function TZa(e, t) {
  return Ede.highlightUnderMessage(r, e, t);
}
function EBe(e) {
  return Ede.ensureLanguage(e, r);
}
export { PSo, TZa, EBe };
