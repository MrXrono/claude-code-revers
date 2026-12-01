// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { C_a } from "/$bunfs/root/chunk-vdhp21md.js";
import { nf } from "/$bunfs/root/chunk-146dcaqz.js";
import { eR } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Rgt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Krn } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function a(e, r) {
  return Object.entries(e.frameUrls ?? {}).find(
    ([t, o]) => o?.url !== void 0 && !Rgt(t) && nf(o.url) === r,
  )?.[0];
}
function c(e, r) {
  return Object.entries(e.frameUrls ?? {}).some(
    ([t, o]) =>
      o?.url !== void 0 &&
      nf(o.url) === r &&
      (t.endsWith(".workshop.html") || t.endsWith(".workshop.md")),
  );
}
var d = Object.freeze({}),
  l = Krn("artifactReadConsentSlugs", d),
  g = Krn("artifactConsentEpoch", 0);
function rDi(e, r) {
  return {
    ownPublishes: C_a(e, r),
    recordedPages: { isWorkshopPage: (t) => c(e(), t), localSourcePath: (t) => a(e(), t) },
    sharedReadConsent: l(e, r),
    consentEpoch: g(e, r),
  };
}
function fmn() {
  let e = {};
  return rDi(
    () => e,
    (r) => {
      e = r(e);
    },
  );
}
var pmn = {
  assign: () => eR[0],
  get: () => {
    return;
  },
};
function aqt(e) {
  return {
    assign(r) {
      let t = e.get(),
        o = t.assignments.get(r);
      if (o) return o;
      let n = L(eR, t.index % eR.length);
      return (
        e.set((s) => {
          if (s.assignments.has(r)) return s;
          let i = new Map(s.assignments);
          return (i.set(r, n), { assignments: i, index: s.index + 1 });
        }),
        n
      );
    },
    get(r) {
      return e.get().assignments.get(r);
    },
  };
}
export { rDi, fmn, pmn, aqt };
