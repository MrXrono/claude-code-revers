// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { Cl, Kr, Wnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { NO } from "/$bunfs/root/chunk-nmxv13n0.js";
import { B$n } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ne, mr, wU, ul, Pis } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t_ } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { w_, G3, pie } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { eL } from "/$bunfs/root/chunk-e3x2nac0.js";
import {
  Rpd,
  iye,
  jio,
  $4,
  ogd,
  ja,
  kD,
  ya,
  d7e,
  w7,
  MFe,
  NMn,
  _lt,
  qQ,
  kn,
  xvt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { win, rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { hfo, hM } from "/$bunfs/root/chunk-km97xqf9.js";
import { njt, zvd, ge, $rn, q7o, KNa, yb, Q7o, eXo } from "/$bunfs/root/chunk-xs6bnakv.js";
import { lXo, ve, Bue, Xdt } from "/$bunfs/root/chunk-b6qnje9k.js";
import { yDn, oW, zOa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { mH, H7, YL, Hri } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { S$e } from "/$bunfs/root/chunk-nkhw0hes.js";
import { KL, Ido } from "/$bunfs/root/chunk-tgngjq0q.js";
import { IGe, ZWr } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Nu } from "/$bunfs/root/chunk-1fvrae1a.js";
import { oKe, Z8o, e9o, FMa, Flo } from "/$bunfs/root/chunk-zym88kdd.js";
import { Nlo } from "/$bunfs/root/chunk-vc075rc8.js";
import { sH } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { g, n, Rn, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { NJt, kRn } from "/$bunfs/root/chunk-5s31y1r1.js";
import { pQn, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { tf, DEa } from "/$bunfs/root/chunk-kbbmkpst.js";
import { F6t, VOo, qOo, x4n, L_n, qIt, ux, XOo, JOo, vSn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { a6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { Wxe } from "/$bunfs/root/chunk-hftskd6q.js";
import { ARn } from "/$bunfs/root/chunk-js1t4nw2.js";
import { Itd } from "/$bunfs/root/chunk-drmxz6gj.js";
import { Ka } from "/$bunfs/root/chunk-qeqysmdn.js";
import { MZl } from "/$bunfs/root/chunk-9p3r48qb.js";
import { Nqr, Fqr, nrd } from "/$bunfs/root/chunk-6n4d71ge.js";
import { D5e, yWe, s7i, EYt } from "/$bunfs/root/chunk-fhrecv9m.js";
import { xyn } from "/$bunfs/root/chunk-rbqtf9w2.js";
import { k6t } from "/$bunfs/root/chunk-dvyws1qh.js";
import { egn } from "/$bunfs/root/chunk-qghkp858.js";
import { VDe } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _fn } from "/$bunfs/root/chunk-mm2m6q24.js";
import { wur } from "/$bunfs/root/chunk-qr3g2jt1.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { Qet, dCe } from "/$bunfs/root/chunk-0sbn30kn.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function Tlr(o) {
  let t = [];
  for (let l of o) {
    let a =
      typeof l.value === "string" ? l.value : Array.isArray(l.value) ? l.value.join(", ") : null;
    if (a === null || a === "" || a === "none") continue;
    t.push(l.label ? { label: l.label, value: a } : { value: a });
  }
  return t;
}
function U2t(o) {
  let t = o.map((l) => l.filter((a) => !a.antOnly));
  return (t.push(o.flatMap((l) => l.filter((a) => a.antOnly))), t);
}
var Lt = import.meta.require("/$bunfs/root/chunk-y4165d6k.js");
function EQa() {
  return [];
}
function TQa() {
  return Me.isSandboxingEnabled() && pQn(Me.getConfig()).length > 0
    ? [
        {
          label: "AWS secret key",
          value:
            "Signs requests in the sandbox and is never sent. Set injectHosts on its entry to send it to a host",
        },
      ]
    : [];
}
function AQa() {
  try {
    let o = NJt(),
      t = o && kRn(o);
    return t === void 0 ? [] : [{ label: "claude.ai Project", value: `${t.name} (${t.origin})` }];
  } catch (o) {
    return (i(H(o)), []);
  }
}
function CQa() {
  return [];
}
function RQa(o, t = null, l) {
  let a = o?.find((c) => c.name === "ide"),
    d = Ws("error", l)(Fe.cross),
    u = Boolean(t?.error) && a?.type === "connected";
  if (t && !u) {
    let c = NO(t.ideType),
      f = D5e(t.ideType) ? "plugin" : "extension";
    if (t.error)
      return [
        {
          label: "IDE",
          value: r(n, {
            children: [
              e(Ro, { children: d }),
              " Couldn't install the Claude Code",
              " ",
              f,
              " in ",
              c,
              ": ",
              t.error,
              `
`,
              "To install it yourself, see",
              " ",
              e(Rn, { url: EYt }),
            ],
          }),
        },
      ];
    if (t.installed)
      if (a && a.type === "connected")
        if (t.installedVersion !== a.serverInfo?.version)
          return [
            {
              label: "IDE",
              value: `Connected to ${c} ${f} version ${t.installedVersion} (server version: ${a.serverInfo?.version})`,
            },
          ];
        else
          return [{ label: "IDE", value: `Connected to ${c} ${f} version ${t.installedVersion}` }];
      else return [{ label: "IDE", value: `Installed ${c} ${f}` }];
  } else if (a) {
    let c = s7i(a) ?? "IDE";
    if (a.type === "connected") return [{ label: "IDE", value: `Connected to ${c} extension` }];
    else return [{ label: "IDE", value: `${d} Not connected to ${c}`, styled: !0 }];
  } else if (Cl() && yWe())
    return [
      {
        label: "IDE",
        value: `Not connected. To install the Claude Code extension yourself, see ${EYt}`,
        linkify: !0,
      },
    ];
  return [];
}
function xQa(o = [], t) {
  let l = o.filter((u) => u.name !== "ide" && !Wxe(u));
  if (!l.length) return [];
  let a = { connected: 0, cached: 0, pending: 0, needsAuth: 0, disabled: 0, failed: 0 };
  for (let u of l)
    switch (u.type) {
      case "connected":
        a.connected++;
        break;
      case "cached":
        a.cached++;
        break;
      case "pending":
        a.pending++;
        break;
      case "needs-auth":
        a.needsAuth++;
        break;
      case "disabled":
        a.disabled++;
        break;
      case "failed":
        a.failed++;
        break;
      default:
    }
  let d = [];
  if (a.connected) d.push(Ws("success", t)(`${a.connected} connected`));
  if (a.cached) d.push(Ws("inactive", t)(`${a.cached} cached`));
  if (a.needsAuth) d.push(Ws("warning", t)(`${a.needsAuth} need auth`));
  if (a.pending) d.push(Ws("inactive", t)(`${a.pending} pending`));
  if (a.disabled) d.push(Ws("inactive", t)(`${a.disabled} disabled`));
  if (a.failed) d.push(Ws("error", t)(`${a.failed} failed`));
  return [
    {
      label: "MCP servers",
      value: `${d.join(", ")} ${Ws("inactive", t)("\xB7 /mcp")}`,
      styled: !0,
    },
  ];
}
async function PQa(o, t, l) {
  if (sH()) return [];
  let a = await ux(o, !1, t, l),
    d = XOo(a),
    u = [],
    c = JOo(a);
  if (c)
    u.push(
      `Instruction files will impact performance: ${c.summary.fileCount} files, ${Nu(c.summary.totalChars)} chars in total > ${Nu(c.summary.totalLimitChars)}`,
    );
  let f = qIt();
  d.forEach((p) => {
    let v = jr(p.path);
    u.push(`Large ${v} will impact performance (${Nu(p.content.length)} chars > ${Nu(f)})`);
  });
  let h = x4n(L_n(o));
  for (let { path: p, why: v } of h.shown) {
    let m = VOo(v, jr(p));
    u.push(
      r(
        g,
        {
          flexDirection: "column",
          flexShrink: 1,
          children: [
            e(n, { children: m.lead }),
            r(g, {
              flexDirection: "row",
              children: [
                e(g, { flexShrink: 0, marginRight: 1, children: e(n, { children: m.mark }) }),
                e(n, { bold: !0, wrap: "truncate-start", children: m.path }),
              ],
            }),
          ],
        },
        p,
      ),
    );
  }
  if (h.more > 0) u.push(qOo(h));
  return u;
}
function E(o = "remote") {
  let t = q7o();
  if (!t) return null;
  return `Enterprise managed settings (${t.map((a) => (a === "remote" ? o : P(a))).join(" + ")}, merged)`;
}
function OQa() {
  let o = rs(),
    t = $rn(),
    d = [
      {
        label: "Setting sources",
        value: o
          .filter((p) => {
            if (p === "policySettings" && t.composes !== "none") return !0;
            let v = ge(p);
            return v !== null && Object.keys(v).length > 0;
          })
          .map((p) => {
            if (p === "policySettings") {
              if (t.composes !== "none") {
                let m = t.composes === "remoteSlot",
                  S = zvd()
                    ? `${m ? "remote " : ""}default settings payload`
                    : m
                      ? "remote helper"
                      : "helper",
                  b = t.mergedOver ? `${S} merged over ${P(t.mergedOver)}` : S;
                return (m ? E(b) : null) ?? `Enterprise managed settings (${b})`;
              }
              let v = yb();
              if (v === null) return null;
              return E() ?? _(v);
            }
            return win(p);
          })
          .filter((p) => p !== null),
      },
    ];
  if (dCe() !== void 0) d.push({ value: Qet });
  let u = Q7o();
  if (u.length > 0) d.push({ label: "Skipped sources", value: u.map(_) });
  if (tf()) {
    let p = [...DEa()];
    d.push({
      label: "Permission rules",
      value: [
        "Managed settings only (allowManagedPermissionRulesOnly)",
        ...(p.length > 0 ? [`allowed-tools ignored this session: ${p.join(", ")}`] : []),
      ],
    });
  }
  let c = oKe();
  if (c && FMa(c)) d.push({ label: "Managed settings (remote)", value: Flo(c) });
  {
    let p = e9o();
    if (p !== null) d.push({ label: "Managed settings (fetched)", value: p });
    let v = Z8o();
    if (v !== null) d.push({ label: "Managed settings (cached)", value: v });
    if (Object.keys(njt() ?? {}).length > 0)
      d.push({
        label: "Managed settings (MDM)",
        value:
          "could not read MDM, so Claude Code is using the MDM settings from its last good read. Newer changes apply once a read works; it retries on its own.",
      });
    let m = import.meta.require("/$bunfs/root/chunk-yr2vx7kk.js"),
      S = m.listReplacedMachineSettings(),
      b = m.describePersonsUnusedBedrockToken();
    if (b !== void 0) d.push({ label: "Your Bedrock API key", value: b });
    if (S.names.length > 0)
      d.push({
        label: "Replaced managed settings",
        value: `your organization's admin console settings replace these managed settings on this computer: ${S.names.join(", ")}`,
      });
  }
  let f = Nqr();
  if (nrd(f)) d.push({ label: "Organization policy", value: Fqr(f) });
  let h = MZl();
  if (h !== void 0) d.push({ label: "Client data", value: h });
  return d;
}
function IQa(o) {
  return [
    {
      label: "Auto mode server",
      value: !ARn(o) ? "Disabled" : Wnr() ? `Not reaching this session: ${vSn}` : "Enabled",
      linkify: !0,
    },
  ];
}
function MQa() {
  {
    let o = Itd(Ka());
    return o === void 0 ? [] : [{ label: t_, value: o }];
  }
  return [];
}
function P(o) {
  switch (o) {
    case "helper":
    case "remote":
    case "plist":
      return o;
    case "hklm":
      return "HKLM";
    case "file": {
      let { hasBase: t, hasDropIns: l } = KNa();
      if (t && l) return "file + drop-ins";
      return l ? "drop-ins" : "file";
    }
    case "parent":
      return "parent process";
    case "hkcu":
      return "HKCU";
  }
}
function _(o) {
  return `Enterprise managed settings (${P(o)})`;
}
async function DQa() {
  return (await k6t()).filter((t) => t.type !== "error").map((t) => t.message);
}
async function LQa(o) {
  let t = pie(),
    l = w_();
  if (!t && !l) return [];
  let a = [];
  if (l)
    return (
      a.push(
        `${l} \u2014 nothing will run unwrapped: new background sessions are refused unless a background service that validated an earlier value is still serving them (\`claude daemon status\` shows it)`,
      ),
      a
    );
  let d = Mp();
  if (
    (a.push(`Self-exec: \`${[d.cmd, ...d.prefixArgs].join(" ")}\` (CLAUDE_CODE_PROCESS_WRAPPER)`),
    !(await G3()))
  )
    a.push(
      `The launcher \`${d.cmd}\` can't run (deleted or not executable) \u2014 new background sessions won't start until it's restored; a background service that is already running keeps its sessions going (\`claude daemon status\`)`,
    );
  let u = await eL(1, o).catch(() => null);
  if (!u) return a;
  let [{ controlRequest: c }, { BACKGROUND_PROTOCOL_VERSION: f }] = await Promise.all([
      import("/$bunfs/root/chunk-bhy8pxvj.js"),
      import("/$bunfs/root/chunk-kgaz6k4a.js"),
    ]),
    h = await c({ proto: f, op: "nudge" }).catch(() => null),
    p = h?.ok && h.op === "nudge" ? (h.processWrapper ?? "") : (u.processWrapper ?? ""),
    v = ne(mr(ar(p)), 200);
  if (u.origin === "service")
    a.push(
      `The installed background service predates launcher support and runs outside \`${d.cmd}\`; its sessions are covered, the service process itself is not \u2014 a launcher-aware \`claude daemon install\` will close this`,
    );
  if (p !== t)
    a.push(
      `The running background service starts sessions with \`${v || "(no launcher)"}\`, but this session uses \`${t}\` \u2014 restart it (and your running claude sessions) so they match`,
    );
  return a;
}
async function HQa(o) {
  let t = await xyn({ storageV5: o }),
    l = [],
    { statusNotices: a, invalidEntries: d } = _fn(VDe().errors);
  if (d.length > 0) {
    let c = C(d.map((h) => h.file && ul(h.file))).join(", ");
    l.push(`Found invalid entries in: ${c}.`);
    let f = await egn(o);
    if (f === "settings_unknowable" || f === "settings_invalid_key_set")
      l.push(
        "Transcript cleanup is paused until the settings problems above are fixed (cleanupPeriodDays can't be read reliably).",
      );
  }
  for (let u of a) l.push(u.message);
  l.push(...(await wur()).map(ul));
  for (let [u, c] of eXo())
    l.push(`${u}
${c}`);
  if (
    (l.push(...ogd()),
    t.warnings.forEach((u) => {
      l.push(
        `${u.issue}
${u.fix}`
          .split(`
`)
          .map(ul)
          .join(`
`),
      );
    }),
    t.hasUpdatePermissions === !1)
  )
    l.push("No write permissions for auto-updates");
  return l;
}
function B2t(o) {
  if (!(ae() && o !== void 0)) return;
  return (async () => ({ refreshKnownDead: ya() && (await qQ(o)) }))().catch(() => ({
    refreshKnownDead: !1,
  }));
}
function Alr(o) {
  let t = xvt();
  if (!t) return [];
  let l = [],
    a = F6t();
  if (a) l.push({ label: "Login", value: "Expired \u2014 log in again" });
  else if (kD() === void 0 && (o !== void 0 && ae() ? o.refreshKnownDead : ya() && _lt())) {
    l.push({ label: "Login", value: "Expired \u2014 log in again" });
    let m = kn();
    if (m?.organizationName && !s.IS_DEMO)
      l.push({ label: "Organization", value: m.organizationName });
    if (m?.emailAddress && !s.IS_DEMO) l.push({ label: "Email", value: m.emailAddress });
    return l;
  }
  if (t.subscription) l.push({ label: "Login method", value: `${t.subscription} account` });
  let d = " \xB7 not in use",
    u = t.apiKeySource ?? "none",
    c = d7e(t.tokenSource ?? "none", u);
  if (t.tokenSource && !a)
    l.push({
      label: "Auth token",
      value: c.tokenSource === t.tokenSource ? t.tokenSource : `${t.tokenSource}${d}`,
    });
  if (t.apiKeySource)
    l.push({
      label: "API key",
      value:
        a?.kind === "login_key"
          ? `saved Claude Console API key (${t.apiKeySource})`
          : c.apiKey
            ? t.apiKeySource
            : `${t.apiKeySource}${d}`,
    });
  if (MFe())
    l.push({
      label: "Unused API key",
      value: r(n, {
        children: [
          "ANTHROPIC_API_KEY",
          e(n, { dimColor: !0, children: " \xB7 claude -p uses it \xB7 /config to use" }),
        ],
      }),
    });
  let f = NMn();
  if (f && w7())
    l.push({
      label: "apiKeyHelper",
      value: s.IS_DEMO ? "Failing" : `Failing \u2014 last run ${wU(f, Pis)}`,
    });
  let h = ja(),
    p = h && d7e("profile", u).tokenSource === "profile";
  if (h) l.push({ label: "Profile", value: `${Ido()}${p ? "" : d}` });
  let v = kD();
  if (v !== void 0) l.push({ label: "Profile", value: Rpd(v) });
  if (p) {
    let m = KL();
    if (!s.IS_DEMO) {
      if (m?.organizationName || m?.organizationUuid)
        l.push({
          label: "Organization",
          value: [m.organizationName, m.organizationUuid].filter(Boolean).join(" \xB7 "),
        });
      if (m?.accountEmail) l.push({ label: "Email", value: m.accountEmail });
    }
  }
  if (a) return l;
  if (t.organization && !s.IS_DEMO) l.push({ label: "Organization", value: t.organization });
  if (t.email && !s.IS_DEMO) l.push({ label: "Email", value: t.email });
  return l;
}
function y(o) {
  let t;
  try {
    t = new URL(o);
  } catch {
    t = void 0;
  }
  if (t?.host) {
    if (!t.username && !t.password) return o;
    let l = new URL(t.href);
    return ((l.username = "***"), (l.password = ""), l.href);
  }
  return Hri(o);
}
function Clr() {
  let o = ve(),
    t = [],
    l = S$e();
  if (l !== void 0)
    t.push({
      label: "Allowed providers",
      value:
        l.length === 0
          ? "none (managed allowedProviders is empty)"
          : `${l.map(lXo).join(", ")} (managed allowedProviders)`,
    });
  if (o !== "firstParty") {
    let u = Xdt(o);
    if (a6o()) u = `${u} (chosen by your organization)`;
    t.push({ label: "API provider", value: u });
  }
  if (o === "firstParty") {
    let u = s.ANTHROPIC_BASE_URL;
    if (u) t.push({ label: "Anthropic base URL", value: y(u) });
    {
      let c = import.meta.require("/$bunfs/root/chunk-t9pqj9gr.js"),
        f = c.activeHybridHelper("firstParty");
      if (f !== void 0 && "gatewaySignIn" in f) {
        let h = import.meta.require("/$bunfs/root/chunk-qdfgnf15.js");
        t.push({ label: "Gateway sign-in", value: h.describeHybridGatewayAuth(f, Date.now()) });
      }
      if (f !== void 0 && "identityProviderSignIn" in f) {
        let h = import.meta.require("/$bunfs/root/chunk-7fhay1w4.js"),
          p = h.describeGatewayIdpSignIn(c.gatewayIdpConnectionOf(f), Date.now());
        if (p !== void 0) t.push({ label: "Gateway sign-in", value: p });
      }
    }
  } else if (o === "bedrock") {
    let u = s.ANTHROPIC_BEDROCK_BASE_URL;
    if (u) t.push({ label: "Bedrock base URL", value: y(u) });
    t.push({ label: "AWS region", value: O() });
    let c = s.ANTHROPIC_BEDROCK_SERVICE_TIER;
    if (c) t.push({ label: "Bedrock service tier", value: c });
    if (s.CLAUDE_CODE_SKIP_BEDROCK_AUTH) t.push({ value: "AWS auth skipped" });
  } else if (o === "vertex") {
    let u = s.ANTHROPIC_VERTEX_BASE_URL;
    if (u) t.push({ label: "Vertex base URL", value: y(u) });
    let c = s.ANTHROPIC_VERTEX_PROJECT_ID;
    if (c) t.push({ label: "GCP project", value: c });
    if ((t.push({ label: "Default region", value: B$n() }), s.CLAUDE_CODE_SKIP_VERTEX_AUTH))
      t.push({ value: "GCP auth skipped" });
  } else if (o === "foundry") {
    let u = s.ANTHROPIC_FOUNDRY_BASE_URL;
    if (u) t.push({ label: "Microsoft Foundry base URL", value: y(u) });
    let c = s.ANTHROPIC_FOUNDRY_RESOURCE;
    if (c) t.push({ label: "Microsoft Foundry resource", value: c });
    if (s.CLAUDE_CODE_SKIP_FOUNDRY_AUTH) t.push({ value: "Microsoft Foundry auth skipped" });
  } else if (o === "anthropicAws") {
    let u = s.ANTHROPIC_AWS_BASE_URL;
    if (u) t.push({ label: "Claude Platform on AWS base URL", value: y(u) });
    let c = s.ANTHROPIC_AWS_WORKSPACE_ID;
    if (c) t.push({ label: "Workspace ID", value: c });
    if ((t.push({ label: "AWS region", value: yDn() }), s.CLAUDE_CODE_SKIP_ANTHROPIC_AWS_AUTH))
      t.push({ value: "Claude Platform on AWS auth skipped" });
  } else if (o === "anthropicGoogleCloud") {
    let u = s.ANTHROPIC_GOOGLE_CLOUD_BASE_URL;
    if (u) t.push({ label: "Claude Platform on Google Cloud base URL", value: y(u) });
    let c = s.ANTHROPIC_GOOGLE_CLOUD_WORKSPACE_ID;
    if (c) t.push({ label: "Workspace ID", value: c });
    let f = s.ANTHROPIC_GOOGLE_CLOUD_PROJECT || s.GOOGLE_CLOUD_PROJECT;
    if (f) t.push({ label: "GCP project", value: f });
    if (
      (t.push({ label: "GCP location", value: s.ANTHROPIC_GOOGLE_CLOUD_LOCATION || "global" }),
      s.CLAUDE_CODE_SKIP_ANTHROPIC_GOOGLE_CLOUD_AUTH)
    )
      t.push({ value: "Claude Platform on Google Cloud auth skipped" });
  } else if (o === "gateway") {
    let u = Kr();
    if (u) {
      if ((t.push({ label: "Gateway URL", value: y(u.url) }), u.email && !s.IS_DEMO))
        t.push({ label: "Gateway account", value: u.email });
    }
    if (Nlo() !== void 0)
      t.push({
        label: "Organization sign-in",
        value: `Saved, but not used while this computer is signed in to the gateway above. Claude Code uses that gateway and its settings. To use your organization's settings, run \`claude auth logout\` at your shell prompt. This command signs out of all accounts. Then run ${hM()}.`,
      });
  }
  if (o === "mantle" || Bue() === "mantle") {
    let u = s.ANTHROPIC_BEDROCK_MANTLE_BASE_URL;
    if (u) t.push({ label: "Amazon Bedrock (Mantle) base URL", value: y(u) });
    if (o === "mantle") t.push({ label: "AWS region", value: O() });
    if (s.CLAUDE_CODE_SKIP_MANTLE_AUTH) t.push({ value: "Amazon Bedrock (Mantle) auth skipped" });
  }
  {
    let u = hfo();
    if (u !== null) {
      let c = import.meta.require("/$bunfs/root/chunk-d0aj4yqh.js");
      t.push({ label: "Telemetry", value: c.describeHybridCollector(u) });
    }
  }
  let a = H7();
  if (a)
    t.push({
      label: "Proxy",
      value: YL(a)
        ? y(a)
        : `${y(a).replace(/\p{Cc}/gu, "")} (ignored \u2014 not a usable proxy URL; fix or unset the proxy env var)`,
    });
  let d = mH();
  if (s.NODE_EXTRA_CA_CERTS)
    t.push({ label: "Additional CA cert(s)", value: s.NODE_EXTRA_CA_CERTS });
  if (d) {
    if (d.cert && s.CLAUDE_CODE_CLIENT_CERT)
      t.push({ label: "mTLS client cert", value: s.CLAUDE_CODE_CLIENT_CERT });
    if (d.key && s.CLAUDE_CODE_CLIENT_KEY)
      t.push({ label: "mTLS client key", value: s.CLAUDE_CODE_CLIENT_KEY });
  }
  return t;
}
function O() {
  let { region: o, source: t } = zOa();
  switch (t) {
    case "env":
      return o;
    case "shared-config":
      return `${o} (from AWS config)`;
    case "env-invalid":
    case "default":
      return (
        oW(),
        t === "env-invalid"
          ? `${o} (default \u2014 region env var invalid, ignored; fix or unset AWS_REGION / AWS_DEFAULT_REGION)`
          : `${o} (default \u2014 set AWS_REGION or add a region to your AWS config)`
      );
  }
}
function NQa(o) {
  let t = jio(o),
    l = iye(o) === "opus" ? ", up to 200k tokens" : "",
    a = $4(o) + (t && t.clamp !== "resting" ? ` \xB7 ${$4(t.model)} in plan mode${l}` : ""),
    d = IGe();
  if (d !== void 0) return `${a} (${ZWr($4(d.previousModel))})`;
  return a;
}
export {
  Tlr,
  U2t,
  EQa,
  TQa,
  AQa,
  CQa,
  RQa,
  xQa,
  PQa,
  OQa,
  IQa,
  MQa,
  DQa,
  LQa,
  HQa,
  B2t,
  Alr,
  Clr,
  NQa,
};
