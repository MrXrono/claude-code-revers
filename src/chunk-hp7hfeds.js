// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { v6 } from "/$bunfs/root/chunk-km97xqf9.js";
import { tfo } from "/$bunfs/root/chunk-92yg74mg.js";
import { Dd } from "/$bunfs/root/chunk-tn1atrfe.js";
import { J4n, fG, mLe, DNs, $k, iy } from "/$bunfs/root/chunk-80fdvzwc.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { AI } from "/$bunfs/root/chunk-bhbp4zsf.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function j(d) {
  let t = v(7),
    { title: o, status: a } = d,
    s;
  if (t[0] !== o) (s = e(n, { bold: !0, children: o })), (t[0] = o), (t[1] = s);
  else s = t[1];
  let c;
  if (t[2] !== a) (c = e(Sn, { status: a })), (t[2] = a), (t[3] = c);
  else c = t[3];
  let i;
  if (t[4] !== s || t[5] !== c)
    (i = r(n, { children: [s, " ", c] })), (t[4] = s), (t[5] = c), (t[6] = i);
  else i = t[6];
  return i;
}
function yr(Lr) {
  return Lr.file;
}
function Fr(p) {
  return !v6(p.scope);
}
function Rr(y) {
  return {
    scope: y.scope,
    servers: y.config.servers,
    displayServers: $k(y.scope, { expandVars: !1 }).servers,
  };
}
function Wr(L) {
  return mLe(L) === "approved";
}
function xr(o) {
  let { config: T } = o;
  return E(T.errors, "fatal").length > 0;
}
function $r(o) {
  let { config: b } = o;
  return E(b.errors, "warning").length > 0;
}
function kr(o) {
  let { scope: A, config: F } = o;
  return e(
    Q,
    { scope: A, parsingErrors: E(F.errors, "fatal"), warnings: E(F.errors, "warning") },
    A,
  );
}
function Tr(D, U) {
  return r(
    AI.Group,
    {
      children: [
        e(AI.Node, { color: "warning", children: ho(D.message) }),
        D.suggestion && e(AI.Node, { dimColor: !0, children: ho(D.suggestion) }),
      ],
    },
    `conflict-${U}`,
  );
}
function Q(d) {
  let i = v(56),
    { scope: o, parsingErrors: a, warnings: t } = d,
    s = a.length > 0,
    c = t.length > 0;
  if (!s && !c) {
    return null;
  }
  let S, f, m, p, y, L, T, b, A, F;
  if (i[0] !== s || i[1] !== c || i[2] !== a || i[3] !== o || i[4] !== t) {
    let D = fG(o);
    let U = new Set([...a, ...t].map(yr).filter(Boolean));
    p = U.size === 1 ? [...U][0] : D;
    m = g;
    b = "column";
    A = 1;
    let u;
    if (i[15] !== s || i[16] !== c)
      (u =
        (s || c) &&
        r(n, {
          color: s ? "error" : "warning",
          children: ["[", s ? "Has errors" : "Has warnings", "]", " "],
        })),
        (i[15] = s),
        (i[16] = c),
        (i[17] = u);
    else u = i[17];
    let h;
    if (i[18] !== o) (h = J4n(o)), (i[18] = o), (i[19] = h);
    else h = i[19];
    let w;
    if (i[20] !== h) (w = e(n, { children: h })), (i[20] = h), (i[21] = w);
    else w = i[21];
    if (i[22] !== u || i[23] !== w)
      (F = r(g, { children: [u, w] })), (i[22] = u), (i[23] = w), (i[24] = F);
    else F = i[24];
    f = g;
    if (i[25] === R) (T = e(n, { dimColor: !0, children: "Location: " })), (i[25] = T);
    else T = i[25];
    S = n;
    y = !0;
    L = ho(p);
    (i[0] = s),
      (i[1] = c),
      (i[2] = a),
      (i[3] = o),
      (i[4] = t),
      (i[5] = S),
      (i[6] = f),
      (i[7] = m),
      (i[8] = p),
      (i[9] = y),
      (i[10] = L),
      (i[11] = T),
      (i[12] = b),
      (i[13] = A),
      (i[14] = F);
  } else
    (S = i[5]),
      (f = i[6]),
      (m = i[7]),
      (p = i[8]),
      (y = i[9]),
      (L = i[10]),
      (T = i[11]),
      (b = i[12]),
      (A = i[13]),
      (F = i[14]);
  let u;
  if (i[26] !== S || i[27] !== y || i[28] !== L)
    (u = e(S, { dimColor: y, children: L })), (i[26] = S), (i[27] = y), (i[28] = L), (i[29] = u);
  else u = i[29];
  let h;
  if (i[30] !== f || i[31] !== T || i[32] !== u)
    (h = r(f, { children: [T, u] })), (i[30] = f), (i[31] = T), (i[32] = u), (i[33] = h);
  else h = i[33];
  let w;
  if (i[34] !== p || i[35] !== a || i[36] !== o) {
    let W;
    if (i[38] !== p || i[39] !== o)
      (W = (N, Ar) => {
        let ir = N.mcpErrorMetadata?.serverName;
        let tr = N.file !== p ? N.file : void 0;
        return r(
          AI.Group,
          {
            children: [
              e(AI.Node, {
                children: r(n, {
                  children: [
                    e(n, { color: "error", children: "[Error]" }),
                    r(n, {
                      dimColor: !0,
                      children: [
                        " ",
                        tr && `(${ho(tr)}) `,
                        ir && `[${ho(ir)}] `,
                        N.path && N.path !== "" ? `${ho(N.path)}: ` : "",
                        ho(tfo(N)),
                      ],
                    }),
                  ],
                }),
              }),
              o === "enterprise" &&
                N.suggestion &&
                e(AI.Node, { dimColor: !0, children: ho(N.suggestion) }),
            ],
          },
          `error-${Ar}`,
        );
      }),
        (i[38] = p),
        (i[39] = o),
        (i[40] = W);
    else W = i[40];
    w = a.map(W);
    (i[34] = p), (i[35] = a), (i[36] = o), (i[37] = w);
  } else w = i[37];
  let W;
  if (i[41] !== p || i[42] !== t) {
    let x;
    if (i[44] !== p)
      (x = (k, Vr) => {
        let ar = k.mcpErrorMetadata?.serverName;
        let cr = k.file !== p ? k.file : void 0;
        return e(
          AI.Node,
          {
            children: r(n, {
              children: [
                e(n, { color: "warning", children: "[Warning]" }),
                r(n, {
                  dimColor: !0,
                  children: [
                    " ",
                    cr && `(${ho(cr)}) `,
                    ar && `[${ho(ar)}] `,
                    k.path && k.path !== "" ? `${ho(k.path)}: ` : "",
                    ho(k.message),
                  ],
                }),
              ],
            }),
          },
          `warning-${Vr}`,
        );
      }),
        (i[44] = p),
        (i[45] = x);
    else x = i[45];
    W = t.map(x);
    (i[41] = p), (i[42] = t), (i[43] = W);
  } else W = i[43];
  let x;
  if (i[46] !== W || i[47] !== w)
    (x = e(g, { marginLeft: 1, children: r(AI, { children: [w, W] }) })),
      (i[46] = W),
      (i[47] = w),
      (i[48] = x);
  else x = i[48];
  let pr;
  if (i[49] !== m || i[50] !== x || i[51] !== b || i[52] !== A || i[53] !== F || i[54] !== h)
    (pr = r(m, { flexDirection: b, marginTop: A, children: [F, h, x] })),
      (i[49] = m),
      (i[50] = x),
      (i[51] = b),
      (i[52] = A),
      (i[53] = F),
      (i[54] = h),
      (i[55] = pr);
  else pr = i[55];
  return pr;
}
function HBn() {
  let d = v(3),
    o;
  if (d[0] === R) {
    let a = [
      { scope: "user", config: $k("user") },
      { scope: "project", config: $k("project") },
      { scope: "local", config: $k("local") },
      { scope: "managed", config: $k("managed") },
      { scope: "enterprise", config: $k("enterprise") },
    ];
    let t = DNs(a.filter(Fr).map(Rr));
    o = {
      scopes: sr(a, { enterpriseActive: iy(), mcpLocked: Dd("mcp"), isProjectServerApproved: Wr }),
      conflicts: t,
    };
    d[0] = o;
  } else o = d[0];
  let { scopes: s, conflicts: c } = o,
    i = s.some(xr),
    S = c.length > 0 || s.some($r);
  if (!i && !S) {
    return null;
  }
  let f;
  if (d[1] === R)
    (f = e(j, { title: "MCP config diagnostics", status: i ? "error" : "warning" })), (d[1] = f);
  else f = d[1];
  let m;
  if (d[2] === R)
    (m = r(g, {
      flexDirection: "column",
      marginTop: 1,
      marginBottom: 1,
      children: [
        f,
        e(g, {
          marginTop: 1,
          children: r(n, {
            dimColor: !0,
            children: [
              "For help configuring MCP servers, see:",
              " ",
              e(Rn, {
                url: "https://code.claude.com/docs/en/mcp",
                children: "https://code.claude.com/docs/en/mcp",
              }),
            ],
          }),
        }),
        s.map(kr),
        c.length > 0 &&
          r(g, {
            flexDirection: "column",
            marginTop: 1,
            children: [
              e(n, { color: "warning", children: "[Conflicting scopes]" }),
              e(AI, { children: c.map(Tr) }),
            ],
          }),
      ],
    })),
      (d[2] = m);
  else m = d[2];
  return m;
}
function E(d, o) {
  return d.filter((a) => a.mcpErrorMetadata?.severity === o);
}
function sr(d, o) {
  let a = (t, s) => {
    if (!(s in t.config.servers)) return !1;
    if (t.scope === "project") return o.isProjectServerApproved(s);
    return !0;
  };
  return d.map((t, s) => {
    let c = !v6(t.scope) && (o.enterpriseActive || o.mcpLocked),
      i = d.slice(s + 1),
      S = (f) => i.some((m) => a(m, f));
    return {
      ...t,
      config: {
        ...t.config,
        errors: t.config.errors.filter((f) => {
          if (f.mcpErrorMetadata?.severity !== "warning") return !0;
          if (c) return !1;
          let m = f.mcpErrorMetadata.serverName;
          return !m || !S(m);
        }),
      },
    };
  });
}
export { HBn };
