// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { Dve } from "/$bunfs/root/chunk-jcvt2azr.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { r9e } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { Bj, cT, x4, _Ca, pFe } from "/$bunfs/root/chunk-9pjxn5gm.js";
function S4e(t) {
  try {
    let e = Dve.of(F().host).value;
    if (e === void 0) return { answer: "not-now" };
    if (e === null) return { answer: "out" };
    let n = e.subscriptionType,
      r = n === "team" || n === "enterprise";
    if (!r && t.consumerPlans !== "in") return { answer: "out" };
    if (!e.scopes?.includes(EM)) return { answer: "out" };
    let o = !r && n != null,
      s = Bj() !== null;
    if (!s && !o) return { answer: "not-now" };
    let i = cT();
    if (i === void 0) {
      if (!s || pFe() || !x4() || !_Ca(e.accessToken)) return { answer: "not-now" };
    } else if (!o || i !== "prosumer_oauth") return { answer: "out" };
    let a = r9e();
    if (a === "taint") return { answer: "out" };
    if (a === "pending") return { answer: "not-now" };
    if (t.zeroRetentionOrganizations !== "in" && Uo("zdr")) return { answer: "out" };
    return { answer: "clean", plan: n };
  } catch {
    return { answer: "out" };
  }
}
export { S4e };
