// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, ye, We, jn, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Tlo } from "/$bunfs/root/chunk-dkyakv15.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { zqo } from "/$bunfs/root/chunk-rm6a714h.js";
import { nke, exn, Ej } from "/$bunfs/root/chunk-bz3x9wvs.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { isatty as m } from "tty";
var _ = 32,
  i = "clear:",
  Vzo = "saved",
  u = { type: "unknown", id: null, via: "launch" },
  rga = 64;
function QRn() {
  if (We()) return [];
  let e = Tlo(),
    n = e?.via === "teammate",
    o = Wc(),
    t = o === void 0 ? s.CLAUDE_CODE_CHILD_SESSION : Le(o.CLAUDE_CODE_CHILD_SESSION),
    d = o === void 0 ? s.CLAUDECODE : Le(o.CLAUDECODE),
    a = !n && (t || d) ? ct((o ?? s).CLAUDE_CODE_SESSION_ID) : null,
    D = f((o ?? s).CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS ?? "").filter((r) => r !== a);
  return nke([
    ...(a === null ? [] : [Ej(a, "subprocess")]),
    ...(t && !n && a === null && D.every((r) => r.startsWith(i) || r === Vzo)
      ? [{ type: "unknown", id: null, via: "subprocess" }]
      : []),
    ...D.map((r, O) => {
      let S = r.startsWith(i),
        E = S ? r.slice(i.length) : r;
      return O < _ && ct(E) !== null ? Ej(E, S ? "clear" : "launch") : u;
    }),
    ...(e?.via === "launch" ? [Ej(e.sessionId, "launch")] : []),
  ]).filter(({ id: r }) => r !== B());
}
function f(e) {
  return e
    .split(",")
    .map((n) => n.trim())
    .filter((n) => n !== "");
}
function $9() {
  return (s.CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS ?? "")
    .split(",")
    .map((e) => e.trim())
    .some((e) => e !== "" && e !== Vzo && !(e.startsWith(i) && ct(e.slice(i.length)) !== null));
}
function hQt({ andUnknown: e = !1 } = {}) {
  let n = [...QRn().map((d) => (rbt(d) && ct(d.id)) || "unknown"), ...(e ? ["unknown"] : [])],
    o = zqo(),
    t = !e && n.length === 1 && (Wc() ?? s).CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS === Vzo;
  return n.length === 0
    ? {}
    : {
        CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS: t ? Vzo : n.join(","),
        ...(o && { CLAUDE_CODE_CHILD_NOTES_DIR: o }),
      };
}
function a5s() {
  let e = hQt({ andUnknown: l5s() }).CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS;
  return e === void 0 ? {} : { startedBy: e };
}
var c = se(new Set(), (e) => e.clear());
function ctd(e) {
  for (let n of f(e)) {
    let o = ct(n) !== null && (c.has(n) || c.size < _);
    c.add(o ? n : "unknown");
  }
  p(l());
}
function l() {
  return [...c].filter((e) => e !== B()).map((e) => (e === "unknown" ? u : Ej(e, "launch")));
}
function C() {
  let e = Wc() ?? s;
  return (
    e.CLAUDE_CODE_SESSION_KIND === "bg" && !ye() && !e.CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS?.trim()
  );
}
function OKr() {
  let e = QRn();
  return (p([...e, ...(C() ? [u] : []), ...l()]), U(e, rbt));
}
function p(e) {
  let n = Ct();
  if (U(n.derivedFrom(), rbt) <= rga)
    n.recordDerivedFrom(e.map((o) => (rbt(o) ? { ...o, started: B() } : o)));
}
function rbt({ via: e }) {
  return e === "subprocess" || e === "launch";
}
function l5s() {
  let e = Wc() ?? s,
    n = e.CLAUDE_CODE_ENTRYPOINT ?? "cli",
    o = e.TERM_PROGRAM === "claude-desktop" && (n === "cli" || n === "sdk-cli") && (m(0) || m(2));
  return (
    C() ||
    ((n === "claude-desktop" || o) &&
      !e.CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS?.trim() &&
      !Le(e.CLAUDE_CODE_CHILD_SESSION) &&
      !Le(e.CLAUDECODE) &&
      !Le(e.CLAUDE_CODE_REMOTE) &&
      !jn() &&
      !We())
  );
}
function IKr() {
  let e = Tlo();
  return nke([
    ...Ct().derivedFrom(),
    ...Ct().derivedFromForSession(),
    ...QRn(),
    ...l(),
    ...(l5s() ? [u] : []),
    ...(e?.via === "teammate" ? [Ej(e.sessionId, "teammate")] : []),
  ]);
}
function MKr(e) {
  for (let n = e.length - 1; n >= 0; n--) {
    let o = exn(e[n]);
    if (o !== void 0) return o;
  }
  return;
}
function utd(e) {
  for (let n of e) {
    let o = exn(n);
    if (o !== void 0) return o;
  }
  return;
}
function sga(e) {
  let n = Ct(),
    o = B();
  n.replaceDerivedFrom([
    ...n
      .derivedFrom()
      .filter(
        (t) => !(t.via === "resume" && t.id === o) && !(t.via === "fork" && e.includes(t.id ?? "")),
      ),
    ...e.map((t) => Ej(t, "cloud")),
  ]);
}
export { Vzo, rga, QRn, $9, hQt, a5s, ctd, OKr, rbt, l5s, IKr, MKr, utd, sga };
