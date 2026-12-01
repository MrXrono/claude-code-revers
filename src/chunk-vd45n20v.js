// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { SFi, wFi } from "/$bunfs/root/chunk-ngthkcj8.js";
import { Iee, yFi, _Fi } from "/$bunfs/root/chunk-bzvgcnjk.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
class jBn {
  connection;
  openPage;
  store = Br({ state: "discovering" });
  status = this.store;
  generation = 0;
  accountUuid;
  endpoints;
  signIn;
  constructor(n, t) {
    this.connection = n;
    this.openPage = t;
  }
  start() {
    let n = ++this.generation;
    this.signIn?.cancel(),
      this.store.setState(() => ({ state: "discovering" })),
      SFi(this.connection)
        .then((t) => {
          if (n === this.generation) this.accountUuid = t;
          return yFi(this.connection.oidc);
        })
        .then(
          (t) => {
            if (n !== this.generation) return;
            this.endpoints = t;
            let i = new URL(t.authorizationEndpoint).host,
              e = new URL(t.tokenEndpoint).host;
            this.store.setState(() => ({
              state: "ready",
              signInHost: i,
              ...(e !== i && { tokenHost: e }),
              gatewayHost: new URL(this.connection.gatewayUrl).host,
            }));
          },
          (t) => this.fail(n, t),
        )
        .catch((t) => this.fail(n, t));
  }
  confirm() {
    let n = this.endpoints,
      t = this.accountUuid;
    if (this.store.getState().state !== "ready" || n === void 0 || t === void 0) return;
    this.store.setState(() => ({ state: "opening" }));
    let i = this.generation;
    _Fi(this.connection.oidc, n)
      .then(
        async (e) => {
          if (i !== this.generation) {
            e.tokens.catch(() => {
              return;
            }),
              e.cancel();
            return;
          }
          (this.signIn = e),
            this.store.setState(() => ({ state: "waiting", authorizationUrl: e.authorizationUrl })),
            this.openPage(e.authorizationUrl);
          let o = await e.tokens;
          if (i !== this.generation) return;
          this.store.setState(() => ({ state: "saving" }));
          let { signedInAs: s } = await wFi(this.connection, n, o, Date.now(), t);
          (this.generation += 1),
            c("hybrid_gateway_idp_sign_in"),
            this.store.setState(() => ({ state: "done", signedInAs: s }));
        },
        (e) => this.fail(i, e),
      )
      .catch((e) => this.fail(i, e));
  }
  cancel() {
    let { state: n } = this.store.getState();
    if (n === "saving" || n === "done" || n === "cancelled") return;
    if (n !== "error") a("hybrid_gateway_idp_sign_in", "cancelled");
    (this.generation += 1),
      this.signIn?.cancel(),
      this.store.setState(() => ({ state: "cancelled" }));
  }
  fail(n, t) {
    if (n !== this.generation) return;
    m("hybrid_gateway_idp_sign_in", t instanceof Iee ? t.failure : "unknown"),
      this.store.setState(() => ({
        state: "error",
        message:
          t instanceof Iee
            ? t.message
            : "Claude Code could not sign in to your organization's gateway. Try again.",
      }));
  }
}
export { jBn };
