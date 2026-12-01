// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zd, I0a, M0a, akd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { zv } from "/$bunfs/root/chunk-ttrycs6v.js";
import { M1t, zLn } from "/$bunfs/root/chunk-pxm1nak9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ccr } from "/$bunfs/root/chunk-dstr6tqf.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var S1d = "hearth_binding_changed";
function dgi(r, n) {
  if (r === null || typeof r !== "object" || !("hearth" in r))
    return { binding: null, reason: "not_joined" };
  let i = r.hearth;
  if (!De(i)) return { binding: null, reason: "not_joined" };
  let a = typeof i.channel_id === "string" ? i.channel_id : "",
    d = typeof i.thread_id === "string" ? i.thread_id : "";
  if (!I0a.test(a) || !I0a.test(d))
    return (
      t("[bridge:projects] binding ids are malformed \u2014 no mount", { level: "warn" }),
      { binding: null, reason: "bad_ids" }
    );
  let o = i.mcp_server;
  if (!De(o)) return { binding: null, reason: "bad_server_name" };
  if (o.name !== zd)
    return (
      t("[bridge:projects] binding names an unexpected MCP server \u2014 no mount", {
        level: "warn",
      }),
      { binding: null, reason: "bad_server_name" }
    );
  if (o.type !== "http" || typeof o.url !== "string") return { binding: null, reason: "not_http" };
  let s = zLn(n.apiBaseUrl);
  if (s === null)
    return (
      t("[bridge:projects] api base is not an approved ingress origin \u2014 no mount", {
        level: "warn",
      }),
      { binding: null, reason: "untrusted_origin" }
    );
  let u = `${s}${M0a(n.sessionId)}`,
    e;
  try {
    e = new URL(o.url);
  } catch {
    return { binding: null, reason: "url_mismatch" };
  }
  if (
    M1t(e) !== s ||
    e.pathname !== M0a(n.sessionId) ||
    e.search !== "" ||
    e.hash !== "" ||
    e.username !== "" ||
    e.password !== ""
  )
    return (
      t(
        "[bridge:projects] binding url is not this session\u2019s hearthbot mount on our own api base \u2014 no mount",
        { level: "warn" },
      ),
      { binding: null, reason: "url_mismatch" }
    );
  let l = Ccr(o, zd);
  if (!l) return { binding: null, reason: "bad_tools" };
  let g = l.filter((h) => akd.has(h));
  return { binding: { channelId: a, threadId: d, mountUrl: u, autoAllowTools: g } };
}
var _ = /^(.*)\/v1\/code\/sessions\/([^/?#]+)$/;
function w1d(r) {
  if (!r) return null;
  let n = _.exec(r);
  if (!n?.[1] || !n[2]) return null;
  try {
    zv(n[2], "sessionId");
  } catch {
    return null;
  }
  return { apiBaseUrl: n[1], sessionId: n[2] };
}
export { S1d, dgi, w1d };
