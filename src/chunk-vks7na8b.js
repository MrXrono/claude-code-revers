// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function war() {
  let [e, t] = _(""),
    [s, d] = _(!1);
  return {
    pastedCode: e,
    setPastedCode: t,
    resetPastedCode() {
      t(""), d(!1);
    },
    lastEscEmptiedField: s,
    fieldTakesEsc() {
      if (!e && !s) return !1;
      return (d(!!e), t(""), !0);
    },
  };
}
export { war };
