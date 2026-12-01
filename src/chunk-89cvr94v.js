// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, XCt } from "/$bunfs/root/chunk-j1694q4f.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rXe } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { vz, vri } from "/$bunfs/root/chunk-nkhw0hes.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { li, bV, qfo, IWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { KLa, I7 } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { mdt } from "/$bunfs/root/chunk-jw8ngna0.js";
var ido = {
    held: () => bV().gatewaySignIn.auth,
    hold: (e) => {
      if (e !== null && rXe(e.jwt)) XCt(vz(new URL(e.url)));
      qfo(e);
    },
    refreshInFlight: () => bV().gatewaySignIn.refreshInFlight,
    setRefreshInFlight: (e) => {
      bV().gatewaySignIn.refreshInFlight = e;
    },
    storageKey: "hybridGatewayAuth",
    replacedTokens: () => (bV().gatewaySignIn.replacedTokens ??= new Set()),
  },
  s = "Claude Code did not send this request.",
  g = `${s} Your organization sends Claude Code's requests through its gateway, which you aren't signed in to, and /login can't offer that sign-in here`;
function L$d(e) {
  return e === void 0 ? `${g}.` : `${g}: ${e}`;
}
function u() {
  let e = vri();
  return e !== void 0 && !e.startsWith(g);
}
function f() {
  return new mdt(vri() ?? L$d(), "signin_required");
}
function H$d() {
  if (!u()) return;
  return ye()
    ? ". Signing in again needs an interactive session: start `claude` in a terminal, run /login and sign in to the gateway. Then run this again."
    : " \xB7 Run /login to sign in to it again";
}
function l() {
  let e = H$d();
  return e === void 0
    ? f()
    : new mdt(
        `${s} Your sign-in to your organization's gateway has expired${e}`,
        "session_expired",
      );
}
function a(e, n) {
  let t = li();
  return (
    t !== null &&
    typeof n.organizationUuid === "string" &&
    n.organizationUuid.toLowerCase() === t.toLowerCase() &&
    n.url === e.url
  );
}
async function j6d(e, n) {
  let t = IWt();
  if (t === void 0 || t.areOffLimits())
    throw new A(
      `${s} Your organization sends Claude Code's requests through its gateway, and this process may not use the sign-ins that this computer keeps \xB7 Start \`claude\` in a terminal instead`,
      "The stored sign-in at the organization's gateway is off limits",
    );
  let i = ido.held();
  if (n || i === null || !a(e, i) || i.expiresAt - Date.now() < KLa)
    await h(e), await I7(void 0, { force: n && ido.held() === i }, ido);
  let r = ido.held();
  if (r === null || typeof r.jwt !== "string" || !r.jwt || !a(e, r)) throw f();
  if (!(r.expiresAt > Date.now())) throw l();
  return r.jwt;
}
function zLa(e) {
  let n = ido.held();
  return n !== null && a(e, n) && n.expiresAt > Date.now() ? n.jwt : void 0;
}
async function h(e) {
  let n = bV().gatewaySignIn,
    { auth: t, heldAt: i } = n,
    r = Vo();
  r.invalidateCache?.({ keepForFailedRead: !0 });
  let d = await (r.readAsyncStrict?.(void 0, { inaccessibleAs: "failureIfTransient" }) ??
    r.readAsync());
  if (n.heldAt !== i) return;
  if (((n.readFailed = d === _i), d === _i)) {
    if (t !== null && a(e, t)) return;
    throw new A(
      `${s} It could not read your saved sign-in to your organization's gateway \xB7 Try again in a moment`,
      "The stored sign-in at the organization's gateway could not be read",
    );
  }
  let o = d?.hybridGatewayAuth;
  if (!o || !a(e, o)) {
    qfo(null);
    return;
  }
  if (o.jwt !== t?.jwt && !n.replacedTokens?.has(o.jwt)) ido.hold(o);
}
function W6d(e, n) {
  if (IWt()?.areOffLimits() !== !1)
    return "Not read in this session, which does not use saved sign-ins";
  let t = ido.held() ?? Vo().read()?.hybridGatewayAuth,
    i = t && a(e, t) ? t : void 0;
  if (i !== void 0 && (i.expiresAt > n || i.idpRefreshToken))
    return `Signed in${i.email ? ` as ${i.email}` : ""}`;
  if (!t && bV().gatewaySignIn.readFailed)
    return "The saved sign-in could not be read \xB7 Try again in a moment";
  return `${i === void 0 ? "No saved sign-in found" : "Expired"} \xB7 ${u() ? "Run /login" : "/login can't offer this sign-in here"}`;
}
export { ido, L$d, H$d, j6d, zLa, W6d };
