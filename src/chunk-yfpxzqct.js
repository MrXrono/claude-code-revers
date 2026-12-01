// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { om } from "/$bunfs/root/chunk-j1694q4f.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Zn, Xz } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { AUe, Ypo } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve, Xdt } from "/$bunfs/root/chunk-b6qnje9k.js";
import { OUt, lH, fl, Hm, Rt, mb, tY, tW, due } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { S8e } from "/$bunfs/root/chunk-13kvryr4.js";
import { ks } from "/$bunfs/root/chunk-s10z1ywp.js";
import { p9 } from "/$bunfs/root/chunk-xtzfcntk.js";
import { Ia } from "/$bunfs/root/chunk-qtqktx6d.js";
var d = {
    advisor: ["anthropicApi", "featureFlags"],
    "artifact-capabilities": ["subscription", "nonessentialTraffic"],
    "artifact-diagramming": ["anthropicApi", "nonessentialTraffic"],
    artifacts: ["subscription", "nonessentialTraffic"],
    "autofix-pr": ["subscription"],
    chrome: ["subscription"],
    "claude-in-chrome": ["subscription"],
    design: ["anthropicApi", "nonessentialTraffic"],
    "design-login": ["anthropicApi", "nonessentialTraffic"],
    "design-sync": ["anthropicApi", "nonessentialTraffic"],
    desktop: ["subscription"],
    import: ["featureFlags"],
    "install-github-app": ["subscription"],
    "install-slack-app": ["subscription"],
    logout: ["anthropicApi"],
    "privacy-settings": ["subscription"],
    "rate-limit-options": ["subscription"],
    "remote-control": ["subscription", "nonessentialTraffic", "featureFlags"],
    "remote-env": ["subscription"],
    schedule: ["subscription"],
    "skill-doctor": ["featureFlags"],
    slides: ["subscription", "nonessentialTraffic"],
    teleport: ["subscription"],
    ultrareview: ["subscription", "featureFlags"],
    upgrade: ["subscription"],
    "usage-credits": ["subscription"],
    voice: ["subscription"],
    "web-setup": ["subscription", "nonessentialTraffic"],
  },
  f = "https://code.claude.com/docs/en";
function c(o, t) {
  let r = ve(),
    i = r === "firstParty" ? void 0 : { kind: "provider", label: Xdt(r) };
  switch (o) {
    case "anthropicApi":
      return i;
    case "subscription": {
      let n = t.filter((a) => a.availability),
        e = n.length > 0 ? n.some(p9) : Rt();
      if (e || i) return e ? void 0 : i;
      if (n.some((a) => a.availability?.includes("console")))
        return { kind: "variable", name: "ANTHROPIC_BASE_URL" };
      return n.some(({ policyGate: a }) => {
        let l = a && tl(a.policy);
        return l === "org_denied" || l === "latched";
      })
        ? { kind: "deniedAfterSignIn" }
        : { kind: "signIn" };
    }
    case "nonessentialTraffic": {
      let n = AUe();
      return n === null ? void 0 : { kind: "variable", name: n };
    }
    case "featureFlags": {
      if (tW()) return i;
      let n = tY() ? null : (Ypo() ?? Xz());
      return n === null ? void 0 : { kind: "variable", name: n };
    }
  }
}
function p(o, t) {
  if (
    !Object.hasOwn(d, o) ||
    vt() ||
    om() ||
    Zn() ||
    S8e().some((e) => e.name === o && !t.includes(e))
  )
    return;
  let r = t.filter((e) => e.name === o),
    i = d[o]?.map((e) => c(e, r)).find((e) => e !== void 0);
  return i !== void 0 && r.some((e) => p9(e) && Ia(e)) ? void 0 : i;
}
function Fml() {
  return c("featureFlags", []);
}
function fLi(o) {
  let t = vt()
    ? void 0
    : (c("anthropicApi", []) ?? c("nonessentialTraffic", []) ?? c("featureFlags", []));
  if (t?.kind === "provider")
    return [
      {
        label: "Features",
        value: `some aren't available with ${t.label}: ${f}/feature-availability`,
        linkify: !0,
      },
    ];
  if (t?.kind !== "variable") return [];
  let r = Object.keys(d).filter((a) => Lt(p(a, o), t)),
    i = r.length > 0 ? `, such as /${r.join(", /")}` : "",
    n = t.name === AUe() ? "" : "#features-that-need-feature-flag-fetching";
  return [
    {
      label: "Features",
      value: `some aren't available while ${t.name} is set${i}: ${f}/env-vars${n}`,
      linkify: !0,
    },
  ];
}
function $ml(o, t) {
  let r = ks(o, t),
    i = r?.name ?? o,
    n = p(i, t);
  switch (n?.kind) {
    case void 0:
    case "deniedAfterSignIn":
      return;
    case "provider":
      return {
        command: r,
        reason: `/${i} isn't available with ${n.label}. See ${f}/feature-availability`,
      };
    case "variable": {
      let e = ge("policySettings")?.env?.[n.name] !== void 0;
      return {
        command: r,
        reason: `/${i} isn't available while ${n.name} is set.${e ? " Your admin set it." : ""}`,
      };
    }
    case "signIn": {
      let e = fl().source,
        a = [e, Hm({ skipRetrievingKeyFromApiKeyHelper: !0 }).source].find(
          (u) => u === "ANTHROPIC_AUTH_TOKEN" || u === "ANTHROPIC_API_KEY" || u === "apiKeyHelper",
        ),
        l = a || mb() === "console" ? void 0 : lH();
      if (l !== void 0) {
        let u = t.some((m) => m.name === i && m.availability?.includes("console-profile"));
        return {
          command: r,
          reason: u
            ? due()
            : OUt(l, `/${i} can't be used`, { needs: `/${i} needs`, toUse: "To use it" }),
        };
      }
      let b = e === "none" && !s.DISABLE_LOGIN_COMMAND && mb() !== "console",
        g = a
          ? ` This session uses ${a} instead.`
          : b
            ? " Run /login to sign in with one."
            : " Run /status to see how this session is signed in.";
      return { command: r, reason: `/${i} needs a Claude subscription.${g}` };
    }
  }
}
export { Fml, fLi, $ml };
