// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { CF, ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
function VGe(e) {
  if (!CF(e)) return !1;
  if (ct(e)) return !0;
  return /^[A-Za-z0-9][A-Za-z0-9_]*$/.test(e) && Ek(e) !== void 0;
}
function G2r(e, o = {}) {
  return o.acceptCustomIds ? CF(e) : VGe(e);
}
function BNt(e, o, n = {}) {
  if (o) return { adoptedSessionId: null, effectiveFork: !0 };
  if (e === void 0) return { adoptedSessionId: null, effectiveFork: !1 };
  if (G2r(e, n)) return { adoptedSessionId: e, effectiveFork: !1 };
  return (
    t(
      `resume: transcript session id (${typeof e}) rejected by the adoption gate; continuing as a fork under the fresh session id`,
    ),
    a("session_resume", "unadoptable_session_id"),
    { adoptedSessionId: null, effectiveFork: !0 }
  );
}
export { VGe, G2r, BNt };
