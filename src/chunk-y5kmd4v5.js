// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { sR, Cm, _m, Uv, Z$ } from "/$bunfs/root/chunk-xs6bnakv.js";
function qod() {
  return (Bo(), QSa());
}
function QSa() {
  if (
    _m().settings.disableRemoteControl === !0 ||
    Z$("disableRemoteControl").some((t) => t === !0) ||
    Cm().some((t) => t.disableRemoteControl === !0)
  )
    return !0;
  return [...Uv(), ...sR("flagSettings"), ...sR("userSettings")].some((t) => {
    if (t.path === "") return !0;
    if (t.severity !== "warning") return !0;
    return !t.statusOnly && t.path === "disableRemoteControl";
  });
}
export { qod, QSa };
