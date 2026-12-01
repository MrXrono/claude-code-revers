// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lCt } from "/$bunfs/root/chunk-16659z4r.js";
import { S, MS, _e, cue } from "/$bunfs/root/chunk-jcvt2azr.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { XGa, JGa, QGa } from "/$bunfs/root/chunk-dbp7h2th.js";
import { kRd, pF, RAt, DWt, RRd, LWt, iFn, PRd } from "/$bunfs/root/chunk-m9h4vw38.js";
import { xd } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Vf } from "/$bunfs/root/chunk-pxm1nak9.js";
import { hg } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { E7s } from "/$bunfs/root/chunk-zhskec17.js";
import { iH, o6o, r6o } from "/$bunfs/root/chunk-jt0q412w.js";
import { ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Coe, $Z, Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function Hj(e) {
  return typeof e === "string" && e.startsWith("mcprs") ? `mcpsrv${e.slice(5)}` : e;
}
function pg(e) {
  return e.type === "claudeai-proxy" && e.scope === "claudeai" && e.id ? Hj(e.id) : void 0;
}
function Ren(e) {
  return e?.type === "claudeai-proxy" || e?.type === "sdk";
}
var u = {
  pluginMintedName(e) {
    return hg.minted(e);
  },
  grantsEnforced() {
    return RAt();
  },
  legacyGrantHeld(e) {
    return LWt(e);
  },
  legacyGrantHeldByAnother(e) {
    return iFn(e);
  },
  nameSpellsAnotherServersKey(e) {
    return DWt(e);
  },
};
function Nze(e, r, n = u) {
  return Nn(e).startsWith($Z) && r.scope !== "claudeai" && !h4o(e, r, n);
}
function Mge(e, r = u) {
  return (
    e.mcpInfo !== void 0 &&
    e.mcpInfo.isAuthStub !== !0 &&
    (e.mcpInfo.toolNameShared === !0 ||
      (r.grantsEnforced() &&
        ((e.mcpInfo.legacyGrantRefused === !0 && !r.legacyGrantHeld(e.mcpInfo)) ||
          r.legacyGrantHeldByAnother(e.mcpInfo) ||
          r.nameSpellsAnotherServersKey(e.mcpInfo)) &&
        (e.mcpInfo.source === "plugin" || !h4o(e.mcpInfo.serverName, e.mcpInfo, r))) ||
      Nze(e.mcpInfo.serverName, e.mcpInfo, r))
  );
}
function Sdd(e) {
  if (e.mcpInfo !== void 0 && Nze(e.mcpInfo.serverName, e.mcpInfo)) return XGa;
  return e.mcpInfo?.toolNameShared === !0 ? JGa : QGa;
}
function h4o(e, r, n = u) {
  return r.scope === "dynamic" && !nd(r) && !n.pluginMintedName(e);
}
import { isIPv6 as h } from "net";
function v7s(e) {
  return /^[A-Za-z0-9_-]+$/.test(e) && !e.includes("__") && !e.startsWith("_") && !e.endsWith("_");
}
function tro(e, r) {
  let n = e.args ?? [];
  return e.command === r.command &&
    n.length === (r.args?.length ?? 0) &&
    n.every((c, s) => c === r.args?.[s])
    ? void 0
    : { command: e.command, args: n };
}
var O = 54,
  E = 253,
  A = 21,
  R = 32,
  C = new Set([
    "001d7d58914b066125876ce23d2d6d112d8289118e9a57f569a430c38d8faa3c",
    "058c32f177ce90792b36d516790f6443d632f83c6119d72ef32b1a815be6ee87",
    "08c07051187ca5d47aa75782fc2060a206e136d85cb398778a9f54e3db2caa47",
    "0c3f27c51e8b8915edf0f99b20a24644f301d475247d6f6f08374b46bdd81b7c",
    "0ebe1e8065774e27792b7880d5caf63a366a8f4c135e5a42e15ba58769ae20f9",
    "0ff9d8927e9828d185f11126acb1b8da2e92a15012de9ed113b3d1a04a73f407",
    "10be6beef496b89dae799c37bd04e5eba2a6264a0a4d605f5661b50d7dc4d1ea",
    "132d17d1cd7966dd9d7519bf995a5f2af9e76abd489eb1cdde6cd6066cce4cb5",
    "1360816558a23fd518959284a182f4d9e1cb362f47e472cff3b455babcba3144",
    "1e5fb8ca7bc55583e22e442dbd431ba55b70a579c5d1e7429ec9c91d4d9cf008",
    "1f100a7fa106825b9587fc9102815e07bc345e84c6ef109b39ce776af439ce7f",
    "21a3230e03772a58aff1b3709a9e232850916337e1fba95c434076b6668c6e08",
    "243689f0a34348668a106d9b4c366eba9a279d3a38c831e34ca67a53430f35f8",
    "2824b7bb47f3e5ae3e0e90c4ea28182e5c0060e6497a4f7020a913a14d8c18cd",
    "2c1ce718525496974dc28bd457a3de87820bfd74fd5a499cac0db7aa6b33d9b8",
    "36c717254b394a2fd1d02f706960152d8d1ae2e7155a152037e730721dd3dbac",
    "380e87dd0048d82132f3259960c821b86a101e84da8ef94fa20cf8ceb4f905dd",
    "38c5db643cca7001e885f94c1c72bce5ffd5ca3e6c00f36b9381a1ff1c677515",
    "3d8c0d8ccdf38a6d9103dbda04b18dade7588e32db531e85b051a2bc07c55fe6",
    "4b75867727276e96a05d681ede545d314c7c7106b3fa9fbd5643c2dc1662cb94",
    "585b9501131729a7b00bd745e8fe7ab9687ffdaaf91e4c6408d94b7fc15e8f2b",
    "5c64a05e1995976045ec40d500cc0e173639525b7aac994a8cf2e5b152966c58",
    "66b8245886077eaaa79f378369261e020fb19d2c6ae53f94dfd8dfbc0282d029",
    "750bd39768d2b52a276a0f16e37e8d89cc51808ed2aee34292a613728c215aec",
    "7b1694f99542e733abaa2b776ab1261a98fc697118538d53d3b0242ffed329d3",
    "7deb7a951ec3b81573a7bf1e375e584b444c1bdf4cf5fc820708c663ba57b292",
    "82142dc93de09756fc53b25be1e0cedbcc71bb8418ee720d9d8a0ca8fc74b71a",
    "836e98bf162bd453eb76c3115a7bfc6649b5d8e0b09c61288aee7a7214dcabe3",
    "8f68ef8293d7c78db41cb358a2a5f3e54eada3985950d78ec79640d804cf9c26",
    "a6ebfa4f158ef450cef3c6738c4107a87e4300cfa8900ffe801de9cca91dfe0c",
    "ac4db1553b96800b17a9badb490cd250e8957f1516b0755985f92b98e6e77fb5",
    "b1f3f7220f5aa8683d21539155e87e170952dbed4ecc5c6637979100cc791b5d",
    "b4126249adb972b50222897e622fa7980e4ac2cb717c1891a2e250798331aff7",
    "b6ed110d3683e593243d76a62dc45f6a7374ebf59d23aec3fc5361fb34bad9dd",
    "c064fbca9d9de8dd9bb0624984403b28d0da807a69365d4f7fb09123ecb0c405",
    "d4c3e8a11256ab82a4fc72560eb4a2b0e87bad820c290dd9b03616de240aa6db",
    "d780682093f3c46cce9817cf19a8ae72d8e863af8e11d2e3c2017af411b17893",
    "dd7f1bcb57a00ea6327356b1bf0751320daae910c9d3309d22e83924ddb67cc4",
    "df471311a60874f28a0b62b44b471480efda48bcc55af7659834f0af40f32f71",
    "e32dc9b0503a1d4982d028acd3a7fd5c4d30f044e7e336f78632d572b40d5328",
    "e537c3eb39f7a75157dfb1d52e0fc930bbf1af9a0040456e74b2ee7b62136d2c",
    "ea307c363088a80405d68d46e1b4117c1a982dbe35eaab9fcf1d51577e2b8181",
    "fb099cb999784a21b51ca9a017b44877826f93f380021e05e6fee571d3861edb",
    "fe2914f62e20325b719ba405e6a8f299f46ce8f1ad11b6f03681ceda5a935454",
  ]),
  v = new Set([
    "0e4a7f621b2756c6d34c5f409d886ec7622482db96cbcfae01e14b142ce12b1d",
    "0f4dd7885db7d0bf0b1e86b5dd22c2d4f9937994c66e30f3cf0fd7468033f7d4",
    "12ca17b49af2289436f303e0166030a21e525d266e209267433801a8fd4071a0",
    "28cac3b96a52871fc67bc5f353858d4f945316d964778d026fafd408e9840cf5",
    "49960de5880e8c687434170f6476605b8fe4aeb9a28632c7995cf3ba831d9763",
    "d470ff28ce01e69add79d828d4085e3ec719a6536712b5d60afcf1a10976e451",
    "eff8e7ca506627fe15dda5e0e512fcaad70b6d520f37cc76597fdb4f2d83a1a3",
  ]),
  I = /^([A-Za-z0-9._-]+)(?::[0-9]*)?$/,
  L = /^\[([0-9A-Fa-f:.]+)\](?::[0-9]*)?$/,
  P = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/,
  N = /^(?:[0-9]+|0x[0-9a-f]*)$/,
  M = /^(?:0x)?[0-9a-f_]+$/,
  T = "org-connector-";
function w(e) {
  let r = x(e.replace(/[\t\r\n]/g, "")),
    n = r.indexOf("://"),
    c = r.slice(0, n).toLowerCase();
  if (n < 0 || (c !== "http" && c !== "https")) return;
  let [s = ""] = r.slice(n + 3).split(/[/?#]/, 1);
  if (s.includes("\\")) return;
  let o = s.slice(s.lastIndexOf("@") + 1),
    f = I.exec(o) ?? L.exec(o);
  if (!f?.[1] || (o.startsWith("[") && !h(f[1]))) return;
  let l = f[1].toLowerCase().replace(/\.$/, "");
  return l === "" || v.has(Qe(l)) ? void 0 : { scheme: c, host: l };
}
function x(e) {
  let r = 0,
    n = e.length;
  while (r < n && e.charCodeAt(r) <= 32) r++;
  while (n > r && e.charCodeAt(n - 1) <= 32) n--;
  return e.slice(r, n);
}
function H(e) {
  for (let r = 1; r <= e.length; r++) if (C.has(Qe(e.slice(0, r)))) return !0;
  return !1;
}
function k(e, r) {
  let n = r.split("."),
    c = n.at(-1) ?? "";
  if (
    e !== "https" ||
    r.length > E ||
    n.length < 2 ||
    c.includes("-") ||
    n.some((o) => o.startsWith("sk-ant-")) ||
    N.test(c) ||
    !n.every((o) => P.test(o))
  )
    return;
  let s = n.join("_");
  return H(s) || D(s) ? void 0 : s;
}
function D(e) {
  let r = e.replaceAll("-", "");
  return (r.length === 32 || r.length === 23) && M.test(r);
}
function G(e) {
  return `${e}-`.replace(/[_-]+/g, "-").startsWith(T);
}
function b(e) {
  let r = w(e);
  if (r === void 0) return;
  let { scheme: n, host: c } = r,
    s = `${n}://${c.includes(":") ? `[${c}]` : c}`,
    o = Qe(s).slice(0, R),
    f = k(n, c),
    l = `h-${o}`,
    m = f === void 0 ? l : f.length > O ? `${f.slice(0, A).replace(/^[_-]+|[_-]+$/g, "")}-${o}` : f,
    y = G(m) ? l : m;
  return v7s(y) ? y : void 0;
}
var U = "tengu_marlin_thicket",
  yEa = "bot_protected_tengu_dapper_blum",
  W = "ide",
  Y = new Ue(() => ({ read: !1 }));
function _(e, r) {
  return e && Object.hasOwn(e, r) ? e[r] : void 0;
}
async function B(e, r, n = !1) {
  let c;
  if (
    !(await MS(
      (o) => (
        (c = n ? r : (_(o.mcpLegacyKeyOwners, e) ?? r)),
        { ...o, mcpLegacyKeyOwners: { ...o.mcpLegacyKeyOwners, [e]: c } }
      ),
    ))
  ) {
    a("mcp_standard_key", "owner_not_saved");
    return;
  }
  return c;
}
function a7() {
  let e = Y.of(F());
  if (!e.read) {
    if (((e.read = !0), S(U, !1)))
      kRd({
        enforcesGrants: S(yEa, !1) === !0,
        read: (r) => (K() ? void 0 : _(_e().mcpLegacyKeyOwners, r)),
        claim: K() ? async (r, n) => n : B,
      });
  }
  return pF();
}
function nro(e) {
  try {
    return Vf(e) || new URL(e).host === new URL(mn().MCP_PROXY_URL).host;
  } catch {
    return !0;
  }
}
function g(e) {
  let r = nro(e) ? void 0 : b(e);
  return r === void 0 ? void 0 : { key: r, pinned: !1 };
}
function j(e) {
  if (
    (e.type !== "http" && e.type !== "sse" && e.type !== "claudeai-proxy") ||
    !URL.canParse(e.url) ||
    nro(e.url)
  )
    return;
  let r = b(new URL(e.url).origin);
  return r === b(e.url) ? void 0 : r;
}
var p = 128;
function oro(e) {
  if (e.type === "sdk" && iH(e)) {
    let r = e.connectorId;
    if (r !== void 0) {
      let n = Nn(r);
      if (n.length <= p && !n.includes("__")) return n;
      t(
        `MCP server "${e.name}": deny and ask rules written with its connectorId will not apply to it, because the id is longer than ${p} characters or holds "__" once characters other than letters, digits and "-" are read as "_"`,
        { level: "warn" },
      ),
        a("mcp_connector_other_key", n.length > p ? "id_too_long" : "id_holds_separator");
      return;
    }
  }
  return a7() ? j(e) : void 0;
}
function X(e) {
  try {
    let r = e.capabilities?.experimental?.[o6o];
    return (
      e.config.type === "sdk" &&
      iH(e.config) &&
      !K() &&
      lCt() &&
      typeof r === "object" &&
      r !== null &&
      "serverId" in r &&
      r.serverId === e.name &&
      r6o(e) === e.name
    );
  } catch {
    return !1;
  }
}
function g4o(e) {
  let r = e.serverInfo?.name;
  if (!r || !X(e)) return;
  let n = Nn(`${Coe}${r}`);
  if (n.startsWith($Z) && n.length <= p) return n;
  t(
    `MCP server "${e.name}": deny and ask rules written with its claude.ai name will not apply to it, because "claude_ai_" and the name are together longer than ${p} characters, or the name has no letter, digit or "-"`,
    { level: "warn" },
  ),
    a("mcp_connector_other_key", n.length > p ? "name_too_long" : "name_gives_no_key");
  return;
}
function xen(e, r) {
  return r
    .filter((n) => n.name === e)
    .flatMap((n) => [
      a7() ? A$t(n.name, n.config, xd(n.config))?.key : void 0,
      oro(n.config),
      E7s() ? g4o(n) : void 0,
    ])
    .filter((n) => n !== void 0);
}
function _Ea(e) {
  let r = e.mcpInfo;
  return (
    r?.legacyGrantRebindable === !0 &&
    LOn(r.serverName, r) &&
    !Nze(r.serverName, r) &&
    !DWt(r) &&
    !LWt(r)
  );
}
function wdd(e, r, n) {
  let { mcpInfo: c } = e;
  if (c === void 0 || !_Ea(e)) return;
  let s = (o) => o.toolName === ba(e) && o.ruleContent === void 0;
  for (let o of r)
    if (o.type === "addRules" && o.behavior === "allow" && o.rules.some(s)) {
      RRd(c)
        .then((f) => {
          if (f) n({ ...o, rules: o.rules.filter(s) });
          else
            t(
              `MCP server "${c.serverName}": could not make it the owner of its name, so "don't ask again" was not kept. You will be asked again.`,
            );
        })
        .catch(i);
      return;
    }
}
function bdd(e) {
  try {
    if (a7())
      PRd(
        Object.entries(e).map(([r, n]) => ({
          server: { serverName: r, serverType: n.type ?? "stdio", serverId: pg(n) },
          standardKey: A$t(r, n, xd(n)),
          denyKey: oro(n),
          mayRecordOwner: LOn(r, n),
        })),
      );
  } catch (r) {
    t(`Could not register configured MCP servers; will retry when their tools load: ${d(r)}`, {
      level: "warn",
    });
  }
}
function LOn(e, r) {
  return (
    r.scope !== "project" &&
    r.scope !== "agent" &&
    r.source !== "plugin" &&
    !nd(r) &&
    (r.scope !== "dynamic" || h4o(e, r))
  );
}
function A$t(e, r, n) {
  if (n || cue(e)) return { key: Nn(e), pinned: !0 };
  switch (r.type) {
    case "sse-ide":
    case "ws-ide":
      return { key: W, pinned: !0 };
    case "http":
    case "sse":
      return g(r.url);
    case "claudeai-proxy":
      return pg(r) === void 0 ? void 0 : g(r.url);
    case "stdio":
    case void 0:
      return { key: Nn(e), pinned: !1 };
    default:
      return;
  }
}
export {
  Hj,
  pg,
  Ren,
  Nze,
  Mge,
  Sdd,
  h4o,
  v7s,
  tro,
  yEa,
  a7,
  nro,
  oro,
  g4o,
  xen,
  _Ea,
  wdd,
  bdd,
  LOn,
  A$t,
};
