// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kr } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Eve, fo, Rt, kn, f7e, $h } from "/$bunfs/root/chunk-jcvt2azr.js";
import { g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { E1e } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { hcn, mus, gcn, s2t } from "/$bunfs/root/chunk-1g2d3a27.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { gtn, lFe } from "/$bunfs/root/chunk-dv2ayfr5.js";
function f(a) {
  return `https://claude.ai/upgrade/max?utm_source=claude_code&utm_medium=cli&utm_campaign=${a}`;
}
async function q1d(a, u) {
  return t2t(a, u, "upgrade_command");
}
async function t2t(a, u, h) {
  let s = E1e(a),
    c = f(h);
  try {
    if (Rt()) {
      let t = fo(),
        p = !1;
      if (t?.subscriptionType && t?.rateLimitTier)
        p = t.subscriptionType === "max" && t.rateLimitTier === "default_claude_max_20x";
      else if (t?.accessToken) {
        let o = await Eve(t.accessToken);
        p =
          o?.organization?.organization_type === "claude_max" &&
          o?.organization?.rate_limit_tier === "default_claude_max_20x";
      }
      if (p) {
        let o = f7e();
        return (
          setTimeout(
            s,
            0,
            o
              ? `You\u2019re already on the highest individual plan. For additional usage, run ${o}.`
              : "You are already on the highest individual plan. For additional usage, run /login to switch to an API usage-billed account.",
          ),
          null
        );
      }
      let l = kn()?.billingType;
      if ($h() && (l === "apple_subscription" || l === "google_play_subscription")) {
        let o = f7e(),
          m =
            l === "apple_subscription"
              ? "Your plan is billed through the App Store. To change it, open Claude for iOS and go to Settings \u2192 Billing. After you change it, run /login here so the new plan takes effect."
              : "Your plan is billed through Google Play. To change it, open Claude for Android and go to Settings. After you change it, run /login here so the new plan takes effect.";
        return (setTimeout(s, 0, o ? `${m} For additional usage now, run ${o}.` : m), null);
      }
    }
    let d = await lFe(c),
      _ = gcn(),
      y = Kr();
    return r(de, {
      children: [
        gtn(d) &&
          r(ee, {
            compact: !0,
            children: [
              e(g, {
                paddingX: 2,
                children: e(n, {
                  children: "Couldn't open your browser. Open this page to upgrade:",
                }),
              }),
              e(Rn, { url: c, assumeSupport: !0 }),
            ],
          }),
        e(s2t, {
          startingMessage:
            "Starting new login following /upgrade. Exit with Ctrl-C to use existing account.",
          onDone: async (t, p, l) => {
            let o = await hcn(u, t, { setAppState: l, previousAccount: _, previousGatewayAuth: y });
            s(...mus(u, t, o));
          },
        }),
      ],
    });
  } catch (d) {
    i(d), setTimeout(s, 0, `Failed to open browser. Please visit ${c} to upgrade.`);
  }
  return null;
}
export { q1d, t2t };
