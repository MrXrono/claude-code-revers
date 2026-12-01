// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Js } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { hlo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { yQt } from "/$bunfs/root/chunk-mk7zm5hs.js";
import { iAs } from "/$bunfs/root/chunk-2k3jv5z2.js";
import { Xd } from "/$bunfs/root/chunk-w7egdcfq.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var L = /AndroidManifest\.xml|<manifest xmlns:android=/,
  K = /com\.android\.(application|library|tools\.build)/,
  j = /\bimport android\./,
  I = new RegExp(
    [
      String.raw`adb(?:\.exe)?\s`,
      String.raw`emulator(?:\.exe)?\s+(?:-|@)`,
      String.raw`(?:sdkmanager|avdmanager)\b`,
      String.raw`(?<gradle>gradlew?(?:\.bat)?\s)`,
      String.raw`(?:npx\s+)?react-native\s+run-android\b`,
    ].join("|"),
    "y",
  ),
  P = /\b(?:assemble|install|bundle)\w*(?:Debug|Release)\b/,
  g = /\\\n|[&|;\n]/g,
  T = /[;&|(]/,
  F = /[\n\r\u2028\u2029]/,
  v = /\w+=|(?:sudo|time|env)(?=\s)/y,
  _ = /[;&|(\\/]|\s+/g,
  G = [".kt", ".kts", ".java"],
  C = new Set([st, Bt]);
function b() {
  return { kotlinOrJavaFileEdited: !1, evidence: null };
}
function A(e) {
  return e.kotlinOrJavaFileEdited && e.evidence !== null;
}
function R(e, n) {
  for (let o of n) {
    if (A(e)) return;
    let r =
      o.type === "progress" &&
      (o.data.type === "agent_progress" || o.data.type === "skill_progress")
        ? o.data.message
        : o;
    if (r.type === "assistant") {
      if (!Array.isArray(r.message.content)) continue;
      for (let s of r.message.content) {
        if (s.type !== "tool_use") continue;
        let t = s.input;
        if (typeof t !== "object" || t === null) continue;
        if (C.has(s.name)) {
          if ("file_path" in t && typeof t.file_path === "string" && B(t.file_path))
            e.kotlinOrJavaFileEdited = !0;
          if (e.evidence === null)
            e.evidence =
              ("content" in t && O(t.content)) || ("new_string" in t && O(t.new_string)) || null;
        } else if (
          e.evidence === null &&
          Xd.includes(s.name) &&
          "command" in t &&
          typeof t.command === "string" &&
          V(t.command)
        )
          e.evidence = "android_command";
      }
    } else if (r.type === "user" && e.evidence === null) {
      if (!Array.isArray(r.message.content)) continue;
      for (let s of r.message.content) {
        if (s.type !== "tool_result") continue;
        let t = U(s.content);
        if (t !== null) {
          e.evidence = t;
          break;
        }
      }
    }
  }
}
function V(e) {
  let n = 0,
    o = !0,
    r = !0,
    s = !1,
    t = 0;
  for (;;) {
    if (r) {
      I.lastIndex = n;
      let l = I.exec(e),
        d = I.lastIndex;
      if (l !== null) {
        if (l.groups?.gradle === void 0) return !0;
        if (d >= t) {
          g.lastIndex = d;
          let f = g.exec(e);
          while (f !== null && f[0] === "\\\n") f = g.exec(e);
          if (((t = f?.index ?? e.length), P.test(e.slice(d, t)))) return !0;
        }
      }
    }
    if (o) (v.lastIndex = n), (s ||= v.test(e));
    _.lastIndex = n;
    let a = _.exec(e);
    if (a === null) return !1;
    if (((n = _.lastIndex), a[0] === "/" || a[0] === "\\")) o = !1;
    else if (T.test(a[0])) o = r = !0;
    else (o = r = s || T.test(e.charAt(a.index - 1)) || F.test(e.charAt(n - 1))), (s = !1);
  }
}
function B(e) {
  let n = e.toLowerCase();
  return G.some((o) => n.endsWith(o));
}
function O(e) {
  if (typeof e !== "string") return null;
  if (j.test(e)) return "android_import";
  return E(e);
}
function E(e) {
  if (L.test(e)) return "android_manifest";
  return K.test(e) ? "gradle_plugin" : null;
}
function U(e) {
  if (typeof e === "string") return E(e);
  if (!Array.isArray(e)) return null;
  for (let n of e) {
    let o = n.type === "text" ? E(n.text) : null;
    if (o !== null) return o;
  }
  return null;
}
var J = /IPHONEOS_DEPLOYMENT_TARGET|TARGETED_DEVICE_FAMILY/,
  Y = /\bimport UIKit\b|#import\s*<UIKit\/|\.iOS\(/,
  X = [".swift", ".m", ".mm", ".h"],
  z = /simctl|devicectl|iphone(?:os|simulator)|platform=iOS|-apple-ios|Simulator/i,
  S = String.raw`-sdk\s+\S*iphone(?:os|simulator)`,
  q = String.raw`(?:"[^"]*"|'[^']*'|[^\s"'])*`,
  Q = new RegExp(
    String.raw`^(?:(?:\w+=${q}|sudo|time|env|nice|caffeinate|xcrun|timeout\s+\S+|arch\s+-\S+)\s+){0,20}` +
      String.raw`(?:\S*[\\/])?(?:` +
      [
        String.raw`(?:xcrun\s[\s\S]*?)?\b(?:simctl|devicectl)\b`,
        String.raw`xcrun\s[\s\S]*${S}`,
        String.raw`xcodebuild\s[\s\S]*(?:${S}|platform=iOS\b)`,
        String.raw`swift\s+(?:build|test|run)\s[\s\S]*(?:${S}|-triple\s+\S*-apple-ios)`,
        String.raw`open\s[\s\S]*-a\s+["']?Simulator\b`,
      ].join("|") +
      ")",
    "i",
  ),
  Z = /\bsimctl\b|-sdk iphonesimulator|-sdk iphoneos|platform=iOS Simulator/,
  ee = new Set([st, Bt]);
function D() {
  return { swiftFileEdited: !1, evidence: null, conclusiveEvidence: null };
}
function y(e) {
  return e.swiftFileEdited && e.evidence !== null ? e.evidence : e.conclusiveEvidence;
}
function te(e) {
  return y(e) !== null;
}
function w(e, n) {
  for (let o of n) {
    if (te(e)) return;
    let r =
      o.type === "progress" &&
      (o.data.type === "agent_progress" || o.data.type === "skill_progress")
        ? o.data.message
        : o;
    if (r.type === "assistant") {
      if (!Array.isArray(r.message.content)) continue;
      for (let s of r.message.content) {
        if (s.type !== "tool_use") continue;
        let t = s.input;
        if (typeof t !== "object" || t === null) continue;
        if (ee.has(s.name)) {
          let a =
            "file_path" in t && typeof t.file_path === "string" ? t.file_path.toLowerCase() : "";
          if (a.endsWith(".swift")) e.swiftFileEdited = !0;
          let l = X.some((d) => a.endsWith(d));
          if ("content" in t) N(e, t.content, l);
          if ("new_string" in t) N(e, t.new_string, l);
        } else if (Xd.includes(s.name) && "command" in t && typeof t.command === "string") {
          let a = re(t.command);
          if (a || Z.test(t.command)) u(e, "ios_command", a);
        }
      }
    } else if (r.type === "user") {
      if (!Array.isArray(r.message.content)) continue;
      for (let s of r.message.content)
        if (s.type === "tool_result") for (let t of ne(s.content)) h(e, t);
    }
  }
}
function u(e, n, o) {
  if (((e.evidence ??= n), o)) e.conclusiveEvidence ??= n;
}
function h(e, n) {
  if (iAs.test(n)) u(e, "xcode_project", !0);
  else if (J.test(n)) u(e, "xcode_project", !1);
}
function N(e, n, o) {
  if (typeof n !== "string") return;
  if (Y.test(n)) u(e, "uikit_import", o);
  h(e, n);
}
function ne(e) {
  if (typeof e === "string") return [e];
  return Array.isArray(e) ? e.flatMap((n) => (n.type === "text" ? [n.text] : [])) : [];
}
function re(e) {
  return z.test(e) && yQt(e).some((n) => Q.test(n));
}
var oe = {
  ios_app: () => {
    let e = D();
    return { absorb: (n) => w(e, n), trigger: () => y(e) };
  },
  android_app: () => {
    let e = b();
    return { absorb: (n) => R(e, n), trigger: () => (A(e) ? e.evidence : null) };
  },
};
function x() {
  return new Map(hlo.map((e) => [e, oe[e]()]));
}
class M {
  #t = x();
  #e = new Set();
  #n = new Set();
  #r = new WeakSet();
  get intents() {
    return this.#e;
  }
  absorb(e) {
    let n = [];
    if (this.#e.size === this.#t.size) return n;
    let o = e.filter((r) => !this.#r.has(r));
    for (let r of o) if (k(r)) this.#r.add(r);
    for (let [r, s] of this.#t) {
      if (this.#e.has(r)) continue;
      let t = null;
      try {
        s.absorb(o);
        let l = s.trigger();
        if (l !== null)
          Js({ type: "system", subtype: "dev_intent", kind: r, trigger: l }),
            this.#e.add(r),
            (t = l);
      } catch (l) {
        if ((i(Ze(H(l), "dev intent fold")), !this.#n.has(r)))
          this.#n.add(r), m("dev_intent_detect", "fold_threw");
      }
      let a = t;
      if (a !== null) n.push(r), c("dev_intent_detect", { kind: p(r), trigger: p(a) });
    }
    return n;
  }
  reset() {
    (this.#t = x()), this.#e.clear(), this.#n.clear(), (this.#r = new WeakSet());
  }
}
var G4e = new W(() => new M());
export { G4e };
