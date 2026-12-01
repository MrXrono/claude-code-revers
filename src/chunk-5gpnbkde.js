// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-9w8wt5by.js";
import "/$bunfs/root/chunk-sxt4kt11.js";
import "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  d$e,
  we,
  sdo,
  Ar,
  as,
  ZJr,
  un,
  Tt,
  eu,
  Hn,
  OLn,
  Loi,
  Fm,
} from "/$bunfs/root/chunk-zxah9n14.js";
Fm();
var r = sdo()
    .superRefine((e, o) => {
      if (!URL.canParse(e))
        return (o.addIssue({ code: OLn.custom, message: "URL must be parseable", fatal: !0 }), d$e);
    })
    .refine(
      (e) => {
        let o = new URL(e);
        return o.protocol !== "javascript:" && o.protocol !== "data:" && o.protocol !== "vbscript:";
      },
      { message: "URL cannot use javascript:, data:, or vbscript: scheme" },
    ),
  C = eu({
    resource: we().url(),
    authorization_servers: un(r).optional(),
    jwks_uri: we().url().optional(),
    scopes_supported: un(we()).optional(),
    bearer_methods_supported: un(we()).optional(),
    resource_signing_alg_values_supported: un(we()).optional(),
    resource_name: we().optional(),
    resource_documentation: we().optional(),
    resource_policy_uri: we().url().optional(),
    resource_tos_uri: we().url().optional(),
    tls_client_certificate_bound_access_tokens: as().optional(),
    authorization_details_types_supported: un(we()).optional(),
    dpop_signing_alg_values_supported: un(we()).optional(),
    dpop_bound_access_tokens_required: as().optional(),
  }),
  U = eu({
    issuer: we(),
    authorization_endpoint: r,
    token_endpoint: r,
    registration_endpoint: r.optional(),
    scopes_supported: un(we()).optional(),
    response_types_supported: un(we()),
    response_modes_supported: un(we()).optional(),
    grant_types_supported: un(we()).optional(),
    token_endpoint_auth_methods_supported: un(we()).optional(),
    token_endpoint_auth_signing_alg_values_supported: un(we()).optional(),
    service_documentation: r.optional(),
    revocation_endpoint: r.optional(),
    revocation_endpoint_auth_methods_supported: un(we()).optional(),
    revocation_endpoint_auth_signing_alg_values_supported: un(we()).optional(),
    introspection_endpoint: we().optional(),
    introspection_endpoint_auth_methods_supported: un(we()).optional(),
    introspection_endpoint_auth_signing_alg_values_supported: un(we()).optional(),
    code_challenge_methods_supported: un(we()).optional(),
    client_id_metadata_document_supported: as().optional(),
  }),
  S = eu({
    issuer: we(),
    authorization_endpoint: r,
    token_endpoint: r,
    userinfo_endpoint: r.optional(),
    jwks_uri: r,
    registration_endpoint: r.optional(),
    scopes_supported: un(we()).optional(),
    response_types_supported: un(we()),
    response_modes_supported: un(we()).optional(),
    grant_types_supported: un(we()).optional(),
    acr_values_supported: un(we()).optional(),
    subject_types_supported: un(we()),
    id_token_signing_alg_values_supported: un(we()),
    id_token_encryption_alg_values_supported: un(we()).optional(),
    id_token_encryption_enc_values_supported: un(we()).optional(),
    userinfo_signing_alg_values_supported: un(we()).optional(),
    userinfo_encryption_alg_values_supported: un(we()).optional(),
    userinfo_encryption_enc_values_supported: un(we()).optional(),
    request_object_signing_alg_values_supported: un(we()).optional(),
    request_object_encryption_alg_values_supported: un(we()).optional(),
    request_object_encryption_enc_values_supported: un(we()).optional(),
    token_endpoint_auth_methods_supported: un(we()).optional(),
    token_endpoint_auth_signing_alg_values_supported: un(we()).optional(),
    display_values_supported: un(we()).optional(),
    claim_types_supported: un(we()).optional(),
    claims_supported: un(we()).optional(),
    service_documentation: we().optional(),
    claims_locales_supported: un(we()).optional(),
    ui_locales_supported: un(we()).optional(),
    claims_parameter_supported: as().optional(),
    request_parameter_supported: as().optional(),
    request_uri_parameter_supported: as().optional(),
    require_request_uri_registration: as().optional(),
    op_policy_uri: r.optional(),
    op_tos_uri: r.optional(),
    client_id_metadata_document_supported: as().optional(),
  }),
  k = Tt({ ...S.shape, ...U.pick({ code_challenge_methods_supported: !0 }).shape }),
  v = Tt({
    access_token: we(),
    id_token: we().optional(),
    token_type: we(),
    expires_in: Loi().optional(),
    scope: we().optional(),
    refresh_token: we().optional(),
  }).strip(),
  b = Tt({ error: we(), error_description: we().optional(), error_uri: we().optional() }),
  x = r.optional().or(
    Hn("").transform(() => {
      return;
    }),
  ),
  T = Tt({
    redirect_uris: un(r),
    token_endpoint_auth_method: we().optional(),
    grant_types: un(we()).optional(),
    response_types: un(we()).optional(),
    client_name: we().optional(),
    client_uri: r.optional(),
    logo_uri: x,
    scope: we().optional(),
    contacts: un(we()).optional(),
    tos_uri: x,
    policy_uri: we().optional(),
    jwks_uri: r.optional(),
    jwks: ZJr().optional(),
    software_id: we().optional(),
    software_version: we().optional(),
    software_statement: we().optional(),
  }).strip(),
  O = Tt({
    client_id: we(),
    client_secret: we().optional(),
    client_id_issued_at: Ar().optional(),
    client_secret_expires_at: Ar().optional(),
  }).strip(),
  P = T.merge(O),
  j = Tt({ error: we(), error_description: we().optional() }).strip(),
  W = Tt({ token: we(), token_type_hint: we().optional() }).strip();
class t extends Error {
  constructor(e, o) {
    super(e);
    (this.errorUri = o), (this.name = this.constructor.name);
  }
  toResponseObject() {
    let e = { error: this.errorCode, error_description: this.message };
    if (this.errorUri) e.error_uri = this.errorUri;
    return e;
  }
  get errorCode() {
    return this.constructor.errorCode;
  }
}
class u extends t {}
u.errorCode = "invalid_request";
class n extends t {}
n.errorCode = "invalid_client";
class s extends t {}
s.errorCode = "invalid_grant";
class a extends t {}
a.errorCode = "unauthorized_client";
class l extends t {}
l.errorCode = "unsupported_grant_type";
class d extends t {}
d.errorCode = "invalid_scope";
class h extends t {}
h.errorCode = "access_denied";
class i extends t {}
i.errorCode = "server_error";
class p extends t {}
p.errorCode = "temporarily_unavailable";
class _ extends t {}
_.errorCode = "unsupported_response_type";
class f extends t {}
f.errorCode = "unsupported_token_type";
class w extends t {}
w.errorCode = "invalid_token";
class m extends t {}
m.errorCode = "method_not_allowed";
class g extends t {}
g.errorCode = "too_many_requests";
class c extends t {}
c.errorCode = "invalid_client_metadata";
class y extends t {}
y.errorCode = "insufficient_scope";
class z extends t {}
z.errorCode = "invalid_target";
var M = {
  [u.errorCode]: u,
  [n.errorCode]: n,
  [s.errorCode]: s,
  [a.errorCode]: a,
  [l.errorCode]: l,
  [d.errorCode]: d,
  [h.errorCode]: h,
  [i.errorCode]: i,
  [p.errorCode]: p,
  [_.errorCode]: _,
  [f.errorCode]: f,
  [w.errorCode]: w,
  [m.errorCode]: m,
  [g.errorCode]: g,
  [c.errorCode]: c,
  [y.errorCode]: y,
  [z.errorCode]: z,
};
class R extends Error {
  constructor(e, o) {
    super(`Streamable HTTP error: ${o}`);
    this.code = e;
  }
}
var E = new Set([
  "ClaudeAiProxyBearerRejectedError",
  "McpAuthError",
  "McpError",
  "McpResponseSchemaError",
  "McpToolCallError",
  "ProtocolError",
  "SdkError",
  "SdkHttpError",
  "StreamableHTTPError",
  "TelemetrySafeError",
]);
function me(e) {
  if (e instanceof DOMException) return e.name === "TimeoutError";
  if (!(e instanceof Error)) return !1;
  if (e instanceof A) return !0;
  if (e instanceof R) return !0;
  if (
    (("errorCode" in e && typeof e.errorCode === "string") ||
      ("code" in e && typeof e.code === "string")) &&
    /^HTTP 40[13]\b/.test(e.message)
  )
    return !0;
  let o = e.name !== "Error" ? e.name : (e.constructor?.name ?? "");
  return E.has(o);
}
export { me as isExpectedMcpCallError };
