// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { JVn, Net, uji, fji } from "/$bunfs/root/chunk-qg4qcnzv.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { Pf, $wt } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { $1e } from "/$bunfs/root/chunk-t93899da.js";
import { kj } from "/$bunfs/root/chunk-gqybr0da.js";
import { Kvl } from "/$bunfs/root/chunk-3rep0nec.js";
import { Kgn } from "/$bunfs/root/chunk-grkv13wm.js";
import { kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { createServer as X } from "http";
function wEr(e) {
  let t = Array.isArray(e) ? e[0] : e;
  return t ? t : void 0;
}
function L() {
  return {
    range: E() === "windows" ? { min: 39152, max: 49151 } : { min: 49152, max: 65535 },
    fallback: Kvl,
  };
}
function D() {
  let e = s.MCP_OAUTH_CALLBACK_PORT;
  return e !== void 0 && e <= 65535 ? e : void 0;
}
async function XCs(e, t = L()) {
  let n = D();
  if (n) return n;
  if (e && (await x(e))) return e;
  let { min: r, max: o } = t.range,
    i = o - r + 1,
    f = Math.min(i, 100);
  for (let h = 0; h < f; h++) {
    let I = r + Math.floor(Math.random() * i);
    if (await x(I)) return I;
  }
  if (await x(t.fallback)) return t.fallback;
  let g = await S(0);
  if (g !== void 0) return g;
  throw Error("No available ports for OAuth redirect");
}
async function x(e) {
  return (await S(e)) !== void 0;
}
async function S(e) {
  try {
    return await new Promise((t, n) => {
      let r = X();
      r.once("error", n),
        r.listen(e, "127.0.0.1", () => {
          let o = r.address(),
            i = typeof o === "object" && o ? o.port : void 0;
          r.close(() => (i !== void 0 ? t(i) : n(Error("no address on bound server"))));
        });
    });
  } catch {
    return;
  }
}
import { randomBytes as U } from "crypto";
import { createServer as F } from "http";
import { parse as M } from "url";
var N = 300000,
  z = 30000,
  B = 60;
function vxo(e) {
  try {
    let t = new URL(e);
    return (
      (t.pathname = t.pathname.replace(/\/+$/, "")), (t.host = t.host.toLowerCase()), t.toString()
    );
  } catch {
    return e.replace(/\/+$/, "");
  }
}
async function bEr(e) {
  let r = (await Vo().readAsync())?.mcpXaaIdp?.[vxo(e)];
  if (!r) return;
  if (r.expiresAt - Date.now() <= B * 1000) return;
  return r.idToken;
}
async function _(e, t, n) {
  await Vo().mutate((r) => ({
    ...r,
    mcpXaaIdp: { ...r.mcpXaaIdp, [vxo(e)]: { idToken: t, expiresAt: n } },
  }));
}
async function T2d(e, t) {
  let n = O(t),
    r = n ? n * 1000 : Date.now() + 3600000;
  return (await _(e, t, r), r);
}
async function JCs(e) {
  let t = vxo(e);
  try {
    await Vo().mutate((n) => {
      if (!n.mcpXaaIdp?.[t]) return n;
      let r = { ...n.mcpXaaIdp };
      return (delete r[t], { ...n, mcpXaaIdp: r });
    });
  } catch (n) {
    Ge("xaa", `clearIdpIdToken(${Pf(t)}) failed: ${d(n)}`);
  }
}
async function A2d(e, t) {
  try {
    return await Vo().mutate((n) => ({
      ...n,
      mcpXaaIdpConfig: { ...n.mcpXaaIdpConfig, [vxo(e)]: { clientSecret: t } },
    }));
  } catch (n) {
    return { success: !1, warning: d(n) };
  }
}
async function QCs(e) {
  return (await Vo().readAsync())?.mcpXaaIdpConfig?.[vxo(e)]?.clientSecret;
}
async function C2d(e) {
  let t = vxo(e);
  try {
    await Vo().mutate((n) => {
      if (!n.mcpXaaIdpConfig?.[t]) return n;
      let r = { ...n.mcpXaaIdpConfig };
      return (delete r[t], { ...n, mcpXaaIdpConfig: r });
    });
  } catch (n) {
    Ge("xaa", `clearIdpClientSecret(${Pf(t)}) failed: ${d(n)}`);
  }
}
var j = Kgn((e, t) => fetch(e, t));
async function v(e, t) {
  let n = { ...t, ...hd({ url: String(e) }), signal: AbortSignal.timeout(z) };
  try {
    return await j(e, n);
  } catch (r) {
    $wt(r, e);
  }
}
async function kEr(e) {
  let t = e.endsWith("/") ? e : e + "/";
  if (!URL.canParse(".well-known/openid-configuration", t))
    throw new A(
      `XAA IdP: OIDC discovery failed: issuer is not a valid URL: ${Pf(e)}`,
      "XAA IdP: OIDC discovery failed: issuer is not a valid URL",
    );
  let n = new URL(".well-known/openid-configuration", t),
    r = await v(n, { headers: { Accept: "application/json" } });
  if (!r.ok) throw Error(`XAA IdP: OIDC discovery failed: HTTP ${r.status} at ${Pf(n.href)}`);
  let o;
  try {
    o = await r.json();
  } catch {
    throw Error(
      `XAA IdP: OIDC discovery returned non-JSON at ${Pf(n.href)} (captive portal or proxy?)`,
    );
  }
  let i = JVn.safeParse(o);
  if (!i.success) throw Error(`XAA IdP: invalid OIDC metadata: ${i.error.message}`);
  if (!URL.canParse(i.data.token_endpoint) || new URL(i.data.token_endpoint).protocol !== "https:")
    throw Error(`XAA IdP: refusing non-HTTPS token endpoint: ${Pf(i.data.token_endpoint)}`);
  return i.data;
}
function O(e) {
  let t = e.split(".");
  if (t.length !== 3) return;
  try {
    let n = te(Buffer.from(t[1], "base64url").toString("utf-8"));
    return typeof n.exp === "number" ? n.exp : void 0;
  } catch {
    return;
  }
}
function q(e, t, n, r) {
  let o = null,
    i = null,
    f = null,
    g = () => {
      if ((o?.removeAllListeners(), o?.on("error", () => {}), o?.close(), (o = null), i))
        clearTimeout(i), (i = null);
      if (n && f) n.removeEventListener("abort", f), (f = null);
    };
  return new Promise((h, I) => {
    let P = !1,
      b = (a, c) => {
        if (P) return;
        (P = !0), g(), h({ code: a, iss: c });
      },
      m = (a) => {
        if (P) return;
        (P = !0), g(), I(a);
      };
    if (n) {
      if (((f = () => m(Error("XAA IdP: login cancelled"))), n.aborted)) {
        f();
        return;
      }
      n.addEventListener("abort", f, { once: !0 });
    }
    (o = F((a, c) => {
      let p = M(a.url || "", !0);
      if (p.pathname !== "/callback") {
        c.writeHead(404), c.end();
        return;
      }
      let u = p.query.code,
        T = p.query.state,
        k = p.query.error,
        R = wEr(p.query.iss);
      if (k) {
        let C = p.query.error_description;
        c.writeHead(400, { "Content-Type": "text/html" }),
          c.end(
            $1e({
              ok: !1,
              heading: "Sign-in failed",
              message: "Close this tab and try again from Claude Code.",
              detail: `${k}: ${C ?? ""}`,
            }),
          ),
          m(Error(`XAA IdP: ${k}${C ? ` \u2014 ${C}` : ""}`));
        return;
      }
      if (T !== t) {
        c.writeHead(400, { "Content-Type": "text/html" }),
          c.end(
            $1e({
              ok: !1,
              heading: "Sign-in failed",
              message: "State mismatch. Close this tab and try again.",
            }),
          ),
          m(Error("XAA IdP: state mismatch (possible CSRF)"));
        return;
      }
      if (!u) {
        c.writeHead(400, { "Content-Type": "text/html" }),
          c.end(
            $1e({
              ok: !1,
              heading: "Sign-in failed",
              message: "No authorization code received. Close this tab and try again.",
            }),
          ),
          m(Error("XAA IdP: callback missing code"));
        return;
      }
      c.writeHead(200, { "Content-Type": "text/html" }),
        c.end(
          $1e({
            ok: !0,
            heading: "Sign-in complete",
            message: "You can close this tab and return to Claude Code.",
          }),
        ),
        b(u, R);
    })),
      o.on("error", (a) => {
        if (a.code === "EADDRINUSE") {
          let c = E() === "windows" ? `netstat -ano | findstr :${e}` : `lsof -ti:${e} -sTCP:LISTEN`;
          m(
            Error(
              `XAA IdP: callback port ${e} is already in use. Run \`${c}\` to find the holder.`,
            ),
          );
        } else m(Error(`XAA IdP: callback server failed: ${a.message}`));
      }),
      o.listen(e, "127.0.0.1", () => {
        try {
          r();
        } catch (a) {
          m(H(a));
        }
      }),
      o.unref(),
      (i = setTimeout((a) => a(Error("XAA IdP: login timed out")), N, m)),
      i.unref();
  });
}
async function lji(e) {
  return ps("mcp_xaa_idp_login", async () => {
    let { idpIssuer: t, idpClientId: n } = e,
      r = await bEr(t);
    if (r) return (Ge("xaa", `Using cached id_token for ${Pf(t)}`), r);
    Ge("xaa", `No cached id_token for ${Pf(t)}; starting OIDC login`);
    let o = await kEr(t),
      i = e.callbackPort ?? (await XCs()),
      f = `http://localhost:${i}/callback`,
      g = U(32).toString("base64url"),
      h = { client_id: n, ...(e.idpClientSecret && { client_secret: e.idpClientSecret }) },
      { authorizationUrl: I, codeVerifier: P } = await uji(t, {
        metadata: o,
        clientInformation: h,
        redirectUrl: f,
        scope: "openid",
        state: g,
      }),
      b = await q(i, g, e.abortSignal, () => {
        if ((e.onAuthorizationUrl(I.toString()), !e.skipBrowserOpen))
          Ge("xaa", "Opening browser to IdP authorization endpoint"), kd(I.toString());
      }),
      m = {
        metadata: o,
        clientInformation: h,
        authorizationCode: b.code,
        codeVerifier: P,
        redirectUri: f,
        fetchFn: v,
      },
      a;
    try {
      a = await fji(t, { ...m, iss: b.iss });
    } catch (u) {
      if (
        !(u instanceof Net) ||
        u.kind !== "authorization_response" ||
        u.expected === void 0 ||
        !kj()
      )
        throw u;
      l("tengu_mcp_oauth_iss_compat", {
        reason: u.received === void 0 ? w("absent") : w("differs"),
        authMethod: w("xaa"),
      }),
        Ge(
          "xaa",
          `Issuer mismatch in the IdP's authorization response (expected ${y(Pf(u.expected).slice(0, 100))}, received ${u.received === void 0 ? "no issuer" : y(Pf(u.received).slice(0, 100))}). Sign-in continues, because MCP_SDK_GENERATION=v1 turns this check off.`,
        ),
        (a = await fji(t, { ...m, iss: u.expected }));
    }
    if (!a.id_token) throw Error("XAA IdP: token response missing id_token (check scope=openid)");
    let c = O(a.id_token),
      p = c ? c * 1000 : Date.now() + (a.expires_in ?? 3600) * 1000;
    try {
      await _(t, a.id_token, p),
        Ge("xaa", `Cached id_token for ${Pf(t)} (expires ${new Date(p).toISOString()})`);
    } catch (u) {
      Ge("xaa", `id_token cache write failed: ${d(u)}`);
    }
    return a.id_token;
  });
}
export { wEr, XCs, vxo, bEr, T2d, JCs, A2d, QCs, C2d, kEr, lji };
