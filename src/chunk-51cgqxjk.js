// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { CKo } from "/$bunfs/root/chunk-qg8922hf.js";
import { AsyncLocalStorage as c } from "async_hooks";
var m = ["approval", "model", "own", "external"];
class EKo {
  #n;
  #a;
  #u;
  #o;
  #r = { external: 0, approval: 0, model: 0, own: 0 };
  #e = { external: 0, approval: 0, model: 0, own: 0 };
  #s;
  #i;
  #t = !1;
  #d = !1;
  constructor(e, t = Date.now, n, o) {
    (this.#n = e), (this.#s = e), (this.#a = t), (this.#u = n), (this.#o = o);
  }
  get toolUseId() {
    return this.#d ? void 0 : this.#u;
  }
  endToolUse() {
    this.#d = !0;
  }
  mark(e) {
    if (this.#o !== void 0) return this.#o.mark(e);
    if (this.#t) return () => {};
    let t = this.#l();
    if (e !== "own") this.#i ??= t;
    this.#r[e]++;
    let n = !1;
    return () => {
      if (n || this.#t) return;
      (n = !0), this.#l(), this.#r[e]--;
    };
  }
  settle() {
    if (!this.#t) this.#l(), (this.#t = !0);
  }
  fields(e, { declaredNoOutsideWork: t }) {
    if (this.#i === void 0 && !t) return {};
    let n = Math.max(0, e),
      o = (p) => {
        let a = Math.min(Math.max(0, p), n);
        return ((n -= a), a);
      },
      r = o(this.#e.approval),
      i = o(this.#e.model),
      d = o(this.#e.external),
      l = o((this.#i ?? this.#n) - this.#n);
    return {
      externalWallMs: d,
      ...(r > 0 && { approvalWaitMs: r }),
      ...(i > 0 && { modelCallMs: i }),
      ...(l > 0 && { preExternalMs: l }),
    };
  }
  #l() {
    let e = this.#a(),
      t = m.find((n) => this.#r[n] > 0);
    if (t !== void 0) this.#e[t] += Math.max(0, e - this.#s);
    return ((this.#s = e), e);
  }
}
var u = new c();
function hqr(e, t) {
  return u.run(e, t);
}
function vit() {
  return u.getStore();
}
var jto = 33554432,
  sge = 33554432,
  vFt = 1073741824,
  f = "application/vnd.ant.frame-refusal+json",
  E = /^[0-9A-Za-z_-]{1,256}$/;
function Lh() {
  let e = vit()?.toolUseId;
  return {
    Accept: `application/json, ${f}`,
    "X-Frame-CP": "go",
    "X-Frame-Surface": "code",
    "X-Frame-Platform": rl() ? "desktop" : "cli",
    "X-Frame-Client-Version": {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
    "X-Frame-Session-Id": ASa() ?? B(),
    "X-Frame-Claude-Code-Session-Id": B(),
    ...(e !== void 0 && E.test(e) && { "X-Frame-Tool-Use-Id": e }),
  };
}
var _ = /^(?:session_|cse_)[A-Za-z0-9_-]{1,184}$/;
function ASa() {
  let e = s.CLAUDE_CODE_REMOTE_SESSION_ID ?? CKo();
  return e && _.test(e) ? e : void 0;
}
var h = /^req_[A-Za-z0-9_-]{4,128}$/;
function Eit(e) {
  return e !== void 0 && h.test(e) ? { request_id: e } : {};
}
var gqr = "create_confirmed=1",
  bod = "anthropic/frameCreateConfirmed",
  u8e = /unknown field|not a recognized|not allowlisted/i;
function ine(e) {
  if (typeof e === "string") return e;
  if (e && typeof e === "object") {
    if ("error" in e && typeof e.error === "string") {
      let t = "reason" in e && typeof e.reason === "string" ? ` [${e.reason}]` : "";
      return e.error + t;
    }
    return y(e) ?? "";
  }
  return "";
}
function zxn(e, t) {
  return e.includes(`'${t}'`) || new RegExp(`"${t}"(?!\\??:)`).test(e);
}
function yqr(e, t) {
  let n = ine(e);
  return u8e.test(n) && zxn(n, t);
}
var ige = /^[A-Za-z0-9_-]{1,64}$/;
export { EKo, hqr, vit, jto, sge, vFt, Lh, ASa, Eit, gqr, bod, u8e, ine, zxn, yqr, ige };
