// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qe, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { F, Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, uln, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Pz, fii } from "/$bunfs/root/chunk-fpen4vnx.js";
import { oct } from "/$bunfs/root/chunk-y3ygk339.js";
import { ydt } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { ow } from "/$bunfs/root/chunk-x38cttzz.js";
import { wte, D0e, i9 } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { MPo } from "/$bunfs/root/chunk-12kyqsrb.js";
import { NO } from "/$bunfs/root/chunk-nmxv13n0.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { spawnSync as v } from "child_process";
import { spawn as I, spawnSync as y } from "child_process";
import { basename as S } from "path";
function O(n) {
  return !!BW(n);
}
var _ = new Set(["start", "cmd", "cmd.exe"]);
function x(n) {
  let e = n.trim().split(/\s+/);
  for (let o of e) {
    if (/^\/[^/]+$/.test(o)) continue;
    if (o.startsWith("-")) continue;
    let r = S(o);
    if (_.has(r.toLowerCase())) continue;
    return r;
  }
  return S(e[0] ?? n);
}
var P = ["code", "cursor", "windsurf", "codium", "subl", "atom", "gedit", "notepad++", "notepad"],
  T = /\b(vi|vim|nvim|nano|emacs|pico|micro|helix|hx)\b/,
  L = new Set(["code", "cursor", "windsurf", "codium"]);
function E(n) {
  let e = x(n);
  return P.find((o) => e.includes(o));
}
function D(n, e, o) {
  if (!o) return [e];
  if (L.has(n)) return ["-g", `${e}:${o}`];
  if (n === "subl") return [`${e}:${o}`];
  return [e];
}
function b(n, e, o) {
  let r = E(n);
  if (r) return D(r, e, o);
  return o && T.test(S(qe(n, " "))) ? [`+${o}`, e] : [e];
}
function i4t(n) {
  let e = S2();
  if (!e) return !1;
  let o = e.split(" "),
    r = o[0] ?? e,
    l = o.slice(1);
  if (E(e)) {
    let a = { detached: !0, stdio: "ignore", windowsHide: !0, env: ydt() },
      c;
    return (
      (c = I(r, [...l, n], a)),
      c.on("error", (d) => t(`editor spawn failed: ${d}`, { level: "error" })),
      Pz(c.pid),
      c.unref(),
      !0
    );
  }
  let f = Ja().get(process.stdout);
  if (!f) return !1;
  f.enterAlternateScreen();
  try {
    let a = { stdio: [MPo(), "inherit", "inherit"], env: ydt() },
      c;
    {
      let d = [...l, n],
        p = fii();
      if (((c = y(r, d, { ...a, ...p })), c.error && p.cgroup !== void 0)) c = y(r, d, a);
    }
    if (c.error) return (t(`editor spawn failed: ${c.error}`, { level: "error" }), !1);
    return !0;
  } finally {
    f.exitAlternateScreen();
  }
}
class C {
  isResolved = !1;
  editor = void 0;
  resolve() {
    if (this.isResolved) return this.editor;
    if (s.VISUAL) this.editor = s.VISUAL;
    else if (s.EDITOR) this.editor = s.EDITOR;
    else {
      let n = ["code", "vi", "nano"];
      this.editor = n.find((e) => O(e));
    }
    return ((this.isResolved = !0), this.editor);
  }
  reset() {
    (this.isResolved = !1), (this.editor = void 0);
  }
}
var N = new W(() => new C());
function U() {
  return N.of(F().host);
}
function S2() {
  return Af()?.editor ?? U().resolve();
}
function Bpe() {
  let n = S2();
  if (!n) return;
  let e = x(n);
  return e && e.length <= 8 ? e : void 0;
}
var k = { code: "code -w", subl: "subl --wait" };
function j4e(n, e) {
  let o = re(),
    r = Ja().get(process.stdout);
  if (!r) throw Error("Ink instance not found - cannot pause rendering");
  let l = S2();
  if (!l) return { content: null };
  try {
    o.statSync(n);
  } catch {
    return { content: null };
  }
  let u = E(l) === void 0;
  if (u) r.enterAlternateScreen();
  else r.prepareTerminalForHandoff();
  try {
    let f = k[l] ?? l,
      a = f.split(" "),
      c = a[0] ?? f,
      d = a.slice(1),
      p = b(l, n, e),
      g = ydt(),
      i;
    {
      let m = fii();
      if (
        ((i = v(c, [...d, ...p], { stdio: [MPo(), "inherit", "inherit"], env: g, ...m })),
        i.error && m.cgroup !== void 0)
      )
        i = v(c, [...d, ...p], { stdio: [MPo(), "inherit", "inherit"], env: g });
    }
    if (i.error || i.signal || (i.status !== null && i.status !== 0)) {
      let m = NO(l);
      return {
        content: null,
        error: i.error
          ? `Couldn't open ${m}: ${i.error.message}`
          : i.signal
            ? `${m} closed unexpectedly (${i.signal})`
            : `${m} quit unexpectedly (exit code ${i.status})`,
      };
    }
    return { content: o.readFileSync(n, { encoding: "utf-8" }) };
  } catch {
    return { content: null };
  } finally {
    if (u) r.exitAlternateScreen();
    else r.restoreTerminalAfterHandoff();
  }
}
function H(n, e, o) {
  let r = n;
  for (let [l, u] of Object.entries(o))
    if (u.type === "text") {
      let f = parseInt(l),
        a = u.content;
      if (u.unavailable || a === "") continue;
      if (u.inline) continue;
      let c = r.indexOf(a);
      if (c !== -1) {
        let d = wte(a),
          p = D0e(f, d);
        r = r.slice(0, c) + p + r.slice(c + a.length);
      }
    }
  return r;
}
var w =
    "# \u2500\u2500\u2500 Write your reply below this line \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
  R = 50;
function V(n) {
  let e = ow(n).split(`
`);
  if (e.length > R) (e = e.slice(-R)), e.unshift("\u2026 (earlier output truncated)");
  return (
    `# \u2500\u2500\u2500 Claude's last response (for reference; removed on save) \u2500\u2500\u2500
` +
    `${e
      .map((r) => (r ? `# ${r}` : "#"))
      .join(`
`)}
${w}

`
  );
}
function K(n) {
  let e = n.indexOf(w);
  if (e === -1) return n;
  return n.slice(e + w.length).replace(/^\r?\n\r?\n?/, "");
}
function Hle(n, e, o, r) {
  let l = re(),
    u = oct();
  try {
    let f = e ? i9(n, e) : n,
      a = o ? V(o) : "",
      c = a + f,
      d = n.slice(0, r),
      p =
        r === void 0
          ? void 0
          : 1 +
            It(
              a,
              `
`,
            ) +
            It(
              e ? i9(d, e) : d,
              `
`,
            );
    uln(u, c, { encoding: "utf-8", flush: !0 });
    let g = j4e(u, p);
    if (g.content === null) return g;
    let i = g.content;
    if (o) i = K(i);
    let h = i.endsWith(`\r
`)
        ? `\r
`
        : `
`,
      m = i.endsWith(h) && !i.endsWith(h + h);
    if (e) i = H(i, n, e);
    if (m && i.endsWith(h)) i = i.slice(0, -h.length);
    return { content: i };
  } finally {
    try {
      l.unlinkSync(u);
    } catch {}
  }
}
export { i4t, S2, Bpe, j4e, Hle };
