// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { nb, A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rf, $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { X9e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { rEe, pQr } from "/$bunfs/root/chunk-pxm1nak9.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { yu, pR } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Rrt } from "/$bunfs/root/chunk-hahse2p4.js";
import { nro } from "/$bunfs/root/chunk-f933qxrf.js";
import { Jd } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { k1r, E1r, r2s, Hia, D7t, i2s, uGe } from "/$bunfs/root/chunk-n78ecyxc.js";
import { Ud } from "/$bunfs/root/chunk-hftskd6q.js";
import { DVn } from "/$bunfs/root/chunk-d1dd8k4z.js";
import { cHe } from "/$bunfs/root/chunk-6vt8gh73.js";
import { eAn } from "/$bunfs/root/chunk-se706vzb.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { qG } from "/$bunfs/root/chunk-z69z4cas.js";
import {
  MOn,
  YNe,
  Yy,
  E$t,
  pEa,
  mEa,
  q5r,
  hEa,
  k7s,
  gEa,
  cat,
} from "/$bunfs/root/chunk-b61y9gkf.js";
import { yf } from "/$bunfs/root/chunk-tz6y0ezq.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var x = 64,
  H = 16,
  ke = x + 2 + x + 2 + H;
function ee(e, t, r) {
  let n = Qe(`${e}\x00${r}`).slice(0, H),
    l = Nn(e).slice(0, x),
    o = t.replace(/[^A-Za-z0-9._-]/g, "-").slice(0, x);
  return `${l}--${o}--${n}`;
}
function z({ serverName: e, skillName: t, row: r }) {
  return ut.userConfigDir("mcp-skill-archives", [ee(e, t, r.uri), r.digest.slice(7), "SKILL.md"]);
}
async function X(e, t) {
  let r = await t.read([{ key: z(e), offset: 0, length: e.row.size + 1 }]);
  if (!r.ok) return;
  let n = r.value.items[0];
  return n.found ? n.value : void 0;
}
async function Y(e, t, r) {
  let n = await r
    .write(z(e), t, { publishDiscipline: "atomic" })
    .then((l) => (l.ok ? void 0 : bn(l.error)), d);
  if (n !== void 0) Ge(e.serverName, `Failed to cache SKILL.md for '${e.skillName}': ${n}`);
}
function q(e) {
  let t;
  try {
    t = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(e);
  } catch {
    return { ok: !1, reason: "unreadable_frontmatter", detail: "the file is not valid UTF-8" };
  }
  return te(t);
}
function te(e) {
  let t = Jd(e, void 0, { untrusted: !0 });
  if (t.parseError !== void 0)
    return { ok: !1, reason: "unreadable_frontmatter", detail: t.parseError };
  if (t.content.length === e.length)
    return {
      ok: !1,
      reason: "no_frontmatter",
      detail:
        'the file has no frontmatter block: it must open with a "---" line and close with another',
    };
  if (Object.keys(t.frontmatter).length === 0)
    return {
      ok: !1,
      reason: "unreadable_frontmatter",
      detail: "the frontmatter is empty or is not a YAML mapping",
    };
  return { ok: !0, frontmatter: t.frontmatter, text: e, contentStart: e.length - t.content.length };
}
function G(e, t) {
  return Bun.deepEquals(e, t);
}
function C() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js");
}
var V = 524288,
  Kvr = {
    ...k1r,
    past_list_bytes:
      "with an entry that puts the server over the limit of 512 KiB for all its entries in one connection (the server must serve fewer skills or shorten their entries)",
  };
function re(e) {
  return (
    e.type !== void 0 &&
    e.type !== "stdio" &&
    (e.type === "claudeai-proxy" ||
      e.type === "sdk" ||
      rEe(e) ||
      ("url" in e && nro(e.url)) ||
      We() ||
      pR() ||
      yu())
  );
}
var W = {
  not_found: "because its SKILL.md file is not at the address that the server listed for it",
  unexpected_contents:
    "because the server's answer did not hold exactly its SKILL.md file, in a form that this app can read",
  size_mismatch:
    "because the content of its SKILL.md file does not match the size that the server listed for it",
  digest_mismatch:
    "because the content of its SKILL.md file does not match the checksum that the server listed for it",
  no_frontmatter: "because its SKILL.md file has no header",
  unreadable_frontmatter:
    "because the header of its SKILL.md file is not written in a form that this app can read",
  frontmatter_mismatch:
    "because the header of its SKILL.md file does not match the details that the server listed for it",
};
async function p1i({
  serverName: e,
  connectionKey: t,
  uri: r,
  served: n,
  storageV5: l,
  context: o,
  isSlashLine: i,
}) {
  let k = qG(e);
  if (!Yy())
    throw new A(
      `MCP skills are turned off for now, so this skill from MCP server "${k}" was not loaded. It cannot load until they are turned on again.`,
      "MCP skills turned off",
    );
  if (!cat(o.modelFacts, o.stickyBetas))
    throw (
      a("skill_mcp_load", "skill_mcp_off_by_model"),
      new A(
        `This skill from MCP server "${k}" was not loaded. ${q5r}`,
        "MCP skills off for this model",
      )
    );
  let h = n.get(r);
  if (h === void 0)
    throw new A(
      `This skill is no longer available from MCP server "${k}" in this session. ${Rgn()}`,
      "MCP skill no longer served",
    );
  let { options: y, abortController: u, agentId: f } = o,
    S = (y.refreshMcpClients?.() ?? y.mcpClients).find(
      (_) => _.name === e && Yr(_.name, _.config) === t,
    );
  if (S === void 0 || !wa(S))
    throw new A(
      B()
        ? `MCP server "${k}" is not connected as it was when this skill was listed (it may have been reconfigured or disconnected, or may need you to sign in again). Start a new task or chat and invoke the skill again.`
        : `MCP server "${k}" is not connected as it was when this skill was listed (it may have been reconfigured or disconnected, or may need /login). Reconnect it from /mcp and invoke the skill again.`,
      "MCP server not connected",
    );
  let M = E$t(YNe(S));
  if (M !== void 0)
    throw (
      LCs(e, M),
      new A(
        `This skill from MCP server "${k}" was not loaded. ${M}`,
        "MCP skills of this server turned off",
      )
    );
  uGe(S, f);
  let g = await C()
    .mcpClientModule()
    .ensureConnectedClient(S, { signal: u.signal, context: "MCP skill load" });
  uGe(g, f);
  let D = re(g.config),
    K = D ? await se(g, n, h, u.signal, i) : h,
    { entry: I, skillMd: L } = K,
    w = I.frontmatter.name,
    b = (_) => le(g, D ? void 0 : n, I, _, u.signal, i),
    N = { serverName: e, skillName: w, row: L },
    P = We() && ae() ? l : void 0,
    T = P && (await X(N, P)),
    j = T !== void 0 && Hia(L, T).ok,
    F;
  if (T !== void 0 && j) (F = T), Ge(e, `Skill '${w}' cache hit \u2014 no resources/read`);
  else {
    let _;
    try {
      _ = await Rrt(g, r, { signal: u.signal, timeout: yf() }, pQr(g.config, o.toolUseId));
    } catch (E) {
      if (C().mcpSdkErrorClassificationModule().isMcpResourceNotFoundError(E))
        return b("not_found");
      if (u.signal.aborted) throw E;
      throw (
        Ge(e, `Failed to read SKILL.md for '${w}': ${rf(d(E))}`),
        Z(g, E),
        new A(
          `The skill "${w}" from MCP server "${k}" was not loaded, because reading its SKILL.md file failed${i ? "" : ` (${Ud(d(E))})`}. ${MVn()}`,
          "MCP skill read failed",
        )
      );
    }
    let R = r2s(_.contents, r, L.size);
    if (!R.ok) return b(R.reason);
    let U = Hia(L, R.bytes);
    if (!U.ok) return b(U.reason);
    F = R.bytes;
  }
  let v = q(F);
  if (!v.ok)
    return (
      Ge(e, `SKILL.md for '${w}' has frontmatter this host cannot compare: ${rf(v.detail)}`),
      b(v.reason)
    );
  if (!G(I.frontmatter, v.frontmatter)) return b("frontmatter_mismatch");
  if (P && !j) await Y(N, F, P);
  return (
    Ge(e, `Loaded MCP skill '${w}' from ${rf(r)}`),
    c("skill_mcp_load"),
    { body: eAn($H(v.text.slice(v.contentStart).trimStart())), loaded: K }
  );
}
function LCs(e, t) {
  Ge(e, `Skills not used: ${t}`),
    a(
      "skill_mcp_load",
      t === mEa
        ? "skill_mcp_off_by_managed_key"
        : t === hEa
          ? "skill_mcp_off_by_plan"
          : t === pEa
            ? "skill_mcp_off_by_connector_switch"
            : t === k7s
              ? "skill_mcp_off_by_compliance"
              : t === gEa
                ? "skill_mcp_off_by_no_policy"
                : "skill_mcp_off_by_lock",
    );
}
function Z(e, t) {
  if (
    e.config.type === "claudeai-proxy" &&
    C().mcpIsListAuthErrorModule().isClaudeAiBearerRejectedError(t)
  )
    a("skill_mcp_load", "skill_mcp_claudeai_bearer_rejected");
  else
    m("skill_mcp_load", "skill_mcp_fetch_failed", { transportType: p(e.config.type ?? "stdio") });
}
function J(e, t) {
  return t ? "" : `: "${Ud(d(e))}"`;
}
var oe = "Anthropic Proxy: The safety check for this skill has no result yet. Try again shortly.",
  ne =
    /^Anthropic Proxy: The safety check cannot take this skill\. The limits are (\d{1,4} [KM]B) for each text file, (\d{1,4} [KM]B) in all, and no archive or binary file\. It cannot load for now\.$/,
  ie =
    /^Anthropic Proxy: The safety scan stopped this version of the skill\. Content hash: ([0-9a-f]{64})\.$/;
async function se(e, t, r, n, l) {
  let o = `The skill "${r.entry.frontmatter.name}" from MCP server "${qG(e.name)}" was not loaded`;
  if (!MOn(e.capabilities))
    throw (
      a("skill_mcp_load", "skill_mcp_get_undeclared"),
      new nb(`${o}, because the server no longer declares that it serves skills. ${Rgn()}`)
    );
  let i = await O(e, t, r.entry, n),
    k = ({ entry: { uri: f, resources: S } }) => cHe({ serverName: e.name, uri: f, resources: S });
  if (
    (i.outcome === "unchanged" || i.outcome === "changed") &&
    k(i.skill) === k(r) &&
    Bun.deepEquals(i.skill.entry.frontmatter, r.entry.frontmatter)
  )
    return i.skill;
  if (i.outcome === "unusable")
    m("skill_mcp_load", "skill_mcp_get_unusable", { transportType: p(e.config.type ?? "stdio") });
  else if (i.outcome !== "failed") a("skill_mcp_load", `skill_mcp_get_${i.outcome}`);
  let h =
    Q(o, i, l) ??
    `${o}, because the server's answer about its current entry could not be used. This is a problem with the server; retrying will not help until the server's owner fixes it.`;
  if (i.outcome !== "failed" && i.outcome !== "gone") throw new nb(h);
  let y = J(i.error, l),
    u = C().mcpSdkErrorClassificationModule().getMcpErrorCode(i.error) !== void 0;
  if (i.outcome === "failed" && u) a("skill_mcp_load", "skill_mcp_get_refused");
  else if (i.outcome === "failed") Z(e, i.error);
  if (i.outcome === "failed" && u && YNe(e).isBehindGateway) {
    let f = d(i.error);
    if (f === oe)
      throw new nb(
        `${o}, because Anthropic's safety scan of this skill has no result yet. Try invoking it again in a minute. If a few tries give the same answer, continue without the skill.`,
      );
    let S = ne.exec(f);
    if (S !== null)
      throw new nb(
        `${o}, because Anthropic's safety scan cannot take it. ${l ? "A file or the skill is too large, or it has an archive or binary file" : `The scan takes at most ${S[1]} in a text file and about ${S[2]} in a skill, with its file names, and no archive or binary file`}. Do not repeat it. Tell the server's owner.`,
      );
    let M = ie.exec(f)?.[1];
    if (M !== void 0)
      throw new nb(
        `${o}, because Anthropic's safety scan stopped this version of it${l ? "" : ` (content hash ${M})`}. Retrying now will not help. Tell the server's owner.`,
      );
  }
  throw new A(
    i.outcome === "gone"
      ? h
      : u
        ? `${o}: the server answered the request for its current entry with an error${y}. Do not repeat it at once.`
        : `${o}, because asking the server for its current entry failed${y}. ${MVn()}`,
    "MCP skill entry request failed",
  );
}
function Q(e, t, r) {
  if (t.outcome === "declined")
    return `${e}, because the server has changed it into a skill ${Kvr[t.reason]}, which Claude Code does not load.${Vvr(t.reason)}`;
  if (t.outcome === "changed")
    return `${e}, because the server has changed it since it was listed. Its entry has been refreshed; invoke it again to load the current version.`;
  if (t.outcome === "gone")
    return `${e}, because the server reports that it no longer serves it${J(t.error, r)}. ${Rgn()}`;
  return;
}
async function O(e, t, r, n) {
  try {
    let l = await C().mcpSkillsListModule().getMcpSkill(e, r.uri, { signal: n }),
      o = HCs(l.skill, t);
    if (!o.ok && o.uri === r.uri && o.reason !== "invalid_entry")
      return (t.delete(r.uri), { outcome: "declined", reason: o.reason });
    if (!o.ok || o.skill.entry.uri !== r.uri) return { outcome: "unusable" };
    if (Bun.deepEquals(o.skill.entry, r)) return { outcome: "unchanged", skill: o.skill };
    return (t.set(r.uri, o.skill), { outcome: "changed", skill: o.skill });
  } catch (l) {
    if (n.aborted) throw l;
    if (C().mcpSdkErrorClassificationModule().isMcpResourceNotFoundError(l))
      return (t.delete(r.uri), { outcome: "gone", error: l });
    return (
      Ge(e.name, `skills/get for '${r.frontmatter.name}' failed: ${rf(d(l))}`),
      { outcome: "failed", error: l }
    );
  }
}
async function le(e, t, r, n, l, o) {
  let i = e.name,
    k = r.frontmatter.name;
  fc(i, `Skill '${k}' was not loaded, ${W[n]}`),
    m("skill_mcp_load", `skill_mcp_${n}`, { transportType: p(e.config.type ?? "stdio") });
  let h = `The skill "${k}" from MCP server "${qG(i)}" was not loaded`,
    y = W[n];
  if (t === void 0)
    throw new A(
      `${h}, ${y}. ${n.includes("frontmatter") ? "This is a problem with the server; retrying will not help until the server's owner fixes it." : MVn()}`,
      "MCP skill failed verification",
    );
  let u = await O(e, t, r, l),
    f = Q(h, u, o) ?? `${h}, ${y}, and asking the server for its current entry failed. ${MVn()}`;
  if (u.outcome === "unusable")
    f = `${h}, ${y}, and the server's answer about its current entry could not be used. This is a problem with the server; retrying will not help until the server's owner fixes it.`;
  else if (u.outcome === "unchanged")
    f = `${h}, ${y}. This is a problem with the server; retrying will not help until the server's owner fixes it.`;
  throw new A(f, "MCP skill failed verification");
}
async function m1i({ connected: e, served: t, skills: r, uri: n, reason: l, signal: o }) {
  let i = `${i2s(n, l)}${r.map((h) => D7t(h.skillName)).join("")}`;
  if ((fc(e.name, i), m("skill_mcp_read", `skill_mcp_read_${l}`), t === void 0)) return i;
  let k = await Promise.all(
    r.map(async ({ uri: h, skillName: y }) => {
      let u = t.get(h),
        f = u === void 0 ? { outcome: "gone" } : await O(e, t, u.entry, o),
        S = u === void 0 ? "" : " Claude Code has now asked the server.";
      if (f.outcome === "changed")
        return ` The server has changed the skill "${y}" since it was loaded. Invoke the skill again to load the current version.`;
      if (f.outcome === "gone")
        return `${S} The skill "${y}" is no longer available from this server, so loading the skill again will not help. ${Rgn()}`;
      if (f.outcome === "declined")
        return `${S} The server has changed the skill "${y}" into a skill ${Kvr[f.reason]}, which Claude Code does not load. For this reason, loading the skill again will not help.${Vvr(f.reason)}`;
      return D7t(y);
    }),
  );
  return `${i2s(n, l)}${k.join("")}`;
}
function B() {
  return X9e() || s.CLAUDE_CODE_REMOTE;
}
function MVn() {
  return B()
    ? "Try invoking it again."
    : "Try invoking it again, or reconnect the server from /mcp.";
}
function Vvr(e) {
  return e === "past_list_bytes" ? ` ${Rgn()}` : "";
}
function Rgn() {
  return B()
    ? "Start a new task or chat to refresh its skills."
    : "Reconnect the server from /mcp to refresh its skills.";
}
function HCs(e, t) {
  let r = E1r(e);
  if (!r.ok || !s.CLAUDE_CODE_REMOTE) return r;
  let { uri: n } = r.skill.entry,
    l = Array.from(new Map(t).set(n, r.skill).values(), (o) => o.entry);
  return qvr(l, { bytes: 0 }) === l.length ? r : { ok: !1, reason: "past_list_bytes", uri: n };
}
function qvr(e, t) {
  let r = e.findIndex((n) => ((t.bytes += DVn(n, V - t.bytes)), t.bytes > V));
  return r === -1 ? e.length : r;
}
export { Kvr, p1i, LCs, m1i, MVn, Vvr, Rgn, HCs, qvr };
