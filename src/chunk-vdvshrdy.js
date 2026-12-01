// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xa } from "/$bunfs/root/chunk-09sg9z2y.js";
import { u } from "/$bunfs/root/chunk-43ad939j.js";
import { Kc } from "/$bunfs/root/chunk-dp4gr656.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { xa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yi, Ju, Yn, Zd, oF, Kf, Non, Wx } from "/$bunfs/root/chunk-146dcaqz.js";
import { gf, tPe, $Qt } from "/$bunfs/root/chunk-r3xes2v1.js";
import { sn, g8e, qp, bv } from "/$bunfs/root/chunk-xqza341a.js";
import { CVr } from "/$bunfs/root/chunk-dy3jp6b1.js";
import { QSe } from "/$bunfs/root/chunk-kdvb1vd0.js";
import { hge, _ze, Tbt } from "/$bunfs/root/chunk-6n4d71ge.js";
import { Vy } from "/$bunfs/root/chunk-mayk9er2.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Ise, Oeo } from "/$bunfs/root/chunk-p4vs5r42.js";
import { FI, m$ } from "/$bunfs/root/chunk-rw14cv8e.js";
import { X2n, Nmt, S1e, $De, qqt, UDe } from "/$bunfs/root/chunk-8nqg8crt.js";
import { xQt } from "/$bunfs/root/chunk-9zcckg9a.js";
import { eAo } from "/$bunfs/root/chunk-cj5j484q.js";
import { wAo } from "/$bunfs/root/chunk-87xad594.js";
import { NI, qGe } from "/$bunfs/root/chunk-tdk6075j.js";
import { OS } from "/$bunfs/root/chunk-mdyb8egw.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var HPt = "README.md",
  lmt = "project/README.md",
  ne = [
    { name: "api/tokens.md", holds: "palette, type, fonts" },
    { name: "tokens.json", holds: "exact token values" },
  ];
function ebs(e, t) {
  let n = e === lmt ? "project/" : "",
    [o, s] = jl(
      ne.map(({ name: r, holds: d }) => ({ path: n + r, holds: d })),
      (r) => !Array.isArray(t) || t.includes(r.path),
    );
  return { present: o, absent: s.map((r) => r.path) };
}
var U = 12000,
  Q = 7000,
  oe = 1100,
  mEo = {
    interrupted: "interrupted before it could be read",
    timeout: "reading it took too long",
    failed: "the read failed unexpectedly",
  };
function _4e(e, t, n, o) {
  let s = () =>
    n.abortController.signal.aborted ? "interrupted" : t.aborted ? "timeout" : "failed";
  return new Promise((r) => {
    let d = () => r(o(s()));
    if (t.aborted) {
      e.catch(() => {}), d();
      return;
    }
    t.addEventListener("abort", d, { once: !0 }),
      e.then(
        (l) => {
          t.removeEventListener("abort", d), r(l);
        },
        (l) => {
          t.removeEventListener("abort", d);
          let f = s();
          if (f === "failed") i(l);
          r(o(f));
        },
      );
  });
}
function Ufl(e, t) {
  let n = e.find((o) => o.default !== void 0);
  if (n === void 0 || n.default === void 0)
    return e.length === 0
      ? {
          url: void 0,
          why: "the account lists no design systems \u2014 build without one unless the user names one",
        }
      : {
          url: void 0,
          why: `no default is set among the ${e.length}${t ? " or more" : ""} design systems the account lists \u2014 name the listed systems to the user and ask which to use before creating, then read their pick with its own call, unless ${xQt}; with nobody to ask, build without one; they are ${se(e)}`,
        };
  return { url: n.url, source: { default: n.default, title: n.title } };
}
function se(e) {
  let n = e
    .slice(0, 3)
    .map((o) => `${y(OS(oF(o.title, 40)) ?? "Untitled")} ${Zd(o.url, "(unrecognized address)")}`);
  return e.length > 3 ? `${n.join(", ")}, and ${e.length - 3} more` : n.join(", ");
}
async function wIi(e, t, n, o, s, r) {
  let d = Yn(e);
  if (d === null || d.env !== yi())
    return {
      ok: !1,
      why: "it is not an Artifact URL of this session's claude.ai",
      code: "not_a_link",
    };
  let f = [...(Nmt() ? ["files"] : []), ...(o ? ["store"] : [])];
  if (f.length === 0) return { ok: !1, ...N("off", "off") };
  if (f.every((b) => L(b, d, e, n, s))) return { ok: !1, why: ee, code: "rule" };
  let h = { signal: t, credentials: n.credentials },
    m = await _4e(
      Vy(d, { toolUseId: n.toolUseId, abortController: { signal: t }, ...h }, r).then(() => {
        return;
      }),
      t,
      n,
      (b) => b,
    );
  if (m !== void 0)
    return { ok: !1, why: `${mEo[m]} \u2014 read it with its own call`, code: `probe_${m}` };
  let A = sn(d.slug);
  if (g8e(A))
    return {
      ok: !1,
      why: `it is in another of the user's organizations, or one they are no longer part of, so nothing in this session can read it until ${tPe} \u2014 say so rather than guess its values`,
      code: "other_org",
    };
  let _ = qp(A);
  if (bv(d.slug) && !xa(n.agentContext)) return { ok: !1, why: te, code: "notice_pending" };
  await _4e(X2n(d, h), t, n, () => {
    return;
  });
  let g = L("files", d, e, n, s),
    p = L("store", d, e, n, s);
  return {
    ok: !0,
    parsed: d,
    owned: _,
    filesRuled: g,
    storeRuled: p,
    filesOk: Nmt() && !g && P(d, _, "files", n, s),
    storeOk: o && !p && P(d, _, "store", n, s),
  };
}
function tbs(e, t, n, o) {
  return (
    !(bv(e.slug) && !xa(n.agentContext)) &&
    !L("files", e, t, n, o) &&
    P(e, qp(sn(e.slug)), "files", n, o)
  );
}
async function Bfl(e, t, n, o, s, r) {
  let d = { default: t.default, title: t.title },
    l = (E, T) => (
      a("artifact_design_system_guide", T), { design_system: { url: e, ...d, unavailable: E } }
    ),
    f = await wIi(e, n, o, s, r, "design_system_guide");
  if (!f.ok) return l(f.why, f.code);
  let { parsed: h, owned: m, filesRuled: A, storeRuled: _, filesOk: g, storeOk: p } = f,
    b = V(Nmt(), A, g),
    w = V(s, _, p);
  if (!g && !p) {
    let E = N(b, w);
    return l(E.why, E.code);
  }
  let [S, W] = await Promise.all([p ? fe(h, n, o) : C, g ? le(h, n, o) : ae]),
    F = ue(W),
    M = F.doc?.path === lmt,
    D = !M && S.doc !== void 0,
    I = M ? F.doc : (S.doc ?? F.doc);
  if (I === void 0) {
    let E = S.why ?? F.why,
      T = S.moved === !0 && b === "off" ? re : N(b, w);
    return E === void 0 ? l(T.why, T.code) : l(E, "nothing_read");
  }
  if (!m) nbs(h, D ? "read_db" : "read_file", o);
  if (!m || !qGe(h.slug)) NI();
  let H =
      D || W.project.failed !== void 0 || bIi(h, e, o, r) || !tbs(h, e, o, r)
        ? null
        : await _4e(QSe(h, n, o.credentials), n, o, () => null),
    O =
      H?.kind === "ok"
        ? ebs(
            I.path,
            H.files.map((E) => E.path),
          ).present.map((E) => E.path)
        : void 0;
  c("artifact_design_system_guide", {
    store: D,
    project: M,
    owned: m,
    ...(O !== void 0 && { count: O.length }),
  });
  let B =
    D || M
      ? void 0
      : w === "ruled"
        ? `a permission rule governs reading its store, ${x}`
        : w === "unconsented"
          ? `its store needs approval to read here, ${x}`
          : S.unchecked === !0
            ? `its store could not be checked, ${x}`
            : S.keptButUnread === !0
              ? `its store's README is empty or could not be read here, ${x}`
              : void 0;
  return {
    design_system: {
      url: e,
      ...d,
      ...(D && { store: !0 }),
      docs: [I],
      ...(O !== void 0 && { token_files: O }),
      ...(B !== void 0 && { unavailable: B }),
    },
  };
}
var v = "read it with its own call, which may ask the user",
  ee =
    "a permission rule governs reading it \u2014 read it with its own call and that rule decides",
  x = "so this is its published README, which may be older than the one in its store",
  re = {
    why: "it moved to its own files, which this session does not serve",
    code: "nothing_read",
  };
function L(e, t, n, o, s) {
  return e === "files"
    ? NPt(t, n, "read_file", o, { pipelineRan: s }) ||
        NPt(t, n, "read_file", o, { pipelineRan: s, fields: { path: lmt } })
    : NPt(t, n, "read_db", o, { pipelineRan: s }) ||
        NPt(t, n, "read_db", o, { pipelineRan: s, fields: j });
}
function V(e, t, n) {
  return !e ? "off" : t ? "ruled" : n ? "read" : "unconsented";
}
function N(e, t) {
  let n = [e, t].filter((o) => o !== "read" && o !== "off");
  if (e !== "read" && t !== "read" && n.length === 0)
    return { why: "this session serves neither its files nor its store", code: "not_served" };
  if (n.includes("unconsented"))
    return e === "read" || t === "read"
      ? {
          why: `its ${e === "unconsented" ? "files" : "store"} cannot be read here without the user's approval \u2014 ${v}`,
          code: "nothing_read",
        }
      : { why: te, code: "not_consented" };
  if (n.includes("ruled")) return { why: ee, code: "rule" };
  return e === "off"
    ? {
        why: "its store holds no README for it, and this session does not serve its files",
        code: "nothing_read",
      }
    : {
        why:
          t === "off"
            ? "it has no README to read here (this session does not read stores)"
            : "it has no README to read",
        code: "nothing_read",
      };
}
var te = `reading it here first needs the user's approval, which this call does not ask for \u2014 ${v}`,
  j = { db_op: "get", collection: "ds", doc_id: "meta" },
  ie = { read_file: { path: HPt }, read_db: { db_op: "get", collection: "files", doc_id: HPt } };
function NPt(e, t, n, o, s = {}) {
  let r = s.fields ?? (n === "list_files" ? {} : ie[n]),
    d = Y(o);
  return (
    n === "read_file"
      ? [
          { action: n, fields: r },
          { action: "read", fields: r },
        ]
      : n === "list_files"
        ? [
            { action: n, fields: r },
            { action: "list", fields: { ...r, scope: "files" } },
          ]
        : [{ action: n, fields: r }]
  ).some((f) =>
    ["deny", "ask"].some(
      (h) =>
        m$(d, e, t, h, {
          action: f.action,
          fields: f.fields,
          wholeToolAskAnswered: s.pipelineRan === !0,
        }) !== null,
    ),
  );
}
function bIi(e, t, n, o) {
  let s = Y(n);
  return (
    NPt(e, t, "list_files", n, { pipelineRan: o }) ||
    ["deny", "ask"].some((r) => FI(s, e, t, r) !== null)
  );
}
function P(e, t, n, o, s) {
  if (!Ise(o)) {
    let r = UDe(e, o, n === "store", s);
    return !r.ask || (r.remember === "artifact" && _ze(r, e.slug, Tbt(t, e)));
  }
  return n === "store" ? t || qqt(o, e.slug) : S1e(o, e, "files", "land");
}
function nbs(e, t, n) {
  if (!Ise(n) && !hge("foreign_read", e.slug)) {
    let o = t === "read_db" ? qqt(n, e.slug) : $De(n, e.slug);
    Oeo(t, e.slug, void 0, o || void 0);
  }
}
var C = { doc: void 0, why: void 0 };
async function z(e, t, n, o, s) {
  let r = await _4e(
    $Qt(e, t, o, s.credentials, "artifact_design_system_guide_read"),
    o,
    s,
    (f) => ({ err: mEo[f], late: f }),
  );
  if (r.err === null) return r.html.trim() === "" ? C : { doc: G(r.html, t), why: void 0 };
  if (r.missingFile === !0 || (n && r.status === 404 && r.errorCode === void 0)) return C;
  let l = r.late !== void 0 ? mEo[r.late] : "the content host refused or failed";
  return { doc: void 0, why: de(t, l), failed: l };
}
var de = (e, t) => `its ${e} could not be fetched (${t}) \u2014 ${v}`,
  ae = { root: C, project: C };
async function le(e, t, n) {
  let [o, s] = await Promise.all([z(e, HPt, !1, t, n), z(e, lmt, !0, t, n)]);
  return { root: o, project: s };
}
function ue({ project: e, root: t }) {
  if (e.doc !== void 0 || t.doc !== void 0) return e.doc !== void 0 ? e : t;
  if (e.failed !== void 0 && t.failed !== void 0)
    return {
      doc: void 0,
      why: `its ${e.failed === t.failed ? `${lmt} and ${HPt} could not be fetched (${t.failed})` : `${lmt} (${e.failed}) and ${HPt} (${t.failed}) could not be fetched`} \u2014 read the design system with its own call, which may ask the user`,
    };
  return e.why !== void 0 ? e : t;
}
var ce = new Set(["store_unavailable", "busy", "quota_or_rate", "quota_exceeded", "upstream_auth"]);
function X(e, t, n, o, s) {
  return _4e(
    CVr(
      s.session.host,
      { slug: e.slug, op: "get", collection: t, docId: n, askFrame: !0 },
      o,
      s.storageV5,
      s.credentials,
    ),
    o,
    s,
    (r) => ({ kind: "error", code: "store_unavailable", message: mEo[r], reason: r }),
  );
}
async function fe(e, t, n) {
  let [o, s] = await Promise.all([X(e, j.collection, j.doc_id, t, n), X(e, "files", HPt, t, n)]);
  if (o.kind !== "ok")
    return o.kind !== "error" || o.code === "not_declared"
      ? { doc: void 0, why: void 0 }
      : {
          doc: void 0,
          why: `its store could not be read (${o.message}) \u2014 ${v}`,
          ...(ce.has(o.code) && { unchecked: !0 }),
        };
  if (he(o.docs[0]?.data)) return { doc: void 0, why: void 0, moved: !0 };
  let r = ge(s);
  return {
    ...(r === void 0 && s.kind !== "not_found" && { keptButUnread: !0 }),
    doc: r === void 0 ? void 0 : G(r),
    why:
      s.kind === "error"
        ? `its store could not be read (${s.message}) \u2014 ${v}`
        : s.kind === "ok" && r === void 0
          ? typeof s.docs[0]?.data.data === "string"
            ? "its README.md in the store is empty"
            : "its README.md is a stored file rather than an inline document \u2014 read it from the system with its own call"
          : void 0,
  };
}
function he(e) {
  let t = k(e) ? e.movedTo : void 0;
  return k(t) && typeof t.path === "string" && typeof t.at === "string";
}
function ge(e) {
  if (e.kind !== "ok") return;
  let t = e.docs[0]?.data.data;
  return typeof t === "string" && t.trim() !== "" ? t : void 0;
}
function obs(e, t, n) {
  let o = Kf(t),
    s = Array.from(o).length;
  return s > n
    ? { path: e, text: Kf(Xa(o, n)), chars: s, clipped: !0 }
    : { path: e, text: o, chars: s };
}
var me = [
    `
## Consuming this system (generated`,
    `
## Index (generated`,
  ],
  K = "[\u2026authored guide clipped here; its generated tail follows\u2026]",
  pe =
    /^## (?:Moved to Claude|Migrated from the standalone version|Migrated from a legacy design system)[ \t\r]*$/gm,
  q = ["- **Design canvas:**", "- **Slides deck:**"],
  ye = ["- For each component, ", "- The map of every file"],
  be = 400,
  J = "[\u2026authored guide clipped here; the lines on what to load follow\u2026]",
  Z = "[\u2026lines left out here; read the whole README for them\u2026]",
  R = (e) => Array.from(e).length;
function Re(e, t) {
  let n = e.map(R).sort((s, r) => s - r),
    o = t;
  for (let [s, r] of n.entries()) {
    if (((o = Math.floor(t / (n.length - s))), r > o)) break;
    t -= r;
  }
  return o;
}
function _e(e, t) {
  for (let o = 0; o < 4 && R(e) > t; o++) {
    let s = [...e.matchAll(/(?:`[^`]+`, )+/g)].reduce(
      (f, h) => (f && f[0].length >= h[0].length ? f : h),
      void 0,
    );
    if (s?.index === void 0) break;
    let r = R(e) - t + 4,
      d = Xa(s[0], Math.max(0, R(s[0]) - r)),
      l = d.lastIndexOf("`, ");
    e = `${e.slice(0, s.index)}${d.slice(0, l < 0 ? 0 : l + 3)}${"[\u2026] "}${e.slice(s.index + s[0].length)}`;
  }
  return R(e) <= t ? e : `${Xa(e, Math.max(0, t - 4))} [\u2026]`;
}
function Ee(e, t) {
  let n = [...e.matchAll(pe)].at(-1)?.index;
  if (n === void 0) return;
  let o = t > n ? e.slice(t) : "",
    s = e.slice(n, e.length - o.length).split(`
`),
    r = (g) => s.findLastIndex((p) => p.startsWith(g));
  if (q.every((g) => r(g) === -1)) return;
  let d = new Set([...q, ...ye].map(r)),
    l = e.slice(0, n),
    f = Math.max(Q, U - R(l)),
    h = Re(
      s.filter((g, p) => d.has(p)),
      f - be - Math.min(R(o), f / 2),
    ),
    m = (g) => {
      let p = [];
      return (
        s.forEach((b, w) => {
          if (w === 0 || d.has(w)) p.push(w === 0 ? b.trimEnd() : _e(b, h));
          else if (R(b) < g) p.push(b), (g -= R(b) + 1);
          else if (b.trim() !== "") {
            if (((g = 0), p.at(-1) !== Z)) p.push(Z);
          }
        }),
        p.join(`
`) + o
      );
    },
    A = Xa(m(0), f),
    _ = U - R(l) - R(A);
  return _ < 0
    ? `${Xa(l, R(l) + _ - R(J) - 2)}
${J}
${A}`
    : l + Xa(m(_), R(A) + _);
}
function G(e, t = HPt) {
  let n = U,
    o = Kf(e),
    s = Array.from(o).length;
  if (s <= n) return { path: t, text: o, chars: s };
  let r = me.map((m) => o.lastIndexOf(m)).find((m) => m !== -1) ?? -1,
    d = Ee(o, r);
  if (d !== void 0) return { path: t, text: Kf(d), chars: s, clipped: !0 };
  if (r === -1) return obs(t, o, n);
  let l = Xa(o.slice(r), Q),
    f = n - Array.from(l).length - Array.from(K).length - 2,
    h = Xa(o.slice(0, r), f);
  return {
    path: t,
    text: Kf(`${h}
${K}
${l}`),
    chars: s,
    clipped: !0,
  };
}
function Ae(e, t, n, o) {
  let s = n === lmt;
  if (t && !s)
    return `Its other cards are not attached: read one when you need it with ${gf('action "read_db" and `db_op`: "get"', () => `the ${Ju} tool, action "get"`)}, \`url\`: ${y(e)}, and a \`collection\` and \`doc_id\`: "api" and "tokens.md" (palette, type, fonts); "ds" and "tokens" (exact token values); "ds" and "meta" (the system's record). Where the README's index is shown, read a card it names by the collection and doc id the index gives.`;
  let { present: r, absent: d } = ebs(n, o),
    l = `${gf('action "read_file"', () => 'action "read"')}, \`url\`: ${y(e)}`,
    f = `Its file list has no ${d.map((h) => `"${h}"`).join(" and no ")}.`;
  if (r.length === 0)
    return `${f} Where the README's index is shown, read a card it names with ${l}, and \`path\` set to ${s ? '"project/" followed by the path the index gives' : "its path there"}.`;
  return `Its other cards are not attached: read one when you need it with ${l}, and a \`path\`: ${r.map((h) => `"${h.path}" (${h.holds}); `).join("")}or, where the README's index is shown, a card it names, ${s ? 'at "project/" followed by the path the index gives' : "by its path there"}.${d.length === 0 ? "" : ` ${f}`}`;
}
function _zn(e, t) {
  let n = Array.from(e).length > t;
  return (
    Kf(Xa(e, t)).replace(Wx, " ").replace(/[[\]]/g, " ").replace(/\s+/g, " ").trim() +
    (n ? " \u2026" : "")
  );
}
function zgr(e) {
  if (
    e === null ||
    typeof e !== "object" ||
    !("docs" in e) ||
    !Array.isArray(e.docs) ||
    !e.docs.some((t) => t !== null && typeof t === "object" && "text" in t && t.text !== "")
  )
    return;
  return {
    ...e,
    docs: e.docs.map((t) => (t !== null && typeof t === "object" ? { ...t, text: "" } : t)),
  };
}
function jfl(e) {
  let t = u(eAo()).safeParse({ design_system: e }),
    n = t.success ? t.data.design_system : void 0;
  if (n === void 0) return { text: "", attached: !1 };
  let o = n.unavailable === void 0 ? void 0 : _zn(n.unavailable, oe);
  if (typeof n.url !== "string")
    return {
      text: `

[Design system not attached \u2014 ${o ?? "no default could be found"}.]`,
      attached: !1,
    };
  let s = Zd(n.url, "(unrecognized address)"),
    r =
      typeof n.title === "string"
        ? ` ${y(_zn(Non(OS(oF(n.title, 200)) ?? ""), 200) || "Untitled")}`
        : "",
    d = `${s}${r}, the ${n.default === "user" ? "user's" : "organization's"} default design system`,
    l = (n.docs ?? []).find((g) => (g.path === HPt || g.path === lmt) && g.text !== "");
  if (l === void 0)
    return {
      text: `

[Design system not attached (${d}) \u2014 ${o ?? "its README is not kept in this record; read it with its own call if you need it"}.]`,
      attached: !1,
    };
  let f = G(l.text),
    h = f.clipped === !0 || l.clipped === !0,
    m = Math.max(f.chars, l.chars),
    A =
      " This is the standing choice; ignore it if the user or the session named another, or declined one, in this conversation.",
    _ = h
      ? `
[\u2026clipped at ${Array.from(f.text).length} of ${m} characters; read the whole file from the design system if you need the rest]`
      : "";
  return {
    text: `

${Kc}
Design system ${d}.${A} Its ${l.path} (${n.store === !0 ? "a document of its store" : "a published file"}) follows \u2014 do not fetch it again${h ? " unless you need the clipped remainder" : ""}.${o !== void 0 ? ` (${o}.)` : ""} ${Ae(s, n.store === !0, l.path, n.token_files)}

${l.path}:
${wAo(f.text + _)}`,
    attached: !0,
  };
}
export { HPt, lmt, ebs, mEo, _4e, Ufl, wIi, tbs, Bfl, NPt, bIi, nbs, obs, _zn, zgr, jfl };
