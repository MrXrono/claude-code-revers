// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { n8 } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { QO, kn, S, Ve, _e, F$, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tlo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Zie } from "/$bunfs/root/chunk-vsyqv80r.js";
import { zj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class PFi {
  #t;
  constructor(e) {
    this.#t = e;
  }
  reveal() {
    return this.#t;
  }
  toString() {
    return "[REDACTED:gh-token]";
  }
  toJSON() {
    return "[REDACTED:gh-token]";
  }
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return "[REDACTED:gh-token]";
  }
}
async function OFi(e, n) {
  let r;
  try {
    r = await Qt.post(
      "/v1/code/github/import-token",
      { token: e.reveal() },
      {
        headers: { "anthropic-beta": tlo.header },
        auth: "teleport-org",
        timeout: 15000,
        validateStatus: () => !0,
        credentials: n,
      },
    );
  } catch (d) {
    if (Sd(d)) {
      t(`import-token network error: ${d.code ?? "unknown"}`, { level: "error" });
      let l = Zie(d);
      return { ok: !1, error: { kind: "network", ...(l && { sslHint: l }) } };
    }
    return { ok: !1, error: { kind: "not_signed_in" } };
  }
  if (!r.ok) return { ok: !1, error: { kind: "not_signed_in" } };
  if (r.status === 200) return { ok: !0, result: r.data };
  if (r.status === 400) {
    let d = n8(zj(r.data) ?? "");
    return { ok: !1, error: { kind: "invalid_token", ...(d && { message: d }) } };
  }
  if (r.status === 401) return { ok: !1, error: { kind: "not_signed_in" } };
  return (
    t(`import-token returned ${r.status}`, { level: "error" }),
    { ok: !1, error: { kind: "server", status: r.status } }
  );
}
async function kSl(e) {
  try {
    return (await F$(e, !1), !0);
  } catch {
    return !1;
  }
}
async function h(e, { timeout: n, isBackground: r }) {
  try {
    let d = await Qt.get("/api/oauth/organizations/:orgUUID/sync/github/auth", {
      auth: "teleport-org",
      timeout: n,
      isBackground: r,
      validateStatus: () => !0,
      credentials: e,
    });
    if (!d.ok || d.status !== 200) return null;
    let l = d.data?.auth_source;
    return {
      isAuthenticated: d.data?.is_authenticated === !0,
      authSource: l === "oauth" || l === "cli_import" ? l : null,
    };
  } catch {
    return null;
  }
}
async function IFi(e) {
  let n = await h(e, { timeout: 1e4, isBackground: !1 });
  return n?.isAuthenticated ? n.authSource : null;
}
async function g(e) {
  let n = await h(e, { timeout: 3000, isBackground: !0 });
  if (n === null) return (a("api_github_connection_status", "request_failed"), "unknown");
  return (c("api_github_connection_status"), n.isAuthenticated ? "connected" : "not_connected");
}
function Wmt() {
  return `${mn().CLAUDE_AI_ORIGIN}/code`;
}
class k {
  inFlight = void 0;
  status = void 0;
  generation = 0;
  async read(e, n) {
    if ((this.seedFromPersisted(), this.inFlight)) await this.inFlight;
    else if (!m()) await this.fetch(e, n);
    return this.status ?? "unknown";
  }
  peek(e, n) {
    if ((this.seedFromPersisted(), this.status === void 0 && !this.inFlight && !m()))
      this.fetch(e, n);
    return this.status;
  }
  markConnected(e) {
    this.generation++, (this.inFlight = void 0), (this.status = "connected"), p("connected", e);
  }
  clear() {
    this.generation++, (this.inFlight = void 0), (this.status = void 0);
  }
  seedFromPersisted() {
    if (this.status !== void 0 || this.inFlight) return;
    let e = b();
    if (e) this.status = C(_e(), e);
  }
  fetch(e, n) {
    let r = this.generation,
      d = g(e).then(
        (l) => {
          this.settle(r, l, n);
        },
        (l) => {
          i(l), this.settle(r, "unknown", n);
        },
      );
    return ((this.inFlight = d), d);
  }
  settle(e, n, r) {
    if (e !== this.generation) return;
    if (((this.inFlight = void 0), n === "unknown")) {
      this.status ??= n;
      return;
    }
    (this.status = n), p(n, r);
  }
}
var VAe = new W(() => new k());
function m() {
  return S("tengu_cheerful_horizon", !1);
}
var _ = f(() => u({ accountUuid: o(), orgUuid: o(), status: j(["connected", "not_connected"]) }));
function b() {
  let e = kn();
  if (!e?.organizationUuid) return;
  let n = s.CLAUDE_CODE_ORGANIZATION_UUID;
  if (n && n !== e.organizationUuid) return;
  if (QO() !== "store") return;
  return { accountUuid: e.accountUuid, orgUuid: e.organizationUuid };
}
function C(e, n) {
  let r = _().safeParse(e.githubWebConnectionStatusCache);
  if (!r.success || r.data.accountUuid !== n.accountUuid || r.data.orgUuid !== n.orgUuid) return;
  return r.data.status;
}
function p(e, n) {
  let r = b();
  if (!r) return;
  Ve((d) => (C(d, r) === e ? d : { ...d, githubWebConnectionStatusCache: { ...r, status: e } }), n);
}
export { PFi, OFi, kSl, IFi, Wmt, VAe };
