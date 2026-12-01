// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ME, Wis } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { YN, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { SV } from "/$bunfs/root/chunk-km97xqf9.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { pr, ld } from "/$bunfs/root/chunk-xs6bnakv.js";
import { et, g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { bP, MM } from "/$bunfs/root/chunk-ceysz27r.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { LX } from "/$bunfs/root/chunk-394amq4n.js";
import { yp, Rf, mi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { C_n, mLe, oi, $k } from "/$bunfs/root/chunk-80fdvzwc.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Oen } from "/$bunfs/root/chunk-zhskec17.js";
import { Yze } from "/$bunfs/root/chunk-hbh2z188.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function y() {
  let t = v(1),
    c;
  if (t[0] === R)
    (c = r(n, {
      children: [
        "MCP servers may execute code or access system resources. All tool calls require approval. Learn more in the",
        " ",
        e(Rn, { url: "https://code.claude.com/docs/en/mcp", children: "MCP documentation" }),
        ".",
      ],
    })),
      (t[0] = c);
  else c = t[0];
  return c;
}
function tdr({ serverName: t, isPluginServer: c = !1, onDone: a }) {
  let { storageV5: o } = Xe();
  async function i(f) {
    switch ((l("tengu_mcp_dialog_choice", { choice: p(f) }), f)) {
      case "yes":
      case "yes_all": {
        let u = !1;
        {
          let { error: S } = await ld(
            "localSettings",
            (m) => {
              let d = m?.enabledMcpjsonServers || [];
              if (d.includes(t)) return null;
              return { enabledMcpjsonServers: [...d, t] };
            },
            void 0,
            o,
          );
          u ||= S != null;
        }
        if (f === "yes_all") {
          let { error: S } = await pr(
            "localSettings",
            { enableAllProjectMcpServers: !0 },
            void 0,
            o,
          );
          u ||= S != null;
        }
        Wis(YN(), [t]), a({ persistFailed: u });
        break;
      }
      case "no": {
        let { error: u } = await ld(
          "localSettings",
          (S) => {
            let m = S?.disabledMcpjsonServers || [];
            if (m.includes(t)) return null;
            return { disabledMcpjsonServers: [...m, t] };
          },
          void 0,
          o,
        );
        a({ persistFailed: u != null });
        break;
      }
    }
  }
  return e(MM, {
    title: `New MCP server found in this project: ${Oen(t, c)}`,
    color: "warning",
    answers: [
      { label: "Use this MCP server", run: () => void i("yes") },
      {
        label: "Use this and all future MCP servers in this project",
        run: () => void i("yes_all"),
      },
    ],
    no: { label: "Continue without using this MCP server", run: () => void i("no") },
    escapeAction: "reject",
    exitOnCtrlCD: !0,
    children: e(y, {}),
  });
}
function ndr({ serverNames: t, pluginServerNames: c, onDone: a }) {
  let { storageV5: o } = Xe(),
    { refuseInput: i, give: f } = bP(Ki),
    u = et();
  async function S(d) {
    let [b, M] = jl(t, (h) => d.includes(h));
    l("tengu_mcp_multidialog_choice", { approved: b.length, rejected: M.length });
    let w = !1;
    if (b.length > 0) {
      let { error: h } = await ld(
        "localSettings",
        (k) => ({ enabledMcpjsonServers: C([...(k?.enabledMcpjsonServers || []), ...b]) }),
        void 0,
        o,
      );
      w ||= h != null;
    }
    if ((Wis(YN(), b), M.length > 0)) {
      let { error: h } = await ld(
        "localSettings",
        (k) => ({ disabledMcpjsonServers: C([...(k?.disabledMcpjsonServers || []), ...M]) }),
        void 0,
        o,
      );
      w ||= h != null;
    }
    a({ persistFailed: w });
  }
  async function m() {
    let { error: d } = await ld(
      "localSettings",
      (b) => ({ disabledMcpjsonServers: C([...(b?.disabledMcpjsonServers || []), ...t]) }),
      void 0,
      o,
    );
    a({ persistFailed: d != null });
  }
  return r(de, {
    children: [
      r(Je, {
        title: `${t.length} new MCP servers found in this project`,
        subtitle: "Select any you wish to enable.",
        color: "warning",
        onCancel: () => f(m),
        exitOnCtrlCD: !0,
        hideInputGuide: !0,
        children: [
          e(y, {}),
          e(LX, {
            options: t.map((d) => ({ label: Oen(d, c?.has(d) ?? !1), value: d })),
            defaultValue: u ? [] : t,
            submitButtonText: "Enable selected",
            onSubmit: (d) => f(() => S(d)),
            onCancel: () => f(m),
            hideIndexes: !0,
            disablePrintableKeybindings: !0,
            refuseInput: i,
            refuseSubmitFocus: i,
          }),
        ],
      }),
      e(g, {
        paddingX: 1,
        children: e(n, {
          dimColor: !0,
          italic: !0,
          children: r(ft, {
            children: [
              e(Ae, { chord: "space", action: "select" }),
              e(pi, {
                action: "confirm:no",
                context: "Confirmation",
                fallback: "Esc",
                description: "reject all",
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
async function odr(t) {
  if (ME() || (Zt() && or("mcpAutoDiscovered")))
    return { pendingServers: [], pluginServerNames: new Set() };
  let { serverNames: c, pluginServerNames: a } = await bSo(t);
  return { pendingServers: c.filter((i) => mLe(i) === "pending"), pluginServerNames: a };
}
async function bSo(t) {
  let { servers: c } = $k("project"),
    a = Object.keys(c),
    o = new Set(a),
    i = new Set(),
    u = Yze((await oi(t)).enabled).filter(SV);
  for (let S of u) {
    let m = await C_n(S, [], t);
    if (!m) continue;
    for (let d of Object.keys(m)) {
      if (o.has(d) || i.has(d)) continue;
      a.push(d), i.add(d);
    }
  }
  return { serverNames: a, pluginServerNames: i, rootServers: c };
}
async function yZa({ pendingServers: t, pluginServerNames: c }, a, o) {
  if (t.length === 0) return null;
  let i;
  i = await A(
    t.map((m) => Oen(m, c.has(m))),
    o,
  );
  let f = (m) => {
      D(i, o)
        .catch(() => {})
        .then(() => a(m));
    },
    [u, ...S] = t;
  return u !== void 0 && S.length === 0
    ? e(tdr, { serverName: u, isPluginServer: c.has(u), onDone: f })
    : e(ndr, { serverNames: t, pluginServerNames: c, onDone: f });
}
async function A(t, c) {
  {
    if (!Zt()) return;
    let a = s.CLAUDE_JOB_DIR;
    if (!a) return;
    let o = await mi(a, c);
    if (!o) return;
    let i = t.length,
      f = P(i, "server"),
      u = P(i, "needs", "need");
    try {
      return (
        await yp(
          a,
          {
            ...o,
            state: "blocked",
            detail: `${i} new MCP ${f} ${u} approval`,
            tempo: "blocked",
            needs: `approve ${i} new project MCP ${f} (${t.join(", ")}) \u2014 attach to respond`,
            updatedAt: new Date().toISOString(),
          },
          c,
        ),
        { state: o.state, tempo: o.tempo, needs: o.needs, detail: o.detail }
      );
    } catch (S) {
      Rf(S);
    }
  }
  return;
}
async function D(t, c) {
  {
    if (!t || !Zt()) return;
    let a = s.CLAUDE_JOB_DIR;
    if (!a) return;
    let o = await mi(a, c);
    if (!o || o.state !== "blocked") return;
    try {
      await yp(a, { ...o, ...t, block: void 0, updatedAt: new Date().toISOString() }, c);
    } catch (i) {
      Rf(i);
    }
  }
}
export { tdr, ndr, odr, bSo, yZa };
