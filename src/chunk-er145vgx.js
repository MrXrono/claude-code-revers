// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Bp } from "/$bunfs/root/chunk-16659z4r.js";
import { u_e } from "/$bunfs/root/chunk-km97xqf9.js";
import { Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { kzs, vzs, gbe, OBr } from "/$bunfs/root/chunk-jgkena3t.js";
import { f6l, UBr, p6l, m6l } from "/$bunfs/root/chunk-xw9sc4q9.js";
import { zJn, _3l } from "/$bunfs/root/chunk-hjy5w72d.js";
import { FT } from "/$bunfs/root/chunk-m71mxr1k.js";
import { writeFile as d } from "fs/promises";
function c(t) {
  return t
    ? `/api/oauth/organizations/:orgUUID/skills/list-skills?include_wiggle_skills=true&entrypoint=${encodeURIComponent(t)}`
    : "/api/oauth/organizations/:orgUUID/skills/list-skills?include_wiggle_skills=true";
}
var p = 30000,
  o1i = 300000,
  y = u_e,
  k = 16777216,
  m = "&wrapped_skills_as_plugins=true";
async function fxo(t = {}) {
  let r = await u(t);
  if (!r.success && gbe(r)) return u(t);
  return r;
}
async function u(t) {
  try {
    let r = `${c(Bp())}${t.convertedSkillsAsPlugins === !0 ? m : ""}`,
      s = t.relay
        ? { ok: !0, status: 200, data: t.relay.listing }
        : await Qt.get(r, {
            auth: "teleport-org",
            proxyOptionsFor: FT,
            isBackground: t.isBackground,
            timeout: p,
            maxContentLength: k,
            credentials: t.credentials,
            earlyAnswer: t.earlyAnswer,
          });
    if (!s.ok || !Array.isArray(s.data?.skills)) return kzs("skills", s);
    let o = s.data.skills.filter(p6l),
      e = t.withoutAnthropicsOwn,
      n = o.filter((l) => e === void 0 || UBr(l) !== "anthropic" || (e !== !0 && !e.has(l.name))),
      a = n.map(f6l);
    try {
      m6l([...n, ...o], s.data.skills);
    } catch (l) {
      J("warn", "skills_sync_ownerships_not_recorded"), i(H(l));
    }
    try {
      _3l(o);
    } catch (l) {
      J("warn", "skills_sync_host_mount_kinds_not_recorded"), i(H(l));
    }
    return { success: !0, skills: a };
  } catch (r) {
    return vzs(r);
  }
}
function _(t, r) {
  let s = Bp(),
    o = [];
  if (s) o.push(`entrypoint=${encodeURIComponent(s)}`);
  if (r) o.push(`version=${encodeURIComponent(r)}`);
  let e = o.length > 0 ? `?${o.join("&")}` : "";
  return `/api/oauth/organizations/:orgUUID/skills/${encodeURIComponent(t)}/download${e}`;
}
async function wkl(t, r, s, o = {}) {
  if (o.relay) {
    let n = await o.relay.download({ id: t, version: s }, r);
    if (!n.ok) J("warn", "skills_sync_download_not_ok", { reason: n.reason });
    return n.ok;
  }
  let e;
  try {
    let n = await Qt.get(_(t, s), {
      auth: "teleport-org",
      proxyOptionsFor: FT,
      isBackground: o.isBackground,
      timeout: o1i,
      responseType: "arraybuffer",
      maxContentLength: y,
      credentials: o.credentials,
    });
    if (!n.ok || !n.data)
      return (
        J("warn", "skills_sync_download_not_ok", { reason: n.ok ? "empty_body" : n.reason }), !1
      );
    if (((e = Buffer.from(n.data)), !zJn(e)))
      return (
        J("warn", "skills_sync_download_not_zip", { serverError: OBr(e), bodyLen: e.length }), !1
      );
  } catch (n) {
    let { kind: a } = oa(n);
    return (J("warn", "skills_sync_download_exception", { kind: a }), !1);
  }
  return (await d(r, e), !0);
}
export { o1i, fxo, wkl };
