// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { AM } from "/$bunfs/root/chunk-j1694q4f.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { lTe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { D$, fo, iw, B4, rp, bc } from "/$bunfs/root/chunk-jcvt2azr.js";
import { $9o } from "/$bunfs/root/chunk-tpyp1wbj.js";
import { cb } from "/$bunfs/root/chunk-x9w33qz0.js";
import { IHe, gYe, Bte } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { lm } from "/$bunfs/root/chunk-tn1s37v6.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var p =
    " \u2014 run `claude auth login` to refresh your session, or verify ANTHROPIC_BASE_URL matches your login environment",
  h =
    "Self-hosted runner tools need your claude.ai login, and Claude Code didn't send it to the configured API address because your administrator set an API key helper. Ask your administrator to remove the key helper or to use Anthropic's API address.";
class a extends Error {
  status;
  constructor(e, t) {
    super(t);
    (this.name = "SelfHostedRunnerApiError"), (this.status = e);
  }
}
var yVt = 8080;
function f() {
  let { getAPIProvider: e } = import.meta.require("/$bunfs/root/chunk-43gy6gcj.js");
  if (e() !== "firstParty")
    throw new a(
      403,
      "Self-hosted runner management is only available on the first-party Anthropic API provider.",
    );
}
var m =
  "Not logged in. Environment-management endpoints require the operator OAuth session \u2014 run `claude auth login`, then re-invoke this tool. (`ANTHROPIC_API_KEY` will not work for these endpoints.)";
function u4e() {
  let e = s.ANTHROPIC_BASE_URL?.replace(/\/+$/, "");
  if (e) return e;
  return mn().BASE_API_URL;
}
function xll() {
  return mn().CLAUDE_AI_ORIGIN;
}
async function w(e, t = u4e()) {
  if ((f(), D$(t))) throw new a(403, new cb("organization_gateway").message);
  let n = import.meta.require("/$bunfs/root/chunk-3ddbfq28.js");
  if (n.isConsoleProfileSessionsCredential()) {
    let u = await n.sessionsApiAccessToken(!0);
    if (!u) throw new a(401, n.cloudSessionsSignInRefusal());
    return u;
  }
  await bc({ credentials: e }).catch(() => {});
  let o = ae() && e !== void 0 ? (await rp(e))?.accessToken : fo()?.accessToken;
  if (!o) throw new a(401, m);
  if (IHe(t, !0)) {
    let u = await iw(e);
    if ((u === "env" || u === "fd") && !AM() && !B4() && fo()?.accessToken === o) return o;
    let d = gYe();
    throw new a(403, d === "admin" ? h : new cb(d).message);
  }
  return o;
}
function hPt(e) {
  return { ui: e };
}
async function zpt(e, t, n, o, u) {
  await Bte({ url: u4e(), signal: o }), f();
  let d = u4e(),
    c = await w(u, d);
  if (u4e() !== d) return zpt(e, t, n, o, u);
  if ($9o(c)) throw new a(401, m);
  let r = await On.request({
    method: e,
    url: `${u4e()}${t}`,
    data: n,
    headers: {
      Authorization: `Bearer ${c}`,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    timeout: 20000,
    signal: o,
    validateStatus: (i) => i < 500,
  }).catch((i) => {
    if (On.isAxiosError(i) && !On.isCancel(i) && i.response === void 0)
      throw new a(0, `${e} ${t}: ${i.message}`);
    throw i;
  });
  if (r.status >= 400) {
    let i = r.data?.error?.message ?? y(r.data),
      l = `HTTP ${r.status} ${e} ${t}: ${i}`;
    if ([401, 403, 404, 409, 429].includes(r.status)) {
      let g = r.status === 401 || r.status === 403 ? p : "";
      throw new a(r.status, l + g);
    }
    throw Error(l);
  }
  return r.data;
}
function FAe(e, t) {
  return { tool_use_id: e, type: "tool_result", content: lm(y(t)) };
}
function Rpe(e) {
  let t = lTe(e);
  if (t !== null) return t;
  return Object.entries(e)
    .filter(([, n]) => n !== void 0)
    .map(([n, o]) => `${n}=${typeof o === "string" ? o : y(o)}`)
    .join(" ");
}
export { yVt, u4e, xll, hPt, zpt, FAe, Rpe };
