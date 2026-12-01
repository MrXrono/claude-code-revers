// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Nv, Sk } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { isIP as f } from "net";
var i = { debug: 0, info: 1, warn: 2, error: 3 };
function w() {
  let e = s.CLAUDE_GATEWAY_LOG_LEVEL?.toLowerCase();
  return e && e in i ? i[e] : i.info;
}
function u() {
  return s.CLAUDE_GATEWAY_LOG_FORMAT?.toLowerCase() === "json";
}
var y = { "\n": "\\n", "\r": "\\r", "\t": "\\t" };
function m(e) {
  return e.replace(
    /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g,
    (r) => y[r] ?? `\\u${r.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
function Vr(e, r) {
  if (i[e] < w()) return;
  let n = new Date().toISOString(),
    a = e === "warn" ? "WARNING" : e.toUpperCase();
  process.stderr.write(
    u()
      ? `${m(JSON.stringify({ severity: a, time: n, message: r }))}
`
      : `[gateway] ${n} ${e} ${m(r)}
`,
  );
}
function n8a(e) {
  if (u()) Vr("error", `claude gateway: ${e}`);
  else
    process.stderr.write(`claude gateway: ${e}
`);
}
function lle(e, r) {
  process.stderr.write(`${JSON.stringify({ ts: new Date().toISOString(), evt: e, ...r })}
`);
}
function o8a(e, r) {
  let n = [
    "This gateway can push settings that run commands on developer machines.",
    "Keep it on your private network. Never expose it to the public internet.",
  ];
  if (!u()) {
    let t = ["Claude apps gateway", "", ...n]
      .map(
        (o) => `\u2551  ${o.padEnd(74)}\u2551
`,
      )
      .join("");
    process.stderr.write(`
\u2554${"\u2550".repeat(76)}\u2557
${t}\u255A${"\u2550".repeat(76)}\u255D
`);
  } else Vr("warn", n.join(" "));
  let a = r.tls ? "https" : "http",
    c = ["metrics", "logs", "traces"].filter((t) => e.telemetry.forward_to.some((o) => o[t]));
  if (
    (Vr("info", `claude gateway listening on ${a}://${r.hostname}:${r.port}`), e.listen.public_url)
  )
    Vr("info", `public_url ${e.listen.public_url}`);
  let l = e.listen.trusted_proxies.length;
  if (
    (Vr(
      "info",
      l === 0
        ? "client IPs: TCP peer address (listen.trusted_proxies empty)"
        : `client IPs: X-Forwarded-For via listen.trusted_proxies (${l} ${l === 1 ? "entry" : "entries"})`,
    ),
    e.oidc)
  ) {
    Vr("info", `oidc issuer ${e.oidc.issuer}`);
    let t = e.oidc.allowed_email_domains ?? [];
    Vr("info", `email domains ${t.length > 0 ? t.join(",") : "(unrestricted)"}`);
    let o = e.oidc.allowed_groups ?? [];
    Vr("info", `allowed groups ${o.length > 0 ? o.join(",") : "(unrestricted)"}`);
  } else Vr("info", "oidc: not configured (customer-routed inference only)");
  if (e.cri?.enabled)
    Vr(
      "info",
      `customer-routed inference: enabled (${e.cri.org_allowlist.length} allowed org(s), policy webhook ${e.cri.policy?.webhook ? "configured" : "not configured"})`,
    );
  Vr(
    "info",
    `upstreams ${e.upstreams.length}: ${e.upstreams.map((t) => `${t.name}(${t.provider}${t.groups ? `, groups: ${t.groups.join(", ")}` : ""})`).join(", ")}`,
  ),
    Vr(
      "info",
      e.telemetry.forward_to.length === 0
        ? "telemetry relay: not configured"
        : `telemetry relay: ${e.telemetry.forward_to.length} destination(s), signals enabled: ${c.join(",") || "none"}`,
    );
  for (let t of e.telemetry.forward_to) {
    let { host: o, hostname: g } = new URL(t.url);
    if (!f(g.replace(/^\[|\]$/g, "")) && Nv() && Sk(t.url))
      Vr("info", `telemetry relay: ${o} matches NO_PROXY; exports to it skip the proxy`);
  }
  Vr("info", `managed settings: ${r.managed ? "configured" : "not configured"}`),
    Vr(
      "info",
      `upstream requests: at most ${r.outboundLimit} at once per process (set BUN_CONFIG_MAX_HTTP_REQUESTS to change)`,
    );
  let d = e.upstreams.filter((t) => t.provider !== "anthropic");
  if (e.timeouts.operator_set && d.length > 0)
    Vr(
      "info",
      `timeouts.upstream_ttfb_ms: ${e.timeouts.upstream_ttfb_ms} ms also applies to streaming and count_tokens requests on ${d.map((t) => t.name).join(", ")} (older gateways applied it to provider: anthropic upstreams only)`,
    );
  let p = e.store.readiness_grace_seconds;
  if (p > 0)
    Vr(
      "info",
      `readiness: /readyz keeps reporting ready for up to ${p}s after Postgres stops answering (store.readiness_grace_seconds)`,
    );
}
export { Vr, n8a, lle, o8a };
