// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { I_, QVa, eqa } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ai, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Mio, yhd, KQ, YRa, Qc, x9r, SMn, gOe, qUt, bt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jNr, Y8t, GFo, zFo, vRe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Dzi } from "/$bunfs/root/chunk-cmzd1mhj.js";
import { Kt } from "/$bunfs/root/chunk-h56r03bj.js";
var C2 = { fable: "Fable", sonnet: "Sonnet", opus: "Opus", haiku: "Haiku" };
async function Iqn(n, f, d = jNr) {
  let r;
  try {
    return await Promise.race([
      f,
      new Promise((o) => {
        r = setTimeout(
          (u, a, i) => {
            t(`[3p-probe] ${a} hit ${i}ms deadline; proceeding without it`), u([]);
          },
          d,
          o,
          n,
          d,
        );
      }),
    ]);
  } finally {
    clearTimeout(r);
  }
}
async function m(n, f, d, r = jNr) {
  let o = Date.now(),
    u = await Iqn(`${n}-fallback`, f(), r),
    a = r - (Date.now() - o),
    i = a > 0 ? await Iqn(`${n}-document-default`, d(), a) : [];
  return [u, i];
}
function c(n) {
  switch (n) {
    case "ANTHROPIC_DEFAULT_SONNET_MODEL":
      return s.ANTHROPIC_DEFAULT_SONNET_MODEL !== void 0 && !KQ("sonnet");
    case "ANTHROPIC_DEFAULT_OPUS_MODEL":
      return s.ANTHROPIC_DEFAULT_OPUS_MODEL !== void 0 && !KQ("opus");
    case "ANTHROPIC_DEFAULT_HAIKU_MODEL":
      return s.ANTHROPIC_DEFAULT_HAIKU_MODEL !== void 0 && !KQ("haiku");
    case "ANTHROPIC_SMALL_FAST_MODEL":
      return s.ANTHROPIC_SMALL_FAST_MODEL !== void 0;
    default:
      return !1;
  }
}
function _(n, f) {
  switch (n) {
    case "ANTHROPIC_DEFAULT_SONNET_MODEL":
      s.set("ANTHROPIC_DEFAULT_SONNET_MODEL", f);
      break;
    case "ANTHROPIC_DEFAULT_OPUS_MODEL":
      s.set("ANTHROPIC_DEFAULT_OPUS_MODEL", f);
      break;
    default:
      return;
  }
  Mio(n, f), yhd(n, f);
}
function kxs() {
  QVa({
    sonnet: s.ANTHROPIC_DEFAULT_SONNET_MODEL !== void 0 && !KQ("sonnet"),
    opus: s.ANTHROPIC_DEFAULT_OPUS_MODEL !== void 0 && !KQ("opus"),
  });
}
async function Mzi(n) {
  {
    let { startIsSureToBeRefused: a } = await import("/$bunfs/root/chunk-kah3x474.js");
    if (a()) return { lines: [], hasHardFailure: !1 };
  }
  kxs();
  let f = n?.pendingUserModel?.trim(),
    d = GFo(f),
    r = x9r(d),
    o = gOe(),
    u = zFo(f !== void 0, r, o, Qc());
  switch (ve()) {
    case "bedrock":
      return { lines: await b(u), hasHardFailure: !1 };
    case "vertex":
      return { lines: await D(u), hasHardFailure: !1 };
    case "mantle": {
      let a = !1;
      if (o !== null) {
        let e = Kt(o.trim().toLowerCase());
        a = !(e === "opus" || e === "best" || bt(e) === bt(ai[SMn].firstParty)) && qUt();
      }
      let i = (r != null && r !== "") || Qc() != null || a;
      return T(i);
    }
    case "foundry": {
      let a = Dzi("foundry"),
        i = a && Y8t(u, a);
      if (i && !c(i.envVar)) _(i.envVar, i.value);
      return { lines: [], hasHardFailure: !1 };
    }
    default:
      return { lines: [], hasHardFailure: !1 };
  }
}
function k(n, f) {
  let d = [];
  for (let r of n)
    eqa(r.candidate),
      l(f === "bedrock" ? "tengu_bedrock_default_fallback" : "tengu_vertex_default_fallback", {
        tier: p(r.tier ?? "default"),
        default_key: w("document_default"),
        fallback_key: w("tier_default"),
        cross_tier: w("false"),
      }),
      d.push(
        `Default model: ${r.name} not available on this account \u2014 not used as this session's default`,
      );
  return d;
}
async function b(n) {
  let {
      checkBedrockDefaultAvailability: f,
      checkBedrockDocumentDefaults: d,
      seedEnvDefaultForUserPin: r,
    } = await import("/$bunfs/root/chunk-xkeryv0f.js"),
    o = r(n);
  if (o && !c(o.envVar)) _(o.envVar, o.value);
  let [u, a] = await m("bedrock", f, d),
    i = [];
  for (let e of u) {
    if (c(e.envVar)) continue;
    if (
      ((process.env[e.envVar] = e.fallbackBedrockId),
      Mio(e.envVar, e.fallbackBedrockId),
      e.tier === "sonnet")
    )
      YRa("bedrock", e.fallbackBedrockId, vRe);
    if (e.tier === "haiku") {
      if (!c("ANTHROPIC_DEFAULT_HAIKU_MODEL"))
        s.set("ANTHROPIC_DEFAULT_HAIKU_MODEL", e.fallbackBedrockId);
    }
    if (e.crossTier)
      s.set("ANTHROPIC_DEFAULT_OPUS_MODEL_NAME", e.fallbackName),
        s.set(
          "ANTHROPIC_DEFAULT_OPUS_MODEL_DESCRIPTION",
          `Opus unavailable \u2014 using ${e.fallbackName}`,
        );
    l("tengu_bedrock_default_fallback", {
      tier: p(e.tier),
      default_key: e.documentTargetId ? w("document_target") : p(e.defaultKey),
      fallback_key: p(e.fallbackKey),
      cross_tier: w(e.crossTier ? "true" : "false"),
    }),
      i.push(
        e.crossTier
          ? `${C2[e.tier]}: ${e.defaultName} not available \u2014 using ${e.fallbackName}. Enable ${e.defaultName} in the Bedrock console to upgrade.`
          : `${C2[e.tier]}: ${e.defaultName} not available \u2014 using ${e.fallbackName} for this session`,
      );
  }
  return (i.push(...k(a, "bedrock")), i);
}
async function D(n) {
  let {
      checkVertexDefaultAvailability: f,
      checkVertexDocumentDefaults: d,
      seedEnvDefaultForUserPin: r,
    } = await import("/$bunfs/root/chunk-mxmhh4ag.js"),
    o = r(n);
  if (o && !c(o.envVar)) _(o.envVar, o.value);
  let [u, a] = await m("vertex", f, d),
    i = [];
  for (let e of u) {
    if (c(e.envVar)) continue;
    if (
      ((process.env[e.envVar] = e.fallbackVertexId),
      Mio(e.envVar, e.fallbackVertexId),
      e.tier === "sonnet")
    )
      YRa("vertex", e.fallbackVertexId, vRe);
    if (e.tier === "haiku") {
      if (!c("ANTHROPIC_DEFAULT_HAIKU_MODEL"))
        s.set("ANTHROPIC_DEFAULT_HAIKU_MODEL", e.fallbackVertexId);
    }
    if (e.crossTier)
      s.set("ANTHROPIC_DEFAULT_OPUS_MODEL_NAME", e.fallbackName),
        s.set(
          "ANTHROPIC_DEFAULT_OPUS_MODEL_DESCRIPTION",
          `Opus unavailable \u2014 using ${e.fallbackName}`,
        );
    l("tengu_vertex_default_fallback", {
      tier: p(e.tier),
      default_key: e.documentTargetId ? w("document_target") : p(e.defaultKey),
      fallback_key: p(e.fallbackKey),
      cross_tier: w(e.crossTier ? "true" : "false"),
    }),
      i.push(
        e.crossTier
          ? `${C2[e.tier]}: ${e.defaultName} not available \u2014 using ${e.fallbackName}. Enable ${e.defaultName} in Model Garden to upgrade.`
          : `${C2[e.tier]}: ${e.defaultName} not available \u2014 using ${e.fallbackName} for this session`,
      );
  }
  return (i.push(...k(a, "vertex")), i);
}
async function T(n) {
  let { checkMantleDefaultAvailability: f } = await import("/$bunfs/root/chunk-wwe69van.js"),
    d = await Iqn("mantle-fallback", f(void 0, { userPinned: n })),
    r = [],
    o = !1,
    u;
  for (let a of d)
    if (a.kind === "adminPin") {
      if (!n) I_(a.adminMantleId), (u = a.adminMantleId);
    } else if (a.kind === "pinRefuted") {
      if (!n)
        I_(a.workingMantleId),
          (u = a.workingMantleId),
          l("tengu_mantle_default_fallback", {
            default_key: p(a.defaultKey),
            fallback_key: p(a.workingKey),
            admin_pin_refuted: w("true"),
          }),
          r.push(
            `${C2[a.tier]}: the admin-configured Opus model is not available on this account \u2014 using ${a.workingName} for this session`,
          );
    } else if (a.kind === "fallback") {
      let i = !1;
      if (!c(a.envVar))
        (process.env[a.envVar] = a.fallbackMantleId), Mio(a.envVar, a.fallbackMantleId), (i = !0);
      if (!n) I_(a.fallbackMantleId), (u = a.fallbackMantleId), (i = !0);
      if (i)
        l("tengu_mantle_default_fallback", {
          default_key: p(a.defaultKey),
          fallback_key: p(a.fallbackKey),
        }),
          r.push(
            `${C2[a.tier]}: ${a.defaultName} not available \u2014 using ${a.fallbackName} for this session`,
          );
    } else
      (o = !0),
        l("tengu_mantle_default_fallback", { default_key: w("exhausted") }),
        r.push(
          `${C2[a.tier]}: no accessible model (tried ${a.triedNames.join(", ")}). Enable ${a.defaultName} in Amazon Bedrock (Mantle).`,
        );
  return { lines: r, hasHardFailure: o, mantleOverride: u };
}
export { C2, Iqn, kxs, Mzi };
