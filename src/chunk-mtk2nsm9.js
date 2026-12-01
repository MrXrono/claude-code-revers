// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { rI } from "/$bunfs/root/chunk-spph224x.js";
import { zZr } from "/$bunfs/root/chunk-b0jn06n8.js";
import { _k } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Grn } from "/$bunfs/root/chunk-thwpbw5q.js";
import { nV } from "/$bunfs/root/chunk-dev1xgxz.js";
import { Bv } from "/$bunfs/root/chunk-4wh4gv70.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var a = Et(nV());
var c = _k(),
  d = rI(),
  l = Bv(),
  u = nV(),
  S = Grn();
var g = (e) => `AWS_BEARER_TOKEN_${e.replace(/[\s-]/g, "_").toUpperCase()}`;
var r = g;
var s = Et(Bv()),
  jZr =
    ({ logger: e, signingName: n } = {}) =>
    async () => {
      if ((e?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !n))
        throw new s.TokenProviderError(
          "Please pass 'signingName' to compute environment variable key",
          { logger: e },
        );
      let t = r(n);
      if (!(t in process.env))
        throw new s.TokenProviderError(`Token not present in '${t}' environment variable`, {
          logger: e,
        });
      let o = { token: process.env[t] };
      return (a.setTokenFeature(o, "BEARER_SERVICE_ENV_VARS", "3"), o);
    };
var i = Et(Bv());
var WZr = (e = {}) =>
  i.memoize(
    i.chain(zZr(e), async () => {
      throw new i.TokenProviderError("Could not load token from any providers", !1);
    }),
    (n) => n.expiration !== void 0 && n.expiration.getTime() - Date.now() < 300000,
    (n) => n.expiration !== void 0,
  );
export { jZr, WZr };
