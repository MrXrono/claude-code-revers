// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { GXe } from "/$bunfs/root/chunk-km97xqf9.js";
import { op } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { pat } from "/$bunfs/root/chunk-kbbmkpst.js";
import { EB, Gi, bPe, fk } from "/$bunfs/root/chunk-w7t30t52.js";
import { fIi } from "/$bunfs/root/chunk-ygqrsvnn.js";
import { Z0e, QBr } from "/$bunfs/root/chunk-rhesfy3k.js";
import { Xde } from "/$bunfs/root/chunk-6vt8gh73.js";
import { A3l } from "/$bunfs/root/chunk-qtqktx6d.js";
import { B9, Exn, sE } from "/$bunfs/root/chunk-emxvxqz4.js";
import { mie } from "/$bunfs/root/chunk-2dspr0xa.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var u = "bot_protected_tengu_humble_anchor",
  f = "tengu_radiant_clock";
function mGd(o, e, n) {
  let t = { name: $n },
    r = s(e, "ask"),
    a =
      Gi(e, t) !== null ||
      r.some((l) => Z0e(l, o.name, o)) ||
      [...r, ...s(e, "deny")].some((l) => bPe(l)?.key === "args"),
    m =
      o.type === "prompt" &&
      fIi({
        ...o,
        disallowedTools: void 0,
        kind: void 0,
        policyGate: void 0,
        requires: void 0,
        ...((o.allowedTools ?? []).length > 0 && !pat(o) && A3l()),
      }),
    i = { ...e, alwaysAllowRules: { ...e.alwaysAllowRules, command: void 0 } },
    d =
      m ||
      GXe({}, e.mode, e.isBypassPermissionsModeAvailable, n.forRemoteExecution) ||
      EB(i, t) !== null ||
      s(i, "allow").some((l) => !Xde(l) && QBr(l, o.name, o) === "allow");
  return (
    (a || !d) &&
    o.loadedFrom !== "mcp" &&
    o.userInvocable !== !1 &&
    !(o.name === B9 && o.loadedFrom === "bundled") &&
    !mie(n) &&
    X(u, { safe: !0 })
  );
}
var Gws = /^--tend\s+[1-9]\d{0,9}$/;
function hGd(o, e, n) {
  let t = op(o);
  if (t === sE && Gws.test(e)) return sE;
  if (
    (t === B9 || t === Exn) &&
    !(n?.type === "prompt" && (n.source === "userSettings" || n.source === "policySettings")) &&
    X(f, { safe: !0 })
  )
    return B9;
  return [...ao().unshadowableBundledSkills].find((r) => op(r.name) === t)?.name;
}
function s(o, e) {
  return [...fk(o, $n, e).keys()];
}
export { mGd, Gws, hGd };
