// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var e = { isDiskless: () => !1, isDisklessProcess: () => !1, reportBuilt: () => {} };
function JOd(o) {
  e = o;
}
function RMe() {
  return e.isDiskless();
}
function Uas() {
  return e.isDisklessProcess();
}
var r = "NoConfigHomeError";
function ezt(o) {
  try {
    return typeof o === "object" && o !== null && "name" in o && o.name === r;
  } catch {
    return !1;
  }
}
export { JOd, RMe, Uas, ezt };
