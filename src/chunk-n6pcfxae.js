// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, STe, T, M, ce, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { zJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { nvt } from "/$bunfs/root/chunk-wmezjsmf.js";
import { Wp } from "/$bunfs/root/chunk-mf6byc4a.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { OK, Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Df } from "/$bunfs/root/chunk-k7e28v9r.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function S(e) {
  if (!Array.isArray(e?.files) || !Array.isArray(e.documents)) return e;
  let n = new Set(e.documents.map((d) => d.file_name)),
    r = new Set([...n, ...e.files.map((d) => d.file_name)]),
    i = e.files
      .toReversed()
      .map((d) => {
        let m = d.file_name;
        if (!m || !n.has(m)) return (n.add(m), d);
        let P = m.lastIndexOf("."),
          w = P > m.lastIndexOf("/") + 1 ? P : m.length,
          A = d.file_uuid.replaceAll("-", ""),
          x = `${m.slice(0, w)} (${A.slice(-8)})${m.slice(w)}`,
          k = r.has(x) ? `${m.slice(0, w)} (${A})${m.slice(w)}` : x;
        return (r.add(k), { ...d, file_name: k, stored_name: m });
      })
      .toReversed(),
    s = U(i, (d) => d.stored_name !== void 0);
  if (s === 0) return e;
  return (l("tengu_projects_namesake_uploads", { count: s }), { ...e, files: i });
}
var E = 30000,
  O = "/v2/ccr-sessions/-/chat-project";
function O8() {
  return Df() !== null;
}
async function p(e, n, r, i, s) {
  let d = await Qt.post(
    O,
    { op: e, ...n },
    {
      host: zJe() !== void 0 && OK() ? "ccr-gateway" : "api",
      auth: "session-jwt",
      timeout: E,
      validateStatus: () => !0,
      signal: i,
      maxContentLength: s,
    },
  );
  if (d.ok && d.status >= 300) throw new UF(r, d.status, B(d.data), z(d.data), F(d.response));
  return g(d, r);
}
function LAr(e) {
  return e instanceof UF && e.status === 400 && e.body === "unknown op";
}
function Pzi(e) {
  return (
    e instanceof UF &&
    e.status === 400 &&
    typeof e.body === "string" &&
    e.body.startsWith("consistency and base_content_sha256 are switched off")
  );
}
function z(e) {
  return e !== null &&
    typeof e === "object" &&
    "error_code" in e &&
    typeof e.error_code === "string" &&
    e.error_code !== ""
    ? e.error_code
    : void 0;
}
function B(e) {
  if (e === null || typeof e !== "object" || !("error" in e) || typeof e.error !== "string")
    return e;
  let n = z(e);
  return n === void 0 ? e.error : `${e.error} (${n})`;
}
function _(e, n) {
  return {
    auth: "teleport-org",
    timeout: E,
    headers: { "anthropic-beta": Wp },
    validateStatus: () => !0,
    signal: e,
    credentials: n,
  };
}
function h(e, n) {
  return `/api/organizations/:orgUUID/projects/${encodeURIComponent(e)}${n}`;
}
async function w6t(e, n, r, i) {
  if (O8()) return S(await p("detail", { asked_ahead: i }, "get project detail", n));
  let s = await Qt.get(h(e, "/detail"), _(n, r));
  return S(g(s, "get project detail"));
}
var v = f(() =>
  u({
    organization_uuid: STe().optional(),
    documents: I(u({ uuid: o(), content_salted_sha256: o().regex(gh).nullable() })),
    reason: j(["flag_off", "timed_out", "too_many", "too_large", "other"])
      .catch("other")
      .optional(),
  }),
);
async function CAl(e) {
  let {
    organization_uuid: n,
    documents: r,
    reason: i,
  } = v().parse(await p("doc-hashes", {}, "get doc hashes", e));
  if (i !== void 0) return { reason: i };
  if (n === void 0) throw Error("The doc hashes came without organization_uuid");
  return { organizationUuid: n, salted: new Map(r.map((s) => [s.uuid, s.content_salted_sha256])) };
}
async function HPo(e, n, r, i, s, d = !1) {
  if (O8()) {
    let P = { doc_uuid: n };
    if (d)
      try {
        return await p("read-doc", { ...P, consistency: "strong" }, "read doc", r, s);
      } catch (w) {
        if (!Pzi(w)) throw w;
      }
    return p("read-doc", P, "read doc", r, s);
  }
  let m = await Qt.get(h(e, `/docs/${encodeURIComponent(n)}`), { ..._(r, i), maxContentLength: s });
  return g(m, "read doc");
}
async function RAl(e, n, r) {
  return p(r ? "folder-docs" : "read-docs", {}, "read docs", e, n);
}
async function HAr(e, n, r, i, s) {
  if (O8()) return p("read-file", { file_uuid: n }, "read file", r, s);
  let d = await Qt.get(h(e, `/files/${encodeURIComponent(n)}/extracted`), {
    ..._(r, i),
    maxContentLength: s,
  });
  return g(d, "read file");
}
var bxs = 20971520,
  b6t = 262144,
  C = Math.ceil((bxs * 4) / 3) + 65536;
async function xAl(e, n, r, i) {
  if (O8()) return p("read-file-raw", { file_uuid: n }, "download file", r, C);
  let s = await Qt.get(h(e, `/files/${encodeURIComponent(n)}/raw`), {
    ..._(r, i),
    maxContentLength: C,
  });
  return g(s, "download file");
}
var L = 4194304;
async function H(e, n, r) {
  if (O8()) throw new UF("read project memory", 0, "no memory route over the CCR bridge");
  let i = await Qt.get(h(e, "/detail?include=melange_memory"), { ..._(n, r), maxContentLength: L });
  return G(g(i, "read project memory").melange_memory);
}
var N = 255,
  X = /^[^\r\n\v\f\u0085\u2028\u2029]*$/,
  Y = f(() =>
    u({
      path: o().max(N).regex(X),
      content: o(),
      size_bytes: T()
        .optional()
        .catch(void 0),
      updated_at: o()
        .nullable()
        .optional()
        .catch(void 0),
      truncated: M()
        .optional()
        .catch(void 0),
    }),
  ),
  W = f(() =>
    u({
      files: I(ce()),
      truncated: M()
        .optional()
        .catch(void 0),
    }),
  );
function G(e) {
  if (e === void 0 || e === null) return null;
  let n = W().safeParse(e);
  if (!n.success)
    return (
      a("projects_tool_memory", "parse_failed"),
      t("project memory: melange_memory did not parse", { level: "warn" }),
      null
    );
  let r = [],
    i = 0;
  for (let s of n.data.files) {
    let d = Y().safeParse(s);
    if (!d.success) {
      i++;
      continue;
    }
    let m = d.data;
    r.push({
      path: m.path,
      content: m.content,
      size_bytes: m.size_bytes ?? Buffer.byteLength(m.content, "utf8"),
      updated_at: m.updated_at ?? null,
      truncated: m.truncated === !0,
    });
  }
  if (i > 0)
    a("projects_tool_memory", "entries_dropped", { dropped: i }),
      t(`project memory: ${i} entries dropped at parse`, { level: "warn" });
  else c("projects_tool_memory");
  return { files: r, truncated: n.data.truncated === !0 };
}
async function Ozi(e, n, r, i, s) {
  if (O8()) return p("write-doc", { file_name: n, content: r }, "create doc", i);
  let d = await Qt.post(h(e, "/docs"), { file_name: n, content: r }, _(i, s));
  return g(d, "create doc");
}
async function PAl(e, n, r, i, s, d) {
  let m = { content: r, ...(d !== void 0 && { base_content_sha256: d }) };
  if (O8()) return p("update-doc", { doc_uuid: n, ...m }, "update doc", i);
  let P = await Qt.patch(h(e, `/docs/${encodeURIComponent(n)}`), m, _(i, s));
  return g(P, "update doc");
}
async function Izi(e, n, r, i) {
  if (O8()) {
    await p("delete-doc", { doc_uuid: n }, "delete doc", r);
    return;
  }
  let s = await Qt.delete(h(e, `/docs/${encodeURIComponent(n)}`), void 0, _(r, i));
  g(s, "delete doc");
}
var D = 22020096;
async function OAl(e, n, r, i, s, d) {
  if (O8())
    return R(
      await p(
        "kb-search",
        i > 0 ? { query: n, n: r, images: i } : { query: n, n: r },
        "search knowledge base",
        s,
        D,
      ),
    );
  let m = await Qt.get(
    h(e, `/kb/search?query=${encodeURIComponent(n)}&n=${r}${i > 0 ? `&images=${i}` : ""}`),
    { ..._(s, d), maxContentLength: D },
  );
  return R(g(m, "search knowledge base"));
}
function R(e) {
  if (typeof e === "string")
    try {
      return te(e);
    } catch {
      return e;
    }
  return e;
}
function IAl(e, n) {
  if (!n) return e;
  return e.split(n).join("[redacted-oauth-token]");
}
class UF extends Error {
  action;
  status;
  body;
  errorCode;
  retryAfter;
  constructor(e, n, r, i, s) {
    super(
      `Projects API: ${e} failed (HTTP ${n})${K(r).replace(/(?:sk-ant-|eyJ)[\w.~+/=-]*/g, "[redacted]")}`,
    );
    this.action = e;
    this.status = n;
    this.body = r;
    this.errorCode = i;
    this.retryAfter = s;
    this.name = "ProjectsApiError";
  }
}
function g(e, n) {
  if (!e.ok) throw new UF(n, 0, e.reason === "no-auth" ? e.detail : e.reason);
  if (e.status < 200 || e.status >= 300)
    throw new UF(n, e.status, e.data, nvt(e.data), F(e.response));
  return e.data;
}
function F(e) {
  let n = e.headers?.["retry-after"];
  return typeof n === "string" ? n : void 0;
}
function K(e) {
  if (e == null) return "";
  if (typeof e === "string") return e ? `: ${e.slice(0, 200)}` : "";
  try {
    return `: ${y(e).slice(0, 200)}`;
  } catch {
    return `: ${String(e).slice(0, 200)}`;
  }
}
var b = new Map();
function Oqn(e, n) {
  let r = b.get(e);
  if (r !== void 0) return r;
  let i = H(e, void 0, n).catch((s) => {
    if (b.get(e) === i) b.delete(e);
    throw s;
  });
  return (b.set(e, i), i);
}
function cKd() {
  b.clear();
}
export {
  O8,
  LAr,
  Pzi,
  w6t,
  CAl,
  HPo,
  RAl,
  HAr,
  bxs,
  b6t,
  xAl,
  Ozi,
  PAl,
  Izi,
  OAl,
  IAl,
  UF,
  Oqn,
  cKd,
};
