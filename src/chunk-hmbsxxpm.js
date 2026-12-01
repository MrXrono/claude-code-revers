// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { iw, Cd } from "/$bunfs/root/chunk-jcvt2azr.js";
function ZGi({ storedAccountUuid: t, hostAccountUuid: e }) {
  if (!e)
    return t ? { status: "resolved", accountUuid: t, source: "stored" } : { status: "missing" };
  if (!t) return { status: "resolved", accountUuid: e, source: "env" };
  return t.trim().toLowerCase() === e.toLowerCase()
    ? { status: "resolved", accountUuid: t, source: "env" }
    : { status: "mismatch" };
}
async function ezi(t) {
  let e = ct(s.CLAUDE_CODE_ACCOUNT_UUID)?.toLowerCase();
  if (e === void 0) return;
  try {
    let n = await iw(t);
    return n === "env" || n === "fd" ? e : void 0;
  } catch {
    return;
  }
}
async function mq(t) {
  let e;
  try {
    e = Cd()?.accountUuid;
  } catch {
    e = void 0;
  }
  return ZGi({ storedAccountUuid: e, hostAccountUuid: await ezi(t) });
}
export { ZGi, ezi, mq };
