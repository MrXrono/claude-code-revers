// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { mT } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { qR } from "/$bunfs/root/chunk-xs6bnakv.js";
import { zo, Yne, Zc } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n, Rn, Ro, Ci, Ko, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Dk } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { gl, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Ki, id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { u8, qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { Ol } from "/$bunfs/root/chunk-n6tgqg1q.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { tgn } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { rZe, ehs, ths, Qjn, nhs, ohs } from "/$bunfs/root/chunk-kftz4836.js";
import { tdr, ndr, odr } from "/$bunfs/root/chunk-5df668bt.js";
import { kun } from "/$bunfs/root/chunk-448xkbm4.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { sEi, iEi, Ytl, Bcr } from "/$bunfs/root/chunk-gn94wk9w.js";
import { av } from "/$bunfs/root/chunk-55syv7rt.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { resolve as Te } from "path";
V();
V();
var Qe = 30;
function wSo() {
  let y = O(null),
    { rows: s, columns: l } = gs(Ke()),
    a = et(),
    d = Ko(() => (y.current?.yogaNode?.getComputedHeight() ?? 0) > s) && !a,
    i = `${s}x${l}`,
    [p, u] = _(),
    f = !a && (s < Qe || p === i);
  if (d && !f) u(i);
  return { frame: y, isShort: f, isCutOff: d && f };
}
function Go() {}
function _o() {
  try {
    return iEi();
  } catch (y) {
    let Z = y;
    t(`/cd: reading the project settings for the backstop prompt failed: ${Z}`, { level: "error" });
    return;
  }
}
function Fo(K) {
  t(`/cd: persisting trust failed: ${K}`, { level: "error" });
}
function x(y) {
  let d = v(7),
    { message: s, args: l, onDone: a } = y;
  kr(a, 0);
  let i;
  if (d[0] !== l)
    (i = r(n, { dimColor: !0, children: [Fe.pointer, " /cd ", l] })), (d[0] = l), (d[1] = i);
  else i = d[1];
  let p;
  if (d[2] !== s) (p = e(no, { children: e(Ro, { children: s }) })), (d[2] = s), (d[3] = p);
  else p = d[3];
  let u;
  if (d[4] !== i || d[5] !== p)
    (u = r(ee, { compact: !0, children: [i, p] })), (d[4] = i), (d[5] = p), (d[6] = u);
  else u = d[6];
  return u;
}
function Q1n(y) {
  let S = v(57),
    {
      directory: s,
      trustRoot: l,
      disclosures: a,
      backstop: d,
      adding: i,
      isShort: p,
      takes: u,
      hint: f,
      onConfirm: h,
      onCancel: C,
    } = y,
    o = d === void 0 ? !1 : d,
    w = p === void 0 ? !1 : p,
    b = gl(),
    D = O(!1),
    k = Ci(),
    M = Dk(),
    j = w ? 0 : 1,
    be;
  if (S[0] !== k || S[1] !== h || S[2] !== M || S[3] !== u)
    (be = (Q) => {
      if (D.current || id(k, M(), Ki) || u?.(Q === h) === !1) {
        return;
      }
      (D.current = !0), Q();
    }),
      (S[0] = k),
      (S[1] = h),
      (S[2] = M),
      (S[3] = u),
      (S[4] = be);
  else be = S[4];
  let G = be;
  const Z = b ? 0 : 1,
    K = o
      ? "Now in a new directory:"
      : i
        ? "Adding a new directory:"
        : "Moving to a new directory:";
  let W;
  if (S[5] !== s) (W = Yne(s)), (S[5] = s), (S[6] = W);
  else W = S[6];
  let oe;
  if (S[7] !== W) (oe = e(n, { bold: !0, children: W })), (S[7] = W), (S[8] = oe);
  else oe = S[8];
  let te;
  if (S[9] !== l)
    (te =
      l != null &&
      r(n, {
        children: [
          "This directory is part of the repository at",
          " ",
          e(n, { bold: !0, children: Yne(l) }),
          ". Trusting it trusts that whole repository, including its other worktrees and subdirectories.",
        ],
      })),
      (S[9] = l),
      (S[10] = te);
  else te = S[10];
  let re;
  if (S[11] !== i || S[12] !== o || S[13] !== w)
    (re = o
      ? e(n, {
          children:
            "Its settings declare project permission rules and/or additional directories. They apply only if you trust this directory explicitly (it is trusted through a parent directory so far).",
        })
      : r(ee, {
          compact: !0,
          children: [
            r(n, {
              children: [
                "This session hasn",
                "'",
                "t worked here before. Is this a directory you created or one you trust?",
              ],
            }),
            r(n, {
              children: [
                "Claude Code",
                "'",
                "ll be able to read, edit, and execute files here.",
                i &&
                  " Its skills, commands, and agents load and can run commands, and so can the git settings of its repository. Your answer holds for this session.",
                i &&
                  !w &&
                  " Starting Claude Code in this directory and trusting it there lasts, and covers its whole repository or everything below it.",
              ],
            }),
          ],
        })),
      (S[11] = i),
      (S[12] = o),
      (S[13] = w),
      (S[14] = re);
  else re = S[14];
  let se;
  if (S[15] !== o || S[16] !== a)
    (se = a !== void 0 && sEi(a, { backstop: o }) && e(we, { disclosures: a, backstop: o })),
      (S[15] = o),
      (S[16] = a),
      (S[17] = se);
  else se = S[17];
  let ne;
  if (S[18] !== a?.settingsFiles)
    (ne = a?.settingsFiles ?? []), (S[18] = a?.settingsFiles), (S[19] = ne);
  else ne = S[19];
  let ie;
  if (S[20] !== ne) (ie = e(kun, { place: "it", files: ne })), (S[20] = ne), (S[21] = ie);
  else ie = S[21];
  let Ue;
  if (S[22] === R)
    (Ue = e(n, {
      dimColor: !0,
      children: e(Rn, {
        url: "https://code.claude.com/docs/en/security",
        children: "Security guide",
      }),
    })),
      (S[22] = Ue);
  else Ue = S[22];
  let ae;
  if (S[23] !== se || S[24] !== ie)
    (ae = r(ee, { compact: !0, children: [se, ie, Ue] })), (S[23] = se), (S[24] = ie), (S[25] = ae);
  else ae = S[25];
  const Re = o ? Go : void 0,
    Se = o ? "Yes, trust it and apply them" : i ? "Yes, add it" : "Yes, move here",
    ke = o
      ? "No, keep them off"
      : i === void 0
        ? "No, stay put"
        : i === "later"
          ? "No, leave it out"
          : "No, exit";
  let de;
  if (S[26] !== G || S[27] !== h) (de = () => G(h)), (S[26] = G), (S[27] = h), (S[28] = de);
  else de = S[28];
  let ce;
  if (S[29] !== G || S[30] !== C) (ce = () => G(C)), (S[29] = G), (S[30] = C), (S[31] = ce);
  else ce = S[31];
  const De = i ? u8 : void 0;
  let le;
  if (S[32] !== Re || S[33] !== Se || S[34] !== ke || S[35] !== de || S[36] !== ce || S[37] !== De)
    (le = e(qr, {
      hideIndexes: !0,
      disablePrintableKeybindings: !0,
      cancelFirst: !0,
      onUpFromFirstItem: Re,
      focus: "cancel",
      confirmLabel: Se,
      cancelLabel: ke,
      onConfirm: de,
      onCancel: ce,
      windowMs: Ki,
      armAfterMs: De,
    })),
      (S[32] = Re),
      (S[33] = Se),
      (S[34] = ke),
      (S[35] = de),
      (S[36] = ce),
      (S[37] = De),
      (S[38] = le);
  else le = S[38];
  const je = f === void 0;
  let me;
  if (S[39] !== f)
    (me =
      f ??
      r(ft, {
        children: [
          e(Ae, { chord: "enter", action: "confirm" }),
          e(Ae, { chord: "escape", action: "cancel" }),
        ],
      })),
      (S[39] = f),
      (S[40] = me);
  else me = S[40];
  let ue;
  if (S[41] !== je || S[42] !== me)
    (ue = e(n, { dimColor: je, children: me })), (S[41] = je), (S[42] = me), (S[43] = ue);
  else ue = S[43];
  let pe;
  if (
    S[44] !== j ||
    S[45] !== ae ||
    S[46] !== le ||
    S[47] !== ue ||
    S[48] !== oe ||
    S[49] !== te ||
    S[50] !== re
  )
    (pe = r(g, {
      flexDirection: "column",
      gap: j,
      paddingTop: j,
      children: [oe, te, re, ae, le, ue],
    })),
      (S[44] = j),
      (S[45] = ae),
      (S[46] = le),
      (S[47] = ue),
      (S[48] = oe),
      (S[49] = te),
      (S[50] = re),
      (S[51] = pe);
  else pe = S[51];
  let qe;
  if (S[52] !== b || S[53] !== pe || S[54] !== Z || S[55] !== K)
    (qe = e(Ol, {
      color: "warning",
      titleColor: "warning",
      marginTop: Z,
      hideBorder: b,
      title: K,
      children: pe,
    })),
      (S[52] = b),
      (S[53] = pe),
      (S[54] = Z),
      (S[55] = K),
      (S[56] = qe);
  else qe = S[56];
  return qe;
}
var J = "To trust this folder, first make the window taller";
function I(y) {
  let i = v(15),
    { frame: s, isShort: l, isCutOff: a } = wSo(),
    d = gl() && a,
    p;
  if (i[0] !== d)
    (p =
      d &&
      e(rt, {
        status: "warning",
        children: r(ft, { children: [J, e(Ae, { chord: "escape", action: "cancel" })] }),
      })),
      (i[0] = d),
      (i[1] = p);
  else p = i[1];
  let u;
  if (i[2] !== d) (u = (f) => !f || !d), (i[2] = d), (i[3] = u);
  else u = i[3];
  const h = d ? J : void 0;
  let C;
  if (i[4] !== l || i[5] !== y || i[6] !== u || i[7] !== h)
    (C = e(Q1n, { ...y, isShort: l, takes: u, hint: h })),
      (i[4] = l),
      (i[5] = y),
      (i[6] = u),
      (i[7] = h),
      (i[8] = C);
  else C = i[8];
  let o;
  if (i[9] !== s || i[10] !== C)
    (o = e(g, { ref: s, flexDirection: "column", flexShrink: 0, children: C })),
      (i[9] = s),
      (i[10] = C),
      (i[11] = o);
  else o = i[11];
  let w;
  if (i[12] !== p || i[13] !== o)
    (w = r(ee, { compact: !0, children: [p, o] })), (i[12] = p), (i[13] = o), (i[14] = w);
  else w = i[14];
  return w;
}
function we(y) {
  let u = v(22),
    { disclosures: s, backstop: l } = y,
    { allowRules: a, additionalDirectories: d, hookSources: i, commandHelperSources: p } = s,
    f;
  if (u[0] !== a.rawCount || u[1] !== a.rules || u[2] !== a.sources)
    (f =
      a.sources.length > 0 &&
      r(n, {
        bold: !0,
        color: "warning",
        children: [
          e(Sn, { status: "warning", withSpace: !0 }),
          "This directory pre-approves ",
          a.rawCount,
          " ",
          P(a.rawCount, "tool permission", "tool permissions"),
          " ",
          "in ",
          av(a.sources),
          ":",
          " ",
          av(a.rules, 8),
        ],
      })),
      (u[0] = a.rawCount),
      (u[1] = a.rules),
      (u[2] = a.sources),
      (u[3] = f);
  else f = u[3];
  let h;
  if (u[4] !== d.dirs || u[5] !== d.rawCount || u[6] !== d.sources)
    (h =
      d.sources.length > 0 &&
      r(n, {
        bold: !0,
        color: "warning",
        children: [
          e(Sn, { status: "warning", withSpace: !0 }),
          "This directory grants access to ",
          d.rawCount,
          " ",
          "additional",
          " ",
          P(d.rawCount, "directory", "directories"),
          " ",
          "in ",
          av(d.sources),
          ":",
          " ",
          av(d.dirs, 6),
        ],
      })),
      (u[4] = d.dirs),
      (u[5] = d.rawCount),
      (u[6] = d.sources),
      (u[7] = h);
  else h = u[7];
  let C;
  if (u[8] !== l || u[9] !== i)
    (C =
      !l &&
      i.length > 0 &&
      r(n, {
        bold: !0,
        color: "warning",
        children: [
          e(Sn, { status: "warning", withSpace: !0 }),
          "This directory configures hooks that run commands, declared in",
          " ",
          av(i),
        ],
      })),
      (u[8] = l),
      (u[9] = i),
      (u[10] = C);
  else C = u[10];
  let o;
  if (u[11] !== l || u[12] !== p)
    (o =
      !l &&
      p.length > 0 &&
      r(n, {
        bold: !0,
        color: "warning",
        children: [
          e(Sn, { status: "warning", withSpace: !0 }),
          "This directory runs commands on the session",
          "'",
          "s behalf (auth / header helpers), declared in ",
          av(p),
        ],
      })),
      (u[11] = l),
      (u[12] = p),
      (u[13] = o);
  else o = u[13];
  const w = l
    ? "These apply to this session only if you trust it. Only proceed if you trust this configuration."
    : "These will apply to this session as soon as you move. Only proceed if you trust this configuration.";
  let b;
  if (u[14] !== w) (b = e(n, { dimColor: !0, children: w })), (u[14] = w), (u[15] = b);
  else b = u[15];
  let D;
  if (u[16] !== f || u[17] !== h || u[18] !== C || u[19] !== o || u[20] !== b)
    (D = r(ee, { compact: !0, children: [f, h, C, o, b] })),
      (u[16] = f),
      (u[17] = h),
      (u[18] = C),
      (u[19] = o),
      (u[20] = b),
      (u[21] = D);
  else D = u[21];
  return D;
}
async function kjd(y, s, l) {
  let a = (l ?? "").trim();
  if (!a)
    return e(x, { message: "Usage: /cd <path>", args: "", onDone: () => y("Usage: /cd <path>") });
  let d = await ehs(a, Y(s));
  switch (d.result) {
    case "not_found": {
      let o = `Couldn't find a directory at ${Pe.bold(d.path)}.`;
      return e(x, { message: o, args: a, onDone: () => y(o) });
    }
    case "not_a_directory": {
      let o = `${Pe.bold(d.path)} isn't a directory. Did you mean ${Pe.bold(d.parent)}?`;
      return e(x, { message: o, args: a, onDone: () => y(o) });
    }
    case "same": {
      let o = `Already in ${Pe.bold(zo(d.directory))}.`;
      return e(x, { message: o, args: a, onDone: () => y(o) });
    }
    case "blocked_by_rule": {
      let o = ths(d.directory, d.check, Pe.bold, { display: zo });
      return e(x, { message: o, args: a, onDone: () => y(o) });
    }
    case "ok":
      break;
  }
  let i = d.directory,
    p = !1,
    u = async () => {
      let o;
      try {
        o = await Qjn(s.session, i, "cd_command", { storageV5: s.storageV5 });
      } catch (b) {
        return (
          t(`/cd relocate failed: ${b}`, { level: "error" }),
          y(
            `Couldn't move to ${Pe.bold(zo(i))}. The directory may no longer exist, or the session couldn't be moved. Staying in ${Pe.bold(zo(fe()))}.`,
          ),
          null
        );
      }
      try {
        s.retireDepartedAdditionalDirectories?.(o.departedAdditionalDirectories);
      } catch (b) {
        t(`/cd: retiring the previous project's additional directories failed (continuing): ${b}`, {
          level: "error",
        });
      }
      let w = await po(s);
      return (
        (p = Zc().bypassAutoSwitch.wasHeld === !0 && w.pendingServers.length > 0),
        {
          modelMessage: o.modelMessage,
          pending: p ? { ...w, pendingServers: [] } : w,
          projectGrantsGated: o.projectGrantsGated,
          gatedNotice: o.gatedNotice,
        }
      );
    },
    f = async (o, w) => {
      if ((await go(s), w?.persistFailed))
        m("mcp_project_approval_dialog", "mcp_approval_persist_failed");
      else if (w) c("mcp_project_approval_dialog");
      let D = [
        w?.persistFailed
          ? `Moved to ${Pe.bold(zo(i))}. One or more MCP server choices couldn't be saved (check permissions on .claude/settings.local.json), so you'll be asked again next time.`
          : `Moved to ${Pe.bold(zo(i))}`,
        p
          ? "MCP servers here that aren't approved yet stayed off \xB7 run claude here without bypass permissions to approve them"
          : void 0,
        Me.configLeftBehindRefusal(),
      ];
      y(
        D.filter((k) => k !== void 0).join(`
`),
        { display: "system", metaMessages: [o] },
      );
    };
  if (mT(i)) {
    let o = await u();
    if (o === null) return null;
    if (o.projectGrantsGated) return e(q, { outcome: o, onComplete: f });
    if (o.pending.pendingServers.length === 0) return (await f(o.modelMessage), null);
    return e(B, { pending: o.pending, onComplete: (w) => void f(o.modelMessage, w) });
  }
  if (Ytl(i)) {
    let o = `Couldn't move to ${Pe.bold(zo(i))}: its settings can't be checked from here. Run claude there to review them.`;
    return e(x, { message: o, args: a, onDone: () => y(o) });
  }
  let h = qR(Te(i)),
    C;
  try {
    C = Bcr(i);
  } catch (o) {
    t(`/cd: reading the target's project settings for the trust prompt failed: ${o}`, {
      level: "error",
    });
  }
  return e(gZa, {
    directory: i,
    trustRoot: h != null && h !== Te(i) ? h : void 0,
    disclosures: C,
    onConfirm: async () => (
      await rZe(i, s.storageV5).catch((o) => {
        t(`/cd: persisting trust failed: ${o}`, { level: "error" });
      }),
      u()
    ),
    onComplete: f,
    onCancel: () => {
      y(`Staying in ${Pe.bold(zo(fe()))}`);
    },
  });
}
async function po(y) {
  let s = { pendingServers: [], pluginServerNames: new Set() };
  try {
    let l = await odr(y.storageV5);
    if (l.pendingServers.length > 0 && tgn().length > 0)
      return (
        t(
          "/cd: project MCP servers await approval but a settings file has errors; leaving them pending",
          { level: "warn" },
        ),
        s
      );
    return l;
  } catch (l) {
    return (
      t(
        `/cd: collecting the new directory's project MCP servers failed (continuing without approvals): ${l}`,
        { level: "error" },
      ),
      s
    );
  }
}
async function go(y) {
  try {
    await y.reloadPlugins?.();
  } catch (s) {
    t(`/cd: refreshing plugins/MCP for the new directory failed (continuing): ${s}`, {
      level: "error",
    });
  }
}
function B(y) {
  let i = v(11),
    { pending: s, onComplete: l } = y,
    [a, ...d] = s.pendingServers;
  if (a !== void 0 && d.length === 0) {
    let p;
    if (i[0] !== a || i[1] !== s.pluginServerNames)
      (p = s.pluginServerNames.has(a)), (i[0] = a), (i[1] = s.pluginServerNames), (i[2] = p);
    else p = i[2];
    let u;
    if (i[3] !== l || i[4] !== a || i[5] !== p)
      (u = e(tdr, { serverName: a, isPluginServer: p, onDone: l })),
        (i[3] = l),
        (i[4] = a),
        (i[5] = p),
        (i[6] = u);
    else u = i[6];
    return u;
  }
  let p;
  if (i[7] !== l || i[8] !== s.pendingServers || i[9] !== s.pluginServerNames)
    (p = e(ndr, {
      serverNames: s.pendingServers,
      pluginServerNames: s.pluginServerNames,
      onDone: l,
    })),
      (i[7] = l),
      (i[8] = s.pendingServers),
      (i[9] = s.pluginServerNames),
      (i[10] = p);
  else p = i[10];
  return p;
}
function gZa(y) {
  let h = v(18),
    { directory: s, trustRoot: l, disclosures: a, onConfirm: d, onComplete: i, onCancel: p } = y,
    [u, f] = _(null);
  if (u !== null) {
    if (u.projectGrantsGated) {
      let C;
      if (h[0] !== u || h[1] !== i)
        (C = e(q, { outcome: u, onComplete: i })), (h[0] = u), (h[1] = i), (h[2] = C);
      else C = h[2];
      return C;
    }
    let C;
    if (h[3] !== u.modelMessage || h[4] !== i)
      (C = (o) => void i(u.modelMessage, o)), (h[3] = u.modelMessage), (h[4] = i), (h[5] = C);
    else C = h[5];
    let w;
    if (h[6] !== u.pending || h[7] !== C)
      (w = e(B, { pending: u.pending, onComplete: C })), (h[6] = u.pending), (h[7] = C), (h[8] = w);
    else w = h[8];
    return w;
  }
  let C;
  if (h[9] !== i || h[10] !== d)
    (C = () => {
      d().then((b) => {
        if (b === null) {
          return;
        }
        if (!b.projectGrantsGated && b.pending.pendingServers.length === 0) {
          return i(b.modelMessage);
        }
        f(b);
      });
    }),
      (h[9] = i),
      (h[10] = d),
      (h[11] = C);
  else C = h[11];
  let w;
  if (h[12] !== s || h[13] !== a || h[14] !== p || h[15] !== C || h[16] !== l)
    (w = e(I, { directory: s, trustRoot: l, disclosures: a, onConfirm: C, onCancel: p })),
      (h[12] = s),
      (h[13] = a),
      (h[14] = p),
      (h[15] = C),
      (h[16] = l),
      (h[17] = w);
  else w = h[17];
  return w;
}
function q(y) {
  let h = v(25),
    { outcome: s, onComplete: l } = y,
    { storageV5: a } = Xe(),
    [d, i] = _(s.modelMessage),
    [p, u] = _(!1),
    [f] = _(fe),
    C;
  if (h[0] !== f) (C = () => qR(f)), (h[0] = f), (h[1] = C);
  else C = h[1];
  let [o] = _(C),
    [w] = _(_o);
  if (!p) {
    let b;
    if (h[2] !== l || h[3] !== s.pending.pendingServers.length)
      (b = (D) => {
        if ((i(D), u(!0), s.pending.pendingServers.length === 0)) l(D);
      }),
        (h[2] = l),
        (h[3] = s.pending.pendingServers.length),
        (h[4] = b);
    else b = h[4];
    let k = b;
    const M = o != null && o !== f ? o : void 0;
    let j;
    if (h[5] !== f || h[6] !== k || h[7] !== s || h[8] !== a)
      (j = () => {
        rZe(f, a)
          .catch(Fo)
          .then(() => {
            try {
              nhs();
            } catch (S) {
              let be = S;
              t(`/cd: re-applying the project settings after the trust change failed: ${be}`, {
                level: "error",
              });
            }
            k(ohs(s));
          });
      }),
        (h[5] = f),
        (h[6] = k),
        (h[7] = s),
        (h[8] = a),
        (h[9] = j);
    else j = h[9];
    let S;
    if (h[10] !== k || h[11] !== s.modelMessage)
      (S = () => k(s.modelMessage)), (h[10] = k), (h[11] = s.modelMessage), (h[12] = S);
    else S = h[12];
    let Q;
    if (h[13] !== f || h[14] !== w || h[15] !== M || h[16] !== j || h[17] !== S)
      (Q = e(I, {
        backstop: !0,
        directory: f,
        trustRoot: M,
        disclosures: w,
        onConfirm: j,
        onCancel: S,
      })),
        (h[13] = f),
        (h[14] = w),
        (h[15] = M),
        (h[16] = j),
        (h[17] = S),
        (h[18] = Q);
    else Q = h[18];
    return Q;
  }
  if (s.pending.pendingServers.length === 0) {
    return null;
  }
  let b;
  if (h[19] !== d || h[20] !== l) (b = (G) => void l(d, G)), (h[19] = d), (h[20] = l), (h[21] = b);
  else b = h[21];
  let M;
  if (h[22] !== s.pending || h[23] !== b)
    (M = e(B, { pending: s.pending, onComplete: b })),
      (h[22] = s.pending),
      (h[23] = b),
      (h[24] = M);
  else M = h[24];
  return M;
}
export { wSo, Q1n, kjd, gZa };
