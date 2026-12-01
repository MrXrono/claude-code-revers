// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tut, o, M, ce, x, j, I, Ck, Te, zVe, u, Ne, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Xk } from "/$bunfs/root/chunk-xzkd689e.js";
import { EVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { mF } from "/$bunfs/root/chunk-dbp7h2th.js";
import { Bd } from "/$bunfs/root/chunk-n8pccja5.js";
import { HNe } from "/$bunfs/root/chunk-w7t30t52.js";
import { ql, hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
var _ = 524288,
  S = {
    mode: "serialized",
    additionalWorkingDirectories: "serialized",
    trustedNetworkDirectories: "serialized",
    alwaysAllowRules: "serialized",
    alwaysDenyRules: "serialized",
    alwaysAskRules: "serialized",
    strippedDangerousRules: "serialized",
    prePlanMode: "serialized",
    modeBeforeRewrite: "serialized",
    restricted: "serialized_as_restriction",
    blockReadsOutsideWorkingDirectories: "serialized_as_restriction",
    bashCommandClamps: "serialized_as_restriction",
    toolAliases: "serialized_as_restriction",
    servedCall: "set_by_deserialize",
    sandboxAutoAllowSuspended: "set_by_deserialize",
    callerClassifiesWebCalls: "not_serialized",
    chromeClassifierFloorEnabled: "not_serialized",
    chromeNavigationClassifierEnabled: "not_serialized",
    chromeClickClassifierEnabled: "not_serialized",
    chromeHostToolAsksEnabled: "not_serialized",
    canAutoClassifierRun: "not_serialized",
    proactivityBaseline: "not_serialized",
    startupModeDecidedByProactivityLevel: "not_serialized",
    isAutoModeAvailable: "not_serialized",
    isBypassPermissionsModeAvailable: "not_serialized",
    isBypassHeldForAutoSwitch: "not_serialized",
    shouldAvoidPermissionPrompts: "not_serialized",
    denyInsteadOfPrompting: "not_serialized",
    avoidsPromptsByNature: "not_serialized",
    awaitAutomatedChecksBeforeDialog: "not_serialized",
    mcpPermissionModeOverrides: "not_serialized",
    mcpAskForTools: "not_serialized",
    mcpDeniedTools: "not_serialized",
    builtInToolsDisabled: "not_serialized",
    toolsKeptByLaunchList: "not_serialized",
    pollEventDeliveryGuard: "not_serialized",
    startedUnderGuard: "not_serialized",
    turnDisallowedTools: "not_serialized",
    sessionRulesFromRecord: "not_serialized",
    toolsHeldUntilAPersonTypes: "not_serialized",
    blockWritesOutsideWorkingDirectories: "not_serialized",
    blockFileToolReadsOutsideWorkingDirectories: "not_serialized",
    readBlockExemptPaths: "not_serialized",
    isRemoteMode: "not_serialized",
    remoteBrowserCardAnswers: "not_serialized",
    connectorCardAllows: "not_serialized",
    planDoc: "not_serialized",
    planEnteredBy: "not_serialized",
  },
  p = {
    restricted: !1,
    blockReadsOutsideWorkingDirectories: !1,
    bashCommandClamps: [],
    toolAliases: {},
  },
  y = uc(p),
  ie = Object.entries(S).flatMap(([e, s]) => (s === "serialized" ? [e] : []));
var a = f(() => j(mF)),
  tbr = HNe.filter((e) => e !== "mcpMount"),
  z = f(() => j(tbr)),
  l = f(() => o().min(1)),
  n = f(() => zVe(z(), I(o()))),
  w1e = 4096,
  nbr = f(() =>
    o()
      .max(w1e)
      .refine((e) => e.startsWith("/") && !e.includes("\x00")),
  ),
  c = f(() => pt([x(!1), Ck([]), Ne({})])),
  g = f(() =>
    u({
      restricted: M(),
      blockReadsOutsideWorkingDirectories: M(),
      bashCommandClamps: I(I(o())),
      toolAliases: Te(l(), l()),
    }).catchall(c()),
  );
function dFi(e) {
  let s = Oe(e) ? e.restrictions : void 0;
  return Oe(s) && Object.values(hn(s, y)).some((t) => !c().safeParse(t).success);
}
function m({ $map: e }) {
  return new Set(e.map(([s]) => s)).size === e.length;
}
var R = f(() =>
    Ne({
      mode: a(),
      additionalWorkingDirectories: Ne({ $map: I(Ck([nbr(), Ne({ path: o(), source: z() })])) })
        .refine(m)
        .refine(({ $map: e }) => e.every(([s, { path: t }]) => s === t)),
      trustedNetworkDirectories: Ne({ $map: I(Ck([l(), I(l())])) })
        .refine(m)
        .optional(),
      alwaysAllowRules: n(),
      alwaysDenyRules: n(),
      alwaysAskRules: n(),
      strippedDangerousRules: n().optional(),
      prePlanMode: a().optional(),
      modeBeforeRewrite: a().optional(),
      restrictions: g(),
    }),
  ),
  T8 = f(() =>
    ce().transform((e, s) => {
      let t = R().safeParse(e),
        r = t.success
          ? Object.entries(Oe(e) ? e : {})
              .filter(([i, d]) => i === "__proto__" || EVe(d))
              .map(([i]) => ({ path: [i], message: "a key named __proto__" }))
          : t.error.issues;
      return (
        s.issues.push(
          ...r
            .slice(0, 1)
            .map(({ path: i, message: d }) => ({ code: "custom", path: i, message: d, input: e })),
        ),
        t.success && r.length === 0 ? t.data : tut
      );
    }),
  );
function cFi(e) {
  return {
    mode: e,
    additionalWorkingDirectories: { $map: [] },
    alwaysAllowRules: {},
    alwaysDenyRules: {},
    alwaysAskRules: {},
    restrictions: g().parse(p),
  };
}
var uFi = f(() =>
  ce()
    .refine((e) => !EVe(e))
    .pipe(
      Ne({
        mode: a(),
        additionalWorkingDirectories: Ne({ $map: Ck([]) }),
        alwaysAllowRules: Ne({}),
        alwaysDenyRules: Ne({}),
        alwaysAskRules: Ne({}),
        restrictions: Te(o(), c()),
      }),
    )
    .transform(({ mode: e }) => cFi(e)),
);
function Q_l(e) {
  return uFi().safeParse(e).success;
}
function _5(e) {
  return e !== void 0 && Xk(e) > _;
}
function Z_l(e) {
  let { restrictions: s, additionalWorkingDirectories: t, trustedNetworkDirectories: r, ...i } = e;
  return {
    ...Bd(),
    ...i,
    additionalWorkingDirectories: new Map(t.$map),
    ...(r && { trustedNetworkDirectories: new Map(r.$map) }),
    ...ql(s, y),
    servedCall: !0,
    sandboxAutoAllowSuspended: !0,
  };
}
export { tbr, w1e, nbr, dFi, T8, cFi, uFi, Q_l, _5, Z_l };
