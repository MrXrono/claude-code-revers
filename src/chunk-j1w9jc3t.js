// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ci, k1, AT } from "/$bunfs/root/chunk-j1694q4f.js";
import { Co, SU, ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { V_, Uie, Zt, su } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s, h0 } from "/$bunfs/root/chunk-0y35wvft.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { win, Yt, Uu } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Xo, vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { Lc, CVe, Ros, Pfo } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { sO } from "/$bunfs/root/chunk-we8hdwty.js";
import { jx } from "/$bunfs/root/chunk-1qref4py.js";
import { Yw, qie } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import {
  nme,
  u5t,
  kxr,
  qF,
  YF,
  Hwe,
  B8,
  hc,
  sb,
  Kwn,
  j2,
  hWe,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Zde, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { LN } from "/$bunfs/root/chunk-13kvryr4.js";
import { k$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { XM } from "/$bunfs/root/chunk-axthnxg7.js";
import { v_t } from "/$bunfs/root/chunk-cnwv1q22.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gl } from "/$bunfs/root/chunk-mn7esqyv.js";
import { hi } from "/$bunfs/root/chunk-e02svrb3.js";
import { g, n, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { Ilr } from "/$bunfs/root/chunk-dbf263wc.js";
import { Uee } from "/$bunfs/root/chunk-3xc4ye4p.js";
import { Eht } from "/$bunfs/root/chunk-bh5pyv8f.js";
import { Dr } from "/$bunfs/root/chunk-cfbf51xx.js";
import { Wft } from "/$bunfs/root/chunk-pz8y3c77.js";
import { G2t } from "/$bunfs/root/chunk-2kb65dra.js";
import { J_s, Q_s } from "/$bunfs/root/chunk-w5btby45.js";
import {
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
} from "/$bunfs/root/chunk-9we0c821.js";
import { VAe } from "/$bunfs/root/chunk-swgybkkn.js";
import { Wa } from "/$bunfs/root/chunk-804xf8p6.js";
import { Ea, wh } from "/$bunfs/root/chunk-3jjndvwz.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { j2t } from "/$bunfs/root/chunk-y6czfg7v.js";
import { Nw } from "/$bunfs/root/chunk-5ak3brc8.js";
import { sG } from "/$bunfs/root/chunk-xe37p8r6.js";
import { Fs } from "/$bunfs/root/chunk-nyxc7e5v.js";
import { $y } from "/$bunfs/root/chunk-3kgkzb0v.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fLi } from "/$bunfs/root/chunk-yfpxzqct.js";
import { Li, bs, D, oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { lod } from "/$bunfs/root/chunk-xpr6x0vd.js";
import { rfd } from "/$bunfs/root/chunk-pf5z4qa4.js";
import { Iwd, SLn, N9o, F9o } from "/$bunfs/root/chunk-8y769kdp.js";
import { Qye, Oes } from "/$bunfs/root/chunk-wh1zmpmx.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var Fe = {
  updaterOff:
    'the auto-updater is off, so plugins update only with FORCE_AUTOUPDATE_PLUGINS=1 and "autoUpdate": true',
  managedSettings: '"autoUpdate": false in managed settings',
  thisComputer: "turned off on this computer",
  default: 'no "autoUpdate": true in managed settings',
};
async function abi(i) {
  let t = Zde();
  if (t?.extraKnownMarketplaces === void 0) return [];
  let a = await hc(i),
    d = YF(),
    l = Uie();
  return Object.entries(a).flatMap(([m, u]) => {
    let o = B8(t, m);
    if (o === void 0 || !Kwn(m, u.source) || !Ah(u.source) || sb(u.installLocation) !== void 0)
      return [];
    let c = Hwe(m, d);
    if (!l && CVe(m, u, c)) return [];
    let p = l
      ? "updaterOff"
      : o.autoUpdate === !1
        ? "managedSettings"
        : c === void 0 && u.autoUpdate === !1
          ? "thisComputer"
          : "default";
    return [{ name: m, offBy: p }];
  });
}
function se(i) {
  if (i === void 0 || i.length === 0) return [];
  return [
    {
      label: "Marketplace auto-update",
      value: Object.entries(Fe).flatMap(([a, d]) => {
        let l = i.filter((u) => u.offBy === a).map(({ name: u }) => Xt(u, 200));
        if (l.length === 0) return [];
        return [
          `off for ${l.length <= 5 ? new Intl.ListFormat("en", { type: "conjunction" }).format(l) : `${l.slice(0, 5).join(", ")} ${qie(l.length - 5)}`} (${d})`,
        ];
      }),
    },
  ];
}
var ae = 10,
  Ge = 300,
  He = /^[A-Z]\w*\([^|()[? :/]+[ :/][^|()[?]*\)$/;
async function re(i) {
  let t = jx(),
    [a, d, l] = await Promise.all([nme("agents", t, i), nme("output-styles", t, i), hWe(t, i)]),
    u = [
      ["Sandbox not running", Me.getSandboxUnavailableReason()],
      ...Uu.filter(Yt).flatMap((o) => Ve({ ...ge(o) }).map((c) => [win(o), c])),
      ...a
        .filter((o) => o.frontmatter.name)
        .map((o) => [`${jr(o.filePath)} not loaded`, kxr(o.frontmatter)]),
      ...[...a, ...d].map((o) => [`${jr(o.filePath)} frontmatter`, o.asWrittenProblem]),
      ...l.map((o) => [
        `/${o.name} frontmatter`,
        o.type === "prompt" ? o.skillFile?.frontmatterProblem : void 0,
      ]),
      ...XM.warnings.map((o) => [
        "Keybindings",
        [o.message, o.suggestion].filter(Boolean).join(" \xB7 "),
      ]),
    ]
      .filter(([, o]) => o)
      .map((o) => SU(ul(o.join(": ")), Ge));
  return [...u.slice(0, ae), Yw(u.length - ae, "problem")].filter(Boolean);
}
function Ve(i) {
  let t = Object.keys(Ros().shape),
    a = { permissions: t, hooks: Lc };
  return [
    ...Object.keys({ ...i.permissions })
      .filter((d) => /^[a-z]/i.test(d) && !t.includes(d))
      .map((d) => `permissions.${d} isn't a permissions setting, so it's ignored`),
    ...Object.entries(a).flatMap(([d, l]) =>
      l.filter((m) => m in i && !Pfo(m)).map((m) => `${m} is ignored outside ${d}`),
    ),
    ...[...u5t].flatMap((d) =>
      (i.hooks?.[d] ?? []).flatMap(({ matcher: l = "" }) =>
        Ye(d, l).map((m) => `${d} hook matcher ${m}`),
      ),
    ),
  ];
}
function Ye(i, t) {
  if (typeof lod(i, t) === "string")
    return t
      .split(/[|,]/)
      .map((a) => a.trim())
      .filter((a) => /^mcp__(?!.*__)./.test(a))
      .map((a) => `${a} matches no tool \xB7 use ${a}__.* (in a list, join names with |)`);
  try {
    return (new RegExp(t), He.test(t) ? [`${t} matches no tool \xB7 put the rule in "if"`] : []);
  } catch {
    return [`${t} isn't a valid regular expression`];
  }
}
function lbi(i, t, a) {
  if (ve() !== "firstParty" || !V_() || !v_t()) return;
  let d = VAe.of(i);
  return { current: () => d.peek(t, a), settled: d.read(t, a) };
}
function le(i) {
  switch (i) {
    case "connected":
      return [{ label: "Cloud sessions", value: "GitHub connected" }];
    case "not_connected":
      return [{ label: "Cloud sessions", value: "Not set up \xB7 /web-setup to connect GitHub" }];
    case "unknown":
    case void 0:
      return [];
  }
}
function me(i, t) {
  let a = i.map(t);
  return i.filter((d, l) => {
    let m = a[l];
    return (
      m === void 0 ||
      (a.indexOf(m) === l && !a.some((u) => u?.startsWith(`${m}. `) || u?.startsWith(`${m} (`)))
    );
  });
}
function Lt(eo) {
  return eo.mainLoopModel;
}
function xt(to) {
  return to.mcp;
}
function Bt(oo) {
  return oo.toolPermissionContext.mode;
}
function $t(no) {
  return no.remoteSessionName;
}
function jt(io) {
  return io.workerInventory?.claudeCodeVersion;
}
function Wt(so) {
  return so.id;
}
function Ft(ao) {
  return ci(ao).cwd;
}
function Gt(ro) {
  return ro.cloudSession;
}
function Ht(lo) {
  return lo.remoteBootstrap?.seededFor === "create";
}
function Vt(mo) {
  return mo.remoteSessionUrl;
}
function Kt(uo) {
  return uo.cloudSessionSync;
}
function zt(co) {
  return co.remoteBootstrap?.filesWarning;
}
function qt(i, po) {
  let { label: fo, ...H } = i;
  return {
    label: fo,
    value: typeof H.value === "string" && !H.linkify && !H.styled ? H.value : e(J, { ...H }),
    gapAbove: po === 0,
  };
}
function Jt(go) {
  return go.map(qt);
}
function Qt(u, o) {
  if (typeof u !== "string") {
    return r($y, { children: [e(Sn, { status: "warning" }), u] }, o);
  }
  let [c, ...p] = u.split(`
`);
  return e(
    rt,
    {
      status: "warning",
      detail: p
        .join(`
`)
        .trim(),
      children: c,
    },
    o,
  );
}
var Ffs = " (details in the --debug log)",
  ue = "not reported yet by the session";
function $fs({
  sessionId: i,
  remoteSessionName: t,
  cwd: a,
  accountStatus: d,
  machineStatus: l,
  webSetupStatus: m,
  cloudSessionVersion: u,
  cloudSession: o,
  isCloudSessionBeingCreated: c = !1,
  remoteSessionUrl: p,
  cloudSessionSync: h,
  filesWarning: N,
}) {
  let E = s.CLAUDE_CODE_TMUX_SESSION,
    S = LH(),
    L = rfd(),
    b = Xo()?.sessionId,
    ne = void 0,
    M = t ?? j2(i) ?? e(n, { dimColor: !0, children: "/rename to add a name" }),
    k = AT(),
    C = "";
  if (k.length > 0) {
    let x = k
        .map((f) =>
          f.kind === "plugin" ? `plugin:${f.name}@${f.marketplace}` : `server:${f.name}`,
        )
        .join(", "),
      I =
        ve() !== "firstParty"
          ? "not available on third-party providers"
          : !Uee()
            ? "not currently available"
            : Eht(ge("policySettings"))
              ? "blocked by org policy"
              : void 0;
    C = I ? `Configured but not active (${I}): ${x}` : `Listening for messages from ${x}`;
  }
  let A = `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}${Qye()}`;
  return [
    {
      label: "Version",
      value: vt()
        ? e(n, {
            children: r(ft, {
              children: [
                r(de, { children: [A, e(Fs, { children: Oes })] }),
                u !== void 0 && r(de, { children: [u, e(Fs, { children: "cloud session" })] }),
              ],
            }),
          })
        : A,
    },
    ...[],
    { label: "Session name", value: M },
    c
      ? { label: "Cloud session ID", value: "not created yet" }
      : { label: b === i ? "Cloud session ID" : "Session ID", value: i },
    ...(b !== void 0 && b !== i ? [{ label: "Cloud session ID", value: b }] : []),
    ...(p === void 0 ? [] : [{ label: "Cloud session link", value: p, linkify: !0 }]),
    ...(h === void 0 ? [] : [{ label: "Synced from this computer", value: e(Ilr, { rows: h }) }]),
    ...[],
    ...(o?.repositories?.length
      ? [
          {
            label: o.repositories.length > 1 ? "Cloud repositories" : "Cloud repository",
            value: `${o.repositories.join(", ")} (listed for this session)`,
          },
        ]
      : []),
    {
      label: "Session kind",
      value: !Zt()
        ? "interactive"
        : su()
          ? "background job \xB7 unattended"
          : "background job \xB7 attached",
    },
    ...(E ? [{ label: "tmux session", value: E }] : []),
    ...(C ? [{ label: "Channels", value: C }] : []),
    ...(yl() && h0.CLAUDE_CODE_MESSAGING_SOCKET
      ? [
          {
            label: "Peer address",
            value:
              Q_s() === void 0
                ? `uds:${h0.CLAUDE_CODE_MESSAGING_SOCKET}`
                : `uds:${h0.CLAUDE_CODE_MESSAGING_SOCKET} \u2014 ${Q_s()}${Ffs}`,
          },
        ]
      : []),
    ...(yl() && !h0.CLAUDE_CODE_MESSAGING_SOCKET && J_s() !== void 0
      ? [{ label: "Peer address", value: `unavailable \u2014 ${J_s()}${Ffs}` }]
      : []),
    ...(k1()
      ? [
          {
            label: "Memory",
            value: k$o()
              ? "Paused for this session \xB7 /pause-memory to resume"
              : "Paused for this session \xB7 see /account-memory",
          },
        ]
      : []),
    ...[],
    { label: "cwd", value: a },
    ...Alr(d),
    ...AQa(),
    ...le(m),
    ...Ke(),
    ...Xe(),
    ...Clr(),
  ];
}
function Ke() {
  let i = sO();
  if (i.length === 0) return [];
  return [
    { label: "Organization configuration", value: F9o(i).map((t) => (N9o(t) ? Iwd(t) : t)) },
    ...(i.includes("hipaa") ? [{ value: e(n, { dimColor: !0, children: SLn }) }] : []),
  ];
}
function Xe() {
  let i = j2t();
  if (!i) return [];
  return [
    {
      label: "Minimum version",
      value: i.state === "upcoming" ? `${i.minimumVersion} from ${i.date}` : i.minimumVersion,
    },
  ];
}
function Ufs({
  mainLoopModel: i,
  mcp: t,
  theme: a,
  ideInstallationStatus: d,
  permissionMode: l,
  managedMarketplacesNotUpdating: m,
}) {
  return [
    { label: "Model", value: NQa(i) },
    ...CQa(),
    ...(vt() ? [] : [...RQa(t.clients, d, a), ...xQa(t.clients, a), ...se(m), ...TQa(), ...EQa()]),
    ...OQa(),
    ...IQa(l),
    ...MQa(),
  ];
}
async function Elr(i, t, a) {
  let d = (
    await Promise.all([
      DQa(),
      HQa(t),
      LQa(t),
      ...(vt() ? [] : [PQa(i, t, a), re(t).catch(() => [])]),
    ])
  ).flat();
  return me(d, (l) => (typeof l === "string" ? Co(l) : void 0));
}
function J(i) {
  let u = v(10),
    { value: t, linkify: a, styled: d } = i,
    l = a === void 0 ? !1 : a,
    m = d === void 0 ? !1 : d;
  if (Array.isArray(t)) {
    let o;
    if (u[0] !== t) {
      let c;
      if (u[2] !== t.length)
        (c = (p, h) => r(n, { children: [p, h < t.length - 1 ? "," : ""] }, h)),
          (u[2] = t.length),
          (u[3] = c);
      else c = u[3];
      o = t.map(c);
      (u[0] = t), (u[1] = o);
    } else o = u[1];
    let c;
    if (u[4] !== o)
      (c = e(g, { flexWrap: "wrap", columnGap: 1, flexShrink: 99, children: o })),
        (u[4] = o),
        (u[5] = c);
    else c = u[5];
    return c;
  }
  if (typeof t === "string") {
    let o;
    if (u[6] !== l || u[7] !== m || u[8] !== t)
      (o = l ? e(sG, { children: t }) : m ? e(Ro, { children: t }) : e(n, { children: t })),
        (u[6] = l),
        (u[7] = m),
        (u[8] = t),
        (u[9] = o);
    else o = u[9];
    return o;
  }
  return t;
}
function Bfs(i) {
  let o = v(32),
    {
      credentials: t,
      ideInstallationStatus: a,
      diagnosticsPromise: d,
      getWebSetupRead: l,
      getMachineStatusRead: m,
      managedMarketplacesRead: u,
    } = i,
    c;
  if (o[0] !== t) (c = () => B2t(t)), (o[0] = t), (o[1] = c);
  else c = o[1];
  let [p] = _(c),
    h;
  if (o[2] !== m) (h = () => m()), (o[2] = m), (o[3] = h);
  else h = o[3];
  let [N] = _(h),
    E;
  if (o[4] !== l) (E = () => l()), (o[4] = l), (o[5] = E);
  else E = o[5];
  let [S] = _(E),
    L;
  if (o[6] !== S) (L = () => S?.current()), (o[6] = S), (o[7] = L);
  else L = o[7];
  let [b, ne] = _(L),
    y,
    M;
  if (o[8] !== S)
    (y = () => {
      let k = !0;
      return (
        S?.settled.then(() => {
          if (k) ne(S.current());
        }),
        () => {
          k = !1;
        }
      );
    }),
      (M = [S]),
      (o[8] = S),
      (o[9] = y),
      (o[10] = M);
  else (y = o[9]), (M = o[10]);
  D(y, M);
  let [C, A] = _(),
    x,
    I;
  if (o[11] !== u)
    (x = () => {
      let f = !0;
      return (
        u?.then((ie) => {
          if (f) A(ie);
        }),
        () => {
          f = !1;
        }
      );
    }),
      (I = [u]),
      (o[11] = u),
      (o[12] = x),
      (o[13] = I);
  else (x = o[12]), (I = o[13]);
  D(x, I);
  let O = gl() ? 1 : void 0,
    T;
  if (o[14] !== p || o[15] !== a || o[16] !== N || o[17] !== C || o[18] !== b)
    (T = e(Li, {
      fallback: null,
      children: e(Z, {
        ideInstallationStatus: a,
        accountStatusRead: p,
        machineStatusRead: N,
        managedMarketplacesNotUpdating: C,
        webSetupStatus: b,
      }),
    })),
      (o[14] = p),
      (o[15] = a),
      (o[16] = N),
      (o[17] = C),
      (o[18] = b),
      (o[19] = T);
  else T = o[19];
  let B;
  if (o[20] !== d) (B = d && e(te, { promise: d })), (o[20] = d), (o[21] = B);
  else B = o[21];
  let U;
  if (o[22] !== B) (U = e(Li, { fallback: null, children: B })), (o[22] = B), (o[23] = U);
  else U = o[23];
  let w;
  if (o[24] !== O || o[25] !== U || o[26] !== T)
    (w = r(g, { flexDirection: "column", gap: 1, flexGrow: O, children: [T, U] })),
      (o[24] = O),
      (o[25] = U),
      (o[26] = T),
      (o[27] = w);
  else w = o[27];
  let j;
  if (o[28] === R) (j = e(Ea, { bindings: [], children: e(q, {}) })), (o[28] = j);
  else j = o[28];
  let W;
  if (o[29] !== O || o[30] !== w)
    (W = r(g, { flexDirection: "column", gap: 1, flexGrow: O, children: [w, j] })),
      (o[29] = O),
      (o[30] = w),
      (o[31] = W);
  else W = o[31];
  return W;
}
function q() {
  let i = v(2),
    t;
  if (i[0] === R)
    (t = [
      { action: "tabs:previous", scope: "Tabs" },
      { action: "tabs:next", scope: "Tabs" },
      { action: "confirm:no", scope: "Settings", hint: "close" },
    ]),
      (i[0] = t);
  else t = i[0];
  Ql(t);
  let a;
  if (i[1] === R) (a = e(wh, { escapeAction: "close", marginTop: 0 })), (i[1] = a);
  else a = i[1];
  return a;
}
function Z(i) {
  let f = v(31),
    {
      ideInstallationStatus: t,
      accountStatusRead: a,
      machineStatusRead: d,
      managedMarketplacesNotUpdating: l,
      webSetupStatus: m,
    } = i,
    u = a === void 0 ? void 0 : bs(a),
    o = d === void 0 ? void 0 : bs(d),
    c = Q(Lt),
    p = G2t() ?? c,
    h = Q(xt),
    N = Q(Bt),
    E = Q($t),
    S = Q(jt),
    [L] = hi(),
    b = Dr(Wt),
    ne = Dr(Ft),
    y = Q(Gt),
    M = Q(Ht),
    k = Q(Vt),
    C = Q(Kt),
    A = Q(zt),
    x = Wft(y === void 0 && !M ? ne : ue),
    I = y?.reportedFolder ?? x,
    ie;
  if (f[0] !== y?.repositories?.length) {
    let O = [];
    ie = new Intl.ListFormat("en", { type: "conjunction" }).format([
      "Model",
      "cwd",
      ...(y?.repositories?.length ? ["the repository row"] : []),
      ...O,
    ]);
    (f[0] = y?.repositories?.length), (f[1] = ie);
  } else ie = f[1];
  let T = ie,
    B;
  if (
    f[2] !== u ||
    f[3] !== y ||
    f[4] !== C ||
    f[5] !== S ||
    f[6] !== I ||
    f[7] !== A ||
    f[8] !== t ||
    f[9] !== M ||
    f[10] !== o ||
    f[11] !== p ||
    f[12] !== l ||
    f[13] !== h ||
    f[14] !== N ||
    f[15] !== E ||
    f[16] !== k ||
    f[17] !== b ||
    f[18] !== L ||
    f[19] !== m
  )
    (B = U2t([
      $fs({
        sessionId: b,
        remoteSessionName: E,
        cwd: I,
        accountStatus: u,
        machineStatus: o,
        webSetupStatus: m,
        cloudSessionVersion: S,
        cloudSession: y,
        isCloudSessionBeingCreated: M,
        remoteSessionUrl: k,
        cloudSessionSync: C,
        filesWarning: A,
      }),
      Ufs({
        mainLoopModel: p,
        mcp: h,
        theme: L,
        ideInstallationStatus: t,
        permissionMode: N,
        managedMarketplacesNotUpdating: l,
      }).concat(fLi([...qF(), ...LN()])),
    ])),
      (f[2] = u),
      (f[3] = y),
      (f[4] = C),
      (f[5] = S),
      (f[6] = I),
      (f[7] = A),
      (f[8] = t),
      (f[9] = M),
      (f[10] = o),
      (f[11] = p),
      (f[12] = l),
      (f[13] = h),
      (f[14] = N),
      (f[15] = E),
      (f[16] = k),
      (f[17] = b),
      (f[18] = L),
      (f[19] = m),
      (f[20] = B);
  else B = f[20];
  let U = B,
    w;
  if (f[21] !== M || f[22] !== T)
    (w =
      vt() &&
      r(n, {
        dimColor: !0,
        children: [
          T,
          " are the",
          " ",
          M || Xo()?.sessionId ? "cloud" : "remote",
          " ",
          "session's; other rows describe this terminal unless noted. /mcp asks the session too.",
        ],
      })),
      (f[21] = M),
      (f[22] = T),
      (f[23] = w);
  else w = f[23];
  let j;
  if (f[24] !== U) (j = U.flatMap(Jt)), (f[24] = U), (f[25] = j);
  else j = f[25];
  let W;
  if (f[26] !== j) (W = e(Wa, { dimLabels: !1, rows: j })), (f[26] = j), (f[27] = W);
  else W = f[27];
  let We;
  if (f[28] !== w || f[29] !== W)
    (We = r(ee, { children: [w, W] })), (f[28] = w), (f[29] = W), (f[30] = We);
  else We = f[30];
  return We;
}
function te(i) {
  let d = v(4),
    { promise: t } = i,
    a = bs(t);
  if (a.length === 0) {
    return null;
  }
  let l;
  if (d[0] !== a) (l = a.map(Qt)), (d[0] = a), (d[1] = l);
  else l = d[1];
  let m;
  if (d[2] !== l) (m = e(Nw, { title: "System diagnostics", children: l })), (d[2] = l), (d[3] = m);
  else m = d[3];
  return m;
}
export { abi, lbi, Ffs, $fs, Ufs, Elr, Bfs };
