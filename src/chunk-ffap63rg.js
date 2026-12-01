// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { hee } from "/$bunfs/root/chunk-4ja1j94k.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { QZ } from "/$bunfs/root/chunk-16659z4r.js";
import { Er, NL, eY, In, S, Vt, nY, uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Kh } from "/$bunfs/root/chunk-2an4mg8z.js";
var t = "tengu_steady_quail";
function fB() {
  return (
    s.CLAUDE_CODE_REMOTE === !0 ||
    (s.CLAUDE_CODE_ENVIRONMENT_KIND ?? "") !== "" ||
    Kh() ||
    QZ() ||
    hee("--sdk-url").some(Boolean)
  );
}
function dXt() {
  return u(!0).forSession;
}
function EAn(e) {
  return xla(e) !== void 0;
}
function xla(e) {
  let { forSession: n, cache: o } = u(e ?? !1);
  return n === !0 || o === !0
    ? "on"
    : n === "unreadable" || o === "unreadable"
      ? "unreadable"
      : void 0;
}
function $jr() {
  return cXt() !== void 0;
}
function cXt() {
  let { forSession: e, cache: n } = u(!1);
  if (n !== !1) return n === !0 ? void 0 : "unknown";
  try {
    if (a()) return "off";
    return e !== !0 || !c() ? "unknown" : void 0;
  } catch (o) {
    return (
      i(
        Ze(
          o,
          "MCP connector file upload: reading whether a kept on stands in for the upload flag failed",
        ),
      ),
      "unknown"
    );
  }
}
function c() {
  let e = Eo().connectorUploadFlagKeptFor,
    n = NL();
  return (
    e?.accountUuid !== void 0 &&
    n.accountUuid === e.accountUuid &&
    n.organizationUuid === e.organizationUuid &&
    eY()
  );
}
function d() {
  Eo().connectorUploadFlagKeptFor = NL();
}
function u(e) {
  let n,
    o = !0;
  try {
    n = nY(t);
  } catch {
    o = !1;
  }
  let r = "unreadable",
    l;
  try {
    if (((r = S(t, !1) === !0), n === void 0 && o && (typeof e === "function" ? e() : e)))
      if (a()) (l = Vt(t, !1) === !0), d();
      else p();
  } catch (f) {
    i(Ze(f, "MCP connector file upload: reading the upload flag, or keeping its value, failed"));
  }
  if (n !== void 0) return { forSession: n === !0, cache: r };
  return { forSession: l ?? r, cache: r };
}
function a() {
  return uh(In(t, !1).source);
}
function p() {
  let e = Eo();
  if (e.connectorUploadFlagWait !== void 0) return;
  let n = Er(() => {
    try {
      if (Eo().connectorUploadFlagWait === n && nY(t) === void 0) {
        if (!a()) return;
        Vt(t, !1), d();
      }
    } catch (o) {
      i(
        Ze(
          o,
          "MCP connector file upload: keeping the upload flag's value at a flag refresh failed",
        ),
      );
    }
    if (e.connectorUploadFlagWait === n) e.connectorUploadFlagWait = void 0;
    n();
  });
  e.connectorUploadFlagWait = n;
}
function IYl(e) {
  let n = Er(() => {
    if (a()) n(), e();
  });
}
export { fB, dXt, EAn, xla, $jr, cXt, IYl };
