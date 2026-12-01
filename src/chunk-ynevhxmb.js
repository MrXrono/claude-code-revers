// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Hz, fw } from "/$bunfs/root/chunk-8xgdh2e3.js";
var Nys = "1.1.9669";
function D() {
  let e = [process.argv[1] || "", process.execPath || ""].map((o) => o.replaceAll("\\", "/")),
    n = ["/build-ant/", "/build-ant-native/", "/build-external/", "/build-external-native/"];
  return e.some((o) => n.some((r) => o.includes(r)));
}
function d(e, n, o = {}) {
  let r = new URL(`${e}://${n}`);
  for (let [s, a] of Object.entries(o)) r.searchParams.set(s, a);
  return r.toString();
}
function k(e, n) {
  switch (e.kind) {
    case "resume":
      return d(n, "resume", { session: e.sessionId });
    case "new-session":
      return `${d(n, "code/new")}?folder=${encodeURIComponent(e.folder)}`;
  }
}
function h(e) {
  let n = Hz(e);
  return n !== null && fw(n.version, Nys);
}
async function f(e) {
  {
    let { code: o, stdout: r } = await At("xdg-mime", [
      "query",
      "default",
      `x-scheme-handler/${e}`,
    ]);
    return o === 0 && r.trim().length > 0;
  }
  return !1;
}
async function m() {
  if (D()) {
    if (await f("claude-dev")) return "claude-dev";
  }
  return (await w()) ? "claude" : null;
}
async function fal() {
  return (await m()) !== null;
}
async function w() {
  return f("claude");
}
async function A() {
  return null;
}
var g = 40;
async function ZCi() {
  let e = await m();
  if (e === null) return { status: "not-installed" };
  if (e === "claude-dev") return { status: "ready", version: "unknown", scheme: e };
  let n, o;
  try {
    n = await A();
  } catch {
    return { status: "ready", version: "unknown", scheme: e };
  }
  if (!n) return { status: "ready", version: "unknown", scheme: e, macApp: o };
  if (!h(n)) return { status: "version-too-old", version: Xt(n, g) };
  return { status: "ready", version: n, scheme: e, macApp: o };
}
var P = 200;
function v(e, n) {
  let { code: o, exitCode: r, stderr: s, error: a, timedOut: i, maxBufferExceeded: u } = n;
  if (o === 0) return { opened: !0 };
  let p = s || a;
  if (
    (t(`Deep link opener ${e} failed: code ${o}, exitCode ${r ?? "undefined"}${p ? `: ${p}` : ""}`),
    i)
  )
    return { opened: !1, detail: `\`${e}\` timed out` };
  if (u) return { opened: !1, detail: `\`${e}\` printed too much output` };
  let l = r === void 0 ? `\`${e}\` failed` : `\`${e}\` exited ${r}`,
    c = Xt(Co(s.trim()) || (r === void 0 ? a : "") || "", P).replace(/\.+$/, "");
  return { opened: !1, detail: c.length === 0 ? l : `${l}: ${c}` };
}
async function C(e, n) {
  return (
    t(`Opening deep link: ${e}`),
    v("xdg-open", await At("xdg-open", [e], { useCwd: !0, useToolMemoryCgroup: !1 }))
  );
  return { opened: !1, detail: "no deep link opener for linux" };
}
async function gko(e) {
  let n = await ZCi();
  if (n.status === "not-installed")
    return {
      success: !1,
      reason: "not_installed",
      error: "Claude Desktop is not installed. Install it from https://claude.ai/download",
    };
  if (n.status === "version-too-old")
    return {
      success: !1,
      reason: "outdated",
      error: `Claude Desktop ${n.version} is too old. Update to ${Nys} or later.`,
    };
  let o = k(e, n.scheme),
    r = await C(o, n.macApp);
  if (!r.opened)
    return {
      success: !1,
      reason: "open_failed",
      error: `Couldn't open Claude Desktop (${r.detail}). Open Claude Desktop and try again.`,
    };
  return { success: !0 };
}
async function pal() {
  return gko({ kind: "resume", sessionId: B() });
}
export { Nys, fal, ZCi, gko, pal };
