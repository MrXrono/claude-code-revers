// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { w, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Qui, I2a, atr, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E, uis } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Yt, ST } from "/$bunfs/root/chunk-0pz3wppe.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { yWt } from "/$bunfs/root/chunk-km97xqf9.js";
import { mdi } from "/$bunfs/root/chunk-92yg74mg.js";
import { fEe, jdt, Hue, sR, ge, vd, Cm, Uv } from "/$bunfs/root/chunk-xs6bnakv.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Uwe, $k } from "/$bunfs/root/chunk-80fdvzwc.js";
import { x9s } from "/$bunfs/root/chunk-xzkd689e.js";
import { Yjn, $cr } from "/$bunfs/root/chunk-ear6hhe6.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { readdir as V, readFile as N, stat as k } from "fs/promises";
import { release as F } from "os";
import { join as z } from "path";
var X = 1500,
  M = 262144,
  B = 32,
  j = 16,
  O = /^[0-9][0-9A-Za-z.+_-]{0,23}$/,
  U = /^[a-z0-9_]{1,16}$/,
  J = /^[a-z0-9._-]{1,24}$/,
  G = /^[A-Za-z0-9_.-]{1,64}$/,
  Y = [
    "swift",
    "xcodebuild",
    "xcrun",
    "pod",
    "fastlane",
    "carthage",
    "adb",
    "emulator",
    "sdkmanager",
    "flutter",
    "dart",
    "xcodes",
    "kubectl",
    "helm",
    "terraform",
    "bazel",
    "bazelisk",
    "nix",
    "conda",
    "mamba",
    "pipx",
    "podman",
    "nerdctl",
    "nvidia-smi",
    "psql",
    "mysql",
    "redis-cli",
    ...Qui,
  ],
  q = new Set([
    "xcodebuild",
    "swift",
    "swiftc",
    "xcrun",
    "git",
    "make",
    "clang",
    "clang++",
    "gcc",
    "g++",
    "python3",
    "pip3",
  ]),
  W = "/System/Library/CoreServices/SystemVersion.plist",
  A = "/Applications",
  Z = "/Library/Developer/CommandLineTools/usr/bin",
  K = "/usr/local/cuda/version.json",
  Q = "/proc/driver/nvidia/version",
  ee = f(() => u({ cuda: u({ version: o() }) }));
function T() {
  let n = S("tengu_bridge_host_profile", "off");
  return yWt.find((e) => e === n) ?? "off";
}
function Fcr(n) {
  if (te()) return "off";
  let e = (p) => p?.remoteControl?.shareHostProfile,
    r = [...Cm(), ge("policySettings"), ge("flagSettings"), ge("userSettings")].map(e),
    _ = yWt.find((p) => r.includes(p)) ?? n,
    g = [_, e(vd("userSettings")), ...ST.filter(Yt).map((p) => e(ge(p)))];
  return yWt.find((p) => g.includes(p)) ?? _;
}
function te() {
  return [
    ...Uv(),
    ...sR("flagSettings"),
    ...sR("userSettings"),
    ...ST.filter(Yt).flatMap((e) => sR(e)),
  ].some((e) => {
    if (e.path === "") return !0;
    if (e.severity !== "warning") return !0;
    if (e.statusOnly) return !1;
    return e.path === mdi || e.path === "remoteControl" || e.path.startsWith("remoteControl.");
  });
}
async function qtl(n) {
  if (n === void 0) return;
  try {
    let e = T();
    if (e === "off") return;
    let r = await Hue();
    Bo();
    let _ = Fcr(e),
      g = jdt(),
      p;
    fEe(r.mdm, r.hkcu, r.wslInherits, r.whereAsked);
    try {
      Bo(), (p = Fcr(e));
    } finally {
      fEe(g.mdm, g.hkcu, g.wslInherits, g.whereAsked), Bo();
    }
    let P = yWt.find((h) => h === _ || h === p) ?? "off";
    if (P === "off") return;
    if (P === "basic" && n.mcp_servers !== void 0) {
      let { mcp_servers: h, ...b } = n;
      return b;
    }
    return n;
  } catch (e) {
    i(e);
    return;
  }
}
async function Zvi(n) {
  try {
    let e = T();
    if (e === "off") return;
    let r = Fcr(e);
    if (r === "off") {
      l("tengu_bridge_host_profile_collect", { outcome: w("disabled") });
      return;
    }
    return await oe({ includeMcpServers: r === "full", signal: n });
  } catch (e) {
    i(e);
    return;
  }
}
async function oe({ includeMcpServers: n, signal: e }) {
  let r = Date.now(),
    _ = H();
  try {
    let g = await eEi({ includeMcpServers: n, signal: e });
    if (g === void 0) return;
    let { profile: p, complete: P, aborted: h } = g;
    if (
      (l("tengu_bridge_host_profile_collect", {
        outcome: P ? w("ok") : h ? w("aborted") : w("partial"),
        duration_ms: Date.now() - r,
        tools_count: p.tools.length,
        mcp_count: p.mcp_servers?.length ?? 0,
        platform: me(_),
        arch: me("x64"),
        wsl: p.wsl === !0,
      }),
      P)
    )
      c("bridge_host_profile");
    else if (!h) a("bridge_host_profile", "deadline");
    return p;
  } catch (g) {
    i(g),
      l("tengu_bridge_host_profile_collect", {
        outcome: w("error"),
        duration_ms: Date.now() - r,
        platform: me(_),
        arch: me("x64"),
      }),
      m("bridge_host_profile", "error");
    return;
  }
}
async function eEi({ includeMcpServers: n, signal: e, alsoLookFor: r = [], maxTools: _ = B }) {
  let g = H();
  if (g === void 0) return;
  let p = [...Y, ...r],
    P = { pathTools: new Set(), mcpServers: [] },
    h = [re(g, P), se(P), atr(p, P.pathTools)];
  if (g === "darwin") h.push(ne(P), ie(P));
  if (g === "linux") h.push(ae(P));
  if (n) h.push(ce(P));
  let b = ue(
      Promise.all(
        h.map((v) =>
          v.catch((x) => {
            i(x);
          }),
        ),
      ).then(() => !0),
      X,
    ).then((v) => v === !0),
    y = !1,
    D = e === void 0 ? await b : await gn(b, e, () => new Ie()).catch(() => ((y = !0), !1));
  return {
    profile: {
      platform: g,
      ...(U.test("x64") && { arch: "x64" }),
      ...(P.osVersion !== void 0 && { os_version: P.osVersion }),
      ...(P.distro !== void 0 && { distro: P.distro }),
      ...(E() === "wsl" && { wsl: !0 }),
      tools: le(g, P, p, _),
      ...(n && { mcp_servers: P.mcpServers.slice(0, j) }),
      collected_at: new Date().toISOString(),
    },
    complete: D,
    aborted: y,
  };
}
function H() {
  switch ("linux") {
    case "darwin":
    case "linux":
    case "win32":
      return "linux";
    default:
      return;
  }
}
async function re(n, e) {
  switch (n) {
    case "darwin":
      e.osVersion = await R(W, "ProductVersion");
      return;
    case "linux": {
      let r = await uis();
      if (r?.linuxDistroVersion && O.test(r.linuxDistroVersion)) e.osVersion = r.linuxDistroVersion;
      let _ = r?.linuxDistroId?.toLowerCase();
      if (_ && J.test(_)) e.distro = _;
      return;
    }
    case "win32": {
      let r = F();
      if (O.test(r)) e.osVersion = r;
      return;
    }
  }
}
async function R(n, e) {
  let r = await kp(n, M);
  if (r === null) return;
  let _ = $cr(r),
    g = Yjn(_) ? _[e] : void 0;
  return typeof g === "string" && O.test(g) ? g : void 0;
}
async function ne(n) {
  let e;
  try {
    e = await V(A);
  } catch {
    return;
  }
  let r = e
    .filter((p) => /^Xcode.*\.app$/.test(p))
    .sort((p, P) => P.localeCompare(p, void 0, { numeric: !0 }));
  if (r.length === 0) return;
  let _ = r.includes("Xcode.app") ? "Xcode.app" : L(r, 0),
    g = await R(z(A, _, "Contents", "version.plist"), "CFBundleShortVersionString");
  n.xcode = g === void 0 ? "xcode" : `xcode@${g}`;
}
async function ie(n) {
  if (await I(Z)) n.clt = "clt";
}
async function se(n) {
  let e = s.ANDROID_HOME ?? s.ANDROID_SDK_ROOT;
  if (e === void 0 || !(await I2a(e)) || !(await I(e))) return;
  n.androidSdk = "android-sdk";
}
async function ae(n) {
  let e = await kp(K, M);
  if (e !== null) {
    let r = ee().safeParse(tt(e, !1));
    n.cuda = r.success && O.test(r.data.cuda.version) ? `cuda@${r.data.cuda.version}` : "cuda";
    return;
  }
  try {
    await N(Q, "utf8"), (n.cuda = "cuda");
  } catch {}
}
async function I(n) {
  try {
    return (await k(n)).isDirectory();
  } catch {
    return !1;
  }
}
async function ce(n) {
  let e = new Set();
  for (let r of Uwe) {
    if (r === "project") continue;
    let _;
    try {
      _ = Object.keys($k(r, { expandVars: !1 }).servers);
    } catch (p) {
      t(`[bridge:host-profile] could not read ${r} MCP config: ${d(p)}`, { level: "warn" });
      continue;
    }
    let g = r === "managed" ? "enterprise" : r;
    for (let p of _) {
      if (!G.test(p) || e.has(p)) continue;
      e.add(p), n.mcpServers.push({ name: p, scope: g });
    }
  }
}
function le(n, e, r, _) {
  let g = n !== "darwin" || e.xcode !== void 0 || e.clt !== void 0,
    p = r.filter((h) => e.pathTools.has(h) && (g || !q.has(h))),
    P = [
      e.xcode,
      e.clt,
      ...p.filter((h) => h === "swift"),
      e.androidSdk,
      e.cuda,
      ...p.filter((h) => h !== "swift"),
    ].filter((h) => h !== void 0 && x9s.test(h));
  return C(P).slice(0, _);
}
export { Fcr, qtl, Zvi, eEi };
