// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { nb, A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf, $H } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { wa } from "/$bunfs/root/chunk-km97xqf9.js";
import { MRd } from "/$bunfs/root/chunk-m9h4vw38.js";
import { FW } from "/$bunfs/root/chunk-97d0q4ja.js";
import { qdo } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Q7r, yyd, rY } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { rze } from "/$bunfs/root/chunk-t43v600v.js";
import { UO, _v } from "/$bunfs/root/chunk-2bmszkt7.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { Hj, pg, xen } from "/$bunfs/root/chunk-f933qxrf.js";
import { Lwt } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { p1r, TTn, bx, EJn, e1o } from "/$bunfs/root/chunk-7abzfzba.js";
import { bYe, Pqs } from "/$bunfs/root/chunk-zzvq8wcw.js";
import { oba } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { cGe, k1r, i5l, E1r, d5l, uGe } from "/$bunfs/root/chunk-n78ecyxc.js";
import { Ud } from "/$bunfs/root/chunk-hftskd6q.js";
import { uK, V7t, eYe, WJn, cjr } from "/$bunfs/root/chunk-vaverb5r.js";
import { Kvr, p1i, LCs, m1i, MVn, Vvr, Rgn, HCs, qvr } from "/$bunfs/root/chunk-kjhfwdnm.js";
import { f1i } from "/$bunfs/root/chunk-jhge0wct.js";
import { rwe } from "/$bunfs/root/chunk-dwrfx8te.js";
import { $F } from "/$bunfs/root/chunk-t2bgn12n.js";
import { QTn, KJn } from "/$bunfs/root/chunk-se706vzb.js";
import { ds, X7t } from "/$bunfs/root/chunk-qtqktx6d.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { qG } from "/$bunfs/root/chunk-z69z4cas.js";
import { MOn, NPe, YNe, Yy, E$t, ero, iie, uat } from "/$bunfs/root/chunk-b61y9gkf.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { C, rm } from "/$bunfs/root/chunk-g9vxew3r.js";
function N() {
  return import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js");
}
function Y() {
  return import.meta.require("/$bunfs/root/chunk-58mhe5vd.js");
}
var z = 100,
  oe = 20,
  ie = 20,
  J = 20,
  ae = new Set([-32603, -32001, -32000, "REQUEST_TIMEOUT", "CONNECTION_CLOSED"]);
function le(e) {
  try {
    return $H(e).includes("$");
  } catch {
    return !0;
  }
}
function V(e) {
  let r = [`${Nn(e)}:`, `${e}:`];
  if (eYe() && r.some(uK))
    return `Skills not loaded: the server name ${V7t(...r)}. Rename the server in your MCP configuration to load its skills and prompts; its tools are unaffected.`;
  if (qG(e) !== e)
    return "Skills not loaded: the server name holds a hidden or control character, a double quote or an angle bracket. Rename the server to load its skills. Its tools and resources are not affected.";
  if (le(e))
    return "Skills not loaded: the server name holds a dollar sign, which a placeholder such as $ARGUMENTS in a skill's text uses. Rename the server in your MCP configuration, or ask the administrator who manages it, to load its skills. Its tools and resources are not affected.";
  return;
}
var ee = {
  ...k1r,
  duplicate_uri: "listed more than once (the first entry is used)",
  duplicate_name: "sharing a name and directory with another skill",
  another_servers_name: "with the command name of another MCP server's skill (rename a server)",
  name_not_shown:
    "with a name Claude Code cannot show (too long, or not displayable); rename it on the server",
  reserved_name: "with a name reserved for the skills synced from your claude.ai account",
  past_list_bytes:
    "not within the first 512 KiB of the listing (the server must list fewer skills or shorten their entries)",
};
function X(e, r, n) {
  if ((e.counts.set(n, (e.counts.get(n) ?? 0) + 1), e.samples.length < J))
    e.samples.push({ uri: r?.slice(0, 200), reason: n });
}
function Q(e, r, n) {
  let s = `${e}:${Yr(r.name, r.config)}`,
    o = lt().skillsFunnelSeen,
    h = o.has(s) ? "refetch" : "initial";
  o.add(s),
    l("tengu_mcp_skills_funnel", {
      step: p(e),
      client: w("claude-code-cli"),
      cause: p(h),
      skill_count: n,
    });
}
class Akl {
  async servedBy(e) {
    return (
      await this.fetchForClient.cache.get(Yr(e.name, e.config))?.catch(() => {
        return;
      })
    )?.served;
  }
  async settleFailedRead(e) {
    let r =
      e.reason === "uri_too_long" ||
      e.reason === "other_address" ||
      e.reason === "other_spelling" ||
      e.reason === "unparseable_uri"
        ? void 0
        : await this.servedBy(e.connected);
    return m1i({ ...e, served: r });
  }
  fetchForClient = FW(
    async (e, r) => {
      if (
        (this.adopted.delete(Yr(e.name, e.config)),
        this.lastListed.delete(e.name),
        !MOn(e.capabilities))
      )
        return { commands: [], served: new Map() };
      if (!NPe(e))
        return (
          Ge(
            e.name,
            "skills/list not sent: this connection is not known to use MCP protocol version 2026-07-28 or later",
          ),
          { commands: [], served: new Map() }
        );
      let n = V(e.name);
      if (n !== void 0) return (fc(e.name, n), { commands: [], served: new Map() });
      let s = !1,
        { accepted: o, declined: h } = await Pqs(e, () =>
          de(e, () => {
            (s = !0), (e.discoveryBearerRejected = !0);
          }),
        );
      if (s)
        this.invalidate(Yr(e.name, e.config)),
          a("skill_mcp_load", "skill_mcp_claudeai_bearer_rejected");
      if (o.length > 0)
        Q("parsed_nonempty", e, o.length),
          Ge(e.name, `Found ${o.length} ${P(o.length, "skill")} via skills/list`);
      let i = ne(e, o, h, r, (m) =>
        this.lastListed
          .entries()
          .some(
            ([y, { key: k, names: E }]) =>
              y !== e.name && E.has(m) && this.fetchForClient.cache.has(k),
          ),
      );
      if (
        (this.lastListed.set(e.name, {
          key: Yr(e.name, e.config),
          names: new Set(i.commands.map((m) => m.name)),
        }),
        this.lastEntries.set(e.client, () => o.flatMap((m) => i.served.get(m.entry.uri) ?? [])),
        i.commands.length > 0)
      )
        Q("surfaced", e, i.commands.length),
          t(`[mcp-skills] Listed ${i.commands.length} skills from MCP server '${e.name}'`);
      return i;
    },
    (e, r) => Yr(e.name, e.config),
    oe,
  );
  adopted = new Map();
  lastListed = new Map();
  lastEntries = new WeakMap();
  reportedRefusals = new Map();
  asked = new WeakSet();
  invalidate(e) {
    this.fetchForClient.cache.delete(e), this.adopted.delete(e), this.reportedRefusals.delete(e);
  }
  invalidateExcept(e) {
    qdo(this.fetchForClient.cache, e), qdo(this.adopted, e), qdo(this.reportedRefusals, e);
  }
  reset() {
    this.fetchForClient.cache.clear(), this.adopted.clear(), this.reportedRefusals.clear();
  }
}
function r2d(e) {
  let r = XOt();
  if (r.adopted.size === 0) return [];
  return e.flatMap((n) => {
    if (!wa(n)) return [];
    let s = Yr(n.name, n.config);
    if (!r.fetchForClient.cache.has(s)) return (r.adopted.delete(s), []);
    return rwe(n, r.adopted.get(s) ?? []);
  });
}
function nLd(e) {
  return Buffer.byteLength(e) > cGe
    ? `No skill was loaded: the address is longer than ${cGe} bytes; no skill has an address that long.`
    : void 0;
}
function oLd({ server: e, uri: r }, n) {
  return `No skill was loaded from ${qG(r)}: the prefix "${qG(e)}" matches ${n.length} connected MCP servers (${n.map((s) => `"${qG(s.name)}"`).join(", ")}), so the address is ambiguous; rename one in the MCP settings to load its skills by address.`;
}
function rLd(e, r, n = !1) {
  let s = e.filter(
    (o) =>
      o.type === "connected" &&
      (n || NPe(o)) &&
      Nn(o.name) === r &&
      uat(o.capabilities) &&
      !ero(YNe(o)) &&
      V(o.name) === void 0,
  );
  return rm(s, (o) => Yr(o.name, o.config));
}
function Ckl({ name: e, config: r }) {
  return {
    connectorId: r.type === "claudeai-proxy" ? Hj(r.id ?? "") : void 0,
    orgMaxPermission: f1i(e, r.type === "http" || r.type === "sse" ? r : {}),
  };
}
async function s2d({
  server: e,
  uri: r,
  clients: n,
  agentId: s,
  caller: o = {},
  isAskedUnderLimit: h = !1,
  storageV5: i,
  signal: m,
}) {
  let y = rLd(n, e),
    [k] = y;
  if (k === void 0) return;
  let E = nLd(r) ?? (y.length > 1 ? oLd({ server: e, uri: r }, y) : void 0);
  if (E !== void 0) return { message: E };
  let f = `No skill was loaded from ${qG(r)}`;
  uGe(k, s), UO(Wd, bx(k), s, _v(o)), rze(k.name, void 0, s);
  let u = await N()
    .mcpClientModule()
    .ensureConnectedClient(k, { signal: m, context: "MCP skill load" });
  if ((uGe(u, s), !NPe(u))) return;
  let g = XOt(),
    T = g.fetchForClient(u, i),
    L = await T,
    M = Yr(u.name, u.config),
    I = () =>
      L.served.has(r)
        ? [...L.commands, ...(g.adopted.get(M) ?? [])].find(
            (_) => _.type === "prompt" && _.mcpSkillEntry?.()?.uri === r,
          )
        : void 0,
    R = I();
  if (R !== void 0) return { command: R };
  let v = `${f} on MCP server "${qG(u.name)}"`,
    F = () =>
      (g.adopted.get(M)?.length ?? 0) >= z
        ? {
            message: `${v}: this session already found ${z} skills on that server by address, the most it keeps. ${Rgn()}`,
          }
        : void 0,
    O = F();
  if (O !== void 0) return O;
  let B = Lwt(Ckl(u));
  if (B === "blocked")
    return { message: `${v}: a limit set on that server does not allow its skills.` };
  if ((B === "ask" || B === "unread") && !h)
    return {
      message: `${v}: that server's limit asks for an approval now, or could not be read. Use the ${$n} tool once more. If it is refused again, stop and tell the user.`,
    };
  let S;
  try {
    S = (await N().mcpSkillsListModule().getMcpSkill(u, r, { signal: m })).skill;
  } catch (_) {
    if (m.aborted) throw _;
    let K = N().mcpSdkErrorClassificationModule();
    if (K.isMcpResourceNotFoundError(_))
      return { message: `${v}: the server does not serve a skill there.` };
    if (K.isMcpMethodNotFoundError(_))
      return {
        message: `${v}: the server does not implement skills/get, so it cannot be asked for a skill by address.`,
      };
    return (
      Ge(u.name, `skills/get ${rf(r)} failed: ${rf(d(_))}`),
      { message: `${v}: asking the server for it failed (${Ud(d(_))}). ${MVn()}` }
    );
  }
  if (g.fetchForClient.cache.get(M) !== T)
    return {
      message: `${v}: the server's skills were listed again meanwhile. Invoke it once more.`,
    };
  let b = I();
  if (b !== void 0) return { command: b };
  let D = HCs(S, L.served);
  if (!D.ok)
    return {
      message: `${v}: the server serves it as a skill ${Kvr[D.reason]}, which Claude Code does not load.${Vvr(D.reason)}`,
    };
  if (D.skill.entry.uri !== r)
    return { message: `${v}: the server answered with the entry of another address.` };
  let U = F();
  if (U !== void 0) return U;
  let x = g.adopted.get(M) ?? [],
    q = [...L.served.values()].some(
      (_) => _.entry.frontmatter.name === D.skill.entry.frontmatter.name,
    ),
    W = new Set([...L.commands, ...x].map((_) => _.name)),
    G = se(u, D.skill, q, W, L.served, i, !0);
  if (!G.ok) return { message: `${v}: it is a skill ${ee[G.reason]}.` };
  let j = rwe(u, [G.command])[0],
    te = new Set(
      (j.type === "prompt" ? j.denyMatchAddressForms : void 0)?.map((_) => _.toLowerCase()),
    ),
    H =
      j.type === "prompt"
        ? {
            ...j,
            foundDenyTargets: {
              listed: L.commands.filter(
                (_) =>
                  _.type === "prompt" &&
                  _.denyMatchAddressForms?.some((K) => te.has(K.toLowerCase())),
              ),
            },
          }
        : j;
  return (
    x.push(H),
    g.adopted.set(M, x),
    Ge(u.name, `Adopted skill '${H.name}' by address ${rf(r)} (skills/get)`),
    c("skill_mcp_load", { by_uri: !0 }),
    { command: H }
  );
}
function XOt() {
  let e = lt();
  if (e.skillsFetcher === null) e.skillsFetcher = new Akl();
  return e.skillsFetcher;
}
async function d1i(e, r) {
  if (Z(e)) return [];
  XOt().asked.add(e.client);
  let n = rwe(e, (await XOt().fetchForClient(e, r)).commands);
  return Z(e) ? [] : n;
}
function Z(e) {
  let r = E$t(YNe(e)),
    { reportedRefusals: n } = XOt(),
    s = Yr(e.name, e.config);
  if (r === void 0) n.delete(s);
  else if (NPe(e) && n.get(s) !== r) n.set(s, r), LCs(e.name, r);
  return r !== void 0;
}
function c1i(e) {
  return (
    Yy() &&
    (XOt().reportedRefusals.has(Yr(e.name, e.config)) ||
      (uat(e.capabilities) && NPe(e) && !$F(e) && !XOt().asked.has(e.client))) &&
    !ero(YNe(e))
  );
}
async function i2d(e, r, n) {
  if (!iie(e)) return [];
  let s = V(e.name);
  if (s !== void 0) return (fc(e.name, s), []);
  let o = [],
    h = { counts: new Map(), samples: [], pagesUnread: !1 },
    i = qvr(r, { bytes: 0 });
  if ((await re(r.slice(0, i), o, h, new Set())) || i < r.length)
    Ge(
      e.name,
      `the host's copy of skills/list: kept ${o.length} ${P(o.length, "skill", "skills")} and dropped the rest (the limits are ${z} skills and 512 KiB)`,
    );
  return ne(e, o, h, n, () => !1).commands;
}
function a2d(e) {
  XOt().invalidate(e);
}
function l2d(e) {
  XOt().invalidateExcept(e);
}
async function de(e, r) {
  let n = [],
    s = { counts: new Map(), samples: [], pagesUnread: !1 },
    o = new Set(),
    h = { bytes: 0 },
    i = !1,
    m,
    y = 0;
  e.skillsListFailed = void 0;
  do {
    let k;
    try {
      k = await N().mcpSkillsListModule().listMcpSkillPage(e, m);
    } catch (f) {
      let u = XOt().lastEntries.get(e.client)?.() ?? [];
      if (
        u.length > n.length &&
        f instanceof Error &&
        !(f instanceof A) &&
        (Number(Reflect.get(f, "status")) >= 500 ||
          ae.has(Reflect.get(f, "code")) ||
          f.name === "TimeoutError" ||
          N().mcpClientModule().isTerminalConnectionError(f))
      )
        n.splice(0, n.length, ...u), Ge(e.name, "skills/list failed; keeping previous skills");
      if (y === 0) {
        if (!N().mcpSdkErrorClassificationModule().isMcpUnknownMethodError(f))
          if (
            ((e.skillsListFailed = !0),
            Ge(e.name, `skills/list failed (${d(f)}) \u2014 skipping skill discovery`),
            e.config.type === "claudeai-proxy" &&
              N().mcpIsListAuthErrorModule().isClaudeAiBearerRejectedError(f))
          )
            r();
          else
            a("skill_mcp_load", "skill_mcp_list_failed", {
              transportType: p(e.config.type ?? "stdio"),
            });
        return { accepted: n, declined: s };
      }
      if (
        ((e.skillsListFailed = !0),
        Ge(
          e.name,
          `skills/list page ${y + 1} failed (${d(f)}) \u2014 using ${n.length} ${P(n.length, "entry", "entries")} from prior pages`,
        ),
        e.config.type === "claudeai-proxy" &&
          N().mcpIsListAuthErrorModule().isClaudeAiBearerRejectedError(f))
      )
        r();
      else
        a("skill_mcp_load", "skill_mcp_list_page_failed", {
          transportType: p(e.config.type ?? "stdio"),
        });
      break;
    }
    let E = qvr(k.skills, h);
    if (E < k.skills.length) {
      let f = k.skills[E],
        u = typeof f === "object" && f !== null ? Reflect.get(f, "uri") : f;
      s.samples.splice(J - 1, 1, {
        uri: typeof u === "string" ? u.slice(0, 200) : void 0,
        reason: "past_list_bytes",
      }),
        (s.pagesUnread = Boolean(k.nextCursor)),
        s.counts.set("past_list_bytes", k.skills.length - E),
        (k = { skills: k.skills.slice(0, E) }),
        (i = !0);
    }
    (i = (await re(k.skills, n, s, o)) || i), (m = k.nextCursor || void 0), y++;
  } while (m !== void 0 && y < ie && n.length < z);
  if (m !== void 0 || i)
    Ge(
      e.name,
      `skills/list: stopped after ${y} ${P(y, "page")} / ${n.length} valid ${P(n.length, "entry", "entries")} with more pending`,
    );
  return { accepted: n, declined: s };
}
async function re(e, r, n, s) {
  let o = !1;
  return (
    await bYe(e, (h) => {
      if (((o ||= r.length >= z), o)) return;
      let i = E1r(h);
      if (!i.ok) {
        X(n, i.uri, i.reason);
        return;
      }
      if (s.has(i.skill.entry.uri)) {
        X(n, i.skill.entry.uri, "duplicate_uri");
        return;
      }
      s.add(i.skill.entry.uri), r.push(i.skill);
    }),
    o
  );
}
function ne(e, r, n, s, o) {
  let h = new Map(),
    i = [],
    m = new Map();
  for (let { entry: f } of r) {
    let u = f.frontmatter.name;
    m.set(u, (m.get(u) ?? 0) + 1);
  }
  let y = new Set(),
    k = [],
    E = EJn(e.config)?.skills;
  for (let f of r) {
    let u = se(e, f, m.get(f.entry.frontmatter.name) !== 1, y, h, s, !1);
    if (!u.ok) {
      X(n, f.entry.uri, u.reason);
      continue;
    }
    let { command: g } = u;
    if (o(g.name)) k.push(f.entry.uri);
    let T = E?.[g.name];
    i.push(T === void 0 ? g : { ...g, description: T });
  }
  for (let f of k) X(n, f, "another_servers_name");
  if ((fe(e.name, n), i.length > 0 && n.counts.size === 0)) c("skill_mcp_load");
  return { commands: i, served: h };
}
function se(e, r, n, s, o, h, i) {
  let { entry: m } = r,
    y = m.frontmatter.name,
    k = Nn(e.name),
    [E, f, u] = me(r.root, y),
    g = (n ? [f, u] : [E]).find((v) => !s.has(`${k}:${v}`));
  if (g === void 0) return { ok: !1, reason: "duplicate_name" };
  let T = C([E, f, u])
      .filter((v) => v !== g)
      .map((v) => `${k}:${v}`)
      .concat(g === y ? [] : [y], [`${k}:${m.uri}`]),
    L = `${k}:${g}`;
  if (g !== y)
    Ge(
      e.name,
      `Skill at ${rf(m.uri)} shares the name '${y}' with another skill on this server and is offered as '${g}'`,
    );
  let M;
  try {
    M = ce(e, r, g, L, T, o, h, i);
  } catch (v) {
    return (
      Ge(e.name, `Skill at ${rf(m.uri)} not loaded: ${rf(d(v))}`),
      { ok: !1, reason: "invalid_entry" }
    );
  }
  if (M === void 0) return { ok: !1, reason: "name_not_shown" };
  let I = ds(M).length;
  if (I > cjr)
    return (
      Ge(
        e.name,
        `Skill '${M.name}' not loaded: its display name has ${I} characters, and may have at most ${cjr}`,
      ),
      { ok: !1, reason: "name_not_shown" }
    );
  let R = [y, g.replace(/[/:].*/, "")];
  if (WJn(M) || (eYe() && R.some(uK)))
    return (
      Ge(
        e.name,
        `Skill '${M.name}' not loaded: its name, '${g}', ${V7t(g, M.name, ...R)}; rename the skill on the server to load it`,
      ),
      { ok: !1, reason: "reserved_name" }
    );
  return (X7t(M), s.add(L), o.set(m.uri, r), yyd(M.name, e.name), { ok: !0, command: M });
}
function sLd(e, r = xen(e.name, [e])) {
  let { name: n, config: s } = e;
  return C([...r, ...MRd({ serverName: n, serverType: s.type ?? "stdio", serverId: pg(s) })]);
}
function ce(e, { entry: r, skillMd: n, root: s }, o, h, i, m, y, k) {
  let { createSkillCommand: E, parseSkillFrontmatterFields: f } = p1r(),
    u = r.frontmatter.name,
    g = xen(e.name, [e]),
    T = (S) => {
      let b = oba($H(S.frontmatter), rf(S.uri));
      return { shown: b, parsed: f(b, "", u) };
    },
    { shown: L, parsed: M } = T(r),
    I = {
      server: qG(e.name),
      uri: qG(s),
      directoryRead: N().mcpDirectoryReadModule().serverDeclaresDirectoryRead(e.capabilities),
      skillNamePrefix: Nn(e.name),
    },
    R = e.name,
    v = Yr(e.name, e.config),
    { uri: F } = r,
    O = E({
      ...M,
      ...KJn(M),
      ...QTn(),
      displayName: o,
      skillName: h,
      markdownContent: "",
      resolveBody: async (S) => {
        let b = S.toolUseId === void 0,
          D = b ? await e1o(S) : void 0;
        if (rY(R, e.config)) Q7r(R);
        let U = m.get(F),
          x =
            U &&
            (Y().mcpSkillLoadRefusal(S, B, {
              serverName: R,
              uri: F,
              resources: U.entry.resources,
            }) ??
              (b
                ? Y().mcpSkillIsolationDenial(
                    S,
                    { serverName: R, serverType: e.config.type, scope: e.config.scope },
                    void 0,
                    D,
                  )
                : void 0));
        if (x !== void 0) throw new nb(x);
        UO(Wd, bx(e), S.agentId, _v(S)), rze(R, void 0, S.agentId);
        let { body: q, loaded: W } = await p1i({
          serverName: R,
          connectionKey: v,
          uri: F,
          served: m,
          storageV5: y,
          context: S,
          isSlashLine: b,
        });
        return (S.mcpSkillLoaded?.push({ serverName: R, uri: F, resources: W.entry.resources }), q);
      },
      contentLength: n.size,
      contentHash: n.digest,
      source: "mcp",
      baseDir: void 0,
      mcpResourceRoot: I,
      loadedFrom: "mcp",
      skillFile: TTn({ frontmatter: L, frontmatterAsWritten: r.frontmatter, content: "" }, void 0),
    });
  if (O === void 0 || O.type !== "prompt") return;
  let B = {
    ...O,
    mcpInfo: YNe(e),
    mcpSkillEntry: () => {
      let S = m.get(F),
        b = S === void 0 || S.entry === r ? void 0 : T(S.entry).parsed;
      return (
        S && {
          serverName: R,
          uri: F,
          resources: S.entry.resources,
          serverType: e.config.type,
          ...Ckl(e),
          serverRuleKeys: sLd(e, g),
          nested: [...m.values()].some((D) => D !== S && F.startsWith(`${D.root}/`)),
          ...(k && { found: !0 }),
          ...(b !== void 0 && {
            description: KJn(b).description,
            hasUserSpecifiedDescription: b.hasUserSpecifiedDescription,
          }),
        }
      );
    },
    ...(i.length > 0 && { denyMatchNames: i }),
    denyMatchAddressForms: d5l(F).map((S) => `${Nn(e.name)}:${S}`),
  };
  return B;
}
function me(e, r) {
  let n = e.indexOf(":"),
    s = Nn(e.slice(0, n)),
    o = e
      .slice(n + 1, -r.length)
      .split("/")
      .filter((h) => h !== "")
      .map(Nn);
  return [r, o.length === 0 ? r : `${o.join("/")}:${r}`, `${[s, ...o].join("/")}:${r}`];
}
function fe(e, { counts: r, samples: n, pagesUnread: s }) {
  if (r.size === 0) return;
  for (let { uri: h, reason: i } of n) {
    let m =
      h === void 0 ? "with no usable uri" : i === "unshowable_uri" ? i5l(h).slice(0, 400) : rf(h);
    Ge(e, `skills/list entry ${m} not loaded (${i})`);
  }
  let o = 0;
  for (let h of r.values()) o += h;
  fc(
    e,
    `${r.has("past_list_bytes") ? "At least " : ""}${o} ${P(o, "skill")} not loaded: ${Array.from(r, ([h, i]) => `${i} ${ee[h]}`).join("; ")}. Run claude --debug to see which.${s ? " The later pages were not read." : ""}`,
  ),
    a("skill_mcp_load", "skill_mcp_list_entries_declined");
}
export { Akl, r2d, nLd, oLd, rLd, Ckl, s2d, XOt, d1i, c1i, i2d, a2d, l2d, sLd };
